# SchemeSahayak submission checklist

**Solo entry · G Bharath · #social-good**

Feature freeze 8 January 2027. Target submit 14 January. The [AWS Builder Center competition page](https://builder.aws.com/build/hackathons/f6996585-e410-3e91-911c-cffaf779e7ae/amplify-your-ideas?tab=rules), rechecked on 28 December, lists the hard deadline as 15 January 2027, 11:59 PM PST (16 January 2027, 1:29 PM IST). Recheck the complete official rules before submitting. Only the participant can attest to eligibility, originality and rights.

## Copy for the project form

**Title** — SchemeSahayak

**Short description** — From eligibility to action. A mobile-first offline screening aid for village and ward volunteers. Check eight Central and Andhra Pradesh schemes for up to eight numbered family members, recognise possible insurance deductions, find claim guidance and prepare a prioritised family action sheet. The app works without sign-in and keeps family answers and passbook observations on the device. An independent tool, not a government service or an insurance verification service.

| Submission item | State |
| --- | --- |
| Category | #social-good |
| [Public app](https://schemesahayak.amplify.app) | Verified in fresh browser — 8 records, downloaded revision 4; Telugu-approved revision 6 requires production approval |
| [Public repository](https://github.com/bharath0757/SchemeSahayak) | Main; [MIT licence](../LICENSE); [README](../README.md) |
| [Amplify skill evidence](evidence/phase-1.md) | Installed and used, documented commands and checksum |
| [Release evidence](evidence/final-release.md) | Production deployed and independently checked; database lint warnings documented |
| [Video recording guide](demo.md) | Draft ready; record and add public URL |
| [Builder Center article](builder-article.md) | Draft over 500 words; confirm author statements and add video link |
| Running cost | Published Basic price USD 0/month; owner must confirm actual plan and billed project amount |
| [Owner review](owner-review.md) | Publication of 8 screening records approved; factual wording and guide review pending; Telugu approved for eight schemes; NTR Bharosa remains draft |
| Pilot | Not conducted or measured; use blank sheet below |

## Final phone checks

Use the public production URL in a fresh signed-out browser. Do not use real family details.

- [ ] Find eligible schemes: sample, whole family, edit, missing document vs eligibility, age alert, visit planner and ranked actions.
- [ ] Check existing insurance: invented passbook, possible-cover warning, bank questions, separate Cover Card and reset. Never suggest insurance is confirmed.
- [ ] Get help with a claim: both PMJJBY and PMSBY paths without filling a questionnaire. Never enter or share an OTP or PIN.
- [ ] Continue a previous visit: make an invented sheet, scan its primary QR by camera, then choose a saved image of the same code. Check the privacy warning, restored checklist and rule versions. Confirm links do not open automatically.
- [ ] Scheme rules: eight downloaded records, catalog revision 4 on production or revision 6 after the new release is approved, source links and dates. Wait for Ready offline, turn connectivity off, reload and repeat the four paths. Confirm portals need a connection. Repair missing files only when online.
- [ ] English and Telugu: inspect text, line breaks, buttons and focus. Use a fluent reader. Check local Telugu voice only when available.
- [ ] Print preview the sheet and Cover Card in both languages. Inspect clean page breaks, grayscale labels, disclaimer, QR readability and separation of insurance from the family sheet.
- [ ] Review share/copy preview with permission. Confirm no ages, incomes, relations or passbook observations. Cancel sharing and confirm it does not copy automatically.
- [ ] Next family: clear every member, household draft, prior checklist and passbook observation. Opening a new questionnaire must be blank. The public data cache can remain.
- [ ] Review the unresolved official sources and proposed wording in [owner-review.md](owner-review.md). The eight-scheme Telugu text is approved; keep NTR Bharosa and factual guides draft. Try links without bypassing security warnings.

## Demo, article and submission

- [ ] Rehearse the [passbook-first demo](demo.md) with one invented family. Check the actual video is strictly under 3 minutes and the competition name is spoken.
- [ ] Use own narration and original or permitted visual material. Remove third-party logos, real accounts, notifications and unlicensed music.
- [ ] Start the video description with `#AWSAmplifyCompetition`; upload publicly to a permitted platform and check signed-out playback.
- [ ] Read the [article draft](builder-article.md), confirm each `[Author to confirm]` statement, insert billed cost and actual plan from the AWS console, and add the public video link. Keep 500+ words after editing.
- [ ] Publish the article on AWS Builder Center. Confirm it contains app, repo and video links, cost, overview, problem, insight, tip, lessons, what to change and #social-good.
- [ ] Verify eligibility and registration; submit all required public links and proof before the deadline. Save the confirmation privately.
- [ ] Check the public app in a fresh signed-out browser during judging and monitor Basic allowances. Do not enable paid capacity.

## Pilot sheet — no results yet

**Purpose:** Compare retrieval of information and checklist creation, not official eligibility or health/insurance decisions. Use the same fabricated family on both routes. Use the Shopkeeper sample's fixed answers plus the invented passbook observation. Create a reference rubric from the checked official sources and confirm ambiguities before timing; leave uncertain facts marked “confirm with provider”. No participant names, real family data, contact details or bank identifiers.

Give both participants the same task: identify possible matches, one eligibility uncertainty, missing papers, where to go, and what to ask about the invented insurance debit. One participant starts with official sources and then uses the app; the other uses the app first and official pages second. Use equivalent instructions and a stopwatch. Record confusion and mistakes according to a consistent rubric. The second attempt can benefit from practice; swapped order reduces but cannot eliminate that effect. Use separate sessions and clear the app between attempts. Do not make causal or population-wide claims from a tiny pilot.

| Anonymous participant | Order | Method | Time (seconds) | Missed/incorrect actions | Confusion notes |
| --- | --- | --- | --- | --- | --- |
| A | 1 | Official pages | | | |
| A | 2 | SchemeSahayak | | | |
| B | 1 | SchemeSahayak | | | |
| B | 2 | Official pages | | | |

Reference rubric, observations and actual totals (owner to fill after pilot):

| Item | Result / note |
| --- | --- |
| Rubric version and source review date | |
| Official pages baseline time and mistakes | |
| App time and mistakes | |
| Common confusion or unexpected behaviour | |
| Limits and lessons | |

## Release and maintenance

The 28 December owner-run production deployment and database lint are complete (see [evidence](evidence/final-release.md)). No redeploy is needed for documentation-only edits. For future releases, use [catalog publishing](publish-catalog.md). Never edit an applied migration or deploy a new revision to production without approval.
