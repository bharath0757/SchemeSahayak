# Reporting security issues

Use GitHub private vulnerability reporting if enabled. Never include credentials,
family details or personal identifiers in a public issue.

The screening UI loads scheme records and fictional examples with the app. It never sends answers to the backend. Next family unmounts the form and checklist. The school and AP passenger questions use fixed choices. Only after an affirmative AP domicile answer does the passenger group question appear. It records a single yes, no or unknown answer in memory. Changing that prerequisite clears the dependent answer. ID readiness is a checklist choice. No ID number or file is collected. Treat printed results as private because a scheme match may reveal personal information. Official links open with no referrer. The browser uses the Gen 3 publishable key. Only server-side grants and row policies determine data access.
Row security must hide the draft. Verify from a clean browser context before release.
Do not add secrets, administrative keys or request traces to evidence.

Only static application assets and validated public releases may enter Cache Storage.
The app never caches API requests or saves family answers. The action sheet is
created in memory. Printed copies and PDFs must be handled by the volunteer.
The public catalog policy permits SELECT only for a published release. Family
answers do not appear in report records, URLs or application logs. The host
and identity service still process standard technical request data.

| Resource | Signed out | Signed in |
| --- | --- | --- |
| access_probe | Read published synthetic rows | Same |
| scheme_catalog | Read the published release | Same |
| rule_reports | No grants | Insert permitted fields and read own rows |

Review [the SQL migrations](migrations) before changing access. There are no
client grants to edit or delete reports. Keep database administration outside
the browser. Keep account identifiers, keys and sign-in links out of evidence.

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

## Action sheet and checklist

QR codes are generated on the device from the catalog's HTTPS source links. No scanning service is contacted. Opening a source takes the reader to the provider's site. Confirm the destination before visiting it. URL validation rejects unexpected domains, credentials, ports and sources over 1,800 bytes.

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

The [preview checks](docs/evidence/phase-5.md) exercised registration, sign-in,
submission and owner isolation with separate test accounts. The
[production checks](docs/evidence/phase-6.md) covered signed-out access and
offline use. No production volunteer account or report was created by those
checks. Database lint is a separate check and does not prove row isolation.

If a problem is suspected, stop entering information on that device. Record
the build, browser, environment and reproduction steps with invented inputs.
Check grants and RLS against a clean preview before releasing a fix. Web
rollback does not undo a database migration. Use a new, reviewed corrective
migration. Never include account credentials, household answers or report
contents in public logs.
