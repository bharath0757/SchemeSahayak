# Phase 6 preview checks

## Build and workflow

The project uses the installed AWS Agent Toolkit aws-amplify version 3 with Gen 3 source uploads. Reviewed the existing app configuration, the deployment reference and [AWS deploy command](https://docs.aws.amazon.com/cli/latest/reference/amplifygen3/deploy.html). The AWS connector's ListApps and GetApp checks found the existing app, backend READY, with no Git source configured. No backend, plan or integration changes are part of this phase.

For Phase 5 preview deployment `9v4rm9vfd3` the owner applied the report constraint and ran `aws amplifygen3 db lint --env preview`. Catalog and security lint returned zero rows. The local image lacked plpgsql_check and skipped function checks. Phase 6 adds no migrations.

## Automated results

[Run 51972386163](https://github.com/bharath0757/SchemeSahayak/actions/runs/51972386163) passed lint, strict types, eight scheme validations, unit coverage, both builds, browser flows, PostgreSQL isolation, dependency audit and secret scanning. The first Lighthouse performance run on the preceding commit scored 83. After deferring the optional SDK work until idle with a one-second timeout, the same mobile check measured 100 for performance and 100 for accessibility. Runner conditions vary.

The offline QR test rasterizes each SVG path and checks the decoded value against the corresponding source in the snapshot. It covers eleven links across eight records. The handoff tests simulate Web Share, clipboard access and local and remote voice availability. A physical phone and a printed sheet are still needed to assess real scans and voice quality.

## Signed-out preview

The owner ran `aws amplifygen3 deploy --env preview` for `ue8imxb707`. Hosting and backend health returned 200. Four migrations were already applied. No new migrations ran.

A clean 360 px browser loaded the bundled catalog v3, disconnected and reloaded through the service worker. Scheme rules listed eight schemes and eleven source links. Three generations produced 24 decisions and 33 codes across the family's three pages. English and Telugu each printed to three PDF pages. No local Telugu voice was present, and the speech control was hidden. Next family cleared the session. A separate 390 px check found that focusing the sheet scrolled the controls out of view. The follow-up focuses Back without scrolling, with a phone-sized test for keyboard focus and visibility.

## Final preview

[CI run 51973043750](https://github.com/bharath0757/SchemeSahayak/actions/runs/51973043750) passed after the focus fix. The owner deployed preview `p3r1tx1apa`. Amplify reported a ready backend, HTTP 200 for hosting and health, and zero new migrations. No production deployment ran.

In a fresh signed-out browser at 390 × 844, an offline reload used the service worker. The Shopkeeper action sheet opened at scroll position 0 with Back focused and the Print and Review controls in view. Its eleven source codes fit on one PDF page. At 360 × 800, the three-generation sample showed seven likely matches, one unresolved check and sixteen failed checks. Both languages produced three pages. The rules screen listed all eight schemes and eleven links. Next family cleared the age field and the browser reported zero local or session storage keys. The device advertised no local Telugu voice, and no speech control appeared.
