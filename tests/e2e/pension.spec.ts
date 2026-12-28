import { expect, test, type Page } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { en } from "../../src/i18n/en";
import { te } from "../../src/i18n/te";

async function answer(page: Page, choices: number[]) {
  for (const choice of choices) {
    await page.locator(".pension-check .choices button").nth(choice).click();
    await page.locator(".pension-check .question .primary").click();
  }
}

async function sample(page: Page) {
  await page.getByText("Retired couple", {exact:true}).click();
  await page.locator(".pension-open").click();
  await expect(page.locator(".pension-outcome")).toHaveText(en.need);
  await expect(page.locator(".pension-house")).toHaveText(en.pension.house);
}

test("household, applicant and checklist stay on device and clear with the family", async ({ page, context })=>{
  test.setTimeout(80000);
  await page.setViewportSize({width:360,height:800});
  await page.goto("/");
  await expect(page.locator(".offline-ready")).toBeVisible({timeout:15000});
  await context.setOffline(true);
  await page.reload();
  await sample(page);
  let requests = 0;
  const count = () => { requests++; };
  page.on("request",count);
  await page.locator(".pension-house").click();
  await answer(page,[0,0,1,1,1,1,0,1,1,1]);
  await page.locator(".pension-applicant").click();
  await answer(page,[0,0,1]);
  await expect(page.locator(".pension-outcome")).toHaveText(en.likely);
  await page.locator(".pension-docs > summary").click();
  await page.locator(".pension-docs .choices button").nth(1).click();
  await expect(page.locator(".pension-outcome")).toHaveText(en.likely);
  page.off("request",count);
  expect(requests).toBe(0);
  await page.locator(".decision-tools .plan-button").click();
  await expect(page.locator(".pension-plan")).toContainText(en.pension.office);
  await expect(page.getByText(en.noVisits,{exact:false})).toHaveCount(0);
  await page.locator(".sheet-button").first().click();
  await expect(page.locator(".sheet .pension-plan")).toContainText(en.pension.ageProof);
  await expect(page.locator(".sheet")).not.toContainText(en.noVisits);
  await page.getByRole("button",{name:"Next family"}).first().click();
  await sample(page);
  await page.locator(".pension-docs > summary").click();
  await expect(page.locator(".pension-docs [aria-pressed=true]")).toHaveCount(0);
});

for(const width of [360,1366]) {
  test("offline draft and direct guide at "+width+"px",async ({page,context})=>{
    test.setTimeout(80000);
    await page.setViewportSize({width,height:width===360 ? 800 : 900});
    await page.goto("/");
    await expect(page.locator(".offline-ready")).toBeVisible({timeout:15000});
    await context.setOffline(true);
    await page.reload();
    await page.getByText(en.claim,{exact:false}).first().click();
    // Home moves focus to main on the next frame after a route change.
    await expect(page.locator("main")).toBeFocused();
    const summary = page.locator(".pension-guide > summary");
    await summary.focus();
    await expect(summary).toBeFocused();
    await page.keyboard.press("Enter");
    const guide = page.locator(".pension-guide");
    for (const phrase of ["21 days","₹4,000","0866 2410017"]) await expect(guide).toContainText(phrase);
    await guide.locator(".pension-sources > summary").first().click();
    await expect(guide.locator("a").first()).toHaveAttribute("href",/^https:.*\.gov\.in\//);
    await page.reload();
    await sample(page);
    for(const lang of ["en","te"]) {
      const t = lang==="en" ? en : te;
      await page.locator(".language select").selectOption(lang);
      await expect(page.locator("html")).toHaveAttribute("lang",lang);
      await expect(page.locator(".pension-check")).toContainText(t.demo);
      if (lang === "te") await expect(page.locator(".pension-check").getByText(te.draft,{exact:true}).first()).toBeVisible();
      await expect(page.locator(".pension-house")).toHaveText(t.pension.house);
      await page.evaluate(async()=>{await document.fonts.ready;window.scrollTo(0,0);});
      await page.screenshot({path:"design-review/"+width+"-"+lang+"-pension.png"});
      await page.locator(".pension-guide > summary").click();
      await expect(page.locator(".pension-guide")).toContainText(t.pension.amount);
      expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);
      const scan = await new AxeBuilder({page}).analyze();
      expect(scan.violations.map(v=>[v.id,v.nodes.map(n=>n.target)])).toEqual([]);
      await page.locator(".pension-guide > summary").click();
    }
  });
}

test("online household edits make no requests and retain answers on Back",async ({page})=>{
  // Finish the SDK's public catalog read before opening any family.
  // No requests of any kind are allowed once the interview starts.
  const configured = process.env.TEST_PUBLIC_CATALOG === "1" && !process.env.PREVIEW_URL;
  if (configured) await page.route("https://example.invalid/**",route=>{
    const req = route.request();
    expect(req.method()).toBe("GET");
    expect(req.postData()).toBeNull();
    expect(new URL(req.url()).pathname).toMatch(/\/rest\/scheme_catalog$/);
    return route.fulfill({json:[],headers:{"access-control-allow-origin":"*"}});
  });
  const initialRead = configured ? page.waitForResponse(r=>r.url().startsWith("https://example.invalid/")) : undefined;
  await page.goto("/");
  await initialRead;
  await expect(page.locator(".offline-ready")).toBeVisible({timeout:15000});
  let count = 0;
  await page.route("**/*",route=>route.abort());
  page.on("request",()=>{count++;});
  await sample(page);
  await page.locator(".pension-house").click();
  await answer(page,[0]);
  await page.locator(".pension-check .question .text-link").click();
  await expect(page.locator(".question .choices button").first()).toHaveAttribute("aria-pressed","true");
  await answer(page,[0,0,1,1,1,1,0,0,1,1]);
  await expect(page.locator(".pension-person")).toContainText(en.pension.landNote);
  await expect(page.locator(".pension-outcome")).toHaveText(en.need);
  expect(count).toBe(0);
});
