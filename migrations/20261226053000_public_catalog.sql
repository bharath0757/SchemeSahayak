-- Publish only after owner review. No applicant or checklist data belongs here.
create table public.scheme_catalog (
  revision integer primary key check (revision > 0),
  published boolean not null default false,
  schemes jsonb not null check (jsonb_typeof(schemes) = 'array')
);
create unique index one_live_catalog on public.scheme_catalog (published) where published;
alter table public.scheme_catalog enable row level security;
grant select on public.scheme_catalog to anon, authenticated;
create policy read_published_catalog on public.scheme_catalog
  for select to anon, authenticated using (published);
