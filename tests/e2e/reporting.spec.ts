import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

test("volunteer dialog is optional, keyboard accessible and never blocks screening", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 740 });
  await page.goto("/");
  const trigger = page.getByRole("button", { name: "Report a wrong rule" });
  await trigger.focus();
  await page.keyboard.press("Enter");
  const dialog = page.getByRole("dialog");
  await expect(dialog).toBeVisible();
  expect((await new AxeBuilder({ page }).analyze()).violations.map(v => v.id)).toEqual([]);
  await page.keyboard.press("Escape");
  await expect(trigger).toBeFocused();
  await page.getByText("Find eligible schemes").click();
  await expect(trigger).toHaveCount(0);
  await expect(page.getByRole("textbox", { name: /How old/ })).toBeVisible();
});

test("configured volunteer login handles errors without leaking credentials", async ({ page }) => {
  test.skip(!process.env.TEST_PUBLIC_CATALOG || !!process.env.PREVIEW_URL, "Dummy endpoint only");
  await page.route("https://example.invalid/**", route => route.abort());
  await page.goto("/");
  await page.getByRole("button", { name: "Report a wrong rule" }).click();
  const dialog = page.getByRole("dialog");
  await dialog.getByText("Create a volunteer account").click();
  await expect(dialog.getByLabel(/Password/)).toHaveAttribute("minlength", "12");
  await dialog.getByText("Use an existing account").click();
  await dialog.getByLabel("Volunteer email").fill("volunteer@example.invalid");
  await dialog.getByLabel("Password").fill("synthetic example only");
  await dialog.getByRole("button", { name: "Sign in" }).click();
  await expect(dialog.getByRole("alert")).toBeVisible({ timeout: 15000 });
  await expect(dialog.getByLabel("Password")).toHaveValue("");
  expect(await page.evaluate(() => localStorage.length + sessionStorage.length)).toBe(0);
  expect((await new AxeBuilder({ page }).analyze()).violations.map(v => v.id)).toEqual([]);
});
