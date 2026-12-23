-- 23/12/2026: «me gusta» en las novedades (novedades.js). Una fila por novedad y celular. Ejecutado por Gonzalo el 23/12/2026.
create table if not exists public.gya_novedades_megusta (novedad text not null, jugador text not null, creado timestamptz not null default now(), primary key (novedad, jugador));
alter table public.gya_novedades_megusta enable row level security;
drop policy if exists "ver me gusta" on public.gya_novedades_megusta;
create policy "ver me gusta" on public.gya_novedades_megusta for select using (true);
drop policy if exists "dar me gusta" on public.gya_novedades_megusta;
create policy "dar me gusta" on public.gya_novedades_megusta for insert with check (true);
grant select, insert on public.gya_novedades_megusta to anon, authenticated;
