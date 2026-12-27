// Serve two real builds at the same origin. The old app must survive a broken
// release, then hand over only after a complete install and the old tab closes.
import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { extname } from "node:path";
import { chromium, expect } from "@playwright/test";

const mime = {
  ".html":"text/html", ".js":"text/javascript", ".css":"text/css", ".svg":"image/svg+xml",
  ".woff2":"font/woff2", ".woff":"font/woff", ".webmanifest":"application/manifest+json",
};
let mode = "previous";
let interrupted = 0;
const server = createServer(async (request,response) => {
  const path = new URL(request.url,"http://localhost").pathname;
  const file = path === "/" ? "/index.html" : path;
  response.setHeader("Cache-Control","no-store");
  if (!/^\/(assets\/)?[a-z0-9_.-]+$/i.test(file) || file.includes(".."))
    return response.writeHead(404).end();
  if (mode==="broken" && file.startsWith("/assets/reader-")) {
    interrupted++;
    return response.writeHead(503).end();
  }
  try {
    const bytes = await readFile((mode==="previous" ? ".compat/dist" : "dist")+file);
    response.writeHead(200,{"Content-Type":mime[extname(file)] || "application/octet-stream"}).end(bytes);
  } catch { response.writeHead(404).end(); }
});
await new Promise(resolve => server.listen(0,"127.0.0.1",resolve));
const origin = "http://127.0.0.1:"+server.address().port;
const browser = await chromium.launch({channel:process.env.PLAYWRIGHT_CHANNEL});
try {
  const context = await browser.newContext();
  await context.route("https://example.invalid/**",route => route.abort());
  const page = await context.newPage();
  await page.goto(origin);
  await expect(page.getByText(/Ready offline/)).toBeVisible({timeout:15000});
  await page.waitForFunction(() => !!navigator.serviceWorker.controller);
  async function install() {
    return page.evaluate(async () => {
      const registration = await navigator.serviceWorker.ready;
      return new Promise((resolve,reject) => {
        const timeout = setTimeout(()=>reject(Error("No terminal worker state")),20000);
        registration.addEventListener("updatefound",() => {
          const installing = registration.installing;
          installing.addEventListener("statechange",() => {
            if (["redundant","installed"].includes(installing.state)) {
              clearTimeout(timeout);
              resolve(installing.state);
            }
          });
        },{once:true});
        registration.update().catch(reject);
      });
    });
  }
  mode = "broken";
  expect(await install()).toBe("redundant");
  expect(interrupted).toBeGreaterThan(0);
  await context.setOffline(true);
  expect((await page.reload()).fromServiceWorker()).toBe(true);
  await page.getByText("Farm worker",{exact:true}).click();
  await expect(page.locator(".badge")).toHaveCount(5);
  mode = "complete";
  await context.setOffline(false);
  expect(await install()).toBe("installed");
  await expect(page.locator(".badge")).toHaveCount(5);
  const activation = context.serviceWorkers().find(worker => worker.url().endsWith("/sw.js"));
  expect(activation).toBeDefined();
  await page.close();
  const fresh = await context.newPage();
  await fresh.goto(origin);
  await expect(fresh.locator(".offline-ready")).toBeVisible({timeout:15000});
  await context.setOffline(true);
  expect((await fresh.reload()).fromServiceWorker()).toBe(true);
  await fresh.getByText("Farm worker",{exact:true}).click();
  await expect(fresh.locator(".badge")).toHaveCount(8);
  console.log("Interrupted install kept five schemes. Complete retry reopened eight offline.");
} finally {
  await browser.close();
  server.close();
}
