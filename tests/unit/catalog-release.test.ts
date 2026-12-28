import { readFileSync } from "node:fs";
import { expect, test } from "vitest";
import { plan, publication } from "../../scripts/catalog-release.ts";
import { loadCatalog, bundledRevision } from "../../scripts/catalog.ts";
import { accept, bundled } from "../../src/services/catalog";

const source = loadCatalog();
const migration = readFileSync(new URL("../../migrations/"+plan.migration, import.meta.url),"utf8")
  .replaceAll("\r\n","\n");

test("the full publish migration and its JSON payload match the reviewed bundle", () => {
  expect(migration).toBe(publication(source, bundledRevision));
  const rows: unknown = JSON.parse(migration.split("$catalog$")[1]!);
  expect(rows).toStrictEqual(bundled.schemes);
  expect(bundled.schemes).toHaveLength(8);
  expect(plan.revision).toBeGreaterThan(bundled.revision);
  expect(accept(bundled,{revision:plan.revision, schemes:rows, reviewed:true}))
    .toEqual({...bundled,revision:plan.revision});
});

test("a newer revision alone cannot turn an unreviewed or partial catalog into a release", () => {
  const next = { revision:plan.revision, schemes:source };
  for (const invalid of [next,{...next,reviewed:false},{...next,reviewed:"true"},
    {...next,reviewed:true,schemes:source.slice(1)}]) {
    expect(accept(bundled,invalid)).toBe(bundled);
  }
  const edited = structuredClone(source);
  edited[0]!.version++;
  expect(()=>publication(edited,bundledRevision)).toThrow(/review/);
  expect(()=>publication(source.slice(1),bundledRevision)).toThrow(/review/);
  expect(()=>publication(source,plan.revision)).toThrow(/newer/);
});
