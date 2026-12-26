import { describe, expect, test } from "vitest";
import { loadCatalog } from "../../scripts/catalog.ts";
import profile from "../../data/test-profiles/eligible.json";
import { evaluate } from "../../src/domain/evaluate.ts";
import { checkFamily } from "../../src/domain/family.ts";
import { planVisits } from "../../src/domain/visits.ts";
import { entryMessage } from "../../src/i18n/age.ts";
import { entryMessageTe } from "../../src/i18n/sheet.ts";

const catalog = loadCatalog().filter(s => s.rules.some(r => r.field === "age" && r.max !== undefined));

for (const scheme of catalog) {
  describe(scheme.id + " entry window", () => {
    const ageRule = scheme.rules.find(r => r.field === "age")!;
    const limit = ageRule.max!;
    const run = (age: number | null | undefined, changes = {}) =>
      evaluate([scheme], { ...profile, age, ...changes })[0]!;

    test("only the two final completed ages can trigger a reminder", () => {
      for (const age of [null, undefined, ageRule.min - 1, limit - 2, limit + 1]) {
        expect(run(age).ageWindow).toBeNull();
      }
      const near = run(limit - 1);
      expect(near.ageWindow).toMatchObject({ limit, atLimit: false });
      expect(near.ageWindow?.confirmation).toBeUndefined();
      expect(near.status).toBe("Likely eligible");
      expect(entryMessage(near.ageWindow!)).toBe("Entry limit is " + limit + ". Confirm soon.");
      const at = run(limit);
      expect(at.ageWindow).toMatchObject({ limit, atLimit: true });
      expect(at.ageWindow?.confirmation).toBe(ageRule.confirmAtMax);
      expect(at.status).toBe(ageRule.confirmAtMax ? "Need more information" : "Likely eligible");
      expect(entryMessage(at.ageWindow!)).toBe(ageRule.confirmAtMax ??
        "At the entry limit of " + limit + ". Confirm with the provider now.");
      for (const result of [near, at]) {
        expect(entryMessageTe(result.ageWindow!)).toContain(String(limit));
        expect(entryMessage(result.ageWindow!)).not.toMatch(/months?|days? (left|remaining)|\d{4}-\d\d-\d\d/i);
      }
    });

    test("other unknown answers allow reminders, failures and exclusions suppress them", () => {
      const requirement = scheme.rules.find(r => r.field !== "age" && !("max" in r))!;
      for (const age of [limit - 1, limit]) {
        const unresolved = run(age, { [requirement.field]: null });
        expect(unresolved.status).toBe("Need more information");
        expect(unresolved.ageWindow?.limit).toBe(limit);
        expect(run(age, { [requirement.field]: false }).ageWindow).toBeNull();
        for (const exclusion of scheme.exclusions) {
          const changes = { [exclusion.field]: true,
            ...(exclusion.field === "taxpayer" ? { everTaxpayer: true } : {}) };
          expect(run(age, changes).ageWindow).toBeNull();
        }
      }
    });
  });
}

test("the maximum comes from the age rule, including when the catalog changes", () => {
  const base = catalog.find(s => s.id === "pmjjby")!;
  const fixture = { ...base, id: "test-only", status: "demo", rules: base.rules.map(r =>
    r.field === "age" ? { ...r, max: 56, confirmAtMax: "Ask the provider." } : r) };
  expect(evaluate([fixture], { ...profile, age: 50 })[0]!.ageWindow).toBeNull();
  expect(evaluate([fixture], { ...profile, age: 55 })[0]!.ageWindow?.limit).toBe(56);
  const at = evaluate([fixture], { ...profile, age: 56 })[0]!.ageWindow!;
  expect(entryMessage(at)).toBe("Ask the provider.");
  expect(entryMessageTe(at)).toBeUndefined();
  const noAge = { ...fixture, rules: fixture.rules.filter(r => r.field !== "age") };
  expect(evaluate([noAge], { ...profile, age: 56 })[0]!.ageWindow).toBeNull();
});

test("members sharing an office keep separate alerts and cutoff questions", () => {
  const members = [39, 30, 40].map((age, i) => ({
    number: i + 1, answers: { ...profile, age }, documents: {},
  }));
  const { stops, confirmations } = planVisits(checkFamily(catalog, members));
  const apy = stops.flatMap(s => s.applications).find(a => a.scheme.id === "apy")!;
  expect(apy.people.map(p => [p.number, p.ageWindow?.limit])).toEqual([[1, 40], [2, undefined]]);
  expect(confirmations).toHaveLength(1);
  expect(confirmations[0]!.number).toBe(3);
  expect(confirmations[0]!.questions[0]!.ageWindow?.confirmation).toContain("40th birthday");
});
