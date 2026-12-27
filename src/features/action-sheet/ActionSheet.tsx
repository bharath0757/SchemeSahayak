import type { PensionRow } from "../../domain/pension";
import { PensionPlan } from "../pension/Pension";
import { encodeSheet } from "../../domain/continuation";
import { planVisits } from "../../domain/visits";
import { Priorities, officeName } from "../visit-planner/Priorities";
import { translate } from "../../i18n/language";
import { QRCodeSVG } from "qrcode.react";
import { sourceLinks } from "../../shared/sourceLinks";
import { Handoff } from "./Handoff";
import { useMessages, useLanguageChoice, locale, decision, teluguName } from "../../i18n/language";
import type { Messages } from "../../i18n/en";
import { entryMessage } from "../../i18n/age";
import type { MemberCheck } from "../../domain/family";
import { useEffect, useRef, useState } from "react";
import type { evaluate } from "../../domain/evaluate";
import "./sheet.css";

type Entry = ReturnType<typeof evaluate>[number];

function Row({ row, t, index }: { index: number; row: Entry; t: Messages }) {
  const { status, scheme, checklist, ageWindow } = row;
  const reasons = row.reasons.filter(r => r.outcome !== "confirm");
  const lang = locale(t);
  const failed = status === "Not eligible";
  const unsure = status === "Need more information";
  const list = (state: string) => checklist.filter(c => c.state === state)
    .map(c => t.items[c.item.id]).join(", ");
  return <section className="sheet-row">
    <div>
      <h2><span className="row-number">{index + 1}. </span>{scheme.names[lang]}</h2>
      <strong>{decision(t, status)}</strong>
      <small>{t.lastChecked} {scheme.lastChecked ?? "—"}</small>
    </div>
    <div>
      {row.warning && <p>{t.demo}</p>}
      {ageWindow && <p className="sheet-age" lang={lang}>
        {entryMessage(ageWindow, t)}
      </p>}
      {(failed || unsure) && reasons.length > 0 && <p>
        <b>{failed ? t.notMet : t.verify}</b>
        {" — "}{reasons.map(r => t.criteria[r.field]).join(", ")}
      </p>}
      {failed ? <p>{t.reviewSheet}</p>
        : <>
          {list("missing") && <p><b>{t.gather}</b> — {list("missing")}</p>}
          {list("unknown") && <p><b>{t.check}</b> — {list("unknown")}</p>}
          {list("conditional") && <p>{t.gst}</p>}
          {list("ready") && <p><b>{t.take}</b> — {list("ready")}</p>}
          <p>{typeof scheme.office === "string" ? t.directions[scheme.office] :
            scheme.office[lang]}</p>
        </>}
    </div>
    <div className="source-codes">
      {sourceLinks(scheme, t).map(({ url, label }) =>
        <a key={url} href={url} target="_blank" rel="noopener noreferrer"
          aria-label={label + " · " + scheme.names[lang] + " · " + new URL(url).hostname}>
          <QRCodeSVG value={url} level="M" marginSize={4} size={132}
            title={t.qrFor.replace("{source}", label)} />
          <span>{label}</span>
        </a>)}
    </div>
  </section>;
}

function MemberPage({ check, sample, t }: {
  check: MemberCheck; sample: boolean; t: Messages;
}) {
  const { number, relation, results } = check;
  const Title = "h2";
  return <div className="member-page">
    <div className="sheet-title">
      <strong>{t.brand} · {t.sheetTitle}</strong>
      {sample && <b>{t.sample}</b>}
    </div>
    <Title>{t.member} {number}
      {relation && " · " + t.relations[relation]}</Title>
    {locale(t) === "te" && <p>{t.draft}</p>}
    <p>{t.sheetNote}</p>
    {results.map((row, index) => <Row index={index} key={row.scheme.id} row={row} t={t} />)}
    <p>{t.dates} {t.sourceCodes}</p>
  </div>;
}

function FamilyPlan({checks,t,sample,hasDraft}: {hasDraft:boolean; checks: MemberCheck[]; t: Messages; sample: boolean}) {
  const code = encodeSheet(checks);
  const {stops} = planVisits(checks);
  return <div className="family-plan">
    <h1>{t.continueTitle}</h1>
    {sample && <b>{t.sample}</b>}
    {locale(t)==="te" && <p>{t.draft}</p>}
    <p>{t.continueDisclaimer}</p>
    <div className="continue-code">
      {code && <QRCodeSVG title={t.continueScan} value={code} level="M" marginSize={4} size={256}/>}
      <div>
        <strong>{code ? t.continueScan : t.continueLimit}</strong>
        {code && <p>{t.continuePrivacy}</p>}
      </div>
    </div>
    <h2>{t.summary}</h2>
    {checks.map(({number,results}) => <p key={number}>
      <b>{t.member} {number}</b>{" · "}
      {["Likely eligible","Need more information","Not eligible"].map(s =>
        decision(t,s)+" "+results.filter(r => r.status===s).length).join(" · ")}
    </p>)}
    <Priorities checks={checks} t={t} />
    <h2>{t.planner}</h2>
    {!stops.length && !hasDraft && <p>{t.noVisits}</p>}
    {stops.map(({office,applications},i) => <div key={i} className="sheet-stop">
      <h3>{i+1}. {officeName(office,t)}</h3>
      {applications.map(({scheme,people}) => <div key={scheme.id}>
        <b>{scheme.names[locale(t)]} · {people.map(p => t.member+" "+p.number).join(", ")}</b>
        <ol>{scheme.steps.map((step,n) => <li key={n}>{translate(t,step)}</li>)}</ol>
      </div>)}
    </div>)}
  </div>;
}

export function ActionSheet({ pensionRows, checks, sample, returnTo, back }: {
  pensionRows: PensionRow[];
  checks: MemberCheck[]; sample: boolean; returnTo: "visit planner" | "family summary" | "results"; back: () => void;
}) {
  const ui = useMessages();
  const { messages: t, select, state } = useLanguageChoice(ui);
  const te = locale(t) === "te";
  const [printing, setPrinting] = useState(false);
  const backButton = useRef<HTMLButtonElement>(null);
  useEffect(() => { backButton.current?.focus({ preventScroll: true }); }, []);
  async function print() {
    setPrinting(true);
    try {
      await document.fonts.ready;
      if (backButton.current) window.print();
    } finally {
      setPrinting(false);
    }
  }
  return <>
    <p className="eyebrow">{ui.previewSheet}</p>
    <div className="tools">
      <button ref={backButton} onClick={back}>{returnTo === "visit planner" ? ui.backPlanner :
        returnTo === "family summary" ? ui.backSummary : ui.backResults}</button>
      <div className="choices" role="group" aria-label={ui.sheetLang}>
        <button lang="en" aria-pressed={!te} disabled={state === "loading"} onClick={() => void select("en")}>English</button>
        <button aria-pressed={te} lang="te" disabled={state === "loading"} onClick={() => void select("te")}>{teluguName}</button>
      </div>
      <button className="primary" disabled={printing || state === "loading"} lang={locale(t)} onClick={print}>
        {state === "loading" ? ui.wait : t.print}
      </button>
    </div>
    {state === "failed" && <p role="alert">{ui.languageError}</p>}
    <Handoff key={locale(t)} checks={checks} t={t} sample={sample} />
    <article className="sheet" lang={te ? "te" : "en"}>
      <FamilyPlan hasDraft={pensionRows.length>0} checks={checks} sample={sample} t={t} />
      <PensionPlan rows={pensionRows} t={t}/>
      {checks.map(check => <MemberPage key={check.number} check={check}
        sample={sample} t={t} />)}
    </article>
  </>;
}
