# Final production verification · 26 December 2026

The owner approved the Basic release and ran `aws amplifygen3 deploy --env production` in the tested working directory. The owner’s redacted CLI summary reported deployment gj119jkyke in ap-south-1. The build took 47 seconds and deployment completed in 61 seconds. Two migrations applied, ending with 20261226060000_rule_reports. The original probe migration was already applied. Health and hosting returned HTTP 200.

The deployment skipped automatic database lint. The subsequent owner command `aws amplifygen3 db lint --env production` verified local backend image 1.2.1. Catalog and security checks returned (0 rows) at the default reporting level. The optional plpgsql_check extension was absent, so PL/pgSQL function checks did not run. The three project migrations define no functions.

## Fresh browser checks

Before release, production showed the original access probe. After release, [production](https://schemesahayak.amplify.app) returned HTTP 200 and opened the checker without login. Two separate clean Playwright sessions checked the following behavior.

| Check | Observed result |
| --- | --- |
| Public catalog | GET returned HTTP 200 and an empty array with a publishable key, no Authorization header and no cookie. The bundled release was v1. |
| Optional reporting | The sign-in dialog opened and could be dismissed. No production account creation or report submission was attempted. |
| Offline startup | After Ready offline, a disconnected reload returned HTTP 200 from the service worker. |
| Printing | All five schemes were on the shopkeeper sheet. The Telugu font loaded offline. Each language produced a one-page A4 PDF. |
| Document and rule separation | Marking the passbook ready cleared the missing item while the trader pension stayed likely eligible. Changing the age to 72 produced five negative decisions. |
| Other samples | Farm worker had four likely matches. Retired couple had five negative decisions. |
| Reset | New check had blank age, no selected choices and five unconfirmed checklists. |
| Browser checks | No page errors or horizontal overflow observed at the sampled mobile and desktop widths. Local and session storage were empty after reset. No Data API paths were found in Cache Storage. |

The online sample run observed only village illustration requests after initial load. These checks do not establish all possible privacy or accessibility properties. [Preview](phase-5.md) covered authenticated reporting and two-account isolation. [CI](https://github.com/bharath0757/SchemeSahayak/actions/runs/51903466768) covered simulated catalog updates and performance. No production billing statement was inspected.
