-- A2/A7: ett varsel per familie per slag per dag, så morgenvarselet ikke kommer tre ganger.

create table if not exists public.notify_log (
  id         uuid primary key default gen_random_uuid(),
  family_id  uuid not null references public.families(id) on delete cascade,
  kind       text not null check (kind in ('sleep_am', 'challenge_am', 'challenge_pm')),
  day        date not null,
  created_at timestamptz not null default now(),
  unique (family_id, kind, day)
);
create index if not exists notify_log_family_idx on public.notify_log(family_id, day desc);

alter table public.notify_log enable row level security;

create policy notify_log_all on public.notify_log for all
  using (family_id in (select public.my_family_ids()))
  with check (family_id in (select public.my_family_ids()));

grant select, insert, update, delete on public.notify_log to authenticated;
