import { useLayoutEffect, useRef, useState } from "react";
import type { Member } from "../../domain/family";
import { applicantFields, householdFields, type PensionRow, type PensionState } from "../../domain/pension";
import type { Messages } from "../../i18n/en";
import { decision, locale, useMessages } from "../../i18n/language";
import { Choices } from "../../shared/Choices";
import { Icon } from "../../shared/Icon";
import { pension, PensionGuide, PensionSources } from "./PensionGuide";

type Editor = { number: number; household: boolean; step: number };
type Update = (state: PensionState) => void;

function Interview({editor,state,update,move}: {
  editor:Editor; state:PensionState; update:Update; move:(editor?:Editor)=>void;
}) {
  const t = useMessages();
  const {number,household,step} = editor;
  const fields = household ? householdFields : applicantFields;
  const field = fields[step]!;
  const person = state.people[number];
  const answers = {...state.household,...person};
  const prompt = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    prompt.current?.focus({preventScroll:true});
    prompt.current?.scrollIntoView({block:"center"});
  },[step,household]);
  const progress = t.questionStep.replace("{step}",String(step+1)).replace("{total}",String(fields.length));
  const last = step === fields.length-1;
  function change(value:boolean|null) {
    if (household) update({...state,household:{...state.household,[field]:value}});
    else update({...state,people:{...state.people,[number]:{...person,[field]:value}}});
  }
  return <div className="question">
    <div className="line">
      <button className="text-link" onClick={()=>move(step ? {...editor,step:step-1} : undefined)}>{t.back}</button>
      <span>{progress}</span>
    </div>
    <div ref={prompt} tabIndex={-1} role="group" aria-label={progress}>
      <p>{household ? t.pension.house : t.member+" "+number}</p>
      <fieldset key={field}>
        <legend>{t.pension[field]}</legend>
        <Choices value={answers[field]} change={change}/>
      </fieldset>
    </div>
    <PensionSources ids={pension.rules[field].sources} />
    <button className="primary" onClick={()=>move(last ? undefined : {...editor,step:step+1})}>
      {last ? t.results : t.advance}
    </button>
  </div>;
}

function Reason({row}: {row:PensionRow}) {
  const t = useMessages();
  const d = t.pension;
  const issues = row.failed ? row.failures : [...row.review,...row.unknown];
  return <>
    {row.ageReason && <><p>{d[row.ageReason]}</p><PensionSources ids={pension.age.sources} /></>}
    {row.competing && <><p>{d.competing}</p><PensionSources ids={["exceptions"]}/></>}
    {row.passed && !row.competing && <><p>{d.ageOk} {d.met}</p><PensionSources ids={pension.age.sources} /></>}
    {issues.length > 0 && <details open={row.failed || row.review.length>0}>
      <summary>{row.failed ? t.notMet : t.verify} · {issues.length}</summary>
      {issues.map(field => <div key={field}>
        {field==="tax" && row.review.includes(field) ? <p>{d.taxConflict}</p> : <p>{d[field]} <b>{row.unknown.includes(field) ? t.unsure :
          pension.rules[field].expected ? t.no : t.yes}</b></p>}
        {field==="land" && <p>{d.landNote}</p>}
        <PensionSources ids={pension.rules[field].sources}/>
      </div>)}
    </details>}
    {row.review.some(field=>field!=="land" && field!=="tax") && <p>{d.ruleNote}</p>}
    <p><strong>{t.step} · </strong>{row.passed && !row.competing ? d.office : d.confirm}</p>
  </>;
}

export function PensionCheck({rows,state,update,editAge}:{
  rows:PensionRow[]; state:PensionState; update:Update; editAge:(number:Member["number"])=>void;
}) {
  const t = useMessages();
  const d = t.pension;
  const [editor,move] = useState<Editor>();
  const title = useRef<HTMLHeadingElement>(null);
  function edit(next?:Editor) {
    move(next);
    if (!next) title.current?.focus();
  }
  const eligible = rows.filter(row=>!row.ageReason);
  return <div className="pension-check">
    <h2 ref={title} tabIndex={-1}>{pension.names[locale(t)]}</h2>
    <p className="caution">{t.demo}</p>
    {locale(t) === "te" && pension.teluguReviewRequired && <p>{t.draft}</p>}
    {editor && rows.some(row=>row.number===editor.number) ?
      <Interview editor={editor} state={state} update={update} move={edit}/> : <>
      <p>{d.intro}</p>
      <p>{d.separate}</p>
      {eligible.length>0 && <button className="primary pension-house" onClick={()=>
        edit({number:eligible[0]!.number,household:true,step:0})}>
        {Object.keys(state.household).length ? d.editHouse : d.house}
      </button>}
      {rows.map(row=>{
        const icon = row.failed ? "fail" : row.status==="Likely eligible" ? "check" : "warn";
        return <section key={row.number} className="pension-person">
          <h3>{t.member} {row.number}</h3>
          <strong className={"pension-outcome "+icon} aria-live="polite"><Icon name={icon}/> {decision(t,row.status)}</strong>
          <Reason row={row}/>
          {row.ageReason==="unknownAge" && <button onClick={()=>editAge(row.number)}>{t.edit}</button>}
          {!row.ageReason && !row.failed && <>
            <button className="pension-applicant" onClick={()=>edit({number:row.number,household:false,step:0})}>
              {d.check} · {t.member} {row.number}</button>
            <details className="pension-docs">
              <summary>{t.docs} · {row.pending.filter(item=>item.ready!==true).length} {t.check}</summary>
              <p>{t.docsHint}</p>
              {row.pending.map(({id,ready})=><fieldset key={id}>
                <legend>{d[id]}</legend>
                <Choices documents value={ready} change={value=>update({...state,papers:{
                  ...state.papers,[row.number]:{...state.papers[row.number],[id]:value},
                }})}/>
              </fieldset>)}
              <PensionSources ids={["papers","district"]}/>
            </details>
          </>}
        </section>;
      })}
    </>}
    <PensionGuide/>
  </div>;
}

export function PensionPlan({rows,t}:{rows:PensionRow[];t:Messages}) {
  if (!rows.length) return null;
  return <div className="pension-plan">
    <h2>{pension.names[locale(t)]} · {t.pension.title}</h2>
    <p>{t.demo} {t.pension.separate}</p>
    {locale(t) === "te" && pension.teluguReviewRequired && <p>{t.draft}</p>}
    {rows.map(row=><div key={row.number}>
      <strong>{t.member} {row.number} · {decision(t,row.status)}</strong>
      <p>{row.status==="Likely eligible" ? t.pension.office : row.ageReason
        ? t.pension[row.ageReason] : row.competing ? t.pension.competing : t.pension.confirm}</p>
      {!row.failed && !row.ageReason && row.pending.some(item=>item.ready!==true) &&
        <p>{t.continuePending} · {row.pending.filter(item=>item.ready!==true).map(item=>t.pension[item.id]).join(", ")}</p>}
    </div>)}
    <a href={pension.sourceUrl} target="_blank" rel="noopener noreferrer">{t.official} ↗</a> · {t.lastChecked} {pension.lastChecked}
  </div>;
}
