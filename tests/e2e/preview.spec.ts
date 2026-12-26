import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

test("public preview opens without a login", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  await expect(page.getByRole("status")).not.toContainText("Checking", { timeout: 15000 });
  if (!process.env.PREVIEW_URL) {
    await expect(page.getByRole("status")).toContainText("untested");
  }
  expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([]);
});

test("fresh visitor sees only the published row", async ({ page }) => {
  test.skip(!process.env.PREVIEW_URL, "Requires a live preview");
  const response = page.waitForResponse((res) =>
    new URL(res.url()).pathname.endsWith("/rest/access_probe") && res.request().method() === "GET"
  );
  await page.goto("/");
  const res = await response;
  const headers = await res.request().allHeaders();
  expect(Boolean(headers.apikey)).toBe(true);
  expect(Boolean(headers.authorization || headers.cookie)).toBe(false);
  expect([...new URL(res.url()).searchParams.keys()]).toEqual(["select"]);
  expect(res.status()).toBe(200);
  expect(await res.json()).toEqual([{ id: "public-check" }]);
  await expect(page.getByRole("status")).toContainText("Only the published");
});
