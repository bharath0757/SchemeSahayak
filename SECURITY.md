# Reporting security issues

Use GitHub private vulnerability reporting if enabled. Never include credentials,
family details or personal identifiers in a public issue.

The screening UI loads scheme records and fictional examples with the app. It never sends answers to the backend. Next family unmounts the form and checklist. The school and AP passenger questions use fixed choices. Only after an affirmative AP domicile answer does the passenger group question appear. It records a single yes, no or unknown answer in memory. Changing that prerequisite clears the dependent answer. ID readiness is a checklist choice. No ID number or file is collected. Treat printed results as private because a scheme match may reveal personal information. Official links open with no referrer. The browser uses the Gen 3 publishable key. Only server-side grants and row policies determine data access.
Row security exposes only the one published and reviewed release. NTR Bharosa, a separate draft shipped with the app for review, is not in the public catalog. A new database release must pass the review gate and compatibility checks.
Do not add secrets, administrative keys or request traces to evidence.

Only static application assets and validated public releases may enter Cache Storage.
The app never caches API requests or saves family answers. The action sheet is
created in memory. Printed copies and PDFs must be handled by the volunteer.
The public catalog policy permits SELECT only for a published, reviewed release. Family
answers do not appear in report records, URLs or application logs. The host
and identity service still process standard technical request data.

| Resource | Signed out | Signed in |
| --- | --- | --- |
| scheme_catalog | Read the single published, reviewed release | Same |
| rule_reports | No grants | Insert permitted fields and read own rows |

Review [the SQL migrations](migrations) before changing access. There are no
client grants to edit or delete reports. Keep database administration outside
the browser. Keep account identifiers, keys and sign-in links out of evidence.

The synthetic access_probe table was retired in the approved production release by a new guarded migration. Prior migration files are retained. The active application has no dependency on the probe.

## Privacy and access controls

- Reporting is opened from the home screen after the previous checker unmounts.
  Authentication uses the volunteer's email and password, not a family member's.
  Amplify stores the account. The browser client uses an in-memory token session.
  Closing the dialog discards the client and attempts server sign-out. Offline
  revocation cannot be confirmed. Do not save passwords on shared devices.
- The API accepts only a known scheme/rule pair and a fixed issue code. The
  database adds the ID, time and signed-in owner. The owner can read their
  reports. Signed-out users have no report privileges. Volunteers cannot supply
  ownership or modify existing reports. One matching report per account is allowed.
  A report does not change a published rule. Review is manual.
- The CSP allows local code, workers, images and fonts, and limits connections
  to this origin and the configured backend. Production uses no inline scripts.
  A meta policy cannot prevent embedding via frame-ancestors. Check edge headers
  separately before making claims about framing protection.
- The offline cache contains static resources and validated public releases.
  Neither the service worker nor the reporting flow queues submissions.
  Browser autofill, printed copies and user-saved PDFs are outside app storage.

## Passbook observations and continuation

Passbook Detective collects only numbered member and account slots, a debit amount, approximate month and year and a fixed-choice observation. These stay in component memory and are discarded on leaving the flow or Next family. There is no account lookup, OCR or insurance verification. The separate Cover Card is opt-in printable and is not added to the family continuation QR, catalog or reporting API. A possible match must be confirmed by the bank. Never include account identifiers, OTPs or PINs.

The primary continuation QR contains member numbers, scheme IDs, rule versions and pending document codes, which may still reveal sensitive information. It restores a checklist rather than answers and does not claim eligibility. The local decoder restricts size and structure, rejects unsupported versions and does not automatically open scanned URLs. Camera access is requested by a tap; frames and selected QR images are decoded locally without upload. Stop the camera when leaving the scanner. Only the volunteer should decide who receives a sheet.

## Action sheet and checklist

Separate source QR codes are generated on the device from the catalog's HTTPS source links. No scanning service is contacted. Opening a source takes the reader to the provider's site. Confirm the destination before visiting it. URL validation rejects unexpected domains, credentials, ports and sources over 1,800 bytes.

The share preview uses only member numbers, likely matches and public instructions. It uses the complete published document list with conditional labels, so readiness and turnover do not change the items sent. Confirm permission before sharing. A likely match can imply age, health or other personal circumstances. The share target or clipboard can retain a copy after **Next family**. Cancelling a share does not trigger copying.

Telugu playback is opt-in. The browser must expose a local Telugu voice. The app checks the voice before each line, assigns it explicitly and stops when the voice list changes or the sheet closes. Browser and operating system voice implementations are outside the app's control.

## Verification boundaries

The SQL job runs only in disposable PostgreSQL. It substitutes the current
database role for the Amplify identity call in a temporary copy, then tests
two distinct owners and a signed-out role. This does not verify the deployed
JWT mapping. Never deploy that temporary copy.

For a preview release, lint the database and confirm screening in a clean browser.
Use two separate volunteer test accounts with synthetic reports. Confirm each
account sees only its own submissions after signing back in. Keep real session
data, email and credentials out of screenshots, test reports and repository files.


## Release history and limits

The [earlier preview checks](docs/evidence/phase-5.md) exercised registration, sign-in, submission and owner isolation with separate test accounts. The [final release checks](docs/evidence/final-release.md) confirmed the eight-record reviewed revision 4 in a fresh signed-out production browser and offline. The [Telugu-approved production release checks](docs/evidence/telugu-approval.md) then verified a single reviewed revision 6 row of eight schemes, canonical equality with the migration and service-worker offline reload. No production volunteer account or report was created by either check. The owner separately ran database lint on both revision 6 environments: zero findings at the default level, with PL/pgSQL function checking skipped. Lint is not proof of all row isolation or provider identity mapping.

CI tests private reports, public catalog access, isolated rule updates, unreviewed/partial release rejection, previous-client fallback, interrupted installs and network interception of the synthetic family/insurance flows. The Telugu-approved build uses a new v3 public cache key and preserves previous v1/v2 cache keys. The cached v4 frontend rejects the newer false review flag and retains its compatible records. The app does not persist family state. Physical devices, OS-level share and print behaviour, and actual voice output still require manual checks.

If a problem is suspected, stop entering information on that device. Record
the build, browser, environment and reproduction steps with invented inputs.
Check grants and RLS against a clean preview before releasing a fix. Web
rollback does not undo a database migration. Use a new, reviewed corrective
migration. Never include account credentials, household answers or report
contents in public logs.
