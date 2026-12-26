import { z } from "zod";
import { answersSchema, catalogSchema, readinessSchema } from "../domain/schema";
import samples from "../../data/test-profiles/families.json";

const files = import.meta.glob("../../data/schemes/*.json", { eager: true, import: "default" });
const family = z.strictObject({
  name: z.string().min(1),
  hint: z.string().min(1),
  answers: answersSchema,
  documents: readinessSchema,
});

export type Family = z.infer<typeof family>;
export const catalog = catalogSchema.safeParse(Object.values(files));
export const examples = z.array(family).length(3).safeParse(samples);
export const blank: Family = { name: "", hint: "", answers: {}, documents: {} };
