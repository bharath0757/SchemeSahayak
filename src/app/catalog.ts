import { z } from "zod";
import { answersSchema, readinessSchema } from "../domain/schema";
import samples from "../../data/test-profiles/families.json";

const family = z.strictObject({
  name: z.string().min(1),
  hint: z.string().min(1),
  answers: answersSchema,
  documents: readinessSchema,
});

export type Family = z.infer<typeof family>;
export const examples = z.array(family).length(3).safeParse(samples);
export const blank: Family = { name: "", hint: "", answers: {}, documents: {} };
