-- Sekkesjekken: hva skal *i* sekken til i morgen, ikke bare at den skal pakkes.
-- Gymtøy på tirsdager, svømming på torsdager, regnbukse når meldinga sier regn,
-- og det som står i kalenderen. Kveldsruta visste fra før bare at sekken skulle pakkes.
-- Idé fra IDEER.md 1.1.2027 («Sekkesjekken»). Bygget 2.1.2027 (C17).
--
-- Reglene står i `bag_rules` – én rad per ting som skal med, med inntil tre vilkår
-- som alle må stemme: ukedag, vær og et ord i kalenderen. Står alle tre tomme,
-- skal tingen med hver dag. `bag_packed` er bare avkryssinga for én dag om gangen.

create table if not exists public.bag_rules (
  id         uuid primary key default gen_random_uuid(),
  family_id  uuid not null references public.families(id) on delete cascade,
  text       text not null check (char_length(text) between 1 and 40),
  emoji      text not null default '🎒' check (char_length(emoji) <= 8),
  -- null = gjelder alle barna. Ellers bare denne personens sekk.
  member_id  uuid references public.members(id) on delete cascade,
  -- 0 = søndag, 1 = mandag … 6 = lørdag. null = hver ukedag.
  weekday    smallint check (weekday between 0 and 6),
  -- 'rain', 'cold' eller 'snow'. null = uansett vær.
  weather    text check (weather in ('rain', 'cold', 'snow')),
  -- Ord som må stå i en kalenderhendelse i morgen, f.eks. 'svømming'. null = uansett.
  on_word    text check (on_word is null or char_length(on_word) between 2 and 30),
  sort       integer not null default 0,
  created_at timestamptz not null default now(),
  by_id      uuid references public.members(id) on delete set null
);
create index if not exists bag_rules_family_idx on public.bag_rules(family_id, sort, created_at);

alter table public.bag_rules enable row level security;

-- Hele familien ser og endrer sin egen ukeplan. En familie ser aldri en annens.
create policy bag_rules_all on public.bag_rules for all
  using (family_id in (select public.my_family_ids()))
  with check (family_id in (select public.my_family_ids()));

grant select, insert, update, delete on public.bag_rules to authenticated;

-- Hva som faktisk er huket av. `day` er dagen sekken pakkes FOR (altså i morgen),
-- så to enheter som huker av samtidig gir én rad, ikke en 409-feil.
create table if not exists public.bag_packed (
  id         uuid primary key default gen_random_uuid(),
  family_id  uuid not null references public.families(id) on delete cascade,
  day        date not null default current_date,
  member_id  uuid not null references public.members(id) on delete cascade,
  rule_id    uuid not null references public.bag_rules(id) on delete cascade,
  created_at timestamptz not null default now(),
  unique (family_id, day, member_id, rule_id)
);
create index if not exists bag_packed_family_idx on public.bag_packed(family_id, day desc);

alter table public.bag_packed enable row level security;

create policy bag_packed_all on public.bag_packed for all
  using (family_id in (select public.my_family_ids()))
  with check (family_id in (select public.my_family_ids()));

grant select, insert, update, delete on public.bag_packed to authenticated;

-- Så sekken fylles opp på de andre skjermene uten at noen må laste siden på nytt
alter publication supabase_realtime add table public.bag_rules;
alter publication supabase_realtime add table public.bag_packed;
