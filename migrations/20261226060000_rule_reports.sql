-- No user-written text, household identifier, answer or contact field.
create table public.rule_reports (
  id uuid primary key default gen_random_uuid(),
  owner_id text not null default auth.uid(),
  created_at timestamptz not null default now(),
  scheme_id text not null,
  rule_key text not null,
  issue text not null check (issue in ('outdated', 'source_mismatch', 'unclear')),
  constraint known_rule check (
    (scheme_id = 'apy' and rule_key in ('age', 'indianCitizen', 'savingsAccount', 'everTaxpayer', 'hasApy')) or
    (scheme_id = 'pm-sym' and rule_key in ('age', 'unorganisedWorker', 'monthlyIncome', 'socialInsurance', 'taxpayer')) or
    (scheme_id = 'pmjjby' and rule_key in ('age', 'participatingAccount', 'autoDebit', 'hasPmjjby')) or
    (scheme_id = 'pmsby' and rule_key in ('age', 'participatingAccount', 'autoDebit', 'hasPmsby')) or
    (scheme_id = 'traders-pension' and rule_key in ('age', 'trader', 'annualTurnover', 'socialInsurance', 'taxpayer', 'hasPmSym'))
  ),
  unique (owner_id, scheme_id, rule_key, issue)
);

-- The unique index also covers owner lookups. Clients cannot supply owner_id.
alter table public.rule_reports enable row level security;
grant select on public.rule_reports to authenticated;
grant insert (scheme_id, rule_key, issue) on public.rule_reports to authenticated;
create policy own_report_insert on public.rule_reports for insert to authenticated
  with check (owner_id = (select auth.uid()));
create policy own_report_read on public.rule_reports for select to authenticated
  using (owner_id = (select auth.uid()));
