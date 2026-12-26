import { z } from "zod";
import { answersSchema, readinessSchema, type Scheme } from "./schema.ts";
import { evaluate } from "./evaluate.ts";

export const memberLimit = 8;
export const relationSchema = z.enum(["Self", "Spouse", "Parent", "Child", "Sibling", "Grandparent", "Other"]);
const memberSchema = z.strictObject({
  number: z.int().min(1).max(memberLimit),
  relation: relationSchema.optional(),
  answers: answersSchema,
  documents: readinessSchema,
});
export const membersSchema = z.array(memberSchema).min(1).max(memberLimit)
  .refine(rows => new Set(rows.map(row => row.number)).size === rows.length, "Duplicate member number");
export type Member = z.infer<typeof memberSchema>;

export function addMember(members: Member[]) {
  // Keep the other labels stable when a volunteer removes a middle member.
  if (members.length >= memberLimit) return members;
  let number = 1;
  while (members.some(m => m.number === number)) number++;
  return [...members, { number, answers: {}, documents: {} } satisfies Member];
}

export function removeMember(members: Member[], number: number) {
  return members.length === 1 ? members : members.filter(m => m.number !== number);
}

export function checkFamily(schemes: Scheme[], members: Member[]) {
  return membersSchema.parse(members).map(({ number, relation, answers, documents }) => ({
    number, relation, results: evaluate(schemes, answers, documents),
  }));
}

export type MemberCheck = ReturnType<typeof checkFamily>[number];
