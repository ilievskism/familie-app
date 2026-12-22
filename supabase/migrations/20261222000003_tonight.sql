-- «Hva ser vi i kveld?»: alle foreslår én film eller serie, familien stemmer, vinneren vises stort.
-- Én kveld = én dato. Hver person har én stemme per kveld (kan flyttes til et annet forslag).

create table if not exists public.tv_picks (
  id         uuid primary key default gen_random_uuid(),
  family_id  uuid not null references public.families(id) on delete cascade,
  day        date not null default current_date,
  title      text not null check (char_length(title) between 1 and 100),
  where_at   text check (where_at is null or char_length(where_at) <= 40),
  created_by uuid references public.members(id) on delete set null,
  created_at timestamptz not null default now()
);
create index if not exists tv_picks_day_idx on public.tv_picks(family_id, day, created_at);

create table if not exists public.tv_votes (
  family_id  uuid not null references public.families(id) on delete cascade,
  member_id  uuid not null references public.members(id) on delete cascade,
  day        date not null,
  pick_id    uuid not null references public.tv_picks(id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (family_id, member_id, day)
);
create index if not exists tv_votes_pick_idx on public.tv_votes(pick_id);

alter table public.tv_picks enable row level security;
alter table public.tv_votes enable row level security;

-- Hele familien kan foreslå og stemme (også hjemme-iPaden på vegne av barna)
create policy tv_picks_all on public.tv_picks for all
  using (family_id in (select public.my_family_ids()))
  with check (family_id in (select public.my_family_ids()));

create policy tv_votes_all on public.tv_votes for all
  using (family_id in (select public.my_family_ids()))
  with check (
    family_id in (select public.my_family_ids())
    and exists (select 1 from public.tv_picks p where p.id = pick_id and p.family_id = tv_votes.family_id and p.day = tv_votes.day)
    and exists (select 1 from public.members m where m.id = member_id and m.family_id = tv_votes.family_id));

grant select, insert, update, delete on public.tv_picks, public.tv_votes to authenticated;
