# Production smoke test, 26 December 2026

The owner approved production and ran `aws amplifygen3 deploy --env production`.
Deployment gp9ir7mbvg succeeded in ap-south-1 after 54 seconds. The owner’s
CLI reported one applied migration (20261226040400_public_probe), backend
READY and HTTP 200 from health and hosting. Automatic security lint was skipped.

A separate Playwright test opened [production](https://schemesahayak.amplify.app)
in a clean browser context. Both page and GET /rest/access_probe returned 200.
The request contained a publishable key, no cookies or authorization header,
and only the select parameter. Exactly one row was returned, public-check.
The browser displayed “Only the published test row was returned.”

This verifies the probe on the production database. The five scheme records
are still under review. No family screening interface is published.

## Production database lint

After deployment, the owner ran `aws amplifygen3 db lint --env production`
in PowerShell. The CLI verified local backend image 1.2.1 and ran the catalog
and security checks. It returned `(0 rows)` at the default reporting level.

The CLI skipped PL/pgSQL function checks because the plpgsql_check extension
was unavailable. The sole deployed migration, 20261226040400_public_probe,
defines no functions. This result covers the probe schema only.
