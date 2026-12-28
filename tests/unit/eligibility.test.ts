import { describe, expect, test } from "vitest";
import { loadCatalog } from "../../scripts/catalog.ts";
import type { Answers } from "../../src/domain/schema.ts";
import fixture from "../../data/test-profiles/eligible.json";
import { evaluate } from "../../src/domain/evaluate.ts";
import { catalogSchema, schemeSchema } from "../../src/domain/schema.ts";

const profile: Answers = fixture;
const all = loadCatalog();
const catalog = all.filter(s => s.rules.some(r => r.field === "age" && r.max !== undefined));
const likely = "Likely eligible";
const need = "Need more information";
const no = "Not eligible";

test("five source-checked schemes and a passing synthetic profile", () => {
  expect(catalog.map(s => s.id)).toEqual(["apy", "pm-sym", "pmjjby", "pmsby", "traders-pension"]);
  expect(catalog.every(s => s.status === "verified")).toBe(true);
  expect(evaluate(catalog, profile).every(r => r.status === likely)).toBe(true);
});

for (const scheme of catalog) {
  describe(scheme.id, () => {
    const run = (changes: object, docs: unknown = {}) =>
      evaluate([scheme], { ...profile, ...changes }, docs)[0]!;
    for (const rule of [...scheme.rules, ...scheme.exclusions]) {
      const field = rule.field;
      test(field + " passes, fails and handles uncertainty", () => {
        const check = (value: unknown) => run({
          [field]: value,
          ...(field === "taxpayer" ? { everTaxpayer: value === true ? true : null } : {}),
        });
        expect(check(profile[field]).status).toBe(likely);
        for (const value of [null, undefined]) {
          expect(check(value).status).toBe(need);
          expect(check(value).reasons[0]?.field).toBe(field);
        }
        const fail = check("max" in rule ? rule.max! + 1 : !profile[field]);
        expect(fail.status).toBe(no);
        expect(fail.reasons[0]?.reason).toBe(rule.reason);
        if (rule.field === "age") {
          expect(check(17).status).toBe(no);
          expect(check(18).status).toBe(likely);
          const max = { apy: 40, "pm-sym": 40, pmjjby: 50, pmsby: 70, "traders-pension": 40 };
          expect(rule.max).toBe(max[scheme.id as keyof typeof max]);
          expect(check(rule.max! - 1).status).toBe(scheme.id === "pmsby" ? need : likely);
          const confirm = ["apy", "pmsby", "pmjjby"].includes(scheme.id);
          expect(check(rule.max).status).toBe(confirm ? need : likely);
          if (confirm) expect(check(rule.max).reasons[0]?.reason).toBe(rule.confirmAtMax);
        } else if ("max" in rule) {
          const limit = field === "monthlyIncome" ? 15000 : 15000000;
          expect(check(0).status).toBe(likely);
          expect(check(limit).status).toBe(likely);
          expect(check(limit + 0.01).status).toBe(no);
        }
      });
    }
    test("exclusion beats uncertainty, all failures are retained", () => {
      const exclusion = scheme.exclusions[0]!.field;
      expect(run({ age: null, [exclusion]: true }).status).toBe(no);
      expect(run({ age: 16, [exclusion]: true }).reasons).toHaveLength(2);
      expect(evaluate([scheme], {})[0]?.status).toBe(need);
    });
    test("document questions cannot change eligibility", () => {
      const item = scheme.documents[0]!;
      expect(run({}, { [item.id]: false }).missing).toEqual([item]);
      expect(run({}, { [item.id]: false }).status).toBe(likely);
      expect(run({}, { [item.id]: true }).checklist[0]?.state).toBe("ready");
      expect(run({}).checklist[0]?.state).toBe("unknown");
      expect(run({ age: null }, { [item.id]: false }).status).toBe(need);
    });
  });
}

test("GSTIN is conditional strictly above 40 lakh", () => {
  function gst(annualTurnover: number | null) {
    return evaluate(catalog, { ...profile, annualTurnover }, { gst: false })
      .find(r => r.scheme.id === "traders-pension")?.checklist.find(c => c.item.id === "gst")?.state;
  }
  expect(gst(null)).toBe("conditional");
  expect(gst(4000000)).toBeUndefined();
  expect(gst(4000001)).toBe("missing");
});

const first = catalog[0]!;
test("reject malformed or duplicate data before evaluating", () => {
  for (const change of [
    { rules: [{ field: "age", min: 18, max: 70, confirmYearBeforeMax: true, reason: "bad" }] },
    { rules: [{ field: "age", min: 18, confirmYearBeforeMax: true, confirmAtMax: "check", reason: "bad" }] },
    { version: 0 }, { lastChecked: "2026-02-30" }, { sourceUrl: null },
    { lastChecked: null }, { sourceUrl: "https://gov.in.example.com" },
    { sourceUrl: "https://user@labour.gov.in" }, { extra: true },
    { rules: [] }, { rules: [...first.rules, ...first.rules] },
    { rules: [{ field: "age", min: 50, max: 18, reason: "bad" }] },
    { documents: [...first.documents, ...first.documents] },
    { documents: [{ id: "gst", label: "GST", aboveTurnover: 20 }] },
  ]) expect(schemeSchema.safeParse({ ...first, ...change }).success).toBe(false);
  expect(catalogSchema.safeParse([first, first]).success).toBe(false);
  for (const bad of [{ age: -1 }, { age: 18.2 }, { name: "x" }, { taxpayer: true, everTaxpayer: false },
    { age: "18" }, { monthlyIncome: -1 }, { trader: "yes" }]) {
    expect(() => evaluate(catalog, bad)).toThrow();
  }
  expect(() => evaluate(catalog, {}, { identity: "number" })).toThrow();
});

test("demo data carries the mandatory warning", () => {
  const demo = { ...first, status: "demo", sourceUrl: null, lastChecked: null };
  expect(evaluate([demo], {})[0]?.warning).toBe("Demo data: may be outdated, do not rely on it");
});

test("only ask the second tax question when needed", () => {
  const current = evaluate(catalog, { taxpayer: true });
  expect(current.find(r => r.scheme.id === "apy")?.status).toBe(no);
  const never = evaluate(catalog, { ...profile, taxpayer: null });
  expect(never.find(r => r.scheme.id === "pm-sym")?.status).toBe(likely);
  const former = evaluate(catalog, { ...profile, everTaxpayer: true });
  expect(former.find(r => r.scheme.id === "apy")?.status).toBe(no);
  expect(former.find(r => r.scheme.id === "pm-sym")?.status).toBe(likely);
});

test("measure eight-scheme checks without recording inputs", () => {
  const durations = Array.from({ length: 100 }, () => {
    const start = performance.now();
    evaluate(all, profile);
    return performance.now() - start;
  }).sort((a, b) => a - b);
  const p95 = durations[94]!;
  console.info("Eight-scheme p95 (ms):", p95.toFixed(3));
  expect(p95).toBeLessThan(100);
});
