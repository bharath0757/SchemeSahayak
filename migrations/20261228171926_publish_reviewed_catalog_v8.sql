-- Generated from the reviewed screening records. No guide or applicant data.
-- SHA-256 0c8f27eeb36ce38c8a2f0646a912dbd86c57e21f16cd4d10bc0029cbe786ca63
lock table public.scheme_catalog in share row exclusive mode;
do $guard$
begin
  if exists (select 1 from public.scheme_catalog where revision >= 8) then
    raise exception 'Catalog revision must increase';
  end if;
end;
$guard$;

update public.scheme_catalog set published = false where published;
insert into public.scheme_catalog (revision, published, reviewed, schemes)
values (8, true, true, $catalog$
[
  {
    "additionalSources": [
      "https://pfrda.org.in/w/faqs/atal-pension-yojana",
      "https://pfrda.org.in/documents/33652/676426/APY%2BFAQs.pdf#page=3"
    ],
    "documents": [
      {
        "id": "apyForm",
        "label": "APY registration form"
      }
    ],
    "exclusions": [
      {
        "field": "everTaxpayer",
        "reason": "Current and former income-tax payers cannot newly join APY."
      },
      {
        "field": "hasApy",
        "reason": "Only one APY account is allowed."
      }
    ],
    "id": "apy",
    "lastChecked": "2026-12-26",
    "level": "central",
    "names": {
      "en": "Atal Pension Yojana",
      "te": "అటల్ పెన్షన్ యోజన"
    },
    "office": "bank-or-post-office",
    "rules": [
      {
        "confirmAtMax": "At 40, verify the joining day with the provider. APY accepts entry through the 40th birthday only.",
        "field": "age",
        "max": 40,
        "min": 18,
        "reason": "New applicants must be aged 18–40."
      },
      {
        "field": "indianCitizen",
        "reason": "Indian citizenship is required."
      },
      {
        "field": "savingsAccount",
        "reason": "A bank or post office savings account is required."
      }
    ],
    "sourceUrl": "https://pfrda.org.in/en/web/pfrda/schemes/atal-pension-yojana-apy",
    "status": "verified",
    "steps": [
      "Collect and complete the APY form at your bank or post office.",
      "Submit it at that branch or post office."
    ],
    "teluguReviewRequired": false,
    "version": 3
  },
  {
    "documents": [
      {
        "id": "healthId",
        "label": "Aadhaar for official e-KYC only"
      }
    ],
    "exclusions": [],
    "id": "ayushman-70",
    "lastChecked": "2026-12-26",
    "level": "central",
    "names": {
      "en": "Ayushman Bharat PM-JAY · Vay Vandana 70+",
      "te": "ఆయుష్మాన్ భారత్ పీఎం-జే · వయ వందన 70+"
    },
    "office": {
      "en": "Ayushman portal or app",
      "te": "ఆయుష్మాన్ పోర్టల్ లేదా యాప్"
    },
    "rules": [
      {
        "field": "age",
        "min": 70,
        "reason": "The recorded age must be at least 70. There is no income test."
      },
      {
        "field": "indianCitizen",
        "reason": "Indian citizenship is required."
      }
    ],
    "sourceUrl": "https://nha.gov.in/img/resources/English_FAQs_related_to_the_benefits_for_senior_citizens.pdf",
    "status": "verified",
    "steps": [
      "Verify the age recorded on Aadhaar. Use the official Ayushman App or beneficiary.nha.gov.in for enrolment and e-KYC.",
      "Confirm family coverage and existing government health benefits before switching. Some choices cannot be reversed."
    ],
    "teluguReviewRequired": false,
    "version": 2
  },
  {
    "documents": [],
    "exclusions": [],
    "id": "pm-poshan",
    "lastChecked": "2026-12-26",
    "level": "central",
    "names": {
      "en": "PM POSHAN · School meals",
      "te": "పీఎం పోషణ్ · పాఠశాల భోజనం"
    },
    "office": {
      "en": "School",
      "te": "పాఠశాల"
    },
    "rules": [
      {
        "field": "mealStage",
        "reason": "The child must be enrolled in Balvatika (before Class 1) or Classes 1–8."
      },
      {
        "field": "mealSchool",
        "reason": "The school must be government or government-aided. NCLP schools are covered for Classes 1–5."
      },
      {
        "field": "attendsSchool",
        "reason": "The child must attend school to receive the meal."
      }
    ],
    "sourceUrl": "https://pmposhan.education.gov.in/Files/Guidelines/2023/Guidelines%20on%20PM%20POSHAN%20SCHEME.pdf",
    "status": "verified",
    "steps": [
      "Ask the school about the cooked meal on school days and confirm the child's enrolment and attendance."
    ],
    "teluguReviewRequired": false,
    "version": 2
  },
  {
    "additionalSources": [
      "https://static.pib.gov.in/WriteReadData/specificdocs/documents/2025/mar/doc202534512301.pdf#page=3"
    ],
    "documents": [
      {
        "id": "identity",
        "label": "Aadhaar card for the enrolment centre"
      },
      {
        "id": "passbook",
        "label": "Savings or Jan Dhan account passbook"
      },
      {
        "id": "mobile",
        "label": "Mobile phone for enrolment"
      }
    ],
    "exclusions": [
      {
        "field": "socialInsurance",
        "reason": "EPFO, ESIC or NPS membership excludes new applicants."
      },
      {
        "field": "taxpayer",
        "reason": "Current income-tax payers cannot enrol."
      }
    ],
    "id": "pm-sym",
    "lastChecked": "2026-12-28",
    "level": "central",
    "names": {
      "en": "Pradhan Mantri Shram Yogi Maan-dhan",
      "te": "ప్రధాన మంత్రి శ్రమ యోగి మాన్‌ధన్"
    },
    "office": "common-service-centre",
    "rules": [
      {
        "field": "age",
        "max": 40,
        "min": 18,
        "reason": "New applicants must be aged 18–40."
      },
      {
        "field": "unorganisedWorker",
        "reason": "The applicant must work in the unorganised sector."
      },
      {
        "field": "monthlyIncome",
        "max": 15000,
        "reason": "Personal monthly income must be ₹15,000 or less."
      }
    ],
    "sourceUrl": "https://labour.gov.in/sites/default/files/pmsym.pdf",
    "status": "verified",
    "steps": [
      "If you receive another government pension, ask the Common Service Centre whether this affects enrolment.",
      "Visit a Common Service Centre with the listed items.",
      "Ask the operator to check your contribution and help you enrol by self-certification."
    ],
    "teluguReviewRequired": false,
    "version": 4
  },
  {
    "documents": [
      {
        "id": "lifeForm",
        "label": "PMJJBY enrolment and consent form"
      }
    ],
    "exclusions": [
      {
        "field": "hasPmjjby",
        "reason": "Only one PMJJBY enrolment per person is allowed."
      }
    ],
    "id": "pmjjby",
    "lastChecked": "2026-12-28",
    "level": "central",
    "names": {
      "en": "Pradhan Mantri Jeevan Jyoti Bima Yojana",
      "te": "ప్రధాన మంత్రి జీవన్ జ్యోతి బీమా యోజన"
    },
    "office": "bank-or-post-office",
    "rules": [
      {
        "confirmAtMax": "At age 50, ask the bank or post office to check the entry age using the nearer birthday.",
        "field": "age",
        "max": 50,
        "min": 18,
        "reason": "New applicants must be aged 18–50."
      },
      {
        "field": "participatingAccount",
        "reason": "An individual account at a participating bank or post office is required."
      },
      {
        "field": "autoDebit",
        "reason": "Enrolment requires consent to automatic premium deductions."
      }
    ],
    "sourceUrl": "https://jansuraksha.gov.in/Files/PMJJBY/English/Rules.pdf#page=2",
    "status": "verified",
    "steps": [
      "Ask your participating bank or post office for the enrolment form.",
      "Check the premium and cover dates before signing the debit authorisation."
    ],
    "teluguReviewRequired": false,
    "version": 4
  },
  {
    "documents": [
      {
        "id": "accidentForm",
        "label": "PMSBY enrolment and consent form"
      }
    ],
    "exclusions": [
      {
        "field": "hasPmsby",
        "reason": "Only one PMSBY enrolment per person is allowed."
      }
    ],
    "id": "pmsby",
    "lastChecked": "2026-12-28",
    "level": "central",
    "names": {
      "en": "Pradhan Mantri Suraksha Bima Yojana",
      "te": "ప్రధాన మంత్రి సురక్ష బీమా యోజన"
    },
    "office": "bank-or-post-office",
    "rules": [
      {
        "confirmAtMax": "At 69 or 70, ask the bank or post office when cover ends. The scheme uses the nearer birthday.",
        "confirmYearBeforeMax": true,
        "field": "age",
        "max": 70,
        "min": 18,
        "reason": "New applicants must be aged 18–70."
      },
      {
        "field": "participatingAccount",
        "reason": "An individual account at a participating bank or post office is required."
      },
      {
        "field": "autoDebit",
        "reason": "Enrolment requires consent to automatic premium deductions."
      }
    ],
    "sourceUrl": "https://jansuraksha.gov.in/Files/PMSBY/ENGLISH/FAQ.pdf#page=2",
    "status": "verified",
    "steps": [
      "Ask your participating bank or post office for the enrolment form.",
      "Check the premium and cover dates before signing the debit authorisation."
    ],
    "teluguReviewRequired": false,
    "version": 4
  },
  {
    "documents": [
      {
        "id": "travelId",
        "label": "Valid ID proof for travel"
      }
    ],
    "exclusions": [],
    "id": "stree-shakti",
    "lastChecked": "2026-12-26",
    "level": "andhra-pradesh",
    "names": {
      "en": "Stree Shakti · APSRTC free travel",
      "te": "స్త్రీ శక్తి · ఏపీఎస్‌ఆర్టీసీ ఉచిత ప్రయాణం"
    },
    "office": {
      "en": "APSRTC bus service",
      "te": "ఏపీఎస్‌ఆర్టీసీ బస్సు సేవ"
    },
    "rules": [
      {
        "field": "apDomicile",
        "reason": "Andhra Pradesh domicile is required."
      },
      {
        "field": "streePassenger",
        "reason": "APSRTC covers girls, women and transgender citizens on eligible services."
      }
    ],
    "sourceUrl": "https://apsrtc.ap.gov.in/coverage.php",
    "status": "verified",
    "steps": [
      "Carry valid ID. Check for Pallevelugu, Ultra Pallevelugu, City Ordinary, Metro Express or Express service.",
      "Non-stop, interstate, contract carriage, chartered services and package tours are excluded. Enclave routes are allowed."
    ],
    "teluguReviewRequired": false,
    "version": 2
  },
  {
    "additionalSources": [
      "https://www.labour.gov.in/static/uploads/2026/06/4b7ec0e8206aa4860576d6f75b432e97.pdf#page=156"
    ],
    "documents": [
      {
        "id": "identity",
        "label": "Aadhaar card for the enrolment centre"
      },
      {
        "id": "passbook",
        "label": "Savings or Jan Dhan account passbook"
      },
      {
        "aboveTurnover": 4000000,
        "id": "gst",
        "label": "GSTIN for enrolment"
      }
    ],
    "exclusions": [
      {
        "field": "socialInsurance",
        "reason": "EPFO, ESIC or NPS membership excludes new applicants."
      },
      {
        "field": "taxpayer",
        "reason": "Current income-tax payers cannot enrol."
      },
      {
        "field": "hasPmSym",
        "reason": "PM-SYM members cannot join this scheme."
      }
    ],
    "id": "traders-pension",
    "lastChecked": "2026-12-26",
    "level": "central",
    "names": {
      "en": "National Pension Scheme for Traders and Self Employed Persons",
      "te": "వ్యాపారులు మరియు స్వయం ఉపాధి పొందేవారి జాతీయ పెన్షన్ పథకం"
    },
    "office": "common-service-centre",
    "rules": [
      {
        "field": "age",
        "max": 40,
        "min": 18,
        "reason": "New applicants must be aged 18–40."
      },
      {
        "field": "trader",
        "reason": "The applicant must be a shopkeeper, retail trader or self-employed person."
      },
      {
        "field": "annualTurnover",
        "max": 15000000,
        "reason": "Annual turnover must not exceed ₹1.5 crore."
      }
    ],
    "sourceUrl": "https://www.pib.gov.in/PressReleaseIframePage.aspx?PRID=1584837&lang=2&reg=48",
    "status": "verified",
    "steps": [
      "Visit a Common Service Centre with the listed items.",
      "Ask the operator to check your contribution and help you enrol by self-certification."
    ],
    "teluguReviewRequired": false,
    "version": 3
  }
]
$catalog$::jsonb);
