# SchemeSahayak architecture

**Source release 6 (pending preview verification and production approval)** — eight Telugu-approved public screening records; bundled fallback revision 5. Production remains on revision 4 until approved. NTR Bharosa remains a separate local draft, and factual guides remain draft.

## System architecture

```mermaid
flowchart TB
  subgraph Device["Volunteer’s phone (PWA)"]
    UI["Four home paths · React · English and owner-reviewed Telugu"]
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

The release generator and snapshot share the same loader. Revision 6 matches bundle revision 5: the eight Telugu review flags are false and each record version is incremented; the rules, sources, dates, document requirements and instructions are unchanged. The guide version links are updated while guide status stays draft. The migration retires earlier published rows and inserts the reviewed release atomically. A unique partial index enforces one published row; RLS exposes only published and reviewed rows. A separate guarded migration removes the two synthetic access probe rows and table. Earlier applied migrations remain unchanged. See [release process](publish-catalog.md), [owner review](owner-review.md) and [production evidence](evidence/final-release.md).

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
