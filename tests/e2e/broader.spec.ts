import { expect, test } from "@playwright/test";

test("senior threshold and conditional questions on a new check", async ({ page }) => {
  await page.goto("/");
  await page.getByText("Start a new check").click();
  const group = (name: RegExp) => page.getByRole("group", { name });
  const yes = (name: RegExp) => group(name).getByRole("button", { name: "Yes", exact: true }).click();
  const age = page.getByRole("textbox", { name: /How old/ });
  await age.fill("69");
  await expect(group(/Indian citizen/)).toHaveCount(0);
  await age.fill("70");
  await yes(/Indian citizen/);
  await expect(group(/group covered by Stree/)).toHaveCount(0);
  await yes(/domiciled/);
  await yes(/group covered by Stree/);
  await group(/domiciled/).getByText("Not sure").click();
  await expect(group(/group covered by Stree/)).toHaveCount(0);
  await expect(group(/government-aided/)).toHaveCount(0);
  await yes(/enrolled in Balvatika/);
  await expect(group(/attend school/)).toHaveCount(0);
  await yes(/government-aided/);
  await expect(group(/attend school/)).toBeVisible();
  await page.getByText("View results").click();
  const senior = page.getByRole("article").filter({ hasText: "Vay Vandana" });
  await expect(senior).toContainText("Likely eligible");
  await expect(senior).toContainText("Document readiness unconfirmed");
  await expect(page.getByRole("article").filter({ hasText: "Stree Shakti" })).toContainText("Need more information");
});

test("three generations plan includes health, school and transport offline", async ({ page, context }) => {
  await page.goto("/");
  await expect(page.getByText(/Ready offline/)).toBeVisible({ timeout: 15000 });
  await context.setOffline(true);
  await page.reload();
  await page.getByText("Three generations", { exact: true }).click();
  await page.getByRole("button", { name: "Visit planner", exact: true }).click();
  await expect(page.locator(".visit")).toHaveCount(5);
  const office = (name: string) => page.getByRole("region", { name, exact: true });
  await expect(office("School")).toContainText("Member 3");
  await expect(office("School").locator(".packing")).toHaveCount(0);
  await expect(office("Ayushman portal or app")).toContainText("Member 2");
  await expect(office("APSRTC bus service")).toContainText("Member 3");
  await page.locator(".language select").selectOption("te");
  await expect(office("పాఠశాల")).toContainText("పీఎం పోషణ్");
  await expect(office("ఆయుష్మాన్ పోర్టల్ లేదా యాప్")).toContainText("వయ వందన");
  await expect(office("ఏపీఎస్‌ఆర్టీసీ బస్సు సేవ")).toContainText("స్త్రీ శక్తి");
});
