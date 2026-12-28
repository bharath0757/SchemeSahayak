import { expect, test } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

test("four paths, sample debits and Back work without sending an observation", async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 800 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  // Resolve the one public catalog read before entering answers. A failed dummy
  // endpoint can otherwise retry during the interaction and mask the cause.
  const simulated = process.env.TEST_PUBLIC_CATALOG === "1" && !process.env.PREVIEW_URL;
  if (simulated) {
    await page.route("https://example.invalid/**", route => route.fulfill({
      json: [], headers: { "access-control-allow-origin": "*" },
    }));
  }
  const startup = simulated ? page.waitForResponse(response =>
    response.url().startsWith("https://example.invalid/rest/scheme_catalog") &&
    response.request().method() === "GET") : undefined;
  await page.goto("/", { waitUntil: "networkidle" });
  const response = await startup;
  if (response) {
    expect(response.request().postData()).toBeNull();
    expect([...new URL(response.url()).searchParams.entries()]).toEqual([["select", "revision,schemes,reviewed"]]);
  }
  await expect(page.getByText(/Ready offline/)).toBeVisible({ timeout: 15000 });
  const choices = page.locator(".paths button");
  await expect(choices).toHaveCount(4);
  expect(await choices.evaluateAll(items => items.every(item => item.clientHeight >= 48))).toBe(true);
  const sent: string[] = [];
  page.on("request", r => sent.push(r.method() + ' ' + r.resourceType() + ' ' + new URL(r.url()).pathname));
  await choices.nth(1).click();
  await expect(page.getByText("Invented example")).toBeVisible();
  await page.getByText("₹100").click();
  await expect(page.locator(".ledger [aria-pressed=true]")).toHaveText(/₹100/);
  await expect(page.locator(".caution")).toContainText("cannot confirm");
  expect((await new AxeBuilder({ page }).analyze()).violations.map(v => v.id)).toEqual([]);
  const entry = page.locator(".entry").first();
  await entry.getByText("₹436", {exact:true}).click();
  await entry.locator("select").nth(2).selectOption("6");
  await entry.locator("select").nth(3).selectOption("2026");
  await expect(entry).toContainText("PMJJBY");
  await entry.locator("select").last().selectOption("dispute");
  await expect(entry).toContainText("consent record");
  await page.getByText("Add another entry").click();
  const second = page.locator(".entry").last();
  await second.locator("select").nth(1).selectOption("2");
  await second.getByText("No debit seen").click();
  await page.getByText("Family Cover Card").click();
  await expect(second).toContainText("Account 2");
  await expect(page.locator(".book")).toContainText("nominee");
  await expect(page.locator(".example-book")).toHaveCount(0);
  expect((await new AxeBuilder({ page }).analyze()).violations.map(v => v.id)).toEqual([]);
  const back = page.getByRole("button", { name: "← Back", exact: true });
  await back.click();
  await expect(choices.nth(1)).toBeFocused();
  await choices.nth(1).click();
  await expect(page.locator(".entry")).toHaveCount(1);
  await expect(page.locator(".entry [aria-pressed=true]")).toHaveCount(0);
  await page.locator(".book").getByText("Next family").click();
  await choices.nth(2).click();
  await expect(page.locator(".guide-directory")).toContainText("Claim guides");
  await page.locator(".guide-directory .guide-button").first().click();
  await expect(page.getByRole("dialog")).toContainText("30 days of death");
  await page.keyboard.press("Escape");
  await expect(page.getByRole("dialog")).toHaveCount(0);
  await back.click();
  await choices.nth(3).click();
  await expect(page.locator(".future")).toContainText("Choose QR image");
  await back.click();
  await choices.first().click();
  const age = page.getByRole("textbox", { name: /How old/ });
  await age.fill("38");
  await page.getByText("Next question").click();
  await back.click();
  await expect(age).toHaveValue("38");
  await page.getByText("View results").click();
  await page.getByRole("button", { name: "Next family", exact: true }).click();
  expect(sent).toEqual([]);
});

test("an evicted translation prevents a false offline-ready message", async ({ page, context }) => {
  await page.goto("/");
  await expect(page.getByText(/Ready offline/)).toBeVisible({ timeout: 15000 });
  await context.setOffline(true);
  // Each Playwright test has an isolated profile and its own worker cache.
  expect(await page.evaluate(async () => {
    for (const name of await caches.keys()) {
      if (!name.startsWith("workbox-precache")) continue;
      const cache = await caches.open(name);
      const files = await cache.keys();
      const entry = files.find(r => /^\/assets\/index-.*\.js$/.test(new URL(r.url).pathname));
      if (!entry || !new URL(entry.url).searchParams.has("__WB_REVISION__")) {
        throw new Error("The main script needs a revision for a fresh install request");
      }
      const file = files.find(r => /^\/assets\/te-.*\.js$/.test(new URL(r.url).pathname));
      if (file) return cache.delete(file);
    }
    return false;
  })).toBe(true);
  await page.reload();
  await expect(page.locator("footer")).toContainText("Offline files incomplete");
  await page.getByText("Find eligible schemes").click();
  await expect(page.getByRole("textbox", { name: /How old/ })).toBeVisible();
});
