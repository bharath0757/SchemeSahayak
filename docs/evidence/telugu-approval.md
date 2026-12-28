# Telugu approval release

## Scope

The owner explicitly approved the Telugu text for the main interface and eight published schemes, and asked to remove their draft labels. NTR Bharosa must remain a draft. This approval is linguistic only: it does not resolve outstanding policy/source questions or approve factual guides, benefit amounts or eligibility. The [owner checklist](../owner-review.md) records the approved Telugu boxes separately.

The new source bundle is revision 5; the new published release is revision 6 (strictly above the previous published revision 4 and new bundled revision). All eight records have `teluguReviewRequired: false` and individual versions increase by one. Rule thresholds, exclusions, steps, documents, text, source URLs and last-checked dates are otherwise identical to revision 4. Guide version pointers match the new record versions, but guide status remains draft. The NTR Bharosa data and draft schema retain `status: demo` and `teluguReviewRequired: true`.

The direct language switch, results, print and shared checklist no longer label approved text as draft. The label remains conditional for any genuinely unreviewed scheme and within the NTR draft. The old QR code may flag a version change; it is a conservative review prompt, not evidence that an eligibility rule changed.

## Publication and cache compatibility

- Installed AWS Agent Toolkit Amplify skill v3 was confirmed. Followed its migration guidance and current [AWS migration creation](https://docs.aws.amazon.com/cli/latest/reference/amplifygen3/local/migration/create.html), [deploy](https://docs.aws.amazon.com/cli/latest/reference/amplifygen3/deploy.html) and [database lint](https://docs.aws.amazon.com/cli/latest/reference/amplifygen3/db/lint.html) references.
- Ran `aws amplifygen3 local migration create --description "publish reviewed catalog v6"`. CLI created `20261228164143_publish_reviewed_catalog_v6.sql`. The new SQL is generated using the pinned publication function and canonical payload SHA-256 `af13965afdfee239ce2c2a32df4b871ea28d67ed170094eaf88d9e9530bc89e6`.
- Compared all previous migration SHA-256 hashes before and after editing; all six are unchanged. The new migration retires the former published revision and inserts the new reviewed row atomically. Existing grants and row-level security stay unchanged.
- The standard scheme schema accepts both boolean values, not missing or string flags. The pension draft schema still requires true. The new public cache uses v3 keys; v1 and v2 remain intact. Older clients require true and reject the new release, continuing with their last good catalog or bundled snapshot. CI builds the archived eight-scheme v4 client to check that behaviour online, offline and through a complete service-worker upgrade, in addition to the older five-scheme compatibility checks.
- Corrected the Vite native configuration warning by adding the TS extension and the Workbox unmatched glob warning by removing the obsolete standalone jsQR glob. The scanner remains in the reader chunk; the offline build verifies required chunks and the browser tests exercise decoding offline.

## Verification and rollout checkpoint

At the preview checkpoint, production remained at revision 4 until separate owner approval. The owner subsequently approved and deployed revision 6 to production (see below). The local dependency cache was incomplete (`ENOTCACHED` from `npm ci --offline`); full checks are run through GitHub Actions. No real family data, new service or plan change is involved. The local CLI credential check (`aws amplifygen3 app list`) could not reach STS, so the owner ran the preview deploy and DB lint from their unrestricted PowerShell. Live verification and the owner's separate lint transcript are recorded below. Do not redeploy to production without explicit owner approval.

## CI results (28 December 2026)

[CI run 52340601328](https://github.com/bharath0757/SchemeSahayak/actions/runs/52340601328) passed for [d2f26c4](https://github.com/bharath0757/SchemeSahayak/commit/d2f26c490c8238ece050adf2323d7d9d03855f4e).

| Check | Observed result |
| --- | --- |
| ESLint, strict types, validation, build | Passed |
| Unit tests | 109 passed |
| Domain line / statement / function coverage | 100% |
| Domain branch coverage | 98.66% |
| E2E default | 41 passed, 3 conditional skips |
| SDK-configured browser tests | 34 passed |
| Disposable database grants/policies and Gitleaks | Passed |
| npm audit | 0 vulnerabilities reported |
| Legacy five-scheme and interrupted installation tests | Passed |
| Archived eight-scheme client / upgrade | Retained v4; upgraded app used v6 offline without overwriting v2 |
| Eight-scheme evaluation p95 | 0.868 ms |
| Initial JS gzip | 170,036 bytes |
| Mobile Lighthouse 13.9.1 | Performance 99, accessibility 100 |

The current app build no longer emits the two identified Vite/Workbox warnings. The archived build intentionally uses unchanged historic source and still emits its original warnings. The new SQL file hash matches the generated migration; all six earlier files remain unchanged. A signed-out check before the new deployment found both public URLs answering HTTP 200 with one reviewed revision 4 row and eight true flags. That confirms production remained on the prior release; it does not prove preview revision 6.

## Live preview verification

The official AWS deployment-list API returned preview deployment `e1uac3q9y0` with status SUCCEEDED (branch `source-upload`). In a fresh signed-out 360 × 800 Playwright browser, [preview](https://preview-ljj4--schemesahayak.amplify.app) returned HTTP 200 from hosting and the public catalog API. One reviewed revision 6 row contained all eight records with false Telugu review flags. Canonical content matched the migration exactly. The rules screen showed Downloaded schemes / Catalog version 6.

- No generic Telugu draft label appeared in the language switch, eight sample results, family print sheet or plain-text share preview. Telugu print-medium rendering remained available.
- The separate NTR Bharosa guide retained both its draft and demo notices. Factual guide statuses remain draft.
- The invented Shopkeeper produced four likely eligible and four not eligible outcomes. Offline reload came from the service worker, showed downloaded revision 6 and used the new public v3 cache.
- A separate fresh signed-out browser retrieved HTTP 200 from [production](https://schemesahayak.amplify.app), with eight records at revision 4 and every Telugu flag still true. No production deploy was performed.
- Preview database lint: the owner supplied the separate lint transcript for the subsequent redeployment below. The disposable PostgreSQL CI grant/RLS tests also passed.

## Owner redeployment and database lint

The owner ran `aws amplifygen3 deploy --env preview` and reported deployment **ht2bo4xjm0** succeeded in 36 seconds. The existing preview backend branch `source-upload` reported READY. No migration was reapplied (0 applied, 7 skipped). Hosting and backend health returned HTTP 200.

The owner then ran `aws amplifygen3 db lint --env preview`. It verified local backend image 1.2.1 and returned `(0 rows)` at the default reporting level. Catalog and security checks ran; `plpgsql_check` was not installed, so PL/pgSQL function checks were skipped. This is a clean reported result for the checks that ran, not an exhaustive function audit.

An independent fresh signed-out browser rechecked both URLs after this redeployment. Preview hosting and catalog GET returned HTTP 200, one reviewed revision 6 row contained eight false Telugu flags, and Scheme rules reported Downloaded schemes / Catalog version 6 both online and after service-worker reload offline. Production hosting and catalog GET remained HTTP 200, with one reviewed revision 4 row and all eight original true flags; its offline reload also retained revision 4.

## Approved production release — 28 December 2026

The owner explicitly approved production after the preview checkpoint and ran `aws amplifygen3 deploy --env production` from the tested local source. Deployment **l585jvdb3s** succeeded in 31 seconds (migration 22s, build 5.7s, deployment 1.5s). The backend reported READY on branch `production`: one migration applied (`20261228164143_publish_reviewed_catalog_v6`), six skipped, health HTTP 200 and hosting HTTP 200. The official AWS `ListDeploymentsForEnvironment` API independently confirmed the deployment's SUCCEEDED status. No additional deployment was performed.

The owner separately ran `aws amplifygen3 db lint --env production`; verified backend image 1.2.1; result `(0 rows)`. Catalog and security checks ran. The warning that `plpgsql_check` is not installed means PL/pgSQL function checks were skipped. This does not constitute an exhaustive function audit.

Fresh signed-out Playwright contexts (360 × 800 CSS pixels) reported:

| Check | Production | Preview |
| --- | --- | --- |
| Hosting and public catalog GET | HTTP 200 / 200 | HTTP 200 / 200 |
| Reviewed rows | 1 | 1 |
| Revision | 6 | 6 |
| Scheme count | 8 | 8 |
| All eight Telugu flags false | Yes | Yes |
| Canonical records match the generated SQL payload | Yes | Yes |
| Scheme rules | Downloaded schemes / Catalog version 6 | Downloaded schemes / Catalog version 6 |

In production, all four home choices were visible. The invented Shopkeeper returned four likely eligible and four not eligible results. No generic Telugu draft notice appeared on the language selector, results, Telugu sheet or checklist share text; the separate NTR draft still displayed both draft and demo notices. Print-medium Telugu content was visible. After disabling connectivity, the page reloaded through the service worker, retained downloaded revision 6 and used the `scheme-public-v3` cache. A separate fresh context opened Passbook Detective and the invented passbook, which displayed “PMSBY · Possible cover found. Confirm with your bank.” No user account or report was created.

Production and preview now match at catalog revision 6; they are still isolated environments. Source CI results are unchanged. These checks used invented data and simulated mobile viewport/offline conditions; physical phone, camera, OS-level print/share/voice and field pilot remain manual verification items. No new feature, service or paid plan was introduced.
