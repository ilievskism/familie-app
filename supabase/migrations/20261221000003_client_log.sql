-- Feilsøkingslogg fra kamera/seer (hjelper å finne ut hvorfor video ikke kobler til). Kan bare skrives av familien,
-- og leses bare av eier via databasen (ingen lesetilgang fra appen). Rader eldre enn 7 dager slettes av seg selv.
create table if not exists public.client_log (
  id bigint generated always as identity primary key,
  family_id uuid not null references public.families(id) on delete cascade,
  member_id uuid references public.members(id) on delete set null,
  src text, msg text, at timestamptz not null default now()
);
alter table public.client_log enable row level security;
create policy client_log_insert on public.client_log for insert to authenticated
  with check (family_id in (select public.my_family_ids()));
grant insert on public.client_log to authenticated;
