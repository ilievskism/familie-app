-- Fase 3: kart med posisjonsdeling (med foreldregodkjenning for barn), kamera/søvnmonitor/hundevakt-varsler,
-- og en privat sanntidskanal per familie for kamera-tilkobling.

-- ---------------------------------------------------------------- Posisjonsdeling
-- loc_allowed: lov til å dele posisjon. For barn kan bare en voksen i familien slå dette på.
-- loc_on:      personens egen bryter (alle kan slå av sin egen deling når som helst).
alter table public.members add column if not exists loc_allowed boolean not null default false;
alter table public.members add column if not exists loc_on boolean not null default false;
-- Voksne og besteforeldre har lov fra før; barn og hjemme-iPad må godkjennes / deler ikke.
update public.members set loc_allowed = true where role in ('adult', 'grand') and loc_allowed = false;

create or replace function public.members_loc_guard() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  if tg_op = 'INSERT' then
    -- Nye voksne får lov automatisk; barn må godkjennes av en voksen etterpå.
    if new.role in ('adult', 'grand') then new.loc_allowed := true;
    elsif not public.is_adult_in(new.family_id) then new.loc_allowed := false;
    end if;
    if new.role = 'home' then new.loc_allowed := false; new.loc_on := false; end if;
    return new;
  end if;
  if new.loc_allowed is distinct from old.loc_allowed and not public.is_adult_in(old.family_id) then
    raise exception 'Bare en voksen i familien kan godkjenne posisjonsdeling';
  end if;
  if new.role = 'home' then new.loc_allowed := false; new.loc_on := false; end if;
  -- Trekkes godkjenningen tilbake, slås delingen av og siste posisjon slettes.
  if not new.loc_allowed then
    new.loc_on := false;
    delete from public.locations where member_id = new.id;
  end if;
  if old.loc_on and not new.loc_on then
    delete from public.locations where member_id = new.id;
  end if;
  return new;
end $$;

create table if not exists public.locations (
  member_id  uuid primary key references public.members(id) on delete cascade,
  family_id  uuid not null references public.families(id) on delete cascade,
  lat        double precision not null check (lat between -90 and 90),
  lng        double precision not null check (lng between -180 and 180),
  acc        real,
  battery    real,
  updated_at timestamptz not null default now()
);

drop trigger if exists members_loc_guard on public.members;
create trigger members_loc_guard before insert or update on public.members
  for each row execute function public.members_loc_guard();

alter table public.locations enable row level security;
create policy loc_read on public.locations for select using (family_id in (select public.my_family_ids()));
-- Bare personen selv kan skrive sin posisjon, og bare når deling er godkjent og slått på.
create policy loc_write on public.locations for insert with check (exists (
  select 1 from public.members m where m.id = member_id and m.family_id = locations.family_id
    and m.user_id = auth.uid() and m.loc_allowed and m.loc_on));
create policy loc_update on public.locations for update using (exists (
  select 1 from public.members m where m.id = member_id and m.user_id = auth.uid() and m.loc_allowed and m.loc_on))
  with check (exists (select 1 from public.members m where m.id = member_id and m.family_id = locations.family_id
    and m.user_id = auth.uid() and m.loc_allowed and m.loc_on));
create policy loc_delete on public.locations for delete using (
  exists (select 1 from public.members m where m.id = member_id and m.user_id = auth.uid())
  or public.is_adult_in(family_id));
grant select, insert, update, delete on public.locations to authenticated;

-- ---------------------------------------------------------------- Varsler fra kamera (søvn, hund, bevegelse)
create table if not exists public.alerts (
  id         uuid primary key default gen_random_uuid(),
  family_id  uuid not null references public.families(id) on delete cascade,
  station_id uuid references public.members(id) on delete set null,
  kind       text not null check (kind in ('sound', 'cry', 'motion', 'bark')),
  label      text,
  created_at timestamptz not null default now()
);
create index if not exists alerts_fam_time on public.alerts (family_id, created_at desc);
alter table public.alerts enable row level security;
create policy alerts_all on public.alerts for all
  using (family_id in (select public.my_family_ids())) with check (family_id in (select public.my_family_ids()));
grant select, insert, delete on public.alerts to authenticated;

do $$ begin
  alter publication supabase_realtime add table public.locations;
exception when others then null; end $$;
do $$ begin
  alter publication supabase_realtime add table public.alerts;
exception when others then null; end $$;

-- ---------------------------------------------------------------- Privat sanntidskanal for kamera: cam:<familie-id>
-- Bare medlemmer av familien kan lytte og sende på kanalen (brukes til å koble opp video mellom enhetene).
do $$ begin
  create policy cam_rt_read on realtime.messages for select to authenticated
    using (realtime.messages.extension in ('broadcast', 'presence')
      and realtime.topic() in (select 'cam:' || f::text from public.my_family_ids() f));
exception when duplicate_object then null; end $$;
do $$ begin
  create policy cam_rt_write on realtime.messages for insert to authenticated
    with check (realtime.messages.extension in ('broadcast', 'presence')
      and realtime.topic() in (select 'cam:' || f::text from public.my_family_ids() f));
exception when duplicate_object then null; end $$;
