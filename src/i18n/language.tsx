import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { en, type Messages } from "./en";

const Language = createContext(en);
export const useMessages = () => useContext(Language);
export const locale = (t: Messages) => t === en ? "en" : "te";
export const teluguName = "తెలుగు";

export function translate(t: Messages, source: string) {
  if (t === en) return source;
  return Object.hasOwn(t.catalog, source) ? t.catalog[source]! : t.translationPending + " — " + source;
}

export function decision(t: Messages, status: string) {
  return status === "Likely eligible" ? t.likely : status === "Not eligible" ? t.ineligible : t.need;
}

// Both the app and print view can request the same lazy, precached module.
export function useLanguageChoice(initial: Messages) {
  const [messages, setMessages] = useState(initial);
  const [state, setState] = useState<"idle" | "loading" | "failed">("idle");
  async function select(lang: string) {
    setState("loading");
    try {
      const next = lang === "te" ? (await import("./te")).te : en;
      setMessages(next);
      setState("idle");
    } catch {
      setState("failed");
    }
  }
  return { messages, select, state };
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const choice = useLanguageChoice(en);
  const t = choice.messages;
  useEffect(() => {
    document.documentElement.lang = locale(t);
    document.title = t.title;
  }, [t]);
  return <Language.Provider value={t}>
    <Controls.Provider value={choice}>{children}</Controls.Provider>
  </Language.Provider>;
}

const Controls = createContext<ReturnType<typeof useLanguageChoice> | null>(null);

export function LanguageSwitch() {
  const { messages: t, state, select } = useContext(Controls)!;
  return <div className="language">
    <select aria-label={t.language} value={locale(t)} disabled={state === "loading"}
      onChange={event => void select(event.target.value)}>
      <option value="en" lang="en">English</option>
      <option value="te" lang="te">{teluguName}</option>
    </select>
    {state === "loading" && <span role="status">{t.wait}</span>}
    {state === "failed" && <span role="alert">{t.languageError}</span>}
    {t !== en && <small>{t.draft}</small>}
  </div>;
}
