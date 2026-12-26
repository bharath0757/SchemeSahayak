import { useState } from "react";
import type { MemberCheck } from "../../domain/family";
import type { Messages } from "../../i18n/en";
import { locale } from "../../i18n/language";
import { checklistLines } from "./checklist";
import { ReadAloud } from "./ReadAloud";

export function Handoff({ checks, t, sample }: { checks: MemberCheck[]; t: Messages; sample: boolean }) {
  const lines = checklistLines(checks, t, sample);
  const [status, setStatus] = useState("");
  const [busy, setBusy] = useState(false);
  if (!lines.length) return null;
  const text = lines.join("\n");

  async function deliver(method: "share" | "copy") {
    setStatus("");
    setBusy(true);
    try {
      if (method === "share") await navigator.share({ text });
      else {
        await navigator.clipboard.writeText(text);
        setStatus(t.copyDone);
      }
    } catch (error) {
      // Dismissing the OS share menu must never copy anything automatically.
      if (method === "copy") setStatus(t.copyFailed);
      else if (!(error instanceof DOMException && error.name === "AbortError")) setStatus(t.shareFailed);
    } finally {
      setBusy(false);
    }
  }

  return <div className="handoff" lang={locale(t)}>
    <details>
      <summary>{t.reviewText}</summary>
      <p>{t.shareHint}</p>
      <div className="actions">
        {typeof navigator.share === "function" &&
          <button disabled={busy} onClick={() => void deliver("share")}>{t.shareList}</button>}
        <button disabled={busy} onClick={() => void deliver("copy")}>{t.copyList}</button>
      </div>
      <div role="status">{status}</div>
      <textarea autoComplete="off" spellCheck={false} aria-label={t.shareTitle} readOnly rows={7} value={text} onFocus={e => e.target.select()} />
    </details>
    {locale(t) === "te" && <ReadAloud lines={lines.filter(Boolean)} t={t} />}
  </div>;
}
