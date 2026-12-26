-- Run only in the empty, disposable CI PostgreSQL service.
-- Use separate database roles in place of the Amplify token identity.
begin;
create role anon;
create role authenticated;
create role volunteer_one in role authenticated;
create role volunteer_two in role authenticated;
\i /tmp/test-reports.sql

set local role volunteer_one;
insert into public.rule_reports (scheme_id, rule_key, issue)
  values ('apy','age','unclear'), ('ayushman-70','age','unclear'),
    ('pm-poshan','mealSchool','source_mismatch'), ('stree-shakti','streePassenger','outdated');
do $$
begin
  if (select count(*) from public.rule_reports where owner_id = current_user) <> 4 then
    raise exception 'Owner cannot read the inserted report';
  end if;
  begin
    insert into public.rule_reports (owner_id, scheme_id, rule_key, issue)
      values ('volunteer_two','apy','age','outdated');
    raise exception 'Owner column can be set by client';
  exception when insufficient_privilege then null;
  end;
  begin
    insert into public.rule_reports (scheme_id, rule_key, issue)
      values ('apy','age','free text');
    raise exception 'Unexpected issue accepted';
  exception when check_violation then null;
  end;
  begin
    insert into public.rule_reports (scheme_id, rule_key, issue)
      values ('pm-poshan','streePassenger','unclear');
    raise exception 'Mismatched scheme and rule accepted';
  exception when check_violation then null;
  end;
  if has_table_privilege(current_user, 'public.rule_reports', 'UPDATE')
      or has_table_privilege(current_user, 'public.rule_reports', 'DELETE') then
    raise exception 'Unexpected write privileges';
  end if;
end $$;

set local role volunteer_two;
do $$
begin
  if exists (select from public.rule_reports) then
    raise exception 'Another volunteer can see the first report';
  end if;
end $$;
insert into public.rule_reports (scheme_id, rule_key, issue)
  values ('apy','age','unclear');

set local role anon;
do $$
begin
  if has_any_column_privilege(current_user, 'public.rule_reports', 'SELECT')
    or has_any_column_privilege(current_user, 'public.rule_reports', 'INSERT') then
    raise exception 'Anonymous report access';
  end if;
end $$;
reset role;
rollback;
