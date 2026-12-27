import { useMessages, locale } from "../i18n/language";
import { AgeNotice } from "../shared/AgeNotice";
import { useState } from "react";
import type { Messages } from "../i18n/en";
import type { Member, MemberCheck } from "../domain/family";
import { Counts } from "../features/results/Results";

export function memberLabel({ number, relation }: Pick<Member, "number" | "relation">, t: Messages) {
  return t.member + " " + number + (relation ? " · " + t.relations[relation] : "");
}

export function FamilySummary({ checks, show, remove }: {
  checks: MemberCheck[];
  show: (number: number, view: "edit" | "results") => void;
  remove: (number: number) => void;
}) {
  const t = useMessages();
  const [pending, setPending] = useState<number>();
  const all = checks.flatMap(check => check.results);
  return <>
    <h1>{t.familyResults}</h1>
    <p>{t.summaryHint}</p>
    <div className="family-totals">
      <h2>{(checks.length === 1 ? t.totalOne : t.totalMany).replace("{n}", String(all.length)).replace("{count}", String(checks.length))}</h2>
      <Counts results={all} live={false} />
    </div>
    <div className="member-grid">
      {checks.map(check => {
        const label = memberLabel(check, t);
        return <section className="panel member-card" key={check.number} aria-label={label}>
          <div className="member-title">
            <h2>{label}</h2>
            {checks.length > 1 && <button className="remove" aria-label={t.removeLabel.replace("{label}", label)}
              onClick={() => setPending(check.number)}>{t.remove}</button>}
          </div>
          <Counts results={check.results} live={false} />
          {check.results.map(result => <AgeNotice key={result.scheme.id}
            label={result.scheme.names[locale(t)]} notice={result.ageWindow} />)}
          {pending === check.number ? <>
            <p role="alert">{t.removeAsk.replace("{label}", label)}</p>
            <div className="actions">
              <button onClick={() => setPending(undefined)}>{t.cancel}</button>
              <button className="remove" onClick={() => {
                setPending(undefined);
                remove(check.number);
              }}>{t.confirmRemove}</button>
            </div>
          </> : <div className="actions">
            <button className="outline" onClick={() => show(check.number, "results")}>{t.results}</button>
            <button onClick={() => show(check.number, "edit")}>{t.edit}</button>
          </div>}
        </section>;
      })}
    </div>
    {checks.length === 1 && <p>{t.lastMember}</p>}
  </>;
}
