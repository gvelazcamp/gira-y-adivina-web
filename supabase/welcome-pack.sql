-- Catalog and verified receipts for one-time Welcome Pack. Disabled until end-to-end billing validation.
insert into public.gya_egg_products(sku,title_es,title_en,usd_cents,benefit,enabled,consumable)
values('pack_bienvenida','Pack de bienvenida','Welcome pack',130,'{"coins":1000,"energy_hours":24,"no_ads_hours":24,"card":"gallina_dorada"}',false,false)
on conflict(sku) do nothing;
-- The same provider-independent ledger is read by both the main game and farm.
create unique index if not exists gya_welcome_user_once on public.gya_egg_purchases(user_id)
 where sku='pack_bienvenida' and user_id is not null;
create unique index if not exists gya_welcome_guest_once on public.gya_egg_purchases(guest_key_hash)
 where sku='pack_bienvenida' and guest_key_hash is not null;
-- Prevent a second PayPal order for a profile with a pending/completed pack.
create unique index if not exists gya_welcome_paypal_once on public.gya_pagos(uid)
 where sku='pack_bienvenida' and estado in ('creado','completado');
create or replace function gya_private.egg_payment_to_receipt() returns trigger
language plpgsql set search_path to 'pg_catalog','public' as $function$
declare g public.gya_paypal_guest_owners%rowtype;
begin
 if left(new.sku,4)<>'egg_' and new.sku<>'pack_bienvenida' then return new; end if;
 if new.estado='completado' and new.capture_id is not null and new.completado_en is not null then
   select * into g from public.gya_paypal_guest_owners where owner_id=new.uid for share;
   insert into public.gya_egg_purchases(user_id,guest_key_hash,linked_guest_hash,sku,provider,provider_order_id,verified_at,benefit)
   select case when g.owner_id is null then new.uid else g.linked_user_id end,
     case when g.owner_id is not null and g.linked_user_id is null then g.guest_hash end,
     case when g.linked_user_id is not null then g.guest_hash end,
     p.sku,'paypal',new.order_id,new.completado_en,p.benefit
   from public.gya_egg_products p where p.sku=new.sku and p.usd_cents=new.cents
   on conflict(provider,provider_order_id) do nothing;
 elsif new.estado='devuelto' then
   update public.gya_egg_purchases set revoked_at=coalesce(revoked_at,now())
   where provider='paypal' and provider_order_id=new.order_id;
 end if;
 return new;
end $function$;

-- Single checkout at a time, across payment providers and linked guest identity.
create table if not exists public.gya_welcome_reservations(
 owner_id uuid primary key,
 provider text not null check(provider in ('google_play','paypal')),
 attempt uuid not null unique,
 created_at timestamptz not null default now()
);
alter table public.gya_welcome_reservations enable row level security;
revoke all on public.gya_welcome_reservations from public,anon,authenticated;
grant select,insert,delete on public.gya_welcome_reservations to service_role;
create or replace function public.gya_welcome_reserve(p_uid uuid,p_hash text,p_provider text,p_attempt uuid)
returns jsonb language plpgsql security invoker set search_path to 'pg_catalog','public' as $fn$
declare g public.gya_paypal_guest_owners%rowtype; own uuid; locked public.gya_welcome_reservations%rowtype;
begin
 if p_provider not in ('google_play','paypal') or p_attempt is null or (p_uid is null and (p_hash is null or p_hash !~ '^[0-9a-f]{64}$')) then return jsonb_build_object('ok',false,'error','identity'); end if;
 perform pg_advisory_xact_lock(716042601);
 if p_uid is not null then own:=p_uid;
 else
   insert into public.gya_paypal_guest_owners(guest_hash) values(p_hash) on conflict(guest_hash) do nothing;
   select * into g from public.gya_paypal_guest_owners where guest_hash=p_hash for update;
   if g.linked_user_id is not null then return jsonb_build_object('ok',false,'error','linked'); end if;
   own:=g.owner_id;
 end if;
 if exists(select 1 from public.gya_egg_purchases p where p.sku='pack_bienvenida' and (p.user_id=p_uid or (p_uid is null and p.guest_key_hash=p_hash))) then return jsonb_build_object('ok',false,'error','already_owned'); end if;
 select * into locked from public.gya_welcome_reservations r where r.owner_id=own or (p_uid is not null and r.owner_id in(select owner_id from public.gya_paypal_guest_owners where linked_user_id=p_uid)) limit 1;
 if found then return jsonb_build_object('ok',locked.attempt=p_attempt and locked.provider=p_provider,'provider',locked.provider,'error','checkout_reserved'); end if;
 insert into public.gya_welcome_reservations(owner_id,provider,attempt) values(own,p_provider,p_attempt);
 return jsonb_build_object('ok',true);
end $fn$;
create or replace function public.gya_welcome_release(p_uid uuid,p_hash text,p_provider text,p_attempt uuid)
returns jsonb language plpgsql security invoker set search_path to 'pg_catalog','public' as $fn$
declare own uuid;
begin
 perform pg_advisory_xact_lock(716042601);
 if p_uid is not null then own:=p_uid; else select owner_id into own from public.gya_paypal_guest_owners where guest_hash=p_hash and linked_user_id is null; end if;
 delete from public.gya_welcome_reservations r where r.provider=p_provider and r.attempt=p_attempt and (r.owner_id=own or (p_uid is not null and r.owner_id in(select owner_id from public.gya_paypal_guest_owners where linked_user_id=p_uid))) and not exists(select 1 from public.gya_pagos o where o.uid=r.owner_id and o.sku='pack_bienvenida' and o.estado in ('creado','completado')) and not exists(select 1 from public.gya_egg_purchases p where p.sku='pack_bienvenida' and (p.user_id=p_uid or (p_uid is null and p.guest_key_hash=p_hash)));
 return jsonb_build_object('ok',true);
end $fn$;
revoke all on function public.gya_welcome_reserve(uuid,text,text,uuid),public.gya_welcome_release(uuid,text,text,uuid) from public,anon,authenticated;
grant execute on function public.gya_welcome_reserve(uuid,text,text,uuid),public.gya_welcome_release(uuid,text,text,uuid) to service_role;

create or replace function public.gya_link_checkout_guest(p_hash text,p_uid uuid) returns jsonb
language plpgsql security invoker set search_path to 'pg_catalog','public' as $function$
declare g public.gya_paypal_guest_owners%rowtype; n integer; known boolean;
begin
 if p_hash is null or p_hash !~ '^[0-9a-f]{64}$' or p_uid is null then raise exception 'invalid owner'; end if;
 perform pg_advisory_xact_lock(716042601);
 insert into public.gya_paypal_guest_owners(guest_hash) values(p_hash) on conflict(guest_hash) do nothing;
 select * into g from public.gya_paypal_guest_owners where guest_hash=p_hash for update;
 if (g.linked_user_id is not null and g.linked_user_id<>p_uid) or exists(
   select 1 from public.gya_egg_purchases where linked_guest_hash=p_hash and user_id<>p_uid
 ) then return jsonb_build_object('ok',false,'error','already_linked'); end if;
 if exists(select 1 from public.gya_welcome_reservations where owner_id=g.owner_id) and (exists(select 1 from public.gya_welcome_reservations where owner_id=p_uid or owner_id in(select owner_id from public.gya_paypal_guest_owners where linked_user_id=p_uid and owner_id<>g.owner_id)) or exists(select 1 from public.gya_egg_purchases where sku='pack_bienvenida' and user_id=p_uid)) then return jsonb_build_object('ok',false,'error','welcome_checkout_conflict'); end if;
 known:=exists(select 1 from public.gya_pagos where uid=g.owner_id)
   or exists(select 1 from public.gya_egg_purchases where guest_key_hash=p_hash or linked_guest_hash=p_hash)
   or exists(select 1 from public.gya_welcome_reservations where owner_id=g.owner_id);
 if not known then return jsonb_build_object('ok',true,'known',false,'linked',0); end if;
 update public.gya_paypal_guest_owners set linked_user_id=p_uid where guest_hash=p_hash;
 update public.gya_egg_purchases set user_id=p_uid,guest_key_hash=null,linked_guest_hash=p_hash
 where user_id is null and guest_key_hash=p_hash;
 get diagnostics n=row_count;
 return jsonb_build_object('ok',true,'known',true,'linked',n);
end $function$;
