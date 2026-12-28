import { PensionGuide } from "../features/pension/PensionGuide";
import { GuideButton } from "../features/guides/Guide";
import type { Release } from "../services/catalog";
import { locale, translate, useMessages } from "../i18n/language";
import { sourceLinks } from "../shared/sourceLinks";

export function SchemeRules({ release, downloaded, back }: {
  release: Release; downloaded: boolean; back: () => void;
}) {
  const t = useMessages();
  return <div className="rules-page">
    <button onClick={back}>{t.back}</button>
    <h1>{t.rulesTitle}</h1>
    <p>{t.rulesIntro}</p>
    <div className="rule-origin" role="status">
      <strong>{downloaded ? t.downloaded : t.bundled}</strong>
      <span>{t.catalogVersion} {release.revision}</span>
    </div>
    {release.schemes.map(scheme => <details key={scheme.id} className="panel rule-record">
      <summary>
        {scheme.names[locale(t)]}
        <small>{t.schemeVersion} {scheme.version} · {t.lastChecked} {scheme.lastChecked ?? "—"}</small>
      </summary>
      {scheme.status === "demo" && <p role="alert">{t.demo}</p>}
      {locale(t) === "te" && scheme.teluguReviewRequired && <p>{t.draft}</p>}
      <h2>{t.requirements}</h2>
      <ul>{scheme.rules.map(rule => <li key={rule.field}>
        {translate(t, rule.reason)}
        {rule.field === "age" && rule.confirmAtMax && " " + translate(t, rule.confirmAtMax)}
      </li>)}</ul>
      {!!scheme.exclusions.length && <>
        <h2>{t.exclusions}</h2>
        <ul>{scheme.exclusions.map(rule => <li key={rule.field}>{translate(t, rule.reason)}</li>)}</ul>
      </>}
      <GuideButton scheme={scheme} />
      <div className="rule-links">{sourceLinks(scheme, t).map(({ url, label }) =>
        <a key={url} href={url} target="_blank" rel="noopener noreferrer">
          {label} · {new URL(url).hostname} ↗
        </a>)}</div>
    </details>)}
    <PensionGuide />
  </div>;
}
