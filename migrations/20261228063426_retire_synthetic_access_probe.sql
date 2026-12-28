-- Only retire the two Phase 1 fixtures. Stop if the table has been repurposed.
lock table public.access_probe in access exclusive mode;
do $guard$
begin
  if (select count(*) from public.access_probe) <> 2
     or not exists (select 1 from public.access_probe where id = 'public-check' and published)
     or not exists (select 1 from public.access_probe where id = 'draft-check' and not published)
     or (select count(*) from information_schema.columns
         where table_schema = 'public' and table_name = 'access_probe') <> 2 then
    raise exception 'Unexpected access_probe contents. Review before retiring.';
  end if;
end;
$guard$;

drop table public.access_probe restrict;
