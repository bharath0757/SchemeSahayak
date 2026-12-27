# Phase 1 guide review · 27 December 2026

All eight guides and the new Telugu wording are drafts. This page lists the text used in the preview, including unavailable details. The [source records](../../data/guides.json) map every entry condition, exclusion and existing next step to its references. They also bind guides to scheme versions. The public database and scheme eligibility rules are unchanged.

## Preview gallery

[Signed-out preview](https://preview-ljj4--schemesahayak.amplify.app) · deployment `3j403ihwxo` · 27 December 2026. The volunteer supplied the successful deploy log. All four existing migrations were skipped.

| View | English · 360 px | Draft Telugu · 360 px | English · 1366 px | Draft Telugu · 1366 px |
|---|---|---|---|---|
| Guide directory | [English 360](../screenshots/guide-360-en-directory.jpg) | [Telugu 360](../screenshots/guide-360-te-directory.jpg) | [English 1366](../screenshots/guide-1366-en-directory.jpg) | [Telugu 1366](../screenshots/guide-1366-te-directory.jpg) |
| PMJJBY claim | [English 360](../screenshots/guide-360-en-claim.jpg) | [Telugu 360](../screenshots/guide-360-te-claim.jpg) | [English 1366](../screenshots/guide-1366-en-claim.jpg) | [Telugu 1366](../screenshots/guide-1366-te-claim.jpg) |
| PMJJBY application | [English 360](../screenshots/guide-360-en-apply.jpg) | [Telugu 360](../screenshots/guide-360-te-apply.jpg) | [English 1366](../screenshots/guide-1366-en-apply.jpg) | [Telugu 1366](../screenshots/guide-1366-te-apply.jpg) |

A fresh signed-out browser loaded the preview at 360 px with HTTP 200. Claim help offered eight guides without a questionnaire. The two insurance guides linked to separate official claim forms. After startup, the browser recorded no requests while navigating those guides, entering a sample age, opening a result guide and clearing the family. The next check had a blank age field. On an offline reload served by the service worker, the tester switched to Telugu and opened both modes of all eight guides without horizontal overflow. Local and session storage were empty. These checks do not cover personal claim submission or telephone service.

[CI on the application commit](https://github.com/bharath0757/SchemeSahayak/actions/runs/52089467569) passed lint, type checking, validation, build and 86 unit tests with 100% domain coverage. The browser runs passed 31 tests with two configuration-specific skips and 23 tests with the backend configured. The eight-scheme check took 1.369 ms at the 95th percentile. Initial JavaScript was 159,815 bytes gzipped. Mobile Lighthouse scored 99 for performance and 100 for accessibility in CI.

Some government pages blocked direct requests or timed out. The senior health FAQ link opened the portal during the checks. Review the linked publications before approving wording or relying on any link in the field. External documents require internet.

## Decisions for review

- PMJJBY and PMSBY have different forms and different starting events for the recommended filing window. The separate PMJJBY waiting-period rule concerns cover. A late claim should be discussed with the provider.
- The [worker education guide](https://dtnbwed.cbwe.gov.in/images/upload/Schemes-and-Programmes-for-unorganised-sector-workers_68K8.pdf#page=17) lists PM-KMY membership as a traders’ pension exclusion. The [Labour Ministry annual report](https://www.labour.gov.in/static/uploads/2026/06/4b7ec0e8206aa4860576d6f75b432e97.pdf#page=156) does not list it. The checker keeps the current exclusions and asks for confirmation. No new personal question was added.
- PM POSHAN and Stree Shakti are services. Missing application procedures are marked unavailable. The school meal fee statement is confined to the age and class range stated in the meal rules.
- The AP bus source identifies 15 August 2025 as launch day and the traders’ pension report gives a launch date. They are not presented as statutory effective dates.
- Phone numbers are transcribed from official publications. No test calls were made. A link needs connectivity. The app never submits an application, checks an insurance policy or fetches a personal claim status.

## Reviewing the preview

Start with **Get help with a claim** without entering a family. Check the two official forms, the event dates, proof lists and warning. Open a pension or service, switch between the two modes and expand **Sources and dates**. In a sample result, compare each condition under **Enrolment rules and sources** with its publication. Repeat in Telugu and offline. Report wording changes with the scheme, heading and language.

All citations below were checked on 27 December 2026. A date beside a reference is the stated effective date for that provision. When no effective date was available it is identified as such in the app.

### Pradhan Mantri Jeevan Jyoti Bima Yojana · v2

| Topic | English | Draft Telugu | Sources |
|---|---|---|---|
| Apply · online | Check your bank’s website for PMJJBY enrolment. Choose one account only. | మీ బ్యాంకు వెబ్‌సైట్‌లో పీఎంజేజేబీవై నమోదు సదుపాయం ఉందో చూడండి. ఒక ఖాతానే ఎంచుకోండి. | [11](https://static.pib.gov.in/WriteReadData/specificdocs/documents/2022/may/doc202251154901.pdf#page=2), [1](https://jansuraksha.gov.in/Files/PMJJBY/ENGLISH/Rules.pdf#page=1) · 2022-06-01 |
| Apply · offline | At the participating bank or post office, check the premium and cover dates before agreeing to automatic deductions. | పాల్గొనే బ్యాంకు లేదా తపాలా కార్యాలయంలో ప్రీమియం, బీమా కాలం తెలుసుకున్నాకే స్వయంచాలకంగా డబ్బు తీసేందుకు అంగీకరించండి. | [1](https://jansuraksha.gov.in/Files/PMJJBY/ENGLISH/Rules.pdf#page=1) · 2022-06-01 |
| Apply · documents | Ask for the PMJJBY enrolment and auto-debit consent form. | పీఎంజేజేబీవై నమోదు, ఆటో డెబిట్ సమ్మతి పత్రం అడగండి. | [1](https://jansuraksha.gov.in/Files/PMJJBY/ENGLISH/Rules.pdf#page=1) · 2022-06-01 |
| Apply · cost | Annual renewal is ₹436. For a first enrolment, June–August costs ₹436, September–November ₹342, December–February ₹228 and March–May ₹114. | ఏటా పునరుద్ధరణకు ₹436. తొలిసారి చేరితే జూన్–ఆగస్టు ₹436, సెప్టెంబర్–నవంబర్ ₹342, డిసెంబర్–ఫిబ్రవరి ₹228, మార్చి–మే ₹114. | [2](https://financialservices.gov.in/pmjjby) · 2022-06-01 |
| Apply · timing | The policy year runs from 1 June to 31 May. Check renewal by 31 May. A 30-day waiting period applies to non-accidental death on joining or rejoining. | బీమా సంవత్సరం జూన్ 1 నుంచి మే 31 వరకు. మే 31 లోపు పునరుద్ధరణ పరిశీలించండి. చేరినప్పుడు లేదా మళ్లీ చేరినప్పుడు ప్రమాదం వల్ల కాని మరణానికి 30 రోజుల నిరీక్షణ కాలం ఉంటుంది. | [1](https://jansuraksha.gov.in/Files/PMJJBY/ENGLISH/Rules.pdf#page=1) · 2022-06-01, [4](https://financialservices.gov.in/sites/default/files/2026-05/DFS-ANNUAL-REPORT-ENGLISH-2025-26.pdf#page=36) · 2021-06-01 |
| Apply · status | Ask the participating branch to confirm enrolment, insurer and cover dates. A debit alone cannot confirm cover. | నమోదు, బీమా సంస్థ, బీమా కాలాన్ని సంబంధిత శాఖలో నిర్ధారించుకోండి. డబ్బు కట్ అయినంత మాత్రాన బీమా ఉందని చెప్పలేం. | [1](https://jansuraksha.gov.in/Files/PMJJBY/ENGLISH/Rules.pdf#page=1) · 2022-06-01 |
| Receive · route | Contact the bank or post office holding the enrolled account. The nominee should submit the PMJJBY claim form there. For a minor nominee, ask about the appointee. If there is no surviving nominee, ask about the legal-heir process. | నమోదైన ఖాతా ఉన్న బ్యాంకు లేదా తపాలా కార్యాలయాన్ని సంప్రదించండి. నామినీ అక్కడ పీఎంజేజేబీవై క్లెయిమ్ పత్రం ఇవ్వాలి. నామినీ మైనర్ అయితే నియమిత వ్యక్తి గురించి, జీవించి ఉన్న నామినీ లేకుంటే చట్టబద్ధ వారసుల ప్రక్రియ గురించి అడగండి. | [9](https://jansuraksha.gov.in/Files/Publicity/English/Poster.pdf#page=1), [3](https://jansuraksha.gov.in/Files/PMJJBY/English/ClaimForm.pdf#page=1) · 2022-06-01 |
| Receive · documents | Take proof of death, claimant ID, account proof and the signed discharge receipt. For death within 30 days of joining or rejoining, provide proof of accidental death. Check the form for succession documents. | మరణ ధ్రువీకరణ, క్లెయిమ్ చేసే వారి గుర్తింపు, ఖాతా రుజువు, సంతకం చేసిన చెల్లింపు రసీదు తీసుకెళ్లండి. చేరిన లేదా మళ్లీ చేరిన 30 రోజుల్లో మరణిస్తే ప్రమాద మరణానికి రుజువు ఇవ్వండి. వారసత్వ పత్రాల కోసం ఫారం చూడండి. | [3](https://jansuraksha.gov.in/Files/PMJJBY/English/ClaimForm.pdf#page=1) · 2022-06-01 |
| Receive · cost | Unavailable | అందుబాటులో లేదు | — |
| Receive · timing | Submit preferably within 30 days of death. If more time has passed, still ask the branch about filing. | మరణించిన తేదీ నుంచి వీలైతే 30 రోజుల్లో సమర్పించండి. ఇంకా ఎక్కువ సమయం గడిచినా దరఖాస్తు గురించి శాఖలో అడగండి. | [3](https://jansuraksha.gov.in/Files/PMJJBY/English/ClaimForm.pdf#page=1) · 2022-06-01, [8](https://jansuraksha.gov.in/Files/PMSBY/English/Amendment%20of%20rules%20PMJJBY.pdf#page=3) · 2022-06-01 |
| Receive · status | Ask the branch when it forwarded the claim and which insurer is processing it. A public tracking link is unavailable in the reviewed guidance. | క్లెయిమ్‌ను ఎప్పుడు పంపారో, ఏ బీమా సంస్థ పరిశీలిస్తోందో శాఖలో అడగండి. పరిశీలించిన మార్గదర్శకాల్లో స్థితి చూసే లింకు అందుబాటులో లేదు. | [9](https://jansuraksha.gov.in/Files/Publicity/English/Poster.pdf#page=1) |
| Both · help | Jan Suraksha national helpline · 1800-180-1111 or 1800-110-001. | జన్ సురక్ష జాతీయ సహాయం · 1800-180-1111 లేదా 1800-110-001. | [10](https://jansuraksha.gov.in/ContactUs.aspx) |

### Pradhan Mantri Suraksha Bima Yojana · v2

| Topic | English | Draft Telugu | Sources |
|---|---|---|---|
| Apply · online | Look for PMSBY in your bank’s internet banking service. Use one account only. | మీ బ్యాంకు ఇంటర్నెట్ బ్యాంకింగ్‌లో పీఎంఎస్‌బీవై ఎంపిక చూడండి. ఒక ఖాతానే వాడండి. | [12](https://static.pib.gov.in/WriteReadData/specificdocs/documents/2025/may/doc202558551401.pdf#page=5), [5](https://jansuraksha.gov.in/Files/PMSBY/English/Rules.pdf?hl=en-GB#page=1) · 2022-06-01 |
| Apply · offline | At the participating bank or post office, check the premium and cover dates before agreeing to automatic deductions. | పాల్గొనే బ్యాంకు లేదా తపాలా కార్యాలయంలో ప్రీమియం, బీమా కాలం తెలుసుకున్నాకే స్వయంచాలకంగా డబ్బు తీసేందుకు అంగీకరించండి. | [5](https://jansuraksha.gov.in/Files/PMSBY/English/Rules.pdf?hl=en-GB#page=1) · 2022-06-01 |
| Apply · documents | Ask for the PMSBY enrolment and auto-debit consent form. | పీఎంఎస్‌బీవై నమోదు, ఆటో డెబిట్ సమ్మతి పత్రం అడగండి. | [5](https://jansuraksha.gov.in/Files/PMSBY/English/Rules.pdf?hl=en-GB#page=1) · 2022-06-01 |
| Apply · cost | The annual premium is ₹20 per person. | ఒక్కొక్కరికి ఏడాది ప్రీమియం ₹20. | [6](https://jansuraksha.gov.in/Files/PMSBY/ENGLISH/FAQ.pdf#page=2) |
| Apply · timing | The policy year runs from 1 June to 31 May. Ask about renewal by 31 May or the terms for joining later. | బీమా సంవత్సరం జూన్ 1 నుంచి మే 31 వరకు. మే 31 లోపు పునరుద్ధరణ గురించి లేదా ఆలస్యంగా చేరే నిబంధనల గురించి అడగండి. | [5](https://jansuraksha.gov.in/Files/PMSBY/English/Rules.pdf?hl=en-GB#page=1) · 2022-06-01 |
| Apply · status | Ask the participating branch to confirm enrolment, insurer and cover dates. A debit alone cannot confirm cover. | నమోదు, బీమా సంస్థ, బీమా కాలాన్ని సంబంధిత శాఖలో నిర్ధారించుకోండి. డబ్బు కట్ అయినంత మాత్రాన బీమా ఉందని చెప్పలేం. | [5](https://jansuraksha.gov.in/Files/PMSBY/English/Rules.pdf?hl=en-GB#page=1) · 2022-06-01 |
| Receive · route | Contact the bank or post office holding the enrolled account. For permanent disability from an accident, the insured person files the PMSBY form. For accidental death, the nominee files. Ask about an appointee or legal heir if needed. | నమోదైన ఖాతా ఉన్న బ్యాంకు లేదా తపాలా కార్యాలయాన్ని సంప్రదించండి. ప్రమాదం వల్ల శాశ్వత వైకల్యం వస్తే బీమా ఉన్న వ్యక్తి, ప్రమాద మరణమైతే నామినీ పీఎంఎస్‌బీవై పత్రం ఇవ్వాలి. అవసరమైతే నియమిత వ్యక్తి లేదా చట్టబద్ధ వారసుల గురించి అడగండి. | [9](https://jansuraksha.gov.in/Files/Publicity/English/Poster.pdf#page=1), [7](https://jansuraksha.gov.in/Files/PMSBY/English/ClaimForm.pdf?v=1#page=1) · 2022-06-01 |
| Receive · documents | Take proof of accidental death or permanent disability caused by the accident, claimant ID, account proof and signed discharge receipt. Check the form for any nominee death or legal-heir proof needed. | ప్రమాద మరణం లేదా ప్రమాదం వల్ల శాశ్వత వైకల్యానికి రుజువు, క్లెయిమ్ చేసే వారి గుర్తింపు, ఖాతా రుజువు, సంతకం చేసిన చెల్లింపు రసీదు తీసుకెళ్లండి. నామినీ మరణం లేదా వారసత్వ రుజువుల కోసం ఫారం చూడండి. | [7](https://jansuraksha.gov.in/Files/PMSBY/English/ClaimForm.pdf?v=1#page=1) · 2022-06-01 |
| Receive · cost | Unavailable | అందుబాటులో లేదు | — |
| Receive · timing | Submit preferably within 30 days of the accident. If more time has passed, still ask the branch about filing. | ప్రమాదం జరిగిన తేదీ నుంచి వీలైతే 30 రోజుల్లో సమర్పించండి. ఇంకా ఎక్కువ సమయం గడిచినా దరఖాస్తు గురించి శాఖలో అడగండి. | [7](https://jansuraksha.gov.in/Files/PMSBY/English/ClaimForm.pdf?v=1#page=1) · 2022-06-01, [8](https://jansuraksha.gov.in/Files/PMSBY/English/Amendment%20of%20rules%20PMJJBY.pdf#page=3) · 2022-06-01 |
| Receive · status | Ask the branch when it forwarded the claim and which insurer is processing it. A public tracking link is unavailable in the reviewed guidance. | క్లెయిమ్‌ను ఎప్పుడు పంపారో, ఏ బీమా సంస్థ పరిశీలిస్తోందో శాఖలో అడగండి. పరిశీలించిన మార్గదర్శకాల్లో స్థితి చూసే లింకు అందుబాటులో లేదు. | [9](https://jansuraksha.gov.in/Files/Publicity/English/Poster.pdf#page=1) |
| Both · help | Jan Suraksha national helpline · 1800-180-1111 or 1800-110-001. | జన్ సురక్ష జాతీయ సహాయం · 1800-180-1111 లేదా 1800-110-001. | [10](https://jansuraksha.gov.in/ContactUs.aspx) |

### Atal Pension Yojana · v2

| Topic | English | Draft Telugu | Sources |
|---|---|---|---|
| Apply · online | Use the online eAPY account-opening link on the pension regulator’s APY page. | పెన్షన్ నియంత్రణ సంస్థ ఏపీవై పేజీలో ఈఏపీవై ఖాతా తెరిచే లింకు వాడండి. | [13](https://pfrda.org.in/en/web/pfrda/schemes/atal-pension-yojana-apy) |
| Apply · offline | Ask for an APY registration form at the bank or post office where you hold your savings account. Complete it and submit it there. | మీ పొదుపు ఖాతా ఉన్న బ్యాంకు లేదా తపాలా కార్యాలయంలో ఏపీవై నమోదు పత్రం అడిగి పూరించి అక్కడే ఇవ్వండి. | [13](https://pfrda.org.in/en/web/pfrda/schemes/atal-pension-yojana-apy) |
| Apply · documents | Take the APY registration form and confirm the savings account to use. | ఏపీవై నమోదు పత్రం తీసుకెళ్లి వాడే పొదుపు ఖాతా నిర్ధారించుకోండి. | [13](https://pfrda.org.in/en/web/pfrda/schemes/atal-pension-yojana-apy) |
| Apply · cost | Choose a monthly pension between ₹1,000 and ₹5,000 in ₹1,000 steps. Confirm the required contribution for your entry age and choice. | ₹1,000 నుంచి ₹5,000 వరకు వెయ్యి రూపాయల చొప్పున నెలవారీ పెన్షన్ ఎంచుకోండి. చేరే వయసు, ఎంపిక ప్రకారం చెల్లించాల్సిన మొత్తం నిర్ధారించుకోండి. | [13](https://pfrda.org.in/en/web/pfrda/schemes/atal-pension-yojana-apy) |
| Apply · timing | Join from age 18 through the 40th birthday. Contributions continue until 60. | 18 ఏళ్ల నుంచి 40వ పుట్టినరోజు వరకు చేరవచ్చు. 60 ఏళ్ల వరకు చందా చెల్లించాలి. | [14](https://pfrda.org.in/web/pfrda/w/faqs/atal-pension-yojana), [13](https://pfrda.org.in/en/web/pfrda/schemes/atal-pension-yojana-apy) |
| Apply · status | Check activation and contribution credits in the APY mobile app or the account updates sent to the registered phone. | ఏపీవై మొబైల్ యాప్‌లో లేదా నమోదైన ఫోన్‌కు వచ్చే సమాచారంలో ఖాతా ప్రారంభం, చందా జమలను చూడండి. | [16](https://pfrda.org.in/documents/33652/676426/APY%2BFAQs.pdf#page=9) |
| Receive · route | At 60, submit a request for the monthly pension to the bank or post office linked to your APY account. | 60 ఏళ్లకు మీ ఏపీవై ఖాతాకు సంబంధించిన బ్యాంకు లేదా తపాలా కార్యాలయంలో నెలవారీ పెన్షన్ కోసం అభ్యర్థన ఇవ్వండి. | [17](https://pfrda.org.in/documents/33652/676426/APY%2BFAQs.pdf#page=11) |
| Receive · documents | Unavailable | అందుబాటులో లేదు | — |
| Receive · cost | Unavailable | అందుబాటులో లేదు | — |
| Receive · timing | Request the pension on reaching 60. A separate filing deadline is unavailable in the reviewed FAQ. | 60 ఏళ్లు నిండాక పెన్షన్ కోరండి. పరిశీలించిన ప్రశ్నోత్తరాల్లో ప్రత్యేక గడువు అందుబాటులో లేదు. | [17](https://pfrda.org.in/documents/33652/676426/APY%2BFAQs.pdf#page=11) |
| Receive · status | Unavailable | అందుబాటులో లేదు | — |
| Both · help | Before joining · 1800-110-069. Existing subscribers · 1800-889-1030. | చేరే ముందు · 1800-110-069. ఇప్పటికే చేరిన వారికి · 1800-889-1030. | [16](https://pfrda.org.in/documents/33652/676426/APY%2BFAQs.pdf#page=9) |

### Pradhan Mantri Shram Yogi Maan-dhan · v2

| Topic | English | Draft Telugu | Sources |
|---|---|---|---|
| Apply · online | Open maandhan.in and choose PM-SYM for self-enrolment. | maandhan.in లో స్వయంగా నమోదుకు పీఎం-ఎస్‌వైఎం ఎంచుకోండి. | [25](https://static.pib.gov.in/WriteReadData/specificdocs/documents/2025/mar/doc202534512301.pdf#page=4) |
| Apply · offline | Visit a Common Service Centre. Complete verification and registration, pay the first contribution in cash and sign the automatic deduction mandate. Collect the pension card. | సమీప కామన్ సర్వీస్ సెంటర్‌లో ధ్రువీకరణ, నమోదు పూర్తి చేయండి. మొదటి చందా నగదుగా చెల్లించి ఆటో డెబిట్ పత్రంపై సంతకం చేయండి. పెన్షన్ కార్డు తీసుకోండి. | [25](https://static.pib.gov.in/WriteReadData/specificdocs/documents/2025/mar/doc202534512301.pdf#page=4) |
| Apply · documents | Take Aadhaar, a mobile phone and the savings or Jan Dhan account passbook to the centre. | ఆధార్, మొబైల్ ఫోన్, పొదుపు లేదా జన్ ధన్ ఖాతా పాస్‌బుక్ కేంద్రానికి తీసుకెళ్లండి. | [26](https://www.pib.gov.in/newsite/PrintRelease.aspx?lang=2&reg=48&relid=188608), [25](https://static.pib.gov.in/WriteReadData/specificdocs/documents/2025/mar/doc202534512301.pdf#page=4) |
| Apply · cost | The worker contributes ₹55–₹200 monthly according to entry age. Confirm the amount at registration. | చేరే వయసును బట్టి కార్మికుడు నెలకు ₹55–₹200 చెల్లించాలి. నమోదు సమయంలో మొత్తం నిర్ధారించుకోండి. | [36](https://static.pib.gov.in/WriteReadData/specificdocs/documents/2026/oct/doc_10326_20261031_09462801.pdf#page=9), [24](https://www.labour.gov.in/static/uploads/2026/06/4b7ec0e8206aa4860576d6f75b432e97.pdf#page=155) |
| Apply · timing | Entry age is 18–40. Confirm the joining date at the centre. | చేరే వయసు 18–40 ఏళ్లు. చేరే తేదీని కేంద్రంలో నిర్ధారించుకోండి. | [36](https://static.pib.gov.in/WriteReadData/specificdocs/documents/2026/oct/doc_10326_20261031_09462801.pdf#page=9), [24](https://www.labour.gov.in/static/uploads/2026/06/4b7ec0e8206aa4860576d6f75b432e97.pdf#page=155) |
| Apply · status | On UMANG, open Maandhan and choose View Statement of Account to check contributions. | ఉమంగ్‌లో మాన్‌ధన్ తెరిచి వ్యూ స్టేట్‌మెంట్ ఆఫ్ అకౌంట్‌లో చందాలు చూడండి. | [28](https://web.umang.gov.in/landing/department/maandhan.html) |
| Receive · route | After regular contributions, the minimum pension is ₹3,000 a month from age 60. Ask the help desk how to start payment. If a contributor dies before 60, the spouse can ask about continuing or exiting. | క్రమంగా చందా చెల్లిస్తే 60 ఏళ్ల నుంచి నెలకు కనీస పెన్షన్ ₹3,000. చెల్లింపు ఎలా మొదలవుతుందో సహాయ కేంద్రంలో అడగండి. చందాదారు 60 ఏళ్లలోపు మరణిస్తే జీవిత భాగస్వామి కొనసాగించడం లేదా నిష్క్రమించడం గురించి అడగవచ్చు. | [36](https://static.pib.gov.in/WriteReadData/specificdocs/documents/2026/oct/doc_10326_20261031_09462801.pdf#page=9), [24](https://www.labour.gov.in/static/uploads/2026/06/4b7ec0e8206aa4860576d6f75b432e97.pdf#page=155), [25](https://static.pib.gov.in/WriteReadData/specificdocs/documents/2025/mar/doc202534512301.pdf#page=4) |
| Receive · documents | Unavailable | అందుబాటులో లేదు | — |
| Receive · cost | Unavailable | అందుబాటులో లేదు | — |
| Receive · timing | The pension starts at age 60 for qualifying subscribers. A separate filing deadline is unavailable in the reviewed source. | అర్హులైన చందాదారులకు 60 ఏళ్ల నుంచి పెన్షన్ మొదలవుతుంది. పరిశీలించిన ఆధారంలో ప్రత్యేక గడువు అందుబాటులో లేదు. | [36](https://static.pib.gov.in/WriteReadData/specificdocs/documents/2026/oct/doc_10326_20261031_09462801.pdf#page=9), [24](https://www.labour.gov.in/static/uploads/2026/06/4b7ec0e8206aa4860576d6f75b432e97.pdf#page=155) |
| Receive · status | Unavailable | అందుబాటులో లేదు | — |
| Both · help | PM-SYM customer care · 1800-267-6888. | పీఎం-ఎస్‌వైఎం సహాయం · 1800-267-6888. | [25](https://static.pib.gov.in/WriteReadData/specificdocs/documents/2025/mar/doc202534512301.pdf#page=4) |

### National Pension Scheme for Traders and Self Employed Persons · v2

| Topic | English | Draft Telugu | Sources |
|---|---|---|---|
| Apply · online | Use Maandhan self-enrolment for traders at maandhan.in/vyapari. | వ్యాపారుల స్వీయ నమోదు కోసం maandhan.in/vyapari వాడండి. | [29](https://www.pib.gov.in/PressReleaseIframePage.aspx?PRID=1584837&lang=2&reg=48) |
| Apply · offline | Visit a Common Service Centre for self-certified enrolment. If already in PM-KMY, check first. One government guide lists that exclusion, while the ministry report omits it. This checker does not test it. | స్వీయ ధ్రువీకరణతో నమోదుకు కామన్ సర్వీస్ సెంటర్‌కు వెళ్లండి. పీఎం-కేఎంవై సభ్యులైతే ముందే అడగండి. ఒక ప్రభుత్వ మార్గదర్శకంలో ఈ మినహాయింపు ఉంది, మంత్రిత్వ శాఖ నివేదికలో లేదు. ఈ యాప్ దాన్ని పరీక్షించదు. | [29](https://www.pib.gov.in/PressReleaseIframePage.aspx?PRID=1584837&lang=2&reg=48), [32](https://dtnbwed.cbwe.gov.in/images/upload/Schemes-and-Programmes-for-unorganised-sector-workers_68K8.pdf#page=17), [30](https://www.labour.gov.in/static/uploads/2026/06/4b7ec0e8206aa4860576d6f75b432e97.pdf#page=156) |
| Apply · documents | Take Aadhaar and a savings or Jan Dhan passbook. GSTIN is required above ₹40 lakh turnover. | ఆధార్, పొదుపు లేదా జన్ ధన్ పాస్‌బుక్ తీసుకెళ్లండి. టర్నోవర్ ₹40 లక్షలకు మించితే జీఎస్‌టీఐఎన్ అవసరం. | [29](https://www.pib.gov.in/PressReleaseIframePage.aspx?PRID=1584837&lang=2&reg=48) |
| Apply · cost | Enrolment is free. The monthly contribution is ₹55–₹200 depending on entry age. | నమోదు ఉచితం. చేరే వయసును బట్టి నెలకు ₹55–₹200 చందా చెల్లించాలి. | [29](https://www.pib.gov.in/PressReleaseIframePage.aspx?PRID=1584837&lang=2&reg=48), [31](https://www.pib.gov.in/PressReleasePage.aspx?PRID=1594342&lang=2&reg=48) |
| Apply · timing | Entry age is 18–40. Confirm the joining date at the centre. | చేరే వయసు 18–40 ఏళ్లు. చేరే తేదీని కేంద్రంలో నిర్ధారించుకోండి. | [37](https://static.pib.gov.in/WriteReadData/userfiles/E-BOOK%20-%20ENGLISH__31.5.20%20-%202%20am-1.pdf#page=64), [29](https://www.pib.gov.in/PressReleaseIframePage.aspx?PRID=1584837&lang=2&reg=48) |
| Apply · status | On UMANG, open Maandhan and choose View Statement of Account to check contributions. | ఉమంగ్‌లో మాన్‌ధన్ తెరిచి వ్యూ స్టేట్‌మెంట్ ఆఫ్ అకౌంట్‌లో చందాలు చూడండి. | [28](https://web.umang.gov.in/landing/department/maandhan.html) |
| Receive · route | The minimum monthly pension is ₹3,000 from age 60 for qualifying contributors. Ask the State Labour Department about starting payment. | అర్హులైన చందాదారులకు 60 ఏళ్ల నుంచి కనీస నెలవారీ పెన్షన్ ₹3,000. చెల్లింపు ప్రారంభం గురించి రాష్ట్ర కార్మిక శాఖలో అడగండి. | [37](https://static.pib.gov.in/WriteReadData/userfiles/E-BOOK%20-%20ENGLISH__31.5.20%20-%202%20am-1.pdf#page=64), [29](https://www.pib.gov.in/PressReleaseIframePage.aspx?PRID=1584837&lang=2&reg=48), [32](https://dtnbwed.cbwe.gov.in/images/upload/Schemes-and-Programmes-for-unorganised-sector-workers_68K8.pdf#page=17) |
| Receive · documents | Unavailable | అందుబాటులో లేదు | — |
| Receive · cost | Unavailable | అందుబాటులో లేదు | — |
| Receive · timing | The pension starts at age 60 for qualifying subscribers. A separate filing deadline is unavailable in the reviewed source. | అర్హులైన చందాదారులకు 60 ఏళ్ల నుంచి పెన్షన్ మొదలవుతుంది. పరిశీలించిన ఆధారంలో ప్రత్యేక గడువు అందుబాటులో లేదు. | [37](https://static.pib.gov.in/WriteReadData/userfiles/E-BOOK%20-%20ENGLISH__31.5.20%20-%202%20am-1.pdf#page=64), [29](https://www.pib.gov.in/PressReleaseIframePage.aspx?PRID=1584837&lang=2&reg=48) |
| Receive · status | Unavailable | అందుబాటులో లేదు | — |
| Both · help | Maandhan help · 1800-267-6888 or 14434. | మాన్‌ధన్ సహాయం · 1800-267-6888 లేదా 14434. | [32](https://dtnbwed.cbwe.gov.in/images/upload/Schemes-and-Programmes-for-unorganised-sector-workers_68K8.pdf#page=17) |

### Ayushman Bharat PM-JAY · Vay Vandana 70+ · v1

| Topic | English | Draft Telugu | Sources |
|---|---|---|---|
| Apply · online | Use beneficiary.nha.gov.in or the Ayushman App. Complete Aadhaar e-KYC there. Before switching from another government health scheme, check whether the choice can be reversed. | beneficiary.nha.gov.in లేదా ఆయుష్మాన్ యాప్‌లో ఆధార్ ఈ-కేవైసీ పూర్తి చేయండి. మరో ప్రభుత్వ ఆరోగ్య పథకం నుంచి మారే ముందు తిరిగి మారవచ్చో లేదో తెలుసుకోండి. | [35](https://static.pib.gov.in/WriteReadData/specificdocs/documents/2024/nov/doc20241118436001.pdf#page=2), [18](https://nha.gov.in/img/resources/English_FAQs_related_to_the_benefits_for_senior_citizens.pdf) |
| Apply · offline | Ask for card assistance at a Common Service Centre or a hospital on the PM-JAY panel. | కార్డు కోసం కామన్ సర్వీస్ సెంటర్‌లో లేదా పీఎం-జే జాబితాలోని ఆసుపత్రిలో సహాయం అడగండి. | [19](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2346163&lang=1&reg=3) |
| Apply · documents | The senior enrolment FAQ lists Aadhaar only. Check the age recorded there. | వృద్ధుల నమోదు ప్రశ్నోత్తరాల్లో ఆధార్ మాత్రమే పేర్కొన్నారు. అందులో నమోదైన వయసు చూడండి. | [35](https://static.pib.gov.in/WriteReadData/specificdocs/documents/2024/nov/doc20241118436001.pdf#page=2), [18](https://nha.gov.in/img/resources/English_FAQs_related_to_the_benefits_for_senior_citizens.pdf) |
| Apply · cost | Unavailable | అందుబాటులో లేదు | — |
| Apply · timing | The senior route is available from age 70. The reviewed FAQ gives no closing date. | 70 ఏళ్ల నుంచి వృద్ధుల పథకంలో చేరవచ్చు. పరిశీలించిన ప్రశ్నోత్తరాల్లో ముగింపు తేదీ లేదు. | [35](https://static.pib.gov.in/WriteReadData/specificdocs/documents/2024/nov/doc20241118436001.pdf#page=2), [18](https://nha.gov.in/img/resources/English_FAQs_related_to_the_benefits_for_senior_citizens.pdf), [20](https://static.pib.gov.in/WriteReadData/specificdocs/documents/2026/dec/doc_10734_20261212_09160001.pdf#page=5) · 2024-10-29 |
| Apply · status | Check eligibility and card download availability at beneficiary.nha.gov.in. | beneficiary.nha.gov.in లో అర్హత, కార్డు డౌన్‌లోడ్ సదుపాయం చూడండి. | [19](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2346163&lang=1&reg=3) |
| Receive · route | At a PM-JAY empanelled hospital, ask for help with identification and admission. Confirm that the proposed treatment is covered before proceeding. | పీఎం-జే జాబితాలోని ఆసుపత్రిలో గుర్తింపు, ప్రవేశం కోసం సహాయం అడగండి. ముందుగా ఆ చికిత్స పథకంలో ఉందో లేదో నిర్ధారించుకోండి. | [20](https://static.pib.gov.in/WriteReadData/specificdocs/documents/2026/dec/doc_10734_20261212_09160001.pdf#page=5) · 2024-10-29, [19](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2346163&lang=1&reg=3) |
| Receive · documents | Have the Ayushman card available. Ask the hospital what else is needed for admission. | ఆయుష్మాన్ కార్డు సిద్ధంగా ఉంచండి. ప్రవేశానికి ఇంకా ఏమి కావాలో ఆసుపత్రిలో అడగండి. | [19](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2346163&lang=1&reg=3) |
| Receive · cost | Covered care is cashless at participating hospitals. The family limit may be shared. This app does not calculate the available amount. | పాల్గొనే ఆసుపత్రుల్లో పథకం పరిధిలోని చికిత్స నగదు రహితం. కుటుంబ పరిమితిని సభ్యులు పంచుకోవాల్సి రావచ్చు. అందుబాటులో ఉన్న మొత్తాన్ని ఈ యాప్ లెక్కించదు. | [35](https://static.pib.gov.in/WriteReadData/specificdocs/documents/2024/nov/doc20241118436001.pdf#page=2), [18](https://nha.gov.in/img/resources/English_FAQs_related_to_the_benefits_for_senior_citizens.pdf), [19](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2346163&lang=1&reg=3) |
| Receive · timing | The senior FAQ says covered treatment can start on the day of enrolment without a waiting period. | వృద్ధుల ప్రశ్నోత్తరాల ప్రకారం నిరీక్షణ కాలం లేకుండా నమోదు రోజునే పథకం పరిధిలోని చికిత్స పొందవచ్చు. | [18](https://nha.gov.in/img/resources/English_FAQs_related_to_the_benefits_for_senior_citizens.pdf) |
| Receive · status | Unavailable | అందుబాటులో లేదు | — |
| Both · help | PM-JAY questions, service requests and grievances · 14555. | పీఎం-జే సమాచారం, సేవలు, ఫిర్యాదులకు 14555. | [19](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2346163&lang=1&reg=3) |

### PM POSHAN · School meals · v1

| Topic | English | Draft Telugu | Sources |
|---|---|---|---|
| Apply · online | Unavailable | అందుబాటులో లేదు | — |
| Apply · offline | Ask the school to check the child’s class, school type and attendance. A separate application procedure is unavailable in the reviewed guidelines. | పిల్లల తరగతి, పాఠశాల రకం, హాజరు గురించి పాఠశాలలో నిర్ధారించుకోండి. పరిశీలించిన మార్గదర్శకాల్లో ప్రత్యేక దరఖాస్తు విధానం లేదు. | [21](https://pmposhan.education.gov.in/Files/Guidelines/2023/Guidelines%20on%20PM%20POSHAN%20SCHEME.pdf#page=11) |
| Apply · documents | Unavailable | అందుబాటులో లేదు | — |
| Apply · cost | Unavailable | అందుబాటులో లేదు | — |
| Apply · timing | Unavailable | అందుబాటులో లేదు | — |
| Apply · status | Check with the school. Its School Management Committee monitors the meal programme. | పాఠశాలలో అడగండి. పాఠశాల యాజమాన్య కమిటీ భోజన పథకాన్ని పర్యవేక్షిస్తుంది. | [22](https://pmposhan.education.gov.in/Files/MDM_Rules/MDM_Rules_2015.pdf#page=3) |
| Receive · route | Check with the school about the hot cooked meal for eligible children on days they attend. For a special training centre, confirm local arrangements first. | హాజరైన రోజుల్లో అర్హులైన పిల్లలకు వండిన వేడి భోజనం గురించి పాఠశాలలో అడగండి. ప్రత్యేక శిక్షణ కేంద్రం అయితే ముందుగా స్థానిక ఏర్పాట్లు తెలుసుకోండి. | [21](https://pmposhan.education.gov.in/Files/Guidelines/2023/Guidelines%20on%20PM%20POSHAN%20SCHEME.pdf#page=11) |
| Receive · documents | Unavailable | అందుబాటులో లేదు | — |
| Receive · cost | The meal rules specify free meals for covered children aged 6–14 in Classes 1–8. Separate Balvatika fee details are unavailable here. | భోజన నిబంధనల ప్రకారం 1–8 తరగతుల్లోని అర్హులైన 6–14 ఏళ్ల పిల్లలకు భోజనం ఉచితం. బాలవాటికకు ప్రత్యేక రుసుము సమాచారం ఇక్కడ లేదు. | [22](https://pmposhan.education.gov.in/Files/MDM_Rules/MDM_Rules_2015.pdf#page=3) |
| Receive · timing | Meals are for school days when the child attends. | పాఠశాల జరిగే రోజుల్లో హాజరైన పిల్లలకు భోజనం అందుతుంది. | [21](https://pmposhan.education.gov.in/Files/Guidelines/2023/Guidelines%20on%20PM%20POSHAN%20SCHEME.pdf#page=11) |
| Receive · status | Check with the school. Its School Management Committee monitors the meal programme. | పాఠశాలలో అడగండి. పాఠశాల యాజమాన్య కమిటీ భోజన పథకాన్ని పర్యవేక్షిస్తుంది. | [22](https://pmposhan.education.gov.in/Files/MDM_Rules/MDM_Rules_2015.pdf#page=3) |
| Both · help | Andhra Pradesh school meal grievances · 14417. | ఆంధ్రప్రదేశ్ పాఠశాల భోజన ఫిర్యాదులకు 14417. | [23](https://pmposhan.ap.gov.in/MDM/ContactUs.aspx) |

### Stree Shakti · APSRTC free travel · v1

| Topic | English | Draft Telugu | Sources |
|---|---|---|---|
| Apply · online | Unavailable | అందుబాటులో లేదు | — |
| Apply · offline | Check the service type with APSRTC before boarding. A separate enrolment procedure is unavailable on its coverage page. | ఎక్కే ముందు బస్సు రకాన్ని ఏపీఎస్‌ఆర్టీసీ వద్ద నిర్ధారించండి. పథకం పేజీలో ప్రత్యేక నమోదు విధానం అందుబాటులో లేదు. | [33](https://apsrtc.ap.gov.in/coverage.php) |
| Apply · documents | Carry valid identification for travel. The coverage page does not list specific ID types. | ప్రయాణానికి చెల్లుబాటు అయ్యే గుర్తింపు పత్రం తీసుకెళ్లండి. పథకం పేజీలో నిర్దిష్ట గుర్తింపు పత్రాల జాబితా లేదు. | [33](https://apsrtc.ap.gov.in/coverage.php) |
| Apply · cost | Unavailable | అందుబాటులో లేదు | — |
| Apply · timing | Unavailable | అందుబాటులో లేదు | — |
| Apply · status | Unavailable | అందుబాటులో లేదు | — |
| Receive · route | Check for Pallevelugu, Ultra Pallevelugu, City Ordinary, Metro Express or Express. Non-stop, interstate, contract, chartered and package tours are excluded. Enclave routes are permitted. | పల్లెవెలుగు, అల్ట్రా పల్లెవెలుగు, సిటీ ఆర్డినరీ, మెట్రో ఎక్స్‌ప్రెస్ లేదా ఎక్స్‌ప్రెస్ బస్సు ఎంచుకోండి. నాన్‌స్టాప్, అంతర్రాష్ట్ర, కాంట్రాక్ట్, చార్టర్డ్, ప్యాకేజీ టూర్ సర్వీసులకు వర్తించదు. ఎన్‌క్లేవ్ మార్గాల్లో అనుమతి ఉంది. | [33](https://apsrtc.ap.gov.in/coverage.php) |
| Receive · documents | Carry valid identification for travel. The coverage page does not list specific ID types. | ప్రయాణానికి చెల్లుబాటు అయ్యే గుర్తింపు పత్రం తీసుకెళ్లండి. పథకం పేజీలో నిర్దిష్ట గుర్తింపు పత్రాల జాబితా లేదు. | [33](https://apsrtc.ap.gov.in/coverage.php) |
| Receive · cost | Eligible passengers travel free on qualifying services. | అర్హత ఉన్న ప్రయాణికులకు పథకం వర్తించే బస్సుల్లో ప్రయాణం ఉచితం. | [33](https://apsrtc.ap.gov.in/coverage.php) |
| Receive · timing | APSRTC lists a launch on 15 August 2025. A closing date is unavailable on the coverage page. | ఏపీఎస్‌ఆర్టీసీ ప్రకారం 2025 ఆగస్టు 15న ప్రారంభమైంది. పథకం పేజీలో ముగింపు తేదీ అందుబాటులో లేదు. | [33](https://apsrtc.ap.gov.in/coverage.php) |
| Receive · status | Unavailable | అందుబాటులో లేదు | — |
| Both · help | APSRTC passenger grievances · 0866-2570005. | ఏపీఎస్‌ఆర్టీసీ ప్రయాణికుల ఫిర్యాదులకు 0866-2570005. | [34](https://apsrtc.ap.gov.in/Grievances.php) |

## Link availability

Both individual claim forms opened as PDFs in the preview test browser. The Jan Suraksha, APSRTC and AP school meal contact pages responded. Some Ministry of Labour and PIB links returned HTTP 403 in that browser even though the publications could be read through official search results. The NHA FAQ link returned a portal page, and the worker education booklet timed out. The links are retained for provenance. Additional government PDFs that opened in the browser support the available pension, health and insurance information. Recheck these links on the target phone and confirm the remaining gaps before approving the guides.

## Technical checks

The reviewed deployment setup uses the installed AWS Agent Toolkit Amplify v3 guidance, the [Gen 3 CLI reference](https://docs.aws.amazon.com/cli/latest/reference/amplifygen3/deploy.html) and the existing Basic app. Read-only ListApps and GetApp checks in ap-south-1 showed the backend READY and no connected Git source. A preview source upload is required. No SQL migration, SDK change, new integration or dependency is needed.

Both languages use the existing offline bundles. English guide text and source data ship with the initial application. Telugu guide copy ships with the existing Telugu dictionary. An unknown scheme version shows the scheme's own official link in place of the old guide. A source or translation change should be checked against the review table before approval.
