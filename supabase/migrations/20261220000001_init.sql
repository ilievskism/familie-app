-- Familie – databaseoppsett (Supabase / Postgres)
-- Alle tabeller er låst med Row Level Security: du ser og endrer bare data i familier du er med i.

create extension if not exists pgcrypto;

-- ---------------------------------------------------------------- Tabeller
create table public.families (
  id          uuid primary key default gen_random_uuid(),
  name        text not null check (char_length(name) between 1 and 60),
  invite_code text not null unique,
  created_at  timestamptz not null default now()
);

create table public.members (
  id          uuid primary key default gen_random_uuid(),
  family_id   uuid not null references public.families(id) on delete cascade,
  user_id     uuid references auth.users(id) on delete set null,   -- null = barn/person uten egen enhet
  name        text not null check (char_length(name) between 1 and 40),
  role        text not null check (role in ('adult', 'kid', 'grand', 'home')),
  avatar      text not null default '🙂',
  color       text not null default '#ffd9c9',
  lang        text not null default 'no' check (lang in ('no', 'mk', 'en')),
  push_token  text,
  facetime    text,
  created_at  timestamptz not null default now()
);
create index members_family_idx on public.members(family_id);
create index members_user_idx on public.members(user_id);

create table public.messages (
  id          uuid primary key default gen_random_uuid(),
  family_id   uuid not null references public.families(id) on delete cascade,
  sender_id   uuid references public.members(id) on delete set null,
  kind        text not null default 'text' check (kind in ('text', 'sticker', 'image')),
  body        text check (char_length(body) <= 4000),
  image_path  text,
  created_at  timestamptz not null default now()
);
create index messages_family_idx on public.messages(family_id, created_at desc);

create table public.items (
  id          uuid primary key default gen_random_uuid(),
  family_id   uuid not null references public.families(id) on delete cascade,
  list        text not null check (list in ('shop', 'todo')),
  text        text not null check (char_length(text) between 1 and 200),
  done        boolean not null default false,
  kid_id      uuid references public.members(id) on delete set null,
  stars       int not null default 0 check (stars between 0 and 20),
  created_by  uuid references public.members(id) on delete set null,
  done_by     uuid references public.members(id) on delete set null,
  created_at  timestamptz not null default now()
);
create index items_family_idx on public.items(family_id);

create table public.events (
  id          uuid primary key default gen_random_uuid(),
  family_id   uuid not null references public.families(id) on delete cascade,
  title       text not null check (char_length(title) between 1 and 120),
  day         date not null,
  at_time     time,
  who_id      uuid references public.members(id) on delete set null,
  created_by  uuid references public.members(id) on delete set null,
  created_at  timestamptz not null default now()
);
create index events_family_idx on public.events(family_id, day);

create table public.star_goals (
  kid_id      uuid primary key references public.members(id) on delete cascade,
  family_id   uuid not null references public.families(id) on delete cascade,
  goal        int not null default 20 check (goal between 1 and 1000),
  prize       text not null default '' check (char_length(prize) <= 80)
);

create table public.star_log (
  id          uuid primary key default gen_random_uuid(),
  family_id   uuid not null references public.families(id) on delete cascade,
  kid_id      uuid not null references public.members(id) on delete cascade,
  delta       int not null check (delta between -50 and 50),
  reason      text not null default '' check (char_length(reason) <= 120),
  by_id       uuid references public.members(id) on delete set null,
  created_at  timestamptz not null default now()
);
create index star_log_family_idx on public.star_log(family_id, created_at desc);

-- ---------------------------------------------------------------- Hjelpefunksjoner for tilgang
create or replace function public.my_family_ids() returns setof uuid
language sql stable security definer set search_path = public as $$
  select family_id from public.members where user_id = auth.uid()
$$;

create or replace function public.is_adult_in(fid uuid) returns boolean
language sql stable security definer set search_path = public as $$
  select exists(select 1 from public.members where user_id = auth.uid() and family_id = fid and role in ('adult', 'grand'))
$$;

-- ---------------------------------------------------------------- Row Level Security
alter table public.families   enable row level security;
alter table public.members    enable row level security;
alter table public.messages   enable row level security;
alter table public.items      enable row level security;
alter table public.events     enable row level security;
alter table public.star_goals enable row level security;
alter table public.star_log   enable row level security;

create policy fam_read on public.families for select using (id in (select public.my_family_ids()));
create policy fam_update on public.families for update using (public.is_adult_in(id));

create policy mem_read on public.members for select using (family_id in (select public.my_family_ids()));
-- Voksne kan legge til/endre/slette personer i familien; alle kan endre sin egen rad (navn, språk, push-token)
create policy mem_insert on public.members for insert with check (public.is_adult_in(family_id));
create policy mem_update on public.members for update using (public.is_adult_in(family_id) or user_id = auth.uid());
create policy mem_delete on public.members for delete using (public.is_adult_in(family_id) or user_id = auth.uid());

-- Felles data: alle i familien kan lese og skrive
do $$
declare t text;
begin
  foreach t in array array['messages', 'items', 'events', 'star_log'] loop
    execute format('create policy %1$s_all on public.%1$s for all using (family_id in (select public.my_family_ids())) with check (family_id in (select public.my_family_ids()))', t);
  end loop;
end $$;
create policy goals_read on public.star_goals for select using (family_id in (select public.my_family_ids()));
create policy goals_write on public.star_goals for all using (public.is_adult_in(family_id)) with check (public.is_adult_in(family_id));

-- ---------------------------------------------------------------- Lage og bli med i familie
create or replace function public.new_invite_code() returns text
language plpgsql as $$
declare c text; alphabet text := 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'; i int;
begin
  loop
    c := '';
    for i in 1..8 loop c := c || substr(alphabet, 1 + floor(random() * length(alphabet))::int, 1); end loop;
    exit when not exists(select 1 from public.families where invite_code = c);
  end loop;
  return c;
end $$;

-- Lager familien. p_me = meg selv, p_others = andre personer (f.eks. barn, besteforeldre)
create or replace function public.create_family(p_name text, p_me jsonb, p_others jsonb default '[]'::jsonb)
returns uuid language plpgsql security definer set search_path = public as $$
declare fid uuid; o jsonb;
begin
  if auth.uid() is null then raise exception 'not signed in'; end if;
  insert into families(name, invite_code) values (p_name, new_invite_code()) returning id into fid;
  insert into members(family_id, user_id, name, role, avatar, color, lang)
    values (fid, auth.uid(), p_me->>'name', coalesce(p_me->>'role', 'adult'), coalesce(p_me->>'avatar', '🙂'), coalesce(p_me->>'color', '#ffd9c9'), coalesce(p_me->>'lang', 'no'));
  for o in select * from jsonb_array_elements(p_others) loop
    insert into members(family_id, name, role, avatar, color, lang)
      values (fid, o->>'name', coalesce(o->>'role', 'kid'), coalesce(o->>'avatar', '🙂'), coalesce(o->>'color', '#ffd9c9'), coalesce(o->>'lang', 'no'));
  end loop;
  return fid;
end $$;

-- Slår opp en invitasjonskode: viser familienavn og ledige plasser (personer uten enhet), før man blir med
create or replace function public.peek_invite(p_code text)
returns jsonb language sql stable security definer set search_path = public as $$
  select jsonb_build_object('family', f.name, 'open', coalesce(jsonb_agg(jsonb_build_object('id', m.id, 'name', m.name, 'role', m.role, 'avatar', m.avatar)) filter (where m.id is not null), '[]'::jsonb))
  from families f left join members m on m.family_id = f.id and m.user_id is null and m.role <> 'kid'
  where f.invite_code = upper(trim(p_code))
  group by f.id
$$;

-- Blir med: enten ta en eksisterende plass (p_member_id), eller lage en ny person
create or replace function public.join_family(p_code text, p_member_id uuid default null, p_me jsonb default null)
returns uuid language plpgsql security definer set search_path = public as $$
declare fid uuid; mid uuid;
begin
  if auth.uid() is null then raise exception 'not signed in'; end if;
  select id into fid from families where invite_code = upper(trim(p_code));
  if fid is null then raise exception 'invalid code'; end if;
  if p_member_id is not null then
    update members set user_id = auth.uid() where id = p_member_id and family_id = fid and user_id is null and role <> 'kid' returning id into mid;
    if mid is null then raise exception 'spot taken'; end if;
  else
    insert into members(family_id, user_id, name, role, avatar, color, lang)
      values (fid, auth.uid(), p_me->>'name', coalesce(p_me->>'role', 'adult'), coalesce(p_me->>'avatar', '🙂'), coalesce(p_me->>'color', '#cfe3ff'), coalesce(p_me->>'lang', 'no'))
      returning id into mid;
  end if;
  return fid;
end $$;

-- Nye invitasjonskoder (hvis en kode er delt med feil person)
create or replace function public.rotate_invite(p_family uuid) returns text
language plpgsql security definer set search_path = public as $$
declare c text;
begin
  if not public.is_adult_in(p_family) then raise exception 'not allowed'; end if;
  c := new_invite_code(); update families set invite_code = c where id = p_family; return c;
end $$;

-- Slett meg (kreves av App Store): fjerner min plass i alle familier og selve kontoen
create or replace function public.delete_me() returns void
language plpgsql security definer set search_path = public, auth as $$
begin
  delete from public.members where user_id = auth.uid();
  delete from auth.users where id = auth.uid();
end $$;

revoke all on function public.create_family, public.join_family, public.peek_invite, public.rotate_invite, public.delete_me from public;
grant execute on function public.create_family, public.join_family, public.peek_invite, public.rotate_invite, public.delete_me to authenticated;

-- ---------------------------------------------------------------- API-tilgang (RLS over bestemmer hva hver bruker faktisk får se)
grant usage on schema public to anon, authenticated;
grant select, insert, update, delete on public.families, public.members, public.messages, public.items, public.events, public.star_goals, public.star_log to authenticated;

-- ---------------------------------------------------------------- Sanntid
alter publication supabase_realtime add table public.members, public.messages, public.items, public.events, public.star_goals, public.star_log;

-- ---------------------------------------------------------------- Bilder i chatten (privat lagring, mappe = familie-id)
insert into storage.buckets (id, name, public) values ('chat', 'chat', false) on conflict (id) do nothing;
create policy chat_read on storage.objects for select using (bucket_id = 'chat' and (storage.foldername(name))[1]::uuid in (select public.my_family_ids()));
create policy chat_write on storage.objects for insert with check (bucket_id = 'chat' and (storage.foldername(name))[1]::uuid in (select public.my_family_ids()));
