# SchemeSahayak owner checklist · Eight schemes

**Review date 28 December 2026 · Telugu approved; factual wording decisions pending**  
Compared with [main at f7a8be4](https://github.com/bharath0757/SchemeSahayak/tree/f7a8be43b15ec0227e5633fc51bf9aea0e995728). This review covers the eight standard records in the app. The owner separately approved publishing these unchanged screening records to preview and then production as revision 4. [Release evidence](evidence/final-release.md). That approval did not close individual source discrepancies or approve guides. The owner subsequently explicitly approved Telugu text for the eight published schemes and main interface. Telugu language sign-offs below are now checked; factual rule and guide decisions stay pending. [NTR Bharosa](evidence/ntr-bharosa.md) remains a separate draft.

**Scope** · 22 requirements, 9 exclusions, 11 document items, 15 next steps and 96 guide fields including 23 unavailable entries. The shared insurance review covers all 10 debit amounts.

## Decisions before publication

| Priority | What needs a decision | Evidence |
| --- | --- | --- |
| Hold · traders | The guide sends volunteers to [maandhan.in/vyapari](https://maandhan.in/vyapari). It returned **404**. Confirm a working route or restrict advice to the supported CSC route. | [S28] · [S31] |
| Hold · PM-SYM | The narrower ministry summary omits an additional restriction in two official briefs about receiving another government pension. An otherwise positive result could be wrong. Confirm which wording applies. The catalog PDF also returned 403. | [S23] · [S24] [S40] · [S45] [S48] |
| Hold · traders | The Board lists PM-KMY, broader pension exclusions and additional account and mobile requirements. The annual report omits some of these. Decide how to handle such cases before treating a match as reliable. | [S28] · [S29] [S31] |
| Hold · insurance | PMJJBY uses age nearer birthday at entry. A completed age of 50 can overstate eligibility. PMSBY also uses nearer birthday and ends at 70. Check the current prompts against the branch rules. | [S01] · [S06] [S49] |
| Hold · school meals | Check how the old NCLP classification maps to a child’s school today. Confirm the AP grievance number. | [S20] · [S22] [S46] |
| Check · senior health | The FAQ URL served an HTML portal here. Card creation and download are described as free in the official release, but the application fee field is blank. Review the recorded-age and switching cautions. | [S17] · [S18] |
| Check · travel and pensions | APSRTC links failed certificate checks. UMANG did not display the statement option here. Try the links on a phone without bypassing warnings. | [S27] · [S32] [S33] |
| Check · APY | Keep the special referral at 40. The birthday itself is the last joining day given in the PFRDA example. | [S14] |

## How to review

1. Use the scheme links below. Review the question, reason, checklist, application and benefit wording in **both** languages. Table IDs identify individual lines. Send corrections by ID.
2. Approve the scheme, guide and Telugu separately. For example, “APY rules approved, hold guide and Telugu, revise APY-A4.” Unmentioned lines stay pending. Do not put family information in notes.
3. An unchecked box means approval is pending. The app currently records each scheme as `verified` from its earlier source review, each guide as `draft`. The new catalog sets `teluguReviewRequired` to `false` for the eight approved schemes. NTR Bharosa remains `demo` with `teluguReviewRequired: true`. Original source-check dates are unchanged.

**Dates and evidence.** Rule, document and action rows use the scheme’s saved `lastChecked` of 2026-12-26. Linked guide sources and passbook references were recorded on 2026-12-27. Each source code opens the official reference. The [source register](#source-register) lists both the stored dates and the outcome of the 2026-12-28 recheck. A plus identifies extra corroboration or conflicting evidence, not a new app citation. Document references are mapped from the corresponding enrolment guidance because individual checklist items have no URL field. An unavailable field has no source ID or date. It does not imply zero fees, no deadline or no paperwork.

**Decision behavior.** A failed requirement or triggered exclusion takes priority. Unknown answers and explicit age referrals lead to more information. Missing papers do not change eligibility. A near-limit prompt is app guidance one completed year before the upper limit. It never establishes a closing date. Office directions and questions to ask are volunteer advice. All approval decisions include checking the wording, even where a source supports the underlying fact.

## Owner sign-off

- [APY · Atal Pension Yojana](#apy)
- [HEALTH · Ayushman Bharat PM-JAY · Vay Vandana 70+](#health)
- [MEAL · PM POSHAN · School meals](#meal)
- [SYM · Pradhan Mantri Shram Yogi Maan-dhan](#sym)
- [LIFE · Pradhan Mantri Jeevan Jyoti Bima Yojana](#life)
- [ACC · Pradhan Mantri Suraksha Bima Yojana](#acc)
- [BUS · Stree Shakti · APSRTC free travel](#bus)
- [TRADE · National Pension Scheme for Traders and Self Employed Persons](#trade)
- [Passbook and claims](#passbook-and-claims)
- [Source register](#source-register)

## APY

### Atal Pension Yojana · అటల్ పెన్షన్ యోజన

[apy v2](../data/schemes/apy.json) · Central · [S13] · [S37] · [S38] · 2026-12-26

**Review first.** Confirm the 40th-birthday wording and distinguish a pension amount from a contribution.

- [ ] APY · Approve requirements, exclusions, papers and actions
- [ ] APY · Approve guide, amounts and time limits
- [x] APY · Approve Telugu wording

#### Screening and reasons

| ID and item | English | తెలుగు · approved | Source and lastChecked |
| --- | --- | --- | --- |
| **APY-R1**<br>Age ≥ 18 and ≤ 40 | How old is this person in completed years?<br>**Reason** New applicants must be aged 18–40. | ఈ వ్యక్తి వయస్సు పూర్తయిన సంవత్సరాల్లో ఎంత?<br>**కారణం** కొత్తగా చేరేవారి వయస్సు 18–40 ఏళ్లు ఉండాలి. | [S14] · [S13]<br>2026-12-26 |
| **APY-R1a**<br>At 39 | Entry limit is 40. Confirm soon. | గరిష్ఠ ప్రవేశ వయస్సు 40 ఏళ్లు. త్వరగా నిర్ధారించండి. | [S14] · [S13]<br>2026-12-26 |
| **APY-R1b**<br>Refer at 40 | At 40, verify the joining day with the provider. APY accepts entry through the 40th birthday only. | 40 ఏళ్ల వయస్సులో చేరే రోజును బ్యాంకు లేదా తపాలా కార్యాలయంలో నిర్ధారించండి. ఏపీవైలో 40వ పుట్టినరోజు వరకు మాత్రమే చేరవచ్చు. | [S14] · [S13]<br>2026-12-26 |
| **APY-R2**<br>Require Yes | Are they an Indian citizen?<br>**Reason** Indian citizenship is required. | భారత పౌరులా?<br>**కారణం** భారత పౌరసత్వం అవసరం. | [S13]<br>2026-12-26 |
| **APY-R3**<br>Require Yes | Do they have a bank or post office savings account?<br>**Reason** A bank or post office savings account is required. | బ్యాంకు లేదా తపాలా కార్యాలయంలో పొదుపు ఖాతా ఉందా?<br>**కారణం** బ్యాంకు లేదా తపాలా కార్యాలయంలో పొదుపు ఖాతా అవసరం. | [S13]<br>2026-12-26 |
| **APY-R4**<br>Exclude if Yes | Have they ever paid income tax?<br>**Reason** Current and former income-tax payers cannot newly join APY. | గతంలో ఎప్పుడైనా ఆదాయపు పన్ను చెల్లించారా?<br>**కారణం** ప్రస్తుతం లేదా గతంలో ఆదాయపు పన్ను చెల్లించినవారు ఏపీవైలో కొత్తగా చేరలేరు. | [S13]<br>2026-12-26 |
| **APY-R5**<br>Exclude if Yes | Are they already enrolled in Atal Pension Yojana?<br>**Reason** Only one APY account is allowed. | ఇప్పటికే అటల్ పెన్షన్ యోజనలో చేరారా?<br>**కారణం** ఒక ఏపీవై ఖాతాకు మాత్రమే అనుమతి ఉంది. | [S14]<br>2026-12-26 |

#### Documents and next steps

| ID and item | English | తెలుగు · approved | Source and lastChecked |
| --- | --- | --- | --- |
| **APY-D1**<br>Document | APY registration form | ఏపీవై నమోదు దరఖాస్తు | [S13]<br>2026-12-26 |
| **APY-O**<br>Destination | Visit the participating bank or post office. | పథకంలో పాల్గొనే బ్యాంకు లేదా తపాలా కార్యాలయానికి వెళ్లండి. | [S13]<br>2026-12-26 |
| **APY-N1**<br>Step 1 | Collect and complete the APY form at your bank or post office. | మీ బ్యాంకు లేదా తపాలా కార్యాలయంలో ఏపీవై దరఖాస్తు తీసుకుని పూరించండి. | [S13]<br>2026-12-26 |
| **APY-N2**<br>Step 2 | Submit it at that branch or post office. | అదే శాఖలో లేదా తపాలా కార్యాలయంలో సమర్పించండి. | [S13]<br>2026-12-26 |

#### Application and benefit guide

| ID and item | English | తెలుగు · approved | Source and lastChecked |
| --- | --- | --- | --- |
| **APY-A1**<br>Apply · Online | Use the online eAPY account-opening link on the pension regulator’s APY page. | పెన్షన్ నియంత్రణ సంస్థ ఏపీవై పేజీలో ఈఏపీవై ఖాతా తెరిచే లింకు వాడండి. | [S13]<br>2026-12-27 |
| **APY-A2**<br>Apply · In person | Ask for an APY registration form at the bank or post office where you hold your savings account. Complete it and submit it there. | మీ పొదుపు ఖాతా ఉన్న బ్యాంకు లేదా తపాలా కార్యాలయంలో ఏపీవై నమోదు పత్రం అడిగి పూరించి అక్కడే ఇవ్వండి. | [S13]<br>2026-12-27 |
| **APY-A3**<br>Apply · Time limits | Join from age 18 through the 40th birthday. Contributions continue until 60. | 18 ఏళ్ల నుంచి 40వ పుట్టినరోజు వరకు చేరవచ్చు. 60 ఏళ్ల వరకు చందా చెల్లించాలి. | [S14] · [S13]<br>2026-12-27 |
| **APY-A4**<br>Apply · Documents | Take the APY registration form and confirm the savings account to use. | ఏపీవై నమోదు పత్రం తీసుకెళ్లి వాడే పొదుపు ఖాతా నిర్ధారించుకోండి. | [S13]<br>2026-12-27 |
| **APY-A5**<br>Apply · Cost | Choose a monthly pension between ₹1,000 and ₹5,000 in ₹1,000 steps. Confirm the required contribution for your entry age and choice. | ₹1,000 నుంచి ₹5,000 వరకు వెయ్యి రూపాయల చొప్పున నెలవారీ పెన్షన్ ఎంచుకోండి. చేరే వయసు, ఎంపిక ప్రకారం చెల్లించాల్సిన మొత్తం నిర్ధారించుకోండి. | [S13]<br>2026-12-27 |
| **APY-A6**<br>Apply · Status | Check activation and contribution credits in the APY mobile app or the account updates sent to the registered phone. | ఏపీవై మొబైల్ యాప్‌లో లేదా నమోదైన ఫోన్‌కు వచ్చే సమాచారంలో ఖాతా ప్రారంభం, చందా జమలను చూడండి. | [S15]<br>2026-12-27<br>+ [S14] |
| **APY-B1**<br>Benefit · Route | At 60, submit a request for the monthly pension to the bank or post office linked to your APY account. | 60 ఏళ్లకు మీ ఏపీవై ఖాతాకు సంబంధించిన బ్యాంకు లేదా తపాలా కార్యాలయంలో నెలవారీ పెన్షన్ కోసం అభ్యర్థన ఇవ్వండి. | [S16]<br>2026-12-27<br>+ [S14] |
| **APY-B2**<br>Benefit · Time limits | Request the pension on reaching 60. A separate filing deadline is unavailable in the reviewed FAQ. | 60 ఏళ్లు నిండాక పెన్షన్ కోరండి. పరిశీలించిన ప్రశ్నోత్తరాల్లో ప్రత్యేక గడువు అందుబాటులో లేదు. | [S16]<br>2026-12-27 |
| **APY-B3**<br>Benefit · Documents | Not available in the sources checked. | పరిశీలించిన ఆధారాల్లో సమాచారం అందుబాటులో లేదు. | Unavailable · no date |
| **APY-B4**<br>Benefit · Fees | Not available in the sources checked. | పరిశీలించిన ఆధారాల్లో సమాచారం అందుబాటులో లేదు. | Unavailable · no date |
| **APY-B5**<br>Benefit · Status | Not available in the sources checked. | పరిశీలించిన ఆధారాల్లో సమాచారం అందుబాటులో లేదు. | Unavailable · no date |
| **APY-H**<br>Helpline | Before joining · 1800-110-069. Existing subscribers · 1800-889-1030. | చేరే ముందు · 1800-110-069. ఇప్పటికే చేరిన వారికి · 1800-889-1030. | [S15]<br>2026-12-27 |

#### Lines to review closely

- **APY-R1** · The engine refers age 40 for confirmation. The published example ends on the birthday, not at the end of that year.
- **APY-R4** · New entry from 1 October 2022. Do not apply this to people who joined earlier.
- **APY-A5** · These are pension choices. The individual contribution is not calculated.
- **APY-A6** · Credit notifications supported. Activation and live app access were not tested.
- **APY-B2** · No distinct filing cutoff confirmed.

[Back to sign-off](#owner-sign-off) · [Source checks](#source-register)

## HEALTH

### Ayushman Bharat PM-JAY · Vay Vandana 70+ · ఆయుష్మాన్ భారత్ పీఎం-జే · వయ వందన 70+

[ayushman-70 v1](../data/schemes/ayushman-70.json) · Central · [S17] · 2026-12-26

**Review first.** Check the recorded age, the irreversible choice warning and the missing fee field. The direct NHA link returned HTML.

- [ ] HEALTH · Approve requirements, exclusions, papers and actions
- [ ] HEALTH · Approve guide, amounts and time limits
- [x] HEALTH · Approve Telugu wording

#### Screening and reasons

| ID and item | English | తెలుగు · approved | Source and lastChecked |
| --- | --- | --- | --- |
| **HEALTH-R1**<br>Age ≥ 70 | How old is this person in completed years?<br>**Reason** The recorded age must be at least 70. There is no income test. | ఈ వ్యక్తి వయస్సు పూర్తయిన సంవత్సరాల్లో ఎంత?<br>**కారణం** నమోదైన వయస్సు కనీసం 70 ఏళ్లు ఉండాలి. ఆదాయ పరిమితి లేదు. | [S17] · [S19]<br>2026-12-26 |
| **HEALTH-R2**<br>Require Yes | Are they an Indian citizen?<br>**Reason** Indian citizenship is required. | భారత పౌరులా?<br>**కారణం** భారత పౌరసత్వం అవసరం. | [S17] · [S19]<br>2026-12-26 |

#### Documents and next steps

| ID and item | English | తెలుగు · approved | Source and lastChecked |
| --- | --- | --- | --- |
| **HEALTH-D1**<br>Document | Aadhaar for official e-KYC only | అధికారిక ఈ-కేవైసీ కోసం మాత్రమే ఆధార్ | [S34] · [S17]<br>2026-12-26 |
| **HEALTH-O**<br>Destination | Ayushman portal or app | ఆయుష్మాన్ పోర్టల్ లేదా యాప్ | [S34] · [S17]<br>2026-12-26 |
| **HEALTH-N1**<br>Step 1 | Verify the age recorded on Aadhaar. Use the official Ayushman App or beneficiary.nha.gov.in for enrolment and e-KYC. | ఆధార్‌లో నమోదైన వయస్సును చూడండి. నమోదు, ఈ-కేవైసీ కోసం అధికారిక ఆయుష్మాన్ యాప్ లేదా beneficiary.nha.gov.in వాడండి. | [S34] · [S17]<br>2026-12-26 |
| **HEALTH-N2**<br>Step 2 | Confirm family coverage and existing government health benefits before switching. Some choices cannot be reversed. | మారే ముందు కుటుంబ కవరేజీ, ప్రస్తుత ప్రభుత్వ ఆరోగ్య ప్రయోజనాలను నిర్ధారించండి. కొన్ని ఎంపికలను తిరిగి మార్చలేరు. | [S34] · [S17]<br>2026-12-26 |

#### Application and benefit guide

| ID and item | English | తెలుగు · approved | Source and lastChecked |
| --- | --- | --- | --- |
| **HEALTH-A1**<br>Apply · Online | Use beneficiary.nha.gov.in or the Ayushman App. Complete Aadhaar e-KYC there. Before switching from another government health scheme, check whether the choice can be reversed. | beneficiary.nha.gov.in లేదా ఆయుష్మాన్ యాప్‌లో ఆధార్ ఈ-కేవైసీ పూర్తి చేయండి. మరో ప్రభుత్వ ఆరోగ్య పథకం నుంచి మారే ముందు తిరిగి మారవచ్చో లేదో తెలుసుకోండి. | [S34] · [S17]<br>2026-12-27<br>+ [S18] |
| **HEALTH-A2**<br>Apply · In person | Ask for card assistance at a Common Service Centre or a hospital on the PM-JAY panel. | కార్డు కోసం కామన్ సర్వీస్ సెంటర్‌లో లేదా పీఎం-జే జాబితాలోని ఆసుపత్రిలో సహాయం అడగండి. | [S18]<br>2026-12-27 |
| **HEALTH-A3**<br>Apply · Time limits | The senior route is available from age 70. The reviewed FAQ gives no closing date. | 70 ఏళ్ల నుంచి వృద్ధుల పథకంలో చేరవచ్చు. పరిశీలించిన ప్రశ్నోత్తరాల్లో ముగింపు తేదీ లేదు. | [S34] · [S17] · [S19]<br>2026-12-27<br>+ [S18] |
| **HEALTH-A4**<br>Apply · Documents | The senior enrolment FAQ lists Aadhaar only. Check the age recorded there. | వృద్ధుల నమోదు ప్రశ్నోత్తరాల్లో ఆధార్ మాత్రమే పేర్కొన్నారు. అందులో నమోదైన వయసు చూడండి. | [S34] · [S17]<br>2026-12-27 |
| **HEALTH-A5**<br>Apply · Cost | Not available in the sources checked. | పరిశీలించిన ఆధారాల్లో సమాచారం అందుబాటులో లేదు. | Unavailable · no date<br>+ [S18] |
| **HEALTH-A6**<br>Apply · Status | Check eligibility and card download availability at beneficiary.nha.gov.in. | beneficiary.nha.gov.in లో అర్హత, కార్డు డౌన్‌లోడ్ సదుపాయం చూడండి. | [S18]<br>2026-12-27 |
| **HEALTH-B1**<br>Benefit · Route | At a PM-JAY empanelled hospital, ask for help with identification and admission. Confirm that the proposed treatment is covered before proceeding. | పీఎం-జే జాబితాలోని ఆసుపత్రిలో గుర్తింపు, ప్రవేశం కోసం సహాయం అడగండి. ముందుగా ఆ చికిత్స పథకంలో ఉందో లేదో నిర్ధారించుకోండి. | [S19] · [S18]<br>2026-12-27 |
| **HEALTH-B2**<br>Benefit · Time limits | The senior FAQ says covered treatment can start on the day of enrolment without a waiting period. | వృద్ధుల ప్రశ్నోత్తరాల ప్రకారం నిరీక్షణ కాలం లేకుండా నమోదు రోజునే పథకం పరిధిలోని చికిత్స పొందవచ్చు. | [S17]<br>2026-12-27 |
| **HEALTH-B3**<br>Benefit · Documents | Have the Ayushman card available. Ask the hospital what else is needed for admission. | ఆయుష్మాన్ కార్డు సిద్ధంగా ఉంచండి. ప్రవేశానికి ఇంకా ఏమి కావాలో ఆసుపత్రిలో అడగండి. | [S18]<br>2026-12-27 |
| **HEALTH-B4**<br>Benefit · Fees | Covered care is cashless at participating hospitals. The family limit may be shared. This app does not calculate the available amount. | పాల్గొనే ఆసుపత్రుల్లో పథకం పరిధిలోని చికిత్స నగదు రహితం. కుటుంబ పరిమితిని సభ్యులు పంచుకోవాల్సి రావచ్చు. అందుబాటులో ఉన్న మొత్తాన్ని ఈ యాప్ లెక్కించదు. | [S34] · [S17] · [S18]<br>2026-12-27<br>+ [S19] |
| **HEALTH-B5**<br>Benefit · Status | Not available in the sources checked. | పరిశీలించిన ఆధారాల్లో సమాచారం అందుబాటులో లేదు. | Unavailable · no date |
| **HEALTH-H**<br>Helpline | PM-JAY questions, service requests and grievances · 14555. | పీఎం-జే సమాచారం, సేవలు, ఫిర్యాదులకు 14555. | [S18]<br>2026-12-27 |

#### Lines to review closely

- **HEALTH-R1** · Use the recorded age. S17 gives a date convention when Aadhaar shows only a birth year. The checker does not derive that date.
- **HEALTH-R2** · S19 supports citizenship. S17 mainly explains age and identity.
- **HEALTH-N2** · S17 describes the one-way switch. S34 alone does not support that warning.
- **HEALTH-A1** · Beneficiary portal opened. The app and the switching process were not tested.
- **HEALTH-A2** · Assistance channels supported. Actual availability at any given site is unknown.
- **HEALTH-A3** · S19 dates the launch. No closing date confirmed.
- **HEALTH-A5** · Gap. S18 says card creation and download are free. This field is empty. No statement here about unrelated fees.
- **HEALTH-B1** · Confirm the procedure locally. The sources do not establish every admission step.
- **HEALTH-B2** · S17 supports day-one access for covered services. Hospital approval is separate.
- **HEALTH-B3** · Practical advice. No complete admission checklist verified.
- **HEALTH-B4** · Cashless covered care does not guarantee approval of a particular procedure.

[Back to sign-off](#owner-sign-off) · [Source checks](#source-register)

## MEAL

### PM POSHAN · School meals · పీఎం పోషణ్ · పాఠశాల భోజనం

[pm-poshan v1](../data/schemes/pm-poshan.json) · Central · [S39] · 2026-12-26

**Review first.** Confirm how to handle former NCLP schools, special training centres and the AP grievance number.

- [ ] MEAL · Approve requirements, exclusions, papers and actions
- [ ] MEAL · Approve guide, amounts and time limits
- [x] MEAL · Approve Telugu wording

#### Screening and reasons

| ID and item | English | తెలుగు · approved | Source and lastChecked |
| --- | --- | --- | --- |
| **MEAL-R1**<br>Require Yes | Is this child enrolled in Balvatika (before Class 1) or Classes 1–8?<br>**Reason** The child must be enrolled in Balvatika (before Class 1) or Classes 1–8. | పిల్లలు బాలవాటికలో (ఒకటో తరగతికి ముందు) లేదా 1–8 తరగతుల్లో చేరారా?<br>**కారణం** పిల్లలు బాలవాటికలో (ఒకటో తరగతికి ముందు) లేదా 1–8 తరగతుల్లో చేరి ఉండాలి. | [S20]<br>2026-12-26 |
| **MEAL-R2**<br>Require Yes | Is this a government or government-aided school, or an NCLP school for Classes 1–5? For a special training centre choose Not sure.<br>**Reason** The school must be government or government-aided. NCLP schools are covered for Classes 1–5. | ఇది ప్రభుత్వ లేదా ప్రభుత్వ సహాయం పొందే పాఠశాలా, లేక 1–5 తరగతుల ఎన్‌సీఎల్‌పీ పాఠశాలా? ప్రత్యేక శిక్షణ కేంద్రమైతే తెలియదు అని ఎంచుకోండి.<br>**కారణం** ప్రభుత్వ లేదా ప్రభుత్వ సహాయం పొందే పాఠశాల కావాలి. ఎన్‌సీఎల్‌పీ పాఠశాలల్లో 1–5 తరగతులకు వర్తిస్తుంది. | [S20]<br>2026-12-26<br>+ [S46] |
| **MEAL-R3**<br>Require Yes | Does the child attend school?<br>**Reason** The child must attend school to receive the meal. | పిల్లలు పాఠశాలకు హాజరవుతున్నారా?<br>**కారణం** భోజనం పొందడానికి పిల్లలు పాఠశాలకు హాజరు కావాలి. | [S20]<br>2026-12-26 |

#### Documents and next steps

The checker contains no separate document items. Do not infer that the school will never need records.

| ID and item | English | తెలుగు · approved | Source and lastChecked |
| --- | --- | --- | --- |
| **MEAL-O**<br>Destination | School | పాఠశాల | [S20]<br>2026-12-26 |
| **MEAL-N1**<br>Step 1 | Ask the school about the cooked meal on school days and confirm the child's enrolment and attendance. | పాఠశాల పనిదినాల్లో వండిన భోజనం గురించి అడిగి పిల్లల నమోదు, హాజరు నిర్ధారించండి. | [S20]<br>2026-12-26 |

#### Application and benefit guide

| ID and item | English | తెలుగు · approved | Source and lastChecked |
| --- | --- | --- | --- |
| **MEAL-A1**<br>Apply · Online | Not available in the sources checked. | పరిశీలించిన ఆధారాల్లో సమాచారం అందుబాటులో లేదు. | Unavailable · no date |
| **MEAL-A2**<br>Apply · In person | Ask the school to check the child’s class, school type and attendance. A separate application procedure is unavailable in the reviewed guidelines. | పిల్లల తరగతి, పాఠశాల రకం, హాజరు గురించి పాఠశాలలో నిర్ధారించుకోండి. పరిశీలించిన మార్గదర్శకాల్లో ప్రత్యేక దరఖాస్తు విధానం లేదు. | [S20]<br>2026-12-27 |
| **MEAL-A3**<br>Apply · Time limits | Not available in the sources checked. | పరిశీలించిన ఆధారాల్లో సమాచారం అందుబాటులో లేదు. | Unavailable · no date |
| **MEAL-A4**<br>Apply · Documents | Not available in the sources checked. | పరిశీలించిన ఆధారాల్లో సమాచారం అందుబాటులో లేదు. | Unavailable · no date |
| **MEAL-A5**<br>Apply · Cost | Not available in the sources checked. | పరిశీలించిన ఆధారాల్లో సమాచారం అందుబాటులో లేదు. | Unavailable · no date |
| **MEAL-A6**<br>Apply · Status | Check with the school. Its School Management Committee monitors the meal programme. | పాఠశాలలో అడగండి. పాఠశాల యాజమాన్య కమిటీ భోజన పథకాన్ని పర్యవేక్షిస్తుంది. | [S21]<br>2026-12-27 |
| **MEAL-B1**<br>Benefit · Route | Check with the school about the hot cooked meal for eligible children on days they attend. For a special training centre, confirm local arrangements first. | హాజరైన రోజుల్లో అర్హులైన పిల్లలకు వండిన వేడి భోజనం గురించి పాఠశాలలో అడగండి. ప్రత్యేక శిక్షణ కేంద్రం అయితే ముందుగా స్థానిక ఏర్పాట్లు తెలుసుకోండి. | [S20]<br>2026-12-27 |
| **MEAL-B2**<br>Benefit · Time limits | Meals are for school days when the child attends. | పాఠశాల జరిగే రోజుల్లో హాజరైన పిల్లలకు భోజనం అందుతుంది. | [S20]<br>2026-12-27 |
| **MEAL-B3**<br>Benefit · Documents | Not available in the sources checked. | పరిశీలించిన ఆధారాల్లో సమాచారం అందుబాటులో లేదు. | Unavailable · no date |
| **MEAL-B4**<br>Benefit · Fees | The meal rules specify free meals for covered children aged 6–14 in Classes 1–8. Separate Balvatika fee details are unavailable here. | భోజన నిబంధనల ప్రకారం 1–8 తరగతుల్లోని అర్హులైన 6–14 ఏళ్ల పిల్లలకు భోజనం ఉచితం. బాలవాటికకు ప్రత్యేక రుసుము సమాచారం ఇక్కడ లేదు. | [S21]<br>2026-12-27 |
| **MEAL-B5**<br>Benefit · Status | Check with the school. Its School Management Committee monitors the meal programme. | పాఠశాలలో అడగండి. పాఠశాల యాజమాన్య కమిటీ భోజన పథకాన్ని పర్యవేక్షిస్తుంది. | [S21]<br>2026-12-27 |
| **MEAL-H**<br>Helpline | Andhra Pradesh school meal grievances · 14417. | ఆంధ్రప్రదేశ్ పాఠశాల భోజన ఫిర్యాదులకు 14417. | [S22]<br>2026-12-27 |

#### Lines to review closely

- **MEAL-R1** · The guidelines describe Bal Vatika in government or aided primary schools. The question does not separately check the primary-school qualifier.
- **MEAL-R2** · Hold. The guidelines list NCLP I–V, but S46 documents the merger. A special training centre is sent for confirmation. The combined answers cannot independently detect a class mismatch.
- **MEAL-A2** · Hold. The guidelines list NCLP I–V, but S46 documents the merger. A special training centre is sent for confirmation. The combined answers cannot independently detect a class mismatch.
- **MEAL-B1** · Confirm local classification. A special training centre is not treated as an automatic failure.
- **MEAL-B2** · School attendance and working days, not a calendar deadline.
- **MEAL-B4** · S21 gives an age range for the free-meal provision. The app checks school stage and attendance, without enforcing a 6–14 age rule.
- **MEAL-H** · Hold. Indexed contact text lists 14417, but the current browser text did not. Do not promise this route.

[Back to sign-off](#owner-sign-off) · [Source checks](#source-register)

## SYM

### Pradhan Mantri Shram Yogi Maan-dhan · ప్రధాన మంత్రి శ్రమ యోగి మాన్‌ధన్

[pm-sym v2](../data/schemes/pm-sym.json) · Central · [S40] · 2026-12-26

**Review first.** Resolve the other-government-pension exclusion and replace or confirm the inaccessible primary PDF. Recheck the UMANG route.

- [ ] SYM · Approve requirements, exclusions, papers and actions
- [ ] SYM · Approve guide, amounts and time limits
- [x] SYM · Approve Telugu wording

#### Screening and reasons

| ID and item | English | తెలుగు · approved | Source and lastChecked |
| --- | --- | --- | --- |
| **SYM-R1**<br>Age ≥ 18 and ≤ 40 | How old is this person in completed years?<br>**Reason** New applicants must be aged 18–40. | ఈ వ్యక్తి వయస్సు పూర్తయిన సంవత్సరాల్లో ఎంత?<br>**కారణం** కొత్తగా చేరేవారి వయస్సు 18–40 ఏళ్లు ఉండాలి. | [S35] · [S23] · [S26]<br>2026-12-26 |
| **SYM-R1a**<br>At 39 | Entry limit is 40. Confirm soon. | గరిష్ఠ ప్రవేశ వయస్సు 40 ఏళ్లు. త్వరగా నిర్ధారించండి. | [S35] · [S23] · [S26]<br>2026-12-26 |
| **SYM-R1b**<br>At 40 | At the entry limit of 40. Confirm with the provider now. | గరిష్ఠ ప్రవేశ వయస్సు 40 ఏళ్లు చేరారు. వెంటనే నిర్ధారించండి. | [S35] · [S23] · [S26]<br>2026-12-26 |
| **SYM-R2**<br>Require Yes | Do they work in the unorganised sector?<br>**Reason** The applicant must work in the unorganised sector. | అసంఘటిత రంగంలో పనిచేస్తున్నారా?<br>**కారణం** దరఖాస్తుదారు అసంఘటిత రంగంలో పని చేయాలి. | [S35] · [S23] · [S26]<br>2026-12-26 |
| **SYM-R3**<br>≤ ₹15,000 | What is their monthly income in rupees?<br>**Reason** Personal monthly income must be ₹15,000 or less. | వారి నెలవారీ ఆదాయం రూపాయల్లో ఎంత?<br>**కారణం** వ్యక్తిగత నెలవారీ ఆదాయం ₹15,000 మించకూడదు. | [S35] · [S23] · [S26]<br>2026-12-26 |
| **SYM-R4**<br>Exclude if Yes | Are they covered by EPFO, ESIC or NPS?<br>**Reason** EPFO, ESIC or NPS membership excludes new applicants. | ఈపీఎఫ్‌ఓ, ఈఎస్‌ఐసీ లేదా ఎన్‌పీఎస్ పరిధిలో ఉన్నారా?<br>**కారణం** ఈపీఎఫ్‌ఓ, ఈఎస్‌ఐసీ లేదా ఎన్‌పీఎస్ సభ్యులు కొత్తగా చేరలేరు. | [S23] · [S26]<br>2026-12-26<br>+ [S24] · [S45] · [S48] |
| **SYM-R5**<br>Exclude if Yes | Do they currently pay income tax?<br>**Reason** Current income-tax payers cannot enrol. | ప్రస్తుతం ఆదాయపు పన్ను చెల్లిస్తున్నారా?<br>**కారణం** ప్రస్తుతం ఆదాయపు పన్ను చెల్లించేవారు చేరలేరు. | [S23] · [S26]<br>2026-12-26 |

#### Documents and next steps

| ID and item | English | తెలుగు · approved | Source and lastChecked |
| --- | --- | --- | --- |
| **SYM-D1**<br>Document | Aadhaar card for the enrolment centre | నమోదు కేంద్రానికి ఆధార్ కార్డు | [S25] · [S24]<br>2026-12-26 |
| **SYM-D2**<br>Document | Savings or Jan Dhan account passbook | పొదుపు లేదా జన్ ధన్ ఖాతా పాస్‌బుక్ | [S25] · [S24]<br>2026-12-26 |
| **SYM-D3**<br>Document | Mobile phone for enrolment | నమోదుకు మొబైల్ ఫోన్ | [S25] · [S24]<br>2026-12-26 |
| **SYM-O**<br>Destination | Visit a Common Service Centre. | సమీపంలోని ఉమ్మడి సేవా కేంద్రానికి వెళ్లండి. | [S24]<br>2026-12-26 |
| **SYM-N1**<br>Step 1 | Visit a Common Service Centre with the listed items. | జాబితాలోని వస్తువులతో ఉమ్మడి సేవా కేంద్రానికి వెళ్లండి. | [S24]<br>2026-12-26 |
| **SYM-N2**<br>Step 2 | Ask the operator to check your contribution and help you enrol by self-certification. | మీరు చెల్లించాల్సిన మొత్తాన్ని తనిఖీ చేసి, స్వీయ ధృవీకరణతో నమోదు చేయడానికి సహాయం కోరండి. | [S25] · [S24]<br>2026-12-26<br>+ [S45] |

#### Application and benefit guide

| ID and item | English | తెలుగు · approved | Source and lastChecked |
| --- | --- | --- | --- |
| **SYM-A1**<br>Apply · Online | Open maandhan.in and choose PM-SYM for self-enrolment. | maandhan.in లో స్వయంగా నమోదుకు పీఎం-ఎస్‌వైఎం ఎంచుకోండి. | [S24]<br>2026-12-27 |
| **SYM-A2**<br>Apply · In person | Visit a Common Service Centre. Complete verification and registration, pay the first contribution in cash and sign the automatic deduction mandate. Collect the pension card. | సమీప కామన్ సర్వీస్ సెంటర్‌లో ధ్రువీకరణ, నమోదు పూర్తి చేయండి. మొదటి చందా నగదుగా చెల్లించి ఆటో డెబిట్ పత్రంపై సంతకం చేయండి. పెన్షన్ కార్డు తీసుకోండి. | [S24]<br>2026-12-27<br>+ [S45] |
| **SYM-A3**<br>Apply · Time limits | Entry age is 18–40. Confirm the joining date at the centre. | చేరే వయసు 18–40 ఏళ్లు. చేరే తేదీని కేంద్రంలో నిర్ధారించుకోండి. | [S35] · [S23]<br>2026-12-27 |
| **SYM-A4**<br>Apply · Documents | Take Aadhaar, a mobile phone and the savings or Jan Dhan account passbook to the centre. | ఆధార్, మొబైల్ ఫోన్, పొదుపు లేదా జన్ ధన్ ఖాతా పాస్‌బుక్ కేంద్రానికి తీసుకెళ్లండి. | [S25] · [S24]<br>2026-12-27<br>+ [S45] |
| **SYM-A5**<br>Apply · Cost | The worker contributes ₹55–₹200 monthly according to entry age. Confirm the amount at registration. | చేరే వయసును బట్టి కార్మికుడు నెలకు ₹55–₹200 చెల్లించాలి. నమోదు సమయంలో మొత్తం నిర్ధారించుకోండి. | [S35] · [S23]<br>2026-12-27 |
| **SYM-A6**<br>Apply · Status | On UMANG, open Maandhan and choose View Statement of Account to check contributions. | ఉమంగ్‌లో మాన్‌ధన్ తెరిచి వ్యూ స్టేట్‌మెంట్ ఆఫ్ అకౌంట్‌లో చందాలు చూడండి. | [S27]<br>2026-12-27 |
| **SYM-B1**<br>Benefit · Route | After regular contributions, the minimum pension is ₹3,000 a month from age 60. Ask the help desk how to start payment. If a contributor dies before 60, the spouse can ask about continuing or exiting. | క్రమంగా చందా చెల్లిస్తే 60 ఏళ్ల నుంచి నెలకు కనీస పెన్షన్ ₹3,000. చెల్లింపు ఎలా మొదలవుతుందో సహాయ కేంద్రంలో అడగండి. చందాదారు 60 ఏళ్లలోపు మరణిస్తే జీవిత భాగస్వామి కొనసాగించడం లేదా నిష్క్రమించడం గురించి అడగవచ్చు. | [S35] · [S23] · [S24]<br>2026-12-27 |
| **SYM-B2**<br>Benefit · Time limits | The pension starts at age 60 for qualifying subscribers. A separate filing deadline is unavailable in the reviewed source. | అర్హులైన చందాదారులకు 60 ఏళ్ల నుంచి పెన్షన్ మొదలవుతుంది. పరిశీలించిన ఆధారంలో ప్రత్యేక గడువు అందుబాటులో లేదు. | [S35] · [S23]<br>2026-12-27 |
| **SYM-B3**<br>Benefit · Documents | Not available in the sources checked. | పరిశీలించిన ఆధారాల్లో సమాచారం అందుబాటులో లేదు. | Unavailable · no date |
| **SYM-B4**<br>Benefit · Fees | Not available in the sources checked. | పరిశీలించిన ఆధారాల్లో సమాచారం అందుబాటులో లేదు. | Unavailable · no date |
| **SYM-B5**<br>Benefit · Status | Not available in the sources checked. | పరిశీలించిన ఆధారాల్లో సమాచారం అందుబాటులో లేదు. | Unavailable · no date |
| **SYM-H**<br>Helpline | PM-SYM customer care · 1800-267-6888. | పీఎం-ఎస్‌వైఎం సహాయం · 1800-267-6888. | [S24]<br>2026-12-27 |

#### Lines to review closely

- **SYM-R4** · Hold. S24, S45 and S48 also exclude other government pension benefits. S23 does not list that condition here. The checker only asks about the three named programmes.
- **SYM-N2** · Self-certification comes from S25. See S45 for the CSC process.
- **SYM-A1** · Homepage opened. No enrolment attempted.
- **SYM-A2** · See S45 for the signature instruction. S24 covers the cash first payment and debit option.
- **SYM-A4** · S24 also mentions IFSC. S25 supports bringing the passbook. No account details are entered here.
- **SYM-A5** · Worker share only. No individual debit is calculated.
- **SYM-A6** · Hold. An indexed UMANG entry lists this service for both pensions. The interactive page did not show the service during the recheck.
- **SYM-B1** · Spouse continuation or exit is conditional. Confirm the process with the provider.
- **SYM-B2** · No separate filing date confirmed.

[Back to sign-off](#owner-sign-off) · [Source checks](#source-register)

## LIFE

### Pradhan Mantri Jeevan Jyoti Bima Yojana · ప్రధాన మంత్రి జీవన్ జ్యోతి బీమా యోజన

[pmjjby v2](../data/schemes/pmjjby.json) · Central · [S02] · 2026-12-26

**Review first.** Review the nearer-birthday condition around 50, the non-accidental waiting period and the difference between filing and processing times.

- [ ] LIFE · Approve requirements, exclusions, papers and actions
- [ ] LIFE · Approve guide, amounts and time limits
- [x] LIFE · Approve Telugu wording

#### Screening and reasons

| ID and item | English | తెలుగు · approved | Source and lastChecked |
| --- | --- | --- | --- |
| **LIFE-R1**<br>Age ≥ 18 and ≤ 50 | How old is this person in completed years?<br>**Reason** New applicants must be aged 18–50. | ఈ వ్యక్తి వయస్సు పూర్తయిన సంవత్సరాల్లో ఎంత?<br>**కారణం** కొత్తగా చేరేవారి వయస్సు 18–50 ఏళ్లు ఉండాలి. | [S01]<br>2026-12-26 |
| **LIFE-R1a**<br>At 49 | Entry limit is 50. Confirm soon. | గరిష్ఠ ప్రవేశ వయస్సు 50 ఏళ్లు. త్వరగా నిర్ధారించండి. | [S01]<br>2026-12-26 |
| **LIFE-R1b**<br>At 50 | At the entry limit of 50. Confirm with the provider now. | గరిష్ఠ ప్రవేశ వయస్సు 50 ఏళ్లు చేరారు. వెంటనే నిర్ధారించండి. | [S01]<br>2026-12-26 |
| **LIFE-R2**<br>Require Yes | Do they have an individual account at a participating bank or post office?<br>**Reason** An individual account at a participating bank or post office is required. | పథకంలో పాల్గొనే బ్యాంకు లేదా తపాలా కార్యాలయంలో వ్యక్తిగత ఖాతా ఉందా?<br>**కారణం** పథకంలో పాల్గొనే బ్యాంకు లేదా తపాలా కార్యాలయంలో వ్యక్తిగత ఖాతా అవసరం. | [S01]<br>2026-12-26<br>+ [S02] |
| **LIFE-R3**<br>Require Yes | Would they agree to automatic insurance premium deductions?<br>**Reason** Enrolment requires consent to automatic premium deductions. | బీమా ప్రీమియం ఖాతా నుంచి ఆటోమేటిక్‌గా తీసుకోవడానికి అంగీకరిస్తారా?<br>**కారణం** ప్రీమియం ఆటోమేటిక్‌గా తీసుకోవడానికి అంగీకరిస్తేనే నమోదు సాధ్యం. | [S01]<br>2026-12-26 |
| **LIFE-R4**<br>Exclude if Yes | Do they already have PMJJBY life insurance?<br>**Reason** Only one PMJJBY enrolment per person is allowed. | ఇప్పటికే పీఎంజేజేబీవై జీవిత బీమా ఉందా?<br>**కారణం** ఒక వ్యక్తికి ఒక పీఎంజేజేబీవై నమోదు మాత్రమే అనుమతిస్తారు. | [S01]<br>2026-12-26 |

#### Documents and next steps

| ID and item | English | తెలుగు · approved | Source and lastChecked |
| --- | --- | --- | --- |
| **LIFE-D1**<br>Document | PMJJBY enrolment and consent form | పీఎంజేజేబీవై నమోదు మరియు సమ్మతి పత్రం | [S01]<br>2026-12-26 |
| **LIFE-O**<br>Destination | Visit the participating bank or post office. | పథకంలో పాల్గొనే బ్యాంకు లేదా తపాలా కార్యాలయానికి వెళ్లండి. | [S01]<br>2026-12-26 |
| **LIFE-N1**<br>Step 1 | Ask your participating bank or post office for the enrolment form. | పథకంలో పాల్గొనే మీ బ్యాంకు లేదా తపాలా కార్యాలయంలో నమోదు పత్రం అడగండి. | [S01]<br>2026-12-26 |
| **LIFE-N2**<br>Step 2 | Check the premium and cover dates before signing the debit authorisation. | ఖాతా నుంచి డబ్బు తీసుకోవడానికి అనుమతి ఇచ్చే ముందు ప్రీమియం, బీమా వర్తించే తేదీలను తనిఖీ చేయండి. | [S01]<br>2026-12-26 |

#### Application and claim guide

| ID and item | English | తెలుగు · approved | Source and lastChecked |
| --- | --- | --- | --- |
| **LIFE-A1**<br>Apply · Online | Check your bank’s website for PMJJBY enrolment. Choose one account only. | మీ బ్యాంకు వెబ్‌సైట్‌లో పీఎంజేజేబీవై నమోదు సదుపాయం ఉందో చూడండి. ఒక ఖాతానే ఎంచుకోండి. | [S11] · [S01]<br>2026-12-27 |
| **LIFE-A2**<br>Apply · In person | At the participating bank or post office, check the premium and cover dates before agreeing to automatic deductions. | పాల్గొనే బ్యాంకు లేదా తపాలా కార్యాలయంలో ప్రీమియం, బీమా కాలం తెలుసుకున్నాకే స్వయంచాలకంగా డబ్బు తీసేందుకు అంగీకరించండి. | [S01]<br>2026-12-27 |
| **LIFE-A3**<br>Apply · Time limits | The policy year runs from 1 June to 31 May. Check renewal by 31 May. A 30-day waiting period applies to non-accidental death on joining or rejoining. | బీమా సంవత్సరం జూన్ 1 నుంచి మే 31 వరకు. మే 31 లోపు పునరుద్ధరణ పరిశీలించండి. చేరినప్పుడు లేదా మళ్లీ చేరినప్పుడు ప్రమాదం వల్ల కాని మరణానికి 30 రోజుల నిరీక్షణ కాలం ఉంటుంది. | [S01] · [S04]<br>2026-12-27<br>+ [S08] |
| **LIFE-A4**<br>Apply · Documents | Ask for the PMJJBY enrolment and auto-debit consent form. | పీఎంజేజేబీవై నమోదు, ఆటో డెబిట్ సమ్మతి పత్రం అడగండి. | [S01]<br>2026-12-27 |
| **LIFE-A5**<br>Apply · Premium | Annual renewal is ₹436. For a first enrolment, June–August costs ₹436, September–November ₹342, December–February ₹228 and March–May ₹114. | ఏటా పునరుద్ధరణకు ₹436. తొలిసారి చేరితే జూన్–ఆగస్టు ₹436, సెప్టెంబర్–నవంబర్ ₹342, డిసెంబర్–ఫిబ్రవరి ₹228, మార్చి–మే ₹114. | [S02]<br>2026-12-27<br>+ [S01] · [S43] |
| **LIFE-A6**<br>Apply · Status | Ask the participating branch to confirm enrolment, insurer and cover dates. A debit alone cannot confirm cover. | నమోదు, బీమా సంస్థ, బీమా కాలాన్ని సంబంధిత శాఖలో నిర్ధారించుకోండి. డబ్బు కట్ అయినంత మాత్రాన బీమా ఉందని చెప్పలేం. | [S01]<br>2026-12-27 |
| **LIFE-B1**<br>Claim · Route | Contact the bank or post office holding the enrolled account. The nominee should submit the PMJJBY claim form there. For a minor nominee, ask about the appointee. If there is no surviving nominee, ask about the legal-heir process. | నమోదైన ఖాతా ఉన్న బ్యాంకు లేదా తపాలా కార్యాలయాన్ని సంప్రదించండి. నామినీ అక్కడ పీఎంజేజేబీవై క్లెయిమ్ పత్రం ఇవ్వాలి. నామినీ మైనర్ అయితే నియమిత వ్యక్తి గురించి, జీవించి ఉన్న నామినీ లేకుంటే చట్టబద్ధ వారసుల ప్రక్రియ గురించి అడగండి. | [S09] · [S03]<br>2026-12-27<br>+ [S04] |
| **LIFE-B2**<br>Claim · Time limits | Submit preferably within 30 days of death. If more time has passed, still ask the branch about filing. | మరణించిన తేదీ నుంచి వీలైతే 30 రోజుల్లో సమర్పించండి. ఇంకా ఎక్కువ సమయం గడిచినా దరఖాస్తు గురించి శాఖలో అడగండి. | [S03] · [S08]<br>2026-12-27<br>+ [S04] |
| **LIFE-B3**<br>Claim · Documents | Take proof of death, claimant ID, account proof and the signed discharge receipt. For death within 30 days of joining or rejoining, provide proof of accidental death. Check the form for succession documents. | మరణ ధ్రువీకరణ, క్లెయిమ్ చేసే వారి గుర్తింపు, ఖాతా రుజువు, సంతకం చేసిన చెల్లింపు రసీదు తీసుకెళ్లండి. చేరిన లేదా మళ్లీ చేరిన 30 రోజుల్లో మరణిస్తే ప్రమాద మరణానికి రుజువు ఇవ్వండి. వారసత్వ పత్రాల కోసం ఫారం చూడండి. | [S03]<br>2026-12-27<br>+ [S01] |
| **LIFE-B4**<br>Claim · Fees | Not available in the sources checked. | పరిశీలించిన ఆధారాల్లో సమాచారం అందుబాటులో లేదు. | Unavailable · no date |
| **LIFE-B5**<br>Claim · Status | Ask the branch when it forwarded the claim and which insurer is processing it. A public tracking link is unavailable in the reviewed guidance. | క్లెయిమ్‌ను ఎప్పుడు పంపారో, ఏ బీమా సంస్థ పరిశీలిస్తోందో శాఖలో అడగండి. పరిశీలించిన మార్గదర్శకాల్లో స్థితి చూసే లింకు అందుబాటులో లేదు. | [S09]<br>2026-12-27<br>+ [S04] |
| **LIFE-H**<br>Helpline | Jan Suraksha national helpline · 1800-180-1111 or 1800-110-001. | జన్ సురక్ష జాతీయ సహాయం · 1800-180-1111 లేదా 1800-110-001. | [S10]<br>2026-12-27 |
| **LIFE-F**<br>Download | Official claim form · PDF | అధికారిక క్లెయిమ్ పత్రం · పీడీఎఫ్ | [S03]<br>2026-12-27 |

#### Lines to review closely

- **LIFE-R1** · Hold. S01 uses age nearer birthday for the upper limit. Completed years alone can produce a different answer at 50. The warning does not force confirmation.
- **LIFE-R2** · Individual holders can include eligible joint-account holders. Do not interpret this as sole ownership.
- **LIFE-A1** · S11 describes a bank website route. Availability varies by bank.
- **LIFE-A3** · Waiting applies to non-accidental death. Review the historical change separately below.
- **LIFE-A5** · First-entry bands differ from annual renewal. See also S01 and S43.
- **LIFE-A6** · Branch confirmation is a precaution. No policy was looked up.
- **LIFE-B2** · A preference measured from death, not a hard rejection deadline. See the processing note below.
- **LIFE-B3** · The checklist on the form covers joining and rejoining. Ask the insurer which proof fits the circumstances.
- **LIFE-B5** · Suggested question only. Public tracking was not confirmed. See S04 and S09 on different processing guidance.
- **LIFE-H** · Both numbers displayed. No call placed.
- **LIFE-F** · See the complete official form for acceptable evidence and conditional attachments.

[Back to sign-off](#owner-sign-off) · [Source checks](#source-register)

## ACC

### Pradhan Mantri Suraksha Bima Yojana · ప్రధాన మంత్రి సురక్ష బీమా యోజన

[pmsby v2](../data/schemes/pmsby.json) · Central · [S41] · 2026-12-26

**Review first.** Review the age-70 referral, qualifying permanent losses and the preferred filing time from the accident.

- [ ] ACC · Approve requirements, exclusions, papers and actions
- [ ] ACC · Approve guide, amounts and time limits
- [x] ACC · Approve Telugu wording

#### Screening and reasons

| ID and item | English | తెలుగు · approved | Source and lastChecked |
| --- | --- | --- | --- |
| **ACC-R1**<br>Age ≥ 18 and ≤ 70 | How old is this person in completed years?<br>**Reason** New applicants must be aged 18–70. | ఈ వ్యక్తి వయస్సు పూర్తయిన సంవత్సరాల్లో ఎంత?<br>**కారణం** కొత్తగా చేరేవారి వయస్సు 18–70 ఏళ్లు ఉండాలి. | [S05] · [S06]<br>2026-12-26 |
| **ACC-R1a**<br>At 69 | Entry limit is 70. Confirm soon. | గరిష్ఠ ప్రవేశ వయస్సు 70 ఏళ్లు. త్వరగా నిర్ధారించండి. | [S05] · [S06]<br>2026-12-26 |
| **ACC-R1b**<br>Refer at 70 | At 70, ask the provider to confirm the cover end date. The FAQ also ends cover at this age. | 70 ఏళ్ల వయస్సులో బీమా ముగిసే రోజును నిర్ధారించండి. అధికారిక ప్రశ్నోత్తరాల ప్రకారం ఈ వయస్సులోనే బీమా ముగుస్తుంది. | [S05] · [S06]<br>2026-12-26 |
| **ACC-R2**<br>Require Yes | Do they have an individual account at a participating bank or post office?<br>**Reason** An individual account at a participating bank or post office is required. | పథకంలో పాల్గొనే బ్యాంకు లేదా తపాలా కార్యాలయంలో వ్యక్తిగత ఖాతా ఉందా?<br>**కారణం** పథకంలో పాల్గొనే బ్యాంకు లేదా తపాలా కార్యాలయంలో వ్యక్తిగత ఖాతా అవసరం. | [S05]<br>2026-12-26<br>+ [S06] |
| **ACC-R3**<br>Require Yes | Would they agree to automatic insurance premium deductions?<br>**Reason** Enrolment requires consent to automatic premium deductions. | బీమా ప్రీమియం ఖాతా నుంచి ఆటోమేటిక్‌గా తీసుకోవడానికి అంగీకరిస్తారా?<br>**కారణం** ప్రీమియం ఆటోమేటిక్‌గా తీసుకోవడానికి అంగీకరిస్తేనే నమోదు సాధ్యం. | [S05]<br>2026-12-26 |
| **ACC-R4**<br>Exclude if Yes | Do they already have PMSBY accident insurance?<br>**Reason** Only one PMSBY enrolment per person is allowed. | ఇప్పటికే పీఎంఎస్‌బీవై ప్రమాద బీమా ఉందా?<br>**కారణం** ఒక వ్యక్తికి ఒక పీఎంఎస్‌బీవై నమోదు మాత్రమే అనుమతిస్తారు. | [S05]<br>2026-12-26 |

#### Documents and next steps

| ID and item | English | తెలుగు · approved | Source and lastChecked |
| --- | --- | --- | --- |
| **ACC-D1**<br>Document | PMSBY enrolment and consent form | పీఎంఎస్‌బీవై నమోదు మరియు సమ్మతి పత్రం | [S05]<br>2026-12-26 |
| **ACC-O**<br>Destination | Visit the participating bank or post office. | పథకంలో పాల్గొనే బ్యాంకు లేదా తపాలా కార్యాలయానికి వెళ్లండి. | [S05]<br>2026-12-26 |
| **ACC-N1**<br>Step 1 | Ask your participating bank or post office for the enrolment form. | పథకంలో పాల్గొనే మీ బ్యాంకు లేదా తపాలా కార్యాలయంలో నమోదు పత్రం అడగండి. | [S05]<br>2026-12-26 |
| **ACC-N2**<br>Step 2 | Check the premium and cover dates before signing the debit authorisation. | ఖాతా నుంచి డబ్బు తీసుకోవడానికి అనుమతి ఇచ్చే ముందు ప్రీమియం, బీమా వర్తించే తేదీలను తనిఖీ చేయండి. | [S05]<br>2026-12-26 |

#### Application and claim guide

| ID and item | English | తెలుగు · approved | Source and lastChecked |
| --- | --- | --- | --- |
| **ACC-A1**<br>Apply · Online | Look for PMSBY in your bank’s internet banking service. Use one account only. | మీ బ్యాంకు ఇంటర్నెట్ బ్యాంకింగ్‌లో పీఎంఎస్‌బీవై ఎంపిక చూడండి. ఒక ఖాతానే వాడండి. | [S12] · [S05]<br>2026-12-27 |
| **ACC-A2**<br>Apply · In person | At the participating bank or post office, check the premium and cover dates before agreeing to automatic deductions. | పాల్గొనే బ్యాంకు లేదా తపాలా కార్యాలయంలో ప్రీమియం, బీమా కాలం తెలుసుకున్నాకే స్వయంచాలకంగా డబ్బు తీసేందుకు అంగీకరించండి. | [S05]<br>2026-12-27 |
| **ACC-A3**<br>Apply · Time limits | The policy year runs from 1 June to 31 May. Ask about renewal by 31 May or the terms for joining later. | బీమా సంవత్సరం జూన్ 1 నుంచి మే 31 వరకు. మే 31 లోపు పునరుద్ధరణ గురించి లేదా ఆలస్యంగా చేరే నిబంధనల గురించి అడగండి. | [S05]<br>2026-12-27 |
| **ACC-A4**<br>Apply · Documents | Ask for the PMSBY enrolment and auto-debit consent form. | పీఎంఎస్‌బీవై నమోదు, ఆటో డెబిట్ సమ్మతి పత్రం అడగండి. | [S05]<br>2026-12-27 |
| **ACC-A5**<br>Apply · Premium | The annual premium is ₹20 per person. | ఒక్కొక్కరికి ఏడాది ప్రీమియం ₹20. | [S06]<br>2026-12-27 |
| **ACC-A6**<br>Apply · Status | Ask the participating branch to confirm enrolment, insurer and cover dates. A debit alone cannot confirm cover. | నమోదు, బీమా సంస్థ, బీమా కాలాన్ని సంబంధిత శాఖలో నిర్ధారించుకోండి. డబ్బు కట్ అయినంత మాత్రాన బీమా ఉందని చెప్పలేం. | [S05]<br>2026-12-27 |
| **ACC-B1**<br>Claim · Route | Contact the bank or post office holding the enrolled account. For permanent disability from an accident, the insured person files the PMSBY form. For accidental death, the nominee files. Ask about an appointee or legal heir if needed. | నమోదైన ఖాతా ఉన్న బ్యాంకు లేదా తపాలా కార్యాలయాన్ని సంప్రదించండి. ప్రమాదం వల్ల శాశ్వత వైకల్యం వస్తే బీమా ఉన్న వ్యక్తి, ప్రమాద మరణమైతే నామినీ పీఎంఎస్‌బీవై పత్రం ఇవ్వాలి. అవసరమైతే నియమిత వ్యక్తి లేదా చట్టబద్ధ వారసుల గురించి అడగండి. | [S09] · [S07]<br>2026-12-27<br>+ [S06] |
| **ACC-B2**<br>Claim · Time limits | Submit preferably within 30 days of the accident. If more time has passed, still ask the branch about filing. | ప్రమాదం జరిగిన తేదీ నుంచి వీలైతే 30 రోజుల్లో సమర్పించండి. ఇంకా ఎక్కువ సమయం గడిచినా దరఖాస్తు గురించి శాఖలో అడగండి. | [S07] · [S08]<br>2026-12-27<br>+ [S04] |
| **ACC-B3**<br>Claim · Documents | Take proof of accidental death or permanent disability caused by the accident, claimant ID, account proof and signed discharge receipt. Check the form for any nominee death or legal-heir proof needed. | ప్రమాద మరణం లేదా ప్రమాదం వల్ల శాశ్వత వైకల్యానికి రుజువు, క్లెయిమ్ చేసే వారి గుర్తింపు, ఖాతా రుజువు, సంతకం చేసిన చెల్లింపు రసీదు తీసుకెళ్లండి. నామినీ మరణం లేదా వారసత్వ రుజువుల కోసం ఫారం చూడండి. | [S07]<br>2026-12-27<br>+ [S06] |
| **ACC-B4**<br>Claim · Fees | Not available in the sources checked. | పరిశీలించిన ఆధారాల్లో సమాచారం అందుబాటులో లేదు. | Unavailable · no date |
| **ACC-B5**<br>Claim · Status | Ask the branch when it forwarded the claim and which insurer is processing it. A public tracking link is unavailable in the reviewed guidance. | క్లెయిమ్‌ను ఎప్పుడు పంపారో, ఏ బీమా సంస్థ పరిశీలిస్తోందో శాఖలో అడగండి. పరిశీలించిన మార్గదర్శకాల్లో స్థితి చూసే లింకు అందుబాటులో లేదు. | [S09]<br>2026-12-27<br>+ [S04] |
| **ACC-H**<br>Helpline | Jan Suraksha national helpline · 1800-180-1111 or 1800-110-001. | జన్ సురక్ష జాతీయ సహాయం · 1800-180-1111 లేదా 1800-110-001. | [S10]<br>2026-12-27 |
| **ACC-F**<br>Download | Official claim form · PDF | అధికారిక క్లెయిమ్ పత్రం · పీడీఎఫ్ | [S07]<br>2026-12-27 |

#### Lines to review closely

- **ACC-R1** · The rules use age nearer birthday and also end cover at 70. The app sends 70 for confirmation. Check actual dates near the boundary.
- **ACC-R2** · Individual holders can include eligible joint-account holders. Do not interpret this as sole ownership.
- **ACC-A1** · Only where the bank offers this option.
- **ACC-A6** · Branch confirmation is a precaution. No policy was looked up.
- **ACC-B1** · S06 describes particular irrecoverable losses. Permanent disability alone does not prove entitlement.
- **ACC-B2** · A preference measured from the accident, not a hard rejection deadline or a date measured from a later death.
- **ACC-B3** · Use the full form to decide the required accident and disability evidence.
- **ACC-B5** · Suggested question only. Public tracking was not confirmed. See S04 and S09 on different processing guidance.
- **ACC-H** · Both numbers displayed. No call placed.
- **ACC-F** · See the complete official form for acceptable evidence and conditional attachments.

[Back to sign-off](#owner-sign-off) · [Source checks](#source-register)

## BUS

### Stree Shakti · APSRTC free travel · స్త్రీ శక్తి · ఏపీఎస్‌ఆర్టీసీ ఉచిత ప్రయాణం

[stree-shakti v1](../data/schemes/stree-shakti.json) · Andhra Pradesh · [S32] · 2026-12-26

**Review first.** Recheck both APSRTC links on a phone. The indexed text supports the routes, but a certificate error blocked both live pages here.

- [ ] BUS · Approve requirements, exclusions, papers and actions
- [ ] BUS · Approve guide, amounts and time limits
- [x] BUS · Approve Telugu wording

#### Screening and reasons

| ID and item | English | తెలుగు · approved | Source and lastChecked |
| --- | --- | --- | --- |
| **BUS-R1**<br>Require Yes | Is this person domiciled in Andhra Pradesh?<br>**Reason** Andhra Pradesh domicile is required. | ఈ వ్యక్తికి ఆంధ్రప్రదేశ్‌లో శాశ్వత నివాసం ఉందా?<br>**కారణం** ఆంధ్రప్రదేశ్‌లో శాశ్వత నివాసం ఉండాలి. | [S32]<br>2026-12-26 |
| **BUS-R2**<br>Require Yes | Does the passenger belong to a group covered by Stree Shakti (girls, women or transgender citizens)?<br>**Reason** APSRTC covers girls, women and transgender citizens on eligible services. | ప్రయాణికులు స్త్రీ శక్తి వర్తించే వర్గానికి (బాలికలు, మహిళలు లేదా ట్రాన్స్‌జెండర్ పౌరులు) చెందుతారా?<br>**కారణం** అర్హమైన ఏపీఎస్‌ఆర్టీసీ సర్వీసుల్లో బాలికలు, మహిళలు, ట్రాన్స్‌జెండర్ పౌరులకు వర్తిస్తుంది. | [S32]<br>2026-12-26 |

#### Documents and next steps

| ID and item | English | తెలుగు · approved | Source and lastChecked |
| --- | --- | --- | --- |
| **BUS-D1**<br>Document | Valid ID proof for travel | ప్రయాణానికి చెల్లుబాటు అయ్యే గుర్తింపు పత్రం | [S32]<br>2026-12-26 |
| **BUS-O**<br>Destination | APSRTC bus service | ఏపీఎస్‌ఆర్టీసీ బస్సు సేవ | [S32]<br>2026-12-26 |
| **BUS-N1**<br>Step 1 | Carry valid ID. Check for Pallevelugu, Ultra Pallevelugu, City Ordinary, Metro Express or Express service. | చెల్లుబాటు అయ్యే గుర్తింపు పత్రం తీసుకెళ్లండి. పల్లెవెలుగు, అల్ట్రా పల్లెవెలుగు, సిటీ ఆర్డినరీ, మెట్రో ఎక్స్‌ప్రెస్ లేదా ఎక్స్‌ప్రెస్ సర్వీసు అని నిర్ధారించండి. | [S32]<br>2026-12-26 |
| **BUS-N2**<br>Step 2 | Non-stop, interstate, contract carriage, chartered services and package tours are excluded. Enclave routes are allowed. | నాన్‌స్టాప్, అంతర్రాష్ట్ర, కాంట్రాక్ట్ క్యారేజ్, చార్టర్డ్ సర్వీసులు, ప్యాకేజీ టూర్లకు వర్తించదు. ఎన్‌క్లేవ్ మార్గాల్లో వర్తిస్తుంది. | [S32]<br>2026-12-26 |

#### Application and benefit guide

| ID and item | English | తెలుగు · approved | Source and lastChecked |
| --- | --- | --- | --- |
| **BUS-A1**<br>Apply · Online | Not available in the sources checked. | పరిశీలించిన ఆధారాల్లో సమాచారం అందుబాటులో లేదు. | Unavailable · no date |
| **BUS-A2**<br>Apply · In person | Check the service type with APSRTC before boarding. A separate enrolment procedure is unavailable on its coverage page. | ఎక్కే ముందు బస్సు రకాన్ని ఏపీఎస్‌ఆర్టీసీ వద్ద నిర్ధారించండి. పథకం పేజీలో ప్రత్యేక నమోదు విధానం అందుబాటులో లేదు. | [S32]<br>2026-12-27 |
| **BUS-A3**<br>Apply · Time limits | Not available in the sources checked. | పరిశీలించిన ఆధారాల్లో సమాచారం అందుబాటులో లేదు. | Unavailable · no date |
| **BUS-A4**<br>Apply · Documents | Carry valid identification for travel. The coverage page does not list specific ID types. | ప్రయాణానికి చెల్లుబాటు అయ్యే గుర్తింపు పత్రం తీసుకెళ్లండి. పథకం పేజీలో నిర్దిష్ట గుర్తింపు పత్రాల జాబితా లేదు. | [S32]<br>2026-12-27 |
| **BUS-A5**<br>Apply · Cost | Not available in the sources checked. | పరిశీలించిన ఆధారాల్లో సమాచారం అందుబాటులో లేదు. | Unavailable · no date |
| **BUS-A6**<br>Apply · Status | Not available in the sources checked. | పరిశీలించిన ఆధారాల్లో సమాచారం అందుబాటులో లేదు. | Unavailable · no date |
| **BUS-B1**<br>Benefit · Route | Check for Pallevelugu, Ultra Pallevelugu, City Ordinary, Metro Express or Express. Non-stop, interstate, contract, chartered and package tours are excluded. Enclave routes are permitted. | పల్లెవెలుగు, అల్ట్రా పల్లెవెలుగు, సిటీ ఆర్డినరీ, మెట్రో ఎక్స్‌ప్రెస్ లేదా ఎక్స్‌ప్రెస్ బస్సు ఎంచుకోండి. నాన్‌స్టాప్, అంతర్రాష్ట్ర, కాంట్రాక్ట్, చార్టర్డ్, ప్యాకేజీ టూర్ సర్వీసులకు వర్తించదు. ఎన్‌క్లేవ్ మార్గాల్లో అనుమతి ఉంది. | [S32]<br>2026-12-27 |
| **BUS-B2**<br>Benefit · Time limits | APSRTC lists a launch on 15 August 2025. A closing date is unavailable on the coverage page. | ఏపీఎస్‌ఆర్టీసీ ప్రకారం 2025 ఆగస్టు 15న ప్రారంభమైంది. పథకం పేజీలో ముగింపు తేదీ అందుబాటులో లేదు. | [S32]<br>2026-12-27 |
| **BUS-B3**<br>Benefit · Documents | Carry valid identification for travel. The coverage page does not list specific ID types. | ప్రయాణానికి చెల్లుబాటు అయ్యే గుర్తింపు పత్రం తీసుకెళ్లండి. పథకం పేజీలో నిర్దిష్ట గుర్తింపు పత్రాల జాబితా లేదు. | [S32]<br>2026-12-27 |
| **BUS-B4**<br>Benefit · Fees | Eligible passengers travel free on qualifying services. | అర్హత ఉన్న ప్రయాణికులకు పథకం వర్తించే బస్సుల్లో ప్రయాణం ఉచితం. | [S32]<br>2026-12-27 |
| **BUS-B5**<br>Benefit · Status | Not available in the sources checked. | పరిశీలించిన ఆధారాల్లో సమాచారం అందుబాటులో లేదు. | Unavailable · no date |
| **BUS-H**<br>Helpline | APSRTC passenger grievances · 0866-2570005. | ఏపీఎస్‌ఆర్టీసీ ప్రయాణికుల ఫిర్యాదులకు 0866-2570005. | [S33]<br>2026-12-27 |

#### Lines to review closely

- **BUS-R2** · The decision checks the person. A particular service or route can still be excluded.
- **BUS-A4** · Valid ID is mentioned. Exact accepted types remain unconfirmed.
- **BUS-B2** · Launch date supported in the indexed page. No closing date verified.
- **BUS-B3** · Valid ID is mentioned. Exact accepted types remain unconfirmed.
- **BUS-H** · Published number found. Live browser certificate error and no test call.

[Back to sign-off](#owner-sign-off) · [Source checks](#source-register)

## TRADE

### National Pension Scheme for Traders and Self Employed Persons · వ్యాపారులు మరియు స్వయం ఉపాధి పొందేవారి జాతీయ పెన్షన్ పథకం

[traders-pension v2](../data/schemes/traders-pension.json) · Central · [S28] · [S29] · 2026-12-26

**Review first.** Confirm PM-KMY, other government-contributed plans, the account requirement and the extra documents listed by the Board.

- [ ] TRADE · Approve requirements, exclusions, papers and actions
- [ ] TRADE · Approve guide, amounts and time limits
- [x] TRADE · Approve Telugu wording

#### Screening and reasons

| ID and item | English | తెలుగు · approved | Source and lastChecked |
| --- | --- | --- | --- |
| **TRADE-R1**<br>Age ≥ 18 and ≤ 40 | How old is this person in completed years?<br>**Reason** New applicants must be aged 18–40. | ఈ వ్యక్తి వయస్సు పూర్తయిన సంవత్సరాల్లో ఎంత?<br>**కారణం** కొత్తగా చేరేవారి వయస్సు 18–40 ఏళ్లు ఉండాలి. | [S36] · [S28]<br>2026-12-26 |
| **TRADE-R1a**<br>At 39 | Entry limit is 40. Confirm soon. | గరిష్ఠ ప్రవేశ వయస్సు 40 ఏళ్లు. త్వరగా నిర్ధారించండి. | [S36] · [S28]<br>2026-12-26 |
| **TRADE-R1b**<br>At 40 | At the entry limit of 40. Confirm with the provider now. | గరిష్ఠ ప్రవేశ వయస్సు 40 ఏళ్లు చేరారు. వెంటనే నిర్ధారించండి. | [S36] · [S28]<br>2026-12-26 |
| **TRADE-R2**<br>Require Yes | Are they a shopkeeper, retail trader or self-employed?<br>**Reason** The applicant must be a shopkeeper, retail trader or self-employed person. | దుకాణం నడుపుతున్నారా, చిల్లర వ్యాపారం చేస్తున్నారా లేదా స్వయం ఉపాధి పొందుతున్నారా?<br>**కారణం** దరఖాస్తుదారు దుకాణదారు, చిల్లర వ్యాపారి లేదా స్వయం ఉపాధి పొందే వ్యక్తి అయి ఉండాలి. | [S36] · [S28]<br>2026-12-26 |
| **TRADE-R3**<br>≤ ₹1,50,00,000 | What is their annual business turnover in rupees?<br>**Reason** Annual turnover must not exceed ₹1.5 crore. | వార్షిక వ్యాపార టర్నోవర్ రూపాయల్లో ఎంత?<br>**కారణం** వార్షిక టర్నోవర్ ₹1.5 కోట్లు మించకూడదు. | [S36] · [S29]<br>2026-12-26 |
| **TRADE-R4**<br>Exclude if Yes | Are they covered by EPFO, ESIC or NPS?<br>**Reason** EPFO, ESIC or NPS membership excludes new applicants. | ఈపీఎఫ్‌ఓ, ఈఎస్‌ఐసీ లేదా ఎన్‌పీఎస్ పరిధిలో ఉన్నారా?<br>**కారణం** ఈపీఎఫ్‌ఓ, ఈఎస్‌ఐసీ లేదా ఎన్‌పీఎస్ సభ్యులు కొత్తగా చేరలేరు. | [S29]<br>2026-12-26<br>+ [S31] |
| **TRADE-R5**<br>Exclude if Yes | Do they currently pay income tax?<br>**Reason** Current income-tax payers cannot enrol. | ప్రస్తుతం ఆదాయపు పన్ను చెల్లిస్తున్నారా?<br>**కారణం** ప్రస్తుతం ఆదాయపు పన్ను చెల్లించేవారు చేరలేరు. | [S29]<br>2026-12-26 |
| **TRADE-R6**<br>Exclude if Yes | Are they already enrolled in PM-SYM?<br>**Reason** PM-SYM members cannot join this scheme. | ఇప్పటికే పీఎం శ్రమ యోగి మాన్‌ధన్‌లో చేరారా?<br>**కారణం** పీఎం శ్రమ యోగి మాన్‌ధన్ సభ్యులు ఈ పథకంలో చేరలేరు. | [S29]<br>2026-12-26<br>+ [S31] |
| **TRADE-X**<br>Guide warning | One source also lists PM-KMY membership as an exclusion. Check with the centre before applying. | ఒక ఆధారంలో పీఎం-కేఎంవై సభ్యత్వాన్ని కూడా అనర్హతగా పేర్కొన్నారు. దరఖాస్తుకు ముందు కేంద్రంలో నిర్ధారించుకోండి. | [S31] · [S29]<br>2026-12-27 |

#### Documents and next steps

| ID and item | English | తెలుగు · approved | Source and lastChecked |
| --- | --- | --- | --- |
| **TRADE-D1**<br>Document | Aadhaar card for the enrolment centre | నమోదు కేంద్రానికి ఆధార్ కార్డు | [S28]<br>2026-12-26 |
| **TRADE-D2**<br>Document | Savings or Jan Dhan account passbook | పొదుపు లేదా జన్ ధన్ ఖాతా పాస్‌బుక్ | [S28]<br>2026-12-26<br>+ [S31] |
| **TRADE-D3**<br>Document | GSTIN for enrolment | నమోదుకు జీఎస్‌టీఐఎన్ | [S28]<br>2026-12-26 |
| **TRADE-D3a**<br>Turnover unknown | Check turnover first. Needed above ₹40 lakh. | ముందుగా టర్నోవర్ తనిఖీ చేయండి. ₹40 లక్షలు దాటితే అవసరం. | [S28]<br>2026-12-26 |
| **TRADE-D3b**<br>Sheet condition | Bring GSTIN if annual turnover exceeds ₹40 lakh. | వార్షిక టర్నోవర్ ₹40 లక్షలకు మించితే జీఎస్‌టీఐఎన్ తీసుకెళ్లండి. | [S28]<br>2026-12-26 |
| **TRADE-O**<br>Destination | Visit a Common Service Centre. | సమీపంలోని ఉమ్మడి సేవా కేంద్రానికి వెళ్లండి. | [S28] · [S31] · [S29]<br>2026-12-26 |
| **TRADE-N1**<br>Step 1 | Visit a Common Service Centre with the listed items. | జాబితాలోని వస్తువులతో ఉమ్మడి సేవా కేంద్రానికి వెళ్లండి. | [S28]<br>2026-12-26 |
| **TRADE-N2**<br>Step 2 | Ask the operator to check your contribution and help you enrol by self-certification. | మీరు చెల్లించాల్సిన మొత్తాన్ని తనిఖీ చేసి, స్వీయ ధృవీకరణతో నమోదు చేయడానికి సహాయం కోరండి. | [S28]<br>2026-12-26 |

#### Application and benefit guide

| ID and item | English | తెలుగు · approved | Source and lastChecked |
| --- | --- | --- | --- |
| **TRADE-A1**<br>Apply · Online | Use Maandhan self-enrolment for traders at maandhan.in/vyapari. | వ్యాపారుల స్వీయ నమోదు కోసం maandhan.in/vyapari వాడండి. | [S28]<br>2026-12-27<br>+ [S31] |
| **TRADE-A2**<br>Apply · In person | Visit a Common Service Centre for self-certified enrolment. If already in PM-KMY, check first. One government guide lists that exclusion, while the ministry report omits it. This checker does not test it. | స్వీయ ధ్రువీకరణతో నమోదుకు కామన్ సర్వీస్ సెంటర్‌కు వెళ్లండి. పీఎం-కేఎంవై సభ్యులైతే ముందే అడగండి. ఒక ప్రభుత్వ మార్గదర్శకంలో ఈ మినహాయింపు ఉంది, మంత్రిత్వ శాఖ నివేదికలో లేదు. ఈ యాప్ దాన్ని పరీక్షించదు. | [S28] · [S31] · [S29]<br>2026-12-27 |
| **TRADE-A3**<br>Apply · Time limits | Entry age is 18–40. Confirm the joining date at the centre. | చేరే వయసు 18–40 ఏళ్లు. చేరే తేదీని కేంద్రంలో నిర్ధారించుకోండి. | [S36] · [S28]<br>2026-12-27 |
| **TRADE-A4**<br>Apply · Documents | Take Aadhaar and a savings or Jan Dhan passbook. GSTIN is required above ₹40 lakh turnover. | ఆధార్, పొదుపు లేదా జన్ ధన్ పాస్‌బుక్ తీసుకెళ్లండి. టర్నోవర్ ₹40 లక్షలకు మించితే జీఎస్‌టీఐఎన్ అవసరం. | [S28]<br>2026-12-27<br>+ [S31] |
| **TRADE-A5**<br>Apply · Cost | Enrolment is free. The monthly contribution is ₹55–₹200 depending on entry age. | నమోదు ఉచితం. చేరే వయసును బట్టి నెలకు ₹55–₹200 చందా చెల్లించాలి. | [S28] · [S30]<br>2026-12-27 |
| **TRADE-A6**<br>Apply · Status | On UMANG, open Maandhan and choose View Statement of Account to check contributions. | ఉమంగ్‌లో మాన్‌ధన్ తెరిచి వ్యూ స్టేట్‌మెంట్ ఆఫ్ అకౌంట్‌లో చందాలు చూడండి. | [S27]<br>2026-12-27 |
| **TRADE-B1**<br>Benefit · Route | The minimum monthly pension is ₹3,000 from age 60 for qualifying contributors. Ask the State Labour Department about starting payment. | అర్హులైన చందాదారులకు 60 ఏళ్ల నుంచి కనీస నెలవారీ పెన్షన్ ₹3,000. చెల్లింపు ప్రారంభం గురించి రాష్ట్ర కార్మిక శాఖలో అడగండి. | [S36] · [S28] · [S31]<br>2026-12-27 |
| **TRADE-B2**<br>Benefit · Time limits | The pension starts at age 60 for qualifying subscribers. A separate filing deadline is unavailable in the reviewed source. | అర్హులైన చందాదారులకు 60 ఏళ్ల నుంచి పెన్షన్ మొదలవుతుంది. పరిశీలించిన ఆధారంలో ప్రత్యేక గడువు అందుబాటులో లేదు. | [S36] · [S28]<br>2026-12-27 |
| **TRADE-B3**<br>Benefit · Documents | Not available in the sources checked. | పరిశీలించిన ఆధారాల్లో సమాచారం అందుబాటులో లేదు. | Unavailable · no date |
| **TRADE-B4**<br>Benefit · Fees | Not available in the sources checked. | పరిశీలించిన ఆధారాల్లో సమాచారం అందుబాటులో లేదు. | Unavailable · no date |
| **TRADE-B5**<br>Benefit · Status | Not available in the sources checked. | పరిశీలించిన ఆధారాల్లో సమాచారం అందుబాటులో లేదు. | Unavailable · no date |
| **TRADE-H**<br>Helpline | Maandhan help · 1800-267-6888 or 14434. | మాన్‌ధన్ సహాయం · 1800-267-6888 లేదా 14434. | [S31]<br>2026-12-27 |

#### Lines to review closely

- **TRADE-R4** · S31 has broader central pension wording. The checker tests EPFO, ESIC and NPS only.
- **TRADE-R6** · Hold. S31 also names PM-KMY. S29 omits it. The warning in the guide does not change the decision.
- **TRADE-X** · This warning does not exclude the applicant.
- **TRADE-D2** · S31 also lists a mobile phone and IFSC, and mentions an account in the applicant’s own name. The checker treats the passbook as evidence only.
- **TRADE-D3** · Required by the checklist only above ₹40 lakh. At exactly ₹40 lakh it is omitted. Unknown turnover leaves it conditional.
- **TRADE-N2** · S28 supports self-certification. Confirm the individual amount at the centre.
- **TRADE-A1** · Hold. The printed /vyapari address returned HTTP 404. S28 is historical. The Maandhan homepage alone does not establish a working self-enrolment path.
- **TRADE-A2** · The conflicting exclusions need a provider decision. Do not infer that omission permits PM-KMY membership.
- **TRADE-A4** · S31 also lists a mobile phone and IFSC, and mentions an account in the applicant’s own name. The checker treats the passbook as evidence only.
- **TRADE-A5** · S28 distinguishes enrolment from the subscription. S30 gives the range.
- **TRADE-A6** · Hold. An indexed UMANG entry lists this service for both pensions. The interactive page did not show the service during the recheck.
- **TRADE-B1** · State Labour Department is a contact. A complete procedure for starting payment was not established.
- **TRADE-B2** · No separate filing date confirmed.

[Back to sign-off](#owner-sign-off) · [Source checks](#source-register)

## Passbook and claims

These lines belong to LIFE and ACC above. The OTP and PIN warning also applies to every other guide. Review them with both insurance guides. The premium dates below describe matching logic, not proof of payment or coverage. The official sources do not validate the app’s matching heuristic.

- [ ] Approve current and historical premium schedules and the limits of matching
- [ ] Approve claim guidance and shared safety text
- [x] Approve shared Telugu wording

**Filing and processing are different.** [S03] and [S07] prefer submission within 30 days, measured from death for PMJJBY or the accident for PMSBY. Neither statement here treats day 31 as automatic rejection. The poster [S09] gives up to 30 days each for forwarding and processing. The 2025–26 report [S04] describes seven days for forwarding and seven after receipt for settlement. These are institutional timelines. The app does not promise either schedule. Confirm current practice with the provider.

| ID | English | తెలుగు · approved | Evidence and lastChecked |
| --- | --- | --- | --- |
| **P1** | Before the June 2022 revision, annual PMJJBY was ₹330 and PMSBY ₹12. From September 2018 the old PMJJBY joining rates were ₹258 (Sep–Nov), ₹172 (Dec–Feb) and ₹86 (Mar–May). Ask about the request date if the debit was later. | జూన్ 2022 మార్పుకు ముందు వార్షిక పీఎంజేజేబీవై ₹330, పీఎంఎస్‌బీవై ₹12. సెప్టెంబర్ 2018 నుంచి పాత పీఎంజేజేబీవై చేరిక రుసుములు ₹258 (సెప్టెంబర్–నవంబర్), ₹172 (డిసెంబర్–ఫిబ్రవరి), ₹86 (మార్చి–మే). డెబిట్ ఆలస్యమైతే దరఖాస్తు తేదీ అడగండి. | [S43] · [S44]<br>2026-12-27 |
| **P2** | Both renew annually for 1 June–31 May. May debits can be renewals. Account closure or insufficient funds can stop cover. Confirm any gap and reinstatement. Check age limits with the branch (PMJJBY ends at 55, PMSBY at 70, age nearest birthday). | రెండింటికీ జూన్ 1 నుంచి మే 31 వరకు ఏటా పునరుద్ధరణ ఉంటుంది. మే డెబిట్ పునరుద్ధరణ కావచ్చు. ఖాతా మూసినా, నిల్వ చాలకున్నా బీమా ఆగవచ్చు. విరామం, పునఃప్రారంభం అడగండి. సమీప పుట్టినరోజు వయసు ప్రకారం పీఎంజేజేబీవై 55కి, పీఎంఎస్‌బీవై 70కి ముగుస్తాయి. శాఖలో నిర్ధారించండి. | [S01] · [S42] · [S06]<br>2026-12-27 |
| **P3** | PMJJBY changed from 45 to 30 days on 1 June 2021 for non-accidental death after joining or rejoining. Accidental death is excepted. PMSBY starts on premium debit for new or returning members. Confirm the event date with the insurer. | పీఎంజేజేబీవైలో చేరిన లేదా తిరిగి చేరిన తర్వాత ప్రమాదేతర మరణానికి 2021 జూన్ 1 నుంచి 45 రోజుల గడువు 30 రోజులకు తగ్గింది. ప్రమాద మరణానికి ఈ గడువు లేదు. పీఎంఎస్‌బీవైలో కొత్త లేదా తిరిగి చేరిన సభ్యులకు ప్రీమియం డెబిట్ రోజున బీమా మొదలవుతుంది. సంఘటన తేదీని బీమా సంస్థతో నిర్ధారించండి. | [S01] · [S04] · [S06] · [S42]<br>2026-12-27 |
| **P4** | After a death or accidental injury, contact the enrolled bank or post office now. You can ask about a claim even without a debit. | మరణం లేదా ప్రమాద గాయం జరిగితే నమోదు చేసిన బ్యాంకు లేదా తపాలా కార్యాలయాన్ని వెంటనే సంప్రదించండి. డెబిట్ కనిపించకపోయినా క్లెయిమ్ గురించి అడగవచ్చు. | [S03] · [S07] · [S09]<br>2026-12-27 |
| **P5** | Ask the branch to confirm the scheme, insurer, active dates, renewals and nominee. Check both accounts for duplicate deductions. Each scheme allows only one account per person. | పథకం, బీమా సంస్థ, అమలులో ఉన్న తేదీలు, పునరుద్ధరణలు, నామినీని శాఖలో నిర్ధారించండి. రెండు ఖాతాల్లో మళ్లీ కోత పడిందేమో చూడండి. ఒక్కో పథకానికి వ్యక్తికి ఒక ఖాతా మాత్రమే. | [S01] · [S42]<br>2026-12-27 |
| **P6** | A matching debit can be unrelated. Amount and date cannot confirm insurance. Never enter account numbers. | సరిపోలిన డెబిట్ వేరే చెల్లింపు కావచ్చు. మొత్తం, తేదీతో బీమా నిర్ధారణ కాదు. ఖాతా సంఖ్యలు నమోదు చేయవద్దు. | App advice · no policy date |
| **P7** | Possible cover found. Confirm with your bank. | బీమా ఉండవచ్చు. మీ బ్యాంకుతో నిర్ధారించుకోండి. | App advice · no policy date |
| **P8** | Ask the bank for the consent record and how to dispute the debit promptly. Do not assume enrolment. | వెంటనే బ్యాంకులో అనుమతి రికార్డు అడగండి. డెబిట్‌పై ఫిర్యాదు విధానం తెలుసుకోండి. నమోదు జరిగిందని భావించవద్దు. | App advice · no policy date |
| **P9** | This may be a different payment. Ask the branch to trace insurance separately. | ఇది వేరే చెల్లింపు కావచ్చు. బీమా వివరాలను విడిగా పరిశీలించమని శాఖను అడగండి. | App advice · no policy date |
| **P10** | No debit here does not rule out insurance. Check other accounts and ask the branch. | ఇక్కడ డెబిట్ కనిపించకపోయినా బీమా ఉండవచ్చు. ఇతర ఖాతాలు చూసి శాఖలో అడగండి. | App advice · no policy date |
| **P11** | Date unclear. Ask which policy year this payment was for. | తేదీ స్పష్టంగా లేదు. ఏ బీమా సంవత్సరానికి చెల్లించారో అడగండి. | App advice · no policy date |
| **P12** | The amount and month do not fit the reviewed schedule. Ask the bank to check the request and debit dates. | మొత్తం, నెల పరిశీలించిన పట్టికకు సరిపోలలేదు. అభ్యర్థన, డెబిట్ తేదీలు బ్యాంకులో అడగండి. | App advice · no policy date |
| **P13** | Older premium clue. Ask about cover on the event date and later renewals. | పాత ప్రీమియం సూచన. సంఘటన రోజున బీమా, తరువాతి పునరుద్ధరణల గురించి అడగండి. | App advice · no policy date |
| **P14** | Private notes only. Ask before printing. This card does not prove cover. | ఇవి వ్యక్తిగత గమనికలు. ముద్రించే ముందు అనుమతి అడగండి. ఇది బీమా రుజువు కాదు. | App advice · no policy date |
| **P15** | Never share an OTP or PIN. Give documents only to the official provider. | ఓటీపీ లేదా పిన్ ఎవరితోనూ పంచుకోవద్దు. పత్రాలు అధికారిక సేవా సంస్థకు మాత్రమే ఇవ్వండి. | App advice · no policy date |
| **P16** | This app cannot confirm insurance cover or decide a claim. | ఈ యాప్ బీమా ఉన్నట్లు నిర్ధారించదు, క్లెయిమ్‌పై నిర్ణయం తీసుకోదు. | App advice · no policy date |
| **P17** | Already enrolled? A new-entry result does not decide an existing claim. | ఇప్పటికే చేరారా? కొత్త నమోదు ఫలితం ప్రస్తుత క్లెయిమ్‌ను నిర్ణయించదు. | App advice · no policy date |

**Historical amount check.** The first month in the code is a schedule marker. Annual debits may be considered one month early. Partial first-year rates use the three-month windows shown. At the May 2022 transition the code allows both annual schedules as clues. Unknown dates, old rates, later debits and payments entered without consent must be checked with the bank. The app cannot identify the insurer or verify a lapse from these observations.

| Match | Scheme | Amount | English window | తెలుగు · approved | Evidence and lastChecked |
| --- | --- | ---: | --- | --- | --- |
| M1 | PMJJBY | ₹436 | Annual · 2022-06 onward | వార్షికం · 2022-06 నుంచి | [S01] · [S43]<br>2026-12-27 |
| M2 | PMSBY | ₹20 | Annual · 2022-06 onward | వార్షికం · 2022-06 నుంచి | [S42] · [S43]<br>2026-12-27 |
| M3 | PMJJBY | ₹342 | Sep–Nov · 2022-06 onward | సెప్టెంబర్–నవంబర్ · 2022-06 నుంచి | [S01] · [S43]<br>2026-12-27 |
| M4 | PMJJBY | ₹228 | Dec–Feb · 2022-06 onward | డిసెంబర్–ఫిబ్రవరి · 2022-06 నుంచి | [S01] · [S43]<br>2026-12-27 |
| M5 | PMJJBY | ₹114 | Mar–May · 2022-06 onward | మార్చి–మే · 2022-06 నుంచి | [S01] · [S43]<br>2026-12-27 |
| M6 | PMJJBY | ₹330 | Annual · 2015-06 to 2022-05 | వార్షికం · 2015-06 నుంచి 2022-05 వరకు | [S43] · [S47]<br>2026-12-27 |
| M7 | PMSBY | ₹12 | Annual · 2015-06 to 2022-05 | వార్షికం · 2015-06 నుంచి 2022-05 వరకు | [S43] · [S47]<br>2026-12-27 |
| M8 | PMJJBY | ₹258 | Sep–Nov · 2018-09 to 2022-05 | సెప్టెంబర్–నవంబర్ · 2018-09 నుంచి 2022-05 వరకు | [S44] · [S43]<br>2026-12-27 |
| M9 | PMJJBY | ₹172 | Dec–Feb · 2018-09 to 2022-05 | డిసెంబర్–ఫిబ్రవరి · 2018-09 నుంచి 2022-05 వరకు | [S44] · [S43]<br>2026-12-27 |
| M10 | PMJJBY | ₹86 | Mar–May · 2018-09 to 2022-05 | మార్చి–మే · 2018-09 నుంచి 2022-05 వరకు | [S44] · [S43]<br>2026-12-27 |

Window captions summarize the code for this checklist. The app shows the bilingual premium text in LIFE-A5, ACC-A5 and P1. S47 is an extra check on the 2015 launch. The labels do not determine the correct premium for a particular account.

## Source register

All 44 distinct URLs in the eight records, guide book and passbook list were checked on **2026-12-28**, including different page fragments and query strings. S45–S50 are supplementary official checks. Browser results are specific to this session. HTTP 200 means a response arrived. It does not prove the document is current. Some sources were readable through indexed copies when direct access failed. No calls, claims, sign-ins or applications were made.

**Other addresses in the instructions** · On 2026-12-28 [Maandhan](https://maandhan.in/) and the [PM-JAY beneficiary portal](https://beneficiary.nha.gov.in/) opened. The Maandhan homepage displayed 18002676888 and 14434. [Trader self-enrolment](https://maandhan.in/vyapari) returned 404. No alternative route has been substituted.

**Date key** · C = scheme record, G = guide source, P = passbook source. The lastChecked column reproduces the stored values. The effective column reports stored dates, scoped to the cited change. A dash means no effective date is saved. Launch dates and other dates found in review notes do not change the app.

| Source | lastChecked | Effective | Browser | Recheck on 2026-12-28 |
| --- | --- | --- | --- | --- |
| [S01 · Jan Suraksha · PMJJBY rules](https://jansuraksha.gov.in/Files/PMJJBY/ENGLISH/Rules.pdf#page=1)<br>life | G 2026-12-27<br>P 2026-12-27 | 2022-06-01 | 200 PDF | Read §§2–9. One participating account, consent, entry and ending ages, rates, renewal, lapse and lien. Age uses the nearer birthday at the upper bound. See S08 for the 2022 forms. |
| [S02 · Financial Services · PMJJBY](https://financialservices.gov.in/pmjjby)<br>lifeRates | C 2026-12-26<br>G 2026-12-27 | 2022-06-01 | 200 HTML | Department FAQ and indexed text support annual and first-entry rates. S01 confirms all four bands. S43 dates the annual change. |
| [S03 · Jan Suraksha · life claim form](https://jansuraksha.gov.in/Files/PMJJBY/English/ClaimForm.pdf#page=1)<br>lifeClaim | G 2026-12-27<br>P 2026-12-27 | 2022-06-01 | 200 PDF | PDF delivered. Read the English form at S50, a differently capitalised URL. Check the actual download before printing. See claimant, evidence and discharge sections. |
| [S04 · Financial Services · 2025–26 report p.36](https://financialservices.gov.in/sites/default/files/2026-05/DFS-ANNUAL-REPORT-ENGLISH-2025-26.pdf#page=36)<br>lifeWait | G 2026-12-27<br>P 2026-12-27 | 2021-06-01 | 200 PDF | Read the insurance changes. Non-accidental waiting time fell from 45 to 30 days on 1 June 2021. The processing guidance differs from S09. |
| [S05 · Jan Suraksha · PMSBY rules](https://jansuraksha.gov.in/Files/PMSBY/English/Rules.pdf?hl=en-GB#page=1)<br>accident | G 2026-12-27 | 2022-06-01 | 200 PDF | PDF delivered with the language parameter. Read rules at S49. Confirm the downloaded edition. See eligibility, policy period, consent, lapse and termination. |
| [S06 · Jan Suraksha · PMSBY FAQ p.2](https://jansuraksha.gov.in/Files/PMSBY/ENGLISH/FAQ.pdf#page=2)<br>accidentFAQ | G 2026-12-27 | — | 200 PDF | Read premium, late entry, renewed participation, exclusions and termination. The FAQ covers specified permanent losses only. |
| [S07 · Jan Suraksha · accident claim form](https://jansuraksha.gov.in/Files/PMSBY/English/ClaimForm.pdf?v=1#page=1)<br>accidentClaim | G 2026-12-27<br>P 2026-12-27 | 2022-06-01 | 200 PDF | Read the filing preference, claimant, evidence list and discharge receipt. Check the event type. See S08 for the revision date. |
| [S08 · Financial Services · amendment p.3](https://jansuraksha.gov.in/Files/PMSBY/English/Amendment%20of%20rules%20PMJJBY.pdf#page=3)<br>formDate | G 2026-12-27 | 2022-06-01 | 200 PDF | Letter dates the revised forms to 1 June 2022. It does not by itself establish the start of every eligibility rule. |
| [S09 · Jan Suraksha · claims poster](https://jansuraksha.gov.in/Files/Publicity/English/Poster.pdf#page=1)<br>bankClaim | G 2026-12-27 | — | 200 PDF | Use for the branch route only. Its processing periods conflict with S04. Do not reuse it as the current premium or time standard. |
| [S10 · Jan Suraksha · contacts](https://jansuraksha.gov.in/ContactUs.aspx)<br>janHelp | G 2026-12-27 | — | 200 HTML | Both national toll-free numbers displayed. No test calls made. |
| [S11 · PIB · insurance overview p.2](https://static.pib.gov.in/WriteReadData/specificdocs/documents/2022/may/doc202251154901.pdf#page=2)<br>lifeDigital | G 2026-12-27 | — | 200 PDF | Bank website and branch enrolment supported. Earlier premium information predates the June 2022 change. Use S01 and S43 for rates. |
| [S12 · PIB · social security p.5](https://static.pib.gov.in/WriteReadData/specificdocs/documents/2025/may/doc202558551401.pdf#page=5)<br>accidentDigital | G 2026-12-27 | — | 200 PDF | Online PMSBY through the bank’s net banking channel. Actual availability depends on the bank. |
| [S13 · PFRDA · APY](https://pfrda.org.in/en/web/pfrda/schemes/atal-pension-yojana-apy)<br>apy, apyTax | C 2026-12-26<br>G 2026-12-27 | 2022-10-01 · tax only | 200 HTML | Read eligibility, form, branch, eAPY, pension bands and tax change. Only the tax restriction is dated 1 October 2022. |
| [S14 · PFRDA · APY FAQ](https://pfrda.org.in/web/pfrda/w/faqs/atal-pension-yojana)<br>apyAge | G 2026-12-27 | — | 200 HTML | One account, contribution period and the 40th birthday example. The day after the birthday is outside the example. |
| [S15 · PFRDA · APY FAQ p.9](https://pfrda.org.in/documents/33652/676426/APY%2BFAQs.pdf#page=9)<br>apyInfo | G 2026-12-27 | — | 200 PDF | Mobile app and SMS updates on pp.8–9. Separate numbers for prospective and existing subscribers on p.9. |
| [S16 · PFRDA · APY FAQ p.11](https://pfrda.org.in/documents/33652/676426/APY%2BFAQs.pdf#page=11)<br>apyPension | G 2026-12-27 | — | 200 PDF | Question 43 covers the branch request. Processing precedes payment. No separate deadline established here. |
| [S17 · NHA · senior FAQ](https://nha.gov.in/img/resources/English_FAQs_related_to_the_benefits_for_senior_citizens.pdf)<br>senior | C 2026-12-26<br>G 2026-12-27 | — | 200 HTML | Indexed official PDF read, including Aadhaar, birth-year convention, day-one access and the one-way switch. Direct browser returned an HTML portal, not the PDF. Recheck this link. |
| [S18 · PIB · PM-JAY service channels](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2346163&lang=1&reg=3)<br>seniorAccess | G 2026-12-27 | — | **403** | Read portal, app, assistance, free card creation and download, and 14555. This is a general PM-JAY service notice. |
| [S19 · PIB · Vay Vandana p.5](https://static.pib.gov.in/WriteReadData/specificdocs/documents/2026/dec/doc_10734_20261212_09160001.pdf#page=5)<br>seniorStart | G 2026-12-27 | 2024-10-29 | 200 PDF | Launch on 29 October 2024, universal age-70 route, empanelled hospitals and cashless care. |
| [S20 · Education Ministry · PM POSHAN p.11](https://pmposhan.education.gov.in/Files/Guidelines/2023/Guidelines%20on%20PM%20POSHAN%20SCHEME.pdf#page=11)<br>meal | G 2026-12-27 | — | 200 PDF | Read §1.5 on attendance, Bal Vatika, Classes I–VIII and NCLP I–V. Check current school classification against S46. |
| [S21 · Education Ministry · meal rules p.3](https://pmposhan.education.gov.in/Files/MDM_Rules/MDM_Rules_2015.pdf#page=3)<br>mealRules | G 2026-12-27 | — | 200 PDF | Rules 3 and 7 cover free meals for the stated age and class range on school days and committee oversight. |
| [S22 · AP School Education · contact](https://pmposhan.ap.gov.in/MDM/ContactUs.aspx)<br>mealHelp | G 2026-12-27 | — | 200 HTML | An indexed copy shows 14417. The live contact text retrieved did not. Verify with AP School Education before relying on it. |
| [S23 · Labour Ministry · annual report p.155](https://www.labour.gov.in/static/uploads/2026/06/4b7ec0e8206aa4860576d6f75b432e97.pdf#page=155)<br>worker | G 2026-12-27 | — | **403** | Read §§8.5–8.7. Entry, income, tax, insurance exclusions, contributions, CSC and pension. Compare the additional exclusion in S24. |
| [S24 · PIB · PM-SYM brief pp.2–5](https://static.pib.gov.in/WriteReadData/specificdocs/documents/2025/mar/doc202534512301.pdf#page=4)<br>workerEntry | G 2026-12-27 | — | 200 PDF | Read eligibility, documents, CSC steps, online option, support and spouse provisions. Includes a further pension exclusion. See S45 for the full mandate diagram. |
| [S25 · PIB · PM-SYM enrolment](https://www.pib.gov.in/newsite/PrintRelease.aspx?lang=2&reg=48&relid=188608)<br>workerDocs | G 2026-12-27 | — | **403** | Read mobile, Aadhaar, account/passbook and self-certification. Historical enrolment material. Use S24 for the online route. |
| [S26 · Labour Ministry · April 2019 report p.3](https://www.labour.gov.in/static/uploads/2025/06/264b0a15f072b3836383613b26821b86.pdf#page=3)<br>workerStart | G 2026-12-27 | 2019-02-15 | **403** | Scheme in effect from 15 February 2019. This dates the launch, not later text changes. |
| [S27 · UMANG · Maandhan](https://web.umang.gov.in/landing/department/maandhan.html)<br>statement | G 2026-12-27 | — | 200 HTML | Indexed listing covers statements for both worker and trader schemes. Live department view showed N.A. entries. Service access remains unconfirmed. |
| [S28 · PIB · trader launch](https://www.pib.gov.in/PressReleaseIframePage.aspx?PRID=1584837&lang=2&reg=48)<br>trader | C 2026-12-26<br>G 2026-12-27 | — | **403** | Read 12 September 2019 launch material. Self-enrolment address, CSC, age, ceiling, free enrolment, self-certification and GSTIN threshold. Historical web path needs a live check. |
| [S29 · Labour Ministry · annual report p.156](https://www.labour.gov.in/static/uploads/2026/06/4b7ec0e8206aa4860576d6f75b432e97.pdf#page=156)<br>traderRules | C 2026-12-26<br>G 2026-12-27 | — | **403** | Read §8.8. Lists EPFO, ESIC, NPS, PM-SYM and tax, with ₹1.5 crore ceiling. PM-KMY is omitted. See S31. |
| [S30 · PIB · Pension Week](https://www.pib.gov.in/PressReleasePage.aspx?PRID=1594342&lang=2&reg=48)<br>traderCost | G 2026-12-27 | — | **403** | Contribution range for both pensions by age. Use S28 for enrolment fee and GSTIN. |
| [S31 · Workers Education Board · trader guide p.17](https://dtnbwed.cbwe.gov.in/images/upload/Schemes-and-Programmes-for-unorganised-sector-workers_68K8.pdf#page=17)<br>traderHelp | G 2026-12-27 | — | **Timeout** | Read the indexed eligibility table, documents, application route, contacts and helplines. Adds PM-KMY, broader pension language, IFSC and a mobile phone. |
| [S32 · APSRTC · Stree Shakti coverage](https://apsrtc.ap.gov.in/coverage.php)<br>bus | C 2026-12-26<br>G 2026-12-27 | — | **Certificate error** | Indexed APSRTC text supports launch on 15 August 2025, groups, domicile, ID, service types and exclusions. Live certificate error. Recheck directly. |
| [S33 · APSRTC · grievances](https://apsrtc.ap.gov.in/Grievances.php)<br>busHelp | G 2026-12-27 | — | **Certificate error** | Official text lists 0866 2570005. Browser certificate error. Recheck before use. |
| [S34 · PIB · health overview p.2](https://static.pib.gov.in/WriteReadData/specificdocs/documents/2024/nov/doc20241118436001.pdf#page=2)<br>seniorCard | G 2026-12-27 | — | 200 PDF | General family and cashless coverage. This reference alone does not establish Aadhaar-only enrolment, switching or portal instructions. See S17–S19. |
| [S35 · PIB · PM-SYM p.9](https://static.pib.gov.in/WriteReadData/specificdocs/documents/2026/oct/doc_10326_20261031_09462801.pdf#page=9)<br>workerCost | G 2026-12-27 | — | 200 PDF | Read age, income ceiling, contributions and minimum monthly pension at 60. |
| [S36 · PIB · trader benefit e-book p.64](https://static.pib.gov.in/WriteReadData/userfiles/E-BOOK%20-%20ENGLISH__31.5.20%20-%202%20am-1.pdf#page=64)<br>traderBenefit | G 2026-12-27 | — | 200 PDF | Read the traders section on ₹3,000 at 60, entry age and ceiling. Printed and PDF page numbering can differ. |
| [S37 · PFRDA · catalog FAQ](https://pfrda.org.in/w/faqs/atal-pension-yojana) | C 2026-12-26 | — | 200 HTML | Second URL for the APY FAQ. Birthday and one-account conditions checked. |
| [S38 · PFRDA · catalog PDF p.3](https://pfrda.org.in/documents/33652/676426/APY%2BFAQs.pdf#page=3) | C 2026-12-26 | — | 200 PDF | Same APY FAQ PDF as S15 and S16. Use S14 for the exact birthday wording. |
| [S39 · Education Ministry · full guidelines](https://pmposhan.education.gov.in/Files/Guidelines/2023/Guidelines%20on%20PM%20POSHAN%20SCHEME.pdf) | C 2026-12-26 | — | 200 PDF | Same official guidelines as S20 without a page anchor. See §1.5 and the NCLP qualification in S46. |
| [S40 · Labour Ministry · legacy PM-SYM PDF](https://labour.gov.in/sites/default/files/pmsym.pdf) | C 2026-12-26 | — | **403** | Unconfirmed original. Access denied. Do not assume the old PDF matches the current wording. Cross-check S23–S26, S35 and S45. |
| [S41 · Jan Suraksha · catalog PMSBY FAQ](https://jansuraksha.gov.in/Files/PMSBY/English/FAQ.pdf) | C 2026-12-26 | — | 200 PDF | PDF delivered. Read the indexed English FAQ from page 1 and S06. Check age 70 and listed losses. |
| [S42 · Jan Suraksha · passbook PMSBY rules](https://jansuraksha.gov.in/Files/PMSBY/English/Rules.pdf#page=1) | P 2026-12-27 | 2022-06-01 | 200 PDF | PDF delivered without the language parameter. Read the alternate casing at S49. Verify the edition before distribution. |
| [S43 · PIB · annual premium revision](https://www.pib.gov.in/Pressreleaseshare.aspx?PRID=1829772&lang=2&reg=3) | P 2026-12-27 | 2022-06-01 | **403** | Annual prices changed on 1 June 2022. Earlier and revised rates for both schemes are stated. |
| [S44 · Central Bank of India · old PMJJBY rates](https://centralbank.bank.in/sites/default/files/PMJJBY.pdf#page=1) | P 2026-12-27 | 2018-09-01 | 200 PDF | Historical bank circular. Read September 2018 quarterly rates and the request-date example. Use only as historical evidence. |
| [S45 · Labour Ministry · PM-SYM diagram p.4](https://www.labour.gov.in/static/uploads/2025/07/cdc13db52c1398b561576094a81b7b7d.pdf#page=4) | Added check · 2026-12-28 | — | **403** | Additional cross-check. CSC registration flow includes signing the generated mandate. Also lists other government pension benefits among exclusions. |
| [S46 · Labour Ministry · NCLP note p.12](https://www.labour.gov.in/static/uploads/2025/06/3ada9e773cc4455984da3b567e4369a7.pdf#page=12) | Added check · 2026-12-28 | — | **403** | Additional cross-check. NCLP was folded into Samagra Shiksha. This note does not decide a particular child’s meal entitlement. |
| [S47 · PIB · launch and cover year](https://www.pib.gov.in/newsite/PrintRelease.aspx?lang=2&reg=48&relid=177951) | Added check · 2026-12-28 | — | **403** | Additional cross-check. Both schemes launched on 9 May 2015 and use June–May policy years. The app treats May as a possible advance payment. |
| [S48 · PIB · PM-SYM eligibility](https://www.pib.gov.in/PressReleaseIframePage.aspx?PRID=2108082&lang=2&reg=48) | Added check · 2026-12-28 | — | **403** | Additional cross-check. The eligibility section includes receipt of other government pension benefits among the exclusions. |
| [S49 · Jan Suraksha · alternate PMSBY rules](https://jansuraksha.gov.in/Files/PMSBY/ENGLISH/Rules.pdf#page=1) | Added check · 2026-12-28 | — | 200 PDF | English rules read through the indexed official URL. Same scheme and language as S05 and S42. Byte equality was not tested. |
| [S50 · Jan Suraksha · alternate PMJJBY claim](https://jansuraksha.gov.in/files/pmjjby/ENGLISH/CLAIMFORM.pdf#page=1) | Added check · 2026-12-28 | — | 200 PDF | Indexed English form read for claimant roles, filing preference, death and bank evidence and discharge receipt. Byte equality with S03 was not tested. |

[Back to review decisions](#decisions-before-publication) · [Scheme data](../data/schemes) · [Guide map](../data/guides.json) · [English](../src/i18n/en.ts) · [Telugu](../src/i18n/te.ts) · [Premium matching](../src/domain/passbook.ts)

[S01]: https://jansuraksha.gov.in/Files/PMJJBY/ENGLISH/Rules.pdf#page=1
[S02]: https://financialservices.gov.in/pmjjby
[S03]: https://jansuraksha.gov.in/Files/PMJJBY/English/ClaimForm.pdf#page=1
[S04]: https://financialservices.gov.in/sites/default/files/2026-05/DFS-ANNUAL-REPORT-ENGLISH-2025-26.pdf#page=36
[S05]: https://jansuraksha.gov.in/Files/PMSBY/English/Rules.pdf?hl=en-GB#page=1
[S06]: https://jansuraksha.gov.in/Files/PMSBY/ENGLISH/FAQ.pdf#page=2
[S07]: https://jansuraksha.gov.in/Files/PMSBY/English/ClaimForm.pdf?v=1#page=1
[S08]: https://jansuraksha.gov.in/Files/PMSBY/English/Amendment%20of%20rules%20PMJJBY.pdf#page=3
[S09]: https://jansuraksha.gov.in/Files/Publicity/English/Poster.pdf#page=1
[S10]: https://jansuraksha.gov.in/ContactUs.aspx
[S11]: https://static.pib.gov.in/WriteReadData/specificdocs/documents/2022/may/doc202251154901.pdf#page=2
[S12]: https://static.pib.gov.in/WriteReadData/specificdocs/documents/2025/may/doc202558551401.pdf#page=5
[S13]: https://pfrda.org.in/en/web/pfrda/schemes/atal-pension-yojana-apy
[S14]: https://pfrda.org.in/web/pfrda/w/faqs/atal-pension-yojana
[S15]: https://pfrda.org.in/documents/33652/676426/APY%2BFAQs.pdf#page=9
[S16]: https://pfrda.org.in/documents/33652/676426/APY%2BFAQs.pdf#page=11
[S17]: https://nha.gov.in/img/resources/English_FAQs_related_to_the_benefits_for_senior_citizens.pdf
[S18]: https://www.pib.gov.in/PressReleasePage.aspx?PRID=2346163&lang=1&reg=3
[S19]: https://static.pib.gov.in/WriteReadData/specificdocs/documents/2026/dec/doc_10734_20261212_09160001.pdf#page=5
[S20]: https://pmposhan.education.gov.in/Files/Guidelines/2023/Guidelines%20on%20PM%20POSHAN%20SCHEME.pdf#page=11
[S21]: https://pmposhan.education.gov.in/Files/MDM_Rules/MDM_Rules_2015.pdf#page=3
[S22]: https://pmposhan.ap.gov.in/MDM/ContactUs.aspx
[S23]: https://www.labour.gov.in/static/uploads/2026/06/4b7ec0e8206aa4860576d6f75b432e97.pdf#page=155
[S24]: https://static.pib.gov.in/WriteReadData/specificdocs/documents/2025/mar/doc202534512301.pdf#page=4
[S25]: https://www.pib.gov.in/newsite/PrintRelease.aspx?lang=2&reg=48&relid=188608
[S26]: https://www.labour.gov.in/static/uploads/2025/06/264b0a15f072b3836383613b26821b86.pdf#page=3
[S27]: https://web.umang.gov.in/landing/department/maandhan.html
[S28]: https://www.pib.gov.in/PressReleaseIframePage.aspx?PRID=1584837&lang=2&reg=48
[S29]: https://www.labour.gov.in/static/uploads/2026/06/4b7ec0e8206aa4860576d6f75b432e97.pdf#page=156
[S30]: https://www.pib.gov.in/PressReleasePage.aspx?PRID=1594342&lang=2&reg=48
[S31]: https://dtnbwed.cbwe.gov.in/images/upload/Schemes-and-Programmes-for-unorganised-sector-workers_68K8.pdf#page=17
[S32]: https://apsrtc.ap.gov.in/coverage.php
[S33]: https://apsrtc.ap.gov.in/Grievances.php
[S34]: https://static.pib.gov.in/WriteReadData/specificdocs/documents/2024/nov/doc20241118436001.pdf#page=2
[S35]: https://static.pib.gov.in/WriteReadData/specificdocs/documents/2026/oct/doc_10326_20261031_09462801.pdf#page=9
[S36]: https://static.pib.gov.in/WriteReadData/userfiles/E-BOOK%20-%20ENGLISH__31.5.20%20-%202%20am-1.pdf#page=64
[S37]: https://pfrda.org.in/w/faqs/atal-pension-yojana
[S38]: https://pfrda.org.in/documents/33652/676426/APY%2BFAQs.pdf#page=3
[S39]: https://pmposhan.education.gov.in/Files/Guidelines/2023/Guidelines%20on%20PM%20POSHAN%20SCHEME.pdf
[S40]: https://labour.gov.in/sites/default/files/pmsym.pdf
[S41]: https://jansuraksha.gov.in/Files/PMSBY/English/FAQ.pdf
[S42]: https://jansuraksha.gov.in/Files/PMSBY/English/Rules.pdf#page=1
[S43]: https://www.pib.gov.in/Pressreleaseshare.aspx?PRID=1829772&lang=2&reg=3
[S44]: https://centralbank.bank.in/sites/default/files/PMJJBY.pdf#page=1
[S45]: https://www.labour.gov.in/static/uploads/2025/07/cdc13db52c1398b561576094a81b7b7d.pdf#page=4
[S46]: https://www.labour.gov.in/static/uploads/2025/06/3ada9e773cc4455984da3b567e4369a7.pdf#page=12
[S47]: https://www.pib.gov.in/newsite/PrintRelease.aspx?lang=2&reg=48&relid=177951
[S48]: https://www.pib.gov.in/PressReleaseIframePage.aspx?PRID=2108082&lang=2&reg=48
[S49]: https://jansuraksha.gov.in/Files/PMSBY/ENGLISH/Rules.pdf#page=1
[S50]: https://jansuraksha.gov.in/files/pmjjby/ENGLISH/CLAIMFORM.pdf#page=1
