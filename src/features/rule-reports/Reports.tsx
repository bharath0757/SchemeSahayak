import { useEffect, useRef, useState, type FormEvent } from "react";
import { configured } from "../../services/client";
import { authenticate, issues, sameReport, type Report, type Session } from "../../services/reports";
import type { Scheme } from "../../domain/schema";
import { labels } from "../questionnaire/questions";
import "./reports.css";

type Props = { schemes: Scheme[]; offline: boolean };

function ReportForm({ session, schemes, offline }: Props & { session: Session }) {
  const [id, setId] = useState("");
  const [rule, setRule] = useState("");
  const [mine, setMine] = useState<Report[]>([]);
  const [busy, setBusy] = useState(true);
  const [notice, setNotice] = useState("Loading your reports…");
  const scheme = schemes.find(s => s.id === id);
  const rules = scheme ? [...scheme.rules, ...scheme.exclusions] : [];
  useEffect(() => {
    let active = true;
    void session.list().then(rows => {
      if (active) { setMine(rows); setNotice(""); }
    }).catch(() => {
      if (active) setNotice("Could not load previous reports. Reopen to retry.");
    }).finally(() => { if (active) setBusy(false); });
    return () => { active = false; };
  }, [session]);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy || offline) return;
    const issue = new FormData(event.currentTarget).get("issue");
    const existing = mine.find(r => r.rule_key === rule && r.scheme_id === id && r.issue === issue);
    if (existing) return setNotice("You already reported this issue.");
    setBusy(true);
    setNotice("Submitting…");
    try {
      const saved = await session.submit({ scheme_id: id, rule_key: rule, issue });
      setMine(rows => [saved, ...rows.filter(r => !sameReport(r, saved))]);
      setNotice("Report submitted. Thank you for checking the rule.");
    } catch {
      setNotice("Submission not confirmed. Check your reports before retrying.");
    } finally {
      setBusy(false);
    }
  }
  return <>
    <form onSubmit={submit}>
      <label>Scheme
        <select required value={id} onChange={e => { setId(e.target.value); setRule(""); }}>
          <option value="">Choose a scheme</option>
          {schemes.map(s => <option key={s.id} value={s.id}>{s.names.en}</option>)}
        </select>
      </label>
      <label>Rule
        <select required disabled={!scheme} value={rule} onChange={e => setRule(e.target.value)}>
          <option value="">Choose a rule</option>
          {rules.map(r => <option key={r.field} value={r.field}>{labels[r.field]}</option>)}
        </select>
      </label>
      {scheme && rule && <p>{rules.find(r => r.field === rule)?.reason}{" "}
        {scheme.sourceUrl && <a href={scheme.sourceUrl} target="_blank" rel="noreferrer">Official source ↗</a>}
      </p>}
      <label>Issue
        <select name="issue" required defaultValue="">
          <option value="">Choose an issue</option>
          {Object.entries(issues).map(([key, value]) => <option key={key} value={key}>{value}</option>)}
        </select>
      </label>
      <button className="primary" disabled={offline || busy || !rule}>Submit report</button>
    </form>
    <p role="status">{notice}</p>
    <details>
      <summary>My reports ({mine.length})</summary>
      <ul>{mine.map(r => <li key={[r.scheme_id, r.rule_key, r.issue].join(":")}>
        {schemes.find(s => s.id === r.scheme_id)?.names.en} · {r.rule_key} · {issues[r.issue]}
      </li>)}</ul>
    </details>
  </>;
}

function VolunteerDialog({ schemes, offline, dismiss }: Props & { dismiss: () => void }) {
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
      setError(register ? "Could not create an account. Try signing in or check your connection." :
        "Sign-in failed. Check your volunteer credentials and connection.");
    } finally {
      setBusy(false);
    }
  }
  return <dialog ref={dialog} aria-labelledby="report-heading" onCancel={dismiss} className="reports">
    <div className="dialog-heading">
      <h2 id="report-heading">Report a wrong rule</h2>
      <button onClick={dismiss}>{session ? "Sign out & close" : "Close"}</button>
    </div>
    <p>Reports link your volunteer account to a scheme, rule and issue. No family details are included.</p>
    {offline && <p role="status">Reports need internet. You can still check a family offline.</p>}
    {session ? <ReportForm session={session} offline={offline} schemes={schemes} />
      : !configured ? <p>Reporting is unavailable in this build. Screening still works.</p>
      : <form onSubmit={login} key={String(register)}>
        <label>Volunteer email<input type="email" required name="email" maxLength={254} autoComplete="username" /></label>
        <label>Password{register && " (12–128 characters)"}
          <input type="password" name="password" required minLength={register ? 12 : 1}
            maxLength={128} autoComplete={register ? "new-password" : "current-password"} />
        </label>
        {error && <p role="alert">{error}</p>}
        <button className="primary" disabled={busy || offline}>
          {busy ? "Please wait…" : register ? "Create volunteer account" : "Sign in"}
        </button>
        <button type="button" disabled={busy} onClick={() => { setError(""); setRegister(!register); }}>
          {register ? "Use an existing account" : "Create a volunteer account"}
        </button>
      </form>}
  </dialog>;
}

export function Reports(props: Props) {
  const [open, setOpen] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);
  return <section className="report-entry" aria-label="Volunteer tools">
    <div><strong>Spotted an incorrect rule?</strong><p>Volunteer sign-in is only needed to report a problem.</p></div>
    <button ref={trigger} aria-haspopup="dialog" onClick={() => setOpen(true)}>Report a wrong rule</button>
    {open && <VolunteerDialog {...props} dismiss={() => {
      setOpen(false);
      requestAnimationFrame(() => trigger.current?.focus());
    }} />}
  </section>;
}
