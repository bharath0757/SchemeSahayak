import { expect, test } from "vitest";
import { loadCatalog } from "../../scripts/catalog.ts";
import { evaluate } from "../../src/domain/evaluate.ts";
import { schemeSchema } from "../../src/domain/schema.ts";
import { relevant } from "../../src/features/questionnaire/questions";

const catalog = loadCatalog();
const senior = catalog.find(s => s.id === "ayushman-70")!;
const meal = catalog.find(s => s.id === "pm-poshan")!;
const travel = catalog.find(s => s.id === "stree-shakti")!;

for (const [scheme, passing] of [
  [senior, { age: 70, indianCitizen: true }],
  [meal, { mealStage: true, mealSchool: true, attendsSchool: true }],
  [travel, { apDomicile: true, streePassenger: true }],
] as const) {
  test(scheme.id + " requires every answer and separates documents", () => {
    const run = (changes: object, docs = {}) =>
      evaluate([scheme], { ...passing, ...changes }, docs)[0]!;
    expect(run({}).status).toBe("Likely eligible");
    expect(scheme.status).toBe("verified");
    for (const { field } of scheme.rules) {
      for (const value of [undefined, null]) {
        const result = run({ [field]: value });
        expect(result.status).toBe("Need more information");
        expect(result.reasons[0]?.field).toBe(field);
      }
      const failed = run({ [field]: field === "age" ? 69 : false });
      expect(failed.status).toBe("Not eligible");
      expect(failed.reasons[0]?.field).toBe(field);
    }
    for (const item of scheme.documents) {
      const missing = run({}, { [item.id]: false });
      expect(missing.status).toBe("Likely eligible");
      expect(missing.missing).toEqual([item]);
      expect(run({}, { [item.id]: true }).missing).toEqual([]);
    }
  });
}

test("senior entry has no upper age limit or cutoff notice", () => {
  for (const age of [70, 71, 130]) {
    const result = evaluate([senior], { age, indianCitizen: true })[0]!;
    expect(result.status).toBe("Likely eligible");
    expect(result.ageWindow).toBeNull();
  }
  expect(evaluate([senior], { age: 69 })[0]?.status).toBe("Not eligible");
  const rules = [{ field: "age", min: 70, reason: "Age", confirmAtMax: "Invalid" }];
  expect(schemeSchema.safeParse({ ...senior, rules }).success).toBe(false);
});

test("dependent answers are hidden and discarded when prerequisites change", () => {
  for (const value of [null, undefined, false]) {
    const ap = relevant([travel], { apDomicile: value, streePassenger: true });
    expect(ap.visible).toEqual(["apDomicile"]);
    expect(ap.active.streePassenger).toBeUndefined();
    const school = relevant([meal], { mealStage: value, mealSchool: true, attendsSchool: true });
    expect(school.visible).toEqual(["mealStage"]);
    expect(school.active.attendsSchool).toBeUndefined();
    expect(relevant([meal], { mealStage: true, mealSchool: value }).visible)
      .toEqual(["mealStage", "mealSchool"]);
  }
  expect(evaluate([meal], {})[0]?.checklist).toEqual([]);
  expect(evaluate([travel], {})[0]?.reasons.map(r => r.field)).toEqual(["apDomicile"]);
});
