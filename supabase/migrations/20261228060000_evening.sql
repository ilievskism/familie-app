-- Kveldsruta: iPaden teller ned til leggetid, månen stiger og kortet blir mørkere
-- og varmere for hvert steg. Fem steg per person: rydde, pyjamas, tannpuss, bok, godnatt-klem.
-- Idé fra IDEER.md 27.12.2026 («Kveldsruta og godnatt-nedtelling»). Bygget 28.12.2026 (C10).
--
-- Stegene ligger i `routine_ticks` som morgenstegene, bare med egne nøkler (`e_*`),
-- så den tabellen trenger ingen endring. Det eneste nye er når leggetida er.

-- Når familien skal i seng. Står ved siden av `leave_at` i samme rad per familie.
alter table public.routine_plan
  add column if not exists bed_at time not null default '20:00';

comment on column public.routine_plan.bed_at is
  'Leggetid – Kveldsruta teller ned til denne (C10, 28.12.2026).';
