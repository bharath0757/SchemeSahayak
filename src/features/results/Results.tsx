import { GuideButton, hasCurrentGuide } from "../guides/Guide";
import { Icon } from "../../shared/Icon";
import { sourceLinks } from "../../shared/sourceLinks";
import { useMessages, locale, decision, translate } from "../../i18n/language";
import { AgeNotice } from "../../shared/AgeNotice";
import type { evaluate } from "../../domain/evaluate";
import type { Scheme } from "../../domain/schema";
import { Choices } from "../../shared/Choices";

type Result = ReturnType<typeof evaluate>[number];
type Update = (id: Scheme["documents"][number]["id"], value: boolean | null) => void;
const order = ["Likely eligible", "Need more information", "Not eligible"];

function Mark({ index }: { index: number }) {
  return <Icon name={index === 0 ? "check" : index === 1 ? "warn" : "fail"} />;
}

export function Counts({ results, live = true }: { results: Result[]; live?: boolean }) {
  const t = useMessages();
  return <div className="counts" role={live ? "status" : undefined} aria-atomic={live || undefined}>
    {order.map((status, i) => <div key={status} className={"tone" + i}>
      <Mark index={i} /><strong key={results.filter(r => r.status === status).length}>{results.filter(r => r.status === status).length}</strong> {decision(t, status)}
    </div>)}
  </div>;
}

function Checklist({ result, update }: { result: Result; update: Update }) {
  const t = useMessages();
  return <>
    <h3>{t.docs}</h3>
    <p>{t.docsHint}</p>
    {result.checklist.map(({ item, state }) => <fieldset key={item.id}>
      <legend>{translate(t, item.label)}</legend>
      {state === "conditional" ? <p>{t.turnover}</p> :
        <Choices documents value={state === "ready" ? true : state === "missing" ? false : null}
          change={v => update(item.id, v)} />}
    </fieldset>)}
  </>;
}

function Card({ result, update }: { result: Result; update: Update }) {
  const t = useMessages();
  const { scheme, status, reasons, missing, warning } = result;
  // The cutoff wording is already shown in the entry-age notice.
  const otherReasons = reasons.filter(reason => reason.outcome !== "confirm");
  const failed = status === "Not eligible";
  const unknown = result.checklist.some(c => c.state === "unknown" || c.state === "conditional");
  const incomplete = result.checks.some(c => c.outcome === "unknown" || c.outcome === "confirm");
  const insurance = scheme.id === "pmjjby" || scheme.id === "pmsby";
  const sources = sourceLinks(scheme, t);
  return <article className="panel result">
    <span className={"badge tone" + order.indexOf(status)}><Mark index={order.indexOf(status)} />{decision(t, status)}</span>
    <h2>{scheme.names[locale(t)]}</h2>
    {locale(t) === "te" && scheme.teluguReviewRequired && <p>{t.draft}</p>}
    {warning && <p role="alert">{t.demo}</p>}
    <AgeNotice notice={result.ageWindow} />
    {!failed && result.checklist.length > 0 && <p className="readiness" role="status">{missing.length
      ? t.missing + " — " + missing.map(d => translate(t, d.label)).join(", ")
      : unknown ? t.unconfirmed : t.allReady}</p>}
    <details>
      <summary>{failed ? t.decisionSources : t.nextSteps}</summary>
      {otherReasons.length > 0 && <>
        <h3>{status === "Need more information" ? t.guideUnknown : t.why}</h3>
        <ul>{otherReasons.map(r => <li key={r.field}>
          {r.outcome === "unknown" ? t.checkAnswer + " — " + t.questions[r.field] : translate(t, r.reason!)}
        </li>)}</ul>
      </>}
      {!incomplete && <p>{t.guideNoUnknown}</p>}
      {failed && incomplete && <p>{t.guideFailedUnknown}</p>}
      {!failed && result.checklist.length > 0 && <Checklist result={result} update={update} />}
      <h3>{t.step}</h3>
      {failed ? <p>{t.review}</p>
        : <>
            {status === "Need more information" && <p>{t.clarify}</p>}
            <ol>{scheme.steps.map(step => <li key={step}>{translate(t, step)}</li>)}</ol>
          </>}
      {insurance && <p>{t.guideExisting}</p>}
      {scheme.id === "traders-pension" && !failed && hasCurrentGuide(scheme) && <p className="caution">{t.guideReview}</p>}
      <GuideButton scheme={scheme} preferBenefit={insurance && failed} />
      <div className="sources">
        {sources.map(({ url, label }) => <a key={url} href={url} target="_blank" rel="noopener noreferrer">
          {label} ↗
        </a>)}
        <span>{t.lastChecked} {scheme.lastChecked ?? "—"}</span>
      </div>
    </details>
  </article>;
}

export function Results({ results, update }: { results: Result[]; update: Update }) {
  const t = useMessages();
  return <section aria-label={t.decisions}>
    {order.flatMap(status => results.filter(r => r.status === status)
      .map(result => <Card key={result.scheme.id} result={result} update={update} />))}
  </section>;
}
