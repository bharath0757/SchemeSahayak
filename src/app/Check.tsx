import type { ActionSheet } from "../features/action-sheet/ActionSheet";
import { useState } from "react";
import type { Family } from "./catalog";
import type { Scheme } from "../domain/schema";
import { evaluate } from "../domain/evaluate";
import { Questionnaire } from "../features/questionnaire/Questionnaire";
import { relevant } from "../features/questionnaire/questions";
import { Counts, Results } from "../features/results/Results";

export function Check({ initial, schemes }: { initial: Family; schemes: Scheme[] }) {
  const [Sheet, setSheet] = useState<typeof ActionSheet>();
  const [printState, setPrintState] = useState<"idle" | "loading" | "failed">("idle");
  const [editing, setEditing] = useState(!initial.name);
  const [answers, setAnswers] = useState(initial.answers);
  const [documents, setDocuments] = useState(initial.documents);
  const { active, visible } = relevant(schemes, answers);
  const results = evaluate(schemes, active, documents);

  async function openSheet() {
    setPrintState("loading");
    try {
      const { ActionSheet } = await import("../features/action-sheet/ActionSheet");
      setSheet(() => ActionSheet);
      setPrintState("idle");
      window.scrollTo(0, 0);
    } catch {
      // Keep the answers intact when the offline chunk has not been cached yet.
      setPrintState("failed");
    }
  }
  function switchView() {
    setEditing(!editing);
    document.querySelector("main")?.focus();
    window.scrollTo(0, 0);
  }
  if (Sheet) return <Sheet results={results} sample={!!initial.name} back={() => {
    setSheet(undefined);
    document.querySelector('main')?.focus();
    window.scrollTo(0, 0);
  }} />;
  return <>
    <div className="eyebrow">{initial.name ? "Sample family · " + initial.name : "New family · One applicant"}</div>
    <h1>{editing ? "About this person" : "Scheme results"}</h1>
    <p>{editing ? "Skip anything unknown. Questions adapt to your answers. Never enter names or account numbers."
      : "For new enrolment only. Confirm with the provider before applying."}</p>
    <div className="workspace">
      <aside>
        <h2>{schemes.length} schemes checked</h2>
        <Counts results={results} />
        <button className="primary" disabled={printState === "loading"} onClick={switchView}>
          {editing ? "View results" : "Edit answers"}
        </button>
        {!editing && <>
          <button className="sheet-button" disabled={printState === "loading"} onClick={openSheet}>
            {printState === "loading" ? "Loading action sheet…" : "Open action sheet"}
          </button>
          {printState === "failed" && <p role="alert">Could not load the sheet. Reconnect and try again.</p>}
        </>}
      </aside>
      {editing ? <div>
        <Questionnaire answers={active} visible={visible}
          change={(field, value) => {
            const next = { ...answers, [field]: value };
            if (field === "taxpayer") delete next.everTaxpayer;
            setAnswers(relevant(schemes, next).active);
          }} />
        <button className="primary bottom" onClick={switchView}>See all results →</button>
      </div> : <Results results={results} update={(id, v) => setDocuments({ ...documents, [id]: v })} />}
    </div>
  </>;
}
