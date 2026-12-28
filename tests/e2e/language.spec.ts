import { expect, test, type Page } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { te } from "../../src/i18n/te";

async function switchTo(page: Page, lang: "en" | "te") {
  await page.locator(".language select").selectOption(lang);
  await expect(page.locator("html")).toHaveAttribute("lang", lang);
}

async function layout(page: Page) {
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  expect((await new AxeBuilder({ page }).analyze()).violations.map(v => v.id)).toEqual([]);
}

const click = (page: Page, name: string) => page.getByRole("button", { name, exact: true }).click();

test("first Telugu switch works offline and keeps answers, checklist and print language independent", async ({ page, context }) => {
  test.setTimeout(60000);
  await page.setViewportSize({ width: 360, height: 800 });
  await page.goto("/");
  await expect(page.getByText(/Ready offline/)).toBeVisible({ timeout: 15000 });
  await context.setOffline(true);
  await page.reload();
  await switchTo(page, "te");
  await expect(page.getByText(te.draft,{exact:true})).toHaveCount(0);
  await expect(page.getByText(te.offline)).toBeVisible();
  await layout(page);
  await page.getByText(te.catalog["Shopkeeper"]!, { exact: true }).click();
  await click(page, te.edit);
  const age = page.getByRole("textbox", { name: te.questions.age });
  await age.fill("131");
  await expect(page.getByRole("alert")).toContainText(te.ageError);
  await age.fill("39");
  await page.getByLabel(te.relation).selectOption("Self");
  await switchTo(page, "en");
  await expect(page.getByRole("textbox", { name: /How old/ })).toHaveValue("39");
  await expect(page.getByLabel("Relation (optional)")).toHaveValue("Self");
  await switchTo(page, "te");
  await click(page, te.results);
  await expect(page.locator(".age-notice")).toHaveCount(2);
  await expect(page.locator(".result").first()).toContainText("భారత పౌరసత్వం");
  await expect(page.locator(".readiness", { hasText: te.missing })).toHaveCount(1);
  await click(page, te.planner);
  const centre = page.getByRole("region", { name: te.centre });
  await expect(centre).toContainText("స్వీయ ధృవీకరణ");
  await centre.getByText(te.update).click();
  await centre.getByRole("group", { name: /పాస్‌బుక్/ }).getByRole("button", { name: te.ready }).click();
  await layout(page);
  await switchTo(page, "en");
  await expect(page.locator(".plan-stats")).toContainText("0 Missing items");
  await switchTo(page, "te");
  await click(page, te.openSheet);
  await expect(page.locator(".sheet")).toHaveAttribute("lang", "te");
  await expect(page.locator(".member-page").getByText(te.draft,{exact:true})).toHaveCount(0);
  await click(page, "English");
  await expect(page.locator(".sheet")).toHaveAttribute("lang", "en");
  await expect(page.locator("html")).toHaveAttribute("lang", "te");
  await click(page, te.next);
  await click(page, te.start);
  await expect(age).toHaveValue("");
});

test("family summary, confirmations and reporting dialog are translated", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 760 });
  await page.goto("/");
  await switchTo(page, "te");
  await click(page, te.report);
  await expect(page.getByRole("dialog")).toContainText(te.reportPrivacy);
  if (process.env.TEST_PUBLIC_CATALOG) {
    await click(page, te.login);
    await expect(page.getByRole("alert")).toHaveText(te.invalidForm);
  }
  await click(page, te.close);
  await page.getByText(te.catalog["Three generations"]!, { exact: true }).click();
  await expect(page.locator(".member-card")).toHaveCount(3);
  await layout(page);
  await click(page, te.planner);
  await expect(page.locator(".confirm-plan")).toContainText(te.questions.streePassenger);
  await expect(page.locator("main")).not.toContainText(te.translationPending);
});
