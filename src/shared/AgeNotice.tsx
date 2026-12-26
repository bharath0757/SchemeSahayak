import { useMessages } from "../i18n/language";
import type { AgeWindow } from "../domain/evaluate";
import { entryMessage } from "../i18n/age";

export function AgeNotice({ notice, label }: { notice: AgeWindow | null; label?: string }) {
  const t = useMessages();
  if (!notice) return null;
  return <p className="age-notice">
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth="2" strokeLinecap="round" aria-hidden="true">
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </svg>
    <span>{label && <strong>{label}</strong>}{entryMessage(notice, t)}</span>
  </p>;
}
