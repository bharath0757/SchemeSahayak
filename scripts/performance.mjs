import { preview } from "vite";
import { gzipSync } from "node:zlib";
import { readdirSync, readFileSync } from "node:fs";
import { spawn } from "node:child_process";

const bytes = readdirSync("dist/assets").filter(file => file.endsWith(".js"))
  .reduce((sum, name) => sum + gzipSync(readFileSync("dist/assets/" + name)).length, 0);
console.log("All emitted JS chunks (gzip bytes)", bytes);
if (bytes >= 200000) throw new Error("JavaScript budget exceeded");

// Measure the public home screen, without credentials or visitor input.
const server = await preview({ preview: { host: "127.0.0.1", port: 4182, strictPort: true } });
try {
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
