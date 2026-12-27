import { chromium } from "@playwright/test";
import { preview } from "vite";
import { gzipSync } from "node:zlib";
import { readdirSync, readFileSync } from "node:fs";
import { spawn } from "node:child_process";

const bytes = readdirSync("dist/assets").filter(file => file.endsWith(".js"))
  .reduce((sum, name) => sum + gzipSync(readFileSync("dist/assets/" + name)).length, 0);
console.log("All emitted JS chunks (gzip bytes)", bytes);


// Measure the public home screen, without credentials or visitor input.
const server = await preview({ preview: { host: "127.0.0.1", port: 4182, strictPort: true } });
try {
  // Measure scripts requested by the home page, including the SDK. The service
  // worker's offline downloads are counted in the separate all-chunks metric.
  const browser = await chromium.launch({ channel: process.env.PLAYWRIGHT_CHANNEL });
  try {
    const page = await browser.newPage({ serviceWorkers: "block" });
    const scripts = new Set();
    page.on("request", request => {
      const path = new URL(request.url()).pathname;
      if (path.endsWith(".js")) scripts.add(path);
    });
    await page.goto("http://127.0.0.1:4182/");
    await page.getByRole("button", { name: "Find eligible schemes" }).waitFor();
    await page.waitForLoadState("networkidle");
    await page.waitForTimeout(1200);
    if (![...scripts].some(s => s.startsWith("/assets/index-"))) throw new Error("Missing app bundle");
    const initial = [...scripts].reduce((n, name) => n + gzipSync(readFileSync("dist" + name)).length, 0);
    console.log("Initial JavaScript (gzip bytes)", initial);
    if (initial >= 200000) throw new Error("Initial JavaScript budget exceeded");
  } finally {
    await browser.close();
  }
  const run = spawn("npx", ["--yes", "lighthouse@13.9.1", "http://127.0.0.1:4182/",
    "--quiet", "--chrome-flags=--headless --disable-dev-shm-usage",
    "--only-categories=performance,accessibility", "--output=json",
    "--output-path=./lighthouse.json"], { stdio: "inherit" });
  const status = await new Promise((resolve, reject) => {
    run.once("error", reject);
    run.once("exit", resolve);
  });
  if (status !== 0) throw new Error("Lighthouse failed");
  const { categories, audits, lighthouseVersion } = JSON.parse(readFileSync("lighthouse.json", "utf8"));
  const scores = [categories.performance.score, categories.accessibility.score];
  console.log("Lighthouse", lighthouseVersion, "performance and accessibility", scores);
  for (const key of ["largest-contentful-paint", "total-blocking-time", "cumulative-layout-shift"]) {
    console.log(key, audits[key].displayValue);
  }
  if (scores.some(score => score < 0.9)) throw new Error("Lighthouse target missed");
} finally {
  server.httpServer.close();
}
