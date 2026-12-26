import { AgeNotice } from "../../shared/AgeNotice";
import type { evaluate } from "../../domain/evaluate";
import type { Scheme } from "../../domain/schema";
import { Choices } from "../../shared/Choices";
import { labels } from "../questionnaire/questions";

type Result = ReturnType<typeof evaluate>[number];
type Update = (id: Scheme["documents"][number]["id"], value: boolean | null) => void;
const order = ["Likely eligible", "Need more information", "Not eligible"];

export function Counts({ results, live = true }: { results: Result[]; live?: boolean }) {
  return <div className="counts" role={live ? "status" : undefined} aria-atomic={live || undefined}>
    {order.map((status, i) => <div key={status} className={"tone" + i}>
      <strong>{results.filter(r => r.status === status).length}</strong> {status}
    </div>)}
  </div>;
}

function Checklist({ result, update }: { result: Result; update: Update }) {
  return <>
    <h3>Documents &amp; items</h3>
    <p>Mark what’s ready. This won’t change eligibility.</p>
    {result.checklist.map(({ item, state }) => <fieldset key={item.id}>
      <legend>{item.label}</legend>
      {state === "conditional" ? <p>Check turnover first. Needed above ₹40 lakh.</p> :
        <Choices documents value={state === "ready" ? true : state === "missing" ? false : null}
          change={v => update(item.id, v)} />}
    </fieldset>)}
  </>;
}

function Card({ result, update }: { result: Result; update: Update }) {
  const { scheme, status, reasons, missing, warning } = result;
  // The cutoff wording is already shown in the entry-age notice.
  const otherReasons = reasons.filter(reason => reason.outcome !== "confirm");
  const failed = status === "Not eligible";
  const unknown = result.checklist.some(c => c.state === "unknown" || c.state === "conditional");
  const sources = [...(scheme.sourceUrl ? [scheme.sourceUrl] : []), ...(scheme.additionalSources ?? [])];
  return <article className="panel result">
    <span className={"badge tone" + order.indexOf(status)}>{status}</span>
    <h2>{scheme.names.en}</h2>
    {warning && <p role="alert">{warning}</p>}
    <AgeNotice notice={result.ageWindow} />
    {otherReasons.length > 0 && <ul>{otherReasons.map(r => <li key={r.field}>
      {r.outcome === "unknown" ? "Check this answer — " + labels[r.field] : r.reason}
    </li>)}</ul>}
    {!failed && <p className="readiness" role="status">{missing.length
      ? "Missing — " + missing.map(d => d.label).join(", ")
      : unknown ? "Document readiness unconfirmed" : "All listed items ready"}</p>}
    <details>
      <summary>{failed ? "Review decision & sources" : "Documents & next steps"}</summary>
      {!failed && <Checklist result={result} update={update} />}
      <h3>Next step</h3>
      {failed ? <p>Review the answers above before considering a new enrolment.</p>
        : <>
            {status === "Need more information" && <p>Confirm the unresolved criteria above before applying.</p>}
            <ol>{scheme.steps.map(step => <li key={step}>{step}</li>)}</ol>
          </>}
      <div className="sources">
        {sources.map((url, i) => <a key={url} href={url} target="_blank" rel="noopener noreferrer">
          {i ? "Additional guidance " + i : "Official source"} ↗
        </a>)}
        <span>Last checked {scheme.lastChecked ?? "—"}</span>
      </div>
    </details>
  </article>;
}

export function Results({ results, update }: { results: Result[]; update: Update }) {
  return <section aria-label="Scheme decisions">
    {order.flatMap(status => results.filter(r => r.status === status)
      .map(result => <Card key={result.scheme.id} result={result} update={update} />))}
  </section>;
}
