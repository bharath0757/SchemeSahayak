import { expect, test } from "vitest";
import { checkRows } from "../../src/services/probe";

const published = { id: "public-check" };
test("accepts exactly the published row", () => {
  expect(checkRows([published])).toBe("passed");
  expect(checkRows([])).toBe("empty");
});

test("rejects leaked drafts, duplicates and invalid responses", () => {
  for (const rows of [[published, { id: "draft-check" }], [published, published], null, [{}]]) {
    expect(checkRows(rows)).toBe("failed");
  }
});
