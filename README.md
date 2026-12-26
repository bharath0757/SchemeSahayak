# SchemeSahayak

A volunteer-facing welfare screening project for AWS Amplify Your Ideas (#social-good).
The current preview tests anonymous data access. It has no eligibility rules or family form yet.

## Try the scaffold

Use Node 24 and npm. Run `npm install`, then `npm run dev`. Open the printed URL.
Without a backend the page says public access is untested. Check again repeats the test.

Run `npm run lint`, `npm run typecheck`, `npm test`, `npm run build`,
`npx playwright install chromium`, `npm run e2e` and `npm audit --audit-level=high`.
The live test requires PREVIEW_URL. The local browser check uses axe.
The first [CI run](https://github.com/bharath0757/SchemeSahayak/actions/runs/51894892470)
passed lint, types, two unit tests, build and one browser test. The live test was skipped.
The local-mode JS bundle was 88.05 kB gzip. This excludes the live SDK chunk.
Audit flagged GHSA-q747-mqgr-4gh7, prompting a better-auth override to 1.7.16.

## Preview gate

See [skill evidence](docs/evidence/phase-1.md). Confirm Basic in AWS before deploying.
Run `aws amplifygen3 app list` and check for a name collision with
`aws amplifygen3 app get --app schemesahayak`. Stop if the name is already in use.
With a verified free account and available capacity, `aws amplifygen3 deploy`
targets preview. Use only the returned URL as PREVIEW_URL and rerun e2e.
No production release without owner approval. No integrations or paid plan.
No deployment or running cost has been measured.

React UI lives in src/app. Only src/services uses the AWS Gen 3 browser SDK.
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
