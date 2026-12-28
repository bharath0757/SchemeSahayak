import { createHash } from "node:crypto";
import type { Scheme } from "../src/domain/schema.ts";

// Approval applies to these records only. Never regenerate an applied file.
export const plan = {
  revision: 4,
  migration: "20261228063423_publish_reviewed_catalog_v4.sql",
  digest: "866db2084b6ad47f99a8798eeecc7095d293437d80fe7cfad8f3853551755e76",
};

// JSONB can return object keys in a different order. Preserve array order.
export function payload(schemes: Scheme[]) {
  return JSON.stringify(schemes, (_key, value: unknown) => {
    if (value === null || typeof value !== "object" || Array.isArray(value)) return value;
    return Object.fromEntries(Object.entries(value).sort(([a], [b]) => a < b ? -1 : a > b ? 1 : 0));
  }, 2);
}

export function fingerprint(schemes: Scheme[]) {
  return createHash("sha256").update(payload(schemes)).digest("hex");
}

export function publication(schemes: Scheme[], bundledRevision: number) {
  const { revision, digest } = plan;
  if (!Number.isSafeInteger(revision) || revision <= bundledRevision || revision > 2147483647)
    throw Error("Choose a catalog revision newer than the bundle");
  if (schemes.length !== 8 || schemes.some(s => s.status !== "verified" || !s.lastChecked) ||
      fingerprint(schemes) !== digest) throw Error("Catalog does not match owner review");
  const json = payload(schemes);
  if (json.includes("$catalog$")) throw Error("Unexpected SQL delimiter");
  // Only the first data release introduces the review gate. Amplify wraps each
  // migration in a transaction, including retirement of the former live row.
  const gate = revision === 4 ? `alter table public.scheme_catalog add column reviewed boolean not null default false;
alter policy read_published_catalog on public.scheme_catalog
  using (published and reviewed);

` : "";
  return `-- Generated from the reviewed screening records. No guide or applicant data.
-- SHA-256 ${digest}
${gate}lock table public.scheme_catalog in share row exclusive mode;
do $guard$
begin
  if exists (select 1 from public.scheme_catalog where revision >= ${revision}) then
    raise exception 'Catalog revision must increase';
  end if;
end;
$guard$;

update public.scheme_catalog set published = false where published;
insert into public.scheme_catalog (revision, published, reviewed, schemes)
values (${revision}, true, true, $catalog$
${json}
$catalog$::jsonb);
`;
}
