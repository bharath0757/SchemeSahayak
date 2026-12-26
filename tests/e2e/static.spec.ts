import { expect, test } from "@playwright/test";

test.use({ javaScriptEnabled: false });

test("the purpose and setup instructions are visible without JavaScript", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { name: "SchemeSahayak" })).toBeVisible();
  await expect(page.getByText(/review missing documents/)).toBeVisible();
  await expect(page.getByText(/Enable JavaScript and reload/)).toBeVisible();
  await expect(page.locator('meta[name="description"]')).toHaveAttribute("content", /welfare schemes/);
});
