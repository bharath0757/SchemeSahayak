create table public.access_probe (
  id text primary key,
  published boolean not null default false
);

alter table public.access_probe enable row level security;
grant select on public.access_probe to anon, authenticated;
create policy published_only on public.access_probe
  for select to anon, authenticated using (published);

-- Both rows are synthetic. An unfiltered read must return exactly one.
insert into public.access_probe (id, published)
values ('public-check', true), ('draft-check', false);
