import type { MemberCheck } from "./family.ts";
import type { Scheme } from "./schema.ts";

type Person = Pick<MemberCheck, "number" | "relation">;
type Result = MemberCheck["results"][number];
type DocumentCheck = Result["checklist"][number];
type Applicant = Person & Pick<Result, "ageWindow">;
type Application = Pick<Result, "scheme" | "warning"> & { people: Applicant[] };
type Confirmation = Pick<Result, "scheme" | "reasons" | "warning" | "ageWindow">;
type PackingList = Person & { items: DocumentCheck[] };
type Stop = {
  office: Scheme["office"];
  people: PackingList[];
  applications: Application[];
};

function sameItem(a: DocumentCheck, b: DocumentCheck) {
  // Forms belong to a particular application, even when the labels match.
  return !a.item.id.endsWith("Form") && a.item.id === b.item.id &&
    a.item.label === b.item.label && a.item.aboveTurnover === b.item.aboveTurnover &&
    a.state === b.state;
}

export function planVisits(checks: MemberCheck[]) {
  const offices = new Map<string, Stop>();
  const confirmations: (Person & { questions: Confirmation[] })[] = [];
  for (const { number, relation, results } of checks) {
    const person = { number, relation };
    const questions: Confirmation[] = [];
    for (const { status, scheme, warning, checklist, reasons, ageWindow } of results) {
      if (status === "Need more information") {
        questions.push({ scheme, warning, reasons, ageWindow });
        continue;
      }
      if (status !== "Likely eligible") continue;

      const key = JSON.stringify(scheme.office);
      let stop = offices.get(key);
      if (!stop) {
        stop = { office: scheme.office, people: [], applications: [] };
        offices.set(key, stop);
      }
      let personList = stop.people.find(p => p.number === number);
      if (!personList) {
        personList = { ...person, items: [] };
        stop.people.push(personList);
      }
      for (const entry of checklist) {
        if (!personList.items.some(item => sameItem(item, entry))) personList.items.push(entry);
      }

      // Repeat the instructions once per scheme at this office, with every applicant.
      const existing = stop.applications.find(a => a.scheme.id === scheme.id);
      const applicant = { ...person, ageWindow };
      if (existing) existing.people.push(applicant);
      else stop.applications.push({ scheme, warning, people: [applicant] });
    }
    if (questions.length) confirmations.push({ ...person, questions });
  }
  const stops = [...offices.values()];
  const missing = stops.flatMap(stop => stop.people)
    .flatMap(p => p.items).filter(item => item.state === "missing").length;
  return { stops, confirmations, missing };
}

export type VisitPlan = ReturnType<typeof planVisits>;
