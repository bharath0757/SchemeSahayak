# SchemeSahayak submission checklist

**Solo entry · G Bharath · #social-good**

Feature freeze 8 January 2027. Target submit 14 January. The [AWS Builder Center competition page](https://builder.aws.com/build/hackathons/f6996585-e410-3e91-911c-cffaf779e7ae/amplify-your-ideas?tab=rules), rechecked on 28 December, lists the hard deadline as 15 January 2027, 11:59 PM PST (16 January 2027, 1:29 PM IST). Recheck the complete official rules before submitting. Only the participant can attest to eligibility, originality and rights.

## Work plan

| When | Owner and action | Evidence of completion |
| --- | --- | --- |
| 28 December | Engineering checked revision 6 with an uncertain insurance answer, verified offline QR image restore and added a repeatable browser test. | [Passing CI](https://github.com/bharath0757/SchemeSahayak/actions/runs/52345103489) and [rehearsal notes](demo.md) |
| 29 December | Production and preview both passed the [revision 8 browser checks](evidence/release-parity.md). | Four [approved corrections](source-decisions.md) released. |
| By 8 January | Confirm outstanding source questions, including the trader pension exclusion. Keep unresolved claims out of the demo. | Review any further factual change separately. No new features. |
| 9–11 January | Owner runs the [two-person pilot](pilot.md) and phone checks below using invented data. | Four attempts, mistakes and confusion recorded privately, plus camera, image and print checks. |
| 12–13 January | Owner records the demo, checks the actual bill, confirms first-person claims and publishes the video and article. | Signed-out links, final video under three minutes, article at least 500 words, actual cost and period. |
| 14 January | Owner submits to Builder Center and tests the public links once more. | Keep the confirmation privately and monitor app availability through judging. |

## Copy for the project form

**Title** — SchemeSahayak

**Short description** — From eligibility to action. A mobile-first offline screening aid for village and ward volunteers. Check eight Central and Andhra Pradesh schemes for up to eight numbered family members, recognise possible insurance deductions, find claim guidance and prepare a prioritised family action sheet. The app works without sign-in and keeps family answers and passbook observations on the device. An independent tool, not a government service or an insurance verification service.

| Submission item | State |
| --- | --- |
| Category | #social-good |
| [Public app](https://schemesahayak.amplify.app) | Verified in fresh browser — 8 Telugu-approved records, downloaded revision 8 |
| [Public repository](https://github.com/bharath0757/SchemeSahayak) | Main; [MIT licence](../LICENSE); [README](../README.md) |
| [Amplify skill evidence](evidence/phase-1.md) | Installed and used, documented commands and checksum |
| [Release evidence](evidence/release-parity.md) | Production deployed and independently checked. Database lint warnings documented |
| [Video recording guide](demo.md) | Draft ready; record and add public URL |
| [Builder Center article](builder-article.md) | Draft over 500 words; confirm author statements and add video link |
| Running cost | Published Basic price USD 0/month; owner must confirm actual plan and billed project amount |
| [Owner review](owner-review.md) | Publication of 8 screening records approved; factual wording and guide review pending; Telugu approved for eight schemes; NTR Bharosa remains draft |
| Pilot | Not conducted or measured; use the [blank pilot sheet](pilot.md) |

## Final phone checks

Use the public production URL in a fresh signed-out browser. Do not use real family details.

- [ ] Find eligible schemes: sample, whole family, edit, missing document vs eligibility, age alert, visit planner and ranked actions.
- [ ] Check existing insurance: invented passbook, possible-cover warning, bank questions, separate Cover Card and reset. Never suggest insurance is confirmed.
- [ ] Get help with a claim: both PMJJBY and PMSBY paths without filling a questionnaire. Never enter or share an OTP or PIN.
- [ ] Continue a previous visit: make an invented sheet, scan its primary QR by camera, then choose a saved image of the same code. Check the privacy warning, restored checklist and rule versions. Confirm links do not open automatically.
- [ ] Scheme rules: eight downloaded records, catalog revision 8 on production, source links and dates. Wait for Ready offline, turn connectivity off, reload and repeat the four paths. Confirm portals need a connection. Repair missing files only when online.
- [ ] English and Telugu: inspect text, line breaks, buttons and focus. Use a fluent reader. Check local Telugu voice only when available.
- [ ] Print preview the sheet and Cover Card in both languages. Inspect clean page breaks, grayscale labels, disclaimer, QR readability and separation of insurance from the family sheet.
- [ ] Review share/copy preview with permission. Confirm no ages, incomes, relations or passbook observations. Cancel sharing and confirm it does not copy automatically.
- [ ] Next family: clear every member, household draft, prior checklist and passbook observation. Opening a new questionnaire must be blank. The public data cache can remain.
- [ ] Review the unresolved official sources and the remaining holds in [owner-review.md](owner-review.md). The eight-scheme Telugu text is approved. Keep NTR Bharosa and factual guides draft. Try links without bypassing security warnings.

## Demo, article and submission

- [ ] Rehearse the [passbook-first demo](demo.md) with one invented family. Check the actual video is strictly under 3 minutes and the competition name is spoken.
- [ ] Use own narration and original or permitted visual material. Remove third-party logos, real accounts, notifications and unlicensed music.
- [ ] Start the video description with `#AWSAmplifyCompetition`; upload publicly to a permitted platform and check signed-out playback.
- [ ] Read the [article draft](builder-article.md), confirm each `[Author to confirm]` statement, insert billed cost and actual plan from the AWS console, and add the public video link. Keep 500+ words after editing.
- [ ] Publish the article on AWS Builder Center. Confirm it contains app, repo and video links, cost, overview, problem, insight, tip, lessons, what to change and #social-good.
- [ ] Verify eligibility and registration; submit all required public links and proof before the deadline. Save the confirmation privately.
- [ ] Check the public app in a fresh signed-out browser during judging and monitor Basic allowances. Do not enable paid capacity.

## Pilot and source review

- [ ] Use the [participant card, scoring key and blank results sheet](pilot.md). Report the two paired outcomes separately and leave any unobserved results blank.
- [ ] Check the [remaining provider questions](source-decisions.md), especially PM-KMY and the online trader enrolment route. Record any additional approval before changing live wording or exclusions.
- [ ] Confirm the billing period, Basic plan and actual attributable amount. Remove private billing details from any public evidence.

## Release and maintenance

The 29 December owner-run production deployment haegkvuz8i (catalog revision 8) and database lint are complete (see [evidence](evidence/release-parity.md)). No redeploy is needed for documentation-only edits. For future releases, use [catalog publishing](publish-catalog.md). Never edit an applied migration or deploy a new revision to production without approval.
