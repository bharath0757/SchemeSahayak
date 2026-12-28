import { test, expect, type Page } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

async function combinedPages(page: Page) {
  await page.evaluate(() => document.fonts.ready);
  const pdf = await page.pdf({ preferCSSPageSize: true });
  const pages = pdf.toString("latin1").match(/\/Type\s*\/Page\b/g)?.length ?? 0;
  // Family plan and QR precede the per-member detail pages.
  expect(pages).toBeGreaterThanOrEqual(1 + 1);
  expect(pages).toBeLessThanOrEqual(1 + 3);
  await expect(page.locator(".member-page")).toHaveCount(1);
  await expect(page.locator(".continue-code svg")).toHaveCount(1);
}

test("installed app reloads offline and produces a bilingual checklist", async ({ page, context }) => {
  await page.goto("/");
  await expect(page.getByText(/Ready offline/)).toBeVisible({ timeout: 15000 });
  await context.setOffline(true);
  await page.reload();
  await expect(page.getByText(/Offline\. Using local/)).toBeVisible();
  await page.getByText("Shopkeeper", { exact: true }).click();
  await page.getByText("Open action sheet").click();
  const sheet = page.locator(".sheet");
  await expect(sheet).toContainText("Missing — savings or Jan Dhan passbook");
  await expect(sheet.locator(".sheet-row")).toHaveCount(8);
  await expect(sheet.getByText("Visit a Common Service Centre.", { exact: true })).toHaveCount(1);
  await expect(sheet.getByText("Visit the participating bank or post office.", { exact: true })).toHaveCount(3);
  await expect(sheet.locator(".sheet-stop")).toHaveCount(2);
  await combinedPages(page);
  await page.getByRole("button", { name: "తెలుగు" }).click();
  await expect(sheet).toHaveAttribute("lang", "te");
  await expect(sheet).toContainText("సేకరించండి");
  await expect(sheet.locator(".sheet-stop").getByText(/ఉమ్మడి సేవా కేంద్రానికి/)).toHaveCount(1);
  await expect(sheet.locator(".member-page").getByText(/ఉమ్మడి సేవా కేంద్రానికి/)).toHaveCount(1);
  await expect(sheet.locator(".member-page").getByText(/తపాలా కార్యాలయానికి/)).toHaveCount(3);
  expect(await page.evaluate(async () => {
    const fonts = await document.fonts.load('16px "Noto Sans Telugu"', "తెలుగు");
    return fonts.length > 0 && fonts.every(font => font.status === "loaded");
  })).toBe(true);
  await combinedPages(page);
  const report = await new AxeBuilder({ page }).analyze();
  expect(report.violations.map(v => v.id)).toEqual([]);
  await page.getByText("Back to results", { exact: false }).click();
  await expect(page.getByText(/Missing — Savings/)).toBeVisible();
  await page.getByRole("button", { name: "Next family" }).click();
  await expect(sheet).toHaveCount(0);
  await page.getByText("Find eligible schemes").click();
  await expect(page.getByRole("textbox", { name: /How old/ })).toHaveValue("");
  await page.getByText("View results").click();
  await page.getByText("Open action sheet").click();
  await expect(sheet).not.toContainText("Sample family");
  await combinedPages(page);
  await page.getByRole("button", { name: "తెలుగు" }).click();
  await combinedPages(page);
  const keys = await page.evaluate(async () => {
    const all = await caches.keys();
    const urls = await Promise.all(all.map(async name =>
      (await (await caches.open(name)).keys()).map(r => new URL(r.url).pathname)));
    return urls.flat();
  });
  expect(keys).toContain("/index.html");
  expect(keys.some(key => /^\/assets\/ActionSheet-.*\.js$/.test(key))).toBe(true);
  expect(keys.some(key => /^\/assets\/client-.*\.js$/.test(key))).toBe(false);
  expect(keys.some(key => key.includes("/rest/"))).toBe(false);
});

test("corrupt cache falls back to the original release", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByText(/Ready offline/)).toBeVisible({ timeout: 15000 });
  await page.evaluate(async () => {
    const cache = await caches.open("scheme-public-v4");
    await cache.put("/public-data/catalog-v4.json", Response.json({ revision: 999, schemes: [] }));
  });
  await page.context().setOffline(true);
  await page.reload();
  await expect(page.getByText(/Bundled schemes/)).toBeVisible();
  await page.getByText("Retired couple").click();
  await expect(page.locator(".badge")).toHaveCount(8);
});
