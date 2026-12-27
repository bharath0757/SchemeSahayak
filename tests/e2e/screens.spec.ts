import { test, expect } from "@playwright/test";

for (const width of [360, 1366]) {
  for (const lang of ["en", "te"]) {
    test(`review the four main screens at ${width}px in ${lang}`, async ({ page }) => {
      await page.setViewportSize({ width, height: width === 360 ? 900 : 960 });
      await page.goto("/");
      await page.locator(".language select").selectOption(lang);
      await expect(page.locator("html")).toHaveAttribute("lang", lang);
      async function capture(name: string) {
        await page.evaluate(async () => {
          await document.fonts.ready;
          window.scrollTo(0, 0);
          await Promise.all(document.getAnimations().map(animation => animation.finished));
        });
        expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
        const targets = page.locator("main button:visible,header select");
        expect(await targets.evaluateAll(nodes => nodes.filter(node => node.getBoundingClientRect().height < 48)
          .map(node => node.tagName + " " + node.className))).toEqual([]);
        await page.screenshot({ path: `design-review/${width}-${lang}-${name}.png` });
      }
      const paths = page.locator(".paths button");
      await expect(paths).toHaveCount(4);
      await capture("home");
      await paths.nth(1).click();
      await expect(page.locator(".ledger button[aria-pressed=true]")).toHaveCount(1);
      await capture("passbook");
      await page.locator(".entry .debit-options button").first().click();
      await page.locator(".entry select").nth(2).selectOption("6");
      await page.locator(".entry select").nth(3).selectOption("2026");
      await page.locator(".book .primary").click();
      await capture("cover-card");
      await page.locator(".future button").first().click();
      await paths.first().click();
      await page.locator(".amount input").fill("32");
      await page.locator(".step-controls .primary").click();
      await page.locator(".question .choices button").nth(1).click();
      await capture("question");
      await page.locator(".bar>button").click();
      await page.locator(".examples button").first().click();
      await expect(page.locator(".result")).toHaveCount(8);
      await capture("results");
      await page.locator(".plan-button").click();
      await page.locator(".priorities").waitFor();
      await capture("priorities");
      await page.locator(".sheet-button").click();
      await page.locator(".continue-code svg").waitFor();
      await capture("action-sheet");
      await page.locator(".bar>button").click();
      await paths.nth(3).click();
      await capture("scanner");
    });
  }
}
