import { AgeNotice } from "../shared/AgeNotice";
import { useState } from "react";
import type { Member, MemberCheck } from "../domain/family";
import { Counts } from "../features/results/Results";

export function memberLabel({ number, relation }: Pick<Member, "number" | "relation">) {
  return "Member " + number + (relation ? " · " + relation : "");
}

export function FamilySummary({ checks, show, remove }: {
  checks: MemberCheck[];
  show: (number: number, view: "edit" | "results") => void;
  remove: (number: number) => void;
}) {
  const [pending, setPending] = useState<number>();
  const all = checks.flatMap(check => check.results);
  return <>
    <h1>Family summary</h1>
    <p>Each person is checked separately. The totals count scheme checks across all members.</p>
    <div className="family-totals">
      <h2>{all.length} checks across {checks.length} {checks.length === 1 ? "member" : "members"}</h2>
      <Counts results={all} live={false} />
    </div>
    <div className="member-grid">
      {checks.map(check => {
        const label = memberLabel(check);
        return <section className="panel member-card" key={check.number} aria-label={label}>
          <div className="member-title">
            <h2>{label}</h2>
            {checks.length > 1 && <button className="remove" aria-label={"Remove " + label}
              onClick={() => setPending(check.number)}>Remove</button>}
          </div>
          <Counts results={check.results} live={false} />
          {check.results.map(result => <AgeNotice key={result.scheme.id}
            label={result.scheme.names.en} notice={result.ageWindow} />)}
          {pending === check.number ? <>
            <p role="alert">Remove {label} and clear their answers and checklist?</p>
            <div className="actions">
              <button onClick={() => setPending(undefined)}>Cancel</button>
              <button className="remove" onClick={() => {
                setPending(undefined);
                remove(check.number);
              }}>Confirm removal</button>
            </div>
          </> : <div className="actions">
            <button className="primary" onClick={() => show(check.number, "results")}>View results</button>
            <button onClick={() => show(check.number, "edit")}>Edit answers</button>
          </div>}
        </section>;
      })}
    </div>
    {checks.length === 1 && <p>Use Next family to clear the last member and start over.</p>}
  </>;
}
