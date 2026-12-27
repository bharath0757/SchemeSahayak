import { z } from "zod";
import { source } from "./schema.ts";
import type { Member } from "./family.ts";

export const householdFields = [
  "income","power","property","vehicle","government","tax","ration","land","salary","pension",
] as const;
export const applicantFields = ["resident","support","covered"] as const;
export const proofFields = ["ageProof","incomeProof","landProof","whiteCard"] as const;
const fields = z.enum([...householdFields,...applicantFields]);
const references = z.enum(["portal","order","exceptions","district","manual","papers","card","contact","status","payment"]);
const refs = z.array(references).min(1);
export const draftSchema = z.strictObject({
  id: z.literal("ntr-bharosa-oap"), level:z.literal("andhra-pradesh"),
  names:z.strictObject({en:z.string().min(1),te:z.string().regex(/[\u0C00-\u0C7F]/)}),
  status:z.literal("demo"), version:z.int().positive(), teluguReviewRequired:z.literal(true),
  sourceUrl:source, lastChecked:z.iso.date(),
  sources:z.record(references,z.strictObject({
    sourceUrl:source,lastChecked:z.iso.date(),
    // The payment notice specifies a month, without an exact day.
    effectiveDate:z.union([z.iso.date(),z.string().regex(/^\d{4}-(0[1-9]|1[0-2])$/)]).nullable(),
  })),
  age:z.strictObject({exception:z.literal(50),standard:z.literal(60),district:z.literal(65),sources:refs}),
  rules:z.record(fields,z.strictObject({expected:z.boolean(),ifMismatch:z.enum(["fail","review"]),sources:refs})),
  documents:z.record(z.enum(proofFields),refs),
  steps:z.record(z.enum(["online","office","documents","timing","track","receive","amount","help"]),refs),
});
export type PensionDraft = z.infer<typeof draftSchema>;
export type Field = z.infer<typeof fields>;
type Answer = boolean | null;
type Proof = typeof proofFields[number];
export type PensionState = {
  household: Partial<Record<typeof householdFields[number],Answer>>;
  people: Partial<Record<number,Partial<Record<typeof applicantFields[number],Answer>>>>;
  papers: Partial<Record<number,Partial<Record<Proof,Answer>>>>;
};

export function forgetApplicant(state: PensionState, number: number): PensionState {
  const people = {...state.people};
  const papers = {...state.papers};
  delete people[number];
  delete papers[number];
  return {...state,people,papers};
}

export function assessPensions(draft: PensionDraft, members: Member[], state: PensionState) {
  // A previous individual tax answer can contradict the shared answer.
  // Ask for a correction without naming the family member or picking a winner.
  const taxConflict = state.household.tax === false && members.some(m=>m.answers.taxpayer === true);
  const rows = members.map(({number,answers}) => {
    const age = answers.age;
    const ageReason: "unknownAge" | "young" | "exception" | "disputed" | null = age == null ? "unknownAge" : age < draft.age.exception ? "young" :
      age < draft.age.standard ? "exception" : age < draft.age.district ? "disputed" : null;
    const values: Partial<Record<Field,Answer>> = {...state.household,...state.people[number]};
    const failures: Field[] = [];
    const review: Field[] = [];
    const unknown: Field[] = [];
    // Do not collect extra answers when age alone requires an office decision.
    if (!ageReason) for (const field of fields.options) {
      const rule = draft.rules[field];
      if (field === "tax" && taxConflict) review.push(field);
      else if (values[field] == null) unknown.push(field);
      else if (values[field] !== rule.expected) {
        if (rule.ifMismatch === "fail") failures.push(field);
        else review.push(field);
      }
    }
    const failed = ageReason === "young" || failures.length > 0;
    const pending = proofFields.filter(id => id !== "landProof" || state.household.land !== false)
      .map(id => ({id,ready:state.papers[number]?.[id]}));
    return {number,ageReason,failed,failures,review,unknown,pending,
      passed:!ageReason && !failures.length && !review.length && !unknown.length};
  });
  // A family can have exceptions. Never choose a beneficiary on their behalf.
  const competing = rows.filter(row=>row.passed).length > 1;
  return rows.map(row => ({
    ...row, competing:competing && row.passed,
    status:row.failed ? "Not eligible" : row.passed && !competing ? "Likely eligible" : "Need more information",
  }));
}

export type PensionRow = ReturnType<typeof assessPensions>[number];
