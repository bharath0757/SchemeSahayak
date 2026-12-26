import type { Member } from "../domain/family";
import type { Rule, Scheme } from "../domain/schema";

type Pair = readonly [string, string];
export const officeDirections = {
  "bank-or-post-office": [
    "Visit the participating bank or post office.",
    "పథకంలో పాల్గొనే బ్యాంకు లేదా తపాలా కార్యాలయానికి వెళ్లండి.",
  ],
  "common-service-centre": [
    "Visit a Common Service Centre.",
    "సమీపంలోని ఉమ్మడి సేవా కేంద్రానికి వెళ్లండి.",
  ],
} satisfies Record<Extract<Scheme["office"], string>, Pair>;

export const criteria = {
  age: ["age", "వయస్సు"],
  indianCitizen: ["citizenship", "పౌరసత్వం"],
  savingsAccount: ["savings account", "పొదుపు ఖాతా"],
  participatingAccount: ["participating account", "పథకంలో పాల్గొనే బ్యాంకు లేదా తపాలా ఖాతా"],
  autoDebit: ["premium consent", "ప్రీమియం చెల్లింపు అనుమతి"],
  hasApy: ["existing APY", "ఏపీవై సభ్యత్వం"],
  hasPmjjby: ["existing PMJJBY", "జీవన్ జ్యోతి బీమా సభ్యత్వం"],
  hasPmsby: ["existing PMSBY", "సురక్ష బీమా సభ్యత్వం"],
  hasPmSym: ["PM-SYM membership", "శ్రమ యోగి సభ్యత్వం"],
  unorganisedWorker: ["unorganised work", "అసంఘటిత రంగంలో పని"],
  monthlyIncome: ["monthly income", "నెలసరి ఆదాయం"],
  trader: ["self-employment or trade", "స్వయం ఉపాధి లేదా వ్యాపారం"],
  annualTurnover: ["annual turnover", "వార్షిక టర్నోవర్"],
  socialInsurance: ["EPFO, ESIC or NPS", "ఈపీఎఫ్‌ఓ, ఈఎస్‌ఐసీ లేదా ఎన్‌పీఎస్"],
  taxpayer: ["current income tax", "ప్రస్తుత ఆదాయపు పన్ను"],
  everTaxpayer: ["income tax history", "గతంలో ఆదాయపు పన్ను చెల్లింపు"],
} satisfies Record<Rule["field"], Pair>;

export const items = {
  lifeForm: ["PMJJBY consent form", "జీవన్ జ్యోతి బీమా సమ్మతి పత్రం"],
  accidentForm: ["PMSBY consent form", "సురక్ష బీమా సమ్మతి పత్రం"],
  apyForm: ["APY form", "ఏపీవై దరఖాస్తు"],
  identity: ["Aadhaar card", "ఆధార్ కార్డు"],
  passbook: ["savings or Jan Dhan passbook", "పొదుపు లేదా జన్ ధన్ పాస్‌బుక్"],
  mobile: ["mobile phone", "మొబైల్ ఫోన్"],
  gst: ["GSTIN", "జీఎస్‌టీఐఎన్"],
} satisfies Record<Scheme["documents"][number]["id"], Pair>;

export const decisions: Record<string, Pair> = {
  "Likely eligible": ["Likely eligible", "అర్హత ఉండవచ్చు"],
  "Need more information": ["Need more information", "మరింత సమాచారం కావాలి"],
  "Not eligible": ["Not eligible", "అర్హత లేదు"],
};


// Draft Telugu labels for owner review.
export const relationTe = {
  Self: "స్వయం", Spouse: "జీవిత భాగస్వామి", Parent: "తల్లి లేదా తండ్రి",
  Child: "సంతానం", Sibling: "తోబుట్టువు", Grandparent: "తాత లేదా అమ్మమ్మ లేదా నానమ్మ", Other: "ఇతరులు",
} satisfies Record<NonNullable<Member["relation"]>, string>;
