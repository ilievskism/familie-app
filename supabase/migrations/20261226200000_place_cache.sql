-- C4: ekte steder fra OpenStreetMap, cachet per familie i ei uke.
-- Overpass er ofte overbelastet, så iPaden skal ikke spørre på nytt hver gang.

create table if not exists public.place_cache (
  id         uuid primary key default gen_random_uuid(),
  family_id  uuid not null references public.families(id) on delete cascade,
  cache_key  text not null check (char_length(cache_key) between 3 and 80),
  lat        double precision not null,
  lon        double precision not null,
  places     jsonb not null default '[]'::jsonb,
  updated_at timestamptz not null default now(),
  unique (family_id, cache_key)
);
create index if not exists place_cache_family_idx on public.place_cache(family_id, updated_at desc);

alter table public.place_cache enable row level security;

create policy place_cache_all on public.place_cache for all
  using (family_id in (select public.my_family_ids()))
  with check (family_id in (select public.my_family_ids()));

grant select, insert, update, delete on public.place_cache to authenticated;
