import { useState } from "react";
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

export function Check({ initial, schemes }: { initial: Family; schemes: Scheme[] }) {
  const [members, setMembers] = useState(initial.members);
  const [selected, setSelected] = useState(initial.members[0]!.number);
  const [view, setView] = useState<View>(!initial.name ? "edit" :
    initial.members.length > 1 ? "summary" : "results");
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

  if (Sheet) return <Sheet checks={checks} sample={!!initial.name} fromSummary={summary}
    back={() => { setSheet(undefined); focusTop(); }} />;

  const print = <>
    <button className="sheet-button" disabled={printState === "loading"} onClick={openSheet}>
      {printState === "loading" ? "Loading action sheet…" :
        members.length > 1 ? "Open family action sheet" : "Open action sheet"}
    </button>
    {printState === "failed" && <p role="alert">Could not load the sheet. Reconnect and try again.</p>}
  </>;

  return <>
    <div className="family-bar">
      <div className="eyebrow">{initial.name ? "Sample family · " + initial.name : "New family"}
        {" · "}{members.length} of {memberLimit} members</div>
      <div className="actions">
        {!summary && <button onClick={() => show(selected, "summary")}>Family summary</button>}
        {members.length < memberLimit
          ? <button className="add" onClick={add}><span aria-hidden="true">＋ </span>Add member</button>
          : <span>Family limit reached</span>}
        {summary && print}
      </div>
    </div>
    {summary ? <FamilySummary checks={checks} show={show} remove={number => {
      const next = removeMember(members, number);
      setMembers(next);
      show(next[0]!.number, "summary");
    }} /> : <>
      <h1>{memberLabel(person)}</h1>
      <p>{editing ? "Skip anything unknown. Never enter names or account numbers." :
        "For new enrolment only. Confirm with the provider before applying."}</p>
      <div className="workspace">
        <aside>
          <h2>{schemes.length} schemes checked</h2>
          <Counts results={results} />
          <button className="primary" onClick={() => show(selected, editing ? "results" : "edit")}>
            {editing ? "View results" : "Edit answers"}
          </button>
          {!editing && print}
        </aside>
        {editing ? <div key={selected}>
          <label className="relation">Relation (optional)
            <select autoComplete="off" value={person.relation ?? ""} onChange={e => {
              const value = e.target.value;
              update({ relation: value ? relationSchema.parse(value) : undefined });
            }}>
              <option value="">Unspecified</option>
              {relationSchema.options.map(item => <option key={item}>{item}</option>)}
            </select>
          </label>
          <Questionnaire answers={active} visible={visible}
            change={(field, value) => {
              const next = { ...active, [field]: value };
              if (field === "taxpayer") delete next.everTaxpayer;
              update({ answers: relevant(schemes, next).active });
            }} />
          <button className="primary bottom" onClick={() => show(selected, "results")}>See all results →</button>
        </div> : <Results key={selected} results={results}
          update={(id, v) => update({ documents: { ...person.documents, [id]: v } })} />}
      </div>
    </>}
  </>;
}
