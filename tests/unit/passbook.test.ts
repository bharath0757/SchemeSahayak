import { expect, test } from "vitest";
import { inspectDebit, premiums, insuranceSources, type Observation } from "../../src/domain/passbook";

function check(amount: number, date: number, note: Observation["note"]="unclear", now=202612) {
  return inspectDebit({ member:1, account:1, amount, year:Math.floor(date/100), month:date%100, note }, now);
}
test("a matching debit is only a clue, for the applicable period", () => {
  for (const rate of premiums) {
    const partial = "quarter" in rate;
    const month = partial ? rate.quarter : 6;
    const current = rate.from === 202206;
    const start = (current ? (month===3 ? 2027 : 2026) : 2020)*100 + month;
    const match = check(rate.amount, start, "label", 202705);
    expect(match.scheme).toBe(rate.scheme);
    expect(match.message).toBe(current ? "bookPossible" : "bookOld");
    expect(check(rate.amount, rate.from - (partial ? 1 : 2)).message).toBe("bookMismatch");
    if (partial) {
      expect(check(rate.amount, month===12 ? start+91 : start+3,"label",202706).message).toBe("bookMismatch");
      expect(check(rate.amount, month===12 ? start+90 : start+2,"label",202705).message).toBe(match.message);
    }
  }
  expect(check(436,202605).message).toBe("bookPossible");
  expect(check(20,202604).message).toBe("bookOld");
  expect(check(20,202701).message).toBe("bookMismatch");
  expect(check(12,202206).message).toBe("bookMismatch");
  expect(check(330,202205).message).toBe("bookOld");
  expect(check(114,202605).message).toBe("bookOld");
  expect(check(342,202609,"dispute").message).toBe("bookDispute");
  expect(check(20,202606,"other")).toEqual({message:"bookUnrelated"});
  expect(check(20,0).message).toBe("bookUndated");
  expect(check(436,202600).message).toBe("bookUndated");
  expect(check(100,202606).message).toBe("bookUnrelated");
  expect(check(0,0).message).toBe("bookNone");
  for (const r of insuranceSources) expect(new URL(r.sourceUrl).protocol).toBe("https:");
});
