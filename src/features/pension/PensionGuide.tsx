import { useState } from "react";
import raw from "../../../data/drafts/ntr-bharosa-oap.json";
import { applicantFields, draftSchema, householdFields, type PensionDraft } from "../../domain/pension";
import { locale, useMessages } from "../../i18n/language";
import "./pension.css";

// Keep the draft outside the published catalog and the reports allowlist.
export const pension = draftSchema.parse(raw);
type Source = keyof PensionDraft["sources"];

export function PensionSources({ ids }: { ids: Source[] }) {
  const t = useMessages();
  const labels = t.pension.sourceNames.split("|");
  return <details className="pension-sources">
    <summary>{t.guideSources}</summary>
    {ids.map(id => {
      const item = pension.sources[id];
      return <div key={id}>
        <a href={item.sourceUrl} target="_blank" rel="noopener noreferrer">
          {labels[Object.keys(pension.sources).indexOf(id)]} ↗
        </a>
        <p>{t.lastChecked} {item.lastChecked} · {item.effectiveDate
          ? t.guideSince+" "+item.effectiveDate : t.guideNoDate}</p>
      </div>;
    })}
  </details>;
}

export function PensionGuide() {
  const t = useMessages();
  const d = t.pension;
  const [open,setOpen] = useState(false);
  const step = (id: keyof PensionDraft["steps"], title: string) =>
    <div><dt>{title}</dt><dd>{d[id]}<PensionSources ids={pension.steps[id]} /></dd></div>;
  return <details className="pension-guide" onToggle={event => setOpen(event.currentTarget.open)}>
    <summary>{pension.names[locale(t)]} · {d.draftGuide}</summary>
    {open && <>
      <p className="caution">{t.demo} {t.guideWarn}</p>
      {locale(t) === "te" && pension.teluguReviewRequired && <p>{t.draft}</p>}
      <p>{t.bundled} · {t.schemeVersion} {pension.version} · {t.lastChecked} {pension.lastChecked}</p>
      <h3>{t.guideApply}</h3>
      <dl className="guide-list">
        {step("office",t.guideOffline)}
        {step("online",t.guideOnline)}
        {step("documents",t.guideDocs)}
        {step("timing",t.guideTiming)}
        {step("track",t.guideTrack)}
        <div><dt>{t.guideFees}</dt><dd>{t.guideMissing}</dd></div>
      </dl>
      <h3>{t.guideReceive}</h3>
      <dl className="guide-list">
        {step("receive",t.guideRoute)}
        {step("amount",d.rate)}
        {step("help",t.guideHelp)}
      </dl>
      <details className="pension-rules">
        <summary>{t.guideRules}</summary>
        <p>{d.exception} {d.disputed}</p>
        <PensionSources ids={pension.age.sources} />
        <p>{d.landNote} {d.ruleNote}</p>
        {[...householdFields,...applicantFields].map(field => {
          const rule = pension.rules[field];
          return <div key={field}><p>{d[field]} <b>{rule.expected ? t.yes : t.no}</b></p>
            <PensionSources ids={rule.sources} /></div>;
        })}
      </details>
      <p>{t.guideOfflineNote}</p>
    </>}
  </details>;
}
