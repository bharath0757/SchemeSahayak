import { z } from "zod";
import { openClient } from "./client";
import { bundled } from "./catalog";

export const issues = {
  outdated: "The rule is outdated",
  source_mismatch: "The rule differs from the official source",
  unclear: "The rule is unclear",
};

export const reportSchema = z.strictObject({
  scheme_id: z.string(),
  rule_key: z.string(),
  issue: z.enum(["outdated", "source_mismatch", "unclear"]),
}).refine(r => bundled.schemes.some(s => s.id === r.scheme_id &&
  [...s.rules, ...s.exclusions].some(rule => rule.field === r.rule_key)), "Unknown rule");

export type Report = z.infer<typeof reportSchema>;
const fields = "scheme_id,rule_key,issue";
const credentials = z.strictObject({
  email: z.email().max(254),
  password: z.string().min(1).max(128),
});

export function sameReport(a: Report, b: Report) {
  return a.scheme_id === b.scheme_id && a.rule_key === b.rule_key && a.issue === b.issue;
}

export async function authenticate(input: unknown, register: boolean) {
  const login = credentials.parse(input);
  if (register && login.password.length < 12) throw new Error("Password too short");
  const client = await openClient();
  const response = register ? await client.auth.signUp.email({ ...login, name: "Volunteer" })
    : await client.auth.signIn.email(login);
  if (response.error || !response.data?.session) throw new Error("Sign-in unavailable");
  return {
    async list() {
      const { data, error } = await client.from("rule_reports").select(fields);
      if (error) throw new Error("Reports unavailable");
      return z.array(reportSchema).parse(data);
    },
    async submit(input: unknown) {
      const report = reportSchema.parse(input);
      const { data, error } = await client.from("rule_reports").insert(report).select(fields);
      if (error) throw new Error("Report not confirmed");
      const [saved] = z.tuple([reportSchema]).parse(data);
      if (!sameReport(report, saved)) throw new Error("Unconfirmed report");
      return saved;
    },
    async close() {
      await client.auth.signOut();
    },
  };
}
export type Session = Awaited<ReturnType<typeof authenticate>>;
