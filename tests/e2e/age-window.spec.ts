import { advanceTo } from "./questions";
import { expect, test, type Page } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

const click = (page: Page, name: string) => page.getByRole("button", { name, exact: true }).click();
const age = (page: Page) => page.getByRole("textbox", { name: /How old/ });

test("offline reminders follow the member through results, planner and both print languages", async ({ page, context }) => {
  await page.setViewportSize({ width: 360, height: 800 });
  await page.goto("/");
  await expect(page.getByText(/Ready offline/)).toBeVisible({ timeout: 15000 });
  await context.setOffline(true);
  await page.reload();
  await page.getByText("Shopkeeper", { exact: true }).click();
  await expect(page.locator(".age-notice")).toHaveCount(0);
  await click(page, "Edit answers");
  await age(page).fill("39");
  await click(page, "View results");
  await expect(page.getByText("Entry limit is 40. Confirm soon.", { exact: true })).toHaveCount(2);
  await expect(page.locator(".result").filter({ hasText: "Shram Yogi" }).locator(".age-notice")).toHaveCount(0);

  await click(page, "Edit answers");
  await age(page).fill("40");
  await click(page, "View results");
  const cutoff = /verify the joining day/;
  await expect(page.getByText(cutoff)).toHaveCount(1);
  await expect(page.getByText(/At the entry limit of 40/)).toHaveCount(1);
  await click(page, "Family summary");
  await expect(page.locator(".member-card .age-notice")).toHaveCount(2);
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  const scan = await new AxeBuilder({ page }).analyze();
  expect(scan.violations.map(v => v.id)).toEqual([]);
  await click(page, "Visit planner");
  await expect(page.locator(".confirm-plan").getByText(cutoff)).toHaveCount(1);
  await expect(page.locator(".visit .age-notice")).toHaveCount(1);
  await click(page, "Open action sheet");
  await expect(page.locator(".sheet-age")).toHaveCount(2);
  await expect(page.locator(".sheet-age", { hasText: cutoff })).toHaveCount(1);
  await click(page, "తెలుగు");
  await expect(page.locator('.sheet-age[lang="te"]')).toHaveCount(2);
  await expect(page.locator(".sheet")).toContainText("40వ పుట్టినరోజు");
  await page.evaluate(() => document.fonts.ready);
  const pdf = await page.pdf({ preferCSSPageSize: true });
  const pages = pdf.toString("latin1").match(/\/Type\s*\/Page\b/g)?.length ?? 0;
  // Family plan and QR precede the per-member detail pages.
  expect(pages).toBeGreaterThanOrEqual(1 + 1);
  expect(pages).toBeLessThanOrEqual(1 + 3);
  await expect(page.locator(".member-page")).toHaveCount(1);
  await expect(page.locator(".continue-code svg")).toHaveCount(1);
  await click(page, "Next family");
  await click(page, "Find eligible schemes");
  await click(page, "Family summary");
  await expect(page.locator(".age-notice")).toHaveCount(0);
});

test("an unanswered condition can be confirmed, and a failing answer removes the alert", async ({ page }) => {
  await page.goto("/");
  await click(page, "Find eligible schemes");
  await age(page).fill("70");
  await click(page, "View results");
  await expect(page.locator(".age-notice")).toHaveCount(1);
  await expect(page.getByText(/when cover ends/)).toHaveCount(1);
  await click(page, "Edit answers");
  await advanceTo(page, /participating bank/);
  await page.getByRole("group", { name: /participating bank/ }).getByText("No", { exact: true }).click();
  await click(page, "Family summary");
  await expect(page.locator(".age-notice")).toHaveCount(0);
  await expect(page.getByText("5 Not eligible").first()).toBeVisible();
});

test("offline referrals at 50 and 69 use the approved reason in both languages", async ({ page, context }) => {
  await page.setViewportSize({ width: 360, height: 800 });
  await page.goto("/");
  await expect(page.locator(".offline-ready")).toBeVisible({ timeout: 15000 });
  await context.setOffline(true);
  await page.reload();
  await page.getByText("Shopkeeper", { exact: true }).click();
  for (const [years, scheme] of [["50", "Jeevan Jyoti"], ["69", "Suraksha Bima"]] as const) {
    await click(page, "Edit answers");
    await age(page).fill(years);
    await click(page, "View results");
    const result = page.locator(".result").filter({ hasText: scheme });
    await expect(result.locator(".badge")).toHaveText("Need more information");
    await expect(result.locator(".age-notice")).toContainText("nearer birthday");
    await page.locator(".language select").selectOption("te");
    await expect(page.locator(".result .age-notice")).toContainText("దగ్గరలోని పుట్టినరోజు");
    await page.locator(".language select").selectOption("en");
    await expect(result.locator(".age-notice")).toContainText("nearer birthday");
  }
});
