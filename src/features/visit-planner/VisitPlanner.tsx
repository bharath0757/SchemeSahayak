import type { PensionRow } from "../../domain/pension";
import { PensionPlan } from "../pension/Pension";
import { Priorities, officeName } from "./Priorities";
import { GuideButton } from "../guides/Guide";
import { useMessages, locale, translate } from "../../i18n/language";
import { AgeNotice } from "../../shared/AgeNotice";
import { useState, type ReactNode } from "react";
import { memberLabel } from "../../app/FamilySummary";
import type { MemberCheck } from "../../domain/family";
import type { Scheme } from "../../domain/schema";
import { planVisits, type VisitPlan } from "../../domain/visits";
import { Choices } from "../../shared/Choices";
import "./planner.css";

type Stop = VisitPlan["stops"][number];
type Update = (number: number, id: Scheme["documents"][number]["id"], value: boolean | null) => void;


function PackingList({ person, update }: { person: Stop["people"][number]; update: Update }) {
  const t = useMessages();
  const [editing, setEditing] = useState(false);
  return <div className="packing">
    <div className="plan-line">
      <h4>{memberLabel(person, t)}</h4>
      <button aria-expanded={editing} onClick={() => setEditing(!editing)}>
        {editing ? t.done : t.update}
      </button>
    </div>
    <ul className="pack-items">
      {person.items.map(({ item, state }, i) => <li key={item.id + "-" + i}>
        <div className="pack-entry">
          <span className={"item-state " + state}>
            {state === "missing" ? t.missing : state === "ready" ? t.ready : t.check}
          </span>
          <span>{translate(t, item.label)}</span>
        </div>
        {state === "conditional" ? <p>{t.required}</p> :
          editing && <fieldset>
            <legend>{translate(t, item.label)}</legend>
            <Choices documents value={state === "ready" ? true : state === "missing" ? false : null}
              change={value => update(person.number, item.id, value)} />
          </fieldset>}
      </li>)}
    </ul>
  </div>;
}

function Office({ stop, update, number }: { number: number; stop: Stop; update: Update }) {
  const t = useMessages();
  const name = officeName(stop.office, t);
  return <section className="panel visit" aria-label={name}>
    <h2>
      <span className="number">{number}</span>
      {name}
    </h2>
    <div className="visit-columns">
      <div>
        <h3>{stop.people.some(p => p.items.length) ? t.bring : t.confirmSchool}</h3>
        {stop.people.map(person => person.items.length
          ? <PackingList key={person.number} person={person} update={update} />
          : <p key={person.number}>{memberLabel(person, t)}</p>)}
      </div>
      <div>
        <h3>{t.atOffice}</h3>
        {stop.applications.map(({ scheme, people, warning }) => <div key={scheme.id} className="visit-steps">
          <h4>{scheme.names[locale(t)]}</h4>
          <p>{people.map(p => memberLabel(p, t)).join(", ")}</p>
          {people.map(person => <AgeNotice key={person.number} notice={person.ageWindow}
            label={people.length > 1 ? memberLabel(person, t) : undefined} />)}
          {warning && <p role="alert">{t.demo}</p>}
          <ol>{scheme.steps.map((step, i) => <li key={i}>{translate(t, step)}</li>)}</ol>
          {scheme.sourceUrl && <a href={scheme.sourceUrl} target="_blank" rel="noopener noreferrer"
            aria-label={t.sourceOf.replace("{name}", scheme.names[locale(t)])}>{t.official} ↗</a>}
        </div>)}
      </div>
    </div>
  </section>;
}

function Confirmations({ entries, edit }: {
  entries: VisitPlan["confirmations"]; edit: (number: number) => void;
}) {
  const t = useMessages();
  return <section className="panel confirm-plan" aria-label={t.confirm}>
    <h2>{t.confirm}</h2>
    <p>{t.confirmHint}</p>
    {entries.map(person => <div className="confirm-person" key={person.number}>
      <div className="plan-line">
        <h3>{memberLabel(person, t)}</h3>
        <button onClick={() => edit(person.number)}>{t.edit}</button>
      </div>
      {person.questions.map(({ scheme, reasons, warning, ageWindow }) => <div className="question-set" key={scheme.id}>
        <h4>{scheme.names[locale(t)]}</h4>
        {warning && <p role="alert">{t.demo}</p>}
        <AgeNotice notice={ageWindow} />
        {reasons.some(r => r.outcome === "unknown") && <ul>
          {reasons.map(r => r.outcome === "unknown" && <li key={r.field}>{t.questions[r.field]}</li>)}
        </ul>}
      </div>)}
    </div>)}
  </section>;
}

export function VisitPlanner({ pensionRows, checks, sample, back, edit, update, sheet }: {
  pensionRows: PensionRow[];
  checks: MemberCheck[]; sample: boolean; back: () => void;
  edit: (number: number) => void; update: Update; sheet: ReactNode;
}) {
  const t = useMessages();
  const { stops, confirmations, missing } = planVisits(checks);
  const unresolved = confirmations.reduce((count, entry) => count + entry.questions.length, 0);
  return <div className="planner">
    <div className="plan-line plan-tools">
      <button onClick={back}>{t.back}</button>
      <div className="actions">
        <button onClick={() => window.print()}>{t.printPlan}</button>
        {sheet}
      </div>
    </div>
    <div className="eyebrow">{sample ? t.sample : t.family} · {checks.length}
      {" "}{checks.length === 1 ? t.oneMember : t.manyMembers}</div>
    <h1>{t.planner}</h1>
    <p>{t.visitHint}</p>
    {pensionRows.length>0 && <p>{t.pension.separate}</p>}
    <div className="plan-stats" role="status" aria-atomic="true">
      <span><strong>{stops.length}</strong> {stops.length === 1 ? t.officeType : t.officeTypes}</span>
      <span><strong>{missing}</strong> {missing === 1 ? t.missingOne : t.missingMany}</span>
      <span><strong>{unresolved}</strong> {t.toConfirm}</span>
    </div>
    <section className="urgent">
      <h2>{t.rankUrgent}</h2>
      <p>{t.rankAdvice}</p>
      {checks[0]?.results.filter(r => ["pmjjby","pmsby"].includes(r.scheme.id)).map(({scheme}) =>
        <GuideButton key={scheme.id} scheme={scheme} direct />)}
    </section>
    <Priorities checks={checks} t={t} />
    {!stops.length && !pensionRows.length && <p className="panel empty-plan">
      {t.noVisits} {unresolved ? t.reviewBelow :
        t.emptyPlan}
    </p>}
    {stops.map((stop, index) => <Office number={index + 1} key={JSON.stringify(stop.office)} stop={stop} update={update} />)}
    {!!unresolved && <Confirmations entries={confirmations} edit={edit} />}
    <PensionPlan rows={pensionRows} t={t}/>
    <p className="plan-note">{t.planNote}</p>
  </div>;
}
