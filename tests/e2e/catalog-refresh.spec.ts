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
  let interrupted = false;
  await page.route("https://example.invalid/**", async route => {
    if (!route.request().url().includes("/rest/scheme_catalog")) return route.abort();
    if (outage) return route.abort();
    if (interrupted) return route.fulfill({
      contentType: "application/json", headers: { "access-control-allow-origin": "*" },
      body: JSON.stringify([{ ...data, revision: data.revision + 1 }]).slice(0, -40),
    });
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
  await expect(page.locator("footer")).toContainText("Some guides or examples are unavailable");
  await expect(page.locator(".offline-ready")).toHaveCount(0);
  await page.getByRole("button", { name: "Scheme rules" }).click();
  await expect(page.locator(".rule-origin")).toContainText("Downloaded schemes");
  await expect(page.locator(".rule-origin")).toContainText("Catalog version " + data.revision);
  await expect(page.locator(".rule-record").first()).toContainText("Version " + data.schemes[0]!.version);
  const record = page.locator(".rule-record").first();
  await record.locator("summary").click();
  await record.locator(".guide-button").click();
  const dialog = page.getByRole("dialog");
  await expect(dialog).toContainText("This guide does not match");
  await expect(dialog.locator(".guide-list")).toHaveCount(0);
  await expect(dialog.getByRole("link")).toHaveAttribute("href", data.schemes[0]!.sourceUrl!);
  await page.keyboard.press("Escape");
  // A truncated response must leave the complete cached revision intact.
  interrupted = true;
  const partial = page.waitForResponse(r => r.url().includes("/rest/scheme_catalog") && r.request().method() === "GET");
  await page.reload();
  await partial;
  await page.waitForLoadState("networkidle");
  await page.getByRole("button", { name: "Scheme rules" }).click();
  await expect(page.locator(".rule-origin")).toContainText("Catalog version " + data.revision);
  outage = true;
  await page.reload();
  await expect(page.locator("footer")).toContainText("Updated schemes");
  await page.getByText("Farm worker", { exact: true }).click();
  await expect(page.locator(".badge")).toHaveCount(8);
});
