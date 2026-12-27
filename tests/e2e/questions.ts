import type { Page } from "@playwright/test";

export async function advanceTo(page: Page, name: RegExp) {
  const next = page.getByRole("button", { name: "Next question", exact: true });
  for (let i = 0; i < 25; i++) {
    if (await page.getByRole("group", { name }).count()) return;
    if (!await next.count()) break;
    await next.click();
  }
  throw new Error("Question unavailable: " + name.source);
}
