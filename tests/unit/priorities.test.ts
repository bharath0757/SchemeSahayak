import { expect, test } from "vitest";
import { examples } from "../../src/app/catalog";
import { bundled } from "../../src/services/catalog";
import { checkFamily } from "../../src/domain/family";
import { priorities } from "../../src/domain/priorities";

test("distinct applications first, then actual distance to entry limit, with stable ties", () => {
  if (!examples.success) throw examples.error;
  const first = examples.data.find(s => s.name === "Shopkeeper")!.members[0]!;
  const members = [28,39].map((age,i) => ({...first, number:i+1, answers:{...first.answers,age}, documents:{}}));
  const checks = checkFamily(bundled.schemes, members);
  const ranked = priorities(checks);
  expect(ranked[0]!.nearest).toEqual({gap:1,limit:40});
  expect(ranked.at(-1)!.nearest).toEqual({gap:42,limit:70});
  expect(ranked.every(a => a.applications.length === 1)).toBe(true);
  expect(priorities([checks[0]!, ...checks])).toEqual(ranked);
  const ready = checkFamily(bundled.schemes, members.map(m => ({...m, documents:{lifeForm:true, accidentForm:true}})));
  const firstAction = priorities(ready)[0]!;
  expect(firstAction.kind).toBe("visit");
  expect(firstAction.nearest).toEqual({gap:11,limit:50});
  expect(firstAction.applications).toHaveLength(4);
  expect(priorities(checkFamily(bundled.schemes,[{number:1,answers:{},documents:{}}]))).toEqual([]);
});

test("reuse one person's identical passbook, never their separate application forms", () => {
  if (!examples.success) throw examples.error;
  const applicant = examples.data.find(s => s.name === "Shopkeeper")!.members[0]!;
  const checks = checkFamily(bundled.schemes,[applicant]);
  const results = checks[0]!.results;
  const trader = results.find(r => r.scheme.id==="traders-pension")!;
  results.push({...trader,scheme:{...trader.scheme,id:"second"}});
  expect(priorities(checks).find(a => a.kind==="collect")!.applications).toHaveLength(2);
  const life = results.find(r => r.scheme.id==="pmjjby")!;
  results.push({...life,scheme:{...life.scheme,id:"another"}});
  expect(priorities(checks).every(a => a.item !== life.scheme.documents[0]!.label || a.applications.length===1)).toBe(true);
});
