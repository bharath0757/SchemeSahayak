import { en } from "../../i18n/en";
import type { Answers, Rule, Scheme } from "../../domain/schema";
import { canAsk, decide } from "../../domain/evaluate";

const labels = en.questions satisfies Record<Rule["field"], string>;

export type Field = keyof typeof labels;

// Only earlier answers can hide a question. A failing answer stays editable.
export function relevant(schemes: Scheme[], answers: Answers) {
  let possible = schemes;
  const visible: Field[] = [];
  const active: Answers = {};
  for (const field of Object.keys(labels) as Field[]) {
    if (!canAsk(field, active)) continue;
    if (field === "everTaxpayer" && active.taxpayer === true) continue;
    if (!possible.some(s => [...s.rules, ...s.exclusions].some(r => r.field === field))) continue;
    visible.push(field);
    if (answers[field] !== undefined) Object.assign(active, { [field]: answers[field] });
    if (active.taxpayer === true) active.everTaxpayer = true;
    possible = possible.filter(s =>
      !s.rules.some(r => decide(r, active, false) === "fail") &&
      !s.exclusions.some(r => decide(r, active, true) === "fail"));
  }
  return { active, visible };
}
