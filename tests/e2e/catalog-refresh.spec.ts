import { expect, test } from "@playwright/test";
import { readFileSync } from "node:fs";
import type { Release } from "../../src/services/catalog";

test("a catalog update is saved for the next family and survives an outage", async ({ page }) => {
  test.skip(process.env.TEST_PUBLIC_CATALOG !== "1" || !!process.env.PREVIEW_URL,
    "Uses the second CI build with a dummy endpoint only");
  const data: Release = JSON.parse(readFileSync("src/generated/snapshot.json", "utf8"));
  data.reviewed = true;
  data.revision += 1;
  // A synthetic rule change only in the intercepted response. The invented
  // farm worker is 32. Never write this threshold into scheme data or SQL.
  const apy = data.schemes.find(s => s.id === "apy")!;
  const entry = apy.rules.find(rule => rule.field === "age");
  if (!entry || entry.field !== "age") throw Error("Expected APY age rule");
  entry.min = 33;
  entry.reason = "Fixture only: entry from 33";
  apy.version++;
  let release!: () => void;
  const gate = new Promise<void>(resolve => { release = resolve; });
  let outage = false;
  let interrupted = false;
  await page.route("https://example.invalid/**", async route => {
    if (!route.request().url().includes("/rest/scheme_catalog")) return route.abort();
    if (outage) return route.abort();
    if (interrupted) return route.fulfill({
      contentType: "application/json", headers: { "access-control-allow-origin": "*" },
      body: JSON.stringify([{ ...data, revision: data.revision + 1 }]).slice(0, -40),
    });
    await gate;
    await route.fulfill({ json: [data], headers: { "access-control-allow-origin": "*" } });
  });
  await page.goto("/");
  await page.getByText("Farm worker", { exact: true }).click();
  await expect(page.locator("footer")).toContainText("Bundled schemes");
  const badge = page.locator(".result").filter({hasText:apy.names.en}).locator(".badge");
  await expect(badge).toHaveText("Likely eligible");
  release();
  await expect.poll(() => page.evaluate(async () => {
    const cache = await caches.open("scheme-public-v4");
    const response = await cache.match("/public-data/catalog-v4.json");
    return response ? (await response.json()).revision : null;
  })).toBe(data.revision);
  await expect(page.locator("footer")).toContainText("Bundled schemes");
  await expect(badge).toHaveText("Likely eligible");
  const next = page.getByRole("button", { name: "Next family" });
  await next.click();
  await page.getByText("Farm worker", { exact: true }).click();
  await expect(badge).toHaveText("Not eligible");
  await next.click();
  await expect(page.locator("footer")).toContainText("Updated schemes");
  await expect(page.locator("footer")).toContainText("Some guides or examples are unavailable");
  await expect(page.locator(".offline-ready")).toHaveCount(0);
  await page.getByRole("button", { name: "Scheme rules" }).click();
  await expect(page.locator(".rule-origin")).toContainText("Downloaded schemes");
  await expect(page.locator(".rule-origin")).toContainText("Catalog version " + data.revision);
  await expect(page.locator(".rule-record").first()).toContainText("Version " + data.schemes[0]!.version);
  const record = page.locator(".rule-record").first();
  await record.locator("summary").click();
  await record.locator(".guide-button").click();
  const dialog = page.getByRole("dialog");
  await expect(dialog).toContainText("This guide does not match");
  await expect(dialog.locator(".guide-list")).toHaveCount(0);
  await expect(dialog.getByRole("link")).toHaveAttribute("href", data.schemes[0]!.sourceUrl!);
  await page.keyboard.press("Escape");
  // A truncated response must leave the complete cached revision intact.
  interrupted = true;
  const partial = page.waitForResponse(r => r.url().includes("/rest/scheme_catalog") && r.request().method() === "GET");
  await page.reload();
  await partial;
  await page.waitForLoadState("networkidle");
  await page.getByRole("button", { name: "Scheme rules" }).click();
  await expect(page.locator(".rule-origin")).toContainText("Catalog version " + data.revision);
  outage = true;
  await page.reload();
  await expect(page.locator("footer")).toContainText("Updated schemes");
  await page.getByText("Farm worker", { exact: true }).click();
  await expect(page.locator(".badge")).toHaveCount(8);
  await expect(badge).toHaveText("Not eligible");
  await page.context().setOffline(true);
  expect((await page.reload())?.fromServiceWorker()).toBe(true);
  await page.getByText("Farm worker", { exact: true }).click();
  await expect(badge).toHaveText("Not eligible");
});

// Run the same signed-out client against a JSONB-like release and bad updates.
// Never intercept the real preview or pass test values to the CLI.
test("only one reviewed complete catalog can replace the bundle", async ({ page, context }) => {
  test.skip(process.env.TEST_PUBLIC_CATALOG !== "1" || !!process.env.PREVIEW_URL,
    "Dummy API only");
  const original = JSON.parse(readFileSync("src/generated/snapshot.json","utf8")) as Omit<Release,"reviewed">;
  const approved = { ...original, revision: original.revision + 1, reviewed: true };
  const candidate = { ...approved, revision: approved.revision + 1 };
  let rows: unknown[] = [approved];
  await page.route("https://example.invalid/**",route=>{
    if (!route.request().url().includes("/rest/scheme_catalog")) return route.abort();
    return route.fulfill({json: rows, headers:{"access-control-allow-origin":"*"}});
  });
  await page.goto("/");
  const footer = page.locator("footer");
  await expect(footer).toContainText("Updated schemes · v"+approved.revision);
  await expect(page.locator(".offline-ready")).toBeVisible({ timeout:15000 });
  for (const bad of [
    [{...candidate,reviewed:false}], [{...candidate,schemes:candidate.schemes.slice(1)}],
    [{...original,revision:candidate.revision}], [candidate,approved],
  ]) {
    rows = bad;
    const received = page.waitForResponse(r=>r.url().includes("/rest/scheme_catalog") && r.request().method()==="GET");
    await page.reload();
    await received;
    await page.waitForLoadState("networkidle");
    await expect(footer).toContainText("Updated schemes · v"+approved.revision);
  }
  await context.setOffline(true);
  expect((await page.reload())?.fromServiceWorker()).toBe(true);
  await page.getByRole("button",{name:"Scheme rules"}).click();
  await expect(page.locator(".rule-origin")).toContainText("Downloaded schemes");
  await expect(page.locator(".rule-record")).toHaveCount(8);
  await expect(page.locator(".rule-origin")).toContainText("Catalog version "+approved.revision);
});
