# SchemeSahayak

**A family can meet a pension scheme’s rules and still be missing a passbook.** SchemeSahayak helps a village or ward volunteer explain both facts and give the family a short list of things to do next.

[Try the checker](https://schemesahayak.amplify.app) · [Submission guide](docs/submission.md) · [Security](SECURITY.md) · [Phase 6 checks](docs/evidence/phase-6-handoff.md)

[Production checks](docs/evidence/phase-6.md) · [Architecture](docs/architecture.md) · [Preview](https://preview-ljj4--schemesahayak.amplify.app)

Solo entry by G Bharath for AWS Amplify Your Ideas · **#social-good**

The [preview](https://preview-ljj4--schemesahayak.amplify.app) screens up to eight people independently across seven Central schemes and one Andhra Pradesh scheme. Production remains on the earlier release until approval. Anyone can try it without an account. It is an independent screening aid. Only the responsible provider can confirm eligibility.

**Draft for review on main** · Choose **Retired couple** and open **NTR Bharosa · Old Age Pension** for a separate Andhra Pradesh household check. [Review the sources, decisions and draft Telugu](docs/evidence/ntr-bharosa.md). The office must confirm disputed cases.

## Try it in one minute

1. Select **Shopkeeper**. Switch to తెలుగు or back to English at any time. Find the trader pension card and read why the applicant likely qualifies.
2. Open **Documents & next steps**. Mark the missing passbook **Ready**. The checklist changes while the eligibility result stays the same.
3. Choose **Open action sheet**. Switch to Telugu or print an A4 sheet. Telugu is a draft for review.
4. Go back and **Edit answers**. Enter 72 for age. The five pension and insurance entry checks fail. The senior health check now shows a likely match. Choose **Not sure** to see what still needs confirmation.
5. Select **Next family** to clear the session. Try **Three generations** for a family summary. Open **Visit planner** to see the parent’s Ayushman enrolment and the child’s school meal and bus travel steps. The family plan comes first. Each member’s details start on a fresh printed page.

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

The official sources were checked on 26 December 2026. Each [record](data/schemes) includes its version, source, date, criteria, exclusions, items, an office code and next steps. The action sheet uses the office code to choose a bilingual direction. Here, verified means a government source was consulted. It does not mean government endorsement. At age 40 for APY and 70 for PMSBY, confirm the precise cutoff with the provider. Scheme rules can change. All eight records and draft Telugu wording need owner review.

Use the language selector to switch between English and draft Telugu during a check. The action sheet starts in the selected language and can be switched separately. The [Telugu review file](src/i18n/te.ts) covers all screens, sample labels and the eight bundled scheme records. When a rule changes, the app flags any missing translation and retains the source wording. The visit planner groups likely matches by office. Review missing items by member, update the checklist, or print the plan. Unresolved questions appear separately. Offline use requires a successful first load and available browser storage. Clearing site data can remove offline access. Close older tabs to let a waiting service worker update. The pilot has no application submission service, automatic official-data feed, or measured field impact.

## Run locally

Use Node.js 24 and npm. The local, CI and Amplify builds use the committed package-lock.json. Inspect package scripts before installation.

```sh
git clone https://github.com/bharath0757/SchemeSahayak.git
cd SchemeSahayak
npm ci
npm run dev
```

Open the URL printed by Vite. Local screening needs no AWS credentials. Reporting requires a configured backend. Use the built version for the service worker.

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

## How the project is organised

| Path | Responsibility |
| --- | --- |
| [src/app](src/app), [src/features](src/features), [src/shared](src/shared) | React screens, adaptive questions, results, printing and reports |
| [src/domain](src/domain) | Pure TypeScript decisions and strict Zod schemas |
| [src/services](src/services) | Gen 3 SDK, session lifecycle and public catalog fallback |
| [src/i18n](src/i18n) | English interface and draft Telugu review copy |
| [data](data), [scripts](scripts) | Scheme sources, fictional examples, snapshot generation and performance checks |
| [migrations](migrations) | Postgres schema, grants and row-level policies |
| [tests](tests), [CI](.github/workflows/ci.yml) | Vitest, Playwright, axe, PostgreSQL isolation, Lighthouse, Gitleaks and npm audit |

Vite and React render the checker. Zod checks records and answers at the boundary. Deterministic rules make decisions reproducible and explainable offline. The PWA plugin and a locally packaged Noto Sans Telugu font support printing without network calls. The app uses no generative AI, advertising or third-party analytics.

The action sheet uses `qrcode.react` 4.2.0 for printable SVG codes without a network service. The scanner and tests use `jsqr` 1.4.0 for local decoding. The scanner loads on demand. Sharing, copying and speech use browser APIs.

## Measured results

[Phase 6 CI run 51973043750](https://github.com/bharath0757/SchemeSahayak/actions/runs/51973043750) tested the eight-scheme preview code. Two tests that require a configured backend were skipped in the first browser run and executed in the SDK run. The SDK run also repeated offline, language and planner checks.

| Check | Result |
| --- | --- |
| Lint, strict types, scheme validation, builds and secret scan | Passed |
| Unit tests and domain coverage | 76 passed, 100% lines, branches, statements and functions |
| Browser checks | 22 passed in the first build and 18 passed with the SDK, including accessibility checks |
| Older client | Phase 4 retained five cached schemes after a simulated eight-scheme update and an offline reload |
| Eight schemes, 100 synthetic evaluations | 0.873 ms at p95 on the CI runner |
| Entry script with the SDK configured | 112.47 kB gzip |
| All JavaScript chunks under dist/assets, including lazy chunks | 199,309 gzip bytes |
| Mobile Lighthouse 13.9.1 | Performance 100, accessibility 100 |
| Largest contentful paint, blocking time, layout shift | 1.8 s, 0 ms, 0.015 |
| PostgreSQL owner isolation and npm audit | Passed, zero reported vulnerabilities |

The offline browser tests decoded all 11 source codes and checked that cancelled sharing leaves the clipboard alone. The share and speech tests use simulated browser APIs. Physical scans, native share targets and Telugu pronunciation still need device review.

Lighthouse tested a local build with a dummy backend origin. Scores vary by device and network. Automated checks cannot replace assistive-technology testing or a field trial. See the [offline verification](docs/evidence/phase-4.md) and [live preview report checks](docs/evidence/phase-5.md).

## Amplify deployment and running cost

The installed AWS Agent Toolkit **aws-amplify** skill guided Gen 3 configuration, SQL migrations, the publishable-key SDK client and preview verification. [Installation and usage evidence](docs/evidence/phase-1.md) includes the local metadata, commands and skill checksum. Installation command for a new machine:

```sh
aws agent-toolkit add-skill --skill-name aws-amplify
```

Use a current AWS CLI v2 and an authenticated owner session. Verify the Basic plan, account, region and available capacity first. The existing app is `schemesahayak` in `ap-south-1`. Do not deploy to an unrelated app of the same name. The build injects only the backend URL and publishable key. Never put credentials in the repo.

```sh
aws amplifygen3 app list
aws amplifygen3 app get --app schemesahayak
aws amplifygen3 deploy
aws amplifygen3 db lint --env preview
```

The default deployment targets preview and applies pending migrations. Run lint with Docker or a supported local PostgreSQL client. Check the returned Visit URL in a clean browser. A production release requires explicit owner approval. Follow the [release checklist](docs/submission.md) and record the results. No auto-deployment from main is configured by this repository.

**Running cost** is USD 0 per month at the published [Amplify Basic plan price](https://aws.amazon.com/amplify/pricing/) for the included hosting, database, authentication and Data API. A resource may pause at its allowance. This is a plan-based estimate, not an audited AWS bill. No paid plan or additional cloud integration is required.

## Licence

[MIT](LICENSE), copyright 2026 G Bharath. Dependencies and the bundled font retain their own licences.

## System architecture

```mermaid
flowchart TB
  subgraph Device["Volunteer’s phone (PWA)"]
    UI["React screens in English or draft Telugu"]
    ENG["Rules engine (src/domain)"]
    SVC["Services (src/services)"]
    CACHE[("Device cache")]
    SNAP["Bundled snapshot"]
    AP["Bundled AP pension draft and cited guide"]
    RULES["Scheme rules and catalog origin"]
    SHEET["Family sheet, checklist QR and source links"]
    VOICE["Local Telugu voice if available"]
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
  SVC -->|validated rules| UI
  AP -->|optional household check| ENG
  UI -->|public data| RULES
  UI -->|member results| SHEET
  SHEET -->|on request| VOICE
  SHEET -->|review and tap| OS["System share menu or clipboard"]
  SVC <--> CACHE
  SNAP -->|fallback| SVC
  SVC <-->|public schemes and rule reports| API
  UI -->|optional reporting| SVC
  SVC -->|volunteer sign-in| AUTH
  API <--> DB
```

The optional NTR Bharosa draft reuses age and stores a single household questionnaire with separate applicant answers and document checklists in memory. Removing a member clears their individual record. Next family clears the household. The planner and printed sheet show the draft separately. The QR code, system share text, rankings, rule reports and catalog API exclude it.

## Volunteer workflow

```mermaid
flowchart TD
  A["New or sample family"] --> B["Select or add a numbered member"]
  B --> C["Answer relevant questions as each prerequisite is met"]
  C --> D["Check all schemes on device"]
  D --> E["Member results, age reminders and documents"]
  E --> F["Family summary and entry age reminders"]
  F -->|Add or edit| B
  F -->|Remove and confirm| G["Clear that member"]
  G --> F
  F --> V["Visit planner for likely results"]
  V --> Q["Confirm unresolved questions separately"]
  Q --> C
  V -->|Print plan| I
  V --> H["Open family plan and checklist QR"]
  F --> H
  E --> H
  H --> T{"Choose an action"}
  T -->|Print| I["Next family clears all members"]
  T -->|Read checklist| L["Use a local Telugu voice"]
  T -->|Share| R["Review plain text and tap Share or Copy"]
  L --> I
  R --> I
  I --> A
```

## Eligibility decision for each scheme

```mermaid
flowchart TD
  A["Evaluate all rules and exclusions"] --> B{"Any rule fails or exclusion applies?"}
  B -->|Yes| N["Not eligible: show which"]
  B -->|No| C{"Unknown answer or cutoff to confirm?"}
  C -->|Yes| M["Need more information"]
  C -->|No| L["Likely eligible"]
  L --> D["List missing documents separately"]
  M --> D
```

For eligible or unresolved checks, the app shows an entry age reminder at the scheme’s maximum or one completed year below it. It keeps special cutoff instructions at the maximum. Unknown ages, checks without an upper entry age and failed checks produce no reminder. It does not estimate a deadline or change eligibility.

## Data publishing

```mermaid
flowchart TD
  S["Official source"] --> J["Scheme JSON"]
  J --> R["My review"]
  R --> V["Validate and test a reviewed release"]
  V --> M["SQL migration for database releases"]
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
  A["Start from bundled snapshot"] --> B{"Valid newer cached release?"}
  B -->|Yes| C["Use cached release"]
  B -->|No| D["Keep bundled release"]
  C --> E{"Newer valid public release online?"}
  D --> E
  E -->|Yes| F["Update in memory and try to cache"]
  E -->|No| G["Keep last good release"]
  G --> H["Use for next check"]
  F --> H
  A --> I["Family starts with current rules"]
  I --> J["Keep those rules until Next family"]
```

The build checks that the app includes the scheme snapshot, guide book and invented families. It records the exact revisions of the scripts, styles and fonts needed offline. The device verifies each cached response before showing **Ready offline**. The samples must be valid and the guides must match the active schemes. Cached rules can be old.

A working version stays active while an update downloads. A failed installation leaves the previous worker available. A complete update waits for the old tabs to close. Finish the family before closing them. If a file is missing or corrupt, reconnect and choose **Repair offline files**. The app requests only affected public files and verifies their contents before saving. A different version cannot fill a gap. If the app itself cannot open, reconnect and reopen the site.

The action sheet has a continuation QR for member numbers, likely scheme IDs, rule versions and pending document codes. Anyone with the code can read them. Separate source codes contain public URLs. Camera frames and QR images are processed locally. The scanner rejects URLs. The Cover Card keeps passbook observations separate. Neither app files nor the public catalog cache contain family answers or passbook entries. Reporting and government portals require internet.

The publishing diagram describes the review process. The build generates a snapshot from JSON. A database release is a separate, manually authored migration. Snapshot v3 bundles eight records. The public catalog table was created empty. A release must have the same IDs, a higher revision and higher versions for changed records. New IDs require code, translation, print and database allowlist changes. The Phase 5 migration extends the rule report constraint without publishing a catalog. CI runs the Phase 4 app against a simulated eight-record update and verifies that it can still reopen its compatible five-record cache offline.
