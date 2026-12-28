import { expect, test } from "vitest";
import raw from "../../data/drafts/ntr-bharosa-oap.json";
import { applicantFields, assessPensions, draftSchema, forgetApplicant, householdFields, type PensionState } from "../../src/domain/pension";
import { en } from "../../src/i18n/en";
import { te } from "../../src/i18n/te";

const draft = draftSchema.parse(raw);
const member = (age:number|null,number=1) => ({number,answers:{age},documents:{}});
const clear = ():PensionState => ({
  household:{income:true,power:true,property:false,vehicle:false,government:false,tax:false,
    ration:true,land:false,salary:false,pension:false},
  people:{1:{resident:true,support:true,covered:false}}, papers:{},
});
const check = (state:PensionState, age:number|null=65)=>assessPensions(draft,[member(age)],state)[0]!;

test("the local draft has dated links and bilingual instructions but cannot be marked final",()=>{
  expect(draftSchema.safeParse({...raw,status:"verified"}).success).toBe(false);
  expect(draftSchema.safeParse({...raw,teluguReviewRequired:false}).success).toBe(false);
  expect(draftSchema.safeParse({...raw,sources:{...raw.sources,order:undefined}}).success).toBe(false);
  for (const text of [en.pension,te.pension]) {
    expect(text.sourceNames.split("|")).toHaveLength(Object.keys(draft.sources).length);
    for(const id of [...Object.keys(draft.steps),...Object.keys(draft.documents),...Object.keys(draft.rules)])
      expect(Reflect.get(text,id)).toBeTruthy();
  }
});

test("age exceptions and the conflicting district age never cause an automatic denial",()=>{
  expect(check(clear(),null).ageReason).toBe("unknownAge");
  expect(check(clear(),49).status).toBe("Not eligible");
  for(const age of [50,59,60,64]){
    const row = check(clear(),age);
    expect(row.ageReason).toBe(age<60?"exception":"disputed");
    expect(row.status).toBe("Need more information");
  }
  expect(check(clear(),65).status).toBe("Likely eligible");
});

for(const field of [...householdFields,...applicantFields]) {
  test(field+" has a pass, mismatch and unknown path",()=>{
    const state = clear();
    expect(check(state).passed).toBe(true);
    const target = field in state.household ? state.household : state.people[1]!;
    Object.assign(target,{[field]:!draft.rules[field].expected});
    const review = ["land","salary","ration","pension","resident","support","covered"].includes(field);
    const row = check(state);
    expect(row.status).toBe(review?"Need more information":"Not eligible");
    expect(review ? row.review : row.failures).toEqual([field]);
    Object.assign(target,{[field]:null});
    expect(check(state).unknown).toEqual([field]);
    expect(check(state).status).toBe("Need more information");
  });
}

test("the family gets one shared assessment, personal answers and independent papers",()=>{
  const state = clear();
  const members = [member(65),member(78,2)];
  state.papers[1]={ageProof:false};
  expect(check(state).status).toBe("Likely eligible");
  expect(check(state).pending.map(x=>x.id)).not.toContain("landProof");
  state.people[2]={...state.people[1]};
  const rows = assessPensions(draft,members,state);
  expect(rows.every(r=>r.competing && r.status==="Need more information")).toBe(true);
  expect(rows[1]!.pending[0]!.ready).toBeUndefined();
  const removed = forgetApplicant(state,1);
  expect(removed.people[1]).toBeUndefined();
  expect(removed.papers[1]).toBeUndefined();
  expect(assessPensions(draft,[members[1]!],removed)[0]!.passed).toBe(true);
  state.household.land=true;
  expect(check(state).pending.map(x=>x.id)).toContain("landProof");
  state.household.tax=true;
  expect(assessPensions(draft,members,state).every(r=>r.failed)).toBe(true);
});

test("a contradictory member tax answer prevents a false positive for the household",()=>{
  const worker = {...member(26,2),answers:{age:26,taxpayer:true}};
  const [applicant] = assessPensions(draft,[member(70),worker],clear());
  expect(applicant?.status).toBe("Need more information");
  expect(applicant?.review).toEqual(["tax"]);
});
