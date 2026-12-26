import type { AgeWindow } from "../domain/evaluate";

export function entryMessage(window: AgeWindow) {
  if (window.confirmation) return window.confirmation;
  return window.atLimit
    ? `At the entry limit of ${window.limit}. Confirm with the provider now.`
    : `Entry limit is ${window.limit}. Confirm soon.`;
}
