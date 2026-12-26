-- Keep existing reports, ownership policies and grants intact.
alter table public.rule_reports
  drop constraint known_rule,
  add constraint known_rule check (
    (scheme_id = 'ayushman-70' and rule_key in ('age', 'indianCitizen')) or
    (scheme_id = 'pm-poshan' and rule_key in ('mealStage', 'mealSchool', 'attendsSchool')) or
    (scheme_id = 'stree-shakti' and rule_key in ('apDomicile', 'streePassenger')) or
    (scheme_id = 'apy' and rule_key in ('age', 'indianCitizen', 'savingsAccount', 'everTaxpayer', 'hasApy')) or
    (scheme_id = 'pm-sym' and rule_key in ('age', 'unorganisedWorker', 'monthlyIncome', 'socialInsurance', 'taxpayer')) or
    (scheme_id = 'pmjjby' and rule_key in ('age', 'participatingAccount', 'autoDebit', 'hasPmjjby')) or
    (scheme_id = 'pmsby' and rule_key in ('age', 'participatingAccount', 'autoDebit', 'hasPmsby')) or
    (scheme_id = 'traders-pension' and rule_key in ('age', 'trader', 'annualTurnover', 'socialInsurance', 'taxpayer', 'hasPmSym'))
  );
