import type { AgeWindow } from "../domain/evaluate";
import { en, type Messages } from "./en";

export function entryMessage(window: AgeWindow, t: Messages = en) {
  if (window.confirmation) return t === en ? window.confirmation :
    t.catalog[window.confirmation] ?? t.translationPending + " — " + window.confirmation;
  return (window.atLimit ? t.at : t.near).replace("{limit}", String(window.limit));
}
