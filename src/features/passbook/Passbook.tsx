import { useState } from "react";
import { memberLimit } from "../../domain/family";
import { inspectDebit, insuranceSources, premiums, type Observation } from "../../domain/passbook";
import type { Scheme } from "../../domain/schema";
import { useMessages } from "../../i18n/language";
import { GuideButton } from "../guides/Guide";
import "./book.css";

function Facts() {
  const t = useMessages();
  return <details className="book-facts">
    <summary>{t.bookFacts}</summary>
    <p>PMJJBY · {t.guidance.lifePremium}</p><p>PMSBY · {t.guidance.accidentPremium}</p>
    <p>{t.bookHistory}</p><p>{t.bookLapse}</p><p>{t.bookWait}</p>
    {insuranceSources.map((item, i) => <div key={item.sourceUrl}>
      <a href={item.sourceUrl} target="_blank" rel="noopener noreferrer">{t.bookRefs.split("|")[i]} ↗</a>
      <div>{t.guideSince} {item.effectiveDate} · {t.lastChecked} {item.lastChecked}</div>
    </div>)}
  </details>;
}

function ClaimRoutes({ schemes }: { schemes: Scheme[] }) {
  const t = useMessages();
  return <section className="book-routes">
    <p>{t.bookClaim}</p>
    {schemes.filter(s => s.id === "pmjjby" || s.id === "pmsby").map(s =>
      <GuideButton key={s.id} scheme={s} direct />)}
  </section>;
}

function Finding({ entry, today }: { entry: Observation; today: number }) {
  const t = useMessages();
  const result = inspectDebit(entry, today);
  return <div role="status" className="finding" data-match={result.message === "bookPossible"}>
    {result.scheme && <b>{result.scheme.toUpperCase()} · </b>}{t[result.message]}
    {entry.note === "dispute" && result.message !== "bookDispute" && <p>{t.bookDispute}</p>}
  </div>;
}

const empty: Observation = { member: 1, account: 1, amount: -2, month: 0, year: 0, note: "unclear" };
const sequence = (count: number) => Array.from({length: count}, (_, i) => i + 1);

function Entry({ entry, change, today }: {
  entry: Observation; change: (e: Observation) => void; today: number;
}) {
  const t = useMessages();
  const months = t.bookMonths.split("|");
  const year = Math.floor(today / 100);
  const field = (key: "member" | "account" | "month" | "year", title: string, values: number[]) =>
    <label>{title}
      <select value={entry[key]} autoComplete="off" onChange={e => change({ ...entry, [key]: Number(e.target.value) })}>
        {values.map(v => <option key={v} value={v}>{!v ? t.unsure : key === "month" ? months[v-1] : v}</option>)}
      </select>
    </label>;
  return <>
    <div className="book-fields">{field("member", t.member, sequence(memberLimit))}
      {field("account", t.bookAccount, [1,2])}</div>
    <fieldset className="debit-options"><legend>{t.debit}</legend>
      {[...premiums.map(p => p.amount), -1, 0].map(amount =>
        <button key={amount} aria-pressed={entry.amount === amount}
          onClick={() => change({ ...entry, amount, ...(amount === 0 ? {month:0,year:0,note:"unclear" as const} : {}) })}>
          {amount > 0 ? "₹" + amount : amount ? t.bookOther : t.bookMissing}
        </button>)}
    </fieldset>
    {entry.amount !== 0 && <>
      <div className="book-fields">{field("month", t.bookDate, [0,...sequence(12)])}
        {field("year", t.bookYear, [0,...sequence(year - 2014).map(i => year + 1 - i)])}</div>
      <label>{t.bookNote}
        <select autoComplete="off" value={entry.note} onChange={e => {
          const note = e.target.value;
          if (note === "label" || note === "unclear" || note === "other" || note === "dispute")
            change({ ...entry, note });
        }}>
          <option value="unclear">{t.unsure}</option><option value="label">{t.bookLabel}</option>
          <option value="other">{t.bookDifferent}</option><option value="dispute">{t.bookConsent}</option>
        </select>
      </label>
    </>}
    {entry.amount !== -2 && <Finding entry={entry} today={today} />}
  </>;
}

function Example({ today }: { today: number }) {
  const t = useMessages();
  const [row, setRow] = useState(1);
  return <section id="sample-book" tabIndex={-1} className="example-book">
    <span className="example-tag">{t.example}</span>
    <h2>{t.member} 1 · {t.account}</h2>
    <p>{t.selectDebit}</p>
    <div className="ledger">
      <div><b>{t.dateLabel}</b><b>{t.debit}</b></div>
      {t.months.split("|").map((month, i) =>
        <button key={month} aria-pressed={i === row} onClick={() => setRow(i)}>
          <span>{month}</span><b>₹{[100,20,50][i]}</b>
        </button>)}
    </div>
    <Finding entry={{...empty, year:2026, month:5+row, amount:[100,20,50][row]!}} today={today} />
  </section>;
}

export function Passbook({ schemes, clear }: { schemes: Scheme[]; clear: () => void }) {
  const t = useMessages();
  const [rows, setRows] = useState([empty]);
  const [card, setCard] = useState(false);
  const now = new Date();
  const today = now.getFullYear()*100 + now.getMonth()+1;
  const complete = rows.every(r => r.amount !== -2);
  function toggle() {
    setCard(!card);
    document.querySelector("main")?.focus();
    window.scrollTo(0,0);
  }
  return <div className="book">
    <span className="example-tag">{t.guideDraft}</span>
    {card && <h2>{t.bookCard}</h2>}
    <ClaimRoutes schemes={schemes} />
    <p className="caution">{t.bookCaution} {t.guideWarn}</p>
    {!card && <>
      <button className="text-link" onClick={() => {
        const sample = document.getElementById("sample-book");
        sample?.focus();
        sample?.scrollIntoView();
      }}>{t.bookSample}</button>
      <h2>{t.bookStart}</h2>
    </>}
    {rows.map((r,i) => <section className="entry" key={i}>
      {card ? <>
        <h3>{t.member} {r.member} · {t.bookAccount} {r.account}</h3>
        <p>{r.amount > 0 ? "₹"+r.amount : r.amount === 0 ? t.bookMissing : t.bookOther}
          {r.amount !== 0 && <> · {t.bookMonths.split("|")[r.month-1] ?? t.unsure} / {r.year || t.unsure}
          {" · "}{({ unclear:t.unsure, other:t.bookDifferent, dispute:t.bookConsent, label:t.bookLabel })[r.note]}</>}</p>
        <Finding entry={r} today={today} />
      </> : <>
        <div className="line"><h3>{t.bookEntry} {i+1}</h3>
          {rows.length > 1 && <button onClick={() => setRows(rows.filter((_,n) => n!==i))}>{t.remove}</button>}
        </div>
        <Entry entry={r} today={today} change={next => setRows(rows.map((old,n) => n===i ? next : old))} />
      </>}
    </section>)}
    {card ? <>
      <p>{t.bookAsk}</p>
      <h3>PMJJBY</h3><p>{t.guidance.lifeRoute} {t.guidance.deathTime}</p>
      <h3>PMSBY</h3><p>{t.guidance.accidentRoute} {t.guidance.accidentTime}</p>
      <p>{t.bookPrivate}</p>
      <div className="actions"><button onClick={toggle}>{t.bookEdit}</button>
        <button className="primary" onClick={() => window.print()}>{t.print}</button></div>
    </> : <div className="actions">
      <button disabled={!complete} onClick={() => setRows([...rows, {...empty, member:rows.at(-1)!.member}])}>{t.bookAdd}</button>
      <button className="primary" disabled={!complete} onClick={toggle}>{t.bookCard}</button>
    </div>}
    <Facts />
    <button className="text-link" onClick={clear}>{t.next}</button>
    {!card && <Example today={today} />}
  </div>;
}
