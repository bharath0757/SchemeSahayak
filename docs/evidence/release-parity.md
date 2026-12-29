# Production and preview checks

## 29 December 2026 · Revision 8 on both sites

AWS deployment history showed `SUCCEEDED` for the two deployments below. Fresh signed-out Playwright contexts used invented examples at 360 × 800 CSS pixels. Each site returned the same eight records as the [revision 8 migration](../../migrations/20261228171926_publish_reviewed_catalog_v8.sql) after sorting JSON object keys. All eight `teluguReviewRequired` flags were false. NTR Bharosa remains outside the catalog.

| Check | [Preview](https://preview-ljj4--schemesahayak.amplify.app) | [Production](https://schemesahayak.amplify.app) |
| --- | --- | --- |
| Deployment | `t4dshm9fqv` | `haegkvuz8i` |
| Backend branch | `source-upload` | `production` |
| Hosting / public catalog GET | HTTP 200 / 200 | HTTP 200 / 200 |
| Reviewed rows | 1 | 1 |
| Revision / schemes | 8 / 8 | 8 / 8 |
| Scheme rules after service worker reload offline | Downloaded schemes, version 8 | Downloaded schemes, version 8 |

The owner's CLI transcripts show that preview completed in 34 seconds and production in 36 seconds. Each applied the revision 8 migration, skipped seven earlier migrations and reported backend health HTTP 200. Before production deployment only revision 8 was pending. Both deployments skipped inline security lint. The owner then ran database lint separately on each environment using verified image 1.2.1. Both returned zero rows for catalog and security checks. PL/pgSQL function checks were skipped because `plpgsql_check` was unavailable.

### Offline age checks on both sites

After Ready offline, each browser reloaded through its service worker. Changing only the invented Shopkeeper age gave the following results on both sites.

| Scheme | Likely eligible | Need more information | Not eligible |
| --- | --- | --- | --- |
| PMJJBY | 49 | 50 | 51 |
| PMSBY | 68 | 69 and 70 | 71 |

- Both sites displayed the Telugu nearer-birthday notice at each referral age, the PM-SYM pension reminder in English, the PM-KMY caution and the warning that the trader online route was unconfirmed. The earlier preview check also covered the Telugu pension reminder, Telugu print view and NTR draft notices.
- At age 50, both planners put PMJJBY under Things to confirm. Only PMSBY appeared in the bank application list and restored checklist. Next family cleared the restored view.
- Importing the unedited revision 6 Shopkeeper sheet image in offline preview flagged the two insurance changes from scheme version 3 to 4. APY and trader pension stayed at version 3. The pending passbook remained visible alongside the offline limitation.

### Production demo check

A separate production run used the original Shopkeeper age. At step 17, changing existing PMSBY cover to **Not sure** reduced four likely matches to three. The plan put PMSBY under Things to confirm and listed APY and PMJJBY at the bank. The Telugu action sheet rendered. After an offline reload, importing the continuation QR image restored APY, PMJJBY and the trader pension with its pending passbook. PMSBY was absent. The scanner warned that an online comparison was unavailable. Next family cleared the restored view.

The home screen had four paths. Offline, the invented passbook displayed “Possible cover found. Confirm with your bank.” These browser checks cover the tested flows and public data. They do not establish identical deployment files, shared accounts or shared reports.

[CI on the application changes](https://github.com/bharath0757/SchemeSahayak/actions/runs/52346975416) passed. Physical camera scanning, paper printing and volunteer pilot checks remain with the owner.

## Historical checks · 28 December 2026

This historical read-only checkpoint compared the revision 4 deployments. A subsequent revision 6 parity check appears below. It is separate from the [deployment-day evidence](final-release.md). No deploy, database change, account creation or report submission was performed.

## Environment status

The official Amplify Gen 3 `ListDeploymentsForEnvironment` API confirmed that the newest deployment in each environment succeeded:

| Environment | Public URL | Deployment ID | Backend branch |
| --- | --- | --- | --- |
| Production | [Public app](https://schemesahayak.amplify.app) | zd7sqvochd | production |
| Preview | [Preview app](https://preview-ljj4--schemesahayak.amplify.app) | 336madg2di | source-upload |

The two frontend URLs and Data API origins are distinct. The public endpoints differ because the environments have their own backend branches. The compiled entry scripts have different hashed filenames, while the stylesheet filename matched. This check verifies observed parity, not byte-for-byte equality of every deployed file.

## Fresh signed-out browser check

Two separate Playwright Chromium contexts at 360 × 800 CSS pixels were used. No user session or real family data was loaded. Both sites were allowed to reach Ready offline before checking the downloaded catalog and reopening offline.

| Check | Production | Preview | Match? |
| --- | --- | --- | --- |
| Public home page | HTTP 200 | HTTP 200 | Yes |
| Public catalog GET | HTTP 200 | HTTP 200 | Yes |
| Reviewed rows | 1 | 1 | Yes |
| Catalog version | 4 | 4 | Yes |
| Public records | 8 | 8 | Yes |
| Full scheme record content | Same canonical JSON | Same canonical JSON | Yes |
| Home text and four paths | Same | Same | Yes |
| Scheme rules data origin | Downloaded schemes | Downloaded schemes | Yes |
| Offline reload | Service worker, downloaded v4 | Service worker, downloaded v4 | Yes |
| Invented Shopkeeper result statuses | 4 likely eligible, 4 not eligible | 4 likely eligible, 4 not eligible | Yes |

Record comparison sorted JSON object keys but preserved array order. It included the entire scheme record set, not just IDs and revision numbers. The earlier full release evidence documents claim, print, QR and Passbook checks; these were not all repeated in this parity check. One initial comparison script failed before opening either site because its test runner did not expose `require`; the corrected script completed both contexts. No application error was observed.

## Interpretation

At this earlier checkpoint both environments were on the same verified catalog and tested user-facing release. Use production for the competition video, article and judging. Preview is for checking proposed changes, not an alternate permanent judging link. Different database branches and separate site origins mean a change to one does not imply a change to the other. A future release still requires source review, tests, a preview check and owner approval for production.

GitHub documentation can be edited without redeploying the two environments. The deployed source checkpoint is [7c669d78](https://github.com/bharath0757/SchemeSahayak/tree/7c669d78c23e7a2585250545f2dc8689ea5dfe1e). The submission-only commit [80a2122](https://github.com/bharath0757/SchemeSahayak/commit/80a2122ecd75c40863b3c14cd7290c626f7a5392) passed [CI run 52243512928](https://github.com/bharath0757/SchemeSahayak/actions/runs/52243512928). It did not change the application or migrations.

References: [official deployment CLI](https://docs.aws.amazon.com/cli/latest/reference/amplifygen3/deploy.html) and [deployment list API](https://docs.aws.amazon.com/cli/latest/reference/amplifygen3-api/list-deployments-for-environment.html).

## Historical parity — revision 6

After owner approval, production deployment `l585jvdb3s` succeeded; preview deployment `ht2bo4xjm0` was already verified. Independent fresh signed-out browser checks confirmed HTTP 200 for both sites and both public catalog GETs, one reviewed revision 6 row each, eight schemes each, and all eight review flags false. Both full record sets matched the canonical generated migration payload and both rules screens displayed Downloaded schemes / Catalog version 6. Production additionally reopened downloaded revision 6 using the service worker while offline. These checks establish catalog parity but do not assert byte-for-byte identity of all assets or shared accounts/reports. See [Telugu-approved release evidence](telugu-approval.md).
