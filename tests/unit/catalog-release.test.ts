import { readFileSync } from "node:fs";
import { expect, test } from "vitest";
import { plan, publication } from "../../scripts/catalog-release.ts";
import { loadCatalog, bundledRevision } from "../../scripts/catalog.ts";
import { schemeSchema } from "../../src/domain/schema";
import { guideBook } from "../../src/domain/guides";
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

test("Telugu approval changes only the review flag and version; guides stay draft", () => {
  const oldSql = readFileSync(new URL("../../migrations/20261228063423_publish_reviewed_catalog_v4.sql", import.meta.url),"utf8");
  const old = JSON.parse(oldSql.split("$catalog$")[1]!) as typeof source;
  const book = guideBook.parse(JSON.parse(readFileSync(new URL("../../data/guides.json",import.meta.url),"utf8")));
  expect(old.every(row=>row.teluguReviewRequired)).toBe(true);
  const v6Sql = readFileSync(new URL("../../migrations/20261228164143_publish_reviewed_catalog_v6.sql", import.meta.url),"utf8");
  const v6 = JSON.parse(v6Sql.split("$catalog$")[1]!) as typeof source;
  expect(v6).toEqual(old.map(row=>({...row,version:row.version+1,teluguReviewRequired:false})));
  const changed = ["pmjjby","pmsby","pm-sym"];
  for (const prior of v6) {
    const current = source.find(row => row.id === prior.id)!;
    if (!changed.includes(prior.id)) expect(current).toEqual(prior);
    else {
      expect(current.version).toBe(prior.version + 1);
      expect(current.exclusions).toEqual(prior.exclusions);
      expect(current.documents).toEqual(prior.documents);
    }
  }
  expect(accept(bundled,{revision:6,schemes:v6,reviewed:true})).toBe(bundled);
  expect(source.every(row=>!row.teluguReviewRequired)).toBe(true);
  for (const row of source) {
    expect(book.records[row.id]?.status).toBe("draft");
    expect(book.records[row.id]?.schemeVersion).toBe(row.version);
    expect(schemeSchema.safeParse({...row,teluguReviewRequired:true}).success).toBe(true);
    expect(schemeSchema.safeParse({...row,teluguReviewRequired:"false"}).success).toBe(false);
    expect(schemeSchema.safeParse({...row,teluguReviewRequired:undefined}).success).toBe(false);
  }
  expect(accept(bundled,{revision:4,schemes:old,reviewed:true})).toBe(bundled);
});
