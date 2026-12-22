-- «Lykta»: den gamle iPaden blir en lampe familien styrer fra telefonen.
-- Én lykt per familie. Alle i familien kan styre den – også barna (det er nattlampa deres).

create table if not exists public.lamp (
  family_id  uuid primary key references public.families(id) on delete cascade,
  is_on      boolean not null default false,
  mode       text not null default 'calm' check (mode in ('calm', 'rainbow', 'night', 'party', 'stars')),
  color      text not null default '#ffb36b' check (color ~ '^#[0-9a-fA-F]{6}$'),
  note       text check (note is null or char_length(note) <= 60),
  by_id      uuid references public.members(id) on delete set null,
  updated_at timestamptz not null default now()
);

alter table public.lamp enable row level security;

create policy lamp_all on public.lamp for all
  using (family_id in (select public.my_family_ids()))
  with check (family_id in (select public.my_family_ids()));

grant select, insert, update, delete on public.lamp to authenticated;

-- Hold updated_at fersk, så iPaden vet at noen nettopp sendte en hilsen
create or replace function public.lamp_touch() returns trigger language plpgsql as $$
begin new.updated_at = now(); return new; end $$;

drop trigger if exists lamp_touch_trg on public.lamp;
create trigger lamp_touch_trg before update on public.lamp for each row execute function public.lamp_touch();
