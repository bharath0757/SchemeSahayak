// Month precision only. A debit is evidence for a question, never a policy lookup.
export const premiums = [
  { amount: 436, scheme: "pmjjby", from: 202206 },
  { amount: 20, scheme: "pmsby", from: 202206 },
  { amount: 342, scheme: "pmjjby", from: 202206, quarter: 9 },
  { amount: 228, scheme: "pmjjby", from: 202206, quarter: 12 },
  { amount: 114, scheme: "pmjjby", from: 202206, quarter: 3 },
  { amount: 330, scheme: "pmjjby", from: 201506 },
  { amount: 12, scheme: "pmsby", from: 201506 },
  { amount: 258, scheme: "pmjjby", from: 201809, quarter: 9 },
  { amount: 172, scheme: "pmjjby", from: 201809, quarter: 12 },
  { amount: 86, scheme: "pmjjby", from: 201809, quarter: 3 },
] as const;

export type Observation = {
  member: number; account: number; amount: number; year: number; month: number;
  note: "unclear" | "other" | "dispute" | "label";
};

export function inspectDebit(entry: Observation, today: number) {
  const { amount, month, year, note } = entry;
  if (amount === 0) return { message: "bookNone" } as const;
  const rate = premiums.find(r => r.amount === amount);
  if (!rate || note === "other") return { message: "bookUnrelated" } as const;
  const scheme = rate.scheme;
  if (!month || !year) return { scheme, message: "bookUndated" } as const;
  const date = year * 100 + month;
  const partial = "quarter" in rate;
  const first = rate.from - (partial ? 0 : 1);
  const previousRate = rate.from < 202206;
  if (date > today || date < first || (previousRate && date >= 202206) ||
      (partial && (month - rate.quarter + 12) % 12 >= 3))
    return { scheme, message: "bookMismatch" } as const;
  const currentYear = Math.floor(today / 100) - (today % 100 < 6 ? 1 : 0);
  // May can be an advance renewal. Do not infer a policy anniversary from it.
  if (previousRate || date < currentYear * 100 + (partial ? 6 : 5))
    return { scheme, message: "bookOld" } as const;
  if (note === "dispute") return { scheme, message: "bookDispute" } as const;
  return { scheme, message: "bookPossible" } as const;
}

const checked = "2026-12-27";
export const insuranceSources = [
  ["https://jansuraksha.gov.in/Files/PMJJBY/ENGLISH/Rules.pdf#page=1","2022-06-01"],
  ["https://jansuraksha.gov.in/Files/PMSBY/English/Rules.pdf#page=1","2022-06-01"],
  ["https://www.pib.gov.in/Pressreleaseshare.aspx?PRID=1829772&lang=2&reg=3","2022-06-01"],
  ["https://centralbank.bank.in/sites/default/files/PMJJBY.pdf#page=1","2018-09-01"],
  ["https://financialservices.gov.in/sites/default/files/2026-05/DFS-ANNUAL-REPORT-ENGLISH-2025-26.pdf#page=36","2021-06-01"],
  ["https://jansuraksha.gov.in/Files/PMJJBY/English/ClaimForm.pdf#page=1","2022-06-01"],
  ["https://jansuraksha.gov.in/Files/PMSBY/English/ClaimForm.pdf?v=1#page=1","2022-06-01"],
].map(([url, since]) => ({ sourceUrl: url!, effectiveDate: since!, lastChecked: checked }));
