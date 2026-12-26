import { expect, test, type Page } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import jsQR from "jsqr";
import { readFileSync } from "node:fs";
import { en } from "../../src/i18n/en";
import { te } from "../../src/i18n/te";
import type { Release } from "../../src/services/catalog";

const button = (page: Page, name: string) => page.getByRole("button", { name, exact: true });
const snapshot: Release = JSON.parse(readFileSync("src/generated/snapshot.json", "utf8"));
const links = snapshot.schemes.flatMap(s => [s.sourceUrl, ...s.additionalSources ?? []]);

async function accessible(page: Page) {
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  const report = await new AxeBuilder({ page }).analyze();
  expect(report.violations.map(v => [v.id, v.nodes.map(n => n.target)])).toEqual([]);
}

async function offline(page: Page) {
  await page.setViewportSize({ width: 360, height: 780 });
  await page.goto("/");
  await expect(page.getByText(/Ready offline/)).toBeVisible({ timeout: 15000 });
  await page.context().setOffline(true);
  await page.reload();
}

test("rules show the active bundled version, sources and translated criteria offline", async ({ page }) => {
  await offline(page);
  await button(page, en.rulesTitle).click();
  await expect(page.locator(".rule-origin")).toContainText(en.bundled);
  const cards = page.locator(".rule-record");
  await expect(cards).toHaveCount(snapshot.schemes.length);
  for (const [index, scheme] of snapshot.schemes.entries()) {
    const card = cards.nth(index);
    await expect(card.locator("summary")).toContainText(en.schemeVersion + " " + scheme.version);
    await expect(card.locator("summary")).toContainText(scheme.lastChecked!);
    await card.locator("summary").click();
    await expect(card.locator("li")).toHaveCount(scheme.rules.length + scheme.exclusions.length);
  }
  expect(await cards.locator("a").evaluateAll(nodes => nodes.map(a => a.getAttribute("href")))).toEqual(links);
  await page.locator(".language select").selectOption("te");
  await expect(page.getByRole("heading", { name: te.rulesTitle })).toBeVisible();
  await expect(page.locator("main")).not.toContainText(te.translationPending);
  await accessible(page);
  await button(page, te.back).click();
  await expect(button(page, te.start)).toBeVisible();
});

test("decode every printed QR offline without opening any URL", async ({ page }) => {
  test.setTimeout(60000);
  await offline(page);
  const external: string[] = [];
  const origin = new URL(page.url()).origin;
  page.on("request", req => {
    if (new URL(req.url()).origin !== origin) external.push(req.resourceType());
  });
  await page.getByText("Farm worker", { exact: true }).click();
  await button(page, en.openSheet).click();
  const codes = page.locator(".source-codes svg");
  await expect(codes).toHaveCount(links.length);
  await page.emulateMedia({ media: "print" });
  for (const [index, url] of links.entries()) {
    const pixels = await codes.nth(index).evaluate(node => {
      const svg = node as SVGSVGElement;
      const edge = svg.viewBox.baseVal.width;
      const canvas = document.createElement("canvas");
      canvas.width = canvas.height = edge * 4;
      const ctx = canvas.getContext("2d")!;
      ctx.scale(4, 4);
      for (const path of svg.querySelectorAll("path")) {
        ctx.fillStyle = path.getAttribute("fill")!;
        ctx.fill(new Path2D(path.getAttribute("d")!));
      }
      return { size: canvas.width, width: svg.getBoundingClientRect().width,
        rgba: [...ctx.getImageData(0, 0, canvas.width, canvas.height).data] };
    });
    expect(pixels.width).toBeGreaterThan(80);
    expect(jsQR(Uint8ClampedArray.from(pixels.rgba), pixels.size, pixels.size)?.data).toBe(url);
  }
  expect(external).toEqual([]);
  expect(page.context().pages()).toHaveLength(1);
});

test("only deliberate taps hand off plain text, with no automatic copy after cancellation", async ({ page }) => {
  const calls: unknown[] = [];
  await page.exposeFunction("capture", (value: unknown) => calls.push(value));
  await page.addInitScript(() => {
    const capture = (value: unknown) => (window as Window & { capture?: (v: unknown) => Promise<void> }).capture?.(value);
    Object.defineProperty(navigator, "share", { value: async (payload: ShareData) => {
      await capture(payload);
      throw new DOMException("Cancelled", "AbortError");
    } });
    Object.defineProperty(navigator, "clipboard", { value: { writeText: (text: string) => capture(text) } });
  });
  await offline(page);
  await page.getByText("Shopkeeper", { exact: true }).click();
  await button(page, en.openSheet).click();
  await expect(button(page, en.backResults)).toBeFocused();
  await expect(button(page, en.print)).toBeInViewport();
  await expect(page.getByText(en.reviewText)).toBeInViewport();
  await page.getByText(en.reviewText).click();
  const text = await page.getByLabel(en.shareTitle).inputValue();
  expect(text).toContain("Savings or Jan Dhan account passbook");
  expect(text).not.toMatch(/850000|37|Missing|Shopkeeper/);
  expect(calls).toEqual([]);
  await button(page, en.shareList).click();
  await expect(button(page, en.copyList)).toBeEnabled();
  expect(calls).toEqual([{ text }]);
  await button(page, en.copyList).click();
  await expect(page.getByText(en.copyDone)).toBeVisible();
  expect(calls).toEqual([{ text }, text]);
  await accessible(page);
  await button(page, en.next).click();
  await expect(page.locator(".handoff")).toHaveCount(0);
});

test("no native share or clipboard leaves a manual fallback", async ({ page }) => {
  await page.addInitScript(() => {
    Object.defineProperty(navigator, "share", { value: undefined });
    Object.defineProperty(navigator, "clipboard", { value: undefined });
  });
  await page.goto("/");
  await page.getByText("Three generations", { exact: true }).click();
  await button(page, en.familySheet).click();
  await page.getByText(en.reviewText).click();
  await expect(button(page, en.shareList)).toHaveCount(0);
  await button(page, en.copyList).click();
  await expect(page.getByText(en.copyFailed)).toBeVisible();
  await expect(page.getByLabel(en.shareTitle)).toHaveValue(/Member 3/);
});

test("local Telugu only, with cancellation when a voice or family goes away", async ({ page }) => {
  const events: string[] = [];
  await page.exposeFunction("recordSpeech", (value: string) => events.push(value));
  await page.addInitScript(() => {
    const log = (value: string) => (window as Window & {
      recordSpeech?: (v: string) => Promise<void>;
    }).recordSpeech?.(value);
    const cloud = { lang: "te-IN", localService: false };
    const local = { lang: "te-IN", localService: true };
    let enabled = false;
    const synth = Object.assign(new EventTarget(), {
      getVoices: () => [cloud, { lang: "en-IN", localService: true }, ...(enabled ? [local] : [])],
      speak: (u: { voice: unknown; lang: string }) => log(u.voice === local ? u.lang : "unsafe"),
      cancel: () => log("cancel"),
    });
    window.addEventListener("toggle-local", () => {
      enabled = !enabled;
      synth.dispatchEvent(new Event("voiceschanged"));
    });
    Object.defineProperty(window, "speechSynthesis", { value: synth });
    Object.defineProperty(window, "SpeechSynthesisUtterance", { value: class {} });
  });
  const change = () => page.evaluate(() => window.dispatchEvent(new Event("toggle-local")));
  await offline(page);
  await page.getByText("Farm worker", { exact: true }).click();
  await button(page, en.openSheet).click();
  await button(page, "తెలుగు").click();
  await expect(page.locator(".sheet")).toHaveAttribute("lang", "te");
  await expect(button(page, te.speak)).toHaveCount(0);
  await change();
  await expect(button(page, te.speak)).toBeVisible();
  expect(events).toEqual([]);
  await button(page, te.speak).click();
  await expect(button(page, te.stopSpeaking)).toBeVisible();
  await change();
  await expect(button(page, te.speak)).toHaveCount(0);
  await expect.poll(() => events).toEqual(["te-IN", "cancel"]);
  await change();
  await button(page, te.speak).click();
  await button(page, en.next).click();
  await expect.poll(() => events).toEqual(["te-IN", "cancel", "te-IN", "cancel"]);
});
