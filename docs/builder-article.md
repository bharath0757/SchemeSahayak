# [Author to confirm] From a passbook to a plan: building SchemeSahayak for village volunteers

By G Bharath · AWS Amplify Your Ideas · #social-good

**[Author to confirm]** Imagine a ward volunteer opening a family's bank passbook. An unfamiliar debit stands out. Could it be an insurance premium? Does the family know what they signed up for? Rather than guessing from the amount, the volunteer needs a safe way to ask the right questions and explain the next step. That is the starting point for SchemeSahayak, my solo entry for the AWS Amplify Your Ideas competition in the Social Good category.

The app is designed for a volunteer who may be using a modest phone and working with intermittent connectivity. Welfare information is not always presented as a short checklist. Even with an official page open, it can take time to distinguish an eligibility requirement from an application document, or an enrolment route from a claim route. SchemeSahayak is an independent screening aid, not a government service, application portal or insurer. A provider must confirm the actual entitlement or policy.

## [Author to confirm] The insight: a possibility is not a decision

**[Author to confirm]** The design insight was to make the difference between discovery and confirmation visible. Passbook Detective asks only about an invented or observed debit amount, approximate month and year, and what the entry appears to say. It compares the observation with cited premium information. A matching amount may be unrelated. The app says “Possible cover found. Confirm with your bank.” It also distinguishes an old entry, an unclear date and a deduction the family disputes. It does not connect to a bank or verify coverage.

The Family Cover Card brings together the observations and questions to ask the bank, including the insurer, active dates and nominee. If the family needs help following death or accidental injury, the separate claim path takes them directly to the official claim guidance. Nobody needs to complete an eligibility questionnaire first.

**[Author to confirm]** A similar distinction guided the welfare screening engine. A person can appear to meet a pension scheme's rules while missing a passbook. A known rule failure takes priority, while a missing answer can lead to “Need more information.” A complete pass shows “Likely eligible.” Missing documents are tracked separately. Marking an item ready changes the checklist rather than silently changing a person's eligibility.

The public catalog contains eight Central and Andhra Pradesh schemes. A family can have up to eight numbered members. The visit planner groups likely applications by destination and the priority list ranks actions by distinct applications affected, then the nearest entry-age limit. It explains why an action is ranked. The sheet brings that plan together with the member-by-member results. English and Telugu are supported. The owner has approved the Telugu text for the eight published schemes and main interface; the Telugu-approved release must pass preview and production approval before this article is published. Factual guides remain draft. NTR Bharosa is a separate draft and is not part of the eight published records.

## [Author to confirm] Choosing what should stay on the device

**[Author to confirm]** I used the AWS Amplify skill in the AWS Agent Toolkit to guide the Gen 3 configuration, database migrations, publishable-key client, preview and production deployment. Amplify provides the public frontend, PostgreSQL, sign-in and the Data API. The app uses React and strict TypeScript, with Zod validation and a pure local rules engine. It uses no generative AI in the app.

The main screening and insurance flows do not require an account. Family answers and passbook observations stay in memory. Next family clears the visit. A volunteer can optionally sign in to report a wrong rule, but the separate reporting form contains only fixed choices for the scheme, rule and issue. Row-level security restricts individual reports to their owner. The system share and copy controls require an explicit tap and omit the family answers.

**[Author to confirm]** I wanted the printed sheet to bridge two visits without creating another account or storing family profiles on the server. Its continuation QR contains only numbered members, scheme identifiers, rule versions and pending document codes. The scanner runs locally and can use a camera or an image. It restores the checklist, not sensitive questionnaire answers or passbook entries, and can flag a changed rule. The checklist can still reveal personal circumstances, so it should not be handed to someone without permission.

## [Author to confirm] A practical tip for builders: test the next visit offline

A bundled catalog is necessary when the backend cannot answer. The deployed release initially bundled revision 3 and served revision 4. The Telugu-approved successor bundles revision 5 and publishes revision 6 after approval, with unchanged screening facts and new review metadata. **[Author to confirm: verify the live catalog version before publication.]** The browser validates an incoming release, rejects incompatible or partial data, and retains the last good copy. A family visit stays pinned to its original rules. The readiness check covers public data and the scripts, guide files, samples, fonts, scanner and print resources.

**[Author to confirm]** The useful test is to start in a fresh signed-out browser, wait for readiness, disconnect and actually reload. An open tab alone cannot demonstrate offline access. Test an interrupted update as well as a complete one. The [AWS full-stack tutorial](https://docs.aws.amazon.com/amplify/latest/userguide/getting-started-tutorial-fullstack.html) and the [implementation evidence](https://github.com/bharath0757/SchemeSahayak/tree/main/docs/evidence) are useful references for recreating the workflow.

The 28 December 2026 release checks recorded one reviewed public row at revision 4, eight schemes matching the bundled source, and continued access after an offline reload. The documented CI run recorded 108 passing unit tests, 98.66% domain branch coverage, 100% domain line coverage and mobile Lighthouse performance 99 and accessibility 100 in a local build with a dummy backend. These are engineering measurements rather than claims of real-world outcomes. The full [release evidence](https://github.com/bharath0757/SchemeSahayak/blob/main/docs/evidence/final-release.md) distinguishes automated tests, hosted checks and the remaining phone tests.

## [Author to confirm] Lessons, limits and cost

**[Author to confirm]** I learned that the most useful answer may be a question to confirm at the bank, school or government office. Government rules and URLs can change. The source review identified discrepancies that need confirmation, and I would involve domain experts and fluent Telugu-speaking volunteers earlier if I started again. A proposed field pilot compares the same invented family using official pages and SchemeSahayak with the order swapped between participants. No pilot scores or time savings have been measured yet.

The [AWS Amplify pricing page](https://aws.amazon.com/amplify/pricing/) lists Basic at USD 0 per month, with included allowances and pauses when limits are reached. SchemeSahayak is configured to use the included Amplify services only, with no paid integrations. Offline cache is helpful when the backend pauses, but cannot guarantee a brand-new visitor can load the app if hosting pauses. **[Author to confirm: confirm the account is on Basic, and insert the actual project running cost from your billing records; the plan price is not an audited bill.]**

**[Author to confirm]** My next step would be to finish the review of the source discrepancies, translations and guides, then run the small counterbalanced pilot before making any claim about saved time or fewer mistakes. SchemeSahayak is about helping a volunteer move from eligibility to action while being honest about what still needs confirmation.

Category: **#social-good**

- [Try SchemeSahayak](https://schemesahayak.amplify.app)
- [Public MIT-licensed repository](https://github.com/bharath0757/SchemeSahayak)
- **[Author to confirm: insert the public demo video watch URL]**
