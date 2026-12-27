import { priorities } from "../../domain/priorities";
import type { MemberCheck } from "../../domain/family";
import type { Scheme } from "../../domain/schema";
import type { Messages } from "../../i18n/en";
import { locale, translate } from "../../i18n/language";

export function officeName(office: Scheme["office"], t: Messages) {
  return typeof office === "string" ? (office === "bank-or-post-office" ? t.bank : t.centre) : office[locale(t)];
}

export function Priorities({ checks, t }: { checks: MemberCheck[]; t: Messages }) {
  const ranked = priorities(checks);
  return <section className="priorities">
    <h2>{t.rankTitle}</h2>
    {ranked.length === 0 ? <p>{t.rankNo}</p> : <>
      <p>{t.rankWhy}</p>
      <ol>{ranked.map(({kind, item, office, applications, nearest}, i) =>
        <li key={i}>
          <strong>{kind === "visit" ? t.rankVisit : kind === "collect" ? t.rankGather : t.check}
            {" · "}{item ? translate(t, item) : officeName(office,t)}</strong>
          <p>{t.rankCount} · {applications.length}{nearest && " · "+t.rankAge+" "+nearest.limit}</p>
          <p>{applications.map(a => t.member+" "+a.member+" · "+a.scheme.names[locale(t)]).join(" / ")}</p>
        </li>)}</ol>
    </>}
  </section>;
}
