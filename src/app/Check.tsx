import { assessPensions, forgetApplicant, type PensionState } from "../domain/pension";
import { pension } from "../features/pension/PensionGuide";
import { PensionCheck } from "../features/pension/Pension";
import { useMessages, translate, locale } from "../i18n/language";
import { useState } from "react";
import type { VisitPlanner } from "../features/visit-planner/VisitPlanner";
import type { ActionSheet } from "../features/action-sheet/ActionSheet";
import type { Family } from "./catalog";
import type { Scheme } from "../domain/schema";
import { addMember, checkFamily, memberLimit, relationSchema, removeMember, type Member } from "../domain/family";
import { Questionnaire } from "../features/questionnaire/Questionnaire";
import { relevant } from "../features/questionnaire/questions";
import { Counts, Results } from "../features/results/Results";
import { FamilySummary, memberLabel } from "./FamilySummary";

type View = "edit" | "results" | "summary";

function focusTop() {
  document.querySelector("main")?.focus();
  window.scrollTo(0, 0);
}

function PlannerButton({ open }: { open: (component: typeof VisitPlanner) => void }) {
  const t = useMessages();
  const [state, setState] = useState<"idle" | "loading" | "failed">("idle");
  async function load() {
    setState("loading");
    try {
      const { VisitPlanner } = await import("../features/visit-planner/VisitPlanner");
      open(VisitPlanner);
    } catch {
      setState("failed");
    }
  }
  return <>
    <button className="primary plan-button" disabled={state === "loading"} onClick={load}>
      {state === "loading" ? t.planLoading : t.planner}
    </button>
    {state === "failed" && <p role="alert">{t.planError}</p>}
  </>;
}

export function Check({ initial, schemes }: { initial: Family; schemes: Scheme[] }) {
  const t = useMessages();
  const [members, setMembers] = useState(initial.members);
  const [draft, setDraft] = useState<PensionState>();
  const [reviewing,setReviewing] = useState(false);
  const pensionRows = draft ? assessPensions(pension,members,draft) : [];
  const [selected, setSelected] = useState(initial.members[0]!.number);
  const [view, setView] = useState<View>(!initial.name ? "edit" :
    initial.members.length > 1 ? "summary" : "results");
  const [Planner, setPlanner] = useState<typeof VisitPlanner>();
  const [Sheet, setSheet] = useState<typeof ActionSheet>();
  const [printState, setPrintState] = useState<"idle" | "loading" | "failed">("idle");
  const checks = checkFamily(schemes, members);
  const index = members.findIndex(m => m.number === selected);
  const person = members[index]!;
  const { active, visible } = relevant(schemes, person.answers);
  const results = checks[index]!.results;
  const editing = view === "edit";
  const summary = view === "summary";

  function update(change: Partial<Omit<Member, "number">>) {
    setMembers(members.map(m => m.number === selected ? { ...m, ...change } : m));
  }

  function show(number: number, next: View) {
    setReviewing(false);
    setPlanner(undefined);
    setSelected(number);
    setView(next);
    setPrintState("idle");
    focusTop();
  }

  function add() {
    const next = addMember(members);
    setMembers(next);
    show(next.at(-1)!.number, "edit");
  }

  async function openSheet() {
    setPrintState("loading");
    try {
      const { ActionSheet } = await import("../features/action-sheet/ActionSheet");
      setSheet(() => ActionSheet);
      setPrintState("idle");
      window.scrollTo(0, 0);
    } catch {
      setPrintState("failed");
    }
  }

  if (Sheet) return <Sheet pensionRows={pensionRows} key={locale(t)} checks={checks} sample={!!initial.name} returnTo={Planner ? "visit planner" : summary ? "family summary" : "results"}
    back={() => { setSheet(undefined); focusTop(); }} />;

  const print = <>
    <button className="sheet-button" disabled={printState === "loading"} onClick={openSheet}>
      {printState === "loading" ? t.sheetLoading :
        members.length > 1 ? t.familySheet : t.openSheet}
    </button>
    {printState === "failed" && <p role="alert">{t.sheetError}</p>}
  </>;

  if (Planner) return <Planner pensionRows={pensionRows} checks={checks} sample={!!initial.name}
    back={() => show(selected, view)} edit={number => show(number, "edit")} sheet={print}
    update={(number, id, value) => setMembers(members.map(m => m.number === number
      ? { ...m, documents: { ...m.documents, [id]: value } } : m))} />;

  const planner = <PlannerButton open={component => {
    setPlanner(() => component);
    focusTop();
  }} />;
  if (reviewing && draft) return <div className="draft-review">
    <button className="text-link" onClick={()=>show(selected,view)}>{summary ? t.backSummary : t.backResults}</button>
    <h1>{t.pension.title}</h1>
    <PensionCheck rows={pensionRows} state={draft} update={setDraft} editAge={number=>show(number,"edit")} />
    <div className="decision-tools">{planner}{print}</div>
  </div>;

  const draftButton = <button className="pension-open" onClick={()=>{
    setDraft(draft ?? {household:{},people:{},papers:{}});
    setReviewing(true);
    focusTop();
  }}>
    <span>{t.pension.title}</span>
    <strong>{pension.names[locale(t)]}</strong>
    <span>{t.pension.start} →</span>
  </button>;
  const addControl = members.length < memberLimit
    ? <button className="add" onClick={add}><span aria-hidden="true">＋ </span>{t.add}</button>
    : <span>{t.full}</span>;
  return <div className={editing ? "editing" : "decisions"}>
    <div className="eyebrow">{initial.name ? t.sample + " · " + translate(t, initial.name) : t.newFamily}
      {" · "}{t.limit.replace("{n}", String(members.length)).replace("{max}", String(memberLimit))}</div>
    {editing ? <>
      <h1>{memberLabel(person, t)}</h1>
      <Questionnaire key={selected} answers={active} visible={visible}
        relation={<label className="relation">{t.relation}
            <select autoComplete="off" value={person.relation ?? ""} onChange={e => {
              const value = e.target.value;
              update({ relation: value ? relationSchema.parse(value) : undefined });
            }}>
              <option value="">{t.unspecified}</option>
              {relationSchema.options.map(item => <option key={item} value={item}>{t.relations[item]}</option>)}
            </select>
          </label>}
        back={() => show(selected, "summary")} finish={() => show(selected, "results")}
        change={(field, value) => {
          const next = { ...active, [field]: value };
          if (field === "taxpayer") delete next.everTaxpayer;
          update({ answers: relevant(schemes, next).active });
        }} />
      <div className="actions family-bar">
        <button onClick={() => show(selected, "summary")}>{t.summary}</button>
        {addControl}
      </div>
      <div className="sr-only"><Counts results={results} /></div>
    </> : <>
      {summary ? <FamilySummary checks={checks} show={show} remove={number => {
        if (draft) setDraft(forgetApplicant(draft,number));
        const next = removeMember(members, number);
        setMembers(next);
        show(next[0]!.number, "summary");
      }} /> : <>
        <div className="line">
          <h1>{memberLabel(person, t)}</h1>
          <button className="text-link" onClick={() => show(selected, "edit")}>{t.edit}</button>
        </div>
        <p>{t.enrol}</p>
        <Counts results={results} />
        <div className="actions family-bar">
          <button onClick={() => show(selected, "summary")}>{t.summary}</button>
          {addControl}
        </div>
        {draftButton}
        <Results key={selected} results={results}
          update={(id, v) => update({ documents: { ...person.documents, [id]: v } })} />
      </>}
      {summary && <><div className="actions family-bar">{addControl}</div>{draftButton}</>}
      <div className="decision-tools">{planner}{print}</div>
    </>}
  </div>;
}
