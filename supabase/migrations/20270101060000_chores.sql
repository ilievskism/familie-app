-- Turtavla: «Hvem sin tur er det?» – husarbeidet som husker seg selv.
-- Oppvaskmaskinen, hundeturen, søppelet. Appen vet hvem som gjorde det sist,
-- og viser bare én ting: hvem som står for tur nå. Ett trykk på «Gjort»,
-- og turen går videre til neste person av seg selv.
-- Idé fra IDEER.md 31.12.2026 («Hvem sin tur er det?»). Bygget 1.1.2027 (C15).
--
-- Rekkefølgen ligger som en liste av member-id-er i `turn_ids`, og `turn_idx`
-- peker på hvem som står for tur. Da trenger vi ingen egen tabell for deltakerne,
-- og en person som slettes hoppes bare over i nettversjonen.

create table if not exists public.chores (
  id         uuid primary key default gen_random_uuid(),
  family_id  uuid not null references public.families(id) on delete cascade,
  title      text not null check (char_length(title) between 1 and 40),
  emoji      text not null default '🔁' check (char_length(emoji) <= 8),
  turn_ids   uuid[] not null default '{}',
  turn_idx   integer not null default 0 check (turn_idx >= 0),
  every_days integer not null default 1 check (every_days between 1 and 30),
  last_day   date,
  last_by    uuid references public.members(id) on delete set null,
  sort       integer not null default 0,
  created_at timestamptz not null default now(),
  by_id      uuid references public.members(id) on delete set null
);
create index if not exists chores_family_idx on public.chores(family_id, sort, created_at);

alter table public.chores enable row level security;

-- Hele familien ser og endrer sine egne turer. En familie ser aldri en annens.
create policy chores_all on public.chores for all
  using (family_id in (select public.my_family_ids()))
  with check (family_id in (select public.my_family_ids()));

grant select, insert, update, delete on public.chores to authenticated;

-- Hvem som faktisk gjorde hva, og når. Brukes til «gjorde det sist»
-- og gir oss historikken hvis vi senere vil vise hvem som har tatt flest turer.
create table if not exists public.chore_log (
  id         uuid primary key default gen_random_uuid(),
  family_id  uuid not null references public.families(id) on delete cascade,
  chore_id   uuid not null references public.chores(id) on delete cascade,
  member_id  uuid references public.members(id) on delete set null,
  day        date not null default current_date,
  created_at timestamptz not null default now()
);
create index if not exists chore_log_family_idx on public.chore_log(family_id, created_at desc);
create index if not exists chore_log_chore_idx on public.chore_log(chore_id, created_at desc);

alter table public.chore_log enable row level security;

create policy chore_log_all on public.chore_log for all
  using (family_id in (select public.my_family_ids()))
  with check (family_id in (select public.my_family_ids()));

grant select, insert, update, delete on public.chore_log to authenticated;

-- Så turen flytter seg på de andre skjermene uten at noen må laste siden på nytt
alter publication supabase_realtime add table public.chores;
alter publication supabase_realtime add table public.chore_log;
