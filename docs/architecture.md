# SchemeSahayak architecture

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
  SVC -->|validated rules| UI
  SVC <--> CACHE
  SNAP -->|fallback| SVC
  SVC <-->|public schemes and rule reports| API
  UI -->|optional reporting| SVC
  SVC -->|volunteer sign-in| AUTH
  API <--> DB
```

## Volunteer workflow

```mermaid
flowchart TD
  A["New or sample family"] --> B["Select or add a numbered member"]
  B --> C["Answer relevant questions"]
  C --> D["Check all schemes on device"]
  D --> E["Member results and documents"]
  E --> F["Family summary"]
  F -->|Add or edit| B
  F -->|Remove and confirm| G["Clear that member"]
  G --> F
  F --> V["Visit planner for likely results"]
  V --> Q["Confirm unresolved questions separately"]
  Q --> C
  V --> H["Print visit plan or family sheet"]
  F --> H
  E --> H
  H --> I["Next family clears all members"]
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

The app does not wait for the network to begin a check. A service worker caches the app shell on first load. Cache Storage also holds validated public catalog releases. Neither cache holds a volunteer's answers. Reports require a connection and are never queued.

The publishing diagram describes the review process. The build generates a snapshot from JSON. A database release is a separate, manually authored migration. The pilot ships five bundled records. The public catalog table was created empty. A release must have the same IDs, a higher revision and higher versions for changed records. New IDs require code, translation, print and database allowlist changes.
