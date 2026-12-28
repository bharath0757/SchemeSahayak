// Verify old and new clients with actual archived and current builds at one
// origin. The intercepted releases come from SQL, not synthetic scheme facts.
import { createServer } from "node:http";
import { readFileSync } from "node:fs";
import { readFile } from "node:fs/promises";
import { extname } from "node:path";
import { chromium, expect } from "@playwright/test";

function publication(revision, file) {
  return {revision, reviewed:true, schemes:JSON.parse(readFileSync("migrations/"+file,"utf8").split("$catalog$")[1])};
}
const v4 = publication(4,"20261228063423_publish_reviewed_catalog_v4.sql");
const v6 = publication(6,"20261228164143_publish_reviewed_catalog_v6.sql");
const approved = publication(8,"20261228171926_publish_reviewed_catalog_v8.sql");
expect(v6.schemes).toEqual(v4.schemes.map(row=>({...row,version:row.version+1,teluguReviewRequired:false})));
expect(approved.schemes).toHaveLength(8);

for (const [previous, cacheVersion] of [[v4,2],[v6,3]]) {
  await verifyUpgrade(previous, cacheVersion);
}

async function verifyUpgrade(previous, cacheVersion) {
  const archive = ".compat-v" + previous.revision;
  const oldSnapshot = JSON.parse(readFileSync(archive+"/src/generated/snapshot.json","utf8"));
  expect(oldSnapshot.revision).toBe(previous.revision-1);
  expect(oldSnapshot.schemes).toEqual(previous.schemes);

  let release = previous;
  let nextBuild = false;
  const mime = {".html":"text/html",".js":"text/javascript",".css":"text/css",
    ".svg":"image/svg+xml",".woff2":"font/woff2",".woff":"font/woff",".webmanifest":"application/manifest+json"};
  const server = createServer(async (request,response)=>{
    const pathname = new URL(request.url,"http://localhost").pathname;
    const file = pathname === "/" ? "/index.html" : pathname;
    response.setHeader("Cache-Control","no-store");
    if (!/^\/(assets\/)?[a-z0-9_.-]+$/i.test(file) || file.includes(".."))
      return response.writeHead(404).end();
    try {
      const data = await readFile((nextBuild ? "dist" : archive+"/dist")+file);
      response.writeHead(200,{"Content-Type":mime[extname(file)] || "application/octet-stream"}).end(data);
    } catch { response.writeHead(404).end(); }
  });
  await new Promise(resolve=>server.listen(0,"127.0.0.1",resolve));
  const origin = "http://127.0.0.1:"+server.address().port;
  const browser = await chromium.launch({channel:process.env.PLAYWRIGHT_CHANNEL});
  try {
    const context = await browser.newContext();
    await context.route("https://example.invalid/**",route=>route.request().url().includes("/rest/scheme_catalog")
      ? route.fulfill({json:[release],headers:{"access-control-allow-origin":"*"}}) : route.abort());
    const page = await context.newPage();
    const version = n=> page.locator("footer").getByText(new RegExp("Updated schemes.*v"+n));
    const oldCache = () => page.evaluate(async version=>{
      const cache = await caches.open("scheme-public-v"+version);
      const entry = await cache.match("/public-data/catalog-v"+version+".json");
      return entry ? await entry.json() : null;
    },cacheVersion);
    await page.goto(origin);
    await expect(version(previous.revision)).toBeVisible();
    await expect(page.locator(".offline-ready")).toBeVisible({timeout:15000});
    await expect.poll(oldCache).toMatchObject({revision:previous.revision});
    const saved = await oldCache();
    release = approved;
    const arrival = page.waitForResponse(r=>r.url().includes("/rest/scheme_catalog")&&r.request().method()==="GET");
    await page.reload();
    expect((await (await arrival).json())[0].revision).toBe(approved.revision);
    await page.waitForLoadState("networkidle");
    await expect(version(previous.revision)).toBeVisible();
    expect(await oldCache()).toEqual(saved);
    await context.setOffline(true);
    expect((await page.reload()).fromServiceWorker()).toBe(true);
    await expect(version(previous.revision)).toBeVisible();
    await page.getByText("Shopkeeper",{exact:true}).click();
    const results = await page.locator(".badge").allTextContents();
    expect(results).toHaveLength(8);
    await page.locator(".language select").selectOption("te");
    await expect(page.locator("html")).toHaveAttribute("lang","te");
    await expect(page.locator(".language small")).toHaveCount(previous.revision === 4 ? 1 : 0);
    await context.setOffline(false);
    nextBuild = true;
    // The new worker waits until the old visit's tab closes.
    const state = await page.evaluate(async()=>{
      const registration = await navigator.serviceWorker.ready;
      return new Promise((resolve,reject)=>{
        const timeout = setTimeout(()=>reject(Error("No terminal worker state")),20000);
        registration.addEventListener("updatefound",()=>{
          const installing = registration.installing;
          installing.addEventListener("statechange",()=>{
            if (["redundant","installed"].includes(installing.state)) {
              clearTimeout(timeout);resolve(installing.state);
            }
          });
        },{once:true});
        registration.update().catch(reject);
      });
    });
    expect(state).toBe("installed");
    await expect(page.locator(".badge")).toHaveCount(8);
    await page.close();
    const fresh = await context.newPage();
    await fresh.goto(origin);
    await expect(fresh.locator("footer")).toContainText(/Updated schemes.*v8/);
    await expect(fresh.locator(".offline-ready")).toBeVisible({timeout:15000});
    const cachesAfter = await fresh.evaluate(async version=>{
      const read = async (name,key)=>{
        const response = await (await caches.open(name)).match(key);
        return response ? await response.json() : null;
      };
      return [await read("scheme-public-v"+version,"/public-data/catalog-v"+version+".json"),
        await read("scheme-public-v4","/public-data/catalog-v4.json")];
    },cacheVersion);
    expect(cachesAfter[0]).toEqual(saved);
    expect(cachesAfter[1]).toMatchObject({revision:approved.revision,schemes:approved.schemes});
    await context.setOffline(true);
    expect((await fresh.reload()).fromServiceWorker()).toBe(true);
    await expect(fresh.locator("footer")).toContainText(/Updated schemes.*v8/);
    await fresh.getByText("Shopkeeper",{exact:true}).click();
    expect(await fresh.locator(".badge").allTextContents()).toEqual(results);
    await fresh.locator(".language select").selectOption("te");
    await expect(fresh.locator("html")).toHaveAttribute("lang","te");
    await expect(fresh.locator(".language small")).toHaveCount(0);
    await expect(fresh.locator(".badge")).toHaveCount(8);
    console.log("Archived app retained v"+previous.revision+" and the upgraded app used v8 offline.");
  } finally {
    await browser.close();
    server.close();
  }
}
