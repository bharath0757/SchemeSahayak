# Bilingual design review · 27 December 2026

The first four screens use the village volunteer's existing scheme checker. The passbook contains invented entries only. Tapping a row highlights a debit without inferring insurance. Claim help points to the scheme sources. Scanning and claim guides are pending. All new Telugu copy is draft.

## Review the screens

Use the screenshots attached to the branch CI run, or run `npm run build` followed by `npm run e2e -- screens.spec.ts` after installing dependencies and Playwright Chromium. The test records Home, the second question, the Shopkeeper example results and the invented passbook at 360 × 900 and 1366 × 960. It checks horizontal fit and button height. The pictures show the production build on the test server. They contain no real family data.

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

Reviewed the installed AWS Agent Toolkit Amplify v3 deployment instructions, [AWS CLI deploy reference](https://docs.aws.amazon.com/cli/latest/reference/amplifygen3/deploy.html) and existing Gen 3 build settings. The workspace's `aws amplifygen3 app list` request could not reach AWS STS. Preview requires a source upload from a connected terminal on the existing Basic app. No plan change, new integration or SQL migration is part of this branch. These measurements are from CI and do not certify a hosted deployment.
