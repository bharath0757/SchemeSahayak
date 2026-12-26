# SchemeSahayak architecture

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
