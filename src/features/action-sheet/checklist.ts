import type { MemberCheck } from "../../domain/family";
import type { Messages } from "../../i18n/en";
import { locale, translate } from "../../i18n/language";

// Allowlist public scheme details and member numbers. Use the published list
// so a conditional item cannot reveal the answer to a turnover question.
export function checklistLines(checks: MemberCheck[], t: Messages, sample: boolean) {
  const lines: string[] = [];
  let pendingTelugu = false;
  for (const { number, results } of checks) {
    const matches = results.filter(row => row.status === "Likely eligible");
    if (!matches.length) continue;
    lines.push("", t.member + " " + number);
    for (const { scheme, warning } of matches) {
      const destination = typeof scheme.office === "string"
        ? t.directions[scheme.office] : scheme.office[locale(t)];
      if (scheme.teluguReviewRequired) pendingTelugu = true;
      if (warning) lines.push(t.demo);
      lines.push(scheme.names[locale(t)] + " — " + destination);
      for (const item of scheme.documents) {
        const condition = item.aboveTurnover === undefined ? "" : " (" + t.conditional + ")";
        lines.push("• " + translate(t, item.label) + condition);
      }
    }
  }
  if (!lines.length) return [];
  const title = t.brand + " · " + t.likely + (sample ? " · " + t.sample : "");
  return [title, ...(locale(t) === "te" && pendingTelugu ? [t.draft] : []), t.sheetNote, ...lines];
}
