-- Fjerner testfamilier som ble laget under automatiske tester av nettversjonen.
delete from public.families where name like 'TEST %(slettes)';
