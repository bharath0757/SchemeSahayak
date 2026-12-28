-- Only in the empty CI database. All synthetic rows roll back with this test.
begin;
create role anon;
create role authenticated;
\i /tmp/baseline.sql
insert into public.scheme_catalog (revision, published, schemes) values (1, true, '[]');
\i /tmp/publication.sql

do $$
begin
  if to_regclass('public.access_probe') is not null then raise exception 'Probe remains'; end if;
  if not exists (select from public.scheme_catalog where revision = 1 and not published)
      or not exists (select from public.scheme_catalog where revision = 4 and not published and reviewed)
      or not exists (select from public.scheme_catalog where revision = 6 and not published and reviewed)
      or (select count(*) from public.scheme_catalog where published) <> 1 then
    raise exception 'Old publication not safely retired';
  end if;
  begin
    insert into public.scheme_catalog (revision,published,reviewed,schemes)
      values (2147483647,true,true,'[]');
    raise exception 'Multiple publications accepted';
  exception when unique_violation then null;
  end;
end $$;

set local role anon;
do $$
begin
  if (select count(*) from public.scheme_catalog) <> 1
    or not exists (select from public.scheme_catalog
      where published and reviewed and revision = 8 and jsonb_array_length(schemes) = 8
        and not exists (select from jsonb_array_elements(schemes) as item
          where item->'teluguReviewRequired' is distinct from 'false'::jsonb))
    or has_table_privilege(current_user,'public.scheme_catalog','INSERT,UPDATE,DELETE') then
    raise exception 'Anonymous access failed';
  end if;
end $$;
reset role;

set local role authenticated;
do $$
begin
  if (select count(*) from public.scheme_catalog) <> 1
     or has_table_privilege(current_user,'public.scheme_catalog','INSERT,UPDATE,DELETE') then
    raise exception 'Volunteer access failed';
  end if;
end $$;
reset role;

-- Exercise the policy used by old clients which do not select reviewed.
update public.scheme_catalog set reviewed = false where published;
set local role anon;
do $$
begin
  if exists (select revision,schemes from public.scheme_catalog) then
    raise exception 'Unreviewed data visible to an older reader';
  end if;
end $$;
reset role;
rollback;
