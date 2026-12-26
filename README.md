# SchemeSahayak

A volunteer-facing welfare screening project for AWS Amplify Your Ideas (#social-good).
Phase 3 adds an English questionnaire and results for one applicant at a time.
The [production deployment](https://schemesahayak.amplify.app) was last verified with the Phase 1 probe.
The Phase 4 checker runs on-device. A public catalog read at startup can refresh the five schemes.
No family answers are sent. A check keeps the same catalog until Next family.

## Optional rule reporting

After clearing a family, choose Report a wrong rule on the home screen.
Sign in or create a volunteer account with an email and a 12–128 character
password. Choose a scheme, rule and issue. Review the official source before
submitting. My reports shows your submissions. Sign out when done.

Reporting requires an online Gen 3 backend with the report migration.
The screening flow does not require an account. Local builds without a configured
backend show the reporting availability message. See [security notes](SECURITY.md).

## Phase 5 measurements

[CI run 51902989098](https://github.com/bharath0757/SchemeSahayak/actions/runs/51902989098)
passed 47 unit tests and measured 100% domain coverage. Six browser tests
passed in the local build. The SDK build ran the two configuration-dependent
tests and repeated the dialog accessibility test. No live AWS accounts were used.

Lighthouse 13.9.1 measured 99 performance and 100 accessibility on the
local SDK-enabled home page using a dummy backend origin. Largest contentful
paint was 2.0 s, total blocking time 10 ms and layout shift 0. All JS chunks
in dist/assets together measured 174,957 gzip bytes. Five-scheme evaluation
was 0.527 ms at p95 in the synthetic CI run. Results vary by network and device.

CI runs `node scripts/performance.mjs` after the SDK build. It uses the
Lighthouse 13 CLI as a test tool and fails below 90 in either category.
The checks supplement manual keyboard, language and assistive technology review.

## Offline use and action sheets

Run `npm run build` then `npm run preview`. Open the app online and wait for
Ready offline before disconnecting. Reload the same URL and try a sample.
The service worker requires HTTPS or localhost. Clearing site data or browser
eviction can remove offline access. Close all tabs to activate a waiting update.
Links to official sources require connectivity.

From results, select Open action sheet, choose English or Telugu, and print
on A4 portrait at default scale. The Telugu sheet is a draft for owner review.
The questionnaire remains English. Only a user-initiated print or saved PDF
should leave the device. Handle printed sheets as private material.

Vite PWA precaches first-party assets including the locally packaged Noto Sans
Telugu font, added for offline script support. Node 24 runs the snapshot builder
before development, tests, type checking and builds. The migration adds a read-only
public catalog with no initial rows. After review, publish a complete release
in a separate migration with a higher revision and bump each changed record’s
version. The browser retains the last valid release in Cache Storage, falls back
to bundled JSON and ignores incomplete, stale and incompatible updates.
The current printable layout supports the five bundled IDs. Expanding the set
requires translation and pagination review.

[Phase 4 checks](https://github.com/bharath0757/SchemeSahayak/actions/runs/51900640432)
passed 43 unit tests and five Chromium tests. Offline tests generated single-page
A4 PDFs for the shopkeeper and unanswered profiles in both languages. The SDK-enabled
entry chunk was 103.16 kB gzip, excluding deferred chunks and fonts. Review Telugu
with a native reader before distribution. These are CI checks, not a live deployment.

## One-minute walkthrough

Choose Shopkeeper. Open the trader pension checklist and mark the missing passbook ready.
Eligibility stays the same. Edit the age to 72 and review the five age decisions.
Choose Next family and start a new check with blank answers. Unknown answers are allowed.
The three examples are fictional. No volunteer login is required.

## Phase 2 screening

Run `npm run validate-schemes` to check the five Central records and `npm test`
to run the rules, boundary cases and V8 coverage. The Vitest coverage provider
enforces 90% for domain lines, statements, functions and branches.

Use `evaluate(catalog, answers, readiness)` from src/domain/evaluate.ts for
one prospective applicant at a time. Inputs are validated in memory. Omitted or
null answers mean unknown. Failed requirements and triggered exclusions outrank
uncertainty. A checklist response of false means missing. Unknown readiness
is separate. The engine returns reasons, sources, steps and a demo warning.
The synthetic test profile is not a household record.

### Official sources for review

- [Pradhan Mantri Jeevan Jyoti Bima Yojana](https://financialservices.gov.in/pmjjby)
- [Pradhan Mantri Suraksha Bima Yojana](https://jansuraksha.gov.in/Files/PMSBY/English/FAQ.pdf)
- [Atal Pension Yojana](https://pfrda.org.in/en/web/pfrda/schemes/atal-pension-yojana-apy) · [Further guidance 1](https://pfrda.org.in/w/faqs/atal-pension-yojana) · [Further guidance 2](https://pfrda.org.in/documents/33652/676426/APY%2BFAQs.pdf#page=3)
- [Pradhan Mantri Shram Yogi Maan-dhan](https://labour.gov.in/sites/default/files/pmsym.pdf)
- [National Pension Scheme for Traders and Self Employed Persons](https://www.pib.gov.in/PressReleaseIframePage.aspx?PRID=1584837&lang=2&reg=48) · [Further guidance 1](https://www.labour.gov.in/static/uploads/2026/06/4b7ec0e8206aa4860576d6f75b432e97.pdf#page=156)

Checked 26 December 2026 for new enrolment only. These checks are preliminary.
APY at 40 and PMSBY at 70 need provider confirmation because whole years
cannot establish the exact cutoff. See data/schemes for all criteria.
Telugu names await owner review. No real scheme has been published to Postgres.

## Try the scaffold

Use Node 24 and npm. Run `npm install`, then `npm run dev`. Open the printed URL.
Without a backend the page says public access is untested. Check again repeats the test.

Run `npm run lint`, `npm run typecheck`, `npm test`, `npm run build`,
`npx playwright install chromium`, `npm run e2e` and `npm audit --audit-level=high`.
Browser tests use local preview by default. Set PREVIEW_URL to test a deployed Phase 3 build.
[Phase 2 CI](https://github.com/bharath0757/SchemeSahayak/actions/runs/51898437936)
validated five records and passed 42 unit tests with 100% domain coverage
(statements, branches, functions and lines). Five-scheme evaluation took
0.429 ms at the 95th percentile across 100 synthetic runs on the CI runner.
This is not a phone benchmark. One local-mode Playwright/axe test passed.
The URL-dependent test was skipped in CI. See the separate
[production browser check](docs/evidence/production.md).
Audit reported zero vulnerabilities in this run.

The first [CI run](https://github.com/bharath0757/SchemeSahayak/actions/runs/51894892470)
passed lint, types, two unit tests, build and one browser test. The live test was skipped.
The local-mode JS bundle was 88.05 kB gzip. This excludes the live SDK chunk.
Audit flagged GHSA-q747-mqgr-4gh7, prompting a better-auth override to 1.7.16.

## Preview gate

See [skill evidence](docs/evidence/phase-1.md). Confirm Basic in AWS before deploying.
Run `aws amplifygen3 app list` and check for a name collision with
`aws amplifygen3 app get --app schemesahayak`. The existing app is schemesahayak in ap-south-1. Verify the account and region before deploying.
With a verified free account and available capacity, `aws amplifygen3 deploy`
targets preview. Use only the returned URL as PREVIEW_URL and rerun e2e.
Production requires owner approval. No integrations or paid plan.
See the preview result in the evidence log. Running cost is unmeasured.

React UI lives in src/app and src/features. The historical access probe in src/services uses the AWS Gen 3 browser SDK.
The SDK is required for the publishable-key query. Zod validates its response.
The SQL migration adds two synthetic rows. RLS must hide the draft without client filtering.
See [security](SECURITY.md) and the [MIT license](LICENSE).

## Planned architecture

Phase 1 implements only the public access probe. The diagrams below are the design for the full app. No family records belong in Amplify.

## System architecture

```mermaid
flowchart TB
  subgraph Device["Volunteer’s phone (PWA)"]
    UI["React screens"]
    ENG["Rules engine (src/domain)"]
    SVC["Services (src/services)"]
    CACHE[("Device cache")]
    SNAP["Bundled snapshot"]
  end
  subgraph Cloud["AWS Amplify, free Basic plan"]
    HOST["Hosting"]
    AUTH["Sign-in"]
    API["Data API with row-level security"]
    DB[("Postgres")]
  end
  HOST -->|serves the app| UI
  UI -->|answers, in memory only| ENG
  ENG -->|results| UI
  SVC -->|scheme rules| ENG
  SVC <--> CACHE
  SNAP -->|fallback| SVC
  SVC <-->|public schemes and rule reports| API
  UI -->|optional sign-in via services| AUTH
  API <--> DB
```

## Volunteer workflow

```mermaid
flowchart TD
  A["Open app"] --> B{"Sample or new family?"}
  B -->|Sample| C["Load invented answers"]
  B -->|New| D["Answer questions"]
  C --> E["Check all schemes on device"]
  D --> E
  E --> F["View results and reasons"]
  F --> G["Review missing documents"]
  G --> H["Show or print action sheet"]
  F -->|Change an answer| E
  H --> I["Next family: clear answers"]
  I --> B
```

## Eligibility decision for each scheme

```mermaid
flowchart TD
  A["Evaluate all rules and exclusions"] --> B{"Any rule fails or exclusion applies?"}
  B -->|Yes| N["Not eligible: show which"]
  B -->|No| C{"Any needed answer unknown?"}
  C -->|Yes| M["Need more information"]
  C -->|No| L["Likely eligible"]
  L --> D["List missing documents separately"]
  M --> D
```

## Data publishing

```mermaid
flowchart LR
  S["Official source"] --> J["Scheme JSON"]
  J --> R["My review"]
  R --> V["Validate and test"]
  V --> M["SQL migration"]
  V --> B["Bundled snapshot"]
  M --> P["Deploy to preview"]
  B --> P
  P --> Q{"I approve?"}
  Q -->|Yes| PR["Deploy to production"]
  Q -->|No| J
```

## Offline and fallback

```mermaid
flowchart TD
  A["App starts"] --> B{"Backend reachable?"}
  B -->|Yes| C{"Valid newer data?"}
  C -->|Yes| D["Save to device cache"]
  C -->|No| E["Use cached data"]
  B -->|No| E
  D --> F["Run checks"]
  E --> G{"Cache available?"}
  G -->|Yes| F
  G -->|No| H["Use bundled snapshot"]
  H --> F
```

