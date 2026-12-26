-- Stjernejakten: himmelen i kveld husker hva familien har sett.
-- Hvert objekt de huker av med «Vi så den!» blir et kort i en samling på 16.
-- Idé fra IDEER.md 25.12.2026. Bygget 26.12.2026.
--
-- Én rad per familie per objekt – det første funnet teller, og navnet lagres slik
-- det sto da de fant det, så kortet står seg om katalogen i web/app.js endres senere.
-- sky_key er samme nøkkel som album_photos.sky_object ('jupiter', 'rd1068_4126' …),
-- så familiens eget bilde av objektet kan vises på kortet.

create table if not exists public.sky_finds (
  id         uuid primary key default gen_random_uuid(),
  family_id  uuid not null references public.families(id) on delete cascade,
  sky_key    text not null check (char_length(sky_key) between 1 and 40),
  sky_name   text not null check (char_length(sky_name) between 1 and 80),
  emoji      text not null default '⭐' check (char_length(emoji) <= 8),
  found_by   uuid references public.members(id) on delete set null,
  found_on   date not null default current_date,
  created_at timestamptz not null default now(),
  unique (family_id, sky_key)
);
create index if not exists sky_finds_family_idx on public.sky_finds(family_id, found_on desc);

alter table public.sky_finds enable row level security;

-- Hele familien kan se og legge til sine egne funn. En familie ser aldri en annens.
create policy sky_finds_all on public.sky_finds for all
  using (family_id in (select public.my_family_ids()))
  with check (family_id in (select public.my_family_ids()));

grant select, insert, update, delete on public.sky_finds to authenticated;

-- Så et nytt kort dukker opp hos de andre uten at man må laste siden på nytt
alter publication supabase_realtime add table public.sky_finds;
