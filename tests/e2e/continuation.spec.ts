import { expect, test } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { en } from "../../src/i18n/en";
import { te } from "../../src/i18n/te";

test("a real sheet QR restores offline, never follows links and never sends its image", async ({page,context}) => {
  await page.setViewportSize({width:360,height:900});
  await page.addInitScript(() => {
    Object.defineProperty(navigator,"mediaDevices",{value:{getUserMedia:async () => {
      document.body.dataset.camera="requested";
      throw new Error();
    }}});
  });
  await page.goto("/");
  await expect(page.getByText(/Ready offline/)).toBeVisible({timeout:15000});
  await context.setOffline(true);
  await page.reload();
  await page.getByText("Shopkeeper",{exact:true}).click();
  await page.locator(".sheet-button").click();
  const qr = await page.locator(".continue-code svg").screenshot();
  const link = await page.locator(".source-codes svg").first().screenshot();
  await page.locator(".bar>button").click();
  await page.locator(".paths button").nth(3).click();
  const input = page.locator(".scanner input[type=file]");
  const upload = (buffer:Buffer) => input.setInputFiles({name:"sheet.png",mimeType:"image/png",buffer});
  const requests:string[] = [];
  page.on("request",r => {
    if (!/^\/assets\/[^/]+\.(js|woff2|woff)$/.test(new URL(r.url()).pathname) ||
        r.method()!=="GET" || r.postData() || new URL(r.url()).search ||
        new URL(r.url()).origin !== new URL(page.url()).origin) requests.push(r.resourceType());
  });
  await expect(page.locator("body")).not.toHaveAttribute("data-camera","requested");
  await page.getByText(en.continueCamera,{exact:true}).click();
  await expect(page.locator("body")).toHaveAttribute("data-camera","requested");
  await expect(page.getByText(en.continueDenied)).toBeVisible();
  const location = page.url();
  await upload(link);
  await expect(page.getByText(en.continueBad)).toBeVisible();
  expect(page.url()).toBe(location);
  expect(context.pages()).toHaveLength(1);
  await upload(qr);
  await expect(page.getByText(en.continueRestored)).toBeVisible();
  await expect(page.getByText(en.continueLocal)).toBeVisible();
  const item = page.getByRole("checkbox",{name:/passbook/});
  await item.check();
  await expect(item).toBeChecked();
  expect((await new AxeBuilder({page}).analyze()).violations.map(v=>v.id)).toEqual([]);
  await page.locator(".language select").selectOption("te");
  await expect(page.getByText(te.continueRestored)).toBeVisible();
  await page.locator(".scanner button").last().click();
  expect(requests).toEqual([]);
  await page.locator(".paths button").nth(3).click();
  await expect(page.getByText(te.continueRestored)).toHaveCount(0);
});

test("missing decoder makes offline readiness fail safely", async ({page,context}) => {
  await page.goto("/");
  await expect(page.getByText(/Ready offline/)).toBeVisible({timeout:15000});
  await context.setOffline(true);
  expect(await page.evaluate(async () => {
    for (const name of await caches.keys()) {
      const cache = await caches.open(name);
      const file = (await cache.keys()).find(r=>new URL(r.url).pathname.startsWith("/assets/reader-"));
      if (file) return cache.delete(file);
    }
    return false;
  })).toBe(true);
  await page.reload();
  await expect(page.locator("footer")).toContainText("Offline files incomplete");
  await page.locator(".paths button").nth(3).click();
  await page.getByText(en.continueCamera,{exact:true}).click();
  await expect(page.getByText(en.continueDenied)).toBeVisible();
});
