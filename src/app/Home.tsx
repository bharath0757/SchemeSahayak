import { ContinueVisit } from "../features/continue/ContinueVisit";
import { Passbook } from "../features/passbook/Passbook";
import { ClaimDirectory } from "../features/guides/Guide";
import type { Scheme } from "../domain/schema";
import { useState } from "react";
import { useMessages, translate } from "../i18n/language";
import { Icon } from "../shared/Icon";
import { examples, type Family } from "./catalog";

export function Home({ start, rules, schemes, checked }: { checked: boolean; schemes: Scheme[]; rules: () => void; start: (family?: Family) => void }) {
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
    {path === 1 ? <Passbook schemes={schemes} clear={() => go(0)} /> : path === 2 ? <ClaimDirectory schemes={schemes} /> : <ContinueVisit schemes={schemes} checked={checked} clear={() => go(0)} start={() => start()} />}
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
            <span>{title}{hint && <small>{hint}</small>}</span>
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
