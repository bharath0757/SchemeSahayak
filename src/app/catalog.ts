import { z } from "zod";
import { addMember, membersSchema } from "../domain/family";
import samples from "../../data/test-profiles/families.json";

const family = z.strictObject({
  name: z.string().min(1),
  hint: z.string().min(1),
  members: membersSchema,
});

export type Family = z.infer<typeof family>;
export const examples = z.array(family).length(4).safeParse(samples);
export const blank: Family = { name: "", hint: "", members: addMember([]) };
