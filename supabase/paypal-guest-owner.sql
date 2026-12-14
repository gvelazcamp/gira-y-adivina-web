-- PayPal guest identity: immutable order owner, private hash, optional Google linking.
begin;
create table if not exists public.gya_paypal_guest_owners (
  guest_hash text primary key check (guest_hash ~ '^[0-9a-f]{64}$'),
  owner_id uuid not null unique default gen_random_uuid(),
  linked_user_id uuid references auth.users(id),
  created_at timestamptz not null default now()
);
alter table public.gya_paypal_guest_owners enable row level security;
revoke all on public.gya_paypal_guest_owners from public, anon, authenticated;
grant select,insert,update on public.gya_paypal_guest_owners to service_role;
create index if not exists gya_paypal_guest_linked_idx on public.gya_paypal_guest_owners(linked_user_id);
alter table public.gya_egg_purchases drop constraint gya_egg_purchases_verified_owner;
alter table public.gya_egg_purchases add constraint gya_egg_purchases_verified_owner check (
  (user_id is not null and guest_key_hash is null) or
  (user_id is null and provider in ('google_play','paypal') and guest_key_hash ~ '^[0-9a-f]{64}$' and guest_key_hash is not null)
);
create or replace function gya_private.egg_payment_to_receipt() returns trigger
language plpgsql set search_path to 'pg_catalog','public' as $function$
declare g public.gya_paypal_guest_owners%rowtype;
begin
 if left(new.sku,4)<>'egg_' then return new; end if;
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
create or replace function public.gya_link_checkout_guest(p_hash text,p_uid uuid) returns jsonb
language plpgsql security invoker set search_path to 'pg_catalog','public' as $function$
declare g public.gya_paypal_guest_owners%rowtype; n integer; known boolean;
begin
 if p_hash is null or p_hash !~ '^[0-9a-f]{64}$' or p_uid is null then raise exception 'invalid owner'; end if;
 insert into public.gya_paypal_guest_owners(guest_hash) values(p_hash) on conflict(guest_hash) do nothing;
 select * into g from public.gya_paypal_guest_owners where guest_hash=p_hash for update;
 if (g.linked_user_id is not null and g.linked_user_id<>p_uid) or exists(
   select 1 from public.gya_egg_purchases where linked_guest_hash=p_hash and user_id<>p_uid
 ) then return jsonb_build_object('ok',false,'error','already_linked'); end if;
 known:=exists(select 1 from public.gya_pagos where uid=g.owner_id)
   or exists(select 1 from public.gya_egg_purchases where guest_key_hash=p_hash or linked_guest_hash=p_hash);
 if not known then return jsonb_build_object('ok',true,'known',false,'linked',0); end if;
 update public.gya_paypal_guest_owners set linked_user_id=p_uid where guest_hash=p_hash;
 update public.gya_egg_purchases set user_id=p_uid,guest_key_hash=null,linked_guest_hash=p_hash
 where user_id is null and guest_key_hash=p_hash;
 get diagnostics n=row_count;
 return jsonb_build_object('ok',true,'known',true,'linked',n);
end $function$;
revoke all on function public.gya_link_checkout_guest(text,uuid) from public,anon,authenticated;
grant execute on function public.gya_link_checkout_guest(text,uuid) to service_role;
commit;
