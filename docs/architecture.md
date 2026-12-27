# SchemeSahayak architecture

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
