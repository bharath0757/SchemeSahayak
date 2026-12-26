import { expect, test } from "@playwright/test";
import { readFileSync } from "node:fs";
import type { Release } from "../../src/services/catalog";

test("a catalog update is saved for the next family and survives an outage", async ({ page }) => {
  test.skip(process.env.TEST_PUBLIC_CATALOG !== "1" || !!process.env.PREVIEW_URL,
    "Uses the second CI build with a dummy endpoint only");
  const data: Release = JSON.parse(readFileSync("src/generated/snapshot.json", "utf8"));
  data.revision += 1;
  for (const scheme of data.schemes) scheme.version += 1;
  let release!: () => void;
  const gate = new Promise<void>(resolve => { release = resolve; });
  let outage = false;
  await page.route("https://example.invalid/**", async route => {
    if (!route.request().url().includes("/rest/scheme_catalog")) return route.abort();
    if (outage) return route.abort();
    await gate;
    await route.fulfill({ json: [data], headers: { "access-control-allow-origin": "*" } });
  });
  await page.goto("/");
  await page.getByText("Farm worker", { exact: true }).click();
  await expect(page.locator("footer")).toContainText("Bundled schemes");
  release();
  await expect.poll(() => page.evaluate(async () => {
    const cache = await caches.open("scheme-public-v1");
    const response = await cache.match("/public-data/catalog-v1.json");
    return response ? (await response.json()).revision : null;
  })).toBe(data.revision);
  await expect(page.locator("footer")).toContainText("Bundled schemes");
  await page.getByRole("button", { name: "Next family" }).click();
  await expect(page.locator("footer")).toContainText("Updated schemes");
  await page.getByRole("button", { name: "Scheme rules" }).click();
  await expect(page.locator(".rule-origin")).toContainText("Downloaded schemes");
  await expect(page.locator(".rule-origin")).toContainText("Catalog version " + data.revision);
  await expect(page.locator(".rule-record").first()).toContainText("Version " + data.schemes[0]!.version);
  outage = true;
  await page.reload();
  await expect(page.locator("footer")).toContainText("Updated schemes");
  await page.getByText("Farm worker", { exact: true }).click();
  await expect(page.locator(".badge")).toHaveCount(8);
});
