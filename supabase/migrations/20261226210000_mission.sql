-- Mission Control: familierekorder og et rikere lydarkiv.
-- Bare tillegg. Ingen eksisterende rader slettes eller skrives om.

create table if not exists public.game_scores (
  id         uuid primary key default gen_random_uuid(),
  family_id  uuid not null references public.families(id) on delete cascade,
  member_id  uuid references public.members(id) on delete set null,
  game       text not null check (game in ('snake', 'pong')),
  score      int not null check (score >= 0 and score <= 1000000),
  created_at timestamptz not null default now()
);
create index if not exists game_scores_fam_game_idx on public.game_scores(family_id, game, score desc);

alter table public.game_scores enable row level security;
drop policy if exists game_scores_all on public.game_scores;
create policy game_scores_all on public.game_scores for all
  using (family_id in (select public.my_family_ids()))
  with check (family_id in (select public.my_family_ids()));
grant select, insert, update, delete on public.game_scores to authenticated;

do $$ begin
  alter publication supabase_realtime add table public.game_scores;
exception when others then null; end $$;

-- Lydarkiv 2.0: favoritt, tagg og notat. ADD COLUMN IF NOT EXISTS rører ikke gamle klipp.
alter table public.sleep_clips add column if not exists favorite boolean not null default false;
alter table public.sleep_clips add column if not exists tag text;
alter table public.sleep_clips add column if not exists note text;

do $$ begin
  alter table public.sleep_clips drop constraint if exists sleep_clips_tag_chk;
  alter table public.sleep_clips add constraint sleep_clips_tag_chk
    check (tag is null or tag in ('gullkorn', 'sovnsnakk', 'hoste'));
exception when others then null; end $$;

do $$ begin
  alter table public.sleep_clips drop constraint if exists sleep_clips_note_chk;
  alter table public.sleep_clips add constraint sleep_clips_note_chk
    check (note is null or char_length(note) <= 120);
exception when others then null; end $$;

-- Privat sanntidskanal for familiesamtaler: call:<familie-id>
do $$ begin
  create policy call_rt_read on realtime.messages for select to authenticated
    using (realtime.messages.extension in ('broadcast', 'presence')
      and realtime.topic() in (select 'call:' || f::text from public.my_family_ids() f));
exception when duplicate_object then null; end $$;
do $$ begin
  create policy call_rt_write on realtime.messages for insert to authenticated
    with check (realtime.messages.extension in ('broadcast', 'presence')
      and realtime.topic() in (select 'call:' || f::text from public.my_family_ids() f));
exception when duplicate_object then null; end $$;
