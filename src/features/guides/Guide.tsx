import { PensionGuide } from "../pension/PensionGuide";
import { useEffect, useId, useRef, useState } from "react";
import { createPortal } from "react-dom";
import raw from "../../../data/guides.json";
import { guideBook, matchesGuide, type GuideStep } from "../../domain/guides";
import type { Scheme } from "../../domain/schema";
import { locale, translate, useMessages } from "../../i18n/language";
import { Icon } from "../../shared/Icon";
import "./guide.css";

// One bundled book for all eight schemes. No network lookup can reveal the selected guide.
const parsed = guideBook.safeParse(raw);
const book = parsed.success ? parsed.data : undefined;
const insurance = (id: string) => id === "pmjjby" || id === "pmsby";

function Sources({ ids }: { ids: string[] }) {
  const t = useMessages();
  return <details className="guide-sources">
    <summary>{t.guideSources}</summary>
    {ids.map(id => {
      const item = book!.sources[id]!;
      return <div key={id}>
        <a href={item.sourceUrl} target="_blank" rel="noopener noreferrer">
          {t.guideOpenSource} · {new URL(item.sourceUrl).hostname} ↗
        </a>
        <span>{t.lastChecked} {item.lastChecked}</span>
        <span>{item.effectiveDate ? t.guideSince + " " + item.effectiveDate : t.guideNoDate}</span>
      </div>;
    })}
  </details>;
}

export function hasCurrentGuide(scheme: Scheme) {
  return matchesGuide(scheme, book?.records[scheme.id]);
}

function GuideContent({ scheme, receive }: { scheme: Scheme; receive: boolean }) {
  const t = useMessages();
  const g = book?.records[scheme.id];
  if (!matchesGuide(scheme, g)) return <div role="alert">
    <p>{t.guideStale}</p>
    {scheme.sourceUrl && <a href={scheme.sourceUrl} target="_blank" rel="noopener noreferrer">{t.official} ↗</a>}
  </div>;

  const section = receive ? g.receive : g.apply;
  const rows: [string, GuideStep | null][] = [];
  if (receive) rows.push([t.guideRoute, g.receive.route]);
  else rows.push([t.guideOnline, g.apply.online], [t.guideOffline, g.apply.offline]);
  rows.push(
    [t.guideTiming, section.timing],
    [t.guideDocs, section.documents],
    [receive ? t.guideFees : insurance(scheme.id) ? t.guidePremium : t.guideCost, section.cost],
    [t.guideTrack, section.status],
    [t.guideHelp, g.help],
  );
  const form = receive && g.receive.route.sources.find(id => id === "lifeClaim" || id === "accidentClaim");
  const absent = rows.filter(([, step]) => !step);
  return <>
    <dl className="guide-list">
      {rows.map(([label, step]) => step && <div key={label}>
        <dt>{label}</dt>
        <dd>
          {t.guidance[step.text]}
          {form && step === g.receive.route && <a className="claim-form"
            href={book!.sources[form]!.sourceUrl} target="_blank" rel="noopener noreferrer">
            {t.guideForm} ↗
          </a>}
          <Sources ids={step.sources} />
        </dd>
      </div>)}
    </dl>
    {absent.length > 0 && <div className="guide-unavailable">
      <strong>{t.guideMissing}</strong>
      {absent.map(([label]) => label).join(" · ")}
    </div>}
    {!receive && <details className="guide-rules">
      <summary>{t.guideRules}</summary>
      {[...scheme.rules, ...scheme.exclusions].map(rule => <div key={rule.field}>
        <p>{translate(t, rule.reason)}
          {rule.field === "age" && rule.confirmAtMax && " " + translate(t, rule.confirmAtMax)}</p>
        <Sources ids={g.rules[rule.field]!} />
      </div>)}
      {scheme.steps.map((step, i) => <div key={i}>
        <p>{translate(t, step)}</p>
        <Sources ids={g.steps[i]!} />
      </div>)}
    </details>}
    <p className="guide-note">{t.guideOfflineNote}</p>
  </>;
}

function GuideDialog({ scheme, initial, dismiss }: {
  scheme: Scheme; initial: boolean; dismiss: () => void;
}) {
  const t = useMessages();
  const title = useId();
  const [receive, setReceive] = useState(initial);
  const dialog = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const el = dialog.current!;
    el.showModal();
    return () => el.close();
  }, []);
  const insured = insurance(scheme.id);
  return createPortal(<dialog className="guide-dialog" aria-labelledby={title} ref={dialog}
    onClose={dismiss}>
    <div className="guide-bar">
      <span>{t.guideDraft}</span>
      <button type="button" onClick={() => dialog.current?.close()}>{t.close}</button>
    </div>
    <div className="guide-body">
      <h2 id={title}>{scheme.names[locale(t)]}</h2>
      <div className="guide-modes">
        <button aria-pressed={!receive} onClick={() => setReceive(false)}>{t.guideApply}</button>
        <button aria-pressed={receive} onClick={() => setReceive(true)}>
          {insured ? t.guideClaim : t.guideReceive}
        </button>
      </div>
      <p className="caution"><strong>{t.guideWarn}</strong>{insured && t.guideSafety}</p>
      <GuideContent key={String(receive)} scheme={scheme} receive={receive} />
    </div>
  </dialog>, document.body);
}

export function GuideButton({ scheme, direct = false, preferBenefit = false }: {
  scheme: Scheme; direct?: boolean; preferBenefit?: boolean;
}) {
  const [open, setOpen] = useState(false);
  const t = useMessages();
  const name = scheme.names[locale(t)];
  const label = scheme.id === "pmjjby" ? t.guideLife : scheme.id === "pmsby" ? t.guideAccident : name;
  return <>
    <button className="guide-button" aria-haspopup="dialog" onClick={() => setOpen(true)}>
      <span>{direct ? label : t.guideOpen}</span><Icon name="right" />
    </button>
    {open && <GuideDialog initial={direct || preferBenefit} scheme={scheme} dismiss={() => setOpen(false)} />}
  </>;
}

export function ClaimDirectory({ schemes }: { schemes: Scheme[] }) {
  const t = useMessages();
  return <div className="guide-directory">
    <p>{t.guideChoose}</p>
    <h2>{t.guideClaims}</h2>
    {schemes.filter(s => insurance(s.id)).map(s => <GuideButton key={s.id} scheme={s} direct />)}
    <h2>{t.guideOther}</h2>
    {schemes.filter(s => !insurance(s.id)).map(s => <GuideButton key={s.id} scheme={s} direct />)}
    <PensionGuide />
    <p className="caution">{t.guideWarn}</p>
    <p>{t.independent}</p>
  </div>;
}
