-- Dagens utfordring: alle får samme lille oppdrag om morgenen, sender ett bilde i løpet av dagen,
-- og om kvelden avsløres alle bildene samtidig som kveldens familiekollasj.
-- «challenges» = hvilket oppdrag familien har i dag (eller sitt eget).
-- «challenge_shots» = ett bilde per person per dag (nytt bilde erstatter det gamle).

create table if not exists public.challenges (
  family_id  uuid not null references public.families(id) on delete cascade,
  day        date not null default current_date,
  idx        integer not null default 0,
  text       text check (text is null or char_length(text) between 1 and 120),
  created_by uuid references public.members(id) on delete set null,
  created_at timestamptz not null default now(),
  primary key (family_id, day)
);

create table if not exists public.challenge_shots (
  id         uuid primary key default gen_random_uuid(),
  family_id  uuid not null references public.families(id) on delete cascade,
  day        date not null default current_date,
  member_id  uuid not null references public.members(id) on delete cascade,
  image_path text not null check (char_length(image_path) <= 300),
  caption    text check (caption is null or char_length(caption) <= 200),
  created_at timestamptz not null default now(),
  unique (family_id, day, member_id)
);
create index if not exists challenge_shots_day_idx on public.challenge_shots(family_id, day);

alter table public.challenges enable row level security;
alter table public.challenge_shots enable row level security;

-- Hele familien kan se og endre dagens oppdrag og sine egne bilder.
-- Hjemme-iPaden leverer på vegne av barna, derfor ingen sjekk på hvem member_id er.
create policy challenges_all on public.challenges for all
  using (family_id in (select public.my_family_ids()))
  with check (family_id in (select public.my_family_ids()));

create policy challenge_shots_all on public.challenge_shots for all
  using (family_id in (select public.my_family_ids()))
  with check (
    family_id in (select public.my_family_ids())
    and exists (select 1 from public.members m where m.id = member_id and m.family_id = challenge_shots.family_id));

grant select, insert, update, delete on public.challenges, public.challenge_shots to authenticated;
