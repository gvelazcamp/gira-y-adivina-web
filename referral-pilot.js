/* Invitaciones piloto: no acredita monedas. Solo el administrador genera enlaces;
   todos los destinatarios pueden jugar. No altera anuncios ni pantallas de inicio. */
(function(){
"use strict";
const KEY="gya_referral_pilot_v1",BASE="https://qfeubudlnoogwzozywph.supabase.co",API="sb_publishable_NHKQdADMpHSaSDW9WAlRGA_QLLJkeR7",TTL=7*86400000;
const titles={"rosco-rioplatense":"El Rosco","palabra-secreta":"Palabra Secreta","tutti-frutti":"Tutti Frutti","impostor":"Impostor Trivia","general":"Girá y Adiviná"};
const pilot=()=>window.GyaCuenta?.esAdministrador?.()===true;
const optout=()=>navigator.globalPrivacyControl===true||navigator.doNotTrack==="1";
let client,attr=null,reporting=false,retry=false;
function read(){try{return JSON.parse(localStorage.getItem(KEY)||"null")}catch{return null}}
function save(){try{localStorage.setItem(KEY,JSON.stringify(attr));return true}catch{return false}}
async function call(b,auth=false){const h={apikey:API,"Content-Type":"application/json"};if(auth){if(!window.supabase)return null;client??=window.supabase.createClient(BASE,API);const {data}=await client.auth.getSession();if(!data.session?.access_token)return null;h.Authorization="Bearer "+data.session.access_token;}const r=await fetch(BASE+"/functions/v1/gya-referral-pilot",{method:"POST",headers:h,body:JSON.stringify(b),keepalive:!auth});if(!r.ok)throw Error("No disponible");return r.json()}
async function sync(){if(!attr||optout()||Date.now()-attr.t>TTL)return;if(reporting){retry=true;return;}reporting=true;try{if(!attr.visited){await call({action:"visit",code:attr.code,visitor:attr.visitor});attr.visited=true;save();}const a=await call({action:attr.game?"reported":"claim",code:attr.code,visitor:attr.visitor,game:attr.game},true);if(a?.eligible&&a.reported&&attr.game){attr.reported=true;save();}}catch{}finally{reporting=false;if(retry){retry=false;void sync()}}}
function init(){if(optout())return;attr=read();if(attr&&Date.now()-attr.t>TTL)attr=null;const code=new URLSearchParams(location.search).get("invite");if(!attr&&/^[0-9a-f-]{36}$/i.test(code||"")&&globalThis.crypto?.randomUUID){attr={code,visitor:crypto.randomUUID(),t:Date.now()};if(!save()){attr=null;return;}}void sync();}
function completed(game){if(optout()||!attr||attr.reported||!Object.hasOwn(titles,game)||game==="general")return;attr.game=game;save();void sync();}
/* Presentación discreta en el propio botón: primera partida y luego una vez por semana
   mientras el administrador no haya utilizado el enlace. No abrir modales automáticamente. */
const NOTICE_KEY="gya_referral_pilot_notice_v1",SHARED_KEY="gya_referral_pilot_shared_v1";
function noticeDue(){try{if(localStorage.getItem(SHARED_KEY))return false;const last=Number(localStorage.getItem(NOTICE_KEY)||0);if(Date.now()-last<TTL)return false;localStorage.setItem(NOTICE_KEY,String(Date.now()));return true;}catch{return false;}}
function markShared(){try{localStorage.setItem(SHARED_KEY,"1")}catch{}}
function button(game){const b=document.createElement("button");b.type="button";b.className="cr-boton";const reminder=noticeDue();b.textContent=reminder?"🎁 Invitá y ganá · Desafiá a un amigo":"👥 Desafiá a un amigo";b.title=reminder?"Conocé el programa piloto de invitaciones":"Compartí un enlace al juego";b.hidden=!pilot();b.addEventListener("click",e=>{e.stopPropagation();void open(game)});return b;}
function attach(anchor,game){if(!anchor||!pilot()||!Object.hasOwn(titles,game))return;if(anchor.parentElement?.querySelector("[data-referral-challenge]"))return;const b=button(game);b.dataset.referralChallenge="1";anchor.after(b);}
async function open(game="general"){
 if(!pilot())return;game=Object.hasOwn(titles,game)?game:"general";
 document.querySelector("#gyaReferralDialog")?.remove();
 const d=document.createElement("dialog");d.id="gyaReferralDialog";d.style.cssText="width:min(420px,calc(100vw - 28px));max-height:85dvh;overflow:auto;background:#26183c;color:#fff;border:1px solid #72539a;border-radius:20px;padding:22px;font:15px system-ui;text-align:center";
 d.innerHTML='<button type="button" data-close style="float:right;background:none;color:white;border:0;font-size:20px">✕</button><h2 style="color:#ffd350;margin-top:12px">🎁 Invitá y ganá</h2><p data-title></p><div style="padding:14px;background:#392353;border-radius:12px"><b style="color:#ffd350">100 monedas para vos · 50 para tu amigo</b><p style="font-size:13px">Beneficio propuesto. Piloto: las recompensas todavía no se acreditan.</p></div><p data-stats>Consultando invitaciones…</p><p data-status role="status"></p><button type="button" data-copy disabled style="width:100%;padding:12px;border:0;border-radius:12px;background:#ffd350;color:#28163c;font-weight:bold">Copiar enlace</button><a data-wa hidden target="_blank" rel="noopener noreferrer" style="display:block;margin-top:9px;padding:12px;border-radius:12px;background:#168650;color:#fff;text-decoration:none">Compartir por WhatsApp</a>';
 document.body.append(d);d.querySelector("[data-title]").textContent="Desafiá a tus amigos en "+titles[game]+".";
 const close=()=>{d.close();d.remove()};d.querySelector("[data-close]").onclick=close;d.addEventListener("cancel",e=>{e.preventDefault();close()});d.showModal();
 const status=d.querySelector("[data-status]"),copy=d.querySelector("[data-copy]"),wa=d.querySelector("[data-wa]");
 wa.style.display="none";
 try{const [stats,created]=await Promise.all([call({action:"stats"},true),call({action:"create",game},true)]);if(!d.isConnected)return;if(!created?.code)throw Error();d.querySelector("[data-stats]").textContent=stats?"Visitas: "+stats.visits+" · Cuentas nuevas: "+stats.registrations+" · Finales informados: "+stats.reported:"Sin datos";const u=new URL("https://girayadivina.com/");if(game!=="general")u.searchParams.set("ext",game);u.searchParams.set("invite",created.code);const text="🎮 ¿Me ganás en "+titles[game]+"? Jugá gratis en Girá y Adiviná: "+u.href;copy.disabled=false;copy.onclick=async()=>{try{await navigator.clipboard.writeText(text);markShared();status.textContent="¡Enlace copiado!"}catch{status.textContent=u.href;}};wa.href="https://wa.me/?text="+encodeURIComponent(text);wa.addEventListener("click",markShared,{once:true});wa.hidden=false;wa.style.display="block";status.textContent="Tu enlace de invitación está listo.";}catch{status.textContent="No se pudo crear el enlace. Verificá tu sesión."}
}
window.GyaReferral=Object.freeze({open,attach,completed,pilot});init();document.addEventListener("gya-auth-changed",()=>void sync());window.addEventListener("online",()=>void sync());document.addEventListener("visibilitychange",()=>{if(!document.hidden)void sync()});
})();