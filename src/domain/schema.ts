import { z } from "zod";

const text = z.string().trim().min(1).max(400);
const flags = z.enum([
  "participatingAccount", "autoDebit", "indianCitizen", "savingsAccount",
  "trader", "unorganisedWorker", "hasPmjjby", "hasPmsby", "hasApy",
  "mealStage", "mealSchool", "attendsSchool", "apDomicile", "streePassenger",
  "socialInsurance", "taxpayer", "everTaxpayer", "hasPmSym",
]);
const items = z.enum([
  "lifeForm", "accidentForm", "apyForm", "identity", "passbook", "mobile", "gst", "healthId", "travelId",
]);
const money = z.number().min(0).max(Number.MAX_SAFE_INTEGER);
const age = z.int().min(0).max(130);
const flag = z.strictObject({ field: flags, reason: text });
const rule = z.union([
  flag,
  z.strictObject({
    field: z.literal("age"), min: age, max: age.optional(), reason: text,
    confirmAtMax: text.optional(),
    confirmYearBeforeMax: z.literal(true).optional(),
  }).refine(r => r.max === undefined
    ? !r.confirmAtMax && !r.confirmYearBeforeMax
    : r.min < r.max && (!r.confirmYearBeforeMax || !!r.confirmAtMax), "Invalid age range"),
  z.strictObject({
    field: z.enum(["monthlyIncome", "annualTurnover"]), max: money, reason: text,
  }),
]);
const document = z.strictObject({
  id: items, label: text, aboveTurnover: money.optional(),
});
export const source = z.url({ protocol: /^https$/, hostname: /^(?:[a-z0-9-]+\.)+(?:gov|nic)\.in$|^pfrda\.org\.in$/ })
  .refine(value => {
    const url = new URL(value);
    return !url.username && !url.password && !url.port;
  }, "Invalid government source")
  // Keep even non-ASCII URLs within QR byte-mode capacity at level M.
  .refine(value => new TextEncoder().encode(value).length <= 1800, "Source URL is too long");
const unique = (values: string[]) => new Set(values).size === values.length;
export const schemeSchema = z.strictObject({
  id: z.string().regex(/^[a-z][a-z0-9]*(?:-[a-z0-9]+)*$/),
  names: z.strictObject({ en: text, te: text.regex(/[\u0C00-\u0C7F]/) }),
  teluguReviewRequired: z.boolean(),
  level: z.enum(["central", "andhra-pradesh"]),
  status: z.enum(["verified", "demo"]),
  rules: z.array(rule).min(1),
  exclusions: z.array(flag),
  documents: z.array(document),
  office: z.union([
    z.enum(["bank-or-post-office", "common-service-centre"]),
    // An office named by the reviewed source can supply its own bilingual label.
    z.strictObject({ en: text, te: text.regex(/[\u0C00-\u0C7F]/) }),
  ]),
  steps: z.array(text).min(1),
  sourceUrl: source.nullable(),
  additionalSources: z.array(source).optional(),
  lastChecked: z.iso.date().nullable(),
  version: z.int().positive(),
}).refine(s => s.status === "demo" || (s.sourceUrl !== null && s.lastChecked !== null),
  "Verified records require a source and check date")
  .refine(s => unique([...s.rules, ...s.exclusions].map(r => r.field)), "Duplicate rule")
  .refine(s => s.documents.length > 0 || s.id === "pm-poshan", "Missing document list")
  .refine(s => unique(s.documents.map(d => d.id)), "Duplicate document")
  .refine(s => s.documents.every(d => d.aboveTurnover === undefined) ||
    s.rules.some(r => r.field === "annualTurnover"), "Missing turnover rule");

export const catalogSchema = z.array(schemeSchema).min(1)
  .refine(rows => unique(rows.map(s => s.id)), "Duplicate scheme");

const yesNo = z.boolean().nullable();
export const answersSchema = z.strictObject({
  ...Object.fromEntries(flags.options.map(field => [field, yesNo.optional()])) as
    Record<z.infer<typeof flags>, z.ZodOptional<typeof yesNo>>,
  age: age.nullish(),
  monthlyIncome: money.nullish(),
  annualTurnover: money.nullish(),
}).refine(a => !(a.taxpayer && a.everTaxpayer === false), "Conflicting tax answers");

export const readinessSchema = z.partialRecord(items, yesNo);
export type Scheme = z.infer<typeof schemeSchema>;
export type Answers = z.infer<typeof answersSchema>;
export type Rule = Scheme["rules"][number];
