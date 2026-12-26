import type { Scheme } from "../domain/schema";
import type { Messages } from "../i18n/en";

export function sourceLinks(scheme: Scheme, t: Messages) {
  const links = [...(scheme.sourceUrl ? [scheme.sourceUrl] : []), ...(scheme.additionalSources ?? [])];
  return [...new Set(links)].map((url, i) => ({
    url, label: url === scheme.sourceUrl ? t.official : t.guide + " " + (scheme.sourceUrl ? i : i + 1),
  }));
}
