# SchemeSahayak submission checklist

**Solo entry · G Bharath · Social Good · #social-good**

Freeze features on 8 January 2027. Target completion on 14 January 2027. The [official competition rules](https://builder.aws.com/build/hackathons/f6996585-e410-3e91-911c-cffaf779e7ae/amplify-your-ideas?tab=rules) give a deadline of 15 January 2027 at 11:59 PM Pacific time, which is 16 January at 1:29 PM in India. Recheck the rules before submission. Only the participant can confirm eligibility, originality and the right to publish every item.

## Copy for the project form

**Title** — SchemeSahayak

**Short description** — A village or ward volunteer can screen up to eight family members across eight Central and AP schemes, explain what remains uncertain and hand over a checklist in English or Telugu. A missing document never changes the eligibility decision. After the first successful load, the checker can reopen offline. Family answers stay in memory.

| Submission item | Status or link |
| --- | --- |
| Category | #social-good |
| [Public app](https://schemesahayak.amplify.app) | [Earlier production check](evidence/phase-6.md). Confirm the approved eight-scheme release before submission. |
| [Public repository](https://github.com/bharath0757/SchemeSahayak) | [README](../README.md) and [MIT licence](../LICENSE) |
| [Toolkit evidence](evidence/phase-1.md) | Local metadata, checksum, commands and implementation decisions |
| [Video script](demo.md) | Record and upload publicly, then copy the watch URL |
| [Article draft](builder-article.md) | Add the watch link, review and publish on AWS Builder Center |
| Running cost | USD 0/month at the published Basic price. Confirm the account plan and actual project costs before publication. |

## Verify the handoff on a phone

- [ ] Open **Scheme rules** and check the catalog origin, version, last-checked dates and source links. Repeat offline after installation.
- [ ] Print the three-generation example on A4 in each language. Scan the primary and supplementary QR codes with a phone. Confirm the displayed URL before opening it.
- [ ] Review the checklist. Confirm ages, income, relations and readiness are absent. Try cancelling native sharing, then copying an invented example.
- [ ] Verify Telugu playback and Stop with an installed local voice. Check that the control disappears without a local Telugu voice.
- [ ] Resolve every **[Author to confirm]** label in the article before publishing it.

## Review the eight schemes

Use [the source list](../README.md#data-and-limitations) and the JSON together. For each, check enrolment scope, dates, all criteria and exclusions, required items, official URL, next steps and Telugu scheme name. A tick here is an owner review, separate from the recorded source check.

- [ ] PMJJBY — confirm the new-entry age rule, one-account restriction and consent form.
- [ ] PMSBY — check the provider-confirmation message at age 70 and the cover termination wording.
- [ ] APY — confirm the birthday cutoff, single account and former taxpayer rule.
- [ ] PM-SYM — check personal monthly income, worker category and social insurance exclusions.
- [ ] Trader pension — check turnover boundaries, the conditional GSTIN item and PM-SYM exclusion.
- [ ] Ayushman Bharat 70+ — verify recorded age, e-KYC and cautions about other health plans.
- [ ] PM POSHAN — check Balvatika, class, eligible school categories and attendance.
- [ ] Stree Shakti — check AP domicile, passenger groups, proof of ID and bus restrictions.
- [ ] Review [Telugu labels](../src/i18n/te.ts) and [sheet text](../src/features/action-sheet/ActionSheet.tsx) with a fluent reader. Check the distinction between missing and unknown items, then inspect an A4 print.
- [ ] If a correction is needed, update the source record, check date and versions. Rerun tests and preview before seeking fresh production approval. Do not publish an unreviewed database release.

## Demo and article

- [ ] Follow the [timed recording guide](demo.md). Use invented examples. Stay under three minutes and name the competition out loud.
- [ ] Start the video description with `#AWSAmplifyCompetition`. Use only original or permitted material. Avoid third-party marks. Verify the video is public while signed out.
- [ ] Replace the video reminder at the end of the draft with the public watch link. Keep the app, repository and video links together.
- [ ] Retain at least 500 words in the published article. Cover the problem and user, the passbook insight, the offline reload tip, the AWS resource, lessons, what to change, running cost and category.
- [ ] Review first-person statements, confirm pricing against the account and publish the article on AWS Builder Center. Copy its public URL.
- [ ] Check the participant profile and competition registration. Submit the project with the single category tag, app, code, video, article and skill proof. Save the confirmation privately.
- [ ] Keep the public app and links available during judging. Check Basic allowances and a fresh signed-out browser regularly. A cached tab cannot prove a new visitor can load the app.

## Release verification

For the approved release, the owner ran the commands below in the tested project directory. They are recorded for reproducibility. Do not repeat them for another production release without a new approval.

```powershell
aws amplifygen3 deploy --env production
aws amplifygen3 db lint --env production
```

Check the returned Visit URL. Test a clean browser, examples, edits, a disconnected reload, print and reset. Review the lint result separately from the deployment summary. Keep identifiers and secrets out of public evidence.
