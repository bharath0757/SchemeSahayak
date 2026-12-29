# Screening decisions before the demo

Checked 28 December 2026 against production catalog 6. The owner approved LIFE-R1, ACC-R1, SYM and TRADE-A1 in English and Telugu for preview and subsequently approved the [revision 8 production release](evidence/release-parity.md) on 29 December 2026. The original [bilingual review](owner-review.md) remains the full record. NTR Bharosa and factual guides remain drafts.

## Decisions that affect results

In a fresh signed-out 360 × 800 browser, I loaded the invented Shopkeeper separately for each age, changed only completed age and read the two result badges. This tests how the app behaves, without establishing anyone's entitlement.

| Check | Observed on revision 6 | Approved direction |
| --- | --- | --- |
| LIFE-R1 · PMJJBY | 49 and 50 likely, 51 ineligible | Keep 49 and 51. At 50 ask the bank to confirm the entry limit before planning an application. |
| ACC-R1 · PMSBY | 68 and 69 likely, 70 needs information, 71 ineligible | Keep 68, 70 and 71. Also refer 69 for confirmation because the nearer birthday can be 70. Avoid promising any remaining cover. |
| SYM · PM-SYM | The [record](../data/schemes/pm-sym.json) checks EPFO, ESIC, NPS and tax. It cannot tell whether someone receives a different government pension. | Seek a provider decision on the precise scope. Keep a separate confirmation prompt for benefit recipients or an unknown answer. Do not silently treat all pension membership as disqualifying. |
| TRADE · trader pension | The [record](../data/schemes/traders-pension.json) checks PM-SYM. The result already warns that one source also mentions PM-KMY. | Keep that warning. Confirm the unresolved PM-KMY interpretation with the provider before introducing a hard exclusion. |
| TRADE-A1 · online route | The historical address is still presented as a working enrolment instruction in the guide. The previous check recorded a 404. This review could not open either host variant. | Replace the online instruction with an explicit availability warning. Keep the independently sourced Common Service Centre route. |

For both insurance referrals use **Need more information** only if no independent rule has already failed. Keep enrolment separate from claims. Ask for no date of birth, identity number, account number or policy details. A confirmation is a conservative screening choice, not a change in government policy.

## Wording released in revision 8

Approval covers these four rows. PM-KMY keeps the existing provider warning. PM-SYM shows conditional advice without collecting another answer.

| ID | English | Telugu |
| --- | --- | --- |
| LIFE-R1 | At age 50, ask the bank or post office to check the entry age using the nearer birthday. | 50 ఏళ్ల వయసులో, దగ్గరలోని పుట్టినరోజు ఆధారంగా చేరే వయస్సును బ్యాంకు లేదా తపాలా కార్యాలయంలో నిర్ధారించుకోండి. |
| ACC-R1 | At 69 or 70, ask the bank or post office when cover ends. The scheme uses the nearer birthday. | 69 లేదా 70 ఏళ్ల వయసులో, బీమా రక్షణ ఎప్పుడు ముగుస్తుందో బ్యాంకు లేదా తపాలా కార్యాలయంలో అడగండి. ఈ పథకంలో దగ్గరలోని పుట్టినరోజును పరిగణిస్తారు. |
| SYM | If you receive another government pension, ask the Common Service Centre whether this affects enrolment. | మీరు మరో ప్రభుత్వ పింఛను పొందుతుంటే, ఈ పథకంలో చేరడానికి అది అడ్డంకి అవుతుందో కామన్ సర్వీస్ సెంటర్‌లో అడగండి. |
| TRADE-A1 | A working online enrolment link could not be confirmed. Ask a Common Service Centre about enrolment. | ఆన్‌లైన్‌లో నమోదు చేసుకోవడానికి పనిచేసే లింకును నిర్ధారించలేకపోయాం. నమోదు గురించి కామన్ సర్వీస్ సెంటర్‌లో అడగండి. |

## Source log

Each review below has `lastChecked` 2026-12-28. Dates of publication and launch are distinguished from effective dates. The links are official sources. Retrieval here does not establish that every portal works on a phone.

| Use | sourceUrl and location | Evidence and effective date |
| --- | --- | --- |
| LIFE-R1 | [Jan Suraksha revised PMJJBY rules](https://jansuraksha.gov.in/Files/PMJJBY/English/Rules.pdf#page=2), eligibility and termination | Effective 1 June 2022. The entry rule uses completed age for 18 and the nearer birthday for 50. Renewal has a separate ending age. The mixed-case PDF path opened. |
| ACC-R1 and pilot | [Jan Suraksha PMSBY FAQ](https://jansuraksha.gov.in/Files/PMSBY/ENGLISH/FAQ.pdf), questions 2, 5, 6 and 10 | Annual ₹20 premium, one participating account, 18–70 entry description, termination at 70 using the nearer birthday. No separate effective date visible in this FAQ. Direct rules PDF unavailable in this check. |
| SYM | [PIB brief](https://static.pib.gov.in/WriteReadData/specificdocs/documents/2025/mar/doc202534512301.pdf#page=3), PDF page 3, and [Labour Ministry report](https://www.labour.gov.in/static/uploads/2026/06/4b7ec0e8206aa4860576d6f75b432e97.pdf#page=155), §8.5 | The 4 March 2025 brief includes receipt of other government pension benefits. The report lists specific memberships and tax status. The effective date of that additional condition was unavailable. |
| TRADE | [Labour Ministry report](https://www.labour.gov.in/static/uploads/2026/06/4b7ec0e8206aa4860576d6f75b432e97.pdf#page=156), §8.8 | Launched 12 September 2019. The report lists EPFO, ESIC, NPS, PM-SYM, tax and turnover. Omission of PM-KMY cannot settle the question. The [Board booklet](https://dtnbwed.cbwe.gov.in/images/upload/Schemes-and-Programmes-for-unorganised-sector-workers_68K8.pdf#page=17) cited as S31 could not be reopened. No effective date confirmed for the disputed condition. |
| TRADE-A1 and pilot | [PIB launch release](https://www.pib.gov.in/PressReleaseIframePage.aspx?PRID=1584837&lang=2&reg=48), 12 September 2019 | Documents, turnover threshold for GSTIN and CSC route supported at launch. Current online availability and any later effective date unavailable. |

The [APSRTC coverage page](https://apsrtc.ap.gov.in/coverage.php) could not be reached here. Keep the bus route question open. This targeted review did not recheck every guide or remove other holds in the owner checklist.

## Check revision 8 on either site

1. Open Scheme rules signed out. Expect eight downloaded records, revision 8. Bundle 7 alone cannot prove publication.
2. In Shopkeeper, edit only age. For PMJJBY, expect likely at 49, confirmation at 50 and ineligible at 51. For PMSBY, expect likely at 68, confirmation at 69 and 70, and ineligible at 71. Declining the participating account requirement overrides referrals.
3. Check Things to confirm. A referral must not create an application in the plan or continuation QR. An old sheet should flag changed scheme versions.
4. Open Farm worker and review the conditional PM-SYM step. Open the Shopkeeper trader guide, verify the unavailable online route message and retain the PM-KMY caution. Keep NTR Bharosa and guides draft.
5. Wait for Ready offline, disconnect and reload. Repeat in Telugu, check print and QR, then clear with Next family.

See [catalog publishing](publish-catalog.md) before any future release.
