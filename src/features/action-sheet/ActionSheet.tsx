import { entryMessage } from "../../i18n/age";
import type { MemberCheck } from "../../domain/family";
import { useEffect, useRef, useState } from "react";
import type { evaluate } from "../../domain/evaluate";
import { criteria, decisions, items, officeDirections, relationTe, entryMessageTe } from "../../i18n/sheet";
import "@fontsource/noto-sans-telugu/telugu-400.css";
import "./sheet.css";

type Entry = ReturnType<typeof evaluate>[number];

function Row({ row, te }: { row: Entry; te: boolean }) {
  const { status, scheme, checklist, ageWindow } = row;
  const reasons = row.reasons.filter(r => r.outcome !== "confirm");
  const translated = te && ageWindow ? entryMessageTe(ageWindow) : undefined;
  const lang = te ? 1 : 0;
  const failed = status === "Not eligible";
  const unsure = status === "Need more information";
  const list = (state: string) => checklist.filter(c => c.state === state)
    .map(c => items[c.item.id][lang]).join(", ");
  return <section className="sheet-row">
    <div>
      <h2>{te ? scheme.names.te : scheme.names.en}</h2>
      <strong>{decisions[status]?.[lang]}</strong>
      {scheme.sourceUrl && <a href={scheme.sourceUrl} target="_blank" rel="noreferrer">
        {new URL(scheme.sourceUrl).hostname} · {scheme.lastChecked}
      </a>}
    </div>
    <div>
      {row.warning && <p>{row.warning}</p>}
      {ageWindow && <p className="sheet-age" lang={translated ? "te" : "en"}>
        {translated ?? entryMessage(ageWindow)}
      </p>}
      {(failed || unsure) && reasons.length > 0 && <p>
        <b>{failed ? (te ? "అర్హతకు అడ్డంకి" : "Not met") : (te ? "నిర్ధారించండి" : "Confirm")}</b>
        {" — "}{reasons.map(r => criteria[r.field][lang]).join(", ")}
      </p>}
      {failed ? <p>{te ? "సమాధానాలను మళ్లీ తనిఖీ చేయండి." : "Review the answers before applying."}</p>
        : <>
          {list("missing") && <p><b>{te ? "సేకరించండి" : "Missing"}</b> — {list("missing")}</p>}
          {list("unknown") && <p><b>{te ? "తనిఖీ చేయండి" : "Check"}</b> — {list("unknown")}</p>}
          {list("conditional") && <p>{te ? "వార్షిక టర్నోవర్ ₹40 లక్షలకు మించితే జీఎస్‌టీఐఎన్ తీసుకెళ్లండి." :
            "Bring GSTIN if annual turnover exceeds ₹40 lakh."}</p>}
          {list("ready") && <p><b>{te ? "తీసుకెళ్లండి" : "Bring"}</b> — {list("ready")}</p>}
          <p>{typeof scheme.office === "string" ? officeDirections[scheme.office][lang] :
            te ? "కార్యాలయం — " + scheme.office.te : "Visit " + scheme.office.en + "."}</p>
        </>}
    </div>
  </section>;
}

function MemberPage({ check, sample, te, first }: {
  check: MemberCheck; sample: boolean; te: boolean; first: boolean;
}) {
  const { number, relation, results } = check;
  const Title = first ? "h1" : "h2";
  return <div className="member-page">
    <div className="sheet-title">
      <strong>SchemeSahayak · {te ? "పథకాల కోసం తదుపరి చర్యలు" : "Family action sheet"}</strong>
      {sample && <b>{te ? "నమూనా కుటుంబం" : "Sample family"}</b>}
    </div>
    <Title>{te ? "సభ్యుడు" : "Member"} {number}
      {relation && " · " + (te ? relationTe[relation] : relation)}</Title>
    {te && <p>తెలుగు అనువాదం సమీక్షలో ఉంది. <span lang="en">Telugu draft for review.</span></p>}
    <p>{te ? "ఇది అధికారిక ప్రభుత్వ సేవ కాదు. దరఖాస్తు చేసే ముందు అర్హతను నిర్ధారించుకోండి." :
      "This is not an official government service. Confirm eligibility before applying."}</p>
    {results.map(row => <Row key={row.scheme.id} row={row} te={te} />)}
    <p>{te ? "తేదీలు అధికారిక సమాచారాన్ని చివరిసారి తనిఖీ చేసిన రోజును సూచిస్తాయి." :
      "Dates show when official sources were last checked. Document readiness does not determine eligibility."}</p>
  </div>;
}

export function ActionSheet({ checks, sample, returnTo, back }: {
  checks: MemberCheck[]; sample: boolean; returnTo: "visit planner" | "family summary" | "results"; back: () => void;
}) {
  const [te, setTe] = useState(false);
  const [printing, setPrinting] = useState(false);
  const paper = useRef<HTMLElement>(null);
  useEffect(() => { paper.current?.focus(); }, []);
  async function print() {
    setPrinting(true);
    try {
      await document.fonts.ready;
      if (paper.current) window.print();
    } finally {
      setPrinting(false);
    }
  }
  return <>
    <div className="tools">
      <button onClick={back}>← Back to {returnTo}</button>
      <div className="choices" role="group" aria-label="Sheet language">
        <button aria-pressed={!te} onClick={() => setTe(false)}>English</button>
        <button aria-pressed={te} lang="te" onClick={() => setTe(true)}>తెలుగు</button>
      </div>
      <button className="primary" disabled={printing} onClick={print}>
        {te ? "ముద్రించండి / PDF" : "Print / Save PDF"}
      </button>
    </div>
    <article ref={paper} className="sheet" tabIndex={-1} lang={te ? "te" : "en"}>
      {checks.map((check, i) => <MemberPage key={check.number} check={check}
        sample={sample} te={te} first={i === 0} />)}
    </article>
  </>;
}
