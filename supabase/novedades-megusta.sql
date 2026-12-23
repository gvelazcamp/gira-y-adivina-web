-- 23/12/2026: «me gusta» en las novedades (novedades.js). Una fila por novedad y celular.
create table if not exists public.gya_novedades_megusta(
  novedad text not null check (char_length(novedad) between 1 and 80),
  jugador text not null check (char_length(jugador) between 1 and 60),
  creado timestamptz not null default now(),
  primary key (novedad, jugador)
);
alter table public.gya_novedades_megusta enable row level security;
drop policy if exists "ver me gusta" on public.gya_novedades_megusta;
create policy "ver me gusta" on public.gya_novedades_megusta for select using (true);
drop policy if exists "dar me gusta" on public.gya_novedades_megusta;
create policy "dar me gusta" on public.gya_novedades_megusta for insert with check (true);
grant select, insert on public.gya_novedades_megusta to anon, authenticated;
