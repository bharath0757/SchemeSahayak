# Publishing the reviewed catalog

## Revision 8 in production and preview

The owner approved [four corrections](source-decisions.md) for preview and then production. [Source commit f1f143a](https://github.com/bharath0757/SchemeSahayak/commit/f1f143a90735251071dd799f42fbc2569c7f2482) pairs bundle 7 with [publication 8](../migrations/20261228171926_publish_reviewed_catalog_v8.sql). Both environments have applied this migration. The [release checks](evidence/release-parity.md) confirm one reviewed row with eight matching records in each environment. Start a new migration for the next release.

PMJJBY, PMSBY and PM-SYM advance from version 3 to 4. The trader change is guide-only. The new age field requires a compatible app. The upgraded client uses a v4 cache and leaves v2 and v3 catalogs available for older clients.

## Scope of the December 28 review

The owner approved the eight current screening records for preview on 28 December 2026, then approved the same screening release for production in step 5, after the [review checklist](owner-review.md). This approval covers the catalog data at [20114db](https://github.com/bharath0757/SchemeSahayak/tree/20114dbc99ba62bb29732ac215b9fbd63331e4e7/data/schemes). Outstanding source questions remain in the checklist. Guides were still draft and Telugu review was pending at that checkpoint. The separate NTR Bharosa draft is excluded. Production release zd7sqvochd succeeded after that separate approval; see [final release evidence](evidence/final-release.md). This was not approval of the outstanding factual scheme wording or guides.

The owner subsequently approved the main Telugu interface and the eight screening records' Telugu text, with NTR Bharosa still draft. Revision 6 is generated from bundle 5, bumping each scheme version once and matching each guide's version link without changing its draft status or any facts or source dates. Preview deployment e1uac3q9y0 and its signed-out catalog/offline flow were verified. The owner redeployed the same catalog as ht2bo4xjm0; all seven migrations were already applied, database lint returned zero rows with PL/pgSQL function checks skipped, and a fresh browser reconfirmed revision 6 online and offline. After explicit owner approval, production deployment l585jvdb3s applied the revision 6 migration (one applied, six skipped). A fresh signed-out browser verified the matching catalog and offline reload; owner-run database lint returned zero rows with PL/pgSQL function checks skipped. [Approval and verification](evidence/telugu-approval.md).

The [snapshot builder](../scripts/build-snapshot.ts) and [release generator](../scripts/generate-catalog.ts) use the same [catalog loader](../scripts/catalog.ts). The first publication paired revision 4 with bundle 3 without changing record versions. PostgreSQL stores JSONB, so object key order can differ. Arrays retain their order. The digest in the [release plan](../scripts/catalog-release.ts) pins the contents the owner reviewed. It detects drift during generation and CI. It does not authenticate the person who approved the records.

The public API reads only revision, schemes and reviewed. Row security requires both published and reviewed. Visitors and signed-in users have no catalog write grants. The existing partial unique index allows only one published row. A migration rejects revision reuse, retires the former row and inserts the new one in the same transaction. This preserves history without exposing drafts. The client also requires the reviewed flag and the complete compatible record set. It checks dates, source domains, statuses and per-record versions. The app keeps the current family on its original release and saves a valid update for subsequent visits. The initial public cache used v2, then v3 for the Telugu release and v4 for the new age rules. An unmatched guide is withheld and offline readiness is withdrawn until a matching build is installed.

The cleanup migration locks the old probe and checks the expected two synthetic rows and column count. Any unexpected data or dependency stops the drop. The old service had no app callers. Its isolated test has been replaced with catalog migration tests. The similarly named mock in the report tests only exercises authentication and report requests. Neither migration touches reports. The owner approved removing the synthetic probe in preview and then production. Both environments applied the cleanup migration; no subsequent deployment should recreate the probe.

## Prepare another release

1. Recheck the official references and resolve discrepancies with the owner. Update only the approved scheme files in `data/schemes`, including dates. Increase each changed scheme’s version. Match the guide version, references, questions and translations. Keep drafts outside the catalog. Get explicit review for new wording. Record the exact reviewed commit and scope.
2. Update `bundledRevision` in `scripts/catalog.ts` if shipping changed bundled data. Use a higher number than prior releases. Pick a database revision above both the bundle and every saved revision. New IDs or schema changes also require compatibility work, review of the report allowlist and an update to the eight-record safeguards.
3. From the repository root with Node 24 and the AWS CLI, run the following. Use a fresh migration description for the intended release. Do not apply the comment-only template.

```powershell
npm ci
npm run validate-schemes
node scripts/generate-catalog.ts --fingerprint
aws amplifygen3 migration list --env preview
aws amplifygen3 local migration create --description "publish reviewed catalog v10"
```

4. Compare the proposed records against the exact approved revision. In `scripts/catalog-release.ts`, change the plan’s revision, the **new** filename printed by the CLI and the digest of those reviewed records. Keep the filename pattern used by the database test. The generator refuses to overwrite SQL, including past releases. Do not change an applied file even if a correction is needed. Keep compatibility tests pinned to the archived release projections and explicitly update tests for the next publication.
5. Generate and inspect the SQL. The first publication added the review column and updated the policy. Later publications only rotate the published data. No test data belongs in the scheme directory, snapshot or migration.

```powershell
node scripts/generate-catalog.ts
npm run lint
npm run typecheck
npm test
npm run build
npm run e2e
npm audit --audit-level=high
```

6. Run CI including the disposable PostgreSQL policy checks, configured SDK tests, older build, interrupted update, secret scan and mobile Lighthouse. The [rule change simulation](../tests/e2e/catalog-refresh.spec.ts) intercepts a dummy endpoint only. It checks an invented family before and after a rule change, a stale guide, incomplete and unreviewed updates, and offline reopening. Keep fixture changes in tests. Review the full pending migration list. The CLI uploads local files and applies all pending migrations. The Basic plan and current environment must remain unchanged.
7. After owner approval for the target preview data and any destructive action, use the following commands from the reviewed working tree. Database lint requires a working container runtime or a supported local PostgreSQL client. Check its warnings as well as the result count.

```powershell
aws amplifygen3 deploy --env preview
if ($LASTEXITCODE -eq 0) { aws amplifygen3 db lint --env preview }
```

8. Open the preview in a clean signed-out browser. The catalog GET should return exactly one reviewed row at the intended revision with all eight IDs. Check **Scheme rules** for **Downloaded schemes** and the version. Wait for **Ready offline**. Disconnect, reload, and check the same revision, count and sample result. Repeat in Telugu. Never record request headers, tokens or family answers.
9. Stop for production approval. A frontend rollback cannot restore earlier database contents. To correct a published release, use a newly reviewed, higher revision and increase versions for reverted records.

## Phone checks

- Find eligible schemes. Try a sample, edit a member and switch between English and Telugu.
- Check existing insurance. Use only the invented passbook and check the bank-confirmation warning.
- Get help with a claim. Open both insurance routes without answering family questions.
- Continue a previous visit. After making a sample sheet, scan its checklist QR first by camera and then from an image. Review pending items and any changed-rule or offline warning.
- Wait for offline readiness, disconnect, reload and reopen the guide, rules and sample sheet. Official portals require internet.
- Try print preview in English and Telugu. Inspect page breaks, grayscale labels and QR readability.
- Select Next family after each flow. Confirm a fresh visit has no previous answers, checklist marks or passbook observations. Public scheme data should remain available.

[AWS migration creation](https://docs.aws.amazon.com/cli/latest/reference/amplifygen3/local/migration/create.html) · [Migration list](https://docs.aws.amazon.com/cli/latest/reference/amplifygen3/migration/list.html) · [Deploy](https://docs.aws.amazon.com/cli/latest/reference/amplifygen3/deploy.html) · [Database lint](https://docs.aws.amazon.com/cli/latest/reference/amplifygen3/db/lint.html)
