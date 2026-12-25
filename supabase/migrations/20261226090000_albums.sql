-- Album: hver familie kan lage sine egne bildealbum og dele dem med hele familien.
-- Aleksander 25.12.2026: «mine bilder og astro greier kan være en del av appen, men jeg vil
-- at andre familier også kan legge inn album og kunne dele alt mulig av bilder».
--
-- «albums» = et album, f.eks. «Teleskopet», «Sommeren i Ohrid», «Matteo blir 5».
-- «album_photos» = bildene i albumet. Filene ligger i den private lagringsbøtta «chat»,
-- under <family_id>/, akkurat som bildene i chatten – samme tilgangsregler.
--
-- sky_object: knytter et bilde til noe på himmelen («andromeda», «moon», «jupiter» …).
-- Da kan skjermen «Himmelen i kveld» vise familiens eget bilde av kveldens objekt
-- i stedet for det som følger med appen.

create table if not exists public.albums (
  id         uuid primary key default gen_random_uuid(),
  family_id  uuid not null references public.families(id) on delete cascade,
  title      text not null check (char_length(title) between 1 and 60),
  emoji      text not null default '📸' check (char_length(emoji) <= 8),
  cover_path text check (cover_path is null or char_length(cover_path) <= 300),
  created_by uuid references public.members(id) on delete set null,
  created_at timestamptz not null default now()
);
create index if not exists albums_family_idx on public.albums(family_id, created_at desc);

create table if not exists public.album_photos (
  id         uuid primary key default gen_random_uuid(),
  album_id   uuid not null references public.albums(id) on delete cascade,
  family_id  uuid not null references public.families(id) on delete cascade,
  image_path text not null check (char_length(image_path) <= 300),
  caption    text check (caption is null or char_length(caption) <= 300),
  sky_object text check (sky_object is null or char_length(sky_object) <= 40),
  taken_at   timestamptz,
  created_by uuid references public.members(id) on delete set null,
  created_at timestamptz not null default now()
);
create index if not exists album_photos_album_idx on public.album_photos(album_id, created_at desc);
-- Himmelen slår opp på denne: «har familien et eget bilde av kveldens objekt?»
create index if not exists album_photos_sky_idx on public.album_photos(family_id, sky_object)
  where sky_object is not null;

alter table public.albums enable row level security;
alter table public.album_photos enable row level security;

-- Hele familien kan se, lage og endre sine egne album. En familie ser aldri en annens.
create policy albums_all on public.albums for all
  using (family_id in (select public.my_family_ids()))
  with check (family_id in (select public.my_family_ids()));

-- Bildet må høre til et album i samme familie, ellers kan man ikke legge det inn.
create policy album_photos_all on public.album_photos for all
  using (family_id in (select public.my_family_ids()))
  with check (
    family_id in (select public.my_family_ids())
    and exists (select 1 from public.albums a where a.id = album_id and a.family_id = album_photos.family_id));

grant select, insert, update, delete on public.albums, public.album_photos to authenticated;

-- Så nye bilder dukker opp hos de andre uten at man må laste siden på nytt
alter publication supabase_realtime add table public.albums, public.album_photos;
