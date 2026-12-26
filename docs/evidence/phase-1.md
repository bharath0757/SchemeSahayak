# Amplify setup, 26 December 2026

Before writing code, Get-Content "$HOME\.agents\skills\aws-amplify\SKILL.md" returned
`name: aws-amplify` and `version: 3`. Get-Content on its .aws-skill-metadata returned
`{"version": "v3"}`. Get-FileHash on SKILL.md returned SHA256
`14FF3D0279A0B3CD783EF6F13881CD97FBFE05A9FF7FE2BF0679A6974CFFF551`.

I read the installed getting-started, backend-start, backend-deploy,
backend-migrations-create, backend-auth-data-api and backend-sdk-client references.
They determined the Vite dist target, backend block, timestamped SQL, grants and
RLS policy, and the browser SDK query with only the publishable key.
I prepared the migration by hand because the CLI was unavailable.

- `aws amplifygen3 app list` returned "The term 'aws' is not recognized".
- `npm view react version` failed with ENOTFOUND registry.npmjs.org.
- These initial shell failures were followed by the successful owner-run deployment below.

References: [configuration](https://docs.aws.amazon.com/amplify/latest/userguide/build-settings-configuration.html),
[roles](https://docs.aws.amazon.com/amplify/latest/userguide/backend-keys.html),
[deploy](https://docs.aws.amazon.com/cli/latest/reference/amplifygen3/deploy.html),
[pricing](https://aws.amazon.com/amplify/pricing/).

## Preview verification, 26 December 2026

Owner PowerShell output, summarized and redacted:

- `aws amplifygen3 app list` returned no apps in the selected account and region.
- `aws amplifygen3 deploy` created schemesahayak in ap-south-1, preview deployment
  `31qfsuzdnf`. Migration `20261226040400_public_probe` applied. Build and
  deployment succeeded in 51 seconds total. Backend READY, health HTTP 200.
- [Preview](https://preview-ljj4--schemesahayak.amplify.app) responded with HTTP 200.
- Default sign-in branding remains App. Database security lint was skipped because
  the local backend image was unavailable. No plan confirmation or production release recorded.

Independent Playwright check in a new browser context:

1. Opened the preview without signing in. HTTP 200, no login wall.
2. Observed GET /rest/access_probe with only the select parameter, publishable
   key present, no Authorization or Cookie header. No client-side row filter.
3. HTTP 200 body was exactly `[{"id":"public-check"}]`. The seeded draft was absent.
4. The page showed “Only the published test row was returned.”

This verifies anonymous read filtering for the test table only. It does not test
write restrictions or replace `aws amplifygen3 db lint --env preview`.
To repeat, set PREVIEW_URL to the preview link above and run `npm run e2e`
with dependencies and Playwright Chromium installed.

## Preview database lint, 26 December 2026

Owner PowerShell transcript, summarized after the separate lint run:

- `aws amplifygen3 db lint --env preview` verified local backend image 1.2.1.
- Catalog and security checks ran. Output was `(0 rows)` at the default reporting level.
- The CLI skipped PL/pgSQL function checks because plpgsql_check was unavailable.
  Migration 20261226040400_public_probe defines no functions.

This resolves the skipped database security lint from the preview deployment.
