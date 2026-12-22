-- Fjerner testfamilier som ble liggende etter en avbrutt test.
delete from public.families where name like 'TEST %(slettes)';
