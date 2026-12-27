import { test, expect, type Page } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

const age = (page: Page) => page.getByRole("textbox", { name: /How old/ });
const button = (page: Page, name: string) => page.getByRole("button", { name, exact: true });
const card = (page: Page, number: number) => page.getByRole("region", { name: new RegExp("^Member " + number) });

async function checkLayout(page: Page) {
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  const scan = await new AxeBuilder({ page }).analyze();
  expect(scan.violations.map(v => v.id)).toEqual([]);
}

async function pages(page: Page, count: number) {
  await page.evaluate(() => document.fonts.ready);
  const pdf = await page.pdf({ preferCSSPageSize: true });
  const pages = pdf.toString("latin1").match(/\/Type\s*\/Page\b/g)?.length ?? 0;
  // Family plan and QR precede the per-member detail pages.
  expect(pages).toBeGreaterThanOrEqual(count + 1);
  expect(pages).toBeLessThanOrEqual(count + 3);
  await expect(page.locator(".member-page")).toHaveCount(count);
  await expect(page.locator(".continue-code svg")).toHaveCount(1);
}

test("family changes keep answers separate, enforce the limit and clear everyone", async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 780 });
  await page.goto("/");
  await button(page, "Find eligible schemes").click();
  const sent: string[] = [];
  page.on("request", req => {
    if (["fetch","xhr","beacon"].includes(req.resourceType())) sent.push(req.method());
  });
  await page.getByLabel("Relation (optional)").selectOption("Parent");
  await age(page).fill("72");
  await button(page, "Add member").click();
  await expect(age(page)).toHaveValue("");
  await expect(page.getByLabel("Relation (optional)")).toHaveValue("");
  await age(page).fill("25");
  await button(page, "Family summary").click();
  await expect(card(page, 1)).toContainText("5 Not eligible");
  await expect(card(page, 2)).toContainText("7 Need more information");
  await card(page, 1).getByText("Edit answers").click();
  await expect(age(page)).toHaveValue("72");
  await age(page).fill("15");
  for (let i = 3; i <= 8; i++) await button(page, "Add member").click();
  await expect(button(page, "Add member")).toHaveCount(0);
  await button(page, "Family summary").click();
  await expect(page.getByText("64 checks across 8 members")).toBeVisible();
  await card(page, 2).getByText("Remove", { exact: true }).click();
  await button(page, "Cancel").click();
  await expect(card(page, 2)).toBeVisible();
  await card(page, 2).getByText("Remove", { exact: true }).click();
  await button(page, "Confirm removal").click();
  await expect(card(page, 2)).toHaveCount(0);
  await expect(card(page, 8)).toBeVisible();
  await button(page, "Add member").click();
  await expect(age(page)).toHaveValue("");
  await button(page, "Family summary").click();
  await card(page, 1).getByText("Edit answers").click();
  await expect(age(page)).toHaveValue("15");
  await expect(page.getByLabel("Relation (optional)")).toHaveValue("Parent");
  expect(sent).toEqual([]);
  await button(page, "Family summary").click();
  await button(page, "Open family action sheet").click();
  await expect(page.locator(".member-page")).toHaveCount(8);
  await pages(page, 8);
  await button(page, "Next family").click();
  await button(page, "Find eligible schemes").click();
  await expect(age(page)).toHaveValue("");
  await expect(page.getByLabel("Relation (optional)")).toHaveValue("");
  await button(page, "Family summary").click();
  await expect(page.locator(".member-card")).toHaveCount(1);
  expect(await page.evaluate(() => localStorage.length + sessionStorage.length)).toBe(0);
});

test("multi-member sample works offline with per-person decisions and bilingual pages", async ({ page, context }) => {
  await page.setViewportSize({ width: 360, height: 800 });
  await page.goto("/");
  await expect(page.getByText(/Ready offline/)).toBeVisible({ timeout: 15000 });
  await context.setOffline(true);
  await page.reload();
  await page.getByText("Three generations", { exact: true }).click();
  await expect(page.getByText("24 checks across 3 members")).toBeVisible();
  await expect(card(page, 1)).toContainText("4 Likely eligible");
  await expect(card(page, 3)).toContainText("6 Not eligible");
  await checkLayout(page);
  await card(page, 1).getByText("View results").click();
  await expect(page.locator(".badge")).toHaveCount(8);
  const pension = page.getByRole("article").filter({ hasText: "Shram Yogi" }).first();
  await pension.locator("summary").click();
  await pension.getByRole("group", { name: /passbook/ }).getByText("Missing", { exact: true }).click();
  await button(page, "Family summary").click();
  await card(page, 3).getByText("Edit answers").click();
  await expect(age(page)).toHaveValue("11");
  await page.getByRole("group", { name: /How old/ }).getByText("Not sure").click();
  await button(page, "Family summary").click();
  await expect(card(page, 3)).toContainText("6 Need more information");
  await button(page, "Open family action sheet").click();
  const members = page.locator(".member-page");
  await expect(members).toHaveCount(3);
  await expect(members.first()).toContainText("Missing — savings or Jan Dhan passbook");
  await expect(members.last()).not.toContainText("Missing —");
  await expect(page.locator(".sheet-row")).toHaveCount(24);
  await pages(page, 3);
  await button(page, "తెలుగు").click();
  await expect(members.last()).toContainText("సంతానం");
  await checkLayout(page);
  await pages(page, 3);
  await page.getByText("Back to family summary", { exact: false }).click();
  await expect(card(page, 1)).toContainText("4 Likely eligible");
  await button(page, "Next family").click();
  await page.getByText("Three generations", { exact: true }).click();
  await expect(card(page, 3)).toContainText("6 Not eligible");
});
