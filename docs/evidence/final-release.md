# Review and release evidence — 28 December 2026

## Scope and approvals

- Owner approved the eight existing screening records for preview, and removal of the synthetic access_probe table in preview. After preview checks, the owner requested steps 5 and 6 and ran the production deployment. This approves the same catalog and guarded probe cleanup in production. It does not approve every guide or Telugu string. NTR Bharosa remains a local draft excluded from the catalog.
- Reviewed source data, unresolved questions and line-by-line bilingual checklist: [owner review](../owner-review.md).
- Code checkpoint: [7c669d78c23e7a2585250545f2dc8689ea5dfe1e](https://github.com/bharath0757/SchemeSahayak/tree/7c669d78c23e7a2585250545f2dc8689ea5dfe1e) on main. The submission documentation update changes no app source or migration.
- Re-read the installed AWS Agent Toolkit aws-amplify v3 reference and current official [deployment](https://docs.aws.amazon.com/amplify/latest/userguide/deploy-your-app-app.html), [deployment status API](https://docs.aws.amazon.com/cli/latest/reference/amplifygen3-api/list-deployments-for-environment.html), [lint](https://docs.aws.amazon.com/cli/latest/reference/amplifygen3/db/lint.html) and [pricing](https://aws.amazon.com/amplify/pricing/) documentation. [Original installation and use](phase-1.md).
- The assistant's local `aws amplifygen3 app list` could not connect to the STS endpoint. The owner ran the actual deploy and database lint in PowerShell. The official AWS API independently confirmed that the production deployment succeeded. No plan change or additional integration was created. Confirm account plan and actual billing with the owner.

## Deployment and database lint (owner CLI output)

| Environment | Deployment | Result | Migrations | Hosting / health |
| --- | --- | --- | --- | --- |
| [Preview](https://preview-ljj4--schemesahayak.amplify.app) | 336madg2di | Succeeded, 36 s | 2 applied, 4 skipped | 200 / 200 |
| [Production](https://schemesahayak.amplify.app) | zd7sqvochd | Succeeded, 23 s | 3 applied, 3 skipped | 200 / 200 |

The newest migration in both was `20261228063426_retire_synthetic_access_probe`. The production release moves from the earlier five-scheme deployment and includes the pending expanded report allowlist, reviewed catalog v4, and guarded probe cleanup. AWS API `ListDeploymentsForEnvironment` confirmed status SUCCEEDED for zd7sqvochd. No past migration was edited.

The automatic deploy lint was skipped in both environments because a verified local image was not available during deploy. The owner separately ran:

```powershell
aws amplifygen3 db lint --env preview
aws amplifygen3 db lint --env production
```

Both verified local backend image 1.2.1 and returned `(0 rows)` at default reporting level. The CLI warned that PL/pgSQL function checks were skipped because plpgsql_check was unavailable; catalog and security checks ran. Lint does not prove all runtime role permissions.

## Hosted checks in fresh, signed-out Playwright browser contexts

| Check | Preview | Production |
| --- | --- | --- |
| Home and public catalog GET | HTTP 200 and 200 | HTTP 200 and 200 |
| API select | revision, schemes, reviewed | revision, schemes, reviewed |
| Result | 1 reviewed row, revision 4, 8 records | 1 reviewed row, revision 4, 8 records |
| Record content | matches bundled record set | matches bundled record set |
| Scheme rules page | Downloaded schemes / Catalog version 4 | Downloaded schemes / Catalog version 4 |
| Offline reload | service worker and public cache v2, same eight records | service worker and public cache v2, same eight records |
| Four home paths and blank questionnaire | Passed | Passed |
| Draft Telugu print-medium rendering | Passed | Passed |
| Continue via QR image and reset | Passed | Passed |
| Invented passbook and both claim links | Passed | Passed |
| QR using simulated camera | Passed | Not retested on production |

Production also returned no Authorization or Cookie header on the public catalog GET. The retired probe's signed-out endpoint returned HTTP 404. With the invented sample debit and an independently entered invented observation, the Passbook Detective displayed “Possible cover found. Confirm with your bank.” The Family Cover Card included the bank questions (including nominee) and Next family cleared the observation. One initial scripted passbook check timed out on an exact Year label locator; the corrected test used the entry's year selector and passed. The first timeout was a test locator issue, not a verified application failure. No production volunteer account or report was created. No private request or account information has been retained in this document.

## Build and security gates

[CI run 52241473191](https://github.com/bharath0757/SchemeSahayak/actions/runs/52241473191) succeeded on the code checkpoint before production deployment.

| Gate | Observed result |
| --- | --- |
| Lockfile install, lint, typecheck, build | Passed |
| Scheme and guide validation | 8 schemes, 8 guides, 37 source records; separate NTR pension draft validated as demo |
| Vitest | 108 passed |
| Domain coverage | 100% statements, functions and lines; 98.66% branches |
| Playwright default build | 41 passed in 52.4 s, 3 conditional skips |
| Playwright SDK-configured run | 34 passed in 41.0 s |
| Accessibility and offline tests | Passed as part of Playwright runs |
| Request interception | No family or passbook data requests in tested flows |
| SQL tests | Catalog and report grants/policies passed in disposable Postgres |
| npm audit | 0 vulnerabilities reported |
| Secret scan | Gitleaks passed |
| Prior app compatibility / interrupted install | Phase 4 retained its compatible five-scheme cache online and offline; incomplete install kept five schemes, complete retry reopened eight offline |
| Initial JavaScript | 169,959 gzip bytes with SDK configured |
| Eight-scheme evaluation | 1.380 ms p95 |
| Mobile Lighthouse 13.9.1 | Performance 99; accessibility 100 |

The SDK-configured run tests API-dependent cases with controlled endpoints and fixture data; test rules are never placed in deployment migrations. It checks an isolated rule update end to end, rejects stale/unreviewed/partial releases, keeps a family's rules pinned during its visit and tests fallback. The disposable Postgres job is not a deployed identity-provider test. Lighthouse used the CI runner, with a dummy backend origin. These results do not promise device-level performance.

## Remaining manual checks

Use the [submission checklist](../submission.md) for the physical phone, printing, QR camera/image and privacy checks. Telugu and guide decisions are still pending in the [owner review](../owner-review.md). The owner must resolve source discrepancies, confirm the actual Amplify plan and billing, publish the video and article, and provide real pilot evidence if available. No pilot measurements were performed. No final certification of scheme eligibility or insurance is claimed.
