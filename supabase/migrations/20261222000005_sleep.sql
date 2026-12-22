-- Søvnmonitor: nattkurve (lydnivå minutt for minutt) og søvnsnakk-klipp (korte lydopptak).
-- Klippene ligger i det private «chat»-lageret under <familie-id>/sleep/, som bare familien når.

create table if not exists public.sleep_log (
  id         bigserial primary key,
  family_id  uuid not null references public.families(id) on delete cascade,
  station_id uuid references public.members(id) on delete set null,
  label      text check (label is null or char_length(label) <= 40),
  at         timestamptz not null default now(),
  lvl        smallint not null check (lvl between 0 and 100),
  peak       smallint not null check (peak between 0 and 100)
);
create index if not exists sleep_log_idx on public.sleep_log(family_id, at desc);

create table if not exists public.sleep_clips (
  id         uuid primary key default gen_random_uuid(),
  family_id  uuid not null references public.families(id) on delete cascade,
  station_id uuid references public.members(id) on delete set null,
  label      text check (label is null or char_length(label) <= 40),
  at         timestamptz not null default now(),
  secs       smallint not null default 0,
  peak       smallint not null default 0,
  path       text not null check (char_length(path) <= 300),
  heard      boolean not null default false
);
create index if not exists sleep_clips_idx on public.sleep_clips(family_id, at desc);

alter table public.sleep_log enable row level security;
alter table public.sleep_clips enable row level security;

create policy sleep_log_all on public.sleep_log for all
  using (family_id in (select public.my_family_ids()))
  with check (family_id in (select public.my_family_ids()));
create policy sleep_clips_all on public.sleep_clips for all
  using (family_id in (select public.my_family_ids()))
  with check (family_id in (select public.my_family_ids()));

grant select, insert, update, delete on public.sleep_log, public.sleep_clips to authenticated;
grant usage, select on sequence public.sleep_log_id_seq to authenticated;
