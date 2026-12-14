// Girá y Adiviná · pagos PayPal LIVE en el navegador (06/12/2026, pedido de Gonzalo).
// Corre en el proyecto Supabase de GoStoreUY (donde están PAYPAL_LIVE_CLIENT_ID / PAYPAL_LIVE_CLIENT_SECRET),
// separado de gostoreuy-paypal: no toca su checkout. Las órdenes se guardan en la base del juego (gya_pagos).
// Nada se otorga por el navegador: el servidor captura, valida importe/moneda/SKU/usuario y COMPLETED,
// y cada compra consumible se acredita UNA vez (claim atómico).
const CAT:Record<string,{c:number,t:string,dias?:number,nc?:boolean}>={
  monedas_500:{c:99,t:'500 monedas'},monedas_1350:{c:199,t:'1350 monedas'},monedas_3500:{c:499,t:'3500 monedas'},monedas_8500:{c:999,t:'8500 monedas'},
  vidas_llenas:{c:99,t:'Vidas llenas'},vidas_infinitas_30min:{c:349,t:'Vidas infinitas 30 min'},vidas_infinitas_24h:{c:599,t:'Vidas infinitas 24 h'},
  sin_publicidad:{c:299,t:'Sin publicidad',nc:true},
  pase_extensiones:{c:299,t:'Pase de extensiones 31 días (sin renovación)',dias:31,nc:true},
  pase_extensiones_anual:{c:1499,t:'Pase de extensiones 366 días (sin renovación)',dias:366,nc:true}};
Object.assign(CAT,{
 pack_bienvenida:{c:130,t:'Pack de bienvenida',nc:true},
 egg_starter:{c:99,t:'Agarrame un huevo · Pack inicial',nc:true},
 egg_double_cash:{c:299,t:'Agarrame un huevo · Ganancias dobles',nc:true},
 egg_no_ads:{c:199,t:'Agarrame un huevo · Sin anuncios obligatorios',nc:true},
 egg_cash_400:{c:99,t:'Agarrame un huevo · $400 virtuales'},
 egg_cash_1600:{c:199,t:'Agarrame un huevo · $1600 virtuales'},
 egg_cash_7000:{c:499,t:'Agarrame un huevo · $7000 virtuales'},
 egg_auto_24h:{c:199,t:'Agarrame un huevo · Recolector 24 h'},
 egg_final_map:{c:180,t:'Agarrame un huevo · Isla de los huevos',nc:true},
 egg_card_gallina_dorada:{c:99,t:'Agarrame un huevo · Carta Gallina Dorada',nc:true},
 egg_card_trabajador_extra:{c:99,t:'Agarrame un huevo · Carta Trabajador Extra',nc:true},
 egg_card_capacidad_extra:{c:99,t:'Agarrame un huevo · Carta Capacidad Extra',nc:true}
});
const ORIG=['https://girayadivina.com','https://www.girayadivina.com','https://gvelazcamp.github.io'];
const env=(k:string)=>(Deno.env.get(k)||'').trim();
const GYA=env('GYA_URL'),ANON=env('GYA_ANON_KEY'),SRV=env('GYA_SERVICE_ROLE_KEY');
const PP='https://api-m.paypal.com';
function cors(o:string){return{'Access-Control-Allow-Origin':ORIG.includes(o)?o:ORIG[0],'Access-Control-Allow-Headers':'authorization, content-type, apikey, x-client-info','Access-Control-Allow-Methods':'POST, OPTIONS','Vary':'Origin'};}
async function ppToken(){const id=env('PAYPAL_LIVE_CLIENT_ID'),s=env('PAYPAL_LIVE_CLIENT_SECRET');if(!id||!s)throw Error('PayPal live sin configurar');
  const r=await fetch(PP+'/v1/oauth2/token',{method:'POST',headers:{Authorization:'Basic '+btoa(id+':'+s),'Content-Type':'application/x-www-form-urlencoded'},body:'grant_type=client_credentials'});
  const j=await r.json();if(!r.ok||!j.access_token)throw Error('PayPal auth '+r.status);return j.access_token as string;}
async function pp(path:string,tok:string,method='GET',body?:unknown,idem?:string){const h:Record<string,string>={Authorization:'Bearer '+tok,'Content-Type':'application/json'};if(idem)h['PayPal-Request-Id']=idem;
  const r=await fetch(PP+path,{method,headers:h,body:body?JSON.stringify(body):undefined});let j:any={};try{j=await r.json()}catch{};return{ok:r.ok,status:r.status,j};}
async function usuario(auth:string){if(!auth.startsWith('Bearer '))return null;const r=await fetch(GYA+'/auth/v1/user',{headers:{apikey:ANON,Authorization:auth}});if(!r.ok)return null;const u=await r.json();return u&&u.id?u:null;}
async function db(path:string,method='GET',body?:unknown,prefer?:string){const h:Record<string,string>={apikey:SRV,Authorization:'Bearer '+SRV,'Content-Type':'application/json'};if(prefer)h.Prefer=prefer;
  const r=await fetch(GYA+'/rest/v1/'+path,{method,headers:h,body:body?JSON.stringify(body):undefined});const t=await r.text();if(!r.ok)throw Error('db '+r.status+' '+t.slice(0,120));return t?JSON.parse(t):null;}
const uuid=/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const guestValid=(k:unknown)=>typeof k==='string'&&/^[0-9a-f]{64}$/.test(k);
const hash=async(k:string)=>Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(k))),n=>n.toString(16).padStart(2,'0')).join('');
async function owner(auth:string,b:any,create:boolean){
  if(auth){
    const u=await usuario(auth);if(!u||!uuid.test(u.id))return null;
    const gs=await db('gya_paypal_guest_owners?linked_user_id=eq.'+u.id+'&select=owner_id');
    const ids=[u.id,...gs.map((g:any)=>g.owner_id).filter((id:string)=>uuid.test(id))];
    return {id:u.id,filter:'uid=in.('+ids.join(',')+')'};
  }
  if(!guestValid(b.guest_key))return null;
  const key=await hash(b.guest_key);
  const q='gya_paypal_guest_owners?guest_hash=eq.'+key+'&select=owner_id,linked_user_id';
  let rows=await db(q);
  if(!rows.length&&create){
    await db('gya_paypal_guest_owners?on_conflict=guest_hash','POST',{guest_hash:key},'resolution=ignore-duplicates,return=minimal');
    rows=await db(q);
  }
  if(rows[0]?.linked_user_id)return null;
  const id=rows[0]?.owner_id;
  return {id:id||null,filter:id?'uid=eq.'+id:null};
}
const fila=(oid:string,uid:string)=>db('gya_pagos?order_id=eq.'+encodeURIComponent(oid)+'&uid=eq.'+uid+'&select=*').then((x:any[])=>x[0]||null);
async function capturar(oid:string,uid:string){
  const f=await fila(oid,uid);if(!f)return{error:'Pedido inexistente',code:404};
  if(f.estado==='completado')return{ok:true,fila:f};
  if(f.estado==='devuelto')return{error:'Pago devuelto',code:409};
  const tok=await ppToken();let r=await pp('/v2/checkout/orders/'+oid+'/capture',tok,'POST',{},'gya-cap-'+oid);
  if(!r.ok){const g=await pp('/v2/checkout/orders/'+oid,tok);if(!g.ok)return{error:'PayPal '+r.status,code:502};r=g;}
  const o=r.j,u=o.purchase_units?.[0]||{},cap=u.payments?.captures?.[0];
  const it=CAT[f.sku],okImporte=it&&cap&&cap.amount?.currency_code==='USD'&&Math.round(parseFloat(cap.amount.value)*100)===f.cents;
  const okDatos=(u.custom_id===uid)&&(u.reference_id===f.sku);
  if(o.status!=='COMPLETED'||!cap||cap.status!=='COMPLETED'||!okImporte||!okDatos){
    if(o.status==='APPROVED'||o.status==='CREATED'||o.status==='PAYER_ACTION_REQUIRED')return{pendiente:true,estado:o.status};
    await db('gya_pagos?order_id=eq.'+oid,'PATCH',{estado:'rechazado',detalle:String(o.status||'').slice(0,40)});return{error:'Pago no válido',code:409};}
  const up=await db('gya_pagos?order_id=eq.'+oid+'&estado=in.(creado,rechazado)','PATCH',{estado:'completado',capture_id:cap.id,completado_en:new Date().toISOString()},'return=representation');
  const done=up[0]||await fila(oid,uid);return done?.estado==='completado'?{ok:true,fila:done}:{error:'Pago no disponible',code:409};}
/* Aviso automático de PayPal (webhook, 06/12/2026): si el jugador paga y no vuelve al juego, PayPal avisa acá,
   el servidor verifica la firma con PayPal, cobra la orden y la deja lista; el juego la entrega al abrirse. */
const URL_WH='https://xyiztozlalyuadllbglr.supabase.co/functions/v1/gya-paypal/webhook';
const EVENTOS=['CHECKOUT.ORDER.APPROVED','PAYMENT.CAPTURE.COMPLETED','PAYMENT.CAPTURE.REFUNDED','PAYMENT.CAPTURE.REVERSED'];
let whId='';
async function webhookId(tok:string){if(whId)return whId;const r=await pp('/v1/notifications/webhooks',tok);const w=(r.j.webhooks||[]).find((x:any)=>x.url===URL_WH);whId=w?.id||'';return whId;}
async function registrarWebhook(){const tok=await ppToken();const id=await webhookId(tok);if(id)return{ya:true,id};
  const r=await pp('/v1/notifications/webhooks',tok,'POST',{url:URL_WH,event_types:EVENTOS.map(name=>({name}))});whId=r.j.id||'';return{creado:r.ok,id:whId,status:r.status,detalle:r.ok?undefined:(r.j.name||r.j.message)};}
async function webhook(req:Request){
  const raw=await req.text();let ev:any;try{ev=JSON.parse(raw)}catch{return new Response('bad',{status:400})}
  const tok=await ppToken();const id=await webhookId(tok);if(!id)return new Response('sin webhook',{status:503});
  const h=(k:string)=>req.headers.get(k)||'';
  const v=await pp('/v1/notifications/verify-webhook-signature',tok,'POST',{auth_algo:h('paypal-auth-algo'),cert_url:h('paypal-cert-url'),transmission_id:h('paypal-transmission-id'),transmission_sig:h('paypal-transmission-sig'),transmission_time:h('paypal-transmission-time'),webhook_id:id,webhook_event:ev});
  if(v.j.verification_status!=='SUCCESS'){console.error('webhook firma inválida');return new Response('firma',{status:401});}
  const r=ev.resource||{},tipo=String(ev.event_type||'');
  const oid=tipo==='CHECKOUT.ORDER.APPROVED'?r.id:(r.supplementary_data?.related_ids?.order_id||'');
  if(!oid)return new Response('ok');
  const x:any[]=await db('gya_pagos?order_id=eq.'+encodeURIComponent(oid)+'&select=uid,estado');
  if(!x.length)return new Response('ok'); /* órdenes de GoStoreUY u otras: no son del juego */
  if(tipo==='PAYMENT.CAPTURE.REFUNDED'||tipo==='PAYMENT.CAPTURE.REVERSED'){await db('gya_pagos?order_id=eq.'+encodeURIComponent(oid),'PATCH',{estado:'devuelto',detalle:tipo.slice(0,40)});return new Response('ok');}
  if(x[0].estado!=='completado'){const c:any=await capturar(oid,x[0].uid);console.log('webhook',tipo,c.ok?'completado':(c.pendiente?'pendiente':c.error));}
  return new Response('ok');}
Deno.serve(async req=>{
  const ruta=new URL(req.url).pathname;
  if(req.method==='POST'&&ruta.endsWith('/webhook')){try{return await webhook(req)}catch(e){console.error('webhook',e instanceof Error?e.message:e);return new Response('err',{status:500})}}
  if(req.method==='POST'&&ruta.endsWith('/registrar-webhook')){const k=env('GYA_ADMIN_KEY');if(!k||req.headers.get('x-admin-key')!==k)return new Response('no',{status:403});
    try{return new Response(JSON.stringify(await registrarWebhook()),{headers:{'Content-Type':'application/json'}})}catch(e){return new Response(JSON.stringify({error:e instanceof Error?e.message:'x'}),{status:500})}}
  const o=req.headers.get('origin')||'',H={...cors(o),'Content-Type':'application/json'};
  const res=(b:unknown,s=200)=>new Response(JSON.stringify(b),{status:s,headers:H});
  if(req.method==='OPTIONS')return new Response('ok',{headers:cors(o)});
  if(req.method!=='POST')return res({error:'Método'},405);
  if(!ORIG.includes(o))return res({error:'Origen no permitido'},403);
  try{
    const b=await req.json().catch(()=>({}));const a=String(b.accion||'');
    if(a==='salud'){let paypal=false,base=false;try{await ppToken();paypal=true}catch{}try{await db('gya_pagos?select=order_id&limit=1');base=true}catch{}return res({paypal,base,modo:'live'});}
    const u=await owner(req.headers.get('authorization')||'',b,a==='crear');
    if(!u)return res({error:'No se pudo verificar el perfil de compra'},401);
    if(!u.id){
      if(a==='mis_compras'||a==='egg_pendientes'||a==='welcome_pendientes')return res({compras:[]});
      return res({error:'Pedido inexistente'},404);
    }
    const packAuth=!!req.headers.get('authorization');
    const packOwner=async()=>({p_uid:packAuth?u.id:null,p_hash:!packAuth&&guestValid(b.guest_key)?await hash(b.guest_key):null,p_provider:'paypal'});
    const releasePack=async(attempt:string)=>db('rpc/gya_welcome_release','POST',{...await packOwner(),p_attempt:attempt});
    if(a==='crear'){
      const sku=String(b.sku||''),it=Object.hasOwn(CAT,sku)?CAT[sku]:null;if(!it)return res({error:'Producto inválido'},400);
      if(sku.startsWith('egg_')||sku==='pack_bienvenida'){
        const products=await db('gya_egg_products?sku=eq.'+encodeURIComponent(sku)+'&select=enabled,usd_cents,consumable');
        const product=products[0];if(!product?.enabled||product.usd_cents!==it.c)return res({error:'Producto de granja aún no disponible'},409);
        if(sku==='pack_bienvenida'){const hashKey=guestValid(b.guest_key)?await hash(b.guest_key):null;const filter=req.headers.get('authorization')?'user_id=eq.'+u.id:hashKey?'guest_key_hash=eq.'+hashKey:null;if(!filter)return res({error:'Perfil no verificado'},401);const owned=await db('gya_egg_purchases?'+filter+'&sku=eq.pack_bienvenida&select=id');if(owned.length)return res({error:'Ya compraste este pack.'},409);}
        if(!product.consumable){const existing=await db('gya_pagos?'+u.filter+'&sku=eq.'+encodeURIComponent(sku)+'&estado=in.(creado,completado)&select=order_id,estado,uid');if(existing.length){const old=existing[0];if(old.estado==='completado')return res({error:'Ya compraste este producto. Recuperá tus compras.'},409);
          const token=await ppToken();const lookup=await pp('/v2/checkout/orders/'+encodeURIComponent(old.order_id),token);
          if(lookup.ok){const order=lookup.j;const link=(order.links||[]).find((l:any)=>l.rel==='payer-action'||l.rel==='approve');if(['CREATED','PAYER_ACTION_REQUIRED'].includes(order.status)&&link?.href)return res({orderId:old.order_id,aprobar:link.href});if(['APPROVED','COMPLETED'].includes(order.status)){const done=await capturar(old.order_id,old.uid);return res({error:done.ok?'Compra confirmada. Recuperá tus compras.':'Pago pendiente. Revisá tus compras.'},409);}if(order.status!=='VOIDED')return res({error:'Orden pendiente. Revisá tus compras.'},409);}
          else if(lookup.status!==404)return res({error:'No se pudo verificar la orden pendiente'},502);
          await db('gya_pagos?order_id=eq.'+encodeURIComponent(old.order_id)+'&uid=eq.'+old.uid+'&estado=eq.creado','PATCH',{estado:'rechazado',detalle:'orden vencida'});
          if(sku==='pack_bienvenida'){const locks=await db('gya_welcome_reservations?owner_id=eq.'+old.uid+'&provider=eq.paypal&select=attempt');if(locks[0])await releasePack(locks[0].attempt);}
        }}
      }
      const vuelta=sku.startsWith('egg_')?o+'/agarrame-un-huevo.html':ORIG.includes(o)?o+(String(b.ruta||'/').startsWith('/')?String(b.ruta||'/').slice(0,80):'/'):ORIG[0]+'/';
      const tok=await ppToken();
      const attempt=sku==='pack_bienvenida'?crypto.randomUUID():null;
      if(attempt){const lock=await db('rpc/gya_welcome_reserve','POST',{...await packOwner(),p_attempt:attempt});if(!lock.ok)return res({error:'Ya hay una compra del pack pendiente. Revisá tus compras.'},409);}
      const r=await pp('/v2/checkout/orders',tok,'POST',{intent:'CAPTURE',purchase_units:[{reference_id:sku,custom_id:u.id,description:'Girá y Adiviná · '+it.t,amount:{currency_code:'USD',value:(it.c/100).toFixed(2)}}],
        payment_source:{paypal:{experience_context:{brand_name:'Girá y Adiviná',user_action:'PAY_NOW',shipping_preference:'NO_SHIPPING',locale:'es-UY',return_url:vuelta+(vuelta.includes('?')?'&':'?')+'pago=ok',cancel_url:vuelta+(vuelta.includes('?')?'&':'?')+'pago=cancelado'}}}},'gya-crear-'+crypto.randomUUID());
      if(!r.ok||!r.j.id){if(attempt)await releasePack(attempt);return res({error:'PayPal no respondió ('+r.status+')'},502);}
      try{await db('gya_pagos','POST',{order_id:r.j.id,uid:u.id,sku,cents:it.c,estado:'creado'},'return=minimal');}catch(e){if(attempt)await releasePack(attempt);throw e;}
      const link=(r.j.links||[]).find((l:any)=>l.rel==='payer-action'||l.rel==='approve');
      return res({orderId:r.j.id,aprobar:link?.href});}
    if(a==='capturar'){const oid=String(b.orderId||'');if(!/^[A-Z0-9]{1,64}$/i.test(oid))return res({error:'Pedido inválido'},400);const rows=await db('gya_pagos?order_id=eq.'+encodeURIComponent(oid)+'&'+u.filter+'&select=uid');if(!rows.length)return res({error:'Pedido inexistente'},404);const r:any=await capturar(oid,rows[0].uid);return res(r,r.code||200);}
    if(['egg_mis_compras','egg_claim','egg_ack'].includes(a)&&!req.headers.get('authorization'))return res({error:'Usá el servicio de recibos'},400);
    if(a==='egg_mis_compras'){
      const rows=await db('gya_egg_purchases?user_id=eq.'+u.id+'&revoked_at=is.null&select=id,sku,verified_at,benefit,delivery_ack_at&order=verified_at.asc');return res({compras:rows});
    }
    if(a==='egg_claim'){
      const id=String(b.id||''),device=String(b.device||''),uuid=/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
      if(!uuid.test(id)||!uuid.test(device))return res({error:'Identificador inválido'},400);
      const base='gya_egg_purchases?id=eq.'+id+'&user_id=eq.'+u.id+'&revoked_at=is.null&delivery_ack_at=is.null';
      const existing=await db(base+'&select=id,benefit,delivery_device');const receipt=existing[0];if(!receipt||!Number(receipt.benefit?.cash))return res({error:'Compra inexistente'},404);
      if(!receipt.delivery_device)await db(base+'&delivery_device=is.null','PATCH',{delivery_device:device,delivery_claimed_at:new Date().toISOString()},'return=minimal');
      const rows=await db(base+'&delivery_device=eq.'+device+'&select=id,sku,benefit');return res({acreditar:rows.length===1,fila:rows[0]||null});
    }
    if(a==='egg_ack'){
      const id=String(b.id||''),device=String(b.device||''),uuid=/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
      if(!uuid.test(id)||!uuid.test(device))return res({error:'Identificador inválido'},400);
      const base='gya_egg_purchases?id=eq.'+id+'&user_id=eq.'+u.id+'&delivery_device=eq.'+device+'&revoked_at=is.null&sku=neq.pack_bienvenida';
      await db(base+'&delivery_ack_at=is.null','PATCH',{delivery_ack_at:new Date().toISOString()},'return=minimal');
      return res({ok:true});
    }
    if(a==='welcome_pendientes'){const rows=await db('gya_pagos?'+u.filter+'&sku=eq.pack_bienvenida&estado=eq.creado&select=order_id,sku&order=creado_en.desc&limit=10');return res({compras:rows});}
    if(a==='egg_pendientes'){const rows=await db('gya_pagos?'+u.filter+'&sku=like.egg_*&estado=eq.creado&select=order_id,sku&order=creado_en.desc&limit=20');return res({compras:rows});}
    if(a==='acreditar'){/* una sola vez en total: el que llega primero se lo lleva */
      const oid=String(b.orderId||'');const up=await db('gya_pagos?order_id=eq.'+encodeURIComponent(oid)+'&'+u.filter+'&sku=not.like.egg_*&sku=neq.pack_bienvenida&estado=eq.completado&acreditado_en=is.null','PATCH',{acreditado_en:new Date().toISOString()},'return=representation');
      return res({acreditar:up.length===1,sku:up[0]?.sku||null});}
    if(a==='mis_compras'){const x=await db('gya_pagos?'+u.filter+'&sku=not.like.egg_*&sku=neq.pack_bienvenida&estado=in.(completado,creado)&select=order_id,sku,estado,acreditado_en,completado_en,creado_en&order=creado_en.desc&limit=200');
      return res({compras:x.map((f:any)=>({...f,dias:CAT[f.sku]?.dias||0,noConsumible:!!CAT[f.sku]?.nc}))});}
    return res({error:'Acción'},400);
  }catch(e){console.error('gya-paypal',e instanceof Error?e.message:e);return res({error:'No se pudo completar. Probá de nuevo.'},500);}
});
