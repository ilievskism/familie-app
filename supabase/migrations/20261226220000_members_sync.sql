-- Nye medlemmer (også hjemme-iPad) skal nå fram i sanntid hos resten av familien.
-- members ligger allerede i supabase_realtime. REPLICA IDENTITY FULL gjør at
-- UPDATE/DELETE sender family_id, så filteret family_id=eq.… treffer.

alter table public.members replica identity full;

do $$
begin
  if not exists (
    select 1 from pg_publication_tables
    where pubname = 'supabase_realtime' and schemaname = 'public' and tablename = 'members'
  ) then
    alter publication supabase_realtime add table public.members;
  end if;
end $$;
