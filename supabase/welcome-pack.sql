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
