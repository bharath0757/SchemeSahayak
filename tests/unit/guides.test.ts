import { describe, expect, test } from "vitest";
import book from "../../data/guides.json";
import { loadCatalog } from "../../scripts/catalog.ts";
import { guideBook, instructions, matchesGuide } from "../../src/domain/guides.ts";
import { en } from "../../src/i18n/en";
import { te } from "../../src/i18n/te";

const guides = guideBook.parse(book);
describe("draft guides", () => {
  test.each(loadCatalog())("$id has sourced advice for this version only", scheme => {
    const guide = guides.records[scheme.id]!;
    expect(matchesGuide(scheme, guide)).toBe(true);
    expect(matchesGuide(scheme, undefined)).toBe(false);
    expect(matchesGuide({ ...scheme, version: scheme.version + 1 }, guide)).toBe(false);
    expect(matchesGuide({ ...scheme, status: "demo" }, guide)).toBe(false);
    expect(matchesGuide({ ...scheme, steps: [] }, guide)).toBe(false);
    expect(matchesGuide(scheme, { ...guide, rules: {} })).toBe(false);
    expect(Object.keys(guide.rules).sort()).toEqual([...scheme.rules, ...scheme.exclusions].map(r => r.field).sort());
    for (const { text, sources } of instructions(guide)) {
      expect(en.guidance[text]).toBeTruthy();
      expect(te.guidance[text]).toMatch(/[\u0C00-\u0C7F]/);
      for (const id of sources) expect(guides.sources[id]?.lastChecked).toMatch(/^\d{4}-\d{2}-\d{2}$/);
    }
  });

  test("rejects unsourced advice, dangling references, bad dates and untrusted links", () => {
    const clone = structuredClone(book);
    clone.records.apy.receive.route.sources = [];
    expect(guideBook.safeParse(clone).success).toBe(false);
    clone.records.apy.receive.route.sources = ["typo"];
    expect(guideBook.safeParse(clone).success).toBe(false);
    for (const change of [{ lastChecked: "2026-02-30" }, { effectiveDate: "recent" },
      { sourceUrl: "https://agency.gov.in.example.org" }, { sourceUrl: "javascript:void(0)" }]) {
      const modified = { ...book.sources.life, ...change };
      expect(guideBook.safeParse({ ...book, sources: { ...book.sources, life: modified } }).success).toBe(false);
    }
  });

  test("filing preferences use the correct event and are separate from premiums", () => {
    expect(en.guidance[book.records.pmjjby.receive.timing.text]).toMatch(/preferably within 30 days of death/);
    expect(en.guidance[book.records.pmsby.receive.timing.text]).toMatch(/preferably within 30 days of the accident/);
    for (const record of [book.records.pmsby, book.records.pmjjby]) {
      expect(record.receive.cost).toBeNull();
      expect(record.apply.cost.text).not.toBe(record.receive.route.text);
    }
  });
});

test("pension referrals retain provider checks without inventing an exclusion or online route", () => {
  const worker = loadCatalog().find(s => s.id === "pm-sym")!;
  const step = worker.steps[0]!;
  expect(step).toContain("another government pension");
  expect(guides.records["pm-sym"]!.steps[0]).toContain("workerEntry");
  expect(en.guidance.symOffice).toContain(step);
  expect(te.guidance.symOffice).toContain(te.catalog[step]!);
  for (const t of [en, te]) {
    expect(t.guidance.traderOnline).not.toContain("/vyapari");
  }
  expect(en.guidance.traderOffice).toContain("PM-KMY");
});
