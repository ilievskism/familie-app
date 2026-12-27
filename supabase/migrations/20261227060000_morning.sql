-- Morgenruta: hjemme-iPaden viser en rolig rute for morgenen.
-- Hvem skal hvor i dag, været, avkryssing av tannpuss/klær/frokost/sekk/sko,
-- og en nedtelling til «ut døra» som skifter farge grønn → gul → rød.
-- Idé fra IDEER.md 26.12.2026 («Morgenruta»). Bygget 27.12.2026 (C9).

-- Når familien skal ut om morgenen. Én rad per familie.
create table if not exists public.routine_plan (
  family_id  uuid primary key references public.families(id) on delete cascade,
  leave_at   time not null default '08:00',
  updated_at timestamptz not null default now(),
  by_id      uuid references public.members(id) on delete set null
);

alter table public.routine_plan enable row level security;

create policy routine_plan_all on public.routine_plan for all
  using (family_id in (select public.my_family_ids()))
  with check (family_id in (select public.my_family_ids()));

grant select, insert, update, delete on public.routine_plan to authenticated;

-- Hva hver person har krysset av i dag. Én rad per familie/dag/person/steg –
-- unik nøkkel, så to enheter som trykker samtidig gir én rad, ikke 409.
create table if not exists public.routine_ticks (
  id         uuid primary key default gen_random_uuid(),
  family_id  uuid not null references public.families(id) on delete cascade,
  day        date not null default current_date,
  member_id  uuid not null references public.members(id) on delete cascade,
  step       text not null check (char_length(step) between 1 and 24),
  created_at timestamptz not null default now(),
  unique (family_id, day, member_id, step)
);
create index if not exists routine_ticks_family_idx on public.routine_ticks(family_id, day desc);

alter table public.routine_ticks enable row level security;

create policy routine_ticks_all on public.routine_ticks for all
  using (family_id in (select public.my_family_ids()))
  with check (family_id in (select public.my_family_ids()));

grant select, insert, update, delete on public.routine_ticks to authenticated;

-- Så avkryssingen dukker opp på de andre skjermene uten at man må laste siden på nytt
alter publication supabase_realtime add table public.routine_ticks;
alter publication supabase_realtime add table public.routine_plan;
