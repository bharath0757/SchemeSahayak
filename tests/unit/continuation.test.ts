import { test, expect } from "vitest";
import { encodeSheet, decodeSheet, maxCodeLength } from "../../src/domain/continuation";
import { checkFamily } from "../../src/domain/family";
import { bundled } from "../../src/services/catalog";
import { examples } from "../../src/app/catalog";

const schemes = bundled.schemes;
function shop() {
  if (!examples.success) throw examples.error;
  return examples.data.find(s => s.name==="Shopkeeper")!.members[0]!;
}
test("restore only member numbers, likely scheme IDs, versions and pending documents", () => {
  const member = shop();
  const checks = checkFamily(schemes,[member,{number:8,relation:"Parent",answers:{},documents:{}}]);
  const code = encodeSheet(checks)!;
  const decoded = decodeSheet(code, schemes)!;
  expect(decoded.members).toEqual([1,8]);
  expect(decoded.applications).toHaveLength(4);
  expect(decoded.applications.flatMap(a => a.documents.map(d => d.id))).toEqual(["passbook"]);
  expect(decoded.applications.some(a => a.changed)).toBe(false);
  const revised = schemes.map(s => s.id==="traders-pension" ? {...s,version:s.version+1} : s);
  expect(decodeSheet(code,revised)!.applications.filter(a => a.changed)).toHaveLength(1);
  const different = checkFamily(schemes,[{...member, relation:"Other",answers:{...member.answers,age:31,annualTurnover:970000}},
    {number:8,answers:{},documents:{}}]);
  expect(encodeSheet(different)).toBe(code);
  expect(code).not.toMatch(/Parent|age|income|account|850000|identity|lifeForm|https/i);
  expect(encodeSheet([])).toBeNull();
  const eight = checkFamily(schemes,Array.from({length:8},(_,i)=>({...member,number:i+1,documents:{}})));
  const large = encodeSheet(eight)!;
  expect(large.length).toBeLessThanOrEqual(maxCodeLength);
  expect(decodeSheet(large,schemes)!.applications).toHaveLength(32);
});
test("reject unsupported, oversized, duplicate and foreign data without interpreting URLs", () => {
  const invalid = [
    "https://example.invalid", "SS2:[[1],[]]", "SS1:{", "SS1:"+ " ".repeat(maxCodeLength)+"[[1],[]]",
    "SS1:[[1,1],[]]", "SS1:[[9],[]]", "SS1:[[1],[],42]",
    ...[
      [["mystery",1,[[1,[]]]]], [["apy",2,[[1,["passbook"]]]]], [["apy",1,[[2,[]]]]],
      [["apy",1,[[1,[]],[1,[]]]]], [["apy",1,[[1,[]]]],["apy",2,[[1,[]]]]],
      [["apy",1,[[1,["apyForm","apyForm"]]]]], [["apy",0,[[1,[]]]]],
      [["apy",1,[[1,[],{"age":18}]]]],
    ].map(groups=>"SS1:"+JSON.stringify([[1],groups]))
  ];
  for (const code of invalid) expect(decodeSheet(code,schemes)).toBeNull();
});
