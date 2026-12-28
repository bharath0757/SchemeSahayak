import { expect, test, type Page } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { en } from "../../src/i18n/en";
import { te } from "../../src/i18n/te";

async function check(page: Page) {
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  const dialog = page.getByRole("dialog");
  expect(await dialog.evaluate(el => el.scrollWidth <= el.clientWidth)).toBe(true);
  const scan = await new AxeBuilder({ page }).analyze();
  expect(scan.violations.map(v => [v.id, v.nodes.map(n => n.target)])).toEqual([]);
}

for (const lang of ["en", "te"] as const) {
  test(`${lang} claims work offline with no family and keep the two insurance forms separate`, async ({ page, context }) => {
    test.setTimeout(60000);
    const t = lang === "te" ? te : en;
    await page.setViewportSize({ width: 360, height: 800 });
    await page.goto("/");
    await expect(page.getByText(/Ready offline/)).toBeVisible({ timeout: 15000 });
    await context.setOffline(true);
    await page.reload();
    await page.locator(".language select").selectOption(lang);
    await expect(page.locator("html")).toHaveAttribute("lang", lang);
    await page.getByText(t.claim, { exact: false }).first().click();
    await expect(page.locator(".question")).toHaveCount(0);
    const buttons = page.locator(".guide-directory .guide-button");
    await expect(buttons).toHaveCount(8);
    const dialog = page.getByRole("dialog");
    for (let i = 0; i < 8; i++) {
      await buttons.nth(i).click();
      await expect(dialog).toContainText(t.guideDraft);
      await expect(dialog).toContainText(t.guideWarn);
      await expect(dialog).not.toContainText(t.guideStale);
      await expect(dialog.locator("dt").first()).toHaveText(t.guideRoute);
      if (i < 2) {
        await expect(dialog).toContainText(t.guidance[i ? "accidentTime" : "deathTime"]!);
        await expect(dialog).not.toContainText(t.guidance[i ? "accidentPremium" : "lifePremium"]!);
        const form = dialog.locator(".claim-form");
        await expect(form).toHaveAttribute("href", i ? /PMSBY.*ClaimForm/ : /PMJJBY.*ClaimForm/);
        await expect(form).toHaveAttribute("rel", "noopener noreferrer");
        const refs = dialog.locator(".guide-sources").first();
        await refs.locator("summary").click();
        await expect(refs.locator("a").last()).toHaveAttribute("href", i ? /PMSBY.*ClaimForm/ : /PMJJBY.*ClaimForm/);
        await expect(refs).toContainText("2022-06-01");
        await expect(refs).toContainText("2026-12-27");
        await check(page);
        await refs.locator("summary").click();
        await dialog.evaluate(el => { el.scrollTop = 0; });
        await page.screenshot({ path: `design-review/360-${lang}-claim-${i}.png` });
      }
      await dialog.getByRole("button", { name: t.guideApply, exact: true }).click();
      await expect(dialog.locator(".claim-form")).toHaveCount(0);
      await expect(dialog).toContainText(t.guideOffline);
      await expect(dialog).not.toContainText(t.translationPending);
      if (i < 2) await expect(dialog).toContainText(t.guidance[i ? "accidentPremium" : "lifePremium"]!);
      if (i === 0) {
        await page.setViewportSize({ width: 1366, height: 960 });
        await dialog.evaluate(el => { el.scrollTop = 0; });
        await check(page);
        await page.screenshot({ path: `design-review/1366-${lang}-apply.png` });
        await page.setViewportSize({ width: 360, height: 800 });
      }
      await page.keyboard.press("Escape");
      await expect(buttons.nth(i)).toBeFocused();
    }
  });
}

test("a guide can be closed without losing the family or sending answers", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByText(/Ready offline/)).toBeVisible({ timeout: 15000 });
  await page.context().setOffline(true);
  await page.reload();
  await page.getByText("Shopkeeper", { exact: true }).click();
  const sent: string[] = [];
  page.on("request", request => sent.push(request.resourceType()));
  const trader = page.locator(".result").filter({ hasText: "National Pension Scheme for Traders" });
  await trader.locator("summary").click();
  await expect(trader).toContainText("PM-KMY");
  await trader.locator(".guide-button").click();
  const dialog = page.getByRole("dialog");
  await expect(dialog).toContainText("₹40 lakh");
  await expect(dialog).toContainText("A working online enrolment link could not be confirmed");
  await expect(dialog).not.toContainText("maandhan.in/vyapari");
  await dialog.getByText(en.guideRules).click();
  await expect(dialog.locator(".guide-rules .guide-sources").first()).toBeVisible();
  await check(page);
  await dialog.getByRole("button", { name: en.close }).click();
  await expect(trader).toContainText("Missing — Savings");
  expect(sent).toEqual([]);
});
