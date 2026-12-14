const test=require('node:test'),assert=require('node:assert/strict'),vm=require('node:vm'),fs=require('node:fs'),crypto=require('node:crypto');
const {stripTypeScriptTypes}=require('node:module');
const source=stripTypeScriptTypes(fs.readFileSync('supabase/functions/gya-paypal/index.ts','utf8'));
const uid='11111111-1111-4111-8111-111111111111',uid2='22222222-2222-4222-8222-222222222222',guestA='a'.repeat(64),guestB='b'.repeat(64);
function fixture(){
 let handler,seq=0,orders=[],guests=[],paypal=new Map(),locks=new Map();
 const json=(data,status=200)=>new Response(JSON.stringify(data),{status});
 const match=(v,filter)=>filter.startsWith('eq.')?String(v)===filter.slice(3):filter.startsWith('in.(')?filter.slice(4,-1).split(',').includes(String(v)):filter==='is.null'?v==null:filter.startsWith('not.like.')?!String(v).startsWith(filter.slice(9,-1)):filter.startsWith('like.')?String(v).startsWith(filter.slice(5,-1)):filter.startsWith('neq.')?String(v)!==filter.slice(4):true;
 const fetch=async(url,opts={})=>{
  const u=new URL(url),m=opts.method||'GET',b=opts.body&&typeof opts.body==='string'&&opts.body.startsWith('{')?JSON.parse(opts.body):null;
  if(u.hostname==='api-m.paypal.com'){
   if(u.pathname==='/v1/oauth2/token')return json({access_token:'mock'});
   if(u.pathname==='/v2/checkout/orders'&&m==='POST'){const id='ORDER'+(++seq);paypal.set(id,{id,status:'CREATED',purchase_units:b.purchase_units,links:[{rel:'approve',href:'https://www.paypal.com/checkoutnow?token='+id}]});return json(paypal.get(id));}
   const p=u.pathname.match(/^\/v2\/checkout\/orders\/([^/]+)(\/capture)?$/);
   if(p){const row=paypal.get(p[1]);if(!row)return json({},404);if(p[2]){row.status='COMPLETED';row.purchase_units[0].payments={captures:[{id:'CAP'+p[1],status:'COMPLETED',amount:row.purchase_units[0].amount}]};}return json(row);}
  }
  if(u.pathname==='/auth/v1/user')return opts.headers.Authorization==='Bearer a'?json({id:uid}):opts.headers.Authorization==='Bearer b'?json({id:uid2}):json({},401);
  if(u.pathname.endsWith('/gya_egg_products'))return json([{enabled:true,usd_cents:u.searchParams.get('sku')==='eq.pack_bienvenida'?130:99,consumable:false}]);
  if(u.pathname.endsWith('/gya_egg_purchases'))return json([]);
  if(u.pathname.endsWith('/rpc/gya_welcome_reserve')){const key=b.p_uid||b.p_hash;if(locks.has(key))return json({ok:false});locks.set(key,b.p_attempt);return json({ok:true})}
  if(u.pathname.endsWith('/rpc/gya_welcome_release')){const key=b.p_uid||b.p_hash;if(locks.get(key)===b.p_attempt)locks.delete(key);return json({ok:true})}
  const table=u.pathname.endsWith('/gya_paypal_guest_owners')?guests:u.pathname.endsWith('/gya_pagos')?orders:null;
  if(table){
   if(m==='POST'){if(table===guests){if(!table.some(r=>r.guest_hash===b.guest_hash))table.push({...b,owner_id:crypto.randomUUID(),linked_user_id:null});}else table.push({...b,acreditado_en:null});return new Response(null,{status:201});}
   const rows=table.filter(r=>[...u.searchParams].every(([k,v])=>['select','order','limit','on_conflict'].includes(k)||match(r[k],v)));
   if(m==='PATCH')for(const row of rows)Object.assign(row,b);
   return json(rows);
  }
  throw Error('unexpected URL '+u.pathname);
 };
 vm.runInNewContext(source,{Deno:{serve:f=>handler=f,env:{get:k=>({GYA_URL:'https://db.example',GYA_ANON_KEY:'anon',GYA_SERVICE_ROLE_KEY:'service',PAYPAL_LIVE_CLIENT_ID:'mock',PAYPAL_LIVE_CLIENT_SECRET:'mock'}[k]||'')}},fetch,URL,Request,Response,TextEncoder,Uint8Array,crypto:crypto.webcrypto,btoa,console});
 const call=async(b,token)=>{const r=await handler(new Request('https://example.com/gya-paypal',{method:'POST',headers:{Origin:'https://girayadivina.com','Content-Type':'application/json',...(token?{Authorization:'Bearer '+token}:{})},body:JSON.stringify(b)}));return {status:r.status,...await r.json()};};
 return {call,orders,guests,paypal};
}
test('guest checkout: no Google, no exposed credential, owner isolation, one credit, optional link',async()=>{
 const f=fixture(),a=(b)=>f.call({...b,guest_key:guestA}),b=(b)=>f.call({...b,guest_key:guestB});
 assert.equal((await f.call({accion:'crear',sku:'monedas_500'})).status,401);
 assert.equal((await a({accion:'mis_compras'})).compras.length,0);
 const p=await a({accion:'crear',sku:'monedas_500',ruta:'/'});assert.equal(p.status,200);assert.ok(p.orderId);
 assert.equal(f.orders[0].cents,99);assert.notEqual(f.guests[0].guest_hash,guestA);assert.notEqual(f.orders[0].uid,uid);
 assert.equal((await b({accion:'capturar',orderId:p.orderId})).status,404);
 assert.equal((await a({accion:'capturar',orderId:p.orderId})).ok,true);
 assert.equal((await a({accion:'acreditar',orderId:p.orderId})).acreditar,true);
 assert.equal((await a({accion:'acreditar',orderId:p.orderId})).acreditar,false);
 assert.equal((await f.call({accion:'mis_compras'},'b')).compras.length,0);
 f.guests[0].linked_user_id=uid;
 assert.equal((await a({accion:'mis_compras'})).status,401);
 assert.equal((await f.call({accion:'mis_compras'},'a')).compras[0].order_id,p.orderId);
 assert.equal((await f.call({accion:'mis_compras'},'b')).compras.length,0);
});
test('farm order and authenticated purchase continue to work',async()=>{
 const f=fixture();const a=await f.call({accion:'crear',sku:'egg_card_gallina_dorada',guest_key:guestA});
 assert.equal(a.status,200);assert.equal((await f.call({accion:'capturar',orderId:a.orderId,guest_key:guestA})).ok,true);
 const b=await f.call({accion:'crear',sku:'sin_publicidad'},'a');assert.equal(b.status,200);
 assert.equal((await f.call({accion:'capturar',orderId:b.orderId},'a')).ok,true);
 assert.equal((await f.call({accion:'capturar',orderId:b.orderId},'b')).status,404);
});

test('welcome PayPal guest price and pending order reused; generic credit cannot claim welcome rewards',async()=>{const f=fixture(),g=b=>f.call({...b,guest_key:guestA});const r=await g({accion:'crear',sku:'pack_bienvenida',ruta:'/'});assert.equal(r.status,200);assert.equal(f.orders[0].cents,130);const again=await g({accion:'crear',sku:'pack_bienvenida',ruta:'/'});assert.equal(again.orderId,r.orderId);assert.equal(f.orders.length,1);assert.equal((await g({accion:'capturar',orderId:r.orderId})).ok,true);assert.equal((await g({accion:'acreditar',orderId:r.orderId})).acreditar,false);assert.equal((await g({accion:'mis_compras'})).compras.length,0);assert.equal((await g({accion:'crear',sku:'pack_bienvenida',ruta:'/'})).status,409)});
