# SchemeSahayak

**From eligibility to action.** SchemeSahayak helps a village or ward volunteer discover likely welfare schemes, understand a possible insurance debit, prepare next steps and continue a visit without sending family answers to a server.

[Try the checker](https://schemesahayak.amplify.app) · [Submission guide](docs/submission.md) · [Security](SECURITY.md) · [Owner review](docs/owner-review.md)

[Final production checks](docs/evidence/final-release.md) · [Architecture](docs/architecture.md) · [Preview](https://preview-ljj4--schemesahayak.amplify.app)

Solo entry by G Bharath for AWS Amplify Your Ideas · **#social-good**

## Problem and approach

A welfare visit can involve separate eligibility rules, document requirements, insurance questions and trips to several offices. A volunteer may also have an unreliable connection. SchemeSahayak brings these checks together, explains what to confirm and prepares a practical checklist without creating a family profile on a server.

The app screens up to eight numbered family members across seven Central schemes and one Andhra Pradesh scheme. Visitors can use all four home paths without an account. SchemeSahayak is an independent screening and guidance aid, not an official government service or insurance verification service. The responsible provider must confirm eligibility and cover.

## Live release

| Environment | Public URL | Deployment | Published catalog |
| --- | --- | --- | --- |
| **Production — use for judging and the demo** | [schemesahayak.amplify.app](https://schemesahayak.amplify.app) | `zd7sqvochd` | Revision 4, 8 records |
| Preview — test before an approved release | [Preview app](https://preview-ljj4--schemesahayak.amplify.app) | `ht2bo4xjm0` | Revision 6, 8 Telugu-approved records |

**Previous parity check (28 December 2026, before Telugu approval):** fresh signed-out browsers loaded both sites and their public Data APIs (HTTP 200), returned identical catalog records and home text, produced identical eligibility statuses for the invented Shopkeeper sample, and reopened revision 4 after an offline reload. At that checkpoint both reported **Downloaded schemes / Catalog version 4**, with bundle revision 3. The owner-approved Telugu interface and catalog revision 6 (bundle 5) are verified on preview, including the latest redeployment `ht2bo4xjm0` and owner-run database lint (0 findings; PL/pgSQL function checks skipped because the extension is unavailable). Production remains unchanged until separately approved. [Telugu approval and compatibility](docs/evidence/telugu-approval.md).

The two environments matched at the previous checkpoint and now intentionally differ: preview is revision 6; production is revision 4. They are not the same deployment. Preview uses the `source-upload` backend branch; production uses the separate `production` branch. Their backend origins and hashed entry scripts differ. A new preview release does not automatically update production. Reports and sign-in data should not be expected to transfer between environments. Use production for public links, and preview for testing. See the [live comparison evidence](docs/evidence/release-parity.md).

## Main features

- **Find eligible schemes:** adaptive questions, explained outcomes, document readiness and age-window reminders for multiple numbered members.
- **Check existing insurance:** local Passbook Detective and separate Family Cover Card; a matching debit is only possible cover, never confirmation.
- **Get help with a claim:** direct PMJJBY and PMSBY claim guidance, separate from enrolment and questionnaire answers.
- **Continue a previous visit:** decode a checklist QR locally using camera or image, restore pending items and flag changed scheme rules.
- **From result to action:** prioritised visits, bilingual printable family sheets, opt-in checklist sharing, local Telugu voice when available and validated offline fallback. Optional volunteer reports are separate from family sessions.

**Separate local draft — not included in the eight published schemes** · Choose **Retired couple** and open **NTR Bharosa · Old Age Pension** for a separate Andhra Pradesh household check. [Review the sources, decisions and draft Telugu](docs/evidence/ntr-bharosa.md). The office must confirm disputed cases.

## Quick demo

1. Choose **Check existing insurance**, then **Try the invented passbook**. Tap its highlighted debit. The result is only **Possible cover found. Confirm with your bank.** A matching debit is not confirmation. Enter an invented observation to see the separate Family Cover Card.
2. Return home. Choose **Shopkeeper** and open the trader pension details. Mark its missing passbook **Ready**. The checklist changes; eligibility does not. Edit the age or select **Not sure** to see which rule changes the result.
3. Open the **Visit planner** and read the ranked actions, which count distinct applications and prioritise nearby entry-age limits. Open the **Family Action Sheet**, switch to Telugu and preview printing. Scan its main continuation QR from another screen or an image via **Continue a previous visit**.
4. Choose **Get help with a claim** from home for PMJJBY or PMSBY guidance without filling the questionnaire. Enrolment and claims are separate. Never share an OTP or PIN. The factual guidance remains draft.
5. Choose **Next family** to clear the visit. Try **Three generations** to see individual results and shared visits.

For the competition recording, use the [passbook-first demo script](docs/demo.md) and [article draft](docs/builder-article.md).

For an offline demonstration, wait for **Ready offline**, disconnect, then reload the same URL. The status requires checked copies of this build’s rules, guides, samples, fonts, Telugu dictionary, visit planner, scanner and print files. Cached rules may be old. Government portals and reports need a connection. If a file is missing, reconnect and select **Repair offline files**. An update waits for open visits to finish. Close all app tabs and reopen after finishing the family.

## Check sources and share a checklist

- Open **Scheme rules** on the home screen. The catalog label shows whether the rules came with the app or were downloaded. Each expandable record shows the scheme version, check date, criteria and sources.
- The main QR on the Family Action Sheet restores a checklist through **Continue a previous visit**. Anyone who scans it can see member numbers, scheme IDs, versions and pending document codes. Ask before printing. Answers and passbook observations stay out of the code. Each separate source QR contains an official link.
- Choose **Review and share checklist** for a family with a likely match. Read the text and ask permission before tapping **Share checklist** or **Copy checklist**. If the browser blocks copying, select the text. The app never shares automatically.
- The text includes a disclaimer and lists numbered members, likely schemes, destinations and published items. It omits relationships, answers and readiness. Conditional items are marked “if required” regardless of the answer. A scheme name can still reveal sensitive information.
- Select Telugu on the sheet. **తెలుగులో జాబితాను చదవండి** appears for a likely match only when the browser reports an installed local Telugu voice. Changing the sheet language or leaving it stops playback. Local voice availability and pronunciation vary by device.

## What decides a result?

The TypeScript engine checks requirements and exclusions locally. A failing rule or applicable exclusion takes precedence over missing answers. Otherwise an unknown answer or ambiguous cutoff produces **Need more information**. Only a complete pass yields **Likely eligible**. The result includes the deciding rules. A missing, uncertain or conditional document never changes a decision.

The form drops questions that cannot affect the remaining checks. It asks about account eligibility where required without requesting account numbers. It never asks for a family member's name, phone number, Aadhaar number or bank credentials. Answers and checklists stay in memory and are cleared by Next family or a reload. Printed sheets and saved PDFs remain under the volunteer's control.

**Report a wrong rule** is available on the home screen. Volunteers can create an account, sign in, select a scheme, rule and issue, and view their own reports. A fixed-choice form prevents free-text family details. A report cannot edit a rule. Review is manual.

## Data and limitations

- [Pradhan Mantri Jeevan Jyoti Bima Yojana](https://financialservices.gov.in/pmjjby)
- [Pradhan Mantri Suraksha Bima Yojana](https://jansuraksha.gov.in/Files/PMSBY/English/FAQ.pdf)
- [Atal Pension Yojana](https://pfrda.org.in/en/web/pfrda/schemes/atal-pension-yojana-apy) · [Further guidance 1](https://pfrda.org.in/w/faqs/atal-pension-yojana) · [Further guidance 2](https://pfrda.org.in/documents/33652/676426/APY%2BFAQs.pdf#page=3)
- [Pradhan Mantri Shram Yogi Maan-dhan](https://labour.gov.in/sites/default/files/pmsym.pdf)
- [National Pension Scheme for Traders and Self Employed Persons](https://www.pib.gov.in/PressReleaseIframePage.aspx?PRID=1584837&lang=2&reg=48) · [Further guidance 1](https://www.labour.gov.in/static/uploads/2026/06/4b7ec0e8206aa4860576d6f75b432e97.pdf#page=156)
- [Ayushman Bharat PM-JAY for senior citizens](https://nha.gov.in/img/resources/English_FAQs_related_to_the_benefits_for_senior_citizens.pdf) · The check covers entry at 70 or older. It does not calculate a household coverage amount or recommend changing an existing health plan.
- [PM POSHAN, section 1.5](https://pmposhan.education.gov.in/Files/Guidelines/2023/Guidelines%20on%20PM%20POSHAN%20SCHEME.pdf) · Check class, school and attendance. Ask the school about special training centres. The app lists no paperwork for this check.
- [Stree Shakti](https://apsrtc.ap.gov.in/coverage.php) · The check covers passengers. Confirm that the bus service qualifies before travel. See service restrictions in the planner.

The official sources were checked on 26 December 2026. Each [record](data/schemes) includes its version, source, date, criteria, exclusions, items, an office code and next steps. The action sheet uses the office code to choose a bilingual direction. Here, verified means a government source was consulted. It does not mean government endorsement. At age 40 for APY and 70 for PMSBY, confirm the precise cutoff with the provider. Scheme rules can change. The owner approved publication of the eight existing screening records, not final accuracy of every rule or guide. The owner has separately approved the Telugu text of the main interface and eight published schemes. NTR Bharosa remains a draft. The [28 December source recheck and bilingual review](docs/owner-review.md) identifies unresolved pension exclusions, nearer-birthday entry cutoffs, school categories and source access problems, including the trader online link. Confirm these with providers before acting. The NTR Bharosa pension is not counted in the eight published schemes.

Use the language selector to switch between English and owner-reviewed Telugu during a check. The action sheet starts in the selected language and can be switched separately. The [Telugu review file](src/i18n/te.ts) covers all screens, sample labels and the eight bundled scheme records. When a rule changes, the app flags any missing translation and retains the source wording. The visit planner groups likely matches by office. Review missing items by member, update the checklist, or print the plan. Unresolved questions appear separately. Offline use requires a successful first load and available browser storage. Clearing site data can remove offline access. Close older tabs to let a waiting service worker update. The app does not submit scheme applications or claims, automatically verify insurance, or fetch official government rule changes. Field impact has not yet been measured.

## Run locally

Use Node.js 24 and npm. The local, CI and Amplify builds use the committed package-lock.json. Inspect package scripts before installation.

```sh
git clone https://github.com/bharath0757/SchemeSahayak.git
cd SchemeSahayak
npm ci
npm run dev
```

Open the URL printed by Vite. Local screening needs no AWS credentials. Reporting requires a configured Amplify backend. Without injected `AMPLIFY_BACKEND_URL` and `AMPLIFY_BACKEND_PUBLISHABLE_KEY`, the app uses the validated bundled catalog. Use the built version for the service worker; do not put an administrative key or credentials in a local environment file that could be uploaded.

```sh
npm run lint
npm run typecheck
npm run validate-schemes
npm test
npm run build
npx playwright install chromium
npm run e2e
npm audit --audit-level=high
```

Run `npm run preview` separately for a manual check. Playwright starts its own local preview unless `PREVIEW_URL` is set. Use an isolated test browser. `npm run build-snapshot` validates JSON and generates the bundled snapshot. Development, type checks, tests and builds run it automatically.

## Design and screenshots

The app is mobile-first, using numbered members, touch-sized controls, a one-question flow and a ruled bank-passbook treatment. It bundles Noto Sans and Noto Sans Telugu, supports reduced motion, and uses text as well as colour for statuses. [Earlier mobile and desktop design review screenshots](docs/screenshots) document the design iteration; the current live behaviour is recorded separately in the [release evidence](docs/evidence/final-release.md).

## How the project is organised

| Path | Responsibility |
| --- | --- |
| [src/app](src/app), [src/features](src/features), [src/shared](src/shared) | React screens, adaptive questions, results, printing and reports |
| [src/domain](src/domain) | Pure TypeScript decisions and strict Zod schemas |
| [src/services](src/services) | Gen 3 SDK, session lifecycle and public catalog fallback |
| [src/i18n](src/i18n) | English and owner-reviewed Telugu (NTR draft excluded) |
| [data](data), [scripts](scripts) | Scheme sources, fictional examples, snapshot generation and performance checks |
| [migrations](migrations) | Postgres schema, grants and row-level policies |
| [tests](tests), [CI](.github/workflows/ci.yml) | Vitest, Playwright, axe, PostgreSQL isolation, Lighthouse, Gitleaks and npm audit |

Vite and React render the checker. Zod checks records and answers at the boundary. Deterministic rules make decisions reproducible and explainable offline. The PWA plugin and a locally packaged Noto Sans Telugu font support printing without network calls. The app uses no generative AI, advertising or third-party analytics.

The action sheet uses `qrcode.react` 4.2.0 for printable SVG codes without a network service. The scanner and tests use `jsqr` 1.4.0 for local decoding. The scanner loads on demand. Sharing, copying and speech use browser APIs.

## Measured results

[Deployment CI run 52241473191](https://github.com/bharath0757/SchemeSahayak/actions/runs/52241473191) tested the code deployed on 28 December 2026. The unchanged app code passed again in [CI run 52243512928](https://github.com/bharath0757/SchemeSahayak/actions/runs/52243512928) after the submission documentation update. The results below are from the latter run for the deployed production code, not estimates. The Telugu-approved preview also passed [CI run 52340601328](https://github.com/bharath0757/SchemeSahayak/actions/runs/52340601328): 109 unit tests, 41 default E2E passes (3 conditional skips), 34 SDK-configured passes, 100% domain line coverage, 98.66% branch coverage, 170,036 gzip bytes initial JavaScript, Lighthouse 99/100 performance and 100/100 accessibility. Both archived-client checks passed. See the [new release evidence](docs/evidence/telugu-approval.md).

| Check | Result |
| --- | --- |
| Lint, strict type check, validation, builds, secret scan and SQL policy tests | Passed |
| Validated data | 8 schemes, 8 guides, 37 guide source records; separate AP draft |
| Unit tests | 108 passed |
| Domain coverage | 100% statements, functions and lines; 98.66% branches |
| End-to-end tests | 41 passed, 3 conditional skips on unconfigured build; 34 passed on SDK-configured build |
| Eight-scheme evaluation | 0.803 ms p95 on CI |
| Initial JS with SDK configured | 169,959 gzip bytes (<200 KB) |
| Mobile Lighthouse 13.9.1 | Performance 99, accessibility 100 |
| npm audit | 0 vulnerabilities reported |
| Offline compatibility | Previous five-scheme app retained compatible cache; failed installation preserved active build |
| Catalog release protection | Reviewed full-set validation, migration/snapshot equality, isolated rule-change fixture, stale and incomplete-release rejection |

Production deploy **zd7sqvochd** and preview deploy **336madg2di** succeeded. The owner's production database lint returned zero rows (catalog and security checks ran; PL/pgSQL function checks unavailable). A fresh signed-out browser returned one reviewed row containing eight identical screening records, displayed **Downloaded schemes · Catalog version 4**, then reopened that data offline. Hosted browser checks also exercised all four home paths, Telugu print rendering, QR image restoration, reset and claim routes. [Full release evidence](docs/evidence/final-release.md).

Lighthouse measured a local SDK-configured build with a dummy backend. Physical phone scanning, native print/share, local Telugu voice quality and assistive technology remain to be reviewed. No field-pilot outcomes have been measured.

## Amplify deployment and running cost

The installed AWS Agent Toolkit **aws-amplify** skill guided Gen 3 configuration, SQL migrations, the publishable-key SDK client and preview verification. [Installation and usage evidence](docs/evidence/phase-1.md) includes the local metadata, commands and skill checksum. Installation command for a new machine:

```sh
aws agent-toolkit add-skill --skill-name aws-amplify
```

Use a current AWS CLI v2 and an authenticated owner session. Verify the Basic plan, account, region and available capacity first. The existing app is `schemesahayak` in `ap-south-1`. Do not deploy to an unrelated app of the same name. The build injects only the backend URL and publishable key. Never put credentials in the repo.

```sh
aws amplifygen3 app list
aws amplifygen3 app get --app schemesahayak
aws amplifygen3 deploy --env preview
aws amplifygen3 db lint --env preview
```

A preview deployment applies pending migrations to the preview backend. For reviewed releases, follow [catalog publishing](docs/publish-catalog.md). Run database lint with Docker or a supported local PostgreSQL client. Check the returned Visit URL in a clean browser and use the [release checklist](docs/submission.md).

Only after explicit owner approval (including any pending migration or destructive change), deploy the exact tested source from the working tree to production:

```sh
aws amplifygen3 deploy --env production
aws amplifygen3 db lint --env production
```

Check the production URL in a fresh signed-out browser. Verify the catalog count, revision and origin, then wait for Ready offline and reload disconnected. These commands are documented for future releases, not a request to redeploy an unchanged app. GitHub CI runs checks, not an automatic production deployment. Source uploads build from the local working tree rather than from the README or the latest GitHub commit alone. See the [official deployment reference](https://docs.aws.amazon.com/cli/latest/reference/amplifygen3/deploy.html).

**Running cost** is USD 0 per month at the published [Amplify Basic plan price](https://aws.amazon.com/amplify/pricing/) for the included hosting, database, authentication and Data API. A resource may pause at its allowance. This is a plan-based estimate, not an audited AWS bill. No paid plan or additional cloud integration is required. Actual project billing remains for the owner to confirm.

## Licence

[MIT](LICENSE), copyright 2026 G Bharath. Dependencies and the bundled font retain their own licences.

## System architecture

```mermaid
flowchart TB
  subgraph Device["Volunteer’s phone (PWA)"]
    UI["Four home paths · React · English and draft Telugu"]
    MEM["Answers and passbook observations in memory"]
    ENG["Pure TypeScript rules and priorities"]
    SHEET["Family sheet · local QR encode and decode"]
    COVER["Separate Cover Card and claim help"]
    SVC["Validated public catalog service"]
    CACHE[("Public cache v3 and offline assets")]
    SNAP["Bundled revision 5 · guides · invented samples"]
  end
  subgraph Cloud["AWS Amplify Gen 3 · Basic plan"]
    HOST["Public hosting"]
    AUTH["Optional volunteer sign-in"]
    API["Data API · grants and RLS"]
    DB[("Postgres · catalog and reports")]
  end
  HOST --> UI
  UI <--> MEM
  MEM --> ENG
  ENG --> SHEET
  MEM --> COVER
  SNAP --> SVC
  SVC <--> CACHE
  SVC --> ENG
  SVC <-->|public catalog reads| API
  UI -->|fixed-choice reports only| SVC
  SVC -->|reports| API
  SVC -->|optional volunteer account| AUTH
  API <--> DB
```

Only service modules interact with the backend. Family answers, checklist state and insurance observations never go there. Application data stays in memory. Offline storage contains public assets and accepted public scheme records. The report API uses separate, fixed-choice inputs. The optional NTR Bharosa household draft shares household prompts across the members and has separate applicant checks. Its output is labelled draft and excluded from the published catalog, priorities, report choices and continuation QR.

## Volunteer workflow

```mermaid
flowchart TD
  H["Home"] --> S["Find eligible schemes"]
  H --> I["Check existing insurance"]
  H --> C["Get help with a claim"]
  H --> R["Continue a previous visit"]
  S --> M["Numbered members · adaptive questions"]
  M --> E["Member results · family summary · age alerts"]
  E -->|Edit or add| M
  E --> P["Visit planner and ranked actions"]
  P --> A["Family Action Sheet"]
  I --> K["Possible cover · Family Cover Card"]
  I --> G["Official claim guide"]
  C --> G
  R --> V["Decode locally · restore checklist · flag rule changes"]
  A --> N["Next family · clear"]
  K --> N
  V --> N
  N --> H
```

The ranked plan counts distinct member–scheme applications an action affects, then favours the nearest entry-age limit. Pending forms are not merged across schemes and a person's documents are not attributed to a different member. Claim routes are offered separately and immediately; they are not insurance enrolment actions. The separate Cover Card shows what to ask the bank, not confirmation of cover.

The action sheet previews the plan and offers printing, opt-in plain-text sharing or copying, and Telugu read-aloud when a local voice is available. Its continuation QR contains member numbers, scheme IDs, versions and pending document codes. Anyone holding it can read these fields. Source QRs contain official URLs only. The scanner needs a user tap for camera access, also accepts an image, decodes on the device and rejects unsupported payloads and links. The sheet does not restore questionnaire answers or insurance observations.

## Eligibility decision for each scheme

```mermaid
flowchart TD
  A["Evaluate requirements and exclusions"] --> B{"Known failure or applicable exclusion?"}
  B -->|Yes| N["Not eligible · reason"]
  B -->|No| C{"Unknown answer or cutoff to confirm?"}
  C -->|Yes| M["Need more information · reason"]
  C -->|No| L["Likely eligible · supporting rules"]
  M --> D["Document readiness separately"]
  L --> D
```

Age alerts apply at the maximum entry age or one completed year below, only where the other known rules do not exclude the member. Specific cutoff referrals remain intact. Alerts never predict an exact date. Missing papers do not change the screening decision.

## Data publishing

```mermaid
flowchart TD
  S["Official source and recorded review"] --> J["Eight approved scheme JSON records"]
  J --> T["Validate and test · one catalog loader"]
  T --> B["Bundled snapshot v5"]
  T --> M["Pinned digest · generated SQL revision 6"]
  B --> P["Preview build"]
  M --> P
  P --> V["Signed-out read · offline · lint · CI"]
  V --> Q{"Owner approves production?"}
  Q -->|Yes| PR["Production deploy"]
  Q -->|No| J
  PR --> X["One reviewed published release · RLS"]
```

The release generator and snapshot share the same loader. Revision 6 matches bundle revision 5: the eight Telugu review flags are false and each record version is incremented; the rules, sources, dates, document requirements and instructions are unchanged. The guide version links are updated while guide status stays draft. The migration retires earlier published rows and inserts the reviewed release atomically. A unique partial index enforces one published row; RLS exposes only published and reviewed rows. A separate guarded migration removes the two synthetic access probe rows and table. Earlier applied migrations remain unchanged. See [release process](docs/publish-catalog.md), [owner review](docs/owner-review.md) and [production evidence](docs/evidence/final-release.md).

## Offline and fallback

```mermaid
flowchart TD
  A["Start from bundle v5"] --> B{"Valid newer cached release?"}
  B -->|Yes| C["Use cache v3"]
  B -->|No| D["Keep bundle"]
  C --> E{"Exactly one compatible reviewed newer release online?"}
  D --> E
  E -->|Yes| F["Validate whole set · save v3"]
  E -->|No| G["Keep last good data"]
  F --> H["Use for next family"]
  G --> H
  H --> I["Pin release during current visit"]
```

The browser rejects partial, unreviewed, incompatible and older releases. A valid newer release is used for the next family, not in the middle of a check. Version 3 public cache keys leave older clients' v1 and v2 caches alone. The older v4 frontend rejects the new boolean value and keeps its compatible data; it can continue offline until fully updated. A mismatched guide is withheld. New IDs or changed schema need an explicit compatibility review.

The offline readiness manifest covers the deployed scripts, styles, fonts, snapshot, guides, samples, scanner and print files. Ready offline requires verified cached resources, compatible guides and valid sample data. A failed service worker update keeps the earlier version available; a complete update waits for older tabs to close. Finish the family before closing tabs. Repair offline files requests the affected public files and verifies them before saving. Cached rules may be old. Official portals and reports require internet. A first visit cannot load from a cache the device has never made.
