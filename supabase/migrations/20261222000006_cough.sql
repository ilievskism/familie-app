-- Hoste: eget varsel når det hostes mye, og telling per natt.
alter table public.alerts drop constraint if exists alerts_kind_check;
alter table public.alerts add constraint alerts_kind_check
  check (kind in ('sound', 'cry', 'motion', 'bark', 'cough'));

alter table public.sleep_log add column if not exists coughs smallint not null default 0
  check (coughs >= 0 and coughs <= 600);
