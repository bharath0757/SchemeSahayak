import { useMessages, translate, locale } from "../../i18n/language";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { configured } from "../../services/client";
import { authenticate, issues, sameReport, type Report, type Session } from "../../services/reports";
import type { Scheme } from "../../domain/schema";
import type { Field } from "../questionnaire/questions";
import "./reports.css";

type Props = { schemes: Scheme[]; offline: boolean };

function ReportForm({ session, schemes, offline }: Props & { session: Session }) {
  const t = useMessages();
  const [id, setId] = useState("");
  const [rule, setRule] = useState("");
  const [mine, setMine] = useState<Report[]>([]);
  const [busy, setBusy] = useState(true);
  const [notice, setNotice] = useState(t.loadingReports);
  const scheme = schemes.find(s => s.id === id);
  const rules = scheme ? [...scheme.rules, ...scheme.exclusions] : [];
  useEffect(() => {
    let active = true;
    void session.list().then(rows => {
      if (active) { setMine(rows); setNotice(""); }
    }).catch(() => {
      if (active) setNotice(t.loadError);
    }).finally(() => { if (active) setBusy(false); });
    return () => { active = false; };
  }, [session]);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy || offline) return;
    const issue = new FormData(event.currentTarget).get("issue");
    const existing = mine.find(r => r.rule_key === rule && r.scheme_id === id && r.issue === issue);
    if (existing) return setNotice(t.duplicate);
    setBusy(true);
    setNotice(t.sending);
    try {
      const saved = await session.submit({ scheme_id: id, rule_key: rule, issue });
      setMine(rows => [saved, ...rows.filter(r => !sameReport(r, saved))]);
      setNotice(t.success);
    } catch {
      setNotice(t.submitError);
    } finally {
      setBusy(false);
    }
  }
  return <>
    <form onSubmit={submit} onInvalid={e => { e.preventDefault(); setNotice(t.invalidForm); }}>
      <label>{t.scheme}
        <select required value={id} onChange={e => { setId(e.target.value); setRule(""); }}>
          <option value="">{t.chooseScheme}</option>
          {schemes.map(s => <option key={s.id} value={s.id}>{s.names[locale(t)]}</option>)}
        </select>
      </label>
      <label>{t.rule}
        <select required disabled={!scheme} value={rule} onChange={e => setRule(e.target.value)}>
          <option value="">{t.chooseRule}</option>
          {rules.map(r => <option key={r.field} value={r.field}>{t.questions[r.field]}</option>)}
        </select>
      </label>
      {scheme && rule && <p>{translate(t, rules.find(r => r.field === rule)!.reason)}{" "}
        {scheme.sourceUrl && <a href={scheme.sourceUrl} target="_blank" rel="noreferrer">{t.official} ↗</a>}
      </p>}
      <label>{t.issue}
        <select name="issue" required defaultValue="">
          <option value="">{t.chooseIssue}</option>
          {issues.map(key => <option key={key} value={key}>{t[key]}</option>)}
        </select>
      </label>
      <button className="primary" disabled={offline || busy || !rule}>{t.submit}</button>
    </form>
    <p role="status">{notice}</p>
    <details>
      <summary>{t.mine} ({mine.length})</summary>
      <ul>{mine.map(r => <li key={[r.scheme_id, r.rule_key, r.issue].join(":")}>
        {schemes.find(s => s.id === r.scheme_id)?.names[locale(t)]} · {t.questions[r.rule_key as Field]} · {t[r.issue]}
      </li>)}</ul>
    </details>
  </>;
}

function VolunteerDialog({ schemes, offline, dismiss }: Props & { dismiss: () => void }) {
  const t = useMessages();
  const dialog = useRef<HTMLDialogElement>(null);
  const current = useRef<Session | null>(null);
  const [session, setSession] = useState<Session>();
  const [register, setRegister] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  useEffect(() => {
    const box = dialog.current!;
    box.showModal();
    return () => {
      box.close();
      // Drop the in-memory client even when the network cannot revoke a session.
      void current.current?.close().catch(() => undefined);
      current.current = null;
    };
  }, []);

  async function login(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy || offline) return;
    const form = event.currentTarget;
    const data = new FormData(form);
    setBusy(true);
    setError("");
    form.reset();
    try {
      const account = await authenticate(Object.fromEntries(data), register);
      if (!dialog.current?.open) return void account.close().catch(() => undefined);
      current.current = account;
      setSession(account);
      dialog.current.querySelector("button")?.focus();
    } catch {
      setError(register ? t.registerError :
        t.loginError);
    } finally {
      setBusy(false);
    }
  }
  return <dialog ref={dialog} aria-labelledby="report-heading" onCancel={dismiss} className="reports">
    <div className="dialog-heading">
      <h2 id="report-heading">{t.report}</h2>
      <button onClick={dismiss}>{session ? t.signOut : t.close}</button>
    </div>
    <p>{t.reportPrivacy}</p>
    {offline && <p role="status">{t.reportOffline}</p>}
    {session ? <ReportForm session={session} offline={offline} schemes={schemes} />
      : !configured ? <p>{t.reportDisabled}</p>
      : <form onSubmit={login} onInvalid={e => { e.preventDefault(); setError(t.invalidForm); }} key={String(register)}>
        <label>{t.email}<input type="email" required name="email" maxLength={254} autoComplete="username" /></label>
        <label>{t.password}{register && " " + t.length}
          <input type="password" name="password" required minLength={register ? 12 : 1}
            maxLength={128} autoComplete={register ? "new-password" : "current-password"} />
        </label>
        {error && <p role="alert">{error}</p>}
        <button className="primary" disabled={busy || offline}>
          {busy ? t.wait : register ? t.create : t.login}
        </button>
        <button type="button" disabled={busy} onClick={() => { setError(""); setRegister(!register); }}>
          {register ? t.existing : t.signup}
        </button>
      </form>}
  </dialog>;
}

export function Reports(props: Props) {
  const t = useMessages();
  const [open, setOpen] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);
  return <section className="report-entry" aria-label={t.tools}>
    <div><strong>{t.spotted}</strong><p>{t.optional}</p></div>
    <button ref={trigger} aria-haspopup="dialog" onClick={() => setOpen(true)}>{t.report}</button>
    {open && <VolunteerDialog {...props} dismiss={() => {
      setOpen(false);
      requestAnimationFrame(() => trigger.current?.focus());
    }} />}
  </section>;
}
