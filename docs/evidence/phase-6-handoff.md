# Phase 6 preview checks

## Build and workflow

The project uses the installed AWS Agent Toolkit aws-amplify version 3 with Gen 3 source uploads. Reviewed the existing app configuration, the deployment reference and [AWS deploy command](https://docs.aws.amazon.com/cli/latest/reference/amplifygen3/deploy.html). The AWS connector's ListApps and GetApp checks found the existing app, backend READY, with no Git source configured. No backend, plan or integration changes are part of this phase.

For Phase 5 preview deployment `9v4rm9vfd3` the owner applied the report constraint and ran `aws amplifygen3 db lint --env preview`. Catalog and security lint returned zero rows. The local image lacked plpgsql_check and skipped function checks. Phase 6 adds no migrations.

## Automated results

[Run 51972386163](https://github.com/bharath0757/SchemeSahayak/actions/runs/51972386163) passed lint, strict types, eight scheme validations, unit coverage, both builds, browser flows, PostgreSQL isolation, dependency audit and secret scanning. The first Lighthouse performance run on the preceding commit scored 83. After deferring the optional SDK work until idle with a one-second timeout, the same mobile check measured 100 for performance and 100 for accessibility. Runner conditions vary.

The offline QR test rasterizes each SVG path and checks the decoded value against the corresponding source in the snapshot. It covers eleven links across eight records. The handoff tests simulate Web Share, clipboard access and local and remote voice availability. A physical phone and a printed sheet are still needed to assess real scans and voice quality.
