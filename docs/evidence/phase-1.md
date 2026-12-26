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
- No AWS identity, plan, region, preview or production environment verified.
- No live read result yet. Unit fixtures cannot prove server enforcement.

References: [configuration](https://docs.aws.amazon.com/amplify/latest/userguide/build-settings-configuration.html),
[roles](https://docs.aws.amazon.com/amplify/latest/userguide/backend-keys.html),
[deploy](https://docs.aws.amazon.com/cli/latest/reference/amplifygen3/deploy.html),
[pricing](https://aws.amazon.com/amplify/pricing/).
