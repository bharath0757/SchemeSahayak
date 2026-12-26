# Phase 4 preview verification, 26 December 2026

The owner ran `aws amplifygen3 deploy`. [Preview](https://preview-ljj4--schemesahayak.amplify.app)
deployment sforcmvg33 completed in 50 seconds. Migration
20261226053000_public_catalog applied and the earlier migration was skipped.
The backend health endpoint and home page returned HTTP 200.

The deploy skipped automatic lint. The owner's subsequent
`aws amplifygen3 db lint --env preview` verified local backend image 1.2.1.
Catalog and security checks returned (0 rows) at the default reporting level.
PL/pgSQL function checks were skipped because plpgsql_check was unavailable.
The catalog migration defines no functions.

## Independent browser test

A fresh signed-out Playwright context at 360 × 800 opened the deployment.
The scheme_catalog GET used a publishable key without cookies or an
Authorization header. HTTP 200 returned an empty array. The app showed
Ready offline and bundled version 1.

After disconnecting the context, a reload returned HTTP 200 from the service
worker. The shopkeeper example showed five schemes and a missing passbook.
English and Telugu PDFs each contained one A4 page. The Telugu font loaded
offline and the Telugu sheet fit the viewport without horizontal scrolling.

Next family removed the sheet. The new form had a blank age and no selected
choices. Local and session storage were empty and Cache Storage contained
no /rest/ requests. No page errors were observed.

This verifies fallback with no published release. The newer-release and outage
test used a simulated API in [CI](https://github.com/bharath0757/SchemeSahayak/actions/runs/51901502750).
Telugu wording still needs owner review. Production was unchanged.
