// Exercise an actual previous build with a synthetic API. No live data is modified.
import { readFileSync } from "node:fs";
import { chromium, expect } from "@playwright/test";
import { preview } from "vite";

const snapshot = path => JSON.parse(readFileSync(path + "src/generated/snapshot.json", "utf8"));
const previous = snapshot(".compat/");
const expanded = snapshot("");
expect(previous.schemes).toHaveLength(5);
expect(expanded.schemes).toHaveLength(8);
previous.revision++;
// Mirror a legacy client's revision,schemes projection of the real SQL release.
const sql = readFileSync("migrations/20261228063423_publish_reviewed_catalog_v4.sql","utf8");
expanded.schemes = JSON.parse(sql.split("$catalog$")[1]);
expanded.revision = 4;
expect(expanded.revision).toBeGreaterThan(previous.revision);
const server = await preview({
  root: ".compat", configFile: false, preview: { host: "127.0.0.1", port: 4184, strictPort: true },
});
const browser = await chromium.launch({ channel: process.env.PLAYWRIGHT_CHANNEL });
try {
  const context = await browser.newContext();
  let release = previous;
  await context.route("https://example.invalid/**", route =>
    route.request().url().includes("/rest/scheme_catalog")
      ? route.fulfill({ json: [release], headers: { "access-control-allow-origin": "*" } })
      : route.abort());
  const page = await context.newPage();
  await page.goto("http://127.0.0.1:4184/");
  await expect(page.locator("footer")).toContainText("Updated schemes · v" + previous.revision);
  await expect(page.getByText(/Ready offline/)).toBeVisible({ timeout: 15000 });
  release = expanded;
  const response = page.waitForResponse(r => r.url().includes("/rest/scheme_catalog") && r.request().method() === "GET");
  await page.reload();
  expect((await (await response).json())[0].schemes).toHaveLength(8);
  await expect(page.locator("footer")).toContainText("Updated schemes · v" + previous.revision);
  await page.getByText("Farm worker", { exact: true }).click();
  await expect(page.locator(".badge")).toHaveCount(5);
  await context.setOffline(true);
  expect((await page.reload()).fromServiceWorker()).toBe(true);
  await expect(page.locator("footer")).toContainText("Updated schemes · v" + previous.revision);
  await page.getByText("Farm worker", { exact: true }).click();
  await expect(page.locator(".badge")).toHaveCount(5);
  console.log("Phase 4 retained its compatible five-scheme cache online and offline");
} finally {
  await browser.close();
  server.httpServer.close();
}
