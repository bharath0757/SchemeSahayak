import type { AgeWindow } from "../domain/evaluate";
import { entryMessage } from "./age";
import { te } from "./te";

// Preserve an untranslated cutoff verbatim on the sheet if public wording changes.
export function entryMessageTe(window: AgeWindow) {
  if (window.confirmation && !Object.hasOwn(te.catalog, window.confirmation)) return undefined;
  return entryMessage(window, te);
}
