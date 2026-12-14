// Android farm purchases only. No PayPal code or secrets in this function.
const PKG='io.github.gvelazcamp.twa';
// Public checkout with a verified account or private device credential; emergency switch retained.
const checkoutAllowed=()=>env('GOOGLE_PLAY_EGG_ENABLED')!=='false';
const SKUS=new Set(['pack_bienvenida','egg_starter','egg_double_cash','egg_no_ads','egg_cash_400','egg_cash_1600','egg_cash_7000','egg_final_map','egg_card_gallina_dorada','egg_card_trabajador_extra','egg_card_capacidad_extra']);
const origins=new Set(['https://girayadivina.com','https://www.girayadivina.com','https://gvelazcamp.github.io']);
const env=(k)=>Deno.env.get(k)||'';
const b64=(x)=>btoa(String.fromCharCode(...x)).replace(/=/g,'').replace(/\+/g,'-').replace(/\//g,'_');
const enc=new TextEncoder();
const hash=async x=>Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',enc.encode(x))),v=>v.toString(16).padStart(2,'0')).join('');
let cached=null;
async function googleToken(){
 if(cached&&cached.exp>Date.now()+60000)return cached.token;
 // Runtime identity must be provisioned separately; GitHub's transient OIDC token is not a runtime credential.
 const raw=env('GOOGLE_PLAY_SERVICE_ACCOUNT_JSON');
 if(!raw)throw new Error('runtime_identity_missing');
 const sa=JSON.parse(raw);
 if(!sa.client_email||!sa.private_key)throw new Error('runtime_identity_invalid');
 const t=Math.floor(Date.now()/1000);
 const jwt=b64(enc.encode(JSON.stringify({alg:'RS256',typ:'JWT'})))+'.'+b64(enc.encode(JSON.stringify({iss:sa.client_email,scope:'https://www.googleapis.com/auth/androidpublisher',aud:'https://oauth2.googleapis.com/token',iat:t,exp:t+3600})));
 const key=await crypto.subtle.importKey('pkcs8',Uint8Array.from(atob(sa.private_key.replace(/-----[^-]+-----|\s/g,'')),c=>c.charCodeAt(0)),{name:'RSASSA-PKCS1-v1_5',hash:'SHA-256'},false,['sign']);
 const assertion=jwt+'.'+b64(new Uint8Array(await crypto.subtle.sign('RSASSA-PKCS1-v1_5',key,enc.encode(jwt))));
 const r=await fetch('https://oauth2.googleapis.com/token',{method:'POST',body:new URLSearchParams({grant_type:'urn:ietf:params:oauth:grant-type:jwt-bearer',assertion})});
 const j=await r.json();if(!r.ok||!j.access_token)throw new Error('runtime_identity_unavailable');
 cached={token:j.access_token,exp:Date.now()+Number(j.expires_in||3600)*1000};return cached.token;
}
async function play(sku,token,action=''){
 const bearer=await googleToken();
 const url='https://androidpublisher.googleapis.com/androidpublisher/v3/applications/'+PKG+'/purchases/products/'+encodeURIComponent(sku)+'/tokens/'+encodeURIComponent(token)+action;
 const r=await fetch(url,{method:action?'POST':'GET',headers:{Authorization:'Bearer '+bearer,'Content-Type':'application/json'},...(action?{body:'{}'}:{})});
 if(!r.ok)throw new Error('google_play_'+r.status);return action?null:await r.json();
}
async function db(path,method='GET',body,prefer){
 const key=env('SUPABASE_SERVICE_ROLE_KEY');
 const r=await fetch(env('SUPABASE_URL')+'/rest/v1/'+path,{method,headers:{apikey:key,Authorization:'Bearer '+key,'Content-Type':'application/json',...(prefer?{Prefer:prefer}:{})},...(body?{body:JSON.stringify(body)}:{})});
 if(!r.ok)throw new Error('database_'+r.status);const txt=await r.text();return txt?JSON.parse(txt):null;
}
const safe='id,sku,verified_at,benefit,delivery_device,delivery_ack_at';
const guestValid=x=>typeof x==='string'&&/^[0-9a-f]{64}$/.test(x);
const ownerQuery=o=>o.uid?'user_id=eq.'+encodeURIComponent(o.uid):'user_id=is.null&guest_key_hash=eq.'+o.guest;
const owns=(row,o)=>o.uid?row.user_id===o.uid:row.user_id==null&&row.guest_key_hash===o.guest;
const rowQuery=(o,id)=>'gya_egg_purchases?'+ownerQuery(o)+'&id=eq.'+encodeURIComponent(id)+'&revoked_at=is.null';
const uuid=x=>typeof x==='string'&&/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(x);
Deno.serve(async req=>{
 const origin=req.headers.get('origin')||'';
 const headers={'Content-Type':'application/json','Access-Control-Allow-Origin':origins.has(origin)?origin:'https://girayadivina.com','Access-Control-Allow-Headers':'authorization, apikey, content-type, x-client-info','Access-Control-Allow-Methods':'POST, OPTIONS','Cache-Control':'no-store','Vary':'Origin'};
 const out=(v,status=200)=>new Response(JSON.stringify(v),{status,headers});
 if(req.method==='OPTIONS')return new Response(null,{status:204,headers});
 if(req.method!=='POST'||!origins.has(origin))return out({error:'method_or_origin'},403);
 try{
  const b=await req.json(),auth=req.headers.get('authorization')||'';
  let owner;
  if(auth){
   if(!auth.startsWith('Bearer '))return out({error:'authentication_required'},401);
   const userRes=await fetch(env('SUPABASE_URL')+'/auth/v1/user',{headers:{apikey:env('SUPABASE_ANON_KEY'),Authorization:auth}});
   if(!userRes.ok)return out({error:'authentication_required'},401);
   const user=await userRes.json();
   if(!uuid(user.id))return out({error:'authentication_required'},401);
   owner={uid:user.id};
  }else{
   if(!guestValid(b.guest_key))return out({error:'authentication_required'},401);
   owner={guest:await hash(b.guest_key)};
  }
  if(b.accion==='link_guest'){
   if(!owner.uid||!guestValid(b.guest_key))return out({error:'authentication_required'},401);
   const linked=await db('rpc/gya_link_checkout_guest','POST',{p_hash:await hash(b.guest_key),p_uid:owner.uid});
   return out(linked,linked.ok?200:409);
  }
  if(b.accion==='welcome_reserve'||b.accion==='welcome_release'){
   if(!uuid(b.attempt))return out({error:'invalid_attempt'},400);
   if(b.accion==='welcome_reserve'){
    if(!checkoutAllowed())return out({error:'billing_disabled'},503);
    const p=await db('gya_egg_products?sku=eq.pack_bienvenida&enabled=eq.true&select=sku');
    if(!p.length)return out({error:'pack_disabled'},409);
   }
   const result=await db('rpc/gya_welcome_'+(b.accion==='welcome_reserve'?'reserve':'release'),'POST',{p_uid:owner.uid||null,p_hash:owner.guest||null,p_provider:'google_play',p_attempt:b.attempt});
   return out(result,result.ok?200:409);
  }
  if(b.accion==='salud'){
   // Explicit safety switch; no checkout is enabled before end-to-end testing.
   if(!checkoutAllowed())return out({ready:false});
   await googleToken();return out({ready:true});
  }
  if(b.accion==='egg_mis_compras'){
   const rows=await db('gya_egg_purchases?'+ownerQuery(owner)+'&revoked_at=is.null&select='+safe);
   return out({compras:rows});
  }
  if(['egg_claim','egg_ack','welcome_claim','welcome_ack'].includes(b.accion)){
   if(!uuid(b.id)||!uuid(b.device))return out({error:'invalid_receipt'},400);
   const welcome=b.accion.startsWith('welcome_');
   const q=rowQuery(owner,b.id)+(welcome?'&sku=eq.pack_bienvenida':'&sku=neq.pack_bienvenida');
   if(b.accion==='egg_ack'||b.accion==='welcome_ack'){
    const rows=await db(q+'&delivery_device=eq.'+b.device+'&delivery_ack_at=is.null','PATCH',{delivery_ack_at:new Date().toISOString()},'return=representation');
    return out({ok:rows.length===1});
   }
   let rows=await db(q+'&delivery_device=is.null&delivery_ack_at=is.null','PATCH',{delivery_device:b.device,delivery_claimed_at:new Date().toISOString()},'return=representation');
   if(!rows.length)rows=await db(q+'&delivery_device=eq.'+b.device+'&delivery_ack_at=is.null&select='+safe);
   const amount=welcome?rows[0]?.benefit?.coins:rows[0]?.benefit?.cash;
   if(!rows.length||!Number.isSafeInteger(amount)||amount<=0)return out({acreditar:false});
   const {id,sku,benefit}=rows[0];return out({acreditar:true,fila:{id,sku,benefit}});
  }
  if(b.accion!=='verify'||!SKUS.has(b.sku)||typeof b.token!=='string'||b.token.length<12||b.token.length>4096)return out({error:'invalid_purchase'},400);
  if(!checkoutAllowed())return out({error:'billing_disabled'},503);
  const sku=b.sku,token=b.token,order=await hash(token);
  const products=await db('gya_egg_products?sku=eq.'+sku+'&enabled=eq.true&select=sku,benefit,consumable');
  if(products.length!==1)return out({error:'invalid_product'},400);
  const product=products[0];
  const existing=await db('gya_egg_purchases?provider=eq.google_play&provider_order_id=eq.'+order+'&select=id,user_id,guest_key_hash,sku,revoked_at');
  if(existing.length&&(existing[0].sku!==sku||(!owns(existing[0],owner)&&!(owner.guest&&existing[0].user_id==null&&!product.consumable&&sku!=='pack_bienvenida'))))return out({error:'receipt_already_bound'},409);
  if(sku==='pack_bienvenida'&&!existing.length){const prior=await db('gya_egg_purchases?'+ownerQuery(owner)+'&sku=eq.pack_bienvenida&select=id');if(prior.length)return out({error:'welcome_already_owned'},409);}
  const purchase=await play(sku,token);
  if(purchase.purchaseState===2)return out({pending:true});
  if(purchase.purchaseState!==0){
   if(existing.length&&owns(existing[0],owner))await db(rowQuery(owner,existing[0].id),'PATCH',{revoked_at:new Date().toISOString()});
   return out({error:'purchase_not_completed'},409);
  }
  if(purchase.productId&&purchase.productId!==sku)return out({error:'wrong_product'},409);
  if((purchase.quantity??1)!==1)return out({error:'unsupported_quantity'},409);
  if(purchase.consumptionState===1&&!existing.length)return out({error:'already_consumed'},409);
  if(purchase.acknowledgementState===1&&!existing.length)return out({error:'already_acknowledged'},409);
  if(existing[0]?.revoked_at)return out({error:'revoked'},409);
  // Verified unconsumed permanent tokens restore guest ownership on reinstall.
  // Never reassign a linked account or consumable; the original receipt/delivery state stays intact.
  if(existing.length&&!owns(existing[0],owner)){
   if(!owner.guest||existing[0].user_id!=null||product.consumable)return out({error:'receipt_already_bound'},409);
   await db('gya_egg_purchases?provider=eq.google_play&id=eq.'+existing[0].id+'&user_id=is.null&guest_key_hash=eq.'+existing[0].guest_key_hash+'&revoked_at=is.null','PATCH',{guest_key_hash:owner.guest},'return=minimal');
  }
  // Unique(provider, provider_order_id) prevents duplicate receipts and cash grants.
  if(!existing.length)await db('gya_egg_purchases?on_conflict=provider,provider_order_id','POST',{provider:'google_play',provider_order_id:order,user_id:owner.uid||null,guest_key_hash:owner.guest||null,sku,benefit:product.benefit,verified_at:new Date().toISOString()},'resolution=ignore-duplicates,return=minimal');
  const rows=await db('gya_egg_purchases?provider=eq.google_play&provider_order_id=eq.'+order+'&select=id,user_id,guest_key_hash,sku,revoked_at');
  if(rows.length!==1||!owns(rows[0],owner)||rows[0].sku!==sku||rows[0].revoked_at)return out({error:'receipt_already_bound'},409);
  // Persist the benefit before acknowledging or consuming. Retrying cannot insert another receipt.
  if(product.consumable){if(purchase.consumptionState!==1)await play(sku,token,':consume');}
  else if(purchase.acknowledgementState!==1)await play(sku,token,':acknowledge');
  return out({ok:true,id:rows[0].id});
 }catch(e){console.error('egg-google-play',String(e?.message||'error').replace(/[^a-zA-Z0-9_ -]/g,'').slice(0,80));return out({error:'verification_unavailable'},503);}
});
