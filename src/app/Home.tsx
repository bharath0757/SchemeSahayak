import { ClaimDirectory } from "../features/guides/Guide";
import type { Scheme } from "../domain/schema";
import { useState } from "react";
import { useMessages, translate } from "../i18n/language";
import { Icon } from "../shared/Icon";
import { examples, type Family } from "./catalog";

// A visual example only. No subscriber data or premium lookup in this phase.
function ExampleBook() {
  const t = useMessages();
  const [row, setRow] = useState(1);
  return <>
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
    <p className="caution">{t.demoDebit}</p>
  </>;
}

export function Home({ start, rules, schemes }: { schemes: Scheme[]; rules: () => void; start: (family?: Family) => void }) {
  const t = useMessages();
  const [path, setPath] = useState(0);
  const choices = [
    [t.start, "check", ""],
    [t.insurance, "book", t.detective],
    [t.claim, "claim", t.guideClaims],
    [t.resume, "scan", t.scan],
  ] as const;
  function go(value: number) {
    setPath(value);
    window.scrollTo(0, 0);
    requestAnimationFrame(() => (value ? document.querySelector("main") : document.querySelectorAll<HTMLButtonElement>(".paths button")[path])?.focus({ preventScroll: true }));
  }
  if (path) return <div className="future">
    <button className="text-link" onClick={() => go(0)}>{t.back}</button>
    <h1>{path === 1 ? t.detective : choices[path]![0]}</h1>
    {path === 1 ? <ExampleBook /> : path === 2 ? <ClaimDirectory schemes={schemes} /> : <>
      <p>{t.scanLater}</p>
      <button className="primary" onClick={() => go(0)}>
        {t.goHome}
      </button>
    </>}
  </div>;

  return <>
    <section className="welcome">
      <h1>{t.hero1} <br />{t.hero2}</h1>
      <p>{t.intro}</p>
      <div className="paths">
        {choices.map(([title, icon, hint], i) =>
          <button key={icon} className={i === 0 ? "primary" : ""} onClick={() => {
            if (!i) return start();
            go(i);
          }}>
            <Icon name={icon} />
            <span>{title}{hint && <small>{hint}{i === 3 && " · " + t.soon}</small>}</span>
            <Icon name="right" />
          </button>)}
      </div>
      <div className="home-links">
        <a href="#examples" onClick={event => {
          event.preventDefault();
          const target = document.getElementById("examples");
          target?.focus();
          target?.scrollIntoView();
        }}>{t.trySample}</a>
        <button className="text-link" onClick={rules}>{t.rulesTitle}</button>
      </div>
      <p className="independent">{t.independent}</p>
    </section>
    <section className="samples" id="examples" tabIndex={-1}>
      <h2>{t.trySample}</h2>
      <p>{t.sampleHint}</p>
      <div className="examples">
        {examples.success ? examples.data.map(sample =>
          <button key={sample.name} onClick={() => start(sample)}>
            <span><strong>{translate(t, sample.name)}</strong><small>{translate(t, sample.hint)}</small></span>
            <Icon name="right" />
          </button>
        ) : <p role="alert">{t.noSamples}</p>}
      </div>
    </section>
  </>;
}
