-- Bildestrøm: profilbilder og hjerter/reaksjoner på meldinger og bilder.
alter table public.members add column if not exists photo text check (photo is null or char_length(photo) <= 300);

create table if not exists public.reactions (
  message_id uuid not null references public.messages(id) on delete cascade,
  member_id  uuid not null references public.members(id) on delete cascade,
  family_id  uuid not null references public.families(id) on delete cascade,
  emoji      text not null default '❤️' check (char_length(emoji) <= 16),
  created_at timestamptz not null default now(),
  primary key (message_id, member_id)
);
create index if not exists reactions_family_idx on public.reactions(family_id, created_at desc);
alter table public.reactions enable row level security;
create policy react_read on public.reactions for select using (family_id in (select public.my_family_ids()));
-- Meldingen og personen må høre til samme familie som deg (hjemme-iPaden kan gi hjerte på vegne av barna)
create policy react_add on public.reactions for insert with check (
  family_id in (select public.my_family_ids())
  and exists (select 1 from public.messages x where x.id = message_id and x.family_id = reactions.family_id)
  and exists (select 1 from public.members y where y.id = member_id and y.family_id = reactions.family_id));
create policy react_del on public.reactions for delete using (family_id in (select public.my_family_ids()));
grant select, insert, delete on public.reactions to authenticated;
