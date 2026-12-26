import { AgeNotice } from "../../shared/AgeNotice";
import { useState, type ReactNode } from "react";
import { memberLabel } from "../../app/FamilySummary";
import type { MemberCheck } from "../../domain/family";
import type { Scheme } from "../../domain/schema";
import { planVisits, type VisitPlan } from "../../domain/visits";
import { Choices } from "../../shared/Choices";
import { labels } from "../questionnaire/questions";
import "./planner.css";

type Stop = VisitPlan["stops"][number];
type Update = (number: number, id: Scheme["documents"][number]["id"], value: boolean | null) => void;

const officeNames = {
  "bank-or-post-office": "Bank or post office",
  "common-service-centre": "Common Service Centre",
} satisfies Record<Extract<Scheme["office"], string>, string>;

function PackingList({ person, update }: { person: Stop["people"][number]; update: Update }) {
  const [editing, setEditing] = useState(false);
  return <div className="packing">
    <div className="plan-line">
      <h4>{memberLabel(person)}</h4>
      <button aria-expanded={editing} onClick={() => setEditing(!editing)}>
        {editing ? "Done" : "Update checklist"}
      </button>
    </div>
    <ul className="pack-items">
      {person.items.map(({ item, state }, i) => <li key={item.id + "-" + i}>
        <div className="pack-entry">
          <span className={"item-state " + state}>
            {state === "missing" ? "Missing" : state === "ready" ? "Ready" : "Check"}
          </span>
          <span>{item.label}</span>
        </div>
        {state === "conditional" ? <p>Confirm whether this item is required.</p> :
          editing && <fieldset>
            <legend>{item.label}</legend>
            <Choices documents value={state === "ready" ? true : state === "missing" ? false : null}
              change={value => update(person.number, item.id, value)} />
          </fieldset>}
      </li>)}
    </ul>
  </div>;
}

function Office({ stop, update }: { stop: Stop; update: Update }) {
  const name = typeof stop.office === "string" ? officeNames[stop.office] : stop.office.en;
  return <section className="panel visit" aria-label={name}>
    <h2>
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor"
        strokeWidth="1.8" aria-hidden="true">
        <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" />
        <circle cx="12" cy="10" r="2.8" />
      </svg>
      {name}
    </h2>
    <div className="visit-columns">
      <div>
        <h3>What to bring</h3>
        {stop.people.map(person => <PackingList key={person.number} person={person} update={update} />)}
      </div>
      <div>
        <h3>At the office</h3>
        {stop.applications.map(({ scheme, people, warning }) => <div key={scheme.id} className="visit-steps">
          <h4>{scheme.names.en}</h4>
          <p>{people.map(memberLabel).join(", ")}</p>
          {people.map(person => <AgeNotice key={person.number} notice={person.ageWindow}
            label={people.length > 1 ? memberLabel(person) : undefined} />)}
          {warning && <p role="alert">{warning}</p>}
          <ol>{scheme.steps.map((step, i) => <li key={i}>{step}</li>)}</ol>
          {scheme.sourceUrl && <a href={scheme.sourceUrl} target="_blank" rel="noopener noreferrer"
            aria-label={"Official source for " + scheme.names.en}>Official source ↗</a>}
        </div>)}
      </div>
    </div>
  </section>;
}

function Confirmations({ entries, edit }: {
  entries: VisitPlan["confirmations"]; edit: (number: number) => void;
}) {
  return <section className="panel confirm-plan" aria-label="Things to confirm">
    <h2>Things to confirm</h2>
    <p>These checks need more information before you plan a visit.</p>
    {entries.map(person => <div className="confirm-person" key={person.number}>
      <div className="plan-line">
        <h3>{memberLabel(person)}</h3>
        <button onClick={() => edit(person.number)}>Edit answers</button>
      </div>
      {person.questions.map(({ scheme, reasons, warning, ageWindow }) => <div className="question-set" key={scheme.id}>
        <h4>{scheme.names.en}</h4>
        {warning && <p role="alert">{warning}</p>}
        <AgeNotice notice={ageWindow} />
        {reasons.some(r => r.outcome === "unknown") && <ul>
          {reasons.map(r => r.outcome === "unknown" && <li key={r.field}>{labels[r.field]}</li>)}
        </ul>}
      </div>)}
    </div>)}
  </section>;
}

export function VisitPlanner({ checks, sample, back, edit, update, sheet }: {
  checks: MemberCheck[]; sample: boolean; back: () => void;
  edit: (number: number) => void; update: Update; sheet: ReactNode;
}) {
  const { stops, confirmations, missing } = planVisits(checks);
  const unresolved = confirmations.reduce((count, entry) => count + entry.questions.length, 0);
  return <div className="planner">
    <div className="plan-line plan-tools">
      <button onClick={back}>← Back</button>
      <div className="actions">
        <button onClick={() => window.print()}>Print visit plan</button>
        {sheet}
      </div>
    </div>
    <div className="eyebrow">{sample ? "Sample family" : "Family"} · {checks.length}
      {checks.length === 1 ? " member" : " members"}</div>
    <h1>Visit planner</h1>
    <p>Visits include only likely eligible results. Confirm the branch or centre before travelling.</p>
    <div className="plan-stats" role="status" aria-atomic="true">
      <span><strong>{stops.length}</strong> {stops.length === 1 ? "Office type" : "Office types"}</span>
      <span><strong>{missing}</strong> {missing === 1 ? "Missing item" : "Missing items"}</span>
      <span><strong>{unresolved}</strong> To confirm</span>
    </div>
    {!stops.length && <p className="panel empty-plan">
      No visits to plan yet. {unresolved ? "Review the questions below." :
        "No member has a likely eligible result. Go back to review the decisions."}
    </p>}
    {stops.map(stop => <Office key={JSON.stringify(stop.office)} stop={stop} update={update} />)}
    {!!unresolved && <Confirmations entries={confirmations} edit={edit} />}
    <p className="plan-note">This is not an official government service. Confirm eligibility with the provider.</p>
  </div>;
}
