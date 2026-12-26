import { expect, test } from "vitest";
import { accept, bundled } from "../../src/services/catalog";

test("only complete newer releases can replace the last good catalog", () => {
  const newer = structuredClone(bundled);
  newer.revision += 1;
  newer.schemes[0]!.version += 1;
  const current = accept(bundled, newer);
  expect(current).toEqual(newer);
  expect(accept(current, bundled)).toBe(current);
  expect(accept(current, newer)).toBe(current);
  const next = { ...newer, revision: newer.revision + 1 };
  for (const invalid of [null, {}, { ...next, schemes: newer.schemes.slice(1) },
    { ...next, schemes: bundled.schemes }, { ...next, schemes: [] }]) {
    expect(accept(current, invalid)).toBe(current);
  }
  for (const change of [{ office: undefined }, { office: "unlisted" }, { status: "demo" }, { lastChecked: "2099-01-01" },
    { sourceUrl: "https://example.com" }, { rules: [] }, { steps: ["changed without version"] }]) {
    const copy = structuredClone(next);
    Object.assign(copy.schemes[0]!, change);
    expect(accept(current, copy)).toBe(current);
  }
});
