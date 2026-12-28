import { configured, openClient } from "./client";
import { z } from "zod";
import { catalogSchema } from "../domain/schema";
import snapshot from "../generated/snapshot.json";

const release = z.strictObject({ revision: z.int().positive().max(2147483647), schemes: catalogSchema, reviewed: z.literal(true) });
export type Release = z.infer<typeof release>;
export const bundled = release.parse({ ...snapshot, reviewed: true });

// Never replace an entire reviewed set with a partial or incompatible response.
export function accept(current: Release, candidate: unknown): Release {
  const parsed = release.safeParse(candidate);
  if (!parsed.success || parsed.data.revision <= current.revision) return current;
  const next = parsed.data;
  const today = new Date().toISOString().slice(0, 10);
  if (next.schemes.length !== current.schemes.length) return current;
  for (const old of current.schemes) {
    const row = next.schemes.find(s => s.id === old.id);
    if (!row || row.status !== "verified" || !row.lastChecked || row.lastChecked > today ||
        row.lastChecked < (old.lastChecked ?? "") || row.version < old.version) return current;
    if (row.version === old.version && JSON.stringify(row) !== JSON.stringify(old)) return current;
  }
  return next;
}

// Keep both previous caches untouched: v2 clients reject approved (false) Telugu flags.
const cacheName = "scheme-public-v3";
const cacheKey = "/public-data/catalog-v3.json";
export async function readCache() {
  try {
    const cache = await caches.open(cacheName);
    const response = await cache.match(cacheKey);
    return response ? accept(bundled, await response.json()) : bundled;
  } catch {
    return bundled;
  }
}

export async function refresh(current: Release, checked?: () => void) {
  if (!navigator.onLine || !configured) return current;
  try {
    const client = await openClient();
    const { data, error } = await client.from("scheme_catalog").select("revision,schemes,reviewed");
    if (error || !Array.isArray(data) || data.length !== 1) return current;
    const next = accept(current, data[0]);
    if (next !== current || (data[0]?.revision === current.revision &&
      JSON.stringify(release.safeParse(data[0]).data?.schemes) === JSON.stringify(current.schemes))) checked?.();
    if (next !== current) {
      try {
        const cache = await caches.open(cacheName);
        await cache.put(cacheKey, Response.json(next));
      } catch {
        // Private browsing or quota limits must not prevent this session's check.
      }
    }
    return next;
  } catch {
    return current;
  }
}
