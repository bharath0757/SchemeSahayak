# Reporting security issues

Use GitHub private vulnerability reporting if enabled. Never include credentials,
family details or personal identifiers in a public issue.

The screening UI loads scheme records and fictional examples with the app. It never sends answers to the backend. Next family unmounts the form and checklist. Official links open with no referrer. The earlier access probe used a publishable key.
Row security must hide the draft. Verify from a clean browser context before release.
Do not add secrets, administrative keys or request traces to evidence.

Only static application assets and validated public releases may enter Cache Storage.
The app never caches API requests or saves family answers. The action sheet is
created in memory. Printed copies and PDFs must be handled by the volunteer.
The scheme_catalog table grants SELECT only for a published release under RLS.

## Phase 5 review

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

## Verification boundaries

The SQL job runs only in disposable PostgreSQL. It substitutes the current
database role for the Amplify identity call in a temporary copy, then tests
two distinct owners and a signed-out role. This does not verify the deployed
JWT mapping. Never deploy that temporary copy.

For a preview release, lint the database and confirm screening in a clean browser.
Use two separate volunteer test accounts with synthetic reports. Confirm each
account sees only its own submissions after signing back in. Keep real session
data, email and credentials out of screenshots, test reports and repository files.
