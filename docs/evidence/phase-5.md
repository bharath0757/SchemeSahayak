# Phase 5 preview verification, 26 December 2026

Owner PowerShell summary, with account and identity details omitted:

- `aws amplifygen3 deploy` deployed wwifnnb62a to [preview](https://preview-ljj4--schemesahayak.amplify.app) in 49 seconds. Migration 20261226060000_rule_reports applied, two earlier migrations skipped. Health and hosting returned HTTP 200.
- Deployment skipped automatic lint. The separate `aws amplifygen3 db lint --env preview` returned (0 rows) for catalog and security checks at the default level. The CLI skipped PL/pgSQL function checks because plpgsql_check was unavailable. The report migration defines no functions.

## Browser verification

A fresh 360 × 800 browser session reached the app without login. The farm worker example had four likely matches. Escape closed the volunteer dialog and restored focus to its trigger.

The first test registered a synthetic volunteer and fetched an empty list, then timed out locating the form before submission. A fresh run selected the three comboboxes by role. The report POST returned HTTP 201. Its JSON keys were issue, rule_key and scheme_id only. The submitting account saw one report after signing out and back in. A different new account saw zero. Local and session storage were empty at the end. No page errors were observed on the completed run.

Three synthetic preview accounts and one test report (APY, age, unclear) were created across both runs. Exclude it from substantive rule review. No deletions or production changes were performed.

[Code and CI checks](https://github.com/bharath0757/SchemeSahayak/actions/runs/51903466768) used separate test environments. Lighthouse scores were measured in CI, not against the deployed site.
