import type { Answers, Rule, Scheme } from "../../domain/schema";
import { decide } from "../../domain/evaluate";

export const labels = {
  age: "How old is this person in completed years?",
  unorganisedWorker: "Do they work in the unorganised sector?",
  monthlyIncome: "What is their monthly income in rupees?",
  trader: "Are they a shopkeeper, retail trader or self-employed?",
  annualTurnover: "What is their annual business turnover in rupees?",
  socialInsurance: "Are they covered by EPFO, ESIC or NPS?",
  taxpayer: "Do they currently pay income tax?",
  everTaxpayer: "Have they ever paid income tax?",
  indianCitizen: "Are they an Indian citizen?",
  savingsAccount: "Do they have a bank or post office savings account?",
  hasApy: "Are they already enrolled in Atal Pension Yojana?",
  hasPmSym: "Are they already enrolled in PM-SYM?",
  participatingAccount: "Do they have an individual account at a participating bank or post office?",
  autoDebit: "Would they agree to automatic insurance premium deductions?",
  hasPmjjby: "Do they already have PMJJBY life insurance?",
  hasPmsby: "Do they already have PMSBY accident insurance?",
} satisfies Record<Rule["field"], string>;

export type Field = keyof typeof labels;

// Only earlier answers can hide a question. A failing answer stays editable.
export function relevant(schemes: Scheme[], answers: Answers) {
  let possible = schemes;
  const visible: Field[] = [];
  const active: Answers = {};
  for (const field of Object.keys(labels) as Field[]) {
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
