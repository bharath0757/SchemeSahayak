import { expect, test } from "vitest";
import { addMember, checkFamily, membersSchema, removeMember, type Member } from "../../src/domain/family";
import { bundled } from "../../src/services/catalog";
import { examples } from "../../src/app/catalog";

test("family size is bounded and member numbers are stable", () => {
  let members: Member[] = [];
  for (let i = 0; i < 8; i++) members = addMember(members);
  expect(members.map(m => m.number)).toEqual([1,2,3,4,5,6,7,8]);
  expect(addMember(members)).toBe(members);
  const fewer = removeMember(members, 2);
  expect(fewer[1]).toBe(members[2]);
  const restored = addMember(fewer);
  expect(restored.at(-1)).toEqual({ number: 2, answers: {}, documents: {} });
  expect(removeMember(members.slice(0, 1), 1)).toHaveLength(1);
  expect(checkFamily(bundled.schemes, members).flatMap(m => m.results)).toHaveLength(64);
  for (const invalid of [[], [...members, members[0]], [members[0], members[0]],
    [{ ...members[0], relation: "free text" }], [{ ...members[0], name: "person" }],
    [{ ...members[0], number: 0 }], [{ ...members[0], number: 9 }]]) {
    expect(membersSchema.safeParse(invalid).success).toBe(false);
  }
});

test("people with the same answers can have different document readiness", () => {
  const members = addMember(addMember([]));
  members[0]!.documents = { passbook: false };
  members[1]!.documents = { passbook: true };
  const [a, b] = checkFamily(bundled.schemes, members);
  expect(a!.results.every(row => row.status === "Need more information")).toBe(true);
  expect(a!.results.flatMap(row => row.missing).some(item => item.id === "passbook")).toBe(true);
  expect(b!.results.flatMap(row => row.missing)).toEqual([]);
  expect(b!.results.map(r => r.status)).toEqual(a!.results.map(r => r.status));
  expect(b).not.toHaveProperty("answers");
});

test("three generations include all outcomes with separate on-device checks", () => {
  if (!examples.success) throw examples.error;
  const multi = examples.data.find(example => example.members.length === 3)!;
  const results = checkFamily(bundled.schemes, multi.members);
  expect(results.map(m => m.results.length)).toEqual([8,8,8]);
  expect(results[0]!.results.filter(r => r.status === "Likely eligible")).toHaveLength(4);
  expect(results[1]!.results.some(r => r.status === "Need more information")).toBe(true);
  expect(results[2]!.results.filter(r => r.status === "Likely eligible").map(r => r.scheme.id))
    .toEqual(["pm-poshan", "stree-shakti"]);
});
