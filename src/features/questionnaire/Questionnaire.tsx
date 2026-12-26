import { useState } from "react";
import { Choices } from "../../shared/Choices";
import { labels, type Field } from "./questions";
import type { Answers } from "../../domain/schema";

type Change = (key: Field, value: Answers[Field]) => void;

function Amount({ field, value, change }: {
  field: "age" | "monthlyIncome" | "annualTurnover";
  value: number | null | undefined;
  change: Change;
}) {
  const [raw, setRaw] = useState(value?.toString() ?? "");
  const isAge = field === "age";
  const validate = (raw: string) => isAge ? /^\d{1,3}$/.test(raw) && Number(raw) <= 130
    : /^\d{1,13}(\.\d{1,2})?$/.test(raw);
  const invalid = !!raw && !validate(raw);
  return <fieldset>
    <legend>{labels[field]}</legend>
    <div className="amount">
      <input aria-label={labels[field]} inputMode={isAge ? "numeric" : "decimal"}
        autoComplete="off" value={raw} placeholder={isAge ? "Years" : "₹ Amount"}
        aria-invalid={invalid} aria-describedby={invalid ? field : undefined}
        onChange={e => {
          const text = e.target.value;
          setRaw(text);
          change(field, validate(text) ? Number(text) : undefined);
        }} />
      <button aria-pressed={value === null} onClick={() => { setRaw(""); change(field, null); }}>Not sure</button>
    </div>
    {invalid && <p role="alert" id={field}>{isAge ? "Enter whole years from 0 to 130." :
      "Use digits and up to two decimal places."} Treated as unknown.</p>}
  </fieldset>;
}

export function Questionnaire({ visible, answers, change }: {
  visible: Field[]; answers: Answers; change: Change;
}) {
  return <section className="panel" aria-label="Applicant questions">
    {visible.map(field => field === "age" || field === "monthlyIncome" || field === "annualTurnover"
      ? <Amount key={field} field={field} value={answers[field]} change={change} />
      : <fieldset key={field}>
          <legend>{labels[field]}</legend>
          <Choices value={answers[field]} change={v => change(field, v)} />
        </fieldset>)}
  </section>;
}
