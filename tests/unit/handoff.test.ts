import { expect, test } from "vitest";
import { examples } from "../../src/app/catalog";
import { checkFamily } from "../../src/domain/family";
import { bundled, accept } from "../../src/services/catalog";
import { checklistLines } from "../../src/features/action-sheet/checklist";
import { en } from "../../src/i18n/en";
import { te } from "../../src/i18n/te";
import { sourceLinks } from "../../src/shared/sourceLinks";

function family(name: string) {
  if (!examples.success) throw examples.error;
  return structuredClone(examples.data.find(f => f.name === name)!.members);
}

test("handoff omits member relations, answers, conditional thresholds and readiness", () => {
  const members = family("Shopkeeper");
  const run = () => checklistLines(checkFamily(bundled.schemes, members), en, false);
  const list = run();
  expect(list.join(" ")).toContain("GSTIN for enrolment (if required)");
  expect(list.join(" ")).not.toMatch(/37|850000|missing|ready|turnover|income|Shopkeeper/i);
  const member = members[0]!;
  member.relation = "Grandparent";
  member.answers.age = 29;
  member.answers.annualTurnover = 5400011;
  member.documents = { passbook: true, gst: false };
  expect(run()).toEqual(list);
});

test("only likely matches have a checklist and approved Telugu still identifies samples", () => {
  const run = (name: string) => checklistLines(checkFamily(bundled.schemes, family(name)), te, true);
  expect(run("Retired couple")).toEqual([]);
  const lines = run("Three generations").join("\n");
  expect(lines).toContain(te.sample);
  expect(lines).not.toContain(te.draft);
  expect(lines).toContain(te.member + " 3");
  expect(lines).not.toContain(te.relations.Parent);
  expect(lines).not.toContain(te.translationPending);
});

test("QR sources have no extras and oversized updates keep the previous release", () => {
  const release = structuredClone(bundled);
  release.revision++;
  const first = release.schemes[0]!;
  const url = first.sourceUrl!;
  expect(sourceLinks({ ...first, additionalSources: [url] }, en)).toEqual([{ url, label: en.official }]);
  expect(sourceLinks({ ...first, sourceUrl: null, additionalSources: [] }, te)).toEqual([]);
  first.version++;
  first.sourceUrl = "https://nha.gov.in/" + "అ".repeat(800);
  expect(accept(bundled, release)).toBe(bundled);
});
