# [Author to confirm] What a ₹20 debit can tell a village volunteer

By G Bharath · AWS Amplify Your Ideas · #social-good

**[Author to confirm]** Imagine a shopkeeper who remembers a ₹20 deduction in June and has left the passbook at home. The family asks a ward volunteer, “Do we already have accident insurance?” A wrong yes might leave them relying on cover they don't have. A wrong no might send them to apply again. This invented case is the starting point for SchemeSahayak, my solo entry in the Social Good category of the AWS Amplify Your Ideas competition.

The app is designed for a volunteer who may be using a modest phone and working with intermittent connectivity. Welfare information is not always presented as a short checklist. Even with an official page open, it can take time to distinguish an eligibility requirement from an application document, or an enrolment route from a claim route. SchemeSahayak is an independent screening aid, not a government service, application portal or insurer. A provider must confirm the actual entitlement or policy.

## [Author to confirm] The answer that changed the visit

**[Author to confirm]** The surprising part of the demo is how easy it is to turn an unknown into a confident answer. The invented passbook showed a debit that could point to PMSBY accident insurance. The separate Shopkeeper example assumed there was no existing enrolment. Showing both without explaining that difference would have silently answered the family's most important question.

Try the two examples on the [live app](https://schemesahayak.amplify.app). In Passbook Detective, tap the invented June debit. The [official PMSBY FAQ](https://jansuraksha.gov.in/Files/PMSBY/ENGLISH/FAQ.pdf) lists ₹20 as the annual premium. Other payments can have the same amount. The app asks the volunteer to check with the bank. It has no access to the family's bank records.

Now open the Shopkeeper example. Change the answer about existing PMSBY cover to “Not sure”. The number of likely matches falls from four to three. A question moves into the planner's confirmation list. The volunteer can ask about the insurer and active dates during a bank visit that already helps with two other applications.

The Family Cover Card brings together the observations and questions to ask the bank, including the insurer, active dates and nominee. If the family needs help following death or accidental injury, the separate claim path takes them directly to the official claim guidance. Nobody needs to complete an eligibility questionnaire first.

The missing passbook presents a different problem. The trader pension still appears as a possible match. The [official enrolment notice](https://www.pib.gov.in/PressReleaseIframePage.aspx?PRID=1584837&lang=2&reg=48) lists a passbook among the items to bring. Marking it ready changes the checklist while leaving the eligibility result alone. This gives the volunteer two concrete tasks for the same family. Confirm one answer at the bank and bring one document to the Common Service Centre.

The app screens eight Central and Andhra Pradesh schemes for up to eight numbered members in English and Telugu. It ranks tasks by the number of distinct applications they affect and breaks ties using the nearest entry-age limit. The guide text is still under factual review. NTR Bharosa remains a separate local draft outside the eight published records.

## [Author to confirm] Choosing what should stay on the device

**[Author to confirm]** I used the AWS Amplify skill in the AWS Agent Toolkit to guide the Gen 3 configuration, database migrations, publishable-key client, preview and production deployment. Amplify provides the public frontend, PostgreSQL, sign-in and the Data API. The app uses React and strict TypeScript, with Zod validation and a pure local rules engine. It uses no generative AI in the app.

The main screening and insurance flows do not require an account. Family answers and passbook observations stay in memory. Next family clears the visit. A volunteer can optionally sign in to report a wrong rule, but the separate reporting form contains only fixed choices for the scheme, rule and issue. Row-level security restricts individual reports to their owner. The system share and copy controls require an explicit tap and omit the family answers.

**[Author to confirm]** I wanted the printed sheet to bridge two visits without creating another account or storing family profiles on the server. Its continuation QR contains only numbered members, scheme identifiers, rule versions and pending document codes. The scanner runs locally and can use a camera or an image. It restores the checklist, not sensitive questionnaire answers or passbook entries, and can flag a changed rule. The checklist can still reveal personal circumstances, so it should not be handed to someone without permission.

## [Author to confirm] A practical tip for builders: test the next visit offline

What happens if a volunteer keeps an older version on their phone? A change to a Telugu review flag and a later change to the insurance age rules introduced data that older apps could not use. Tests with archived revision 4 and 6 clients showed that they kept their compatible records. The current app bundles revision 7 and downloads revision 8 into a separate cache. A visit keeps the rules it started with, even if a newer release arrives.

**[Author to confirm]** My tip is to test a return visit from a cold start. Wait for Ready offline, switch off the network and reload. Scan the saved image of the edited family's sheet. The pending passbook should return. The uncertain insurance should stay out of the application list. The volunteer should also see that an online update check was impossible. The [AWS full-stack tutorial](https://docs.aws.amazon.com/amplify/latest/userguide/getting-started-tutorial-fullstack.html) and [browser test](https://github.com/bharath0757/SchemeSahayak/blob/main/tests/e2e/planner.spec.ts) show the infrastructure and the behaviour to check.

On 29 December 2026, a signed-out browser downloaded eight schemes from production. In the invented Shopkeeper case, changing the insurance answer to “Not sure” removed PMSBY from the application list. After an offline reload, the sheet’s QR image restored the three remaining applications and the missing passbook. The [production checks](https://github.com/bharath0757/SchemeSahayak/blob/main/docs/evidence/release-parity.md) show what the software did. Can a volunteer actually prepare accurate instructions more quickly?

## [Author to confirm] Lessons, limits and cost

**[Author to confirm]** I would involve volunteers and scheme specialists earlier. Completed age is easy to ask, yet a policy can use the nearer birthday at an age boundary. That difference deserves review before anyone relies on a result. The proposed [pilot protocol](https://github.com/bharath0757/SchemeSahayak/blob/main/docs/pilot.md) gives two volunteers the same invented case in opposite orders, once with official pages and once with the app. It records time, missed steps and confusion. A confident but unsupported promise of insurance cover is recorded separately. No pilot outcomes have been measured yet.

The [AWS Amplify pricing page](https://aws.amazon.com/amplify/pricing/) lists Basic at USD 0 per month, with included allowances and pauses when limits are reached. SchemeSahayak is configured to use the included Amplify services only, with no paid integrations. Offline cache is helpful when the backend pauses, but cannot guarantee a brand-new visitor can load the app if hosting pauses. **[Author to confirm: confirm the account is on Basic, and insert the actual project running cost from your billing records; the plan price is not an audited bill.]**

**[Author to confirm]** The next improvement I would make depends on where volunteers hesitate. If a volunteer reads “possible” as a guarantee, that deserves attention even if the exercise was faster. I want the family to leave with one question they can ask at the counter. “Can you check whether this policy is active and tell us its dates?”

Category: **#social-good**

- [Try SchemeSahayak](https://schemesahayak.amplify.app)
- [Public MIT-licensed repository](https://github.com/bharath0757/SchemeSahayak)
- **[Author to confirm: insert the public demo video watch URL]**
