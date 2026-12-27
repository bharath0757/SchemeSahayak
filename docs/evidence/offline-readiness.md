# Offline readiness review · 27 December 2026

[CI run 52134023081](https://github.com/bharath0757/SchemeSahayak/actions/runs/52134023081) tested commit `9802b80` using Chromium and local builds. No live database changes were involved.

- A test removed six resources from an isolated browser profile, retained copies with an older revision and replaced the entry script with invalid content. The app withdrew **Ready offline**. Reconnecting and choosing **Repair offline files** fetched seven static resources. The in-progress answer remained visible. The app then reopened offline in draft Telugu.
- A second test replaced the scanner response at the correct URL with an HTML response. The app reported incomplete files and the sample eligibility check still worked.
- A simulated catalog update changed the rule versions. The active family retained the original rules. After reset the new catalog had no matching guides and the app withheld its offline readiness claim.
- The update test served a real older build, then returned HTTP 503 for the new QR reader during installation. The older five-scheme app still worked offline. Once the reader was available, the new installation waited for the old tab to close. The new eight-scheme app then reopened offline.

This run passed 91 unit tests, 35 browser tests with two configuration-specific skips, and 27 browser tests with the SDK configured against test endpoints. Domain line coverage was 100% and branch coverage was 98.39%. The configured build loaded 165,005 initial JavaScript bytes gzipped. Mobile Lighthouse measured 99 for performance and 100 for accessibility.

## Try on a phone

1. Open the preview while online and wait for **Ready offline** in the footer. If an update is waiting, finish the family and close all app tabs before reopening.
2. Go offline and reload. Select Telugu, open an invented family, view a guide, open the planner and preview a Family Action Sheet.
3. Scan a sheet using the built-in continuation option. Use invented entries for testing.
4. Reconnect before visiting a government website. If the app reports missing files, choose **Repair offline files**. If the app cannot start at all, reopen it online.

Browser storage may be evicted later. The check confirms the files present at the time of verification. It cannot establish that government rules are still current. All new Telugu copy is draft pending owner review.
