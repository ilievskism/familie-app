-- Middagshjulet: familien legger inn middagene de liker, hjulet bestemmer kveldens middag,
-- og ingrediensene kan legges rett i handlelista (items).
-- Én snurr per familie per dag; snurrer man igjen, overskrives dagens resultat.

create table if not exists public.dinners (
  id          uuid primary key default gen_random_uuid(),
  family_id   uuid not null references public.families(id) on delete cascade,
  name        text not null check (char_length(name) between 1 and 60),
  emoji       text not null default '🍽️' check (char_length(emoji) <= 8),
  ingredients text check (ingredients is null or char_length(ingredients) <= 500),
  created_by  uuid references public.members(id) on delete set null,
  created_at  timestamptz not null default now()
);
create index if not exists dinners_family_idx on public.dinners(family_id, created_at);

create table if not exists public.dinner_spins (
  family_id  uuid not null references public.families(id) on delete cascade,
  day        date not null default current_date,
  dinner_id  uuid not null references public.dinners(id) on delete cascade,
  spun_by    uuid references public.members(id) on delete set null,
  spun_at    timestamptz not null default now(),
  primary key (family_id, day)
);

alter table public.dinners enable row level security;
alter table public.dinner_spins enable row level security;

-- Hele familien kan legge inn middager og snurre (også hjemme-iPaden på vegne av barna)
create policy dinners_all on public.dinners for all
  using (family_id in (select public.my_family_ids()))
  with check (family_id in (select public.my_family_ids()));

create policy dinner_spins_all on public.dinner_spins for all
  using (family_id in (select public.my_family_ids()))
  with check (
    family_id in (select public.my_family_ids())
    and exists (select 1 from public.dinners d where d.id = dinner_id and d.family_id = dinner_spins.family_id));

grant select, insert, update, delete on public.dinners, public.dinner_spins to authenticated;
