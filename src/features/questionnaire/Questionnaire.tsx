import { Icon } from "../../shared/Icon";
import { useLayoutEffect, useRef, type ReactNode } from "react";
import { useMessages } from "../../i18n/language";
import { useState } from "react";
import { Choices } from "../../shared/Choices";
import type { Field } from "./questions";
import type { Answers } from "../../domain/schema";

type Change = (key: Field, value: Answers[Field]) => void;

function Amount({ field, value, change }: {
  field: "age" | "monthlyIncome" | "annualTurnover";
  value: number | null | undefined;
  change: Change;
}) {
  const t = useMessages();
  const [raw, setRaw] = useState(value?.toString() ?? "");
  const isAge = field === "age";
  const validate = (raw: string) => isAge ? /^\d{1,3}$/.test(raw) && Number(raw) <= 130
    : /^\d{1,13}(\.\d{1,2})?$/.test(raw);
  const invalid = !!raw && !validate(raw);
  return <fieldset>
    <legend>{t.questions[field]}</legend>
    <div className="amount">
      <input aria-label={t.questions[field]} inputMode={isAge ? "numeric" : "decimal"}
        autoComplete="off" value={raw} placeholder={isAge ? t.years : t.amount}
        aria-invalid={invalid} aria-describedby={invalid ? field : undefined}
        onChange={e => {
          const text = e.target.value;
          setRaw(text);
          change(field, validate(text) ? Number(text) : undefined);
        }} />
      <button aria-pressed={value === null} onClick={() => { setRaw(""); change(field, null); }}>{t.unsure}</button>
    </div>
    {invalid && <p role="alert" id={field}>{isAge ? t.ageError :
      t.numberError} {t.unknown}</p>}
  </fieldset>;
}

export function Questionnaire({ visible, answers, change, relation, back, finish }: {
  visible: Field[]; answers: Answers; change: Change; relation: ReactNode;
  back: () => void; finish: () => void;
}) {
  const t = useMessages();
  const [position, setPosition] = useState(0);
  const [reverse, setReverse] = useState(false);
  const heading = useRef<HTMLDivElement>(null);
  const field = visible[position]!;
  const last = position === visible.length - 1;
  const progress = t.questionStep.replace("{step}", String(position + 1)).replace("{total}", String(visible.length));

  useLayoutEffect(() => {
    heading.current?.focus({ preventScroll: true });
    window.scrollTo(0, 0);
  }, [position]);

  function move(offset: number) {
    if (offset < 0 && !position) return back();
    if (offset > 0 && last) return finish();
    setReverse(offset < 0);
    setPosition(position + offset);
  }

  return <section className="question" aria-label={t.applicant}>
    <div className="line">
      <button className="text-link" onClick={() => move(-1)}>{t.back}</button>
      <span>{progress}</span>
    </div>
    <div className="track" aria-hidden="true">
      <svg width="100%" height="6" preserveAspectRatio="none" viewBox="0 0 100 6">
        <rect width="100" height="6" transform={"scale(" + ((position + 1) / visible.length) + " 1)"} />
      </svg>
    </div>
    <div ref={heading} tabIndex={-1} className="prompt" aria-label={progress + ". " + t.questions[field]} role="region">
      {position === 0 && relation}
      <div key={field} className={reverse ? "step reverse" : "step"}>
        {field === "age" || field === "monthlyIncome" || field === "annualTurnover"
          ? <Amount field={field} value={answers[field]} change={change} />
          : <fieldset>
              <legend>{t.questions[field]}</legend>
              <Choices value={answers[field]} change={v => change(field, v)} />
            </fieldset>}
      </div>
    </div>
    <p className="privacy"><Icon name="lock" />{t.answersPrivate}</p>
    <p className="hint">{t.progressHint}</p>
    <div className="step-controls">
      <button className="primary" onClick={() => move(1)}>
        {last ? t.results : t.advance} <Icon name="right" />
      </button>
      {!last && <button className="text-link" onClick={finish}>{t.results}</button>}
    </div>
  </section>;
}
