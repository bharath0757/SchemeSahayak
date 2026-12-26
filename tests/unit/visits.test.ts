import { expect, test } from "vitest";
import { examples } from "../../src/app/catalog";
import { bundled } from "../../src/services/catalog";
import { checkFamily } from "../../src/domain/family";
import { planVisits } from "../../src/domain/visits";
import { schemeSchema } from "../../src/domain/schema";

function sample(name: string) {
  if (!examples.success) throw examples.error;
  return structuredClone(examples.data.find(s => s.name === name)!.members);
}
const schemes = bundled.schemes;

test("a family gets only likely visits, with uncertain results kept apart", () => {
  const plan = planVisits(checkFamily(schemes, sample("Three generations")));
  expect(plan.stops).toHaveLength(5);
  expect(plan.stops.flatMap(s => s.applications)).toHaveLength(7);
  expect(plan.stops.flatMap(s => s.people.map(p => p.number)).sort()).toEqual([1,1,2,3,3]);
  expect(plan.confirmations.map(c => c.number)).toEqual([2]);
  expect(plan.confirmations[0]!.questions[0]!.reasons[0]!.field).toBe("streePassenger");
  expect(plan.missing).toBe(0);
  expect(planVisits(checkFamily(schemes, sample("Retired couple"))))
    .toEqual({ stops: [], confirmations: [], missing: 0 });
});

test("a shared office keeps applicants, instructions and all three bank forms distinct", () => {
  const [first] = sample("Shopkeeper");
  const second = { ...first!, number: 2, documents: { ...first!.documents, passbook: true } };
  const plan = planVisits(checkFamily(schemes, [first!, second]));
  const bank = plan.stops.find(s => s.office === "bank-or-post-office")!;
  expect(bank.applications).toHaveLength(3);
  for (const app of bank.applications) expect(app.people.map(p => p.number)).toEqual([1,2]);
  for (const person of bank.people) {
    expect(person.items.map(i => i.item.id).sort()).toEqual(["accidentForm","apyForm","lifeForm"]);
  }
  const centre = plan.stops.find(s => s.office === "common-service-centre")!;
  expect(centre.people.map(p => p.items.find(i => i.item.id === "passbook")!.state))
    .toEqual(["missing","ready"]);
  expect(plan.missing).toBe(1);
  expect(centre.people.flatMap(p => p.items).some(i => i.item.id === "gst")).toBe(false);
});

test("only identical shared items at one office for one person collapse", () => {
  const member = sample("Shopkeeper");
  const trader = schemes.find(s => s.id === "traders-pension")!;
  // Synthetic duplicates isolate grouping without changing published rules.
  const copy = { ...trader, id: "fixture" };
  const pack = () => planVisits(checkFamily([trader, copy], member)).stops[0]!.people[0]!.items;
  expect(pack()).toHaveLength(2);
  copy.documents = trader.documents.map(item => ({ ...item, label: item.label + " (fixture)" }));
  expect(pack()).toHaveLength(4);
  copy.documents = trader.documents.map(item => ({ ...item, aboveTurnover: item.aboveTurnover ?? 1 }));
  expect(pack()).toHaveLength(4);
  const bank = schemes.find(s => s.id === "apy")!;
  const forms = planVisits(checkFamily([bank, { ...bank, id: "fixture" }], member));
  expect(forms.stops[0]!.people[0]!.items).toHaveLength(2);
});

test("document uncertainty, cutoff confirmations and named offices are retained", () => {
  const member = sample("Shopkeeper");
  member[0]!.answers.age = 40;
  member[0]!.documents = {};
  const plan = planVisits(checkFamily(schemes, member));
  expect(plan.missing).toBe(0);
  expect(plan.stops.every(s => s.people.every(p => p.items.every(i => i.state === "unknown")))).toBe(true);
  const apy = plan.confirmations[0]!.questions.find(q => q.scheme.id === "apy")!;
  expect(apy.reasons[0]!.outcome).toBe("confirm");
  expect(plan.stops.flatMap(s => s.applications).some(a => a.scheme.id === "apy")).toBe(false);
  const office = { en: "Demo office", te: "నమూనా కార్యాలయం" };
  const demo = { ...schemes.find(s => s.id === "pmjjby")!, status: "demo" as const, office };
  const visit = planVisits(checkFamily([demo], member)).stops[0]!;
  expect(visit.office).toEqual(office);
  expect(visit.applications[0]!.warning).toContain("Demo data");
  expect(schemeSchema.safeParse({ ...demo, office: { en: "Demo office" } }).success).toBe(false);
});
