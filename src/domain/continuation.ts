import { z } from "zod";
import { memberLimit, type MemberCheck } from "./family.ts";
import type { Scheme } from "./schema.ts";

// The wire format contains no free text, eligibility reasons or personal fields.
// Stable scheme and document IDs survive reordering of the catalog.
export const maxCodeLength = 1800;
const prefix = "SS1:";
const person = z.int().min(1).max(memberLimit);
const id = z.string().regex(/^[a-z][a-zA-Z0-9-]{0,39}$/);
const distinct = (list: unknown[]) => new Set(list).size === list.length;
const entry = z.tuple([person, z.array(id).max(12).refine(distinct)]);
const group = z.tuple([id,z.int().positive(),z.array(entry).min(1).max(memberLimit)]);
const sheet = z.tuple([
  z.array(person).min(1).max(memberLimit).refine(distinct),
  z.array(group).max(12),
]);

export function encodeSheet(checks: MemberCheck[]) {
  const groups = new Map<string,z.infer<typeof group>>();
  for (const {number,results} of checks) {
    for (const {scheme,status,checklist} of results) {
      if (status !== "Likely eligible") continue;
      const pending = checklist.filter(d => d.state !== "ready").map(d => d.item.id);
      const row: z.infer<typeof group> = groups.get(scheme.id) ?? [scheme.id,scheme.version,[]];
      row[2].push([number,pending]);
      groups.set(scheme.id,row);
    }
  }
  const payload = sheet.safeParse([checks.map(c => c.number),[...groups.values()]]);
  if (!payload.success) return null;
  const code = prefix + JSON.stringify(payload.data);
  return code.length <= maxCodeLength ? code : null;
}

export function decodeSheet(raw: string, catalog: Scheme[]) {
  if (raw.length > maxCodeLength || !raw.startsWith(prefix)) return null;
  try {
    const value: unknown = JSON.parse(raw.slice(prefix.length));
    const [members, groups] = sheet.parse(value);
    if (!distinct(groups.map(g => g[0]))) return null;
    const applications = [];
    for (const [schemeId, version, rows] of groups) {
      const scheme = catalog.find(s => s.id === schemeId);
      if (!scheme || !distinct(rows.map(r => r[0]))) return null;
      for (const [number, pending] of rows) {
        if (!members.includes(number)) return null;
        const documents = scheme.documents.filter(d => pending.includes(d.id));
        if (documents.length !== pending.length) return null;
        applications.push({number,scheme,version,changed:version !== scheme.version,documents});
      }
    }
    return { members, applications };
  } catch {
    return null;
  }
}
