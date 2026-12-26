-- Kommersiell multi-familie sikkerhets- og skaleringsherding (Vega / Gemini Pro).
-- Kun tillegg og innstramminger: sletter ingen data, rører ikke eksisterende rader.
-- Dekker:
--   1. Hindrer familiebytte, rolle-eskalering og user_id-kapring i public.members.
--   2. Kryptografisk sikker invitasjonskode (gen_random_bytes) + fast search_path på alle funksjoner.
--   3. Kryss-familie fremmednøkkelsjekk i RLS (star_goals, star_log, messages, items, events, game_scores, client_log).
--   4. Read-only notify_log for klienter (hindrer sletting av logg / push-spam).
--   5. Storage-herding på 'chat'-bøtta: trygg tekst-sjekk uten UUID-krasj, DELETE-policy for 14-dagers
--      opprydding av søvnklipp, 15 MB filgrense og trygge MIME-typer (bilder og lyd).
--   6. Realtime-publikasjoner (tv_picks, tv_votes, lamp, reactions, dinners, dinner_spins, challenges, challenge_shots)
--      + REPLICA IDENTITY FULL for ren familiefiltrering ved DELETE/UPDATE.
--   7. Skaleringsindekser for multi-familie (bl.a. dekkende indeks for my_family_ids/is_adult_in, locations, star_goals).
--   8. Lengde- og verdigrenser (NOT VALID) som hindrer lagringsmisbruk uten å feile på gamle rader.

-- ================================================================== 1. Hjelpefunksjoner og search_path
create or replace function public.my_family_ids() returns setof uuid
language sql stable security definer set search_path = public as $$
  select family_id from public.members where user_id = (select auth.uid())
$$;

create or replace function public.is_adult_in(fid uuid) returns boolean
language sql stable security definer set search_path = public as $$
  select exists(
    select 1 from public.members
    where user_id = (select auth.uid()) and family_id = fid and role in ('adult', 'grand')
  )
$$;

revoke all on function public.my_family_ids() from public;
grant execute on function public.my_family_ids() to authenticated;

revoke all on function public.is_adult_in(uuid) from public;
grant execute on function public.is_adult_in(uuid) to authenticated;

-- Kryptografisk sikker invitasjonskode via pgcrypto + låst search_path
create or replace function public.new_invite_code() returns text
language plpgsql set search_path = public, extensions as $$
declare
  c text;
  alphabet text := 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  bytes bytea;
  i int;
begin
  loop
    c := '';
    bytes := gen_random_bytes(8);
    for i in 0..7 loop
      c := c || substr(alphabet, 1 + (get_byte(bytes, i) % length(alphabet)), 1);
    end loop;
    exit when not exists(select 1 from public.families where invite_code = c);
  end loop;
  return c;
end $$;

-- Skal bare kalles internt fra create_family / rotate_invite, ikke direkte via RPC
revoke all on function public.new_invite_code() from public, anon, authenticated;

-- Lås search_path på lamp_touch (fjerner mutable search_path-varsel)
create or replace function public.lamp_touch() returns trigger
language plpgsql set search_path = public as $$
begin
  new.updated_at = now();
  return new;
end $$;

-- Herding av create_family: begrens antall medlemmer per opprettelse og sikre gyldig voksenrolle
create or replace function public.create_family(p_name text, p_me jsonb, p_others jsonb default '[]'::jsonb)
returns uuid language plpgsql security definer set search_path = public, extensions as $$
declare
  fid uuid;
  o jsonb;
  my_role text;
begin
  if auth.uid() is null then raise exception 'not signed in'; end if;
  if p_me is null or jsonb_typeof(p_me) <> 'object' then raise exception 'invalid profile'; end if;
  if p_others is null then p_others := '[]'::jsonb; end if;
  if jsonb_typeof(p_others) <> 'array' or jsonb_array_length(p_others) > 25 then
    raise exception 'too many members';
  end if;
  my_role := coalesce(nullif(trim(p_me->>'role'), ''), 'adult');
  if my_role not in ('adult', 'grand') then
    my_role := 'adult';
  end if;

  insert into public.families(name, invite_code) values (trim(p_name), public.new_invite_code()) returning id into fid;
  insert into public.members(family_id, user_id, name, role, avatar, color, lang)
    values (
      fid, auth.uid(), trim(p_me->>'name'), my_role,
      coalesce(nullif(p_me->>'avatar', ''), '🙂'),
      coalesce(nullif(p_me->>'color', ''), '#ffd9c9'),
      coalesce(nullif(p_me->>'lang', ''), 'no')
    );
  for o in select * from jsonb_array_elements(p_others) loop
    insert into public.members(family_id, name, role, avatar, color, lang)
      values (
        fid, trim(o->>'name'),
        coalesce(nullif(o->>'role', ''), 'kid'),
        coalesce(nullif(o->>'avatar', ''), '🙂'),
        coalesce(nullif(o->>'color', ''), '#ffd9c9'),
        coalesce(nullif(o->>'lang', ''), 'no')
      );
  end loop;
  return fid;
end $$;

-- Herding av peek_invite og join_family: avvis ugyldige kodelengder og tomme profiler tidlig
create or replace function public.peek_invite(p_code text)
returns jsonb language sql stable security definer set search_path = public as $$
  select jsonb_build_object(
    'family', f.name,
    'open', coalesce(
      jsonb_agg(jsonb_build_object('id', m.id, 'name', m.name, 'role', m.role, 'avatar', m.avatar))
      filter (where m.id is not null),
      '[]'::jsonb
    )
  )
  from public.families f
  left join public.members m on m.family_id = f.id and m.user_id is null and m.role <> 'kid'
  where auth.uid() is not null
    and char_length(trim(coalesce(p_code, ''))) between 6 and 16
    and f.invite_code = upper(trim(p_code))
  group by f.id
$$;

create or replace function public.join_family(p_code text, p_member_id uuid default null, p_me jsonb default null)
returns uuid language plpgsql security definer set search_path = public as $$
declare
  fid uuid;
  mid uuid;
begin
  if auth.uid() is null then raise exception 'not signed in'; end if;
  if char_length(trim(coalesce(p_code, ''))) not between 6 and 16 then
    raise exception 'invalid code';
  end if;
  select id into fid from public.families where invite_code = upper(trim(p_code));
  if fid is null then raise exception 'invalid code'; end if;

  if p_member_id is not null then
    update public.members set user_id = auth.uid()
      where id = p_member_id and family_id = fid and user_id is null and role <> 'kid'
      returning id into mid;
    if mid is null then raise exception 'spot taken'; end if;
  else
    if p_me is null or jsonb_typeof(p_me) <> 'object' then raise exception 'invalid profile'; end if;
    insert into public.members(family_id, user_id, name, role, avatar, color, lang)
      values (
        fid, auth.uid(), trim(p_me->>'name'),
        coalesce(nullif(p_me->>'role', ''), 'adult'),
        coalesce(nullif(p_me->>'avatar', ''), '🙂'),
        coalesce(nullif(p_me->>'color', ''), '#cfe3ff'),
        coalesce(nullif(p_me->>'lang', ''), 'no')
      )
      returning id into mid;
  end if;
  return fid;
end $$;

create or replace function public.rotate_invite(p_family uuid) returns text
language plpgsql security definer set search_path = public, extensions as $$
declare c text;
begin
  if not public.is_adult_in(p_family) then raise exception 'not allowed'; end if;
  c := public.new_invite_code();
  update public.families set invite_code = c where id = p_family;
  return c;
end $$;

-- ================================================================== 2. KRITISK: members- og families-sikkerhet
-- Hindrer at en bruker kan endre family_id (flytte seg inn i fremmed familie),
-- oppgradere sin egen rolle til 'adult', eller koble en rad til en fremmed user_id.
create or replace function public.members_security_guard() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  -- Tillat system-/service_role-oppdateringer (f.eks. migrasjoner og SQL-editor)
  if (select auth.uid()) is null then
    return new;
  end if;
  if new.family_id is distinct from old.family_id then
    raise exception 'Kan ikke bytte familie på et medlem';
  end if;
  if new.role is distinct from old.role and not public.is_adult_in(old.family_id) then
    raise exception 'Bare en voksen i familien kan endre rolle';
  end if;
  if new.user_id is distinct from old.user_id then
    -- Tillat frakobling (null) eller at innlogget bruker tar en ledig plass (join_family)
    if new.user_id is not null and new.user_id <> (select auth.uid()) then
      raise exception 'Kan ikke koble medlem til en annen bruker';
    end if;
    if old.user_id is not null and new.user_id is not null and not public.is_adult_in(old.family_id) then
      raise exception 'Ikke tillatt å endre tilkoblet bruker';
    end if;
  end if;
  return new;
end $$;

drop trigger if exists members_security_guard on public.members;
create trigger members_security_guard before update on public.members
  for each row execute function public.members_security_guard();

drop policy if exists fam_read on public.families;
create policy fam_read on public.families for select to authenticated
  using (id in (select public.my_family_ids()));

drop policy if exists fam_update on public.families;
create policy fam_update on public.families for update to authenticated
  using (public.is_adult_in(id))
  with check (public.is_adult_in(id));

drop policy if exists mem_read on public.members;
create policy mem_read on public.members for select to authenticated
  using (family_id in (select public.my_family_ids()));

drop policy if exists mem_insert on public.members;
create policy mem_insert on public.members for insert to authenticated
  with check (
    public.is_adult_in(family_id)
    and (user_id is null or user_id = (select auth.uid()))
  );

drop policy if exists mem_update on public.members;
create policy mem_update on public.members for update to authenticated
  using (public.is_adult_in(family_id) or user_id = (select auth.uid()))
  with check (
    family_id in (select public.my_family_ids())
    and (public.is_adult_in(family_id) or user_id = (select auth.uid()))
  );

drop policy if exists mem_delete on public.members;
create policy mem_delete on public.members for delete to authenticated
  using (public.is_adult_in(family_id) or user_id = (select auth.uid()));

-- ================================================================== 3. Kryss-familie FK-isolasjon i RLS
drop policy if exists goals_read on public.star_goals;
create policy goals_read on public.star_goals for select to authenticated
  using (family_id in (select public.my_family_ids()));

drop policy if exists goals_write on public.star_goals;
create policy goals_write on public.star_goals for all to authenticated
  using (public.is_adult_in(family_id))
  with check (
    public.is_adult_in(family_id)
    and exists (select 1 from public.members m where m.id = kid_id and m.family_id = star_goals.family_id)
  );

drop policy if exists star_log_all on public.star_log;
create policy star_log_all on public.star_log for all to authenticated
  using (family_id in (select public.my_family_ids()))
  with check (
    family_id in (select public.my_family_ids())
    and exists (select 1 from public.members m where m.id = kid_id and m.family_id = star_log.family_id)
    and (by_id is null or exists (select 1 from public.members m where m.id = by_id and m.family_id = star_log.family_id))
  );

drop policy if exists messages_all on public.messages;
create policy messages_all on public.messages for all to authenticated
  using (family_id in (select public.my_family_ids()))
  with check (
    family_id in (select public.my_family_ids())
    and (sender_id is null or exists (select 1 from public.members m where m.id = sender_id and m.family_id = messages.family_id))
  );

drop policy if exists items_all on public.items;
create policy items_all on public.items for all to authenticated
  using (family_id in (select public.my_family_ids()))
  with check (
    family_id in (select public.my_family_ids())
    and (kid_id is null or exists (select 1 from public.members m where m.id = kid_id and m.family_id = items.family_id))
    and (created_by is null or exists (select 1 from public.members m where m.id = created_by and m.family_id = items.family_id))
    and (done_by is null or exists (select 1 from public.members m where m.id = done_by and m.family_id = items.family_id))
  );

drop policy if exists events_all on public.events;
create policy events_all on public.events for all to authenticated
  using (family_id in (select public.my_family_ids()))
  with check (
    family_id in (select public.my_family_ids())
    and (who_id is null or exists (select 1 from public.members m where m.id = who_id and m.family_id = events.family_id))
    and (created_by is null or exists (select 1 from public.members m where m.id = created_by and m.family_id = events.family_id))
  );

drop policy if exists game_scores_all on public.game_scores;
create policy game_scores_all on public.game_scores for all to authenticated
  using (family_id in (select public.my_family_ids()))
  with check (
    family_id in (select public.my_family_ids())
    and (member_id is null or exists (select 1 from public.members m where m.id = member_id and m.family_id = game_scores.family_id))
  );

drop policy if exists client_log_insert on public.client_log;
create policy client_log_insert on public.client_log for insert to authenticated
  with check (
    family_id in (select public.my_family_ids())
    and (member_id is null or exists (select 1 from public.members m where m.id = member_id and m.family_id = client_log.family_id))
  );

-- Optimaliser locations-policyene med (select auth.uid()) og to authenticated
drop policy if exists loc_read on public.locations;
create policy loc_read on public.locations for select to authenticated
  using (family_id in (select public.my_family_ids()));

drop policy if exists loc_write on public.locations;
create policy loc_write on public.locations for insert to authenticated
  with check (exists (
    select 1 from public.members m
    where m.id = member_id and m.family_id = locations.family_id
      and m.user_id = (select auth.uid()) and m.loc_allowed and m.loc_on
  ));

drop policy if exists loc_update on public.locations;
create policy loc_update on public.locations for update to authenticated
  using (exists (
    select 1 from public.members m
    where m.id = member_id and m.user_id = (select auth.uid()) and m.loc_allowed and m.loc_on
  ))
  with check (exists (
    select 1 from public.members m
    where m.id = member_id and m.family_id = locations.family_id
      and m.user_id = (select auth.uid()) and m.loc_allowed and m.loc_on
  ));

drop policy if exists loc_delete on public.locations;
create policy loc_delete on public.locations for delete to authenticated
  using (
    exists (select 1 from public.members m where m.id = member_id and m.user_id = (select auth.uid()))
    or public.is_adult_in(family_id)
  );

-- ================================================================== 4. notify_log: kun lesing for klienter
-- Edge Functions (service_role) eier skriving til notify_log. Hindrer at klienter sletter rader for å push-spamme.
drop policy if exists notify_log_all on public.notify_log;
drop policy if exists notify_log_read on public.notify_log;
create policy notify_log_read on public.notify_log for select to authenticated
  using (family_id in (select public.my_family_ids()));

revoke insert, update, delete on public.notify_log from authenticated;

-- ================================================================== 5. Storage-herding ('chat'-bøtta)
-- Privat bøtte, maks 15 MB per fil, kun bilder og lyd (ingen HTML/SVG/JS/kjørbare filer).
update storage.buckets
set
  public = false,
  file_size_limit = 15728640,
  allowed_mime_types = array[
    'image/jpeg', 'image/png', 'image/webp', 'image/heic', 'image/heif',
    'audio/wav', 'audio/x-wav', 'audio/wave', 'audio/mpeg', 'audio/mp4', 'audio/aac', 'audio/m4a'
  ]
where id = 'chat';

-- Trygg tekst-sammenligning (krasjer aldri på ugyldig UUID) + DELETE-policy for 14-dagers søvnklipp-opprydding
drop policy if exists chat_read on storage.objects;
create policy chat_read on storage.objects for select to authenticated
  using (
    bucket_id = 'chat'
    and (storage.foldername(name))[1] in (select f::text from public.my_family_ids() f)
  );

drop policy if exists chat_write on storage.objects;
create policy chat_write on storage.objects for insert to authenticated
  with check (
    bucket_id = 'chat'
    and (storage.foldername(name))[1] in (select f::text from public.my_family_ids() f)
  );

drop policy if exists chat_update on storage.objects;
create policy chat_update on storage.objects for update to authenticated
  using (
    bucket_id = 'chat'
    and (storage.foldername(name))[1] in (select f::text from public.my_family_ids() f)
  )
  with check (
    bucket_id = 'chat'
    and (storage.foldername(name))[1] in (select f::text from public.my_family_ids() f)
  );

drop policy if exists chat_delete on storage.objects;
create policy chat_delete on storage.objects for delete to authenticated
  using (
    bucket_id = 'chat'
    and (storage.foldername(name))[1] in (select f::text from public.my_family_ids() f)
  );

-- ================================================================== 6. Realtime-publikasjoner og REPLICA IDENTITY
do $$
declare
  tb text;
begin
  foreach tb in array array[
    'tv_picks', 'tv_votes', 'lamp', 'reactions',
    'dinners', 'dinner_spins', 'challenges', 'challenge_shots'
  ] loop
    if not exists (
      select 1 from pg_publication_tables
      where pubname = 'supabase_realtime' and schemaname = 'public' and tablename = tb
    ) then
      execute format('alter publication supabase_realtime add table public.%I', tb);
    end if;
  end loop;
end $$;

-- REPLICA IDENTITY FULL sikrer at UPDATE/DELETE sender family_id til Realtime-filtrene
do $$
declare
  tb text;
begin
  foreach tb in array array[
    'messages', 'items', 'events', 'star_goals', 'star_log',
    'locations', 'alerts', 'reactions', 'tv_picks', 'tv_votes',
    'lamp', 'albums', 'album_photos', 'sky_finds', 'game_scores',
    'dinners', 'dinner_spins', 'challenges', 'challenge_shots'
  ] loop
    execute format('alter table public.%I replica identity full', tb);
  end loop;
end $$;

-- ================================================================== 7. Skaleringsindekser (multi-familie)
-- Dekkende partiell indeks for my_family_ids() og is_adult_in() (brukes på hvert eneste API-kall)
create index if not exists members_user_family_role_idx
  on public.members (user_id, family_id, role)
  where user_id is not null;

create index if not exists members_family_created_idx
  on public.members (family_id, created_at);

-- Hindrer full table scan på kart og oppstart når antall familier vokser
create index if not exists locations_family_idx
  on public.locations (family_id);

create index if not exists star_goals_family_idx
  on public.star_goals (family_id);

create index if not exists star_log_family_kid_idx
  on public.star_log (family_id, kid_id);

create index if not exists items_family_list_created_idx
  on public.items (family_id, list, created_at desc);

create index if not exists album_photos_family_created_idx
  on public.album_photos (family_id, created_at desc);

create index if not exists tv_votes_family_day_idx
  on public.tv_votes (family_id, day);

create index if not exists dinner_spins_dinner_idx
  on public.dinner_spins (dinner_id);

create index if not exists sleep_clips_fav_idx
  on public.sleep_clips (family_id, at desc)
  where favorite = true;

create index if not exists client_log_family_at_idx
  on public.client_log (family_id, at desc);

create index if not exists client_log_at_idx
  on public.client_log (at);

-- ================================================================== 8. Lengde- og verdigrenser (NOT VALID)
-- NOT VALID sjekker alle nye/endrede rader uten å noen gang feile på eksisterende data.
do $$ begin
  alter table public.families add constraint families_invite_code_len_chk
    check (char_length(invite_code) between 8 and 16) not valid;
exception when duplicate_object then null; end $$;

do $$ begin
  alter table public.members add constraint members_push_token_len_chk
    check (push_token is null or char_length(push_token) <= 255) not valid;
exception when duplicate_object then null; end $$;

do $$ begin
  alter table public.members add constraint members_facetime_len_chk
    check (facetime is null or char_length(facetime) <= 120) not valid;
exception when duplicate_object then null; end $$;

do $$ begin
  alter table public.members add constraint members_avatar_len_chk
    check (char_length(avatar) <= 16) not valid;
exception when duplicate_object then null; end $$;

do $$ begin
  alter table public.members add constraint members_color_len_chk
    check (char_length(color) <= 20) not valid;
exception when duplicate_object then null; end $$;

do $$ begin
  alter table public.messages add constraint messages_image_path_len_chk
    check (image_path is null or char_length(image_path) <= 300) not valid;
exception when duplicate_object then null; end $$;

do $$ begin
  alter table public.alerts add constraint alerts_label_len_chk
    check (label is null or char_length(label) <= 100) not valid;
exception when duplicate_object then null; end $$;

do $$ begin
  alter table public.client_log add constraint client_log_src_len_chk
    check (src is null or char_length(src) <= 100) not valid;
exception when duplicate_object then null; end $$;

do $$ begin
  alter table public.client_log add constraint client_log_msg_len_chk
    check (msg is null or char_length(msg) <= 1000) not valid;
exception when duplicate_object then null; end $$;

do $$ begin
  alter table public.place_cache add constraint place_cache_lat_chk
    check (lat between -90 and 90) not valid;
exception when duplicate_object then null; end $$;

do $$ begin
  alter table public.place_cache add constraint place_cache_lon_chk
    check (lon between -180 and 180) not valid;
exception when duplicate_object then null; end $$;

do $$ begin
  alter table public.place_cache add constraint place_cache_size_chk
    check (octet_length(places::text) <= 200000) not valid;
exception when duplicate_object then null; end $$;

do $$ begin
  alter table public.sleep_clips add constraint sleep_clips_secs_chk
    check (secs between 0 and 600) not valid;
exception when duplicate_object then null; end $$;

do $$ begin
  alter table public.sleep_clips add constraint sleep_clips_peak_chk
    check (peak between 0 and 100) not valid;
exception when duplicate_object then null; end $$;

do $$ begin
  alter table public.locations add constraint locations_battery_chk
    check (battery is null or battery between 0 and 1) not valid;
exception when duplicate_object then null; end $$;
