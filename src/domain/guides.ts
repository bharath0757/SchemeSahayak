import { z } from "zod";
import { source, type Scheme } from "./schema.ts";

const key = z.string().regex(/^[a-z][a-zA-Z0-9-]*$/);
const citation = z.strictObject({
  sourceUrl: source,
  lastChecked: z.iso.date(),
  effectiveDate: z.iso.date().nullable(),
});
const references = z.array(key).min(1);
const step = z.strictObject({ text: key, sources: references });
const common = {
  documents: step.nullable(),
  cost: step.nullable(),
  timing: step.nullable(),
  status: step.nullable(),
};
const record = z.strictObject({
  status: z.literal("draft"),
  schemeVersion: z.int().positive(),
  rules: z.record(key, references),
  steps: z.array(references).min(1),
  apply: z.strictObject({ online: step.nullable(), offline: step, ...common }),
  receive: z.strictObject({ route: step, ...common }),
  help: step,
});
export type GuideStep = z.infer<typeof step>;
export type Guide = z.infer<typeof record>;
export type Citation = z.infer<typeof citation>;

export function instructions(guide: Guide) {
  return [...Object.values(guide.apply), ...Object.values(guide.receive), guide.help]
    .filter(item => item !== null);
}

export const guideBook = z.strictObject({
  sources: z.record(key, citation),
  records: z.record(key, record),
}).refine(book => Object.values(book.records).every(guide => [
  ...Object.values(guide.rules), ...guide.steps, ...instructions(guide).map(item => item.sources),
].flat().every(id => Object.hasOwn(book.sources, id))), "Unknown guide citation");

// Older clients may receive a newer catalog. Never attach old advice to changed terms.
export function matchesGuide(scheme: Scheme, guide: Guide | undefined): guide is Guide {
  const rules = [...scheme.rules, ...scheme.exclusions];
  return !!guide && scheme.status === "verified" && scheme.version === guide.schemeVersion &&
    scheme.steps.length === guide.steps.length && rules.length === Object.keys(guide.rules).length &&
    rules.every(rule => Object.hasOwn(guide.rules, rule.field));
}
