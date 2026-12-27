import { test, expect, type Page } from "@playwright/test";
import { te } from "../../src/i18n/te";

const ready = (page: Page) => expect(page.locator(".offline-ready")).toBeVisible({timeout:15000});
const incomplete = (page: Page) => expect(page.locator("footer")).toContainText("Offline files incomplete");
const recheck = (page: Page) => page.evaluate(() => window.dispatchEvent(new Event("pageshow")));

test("old, missing and damaged files cannot count towards the active release", async ({page,context}) => {
  await page.goto("/");
  await ready(page);
  await context.setOffline(true);
  await page.getByText("Find eligible schemes").click();
  const age = page.getByRole("textbox",{name:/How old/});
  await age.fill("39");
  const changed = await page.evaluate(async () => {
    const name = (await caches.keys()).find(n => n.startsWith("workbox-precache"))!;
    const cache = await caches.open(name);
    const files = await cache.keys();
    const removed = [];
    for (const prefix of ["te-","noto-sans-telugu-","reader-","VisitPlanner-","ActionSheet-","Priorities-"]) {
      const request = files.find(r => new URL(r.url).pathname.startsWith("/assets/"+prefix))!;
      const stale = new URL(request.url);
      stale.searchParams.set("__WB_REVISION__","older");
      await cache.put(stale, (await cache.match(request))!);
      if (await cache.delete(request)) removed.push(new URL(request.url).pathname);
    }
    // The static entry contains the scheme snapshot, guide book and invented examples.
    const entry = files.find(r => /\/index-.*\.js$/.test(new URL(r.url).pathname))!;
    await cache.put(entry,new Response("incomplete",{headers:{"content-type":"text/javascript"}}));
    return [...removed,new URL(entry.url).pathname];
  });
  expect(changed).toHaveLength(7);
  await recheck(page);
  await incomplete(page);
  await expect(page.locator(".offline-ready")).toHaveCount(0);
  await expect(page.getByText("Repair offline files")).toHaveCount(0);
  await context.setOffline(false);
  const repair = page.getByRole("button",{name:"Repair offline files"});
  await expect(repair).toBeVisible();
  const requests: string[] = [];
  page.on("request",r => {
    const url = new URL(r.url());
    if (!url.searchParams.has("offline-repair")) return;
    expect(url.origin).toBe(new URL(page.url()).origin);
    expect(url.search).toBe("?offline-repair=1");
    expect(r.method()).toBe("GET");
    expect(r.postData()).toBeNull();
    requests.push(url.pathname);
  });
  await repair.click();
  await ready(page);
  expect(requests.sort()).toEqual(changed.sort());
  await expect(age).toHaveValue("39");
  await context.setOffline(true);
  expect((await page.reload())?.fromServiceWorker()).toBe(true);
  await ready(page);
  await page.locator(".language select").selectOption("te");
  await expect(page.locator("footer")).toContainText(te.readyOffline);
  await expect(page.locator("footer")).toContainText(te.offlineScope);
  await expect(page.locator(".examples button")).toHaveCount(4);
});

test("a corrupt exact cache entry cannot pass merely by retaining its URL", async ({page,context}) => {
  await page.goto("/");
  await ready(page);
  await context.setOffline(true);
  await page.evaluate(async () => {
    const cache = await caches.open((await caches.keys()).find(n=>n.startsWith("workbox-precache"))!);
    const file = (await cache.keys()).find(r=>r.url.includes("/assets/reader-"))!;
    await cache.put(file,new Response("<html>offline</html>",{headers:{"content-type":"text/javascript"}}));
  });
  await recheck(page);
  await incomplete(page);
  await page.getByText("Farm worker",{exact:true}).click();
  await expect(page.locator(".result")).toHaveCount(8);
});

for (const width of [360,1366]) {
  test("offline instructions at "+width+"px in both languages",async ({page,context})=>{
    await page.setViewportSize({width,height:width===360 ? 800 : 900});
    await page.goto("/");
    await ready(page);
    await context.setOffline(true);
    await page.reload();
    for (const lang of ["en","te"]) {
      await page.locator(".language select").selectOption(lang);
      await expect(page.locator("html")).toHaveAttribute("lang", lang);
      await ready(page);
      await page.evaluate(async () => {
        await document.fonts.ready;
        window.scrollTo(0,document.documentElement.scrollHeight);
      });
      await expect(page.locator(".offline-ready")).toBeInViewport();
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
      await page.screenshot({path:"design-review/"+width+"-"+lang+"-offline.png"});
    }
  });
}
