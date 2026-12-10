const test=require('node:test'),assert=require('node:assert/strict'),vm=require('node:vm'),fs=require('node:fs'),crypto=require('node:crypto');
const source=fs.readFileSync('supabase/functions/gya-egg-google-play/index.js','utf8');
const uid='c2bb4da2-24be-4e27-bb50-7060b079bc8a',uid2='22222222-2222-4222-8222-222222222222',dev='33333333-3333-4333-8333-333333333333';
function json(x,status=200){return new Response(JSON.stringify(x),{status})}
const {privateKey}=crypto.generateKeyPairSync('rsa',{modulusLength:2048});
function fixture(){
 let enabled=true,handler,rows=[],purchases=new Map(),actions=[];
 const env={SUPABASE_URL:'https://mock.supabase.co',SUPABASE_ANON_KEY:'anon',SUPABASE_SERVICE_ROLE_KEY:'service',GOOGLE_PLAY_SERVICE_ACCOUNT_JSON:JSON.stringify({client_email:'test@example.invalid',private_key:privateKey.export({type:'pkcs8',format:'pem'})})};
 const catalog={egg_cash_400:{sku:'egg_cash_400',benefit:{cash:400},consumable:true},egg_starter:{sku:'egg_starter',benefit:{cash:250,tool:6},consumable:false}};
 const fetch=async(url,opts={})=>{
  const u=new URL(url),method=opts.method||'GET',q=u.searchParams;
  if(u.host==='oauth2.googleapis.com')return json({access_token:'mock',expires_in:3600});
  if(u.host==='androidpublisher.googleapis.com'){
   const m=u.pathname.match(/\/products\/([^/]+)\/tokens\/([^/:]+)(?::(consume|acknowledge))?$/);assert.ok(m);
   const sku=decodeURIComponent(m[1]),token=decodeURIComponent(m[2]),action=m[3],p=purchases.get(token);
   if(!p||p.productId!==sku)return json({},404);
   if(action){assert.ok(rows.some(x=>x.provider_order_id===crypto.createHash('sha256').update(token).digest('hex')),'persist before confirmation');actions.push(action);if(action==='consume')p.consumptionState=1;else p.acknowledgementState=1;return new Response(null,{status:204});}
   return json(p);
  }
  if(u.pathname==='/auth/v1/user'){const a=opts.headers.Authorization;return a==='Bearer a'?json({id:uid}):a==='Bearer b'?json({id:uid2}):json({},401)}
  if(u.pathname.endsWith('/gya_egg_products')){const p=catalog[q.get('sku')?.slice(3)];return json(p?[p]:[])}
  if(u.pathname.endsWith('/gya_egg_purchases')){
   if(method==='POST'){
    const x=JSON.parse(opts.body);assert.ok(x.verified_at);assert.equal(x.provider,'google_play');
    if(!rows.some(r=>r.provider===x.provider&&r.provider_order_id===x.provider_order_id))rows.push({id:crypto.randomUUID(),revoked_at:null,delivery_ack_at:null,delivery_device:null,...x});
    return new Response(null,{status:201});
   }
   const selected=rows.filter(r=>[...q.entries()].every(([k,v])=>k==='select'||k==='on_conflict'||(v==='is.null'?r[k]==null:v.startsWith('eq.')?String(r[k])===v.slice(3):true)));
   if(method==='PATCH')for(const x of selected)Object.assign(x,JSON.parse(opts.body));
   return json(selected);
  }
  throw Error('unexpected endpoint');
 };
 vm.runInNewContext(source,{Deno:{env:{get:k=>k==='GOOGLE_PLAY_EGG_ENABLED'?(enabled?'true':'false'):env[k]},serve:f=>handler=f},fetch,Request,Response,URL,URLSearchParams,TextEncoder,Uint8Array,crypto:crypto.webcrypto,btoa,atob,console});
 const call=async(body,user='a')=>{const res=await handler(new Request('https://mock.supabase.co/functions/v1/gya-egg-google-play',{method:'POST',headers:{Origin:'https://girayadivina.com',...(user?{Authorization:'Bearer '+user}:{}),'Content-Type':'application/json'},body:JSON.stringify(body)}));return {status:res.status,...await res.json()}};
 const seed=(token,sku='egg_cash_400',state=0)=>purchases.set(token,{productId:sku,purchaseState:state,quantity:1,consumptionState:0,acknowledgementState:0});
 return {call,seed,rows,actions,disable:()=>enabled=false};
}
test('frontend and backend parse',()=>{new vm.Script(fs.readFileSync('egg-premium.js','utf8'));new vm.Script(source)});
test('authenticated checkout, receipt uniqueness, recovery and cash ack',async()=>{const f=fixture(),token='mock-token-cash-12345';f.seed(token);let r=await f.call({accion:'verify',sku:'egg_cash_400',token});assert.equal(r.ok,true);const id=r.id;assert.deepEqual(f.actions,['consume']);r=await f.call({accion:'verify',sku:'egg_cash_400',token});assert.equal(r.id,id);assert.equal(f.rows.length,1);assert.deepEqual(f.actions,['consume']);assert.equal((await f.call({accion:'verify',sku:'egg_cash_400',token},'b')).status,409);assert.equal((await f.call({accion:'egg_mis_compras'})).compras.length,1);assert.equal((await f.call({accion:'egg_mis_compras'},'b')).compras.length,0);r=await f.call({accion:'egg_claim',id,device:dev});assert.equal(r.acreditar,true);assert.equal(r.fila.benefit.cash,400);assert.equal((await f.call({accion:'egg_claim',id,device:uid2})).acreditar,false);assert.equal((await f.call({accion:'egg_ack',id,device:dev})).ok,true);assert.equal((await f.call({accion:'egg_claim',id,device:dev})).acreditar,false)});
test('nonconsumable only acknowledged once',async()=>{const f=fixture(),token='mock-token-starter-12345';f.seed(token,'egg_starter');const a=await f.call({accion:'verify',sku:'egg_starter',token});const b=await f.call({accion:'verify',sku:'egg_starter',token});assert.equal(a.id,b.id);assert.equal(f.rows.length,1);assert.deepEqual(f.actions,['acknowledge'])});
test('pending, cancelled, invalid, disabled and unauthenticated never credit',async()=>{const f=fixture(),token='mock-token-pending-12345';f.seed(token,'egg_cash_400',2);assert.equal((await f.call({accion:'verify',sku:'egg_cash_400',token})).pending,true);f.seed(token,'egg_cash_400',1);assert.equal((await f.call({accion:'verify',sku:'egg_cash_400',token})).status,409);assert.equal((await f.call({accion:'verify',sku:'egg_cash_400',token:'invalid-token-12345'})).status,503);assert.equal((await f.call({accion:'verify',sku:'other',token})).status,400);assert.equal((await f.call({accion:'verify',sku:'egg_cash_400',token},'bad')).status,401);f.disable();assert.equal((await f.call({accion:'salud'})).ready,false);assert.equal((await f.call({accion:'verify',sku:'egg_cash_400',token})).status,503);assert.equal(f.rows.length,0);assert.equal(f.actions.length,0)});

test('all signed in players can purchase; receipts isolated',async()=>{const f=fixture();assert.equal((await f.call({accion:'salud'},'b')).ready,true);const token='mock-token-other-user-12345';f.seed(token);const r=await f.call({accion:'verify',sku:'egg_cash_400',token},'b');assert.equal(r.ok,true);assert.equal((await f.call({accion:'egg_mis_compras'},'a')).compras.length,0);assert.equal((await f.call({accion:'egg_mis_compras'},'b')).compras.length,1);assert.equal((await f.call({accion:'egg_claim',id:r.id,device:dev},'a')).acreditar,false)});
const guestA='a'.repeat(64),guestB='b'.repeat(64);
test('guest purchase, isolated recovery, claim exactly once, invalid guest blocked',async()=>{const f=fixture(),token='mock-guest-cash-token-12345';f.seed(token);const g=(body,key=guestA)=>f.call({...body,guest_key:key},null);assert.equal((await g({accion:'salud'})).ready,true);assert.equal((await g({accion:'salud'},'invalid')).status,401);const r=await g({accion:'verify',sku:'egg_cash_400',token});assert.equal(r.ok,true);assert.equal(f.rows[0].user_id,null);assert.equal((await g({accion:'egg_mis_compras'},guestB)).compras.length,0);assert.equal((await g({accion:'verify',sku:'egg_cash_400',token},guestB)).status,409);assert.equal((await g({accion:'egg_claim',id:r.id,device:dev})).acreditar,true);assert.equal((await g({accion:'egg_ack',id:r.id,device:dev})).ok,true);assert.equal((await g({accion:'egg_claim',id:r.id,device:dev})).acreditar,false);assert.equal(f.rows.length,1)});
test('guest permanent token restoration after reinstall and optional authenticated linking',async()=>{const f=fixture(),token='mock-guest-starter-token-12345';f.seed(token,'egg_starter');const g=(body,key=guestA)=>f.call({...body,guest_key:key},null);const r=await g({accion:'verify',sku:'egg_starter',token});assert.equal(r.ok,true);const restored=await g({accion:'verify',sku:'egg_starter',token},guestB);assert.equal(restored.id,r.id);assert.equal((await g({accion:'egg_mis_compras'})).compras.length,0);assert.equal((await g({accion:'egg_mis_compras'},guestB)).compras.length,1);assert.deepEqual(f.actions,['acknowledge']);assert.equal((await g({accion:'link_guest'},guestB)).status,401);assert.equal((await f.call({accion:'link_guest',guest_key:guestB},'b')).linked,1);assert.equal((await f.call({accion:'egg_mis_compras'},'b')).compras[0].id,r.id);assert.equal((await g({accion:'verify',sku:'egg_starter',token},guestA)).status,409);assert.equal(f.rows.length,1)});
test('guest device identity is independent of game sign in and persists',()=>{const source=fs.readFileSync('egg-play-identity.js','utf8'),w={};vm.runInNewContext(source,{window:w,Uint8Array,Array});const storage=new Map;const id=w.createEggPlayIdentity({getItem:k=>storage.get(k),setItem:(k,v)=>storage.set(k,v),removeItem:k=>storage.delete(k)},a=>a.fill(123),()=>dev);const guest=id.select(null,null,true);assert.equal(guest.guest,true);assert.equal(guest.id,'guest:'+dev);const req=id.request({accion:'salud'},null,guest.id,true);assert.equal(req.body.guest_key.length,64);assert.equal(req.headers.Authorization,undefined);assert.equal(id.select({user:{id:uid}},guest.id,true).guest,true);assert.equal(id.select(null,null,false).id,null);assert.equal(id.select({user:{id:uid}},null,false).id,uid)});
