import { advanceTo } from "./questions";
import { test, expect, type Page } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

async function accessible(page: Page) {
  const report = await new AxeBuilder({ page }).analyze();
  expect(report.violations.map(v => [v.id, v.nodes.map(n => n.target)])).toEqual([]);
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
}

test("samples, live changes, documents and reset on a small phone", async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 800 });
  await page.goto("/");
  await accessible(page);
  const requests: string[] = [];
  page.on("request", request => {
    if (request.url() !== new URL("/village.svg", page.url()).href) requests.push(request.resourceType());
  });
  await page.getByRole("button", { name: /Shopkeeper/ }).click();
  const pension = page.getByRole("article").filter({ hasText: "National Pension Scheme for Traders" });
  await expect(pension).toContainText("Likely eligible");
  await expect(pension).toContainText("Missing — Savings");
  await pension.locator("summary").click();
  await pension.getByRole("group", { name: /passbook/ }).getByText("Ready", { exact: true }).click();
  await expect(pension).toContainText("All listed items ready");
  await expect(pension.getByText("Official source", { exact: false })).toHaveAttribute("href", /^https:/);
  await accessible(page);
  await page.getByText("Edit answers").click();
  await accessible(page);
  await page.getByRole("textbox", { name: /How old/ }).fill("72");
  await expect(page.getByRole("status")).toContainText("7 Not eligible");
  await expect(page.locator(".question fieldset")).toHaveCount(1);
  await expect(page.getByText("Step 1 of 4")).toBeVisible();
  await page.getByText("View results").click();
  await expect(page.locator(".badge", { hasText: "Not eligible" })).toHaveCount(7);
  await page.getByRole("button", { name: "Next family" }).click();
  await page.getByText("Find eligible schemes").click();
  await expect(page.getByRole("textbox", { name: /How old/ })).toHaveValue("");
  await expect(page.locator("[aria-pressed=true]")).toHaveCount(0);
  await expect(page.getByRole("status")).toContainText("8 Need more information");
  await page.getByText("View results").click();
  await expect(page.locator(".readiness")).toHaveText(Array(7).fill("Document readiness unconfirmed"));
  expect(requests).toEqual([]);
  expect(await page.evaluate(() => localStorage.length + sessionStorage.length)).toBe(0);
});

test("farm worker and retired examples are independent", async ({ page }) => {
  await page.goto("/");
  await page.getByText("Farm worker").click();
  await expect(page.locator(".badge", { hasText: "Likely eligible" })).toHaveCount(4);
  await page.getByRole("button", { name: "Next family" }).click();
  await page.getByText("Retired couple").click();
  await expect(page.locator(".badge", { hasText: "Not eligible" })).toHaveCount(8);
  await page.getByText("Edit answers").click();
  await page.getByRole("group", { name: /How old/ }).getByText("Not sure").click();
  await expect(page.getByRole("status")).toContainText("4 Need more information");
});

test("new applicant can answer by keyboard and review missing information", async ({ page }) => {
  await page.goto("/");
  // Navigation can finish before React commits the first interactive frame.
  const start = page.getByRole("button", { name: "Find eligible schemes" });
  await expect(start).toBeVisible();
  await page.keyboard.press("Tab");
  await expect(page.getByRole("combobox", { name: "Language" })).toBeFocused();
  await page.keyboard.press("Tab");
  await expect(start).toBeFocused();
  await page.keyboard.press("Enter");
  const age = page.getByRole("textbox", { name: /How old/ });
  await age.fill("131");
  await expect(page.getByRole("alert")).toBeVisible();
  await age.fill("45");
  await advanceTo(page, /participating bank/);
  await page.getByRole("group", { name: /participating bank/ }).getByText("No", { exact: true }).click();
  await expect(page.getByRole("status")).toContainText("6 Not eligible");
  await page.getByRole("group", { name: /participating bank/ }).getByText("Not sure").click();
  await page.getByText("View results").click();
  await expect(page.locator(".badge", { hasText: "Need more information" })).toHaveCount(4);
  await page.locator(".result").filter({ hasText: "Need more information" }).first().locator("summary").click();
  await expect(page.getByText(/Check this answer/).first()).toBeVisible();
});
