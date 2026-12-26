import { answersSchema, catalogSchema, readinessSchema } from "./schema.ts";
import type { Answers, Rule, Scheme } from "./schema.ts";

export function decide(rule: Rule, answers: Answers, excluded: boolean) {
  const value = answers[rule.field];
  if (value == null) return "unknown";
  if (typeof value === "boolean") return value === excluded ? "fail" : "pass";
  if ("max" in rule && value > rule.max) return "fail";
  if (rule.field === "age") {
    if (value < rule.min) return "fail";
    if (value === rule.max && rule.confirmAtMax) return "confirm";
  }
  return "pass";
}

function assess(scheme: Scheme, answers: Answers) {
  const checks = [...scheme.rules, ...scheme.exclusions].map((rule, index) => {
    const outcome = decide(rule, answers, index >= scheme.rules.length);
    const reason = outcome === "confirm" && rule.field === "age"
      ? rule.confirmAtMax : rule.reason;
    return { field: rule.field, outcome, reason };
  });
  const failed = checks.filter(c => c.outcome === "fail");
  const unresolved = checks.filter(c => c.outcome === "unknown" || c.outcome === "confirm");
  if (failed.length) return { status: "Not eligible", reasons: failed, checks };
  if (unresolved.length) return { status: "Need more information", reasons: unresolved, checks };
  return { status: "Likely eligible", reasons: checks, checks };
}

// Keep checklist uncertainty independent of the eligibility decision.
export function evaluate(catalog: unknown, input: unknown, documents: unknown = {}) {
  const schemes = catalogSchema.parse(catalog);
  const answers = answersSchema.parse(input);
  // Zod returns a fresh object, so inference cannot mutate the family's input.
  if (answers.taxpayer === true) answers.everTaxpayer = true;
  if (answers.everTaxpayer === false) answers.taxpayer = false;
  const ready = readinessSchema.parse(documents);
  return schemes.map(scheme => {
    const decision = assess(scheme, answers);
    const checklist = scheme.documents.map(item => {
      if (item.aboveTurnover !== undefined) {
        if (answers.annualTurnover == null) return { item, state: "conditional" };
        if (answers.annualTurnover <= item.aboveTurnover) return { item, state: "unneeded" };
      }
      const answer = ready[item.id];
      return { item, state: answer == null ? "unknown" : answer ? "ready" : "missing" };
    }).filter(entry => entry.state !== "unneeded");
    return {
      scheme, ...decision, checklist,
      missing: checklist.filter(entry => entry.state === "missing").map(entry => entry.item),
      warning: scheme.status === "demo" ? "Demo data: may be outdated, do not rely on it" : null,
    };
  });
}
