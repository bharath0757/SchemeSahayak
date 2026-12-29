# Production and preview checks

## 29 December 2026 · Preview 8 and production 6

Production approval is pending. The two public sites serve different catalogs. All checks below used invented examples in signed-out Playwright contexts at 360 × 800 CSS pixels.

| Check | [Preview](https://preview-ljj4--schemesahayak.amplify.app) | [Production](https://schemesahayak.amplify.app) |
| --- | --- | --- |
| Hosting / public catalog GET | HTTP 200 / 200 | HTTP 200 / 200 |
| Reviewed rows | 1 | 1 |
| Revision / schemes | 8 / 8 | 6 / 8 |

The owner's CLI transcript records preview deployment `t4dshm9fqv` in 34 seconds. It applied [one new migration](../../migrations/20261228171926_publish_reviewed_catalog_v8.sql), skipped seven and reported health HTTP 200. The deploy skipped inline lint. The separate owner-run `aws amplifygen3 db lint --env preview` verified image 1.2.1 and returned zero rows. Catalog and security checks ran. PL/pgSQL checks were skipped because `plpgsql_check` was unavailable.

The browser independently matched the downloaded preview records against the SQL payload after sorting object keys. After Ready offline, a service-worker reload retained Downloaded schemes / Catalog version 8. Changing only the invented Shopkeeper age produced these results offline.

| Scheme | Likely eligible | Need more information | Not eligible |
| --- | --- | --- | --- |
| PMJJBY | 49 | 50 | 51 |
| PMSBY | 68 | 69 and 70 | 71 |

- The Telugu nearer-birthday notice appeared at each referral age. The worker pension reminder appeared in English and Telugu, including the Telugu print view. The trader guide warned that the online route was unconfirmed and retained the PM-KMY caution. The separate NTR check kept both draft and demo notices.
- At age 50 the plan placed PMJJBY under Things to confirm. The bank application and restored checklist contained PMSBY only. Next family cleared the restored view.
- Importing the unedited revision 6 Shopkeeper sheet image in offline preview flagged the two insurance changes from scheme version 3 to 4. APY and trader pension stayed at version 3. The pending passbook remained visible alongside the offline limitation.
- [CI on the deployed source checkpoint](https://github.com/bharath0757/SchemeSahayak/actions/runs/52347619235) passed. Physical camera, paper printing and volunteer pilot checks remain with the owner. No production deployment was requested or performed during verification.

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

Both environments are on the same verified catalog and tested user-facing release. Use production for the competition video, article and judging. Preview is for checking proposed changes, not an alternate permanent judging link. Different database branches and separate site origins mean a change to one does not imply a change to the other. A future release still requires source review, tests, a preview check and owner approval for production.

GitHub documentation can be edited without redeploying the two environments. The deployed source checkpoint is [7c669d78](https://github.com/bharath0757/SchemeSahayak/tree/7c669d78c23e7a2585250545f2dc8689ea5dfe1e). The submission-only commit [80a2122](https://github.com/bharath0757/SchemeSahayak/commit/80a2122ecd75c40863b3c14cd7290c626f7a5392) passed [CI run 52243512928](https://github.com/bharath0757/SchemeSahayak/actions/runs/52243512928). It did not change the application or migrations.

References: [official deployment CLI](https://docs.aws.amazon.com/cli/latest/reference/amplifygen3/deploy.html) and [deployment list API](https://docs.aws.amazon.com/cli/latest/reference/amplifygen3-api/list-deployments-for-environment.html).

## Historical parity — revision 6

After owner approval, production deployment `l585jvdb3s` succeeded; preview deployment `ht2bo4xjm0` was already verified. Independent fresh signed-out browser checks confirmed HTTP 200 for both sites and both public catalog GETs, one reviewed revision 6 row each, eight schemes each, and all eight review flags false. Both full record sets matched the canonical generated migration payload and both rules screens displayed Downloaded schemes / Catalog version 6. Production additionally reopened downloaded revision 6 using the service worker while offline. These checks establish catalog parity but do not assert byte-for-byte identity of all assets or shared accounts/reports. See [Telugu-approved release evidence](telugu-approval.md).
