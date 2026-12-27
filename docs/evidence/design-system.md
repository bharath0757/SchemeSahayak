# Bilingual design review · 27 December 2026

The first four screens use the village volunteer's existing scheme checker. The passbook contains invented entries only. Tapping a row highlights a debit without inferring insurance. Claim help points to the scheme sources. Scanning and claim guides are pending. All new Telugu copy is draft.

## Preview gallery

These images are from [the Amplify preview](https://preview-ljj4--schemesahayak.amplify.app) in fresh, signed-out browser contexts. Select an image to view it at native size. The first row in each pair shows English on the left and draft Telugu on the right.

### Home

| English · 360 px | Draft Telugu · 360 px |
| --- | --- |
| ![home in English](../screenshots/360-en-home.jpg) | ![home in draft Telugu](../screenshots/360-te-home.jpg) |

[English desktop · 1366 px](../screenshots/1366-en-home.jpg) · [Draft Telugu desktop · 1366 px](../screenshots/1366-te-home.jpg)

### Question

| English · 360 px | Draft Telugu · 360 px |
| --- | --- |
| ![question in English](../screenshots/360-en-question.jpg) | ![question in draft Telugu](../screenshots/360-te-question.jpg) |

[English desktop · 1366 px](../screenshots/1366-en-question.jpg) · [Draft Telugu desktop · 1366 px](../screenshots/1366-te-question.jpg)

### Results · Farm worker

| English · 360 px | Draft Telugu · 360 px |
| --- | --- |
| ![results in English](../screenshots/360-en-results.jpg) | ![results in draft Telugu](../screenshots/360-te-results.jpg) |

[English desktop · 1366 px](../screenshots/1366-en-results.jpg) · [Draft Telugu desktop · 1366 px](../screenshots/1366-te-results.jpg)

### Passbook Detective · invented example

| English · 360 px | Draft Telugu · 360 px |
| --- | --- |
| ![passbook in English](../screenshots/360-en-passbook.jpg) | ![passbook in draft Telugu](../screenshots/360-te-passbook.jpg) |

[English desktop · 1366 px](../screenshots/1366-en-passbook.jpg) · [Draft Telugu desktop · 1366 px](../screenshots/1366-te-passbook.jpg)

## Review the screens

Use the screenshots attached to the branch CI run, or run `npm run build` followed by `npm run e2e -- screens.spec.ts` after installing dependencies and Playwright Chromium. The test records Home, the second question, the Farm worker example results and the invented passbook at 360 × 900 and 1366 × 960. It checks horizontal fit and button height. These automated PNGs show the production build on the test server. They contain no real family data.

- On Home, switch to Telugu before choosing a path. The label should say the translation is a draft.
- Start a check, answer a question and go back. An applicable answer stays selected. Changing the Andhra Pradesh answer to “Not sure” removes the related passenger question.
- Try the three-generation sample. Open member results, change a document, review the numbered visit planner, then preview the sheet. Check page breaks in both languages.
- Return Home with Next family. Open the invented example and tap another row. The caution must stay visible.
- Wait for the offline indicator, disconnect and reload. Try switching language and opening the sheet.

## Test evidence

[Run 52052936360](https://github.com/bharath0757/SchemeSahayak/actions/runs/52052936360) on `9e7796b` passed lint, type checks, eight-scheme validation, 76 unit tests with 100% domain coverage, build, dependency audit, secret scan and synthetic database policy tests. Chrome passed 24 tests with two configuration-specific skips in the first build and 20 tests with the simulated backend. The previous five-scheme build retained compatible data online and offline.

- Eight-scheme p95 took 1.285 ms on this runner.
- Initial JS was 152,543 bytes gzipped. All emitted JS together measured 201,366 bytes gzipped. The 200,000-byte limit applies to the scripts actually requested on Home, with the worker disabled to separate offline precaching. The previous check applied it to every chunk combined.
- Mobile Lighthouse 13.9.1 scored 99 performance and 100 accessibility on the built Home page. No physical Android or assistive technology testing is implied.
- Noto Sans Latin is bundled from `@fontsource-variable/noto-sans@5.2.8` for offline English text. The existing Telugu font remains local.

## Amplify

Reviewed the installed AWS Agent Toolkit Amplify v3 deployment instructions, [AWS CLI deploy reference](https://docs.aws.amazon.com/cli/latest/reference/amplifygen3/deploy.html) and existing Gen 3 build settings. The workspace's `aws amplifygen3 app list` request could not reach AWS STS. The owner uploaded preview `yji61t985k` from a connected terminal. Amplify reported HTTP 200 with four migrations skipped and none applied. No plan change, new integration or SQL migration is part of this branch. 

In a signed-out 360 px preview browser the initial catalog GET had only the select parameter and no request body. Selecting a sample debit, entering an invented age, moving back, viewing eight results and clearing the session triggered zero observed page requests. The new age field was empty.

Two fresh browser contexts stalled during offline installation after caching 12 files. With the HTTP cache bypassed, the worker installed and served a disconnected reload. The Telugu three-generation example then showed three members, five visits, 24 sheet rows and three printed pages, with no local or session storage keys. This motivated a follow-up change to Workbox revision handling. The screenshots above show the hosted UI before that cache-only adjustment.

## Follow-up verification

The owner uploaded preview `1figxf9fu8` after the cache fix. Amplify reported zero applied migrations, four skipped and HTTP 200 for the backend health check and hosting. The interface and all 16 images above are unchanged.

Two clean browser contexts installed the worker with ordinary HTTP caching enabled. In both, the worker served the offline reload and the Telugu example produced three members, five visits, 24 scheme rows and three PDF pages. The second check found five revisioned JavaScript entries. The only observed startup API request was the public catalog GET. Sample debit selection, an invented answer, Back, results and Next family triggered zero recorded page requests. The age input cleared. Local and session storage were empty after the offline flow.

[CI on the cache fix](https://github.com/bharath0757/SchemeSahayak/actions/runs/52054665218) passed 76 unit tests with 100% domain coverage, 28 browser tests with two configuration-specific skips and 20 simulated-backend tests. The latter included both skipped cases. Mobile Lighthouse scored 99 performance and 100 accessibility. Initial JavaScript measured 152,543 bytes gzipped. All chunks totaled 201,366 bytes gzipped. This review stops at preview.
