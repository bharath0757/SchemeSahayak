import { advanceTo } from "./questions";
import { test, expect, type Page } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

const button = (page: Page, name: string) => page.getByRole("button", { name, exact: true });
const centre = (page: Page) => page.getByRole("region", { name: "Common Service Centre" });
const bank = (page: Page) => page.getByRole("region", { name: "Bank or post office" });

async function accessible(page: Page) {
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  const report = await new AxeBuilder({ page }).analyze();
  expect(report.violations.map(v => v.id)).toEqual([]);
}

test("the planner loads for the first time offline and keeps forms and offices separate", async ({ page, context }) => {
  await page.setViewportSize({ width: 360, height: 800 });
  await page.goto("/");
  await expect(page.getByText(/Ready offline/)).toBeVisible({ timeout: 15000 });
  await context.setOffline(true);
  await page.reload();
  await page.getByText("Shopkeeper", { exact: true }).click();
  await button(page, "Visit planner").click();
  await expect(page.getByRole("heading", { name: "Visit planner" })).toBeVisible();
  await expect(bank(page).locator(".pack-entry")).toHaveCount(3);
  await expect(bank(page)).toContainText("APY registration form");
  await expect(bank(page)).toContainText("PMJJBY enrolment and consent form");
  await expect(bank(page)).toContainText("PMSBY enrolment and consent form");
  await expect(centre(page)).toContainText("Savings or Jan Dhan account passbook");
  await expect(centre(page)).not.toContainText("GSTIN");
  await expect(page.locator(".plan-stats")).toContainText("1 Missing item");
  const ranking = page.locator(".priorities");
  await expect(ranking).toContainText("Savings or Jan Dhan account passbook");
  await page.locator(".urgent .guide-button").first().click();
  await expect(page.getByRole("dialog")).toContainText("30 days of death");
  await page.keyboard.press("Escape");
  await centre(page).getByText("Update checklist").click();
  const passbook = centre(page).getByRole("group", { name: /passbook/ });
  await passbook.getByRole("button", { name: "Ready" }).click();
  await expect(page.locator(".plan-stats")).toContainText("0 Missing items");
  await expect(ranking).not.toContainText("Savings or Jan Dhan account passbook");
  await accessible(page);
  await button(page, "Open action sheet").click();
  await expect(page.locator(".sheet")).not.toContainText("Missing —");
  await page.getByText(/Back to visit planner/).click();
  await expect(centre(page).locator(".item-state.ready")).toHaveCount(2);
  await button(page, "← Back").click();
  await expect(page.locator(".readiness", { hasText: "Missing — Savings" })).toHaveCount(0);
  await button(page, "Next family").click();
  await page.getByText("Shopkeeper", { exact: true }).click();
  await button(page, "Visit planner").click();
  await expect(page.locator(".plan-stats")).toContainText("1 Missing item");
});

test("only likely matches create visits, and confirming an answer updates the plan", async ({ page }) => {
  await page.goto("/");
  await page.getByText("Three generations", { exact: true }).click();
  await button(page, "Visit planner").click();
  const confirm = page.getByRole("region", { name: "Things to confirm" });
  await expect(confirm).toContainText("Member 2 · Parent");
  await expect(confirm).toContainText("group covered by Stree Shakti");
  await expect(bank(page)).not.toContainText("Member 2");
  const bus = page.getByRole("region", { name: "APSRTC bus service" });
  await expect(bus).toContainText("Member 3");
  await expect(bus).not.toContainText("Member 2");
  await accessible(page);
  await confirm.getByText("Edit answers").click();
  await advanceTo(page, /group covered by Stree/);
  await page.getByRole("group", { name: /group covered by Stree Shakti/ }).getByRole("button", { name: "Yes", exact: true }).click();
  await button(page, "View results").click();
  await button(page, "Visit planner").click();
  await expect(confirm).toHaveCount(0);
  await expect(bus.locator(".packing")).toHaveCount(2);
  await expect(bank(page).locator(".visit-steps")).toHaveCount(3);
  await expect(centre(page)).not.toContainText("Member 2");
  await expect(bus.locator(".packing").first()).toContainText("Check");
  const pdf = await page.pdf({ preferCSSPageSize: true });
  expect(pdf.length).toBeGreaterThan(1000);
  await button(page, "Next family").click();
  await page.getByText("Retired couple", { exact: true }).click();
  await button(page, "Visit planner").click();
  await expect(page.getByText(/No visits to plan yet/)).toBeVisible();
  await expect(page.locator(".visit")).toHaveCount(0);
  await expect(confirm).toHaveCount(0);
});

test("an uncertain PMSBY enrolment stays out of visits and the restored checklist", async ({ page, context }) => {
  await page.setViewportSize({ width: 360, height: 800 });
  await page.goto("/");
  await expect(page.locator(".offline-ready")).toBeVisible({ timeout: 15000 });
  await page.getByText("Shopkeeper", { exact: true }).click();
  const accident = "Pradhan Mantri Suraksha Bima Yojana";
  const outcome = page.locator(".result").filter({ hasText: accident }).locator(".badge");
  await expect(outcome).toHaveText("Likely eligible");
  await button(page, "Edit answers").click();
  await advanceTo(page, /already have PMSBY/);
  await button(page, "Not sure").click();
  await button(page, "View results").click();
  await expect(outcome).toHaveText("Need more information");
  await button(page, "Visit planner").click();
  await expect(page.getByRole("region", { name: "Things to confirm" })).toContainText(accident);
  await expect(bank(page)).toContainText("PMJJBY enrolment and consent form");
  await expect(bank(page)).not.toContainText("PMSBY");
  await expect(bank(page)).not.toContainText(accident);
  await expect(centre(page)).toContainText("Savings or Jan Dhan account passbook");

  // Restore the sheet QR image after losing both connectivity and visit state.
  await button(page, "Open action sheet").click();
  const buffer = await page.locator(".continue-code svg").screenshot();
  await context.setOffline(true);
  await page.reload();
  await page.getByRole("button", { name: /Continue a previous visit/ }).click();
  await page.locator(".scanner input[type=file]").setInputFiles({
    name: "shopkeeper.png", mimeType: "image/png", buffer,
  });
  const pending = page.getByRole("checkbox", { name: /passbook/ });
  await expect(pending).toBeVisible();
  await expect(page.locator(".scanner")).toContainText("Atal Pension Yojana");
  await expect(page.locator(".scanner")).not.toContainText(accident);
  await expect(page.locator(".scanner")).toContainText("An online check was not possible");
  await button(page, "Next family").last().click();
  await page.getByRole("button", { name: /Continue a previous visit/ }).click();
  await expect(page.locator(".scanner input[type=file]")).toBeAttached();
  await expect(pending).toHaveCount(0);
});
