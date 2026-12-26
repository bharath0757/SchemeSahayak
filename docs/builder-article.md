# **[Author to confirm]** What a missing passbook taught me about building an offline welfare checker

By G Bharath · AWS Amplify Your Ideas · Social Good · #social-good

**[Author to confirm]** Open SchemeSahayak and choose the shopkeeper. The first thing I want you to do is find the missing passbook. Now mark it ready. The checklist changes, but the pension scheme still says “Likely eligible.” That small interaction is the reason I built this app.

Imagine a ward volunteer sitting with a family. Someone wants to know whether a pension scheme is worth pursuing. The volunteer finds an age limit on one page, an exclusion on another and a list of documents elsewhere. Then the connection drops. The family still needs an answer to two questions. Do we seem to meet the rules? What should we bring when we go to the enrolment centre?

**[Author to confirm]** I built SchemeSahayak as a solo entry for AWS Amplify Your Ideas. It screens up to eight family members independently across eight Central and Andhra Pradesh schemes. It runs in a browser, works after the first successful offline installation and produces a family action sheet with a fresh page for each member in English or Telugu. The Telugu wording is a draft for review. The service is independent, and the provider makes the final decision.

## The passbook test

**[Author to confirm]** My biggest design insight was that a single yes or no could hide three different situations. A person might fail a requirement, the volunteer might be missing an answer, or the applicant might simply need to gather a document. Each calls for a different next step.

**[Author to confirm]** I gave eligibility and document readiness separate places in the code. The rules engine evaluates requirements and exclusions first. A known failure takes priority. If nothing fails but a necessary answer is unknown, the volunteer sees “Need more information.” A complete pass produces “Likely eligible.” The checklist can then say which items are ready, missing or still to be checked.

There is another useful experiment in the shopkeeper example. Change the age from 37 to 72. The trader pension drops out and Ayushman Bharat for seniors becomes a likely match. The volunteer can explain what changed. Nobody needs to trust an unexplained score.

The three-generation sample shows why the distinction matters on a busy day. The parent can follow up on senior health enrolment while the child has separate school and bus travel steps. The volunteer can print the family sheet with a QR code for each official source or review a shorter checklist before sharing it. The checklist uses member numbers and omits family answers and document readiness. A match can still suggest something personal, so the volunteer should ask the family first.

## Deciding what belongs online

**[Author to confirm]** I used the AWS Amplify skill in the AWS Agent Toolkit to guide the Gen 3 configuration, preview deployment and database access policies. Amplify hosts the app and provides Postgres, sign-in and the Data API. The eligibility engine is plain TypeScript. It gets the rules and answers on the device, so a family can use the checker without an account.

A bundled snapshot makes the first check possible even when the database has no published release. The app can also accept a newer validated catalog. If an update arrives halfway through a conversation, the current check keeps its original rules. The new version is available for the next family.

**[Author to confirm]** Reporting has a different purpose. Once the volunteer clears the family session, they can sign in to flag an incorrect rule. The report has three choices covering the scheme, rule and issue. I left out the comment box because it would be too easy to type a family’s personal details into it. Row-level security limits each volunteer to their own reports.

## **[Author to confirm]** A test I recommend to other builders

Try starting with an empty database and a fresh browser. Test the signed-out path before building sign-in. Then turn the network off and actually reload the page. An open tab can make an app look offline-ready while its fonts or scripts still depend on a connection.

**[Author to confirm]** In my earlier five-scheme preview test, the public catalog returned an empty list. I disconnected the browser, reloaded and opened the shopkeeper example. All five results appeared. The Telugu font loaded offline, and the English and Telugu PDFs each fitted on one A4 page. I also checked report visibility with two separate volunteer accounts. The second account saw none of the first account’s submissions.

**[Author to confirm]** The [AWS full-stack tutorial](https://docs.aws.amazon.com/amplify/latest/userguide/getting-started-tutorial-fullstack.html) is a useful starting point for understanding how database grants and policies work together. I kept my [verification notes](https://github.com/bharath0757/SchemeSahayak/tree/main/docs/evidence) alongside the code so another builder can see which checks ran against preview and which ran in CI.

## **[Author to confirm]** Cost and what I would change

**[Author to confirm]** The published [AWS Amplify Basic price](https://aws.amazon.com/amplify/pricing/) is USD 0 per month for the included services used here. That is my plan-based running cost estimate. I haven’t audited a billing statement. Basic resources can pause when their allowances are exhausted. The snapshot helps someone who has already loaded the app, but it cannot deliver a first visit if hosting is unavailable.

**[Author to confirm]** I learned that knowing when to ask for confirmation is as important as calculating a match. If I started again, I would bring Telugu-speaking volunteers into the wording and print review earlier. I would ask them to complete the same fictional case with official pages and with the checker, then compare time, missed documents and misunderstood rules. That would give me evidence of usefulness beyond lab scores. I have not measured those outcomes yet.

[Try SchemeSahayak](https://schemesahayak.amplify.app) · [Read the code](https://github.com/bharath0757/SchemeSahayak) · **Demo video — insert the public video link before publishing**
