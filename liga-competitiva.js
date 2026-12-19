/* 19/12/2026 (Gonzalo): la Liga se entra con el nombre del jugador, sin Google.
   Si hay sesión de cuenta se usa esa; si no, una sesión anónima propia de la Liga,
   guardada aparte para no tocar Comunidad ni el guardado de partidas. */
(function(){
let anon=null,useAnon=false;
function anonClient(){if(!anon&&window.supabase?.createClient&&typeof SUPA_URL!=="undefined")anon=window.supabase.createClient(SUPA_URL,SUPA_KEY,{auth:{storageKey:"gya-liga-invitado",persistSession:true,autoRefreshToken:true,detectSessionInUrl:false}});return anon;}
window.gyaLigaSb=()=>useAnon?anonClient():(typeof obtenerSupa==="function"?obtenerSupa():null);
window.gyaLigaSession=async main=>{const r=await main.auth.getSession();if(r.error)throw r.error;if(r.data?.session){useAnon=false;return r.data.session;}
 const c=anonClient();if(!c)return null;let s=(await c.auth.getSession()).data?.session||null;
 if(!s){const x=await c.auth.signInAnonymously();if(x.error)return null;s=x.data?.session||null;}
 useAnon=!!s;return s;};
})();

/* Premios semanales: saldo de bonificación vinculado a la cuenta, no al dispositivo. */
(function(){
"use strict";
let uid=null, balance=0, until=0, earned=[], pending=[], running=false, last=0, authBound=null, dirAt=0, directory=new Map();
const key=u=>"liga_reward_pending_v1_"+u;
const labels={campeon:"👑 Campeón semanal",subcampeon:"🥈 Subcampeón semanal",tercero:"🥉 Tercer puesto semanal",racha10:"🔥 10 victorias seguidas",diamante:"💎 Jugador Diamante",invicto:"⚡ Invicto de la semana",pentacampeon:"🏆 Pentacampeón",fundador:"🌟 Jugador fundador"};
const esc=v=>String(v??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const norm=v=>String(v||"").normalize("NFC").trim().toLowerCase();
const client=()=>window.gyaLigaSb?.()||null;
function hud(){try{if(typeof mundoActualizarHud==="function")mundoActualizarHud();}catch(_){}}
function switchUser(next){if(next===uid)return;uid=next;balance=0;until=0;earned=[];pending=[];last=0;dirAt=0;directory.clear();if(uid){try{const q=JSON.parse(localStorage.getItem(key(uid))||"[]");pending=Array.isArray(q)?q.filter(x=>typeof x==="string"&&/^[a-f0-9-]{36}$/i.test(x)).slice(0,2000):[];}catch(_){}}hud();}
function persist(u,q){try{localStorage.setItem(key(u),JSON.stringify(q));return true;}catch(_){return false;}}
async function call(op,p={}){const sb=client();if(!sb)throw Error("Sin conexión");const r=await sb.rpc("gya_liga_pilot",{op,p});if(r.error)throw Error(r.error.message);return r.data;}
async function session(){const sb=client();if(!sb){switchUser(null);return null;}if(sb!==authBound){authBound=sb;sb.auth.onAuthStateChange((_event,s)=>{switchUser(s?.user?.id||null);setTimeout(()=>refresh(true),0);});}const r=await sb.auth.getSession();if(r.error)throw Error(r.error.message);switchUser(r.data?.session?.user?.id||null);return uid;}
async function refresh(force=false){if(running||(!force&&Date.now()-last<30000))return;running=true;try{
 const u=await session();if(!u)return;last=Date.now();
 while(pending.length&&uid===u){const nonce=pending[0],a=await call("reward_spend",{nonce});if(uid!==u)return;if(!a?.allowed)break;pending.shift();persist(u,pending);balance=Math.max(0,Number(a.balance)||0);}
 if(uid!==u||pending.length)return;const a=await call("reward_state");if(uid!==u)return;
 if(a?.allowed){balance=Math.max(0,Number(a.balance)||0);until=Date.parse(a.no_ads_until)||0;earned=Array.isArray(a.badges)?a.badges:[];}else{balance=0;until=0;earned=[];}
 }catch(_){}finally{running=false;hud();}}
function available(){return uid&&navigator.onLine!==false?Math.max(0,balance-pending.length):0;}
function spend(){if(!available()||!uid||!globalThis.crypto?.randomUUID)return false;const nonce=crypto.randomUUID(),next=[...pending,nonce];if(!persist(uid,next))return false;pending=next;hud();refresh(true);return true;}
async function getDirectory(){try{const u=await session();if(!u)return new Map();if(Date.now()-dirAt<60000)return directory;const a=await call("reward_badges");if(uid!==u)return new Map();if(a?.allowed){directory=new Map((a.directory||[]).map(x=>[norm(x.alias),x.badges]));dirAt=Date.now();}}catch(_){}return directory;}
function badgeHtml(list){return (Array.isArray(list)?list:[]).filter(x=>labels[x]).map(x=>'<span title="'+esc(labels[x])+'" style="display:inline-block;margin:2px 4px 2px 0;padding:2px 5px;border-radius:7px;background:#a879f322;color:inherit;font-size:.74rem">'+esc(labels[x])+'</span>').join("");}
function aliasBadges(alias){return badgeHtml(directory.get(norm(alias)));}
async function weekly(){const u=await session();if(!u)return null;const a=await call("weekly");if(uid!==u||!a?.allowed)return null;return a;}
window.GyaLigaRewards=Object.freeze({available,spend,noAds:()=>!!uid&&until>Date.now(),refresh,weekly,getDirectory,badgeHtml,aliasBadges,ownBadges:()=>badgeHtml(earned)});
setTimeout(()=>refresh(true),1000);setInterval(()=>{if(!document.hidden)refresh();},30000);window.addEventListener("online",()=>refresh(true));document.addEventListener("visibilitychange",()=>{if(!document.hidden)refresh(true);});
})();

/* Liga competitiva: piloto autenticado, con rivales de práctica identificados como bots. */
(function(){
"use strict";
const admin="c2bb4da2-24be-4e27-bb50-7060b079bc8a";
const gyaT=(es,en)=>window.GyaPlatformT?.(es,en)??window.gyaT(es,en);
const btn=document.getElementById("bMenuEventosPrueba");
if(!btn||typeof obtenerSupa!=="function")return;
const title=btn.querySelector(".mc-tit"),sub=btn.querySelector(".mc-sub"),original=btn.onclick;
const oldTitle="Liga competitiva online",oldSub="Competí y ascendé";
const testerProfile=()=>{try{return typeof esGonzalo==="function"&&esGonzalo()}catch(_){return false}};
function syncMenu(){const show=true;title.textContent=gyaT(oldTitle,"Online competitive league");sub.textContent=show?((match?.status==="active"||duels.some(x=>x.status==="active"&&!x.reported))?"⚔️ Duelo en curso":(st?.invites?.some(i=>i.incoming&&i.status==="pending")||duels.some(x=>x.incoming&&x.status==="pending"))?"✉️ Tenés una invitación":gyaT(oldSub,"Compete and climb")):oldSub;btn.onclick=show?open:original;return show}
let permitted=false,checking=false,sessionUser=null,panel=null,busy=false,refreshing=false,visible=false,tab="online",rankingView="general",historyView="all",historyLoaded=false,lastBeat=0,lastAuth=0,authKnown=false,authRetrying=false,match=null,st=null,notice="",error="",timer=0,consentDraft=null,consentSettings=false,accessError="",trial=null,picker=null,pickerQuery="",realPicker=null,duels=[],playingId=null;
const css=document.createElement("style");
css.textContent=`
#gyaLigaDialog{box-sizing:border-box;position:fixed;inset:0;margin:auto;width:min(94vw,650px);max-width:94vw;max-height:92dvh;padding:0;border:1px solid #9a78db88;border-radius:24px;background:#1b102d;color:#fff;box-shadow:0 16px 65px #000a;overflow:hidden;z-index:100000;font-family:inherit;text-align:left}
#gyaLigaDialog .lg-history-summary,#gyaLigaDialog .lg-history-filters{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px;margin:10px 0}
#gyaLigaDialog .lg-history-summary>div{background:#ffffff0b;border:1px solid #ffffff15;border-radius:11px;padding:8px 3px;text-align:center}
#gyaLigaDialog .lg-history-summary b,#gyaLigaDialog .lg-history-summary small{display:block}
#gyaLigaDialog .lg-history-filters button{padding:7px 3px;font-size:11px}
#gyaLigaDialog .lg-history-item{display:grid;grid-template-columns:34px minmax(0,1fr) auto;gap:8px;align-items:center;padding:11px 0;border-bottom:1px solid #ffffff15}
#gyaLigaDialog .lg-history-item:last-child{border:0}
#gyaLigaDialog .lg-history-item img{width:34px;height:34px;object-fit:contain;border-radius:7px}
#gyaLigaDialog .lg-history-text,#gyaLigaDialog .lg-history-end{min-width:0;overflow-wrap:anywhere}
#gyaLigaDialog .lg-history-text small,#gyaLigaDialog .lg-history-end small{display:block;font-size:11px}
#gyaLigaDialog .lg-history-end{text-align:right;font-size:12px}
#gyaLigaDialog .lg-history-end.win b{color:#9ce8b7}
#gyaLigaDialog .lg-history-end.loss b{color:#ffb8bf}
#gyaLigaDialog .lg-history-empty{text-align:center;padding:20px 5px 10px}
#gyaLigaDialog .lg-history-empty>span{font-size:40px;display:block;margin-bottom:8px}
#gyaLigaDialog .lg-history-empty button{margin-top:14px;width:100%}
#gyaLigaDialog::backdrop{background:#080410c9}
#gyaLigaDialog *{box-sizing:border-box}
#gyaLigaDialog .lg-body{padding:18px;max-height:91dvh;overflow-y:auto;overscroll-behavior:contain}
#gyaLigaDialog .lg-header{display:flex;align-items:center;justify-content:space-between;gap:12px;margin-bottom:14px}
#gyaLigaDialog h2,#gyaLigaDialog h3,#gyaLigaDialog p{margin:0;color:inherit}
#gyaLigaDialog h2{font-size:clamp(19px,4.5vw,27px);line-height:1.15}
#gyaLigaDialog h3{font-size:16px;margin-bottom:8px}
#gyaLigaDialog small,#gyaLigaDialog .lg-muted{color:#c7badc;font-size:13px;line-height:1.4}
#gyaLigaDialog .lg-section{background:#ffffff0c;border:1px solid #ffffff17;border-radius:16px;padding:14px;margin:10px 0}
#gyaLigaDialog .lg-rank{display:flex;align-items:center;gap:12px}
#gyaLigaDialog .lg-shield{font-size:34px;background:#bd865326;border:1px solid #bd865360;padding:10px;border-radius:14px}
#gyaLigaDialog .lg-progress{height:8px;background:#ffffff22;border-radius:8px;margin:8px 0;overflow:hidden}
#gyaLigaDialog .lg-progress i{display:block;height:100%;background:linear-gradient(90deg,#a879f3,#f2cb77);border-radius:8px}
#gyaLigaDialog .lg-row{display:flex;justify-content:space-between;align-items:center;gap:10px;margin:9px 0;flex-wrap:wrap}
#gyaLigaDialog .lg-tabs{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:4px;margin:12px 0}
#gyaLigaDialog button{cursor:pointer;border:1px solid #ffffff25;border-radius:11px;padding:9px 12px;color:#fff;background:#ffffff12;font:inherit;font-size:13px;font-weight:700;min-height:40px;white-space:normal}
#gyaLigaDialog .lg-tabs>button{display:flex;align-items:center;justify-content:center;text-align:center;min-width:0;padding:9px 2px;font-size:clamp(10px,3vw,13px);letter-spacing:normal}
#gyaLigaDialog .lg-tabs>button{font-size:clamp(10px,2.8vw,13px);overflow-wrap:anywhere}
#gyaLigaDialog .lg-ranking-switch{display:grid;grid-template-columns:1fr 1fr;gap:5px;margin:8px 0}
#gyaLigaDialog .lg-ranking-switch button{min-height:36px;padding:6px}
#gyaLigaDialog .lg-standing{display:grid;grid-template-columns:32px minmax(0,1fr) auto;align-items:center;gap:8px;padding:10px 6px;border-bottom:1px solid #ffffff12}
#gyaLigaDialog .lg-standing:last-child{border-bottom:0}
#gyaLigaDialog .lg-standing>div{min-width:0;overflow-wrap:anywhere}
#gyaLigaDialog .lg-standing .lg-place{font-weight:800;text-align:center;font-size:17px}
#gyaLigaDialog .lg-standing .lg-points{color:#f5d477;white-space:nowrap}
#gyaLigaDialog .lg-standing.lg-self{background:#a879f31a;border-radius:10px}
#gyaLigaDialog .lg-standing small{display:block;font-size:11px}
#gyaLigaDialog .lg-award{display:grid;grid-template-columns:43px 1fr;gap:10px;align-items:center;border-bottom:1px solid #ffffff15;padding:11px 0}
#gyaLigaDialog .lg-award:last-child{border-bottom:0}
#gyaLigaDialog .lg-award>span{font-size:23px;text-align:center}
#gyaLigaDialog .lg-award small{display:block}
#gyaLigaDialog .lg-prize-balance{background:#f5c44712;border:1px solid #f5c44755;padding:10px;border-radius:12px;margin:8px 0}
#gyaLigaDialog .lg-rules{margin-top:12px;color:#c7badc;font-size:12px;line-height:1.4}
#gyaLigaDialog .lg-rules summary{cursor:pointer;font-weight:700}
#gyaLigaDialog .lg-rules p{margin-top:8px}
#gyaLigaDialog button:disabled{opacity:.45;cursor:default}
#gyaLigaDialog .lg-primary,#gyaLigaDialog .lg-active{background:#7045bc;border-color:#a47ae4}
#gyaLigaDialog .lg-opt{display:block;width:100%;text-align:left;margin:7px 0;padding:12px}
#gyaLigaDialog .lg-check{display:flex;align-items:flex-start;gap:10px;cursor:pointer;line-height:1.35}
#gyaLigaDialog .lg-check input{width:20px;height:20px;flex-shrink:0;accent-color:#a77af2}
#gyaLigaDialog .lg-error{color:#ffb6b6;font-size:13px;margin:8px 0}
#gyaLigaDialog .lg-good{color:#a6e9b7;font-size:13px;margin:8px 0}
#gyaLigaDialog .lg-online{color:#a6e9b7}
#gyaLigaDialog .lg-game-search{width:100%;box-sizing:border-box;margin:10px 0;padding:11px 14px;border-radius:12px;border:1px solid rgba(255,255,255,.2);background:rgba(255,255,255,.08);color:#fff;font:inherit;font-size:16px;outline:none;text-transform:none!important;text-align:left!important;letter-spacing:normal!important}
#gyaLigaDialog .lg-game-search:focus{border-color:#ffc928}
#gyaLigaDialog .lg-game-search::placeholder{color:rgba(255,255,255,.55)}
#gyaLigaDialog .lg-game-list{max-height:min(58dvh,520px);overflow-y:auto;display:flex;flex-direction:column;gap:8px;padding:2px;overscroll-behavior:contain}
#gyaLigaDialog .lg-game-item{display:flex;align-items:center;gap:12px;width:100%;text-align:left;background:rgba(255,255,255,.07);border:1px solid #ffc928;border-radius:14px;padding:9px 12px;color:#fff;cursor:pointer;font:inherit;flex-shrink:0}
#gyaLigaDialog .lg-game-item[hidden]{display:none!important}
#gyaLigaDialog .lg-game-item:active{transform:scale(.98)}
#gyaLigaDialog .lg-game-item img{width:42px;height:42px;object-fit:contain;flex:none;border-radius:10px}
#gyaLigaDialog .lg-game-item span{min-width:0;flex:1}
#gyaLigaDialog .lg-game-item b{display:block;font-size:1rem}
#gyaLigaDialog .lg-game-item small{display:block;font-size:.78rem;opacity:.85;line-height:1.25;font-weight:400}
#gyaLigaDialog .lg-game-item em{margin-left:auto;font-style:normal;font-size:.7rem;background:#ffc928;color:#2a1600;border-radius:999px;padding:3px 8px;font-weight:800;white-space:nowrap}
@media(max-width:420px){#gyaLigaDialog .lg-game-item{gap:9px;padding:9px}#gyaLigaDialog .lg-game-item em{font-size:10px;padding:3px 6px}}
@media(max-width:420px){#gyaLigaDialog .lg-body{padding:12px}#gyaLigaDialog .lg-section{padding:11px}}
#gyaLigaDialog .lg-section.lg-online-compact{padding:7px 10px;margin:7px 0;border-radius:11px}
#gyaLigaDialog .lg-online-heading{display:flex;justify-content:space-between;align-items:center;gap:6px;margin:0 0 3px}
#gyaLigaDialog .lg-main-header{gap:6px;margin-bottom:5px}
#gyaLigaDialog .lg-main-header>div{min-width:0}
#gyaLigaDialog .lg-main-header small{display:block;font-size:9px;line-height:1.15;letter-spacing:.04em}
#gyaLigaDialog .lg-main-header h2{font-size:clamp(15px,4.2vw,19px);line-height:1.12;margin:2px 0 0}
#gyaLigaDialog .lg-main-header>button{flex:0 0 34px;width:34px;height:34px;min-height:34px;padding:0;border-radius:9px;font-size:17px}
#gyaLigaDialog .lg-section.lg-rank{padding:6px 9px;margin:5px 0;gap:8px;border-radius:10px}
#gyaLigaDialog .lg-rank .lg-shield{flex:0 0 34px;display:grid;place-items:center;width:34px;height:38px;padding:0;font-size:20px;border-radius:7px}
#gyaLigaDialog .lg-rank h3{font-size:13px;line-height:1.2;margin:0}
#gyaLigaDialog .lg-rank .lg-progress{height:4px;margin:4px 0}
#gyaLigaDialog .lg-rank small{display:block;font-size:10px;line-height:1.25}
#gyaLigaDialog .lg-rank-badges:empty{display:none}
#gyaLigaDialog .lg-rank-badges:not(:empty){margin-top:3px}
#gyaLigaDialog .lg-online-heading h3{font-size:15px;line-height:1.2;margin:0}
#gyaLigaDialog .lg-online-heading button{min-height:24px;padding:2px 7px;border-radius:6px;font-size:10px;line-height:1.2}
#gyaLigaDialog .lg-online-compact>.lg-muted{font-size:11px;line-height:1.25;margin:0}

`;
document.head.append(css);
const esc=v=>String(v??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const tiers=[["Bronce",0,600,"🥉"],["Plata",600,1200,"🥈"],["Oro",1200,1800,"🥇"],["Diamante",1800,2500,"💎"],["Leyenda",2500,2500,"👑"]];
function tier(n){return [...tiers].reverse().find(t=>n>=t[1])||tiers[0]}
function networkError(e){return /failed to fetch|fetch failed|networkerror|network request failed|load failed|sin conexión|network error|timeout|timed out/i.test(String(e?.message||e||""))||/AuthRetryableFetchError|AbortError/.test(String(e?.name||""))||[0,429,502,503,504].includes(e?.status);}
async function readLigaSession(sb){
 for(let attempt=0;;attempt++){
  try{return await window.gyaLigaSession(sb);}
  catch(e){if(attempt>=2||!networkError(e)||navigator.onLine===false)throw e;await delay(600*(attempt+1));}
 }
}
function errorMessage(e){return networkError(e)?gyaT("No pudimos conectar con la liga. Revisá tu conexión y tocá Actualizar.","Could not connect to the league. Check your connection and tap Refresh."):String(e?.message||e||gyaT("No se pudo completar la solicitud.","Could not complete the request."));}
async function rpc(name,op,p={}){
 const sb=window.gyaLigaSb();if(!sb)throw Error("Sin conexión");
 // Retry only read operations: never replay an invitation, result or reward mutation.
 const read=["state","current","ranking","history","access"].includes(op);
 for(let attempt=0;;attempt++){
  try{const r=await sb.rpc(name,{op,p});if(r.error)throw Object.assign(Error(r.error.message||"No se pudo conectar"),{status:r.status,code:r.error.code});return r.data;}
  catch(e){if(!read||attempt>=1||!networkError(e)||navigator.onLine===false)throw e;await delay(700);}
 }
}
const api=(op,p)=>rpc("gya_liga_pilot",op,p),ext=(op,p)=>rpc("gya_liga_extension",op,p),real=(op,p)=>rpc("gya_liga_game",op,p),multi=(op,p)=>rpc("gya_liga_duels",op,p);
function delay(ms){return new Promise(resolve=>setTimeout(resolve,ms))}
 const transportClients=new Map();
 window.GyaLigaTransport={connect(ctx,role,listo,fallo,asignar){
  const prev=transportClients.get(ctx.id);if(prev)prev.end(true);
  let cursor=0,closed=false,polling=false,topic=null,handler=null,queue=Promise.resolve(),interval=null,errors=0;
  const client={connected:true,subscribe(t){topic=t},on(e,fn){if(e==="message")handler=fn},publish(t,payload){
   if(closed)return;let data;try{data=JSON.parse(payload)}catch(_){return}
   const nonce=crypto.randomUUID();queue=queue.catch(()=>{}).then(async()=>{for(let i=0;i<3;i++){try{await multi("send",{id:ctx.id,nonce,payload:data});return}catch(e){if(i===2)throw e;await delay(500*(i+1))}}}).catch(e=>{if(!closed)console.warn("Liga send",e.message)})
  },end(){closed=true;client.connected=false;clearInterval(interval);if(transportClients.get(ctx.id)===client)transportClients.delete(ctx.id)}};
  const poll=async()=>{if(closed||polling||!topic||!handler)return;polling=true;try{const r=await multi("poll",{id:ctx.id,after:cursor});if(closed)return;errors=0;for(const m of r.messages||[]){cursor=Math.max(cursor,Number(m.seq));try{handler(topic,JSON.stringify(m.payload))}catch(e){console.warn("Liga message",e)}}}catch(e){if(++errors===6&&!closed)console.warn("Liga conexión",e.message)}finally{polling=false}};
  transportClients.set(ctx.id,client);asignar(client);Promise.resolve().then(()=>{if(closed)return;listo();interval=setInterval(poll,500);poll()});return client
 }};
 async function launchReal(d){if(busy||playingId===d.id)return;const g=available().find(x=>x[0]===d.game);if(!g){error="Juego no disponible";render();return}
  const alphabet="ABCDEFGHJKLMNPQRSTUVWXYZ23456789";const code=Array.from({length:4},(_,i)=>alphabet[parseInt(d.id.slice(i*2,i*2+2),16)%alphabet.length]).join("");
  const ctx={real:true,id:d.id,game:d.game,host:d.host,alias:d.alias,code,texto:r=>r.status==="finished"?(r.delta>0?"+":"")+r.delta+" puntos · Total "+r.total:r.status==="disputed"?"Los resultados no coinciden. Sin puntos.":r.status==="cancelled"?"Partida cancelada. Sin puntos.":"Resultado enviado. Esperando al rival.",
   resultado:async(score,rival_score,outcome)=>{const r=await multi("report",{id:d.id,score,rival_score,outcome:outcome||(score>rival_score?"win":score<rival_score?"loss":"draw")});if(r?.allowed!==true)throw Error("Sin autorización");if(r.status!=="active")return r;for(let i=0;i<10;i++){await delay(1000);const v=await multi("report",{id:d.id,score,rival_score,outcome:outcome||(score>rival_score?"win":score<rival_score?"loss":"draw")});if(v.status!=="active")return v}return r},
   volver:()=>{playingId=null;try{Extensiones.cerrar()}catch(_){}open()}
  };
  playingId=d.id;close();try{const abierto=await Extensiones.abrirJuego(g[2]);if(!abierto){playingId=null;return;}let tries=0;const wait=setInterval(()=>{const m=window[g[3]];if(++tries>20){clearInterval(wait);playingId=null;error="No se pudo abrir el juego.";open();return}if(!m||typeof(d.game==="tutti"?m.jugarLigaReal:m.duelo)!=="function"||m.listoLiga?.()===false)return;clearInterval(wait);try{if(d.game==="tutti"){if(m.jugarLigaReal(ctx)===false)throw Error("No se abrió Tutti Frutti")}else{Duelo.prepararLigaReal(ctx);m.duelo()}}catch(e){playingId=null;open();error=errorMessage(e);render()}},450)}catch(e){playingId=null;open();error=errorMessage(e);render()}
 }
 // Fictional practice characters; the server retains its three existing difficulty IDs.
 const practiceRoster=[
 ["Fabri_Paysandu",3],["CamiMdeo",8],["Bruno.Salto",13],["Mateo",5],["Luna",9],
 ["Nico",11],["Sofi",26],["Tomi",18],["Mica",17],["Facu",22],
 ["Agus",21],["Valen",20],["Juli",24],["Dani",25],["Santi",16],
 ["Romi",28],["Fran",29],["Cata",30],["Alex",33],["Lu",34]
 ].map(([nombre,avatar],i)=>({id:"practice-"+i,nombre,avatar:"avatar-"+String(avatar).padStart(2,"0"),rival:["mate","pibe","campeon"][i%3]}));
 const bots=Object.fromEntries(practiceRoster.map(r=>[r.id,r]));
 function practiceVisible(now=Date.now()){const start=Math.floor(now/600000)*5%practiceRoster.length;return Array.from({length:10},(_,i)=>practiceRoster[(start+i)%practiceRoster.length]);}
 function practiceLevel(id){return ({mate:gyaT("Bot inicial","Beginner bot"),pibe:gyaT("Bot intermedio","Intermediate bot"),campeon:gyaT("Bot avanzado","Advanced bot")})[id]||gyaT("Bot","Bot");}
const games=[["rosco","El Rosco","rosco-rioplatense","RoscoRioplatense"],["tutti","Tutti Frutti","tutti-frutti","TuttiFrutti"],["palabra","Palabra Secreta","palabra-secreta","PalabraSecreta"],["ahorcado","Ahorcado","ahorcado-rioplatense","AhorcadoRioplatense"],["silabario","Silabario","silabario-rioplatense","SilabarioRioplatense"],["sopa","Sopa Fugaz","sopa-fugaz","SopaFugaz"],["rueda","Rueda de Letras","rueda-de-letras","RuedaDeLetras"],["memoria","Memoria en Giro","memoria-en-giro","MemoriaEnGiro"],["frases","Frases en Giro","frases-en-giro","FrasesEnGiro"],["linea","Línea del tiempo","linea-tiempo","LineaTiempo"],["cien","100 Rioplatenses","cien-rioplatenses","CienRioplatenses"],["pee","Pee vs Poop","batalla-naval-bano","PeeVsPoop"]];
const available=()=>games.filter(g=>{const x=(window.EXTENSIONES||[]).find(x=>x.id===g[2]);return x&&x.estado==="disponible"&&(typeof extensionVisible!=="function"||extensionVisible(x))});
const fold=s=>String(s||"").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"");
function pickerGames(){
 const rows=available().map(g=>{const x=(window.EXTENSIONES||[]).find(x=>x.id===g[2]);return {id:g[0],name:x?.nombre||g[1],desc:x?.descripcion||"",icon:x?.icono||"assets/logo.webp"}});
 if(realPicker)rows.push({id:"quiz",name:"Duelo de preguntas",desc:"5 preguntas · 2 minutos",icon:"logo-duelo-conocimiento.webp"});
 for(const r of rows){const raw=r.name+" "+r.desc;r.name=window.gyaTraducir?.(r.name)||r.name;r.desc=window.gyaTraducir?.(r.desc)||r.desc;r.search=raw+" "+r.name+" "+r.desc;}
 rows.sort((a,b)=>a.name.localeCompare(b.name,window.GYA_IDIOMA==="en"?"en":"es"));
 const tutti=rows.findIndex(g=>g.id==="tutti");if(tutti>=0)rows.splice(1,0,rows.splice(tutti,1)[0]);
 const cien=rows.findIndex(g=>g.id==="cien");if(cien>=0)rows.push(rows.splice(cien,1)[0]);
 return rows;
}
function filterPicker(){const body=panel?.firstElementChild,list=body?.querySelector(".lg-game-list");if(!list)return;let n=0;const q=fold(pickerQuery.trim());list.querySelectorAll(".lg-game-item").forEach(el=>{const ok=fold(el.dataset.search).includes(q);el.hidden=!ok;if(ok)n++});const empty=body.querySelector("#lgGameEmpty");if(empty)empty.hidden=n>0;list.scrollTop=0}
function renderPicker(body){
 const r=realPicker?{nombre:realPicker.alias}:bots[picker],rows=pickerGames(),key=JSON.stringify([picker,realPicker?.uid,busy,error,window.GYA_IDIOMA,rows]);
 if(body.dataset.pickerKey===key&&body.querySelector("#lgGameSearch"))return;
 body.dataset.pickerKey=key;
 body.innerHTML='<div class="lg-header"><div><small>GIRÁ Y ADIVINÁ</small><h2>🏆 Elegí un juego</h2></div><button data-act="cancelpicker" aria-label="Volver">✕</button></div><p class="lg-muted">Desafiá a <b>'+esc(r.nombre)+'</b> en la liga competitiva.</p>'+(error?'<p class="lg-error" role="alert">'+esc(error)+'</p>':'')+'<input id="lgGameSearch" class="lg-game-search" type="search" placeholder="🔍 Buscar juego…" autocomplete="off" enterkeyhint="search" aria-label="Buscar juego" value="'+esc(pickerQuery)+'"><div class="lg-game-list">'+rows.map(g=>'<button type="button" class="lg-game-item" data-act="choosegame" data-id="'+esc(g.id)+'" data-search="'+esc(g.search||g.name+" "+g.desc)+'" '+(busy?"disabled":"")+'><img src="'+esc(g.icon)+'" alt="" loading="lazy"><span><b>'+esc(g.name)+'</b><small>'+esc(g.desc)+'</small></span><em>Competir</em></button>').join("")+'</div><p id="lgGameEmpty" class="lg-muted" style="padding:12px 0" hidden>No encontramos juegos.</p><button data-act="cancelpicker" style="width:100%;margin-top:10px">Cancelar</button>';
 filterPicker();body.scrollTop=0;
}
function launch(gameId,rivalId){action(async()=>{const g=available().find(x=>x[0]===gameId),r=bots[rivalId];if(!g||!r)throw Error("Juego no disponible");const a=await ext("start",{game:gameId,rival:r.rival});if(!a?.allowed||!a.id)throw Error("No se pudo iniciar");const ticket=a.id;const ctx={game:gameId,...r,rival:r.rival,resultado:async(score,rival_score,outcome)=>{const x=await ext("finish",{id:ticket,score,rival_score,outcome});if(!x?.allowed)throw Error("No se pudo guardar");trial=await ext("state");return x},volver:()=>{picker=null;open();}};picker=null;close();const abierto=await Extensiones.abrirJuego(g[2]);if(!abierto)return;let tries=0;const timer=setInterval(()=>{const m=window[g[3]];if(++tries>20){clearInterval(timer);error="No se pudo abrir el juego.";open();return}if(!m||typeof (gameId==="tutti"?m.jugarLiga:m.duelo)!=="function")return;clearInterval(timer);try{if(gameId==="tutti")m.jugarLiga(ctx);else{Duelo.prepararBotLiga(ctx);m.duelo()}}catch(e){error=errorMessage(e);open()}},450)})}
function close(){if(panel?.open)panel.close()}
function restore(){historyView="all";historyLoaded=false;for(const c of transportClients.values())c.end();permitted=false;visible=false;st=null;match=null;consentDraft=null;consentSettings=false;trial=null;picker=null;realPicker=null;duels=[];playingId=null;dismissed=null;if(!syncMenu())close();else render()}
async function auth(force=false){
 if(checking||(!force&&Date.now()-lastAuth<15000))return;
 checking=true;lastAuth=Date.now();try{
 const sb=obtenerSupa();if(!sb)throw Error("Sin conexión con Supabase.");
 const session=await readLigaSession(sb);authKnown=true;
 const uid=session?.user?.id||null;
 if(uid!==sessionUser){sessionUser=uid;accessError="";restore()}
 if(!uid){authRetrying=false;accessError=gyaT("No pudimos conectarte a la liga. Tocá Reintentar.","Could not connect you to the league. Tap Retry.");restore();return}
 let a=await api("access");if(a?.allowed!==true&&panel?.open){let alias="";try{alias=localStorage.getItem("gya_nombre")||""}catch(_){}a=await registerPlayer(window.gyaLigaSb(),alias)}if(a?.allowed!==true){accessError="Entrá a la liga para activar tu perfil competitivo.";restore();return}
 const wasPermitted=permitted;permitted=true;try{window.gyaObjLigaUnido?.()}catch(_){}authRetrying=false;accessError="";syncMenu();if(panel?.open)render();if(!wasPermitted||panel?.open)await refresh(true);window.GyaLigaRewards.refresh(!wasPermitted);if(panel?.open)window.GyaLigaRewards.getDirectory().then(()=>{if(panel?.open)render()})
 }catch(e){
  // A failed request is not a sign-out; retain last confirmed account and match.
  if(networkError(e)){
   authRetrying=true;lastAuth=Date.now()-10000;
   accessError=gyaT("Reconectando con la liga…","Reconnecting to the league…");
   if(panel?.open)render();
  }else{
   authRetrying=false;accessError=gyaT("No pudimos comprobar tu sesión. Probá nuevamente.","Could not verify your session. Please try again.");
   if(!permitted)restore();else if(panel?.open){error=accessError;render();}
  }
 }
 finally{checking=false;syncMenu()}
}
async function registerPlayer(sb,alias){const {data,error}=await sb.rpc("gya_liga_register",{p:{alias}});if(error)throw Error(error.message);return data}
async function signInLiga(){if(checking)return;try{const sb=obtenerSupa();if(!sb)throw Error("Sin conexión");const r=await sb.auth.signInWithOAuth({provider:"google",options:{redirectTo:location.origin+location.pathname}});if(r.error)throw r.error}catch(e){accessError="No se pudo iniciar sesión. Probá de nuevo.";render()}}
function createPanel(){if(panel)return;panel=document.createElement("dialog");panel.id="gyaLigaDialog";panel.setAttribute("aria-label","Liga competitiva online");panel.innerHTML='<div class="lg-body"></div>';document.body.append(panel);panel.addEventListener("click",click);panel.addEventListener("change",change);panel.addEventListener("input",e=>{if(e.target.id==="lgGameSearch"){pickerQuery=e.target.value;filterPicker()}});panel.addEventListener("close",()=>{error="";notice=""});}
function open(){if(!syncMenu())return;if(document.getElementById("extShell")?.hidden)playingId=null;picker=null;realPicker=null;pickerQuery="";consentSettings=false;consentDraft=null;createPanel();if(!panel.open)panel.showModal();render();if(permitted)refresh(true);else auth(true)}

function weekClose(w){
  return w?.ends_at?new Date(w.ends_at).toLocaleDateString(window.GYA_IDIOMA==="en"?"en-US":"es-UY",{timeZone:"America/Montevideo",day:"numeric",month:"long"}):gyaT("el domingo","Sunday");
 }
 function standing(p,weekly,displayPosition=Number(p.position)){
  const pos=displayPosition,medal=({1:"🥇",2:"🥈",3:"🥉"})[pos]||pos+".";
  return '<div class="lg-standing'+(p.self?' lg-self':'')+'"><span class="lg-place" aria-label="'+pos+'">'+medal+'</span><div><b>'+esc(p.alias)+(p.self?gyaT(" · Vos"," · You"):"")+'</b>'+window.GyaLigaRewards.aliasBadges(p.alias)+'<small>'+(weekly?"":tier(Number(p.rating))[0]+" · ")+Number(p.wins||0)+gyaT(" ganadas · "," wins · ")+Number(p.losses||0)+gyaT(" perdidas"," losses")+'</small></div><b class="lg-points">'+Number(weekly?p.points:p.rating)+' pts</b></div>';
 }
 // Exhibition only; never included in official ranking or prize calculations.
 function characterStandings(now=Date.now(),weekly=false){
  const date=Math.floor((now-3*3600000)/86400000),day=Math.max(0,date-Math.floor(Date.UTC(2026,11,7)/86400000));
  const weekday=(date+3)%7;
  return practiceRoster.map((r,i)=>{
   const offset=((day*7+i*11)%23)-11;
   const points=weekly?Math.max(0,160-i*5+weekday*8+offset):Math.max(0,480-i*14+day*8+offset*2);
   return {...r,points};
  }).sort((a,b)=>b.points-a.points||a.id.localeCompare(b.id)).map((r,i)=>({...r,position:i+1}));
 }
 function mergedRankRows(rows,weekly,now=Date.now()){
  return [...(Array.isArray(rows)?rows:[]).map(p=>({p,score:Number(weekly?p.points:p.rating)||0,virtual:false})),...characterStandings(now,weekly).map(p=>({p,score:p.points,virtual:true}))].sort((a,b)=>b.score-a.score||Number(a.virtual)-Number(b.virtual));
 }
 function renderMergedRanking(rows,weekly){
  return mergedRankRows(rows,weekly).map(({p,virtual},i)=>{
   const pos=i+1,medal=({1:"🥇",2:"🥈",3:"🥉"})[pos]||pos+".";
   return virtual?'<div class="lg-standing"><span class="lg-place" aria-label="'+pos+'">'+medal+'</span><div style="display:flex;align-items:center;gap:7px;min-width:0;flex-wrap:wrap"><img src="assets/avatars/'+esc(p.avatar)+'.webp" alt="" style="width:28px;height:28px;border-radius:50%;object-fit:cover"><b>'+esc(p.nombre)+'</b><small class="lg-muted" aria-label="'+gyaT("Rival virtual","Virtual opponent")+'" title="'+gyaT("Rival virtual","Virtual opponent")+'">◆</small></div><b class="lg-points">'+p.points+' pts</b></div>':standing(p,weekly,pos);
  }).join("");
 }
 function renderRanking(){
  const weekly=rankingView==="weekly",w=st?.weekly,rows=weekly?w?.ranking:st?.ranking;
  return '<div class="lg-ranking-switch">'+[["general",gyaT("General","Overall")],["weekly",gyaT("Semanal","Weekly")]].map(([id,label])=>'<button data-act="rankingview" data-view="'+id+'" aria-pressed="'+(rankingView===id)+'" class="'+(rankingView===id?"lg-active":"")+'">'+label+'</button>').join("")+'</div><section class="lg-section"><div class="lg-row"><h3>🏆 '+(weekly?gyaT("Ranking semanal","Weekly leaderboard"):gyaT("Ranking general","Overall leaderboard"))+'</h3><button data-act="refresh" '+(busy?"disabled":"")+'>'+gyaT("Actualizar","Refresh")+'</button></div>'+(weekly?'<small>'+gyaT("Cierre: 00:00 del ","Closes at midnight on ")+esc(weekClose(w))+gyaT(" (Uruguay)"," (Uruguay)")+'</small>':"")+(!Array.isArray(rows)?'<p class="lg-muted">'+gyaT("Cargando clasificación…","Loading leaderboard…")+'</p>':"")+renderMergedRanking(rows,weekly)+'</section>';
 }
 function renderPrizes(w){
  const bonus=window.GyaLigaRewards.available();
  const awards=(w?.awards||[]).map(a=>'<div class="lg-row"><b>'+esc(a.week)+' · '+Number(a.place)+gyaT(".º puesto"," place")+'</b><small>'+Number(a.credits)+gyaT(" vidas compartidas"," shared lives")+(a.ad_days?' · '+Number(a.ad_days)+gyaT(" días sin anuncios"," ad-free days"):"")+'</small></div>').join("");
  const champs=(w?.champions||[]).map(a=>'<div class="lg-row"><b>👑 '+esc(a.alias)+'</b><small>'+gyaT("Semana ","Week ")+esc(a.week)+'</small></div>').join("");
  const prizes=[["🥇",gyaT("1.º puesto","1st place"),50,7],["🥈",gyaT("2.º puesto","2nd place"),30,3],["🥉",gyaT("3.º puesto","3rd place"),15,1],["🎖️",gyaT("4.º al 10.º","4th–10th"),5,0]];
  return '<section class="lg-section"><h3>🎁 '+gyaT("Premios semanales","Weekly prizes")+'</h3><small>'+gyaT("Cierre: 00:00 del ","Closes at midnight on ")+esc(weekClose(w))+' (Uruguay)</small><div class="lg-prize-balance"><b>❤️⚡ '+gyaT("Saldo compartido: ","Shared balance: ")+bonus+'</b><small style="display:block">'+gyaT("Juego principal y extensiones","Main game and extensions")+'</small></div>'+prizes.map(([icon,label,lives,days])=>'<div class="lg-award"><span>'+icon+'</span><div><b>'+label+'</b><small>❤️⚡ '+lives+gyaT(" vidas compartidas"," shared lives")+(days?' · '+days+(days===1?gyaT(" día sin anuncios"," ad-free day"):gyaT(" días sin anuncios"," ad-free days")):"")+'</small></div></div>').join("")+'<details class="lg-rules"><summary>'+gyaT("Cómo clasificar y desempates","Eligibility and tie-breaks")+'</summary><p>'+gyaT("De lunes a domingo. Participan resultados competitivos confirmados entre jugadores con perfil visible, al menos una victoria y puntos positivos. Desempate: victorias, menos derrotas y primera victoria. Los desafíos automáticos no cuentan. El ranking general no se reinicia.","Monday to Sunday. Confirmed competitive results between visible players with at least one win and positive points qualify. Tie-breaks: wins, fewer losses and first win. Automatic challenges do not count. Overall ranking never resets.")+'</p></details></section>'+(awards?'<section class="lg-section"><h3>'+gyaT("Mis premios","My prizes")+'</h3>'+awards+'</section>':"")+(champs?'<section class="lg-section"><h3>'+gyaT("Campeones anteriores","Past champions")+'</h3>'+champs+'</section>':"");
 }
function render(){
 if(!panel?.open)return;
 const body=panel.firstElementChild;if(permitted&&(realPicker||(picker&&bots[picker]))&&match?.status!=="active"){renderPicker(body);return}delete body.dataset.pickerKey;if(!permitted){body.innerHTML='<div class="lg-header"><h2>🏆 Liga competitiva online</h2><button data-act="close" aria-label="Cerrar">✕</button></div><section class="lg-section"><p class="lg-muted">'+esc(accessError||"Comprobando tu acceso…")+'</p>'+""+'<button data-act="retry" style="margin-top:12px">Reintentar conexión</button></section>';return}const me=st?.me||{},n=Number(me.rating)||0,t=tier(n),prog=t[2]===t[1]?100:Math.max(0,Math.min(100,(n-t[1])*100/(t[2]-t[1])));
 let html='<div class="lg-header lg-main-header"><div><small>GIRÁ Y ADIVINÁ</small><h2>🏆 Liga competitiva online</h2></div><button data-act="close" aria-label="Cerrar">✕</button></div>';
 html+='<section class="lg-section lg-rank"><span class="lg-shield">'+t[3]+'</span><div style="flex:1;min-width:0"><h3>'+t[0]+' · '+n+' puntos</h3><div class="lg-progress"><i style="width:'+prog+'%"></i></div><small>'+ (t[0]==="Leyenda"?"Categoría máxima":(t[2]-n)+" puntos para ascender")+' · '+(me.wins||0)+' ganadas · '+(me.losses||0)+' perdidas · Ranking competitivo</small><div class="lg-rank-badges">'+window.GyaLigaRewards.ownBadges()+'</div></div></section>';

 if(authRetrying)html+='<small class="lg-muted" role="status">'+gyaT("Reconectando…","Reconnecting…")+'</small>';
 if(error)html+='<div class="lg-row"><p class="lg-error" role="alert">'+esc(error)+'</p><button data-act="refresh">'+gyaT("Reintentar","Retry")+'</button></div>';if(notice)html+='<p class="lg-good" role="status">'+esc(notice)+'</p>';

 if(match&&match.id!==dismissed){html+=renderRealMatch(match);if(match.status==="active"){body.innerHTML=html;return}}
 if(st&&(st.me?.consent_decided!==true||consentSettings)){html+='<section class="lg-section"><h3>¿Aceptás estar visible online?</h3><p class="lg-muted">Otros jugadores de la liga podrán encontrarte, ver cuándo estás conectado e invitarte a competir online. También podrán agregarse como amigos desde Social e invitarse a jugar partidas fuera de la liga. Podés cambiar tu decisión de visibilidad en cualquier momento.</p><label class="lg-check" style="margin:12px 0"><input type="checkbox" id="lgConsent" '+((consentDraft??visible)?"checked ":"")+(busy?"disabled":"")+'><span>Acepto aparecer online y recibir invitaciones.</span></label><div class="lg-row"><button class="lg-primary" data-act="consentaccept" '+(busy||!(consentDraft??visible)?"disabled":"")+'>'+gyaT("Aceptar","Accept")+'</button><button data-act="consentdecline" '+(busy?"disabled":"")+'>No, prefiero estar invisible</button></div></section>'}
 
 html+='<div class="lg-tabs">'+[["online",gyaT("En línea","Online")],["rank",gyaT("Categorías","Tiers")],["ranking","Ranking"],["history",gyaT("Historial","History")]].map(([id,label])=>'<button data-act="tab" data-tab="'+id+'" class="'+(tab===id?"lg-active":"")+'">'+label+'</button>').join("")+'</div>';
 if(tab==="online"){
 const online=st?.online||[];
 html+='<section class="lg-section lg-online-compact"><div class="lg-online-heading"><h3>🟢 '+gyaT("Rivales online","Online opponents")+'</h3>'+(testerProfile()?'<button data-act="refresh" '+(busy?"disabled":"")+'>'+gyaT("Actualizar","Refresh")+'</button>':"")+'</div>';
 if(st&&!visible)html+='<p class="lg-muted">Activá la visibilidad para recibir desafíos de otros jugadores.</p>';
 if(visible)online.forEach(o=>{const unavailable=busy||match?.status==="active"||hasExtension();html+='<div class="lg-row"><div><b>'+esc(o.alias)+'</b><br>'+window.GyaLigaRewards.aliasBadges(o.alias)+'<small class="'+(unavailable?"":"lg-online")+'">'+(unavailable?gyaT("● No disponible","● Unavailable"):gyaT("● Disponible","● Available"))+'</small></div><button class="lg-primary" data-act="invite" data-id="'+esc(o.uid)+'" '+(unavailable?"disabled":"")+'>'+gyaT("Invitar","Invite")+'</button></div>';});
 if(permitted)practiceVisible().forEach(r=>{const unavailable=busy||match?.status==="active"||hasExtension();html+='<div class="lg-row"><div style="display:flex;align-items:center;gap:10px"><img src="assets/avatars/'+esc(r.avatar)+'.webp" alt="" style="width:40px;height:40px;object-fit:cover;border-radius:50%;border:2px solid #a47ae4"><div><b>'+esc(r.nombre)+'</b><br><small class="'+(unavailable?"":"lg-online")+'">'+(unavailable?gyaT("● No disponible","● Unavailable"):gyaT("● Disponible","● Available"))+'</small></div></div><button class="lg-primary" data-act="bot" data-id="'+esc(r.id)+'" '+(unavailable?"disabled":"")+'>'+gyaT("Jugar","Play")+'</button></div>';});
 html+='</section>';html+=renderExtensionDuels();
 const invites=(st?.invites||[]).filter(i=>i.status==="pending");if(invites.length){html+='<section class="lg-section"><h3>'+gyaT("Invitaciones","Invitations")+'</h3>';invites.forEach(i=>{const status={pending:"Pendiente",accepted:"Aceptada",declined:"Rechazada",cancelled:"Cancelada"}[i.status]||"";html+='<div class="lg-row"><div><b>'+esc(i.alias)+'</b><br><small>'+(i.incoming?"Recibida":"Enviada")+' · '+status+'</small></div>';if(i.incoming&&i.status==="pending")html+='<div><button class="lg-primary" data-act="accepted" data-id="'+esc(i.id)+'" '+(busy?"disabled":"")+'>'+gyaT("Aceptar","Accept")+'</button> <button data-act="declined" data-id="'+esc(i.id)+'" '+(busy?"disabled":"")+'>Rechazar</button></div>';html+='</div>'});
 html+='</section>';}html+='<p class="lg-muted">Elegí un rival y cualquiera de los juegos. Victoria +25, derrota hasta −15, empate 0. Los resultados de extensiones se confirman entre ambas cuentas. Ranking competitivo.</p>';
 }else if(tab==="rank"){html+='<section class="lg-section"><h3>Camino a Leyenda</h3>'+tiers.map(x=>'<div class="lg-row"><b>'+x[3]+' '+x[0]+(x[0]===t[0]?" · Tu categoría":"")+'</b><small>'+x[1]+' puntos'+(x[0]==="Leyenda"?" o más":"")+'</small></div>').join("")+'</section>';}
 else if(tab==="ranking"){html+=renderRanking();}
 else if(tab==="prizes"){html+=renderPrizes(st?.weekly);}
 else{html+=renderHistory();}
 if(st?.me?.consent_decided===true&&!consentSettings)html+='<div class="lg-row" style="justify-content:center;margin:18px 0 0"><button data-act="privacy" aria-label="Configurar privacidad">⚙ Privacidad</button></div>';
 const scroll=body.scrollTop;body.innerHTML=html;body.scrollTop=scroll;
}
let dismissed=null;
 function renderRealMatch(m){
  if(m.status==="active"){
   const q=m.question,remaining=Math.max(0,Number(m.remaining)||0);
   return '<section class="lg-section"><div class="lg-row"><h3>⚔️ Duelo de preguntas</h3><b>'+Math.floor(remaining/60)+':'+String(remaining%60).padStart(2,"0")+'</b></div><p>Contra <b>'+esc(m.opponent)+'</b></p><p class="lg-muted">Vos: '+Number(m.answered)+'/'+Number(m.total)+' · Rival: '+Number(m.opponent_answered)+'/'+Number(m.total)+' · Aciertos propios: '+Number(m.score)+'</p><div class="lg-progress"><i style="width:'+(100*Number(m.answered)/Math.max(1,Number(m.total)))+'%"></i></div>'+(q?'<h3 style="margin-top:14px">'+esc(q.text)+'</h3>'+((Array.isArray(q.options)?q.options:[]).map((v,i)=>'<button class="lg-opt" data-act="answer" data-id="'+esc(m.id)+'" data-question="'+esc(q.id)+'" data-choice="'+i+'" '+(busy?"disabled":"")+'>'+esc(v)+'</button>').join("")):'<p class="lg-muted">Terminaste. Esperando al rival…</p>')+'<p class="lg-muted">Las respuestas y los puntos se validan en el servidor. Podés cerrar y volver antes de que termine el tiempo.</p></section>';
  }
  const label=m.status==="cancelled"?"Partida cancelada":({you:"¡Ganaste!",other:"Perdiste",draw:"Empate"}[m.winner]||"Partida terminada");
  return '<section class="lg-section"><h3>'+label+'</h3><p>Vos '+Number(m.score)+' – '+Number(m.opponent_score)+' '+esc(m.opponent)+'</p><p><b>'+(m.delta>0?"+":"")+Number(m.delta||0)+' puntos competitivos</b></p><button class="lg-primary" data-act="dismiss" style="margin-top:10px">Continuar</button></section>';
 }
 function gameName(id){return games.find(g=>g[0]===id)?.[1]||"Duelo de preguntas"}
 function hasExtension(){return duels.some(d=>["active","pending"].includes(d.status))}
 function renderExtensionDuels(){const ds=duels.filter(d=>["pending","active"].includes(d.status));if(!ds.length)return "";return '<section class="lg-section"><h3>⚔️ Desafíos de juegos</h3>'+ds.map(d=>'<div class="lg-row"><div><b>'+esc(gameName(d.game))+'</b><br><small>'+esc(d.alias)+' · '+(d.status==="pending"?(d.incoming?"Recibida":"Enviada"):(d.reported?"Esperando confirmación":"Partida disponible"))+'</small></div><div>'+(d.status==="pending"&&d.incoming?'<button class="lg-primary" data-act="multiaccept" data-id="'+esc(d.id)+'">'+gyaT("Aceptar","Accept")+'</button> <button data-act="multidecline" data-id="'+esc(d.id)+'">Rechazar</button>':d.status==="active"&&!d.reported?'<button class="lg-primary" data-act="multienter" data-id="'+esc(d.id)+'">Entrar al juego</button> <button data-act="multicancel" data-id="'+esc(d.id)+'">Cancelar</button>':d.status==="pending"?'<button data-act="multicancel" data-id="'+esc(d.id)+'">Cancelar</button>':"")+'</div></div>').join("")+'</section>'}
 function renderHistory(){
  const tr=(a,b)=>gyaT(a,b), outcomes={win:tr("Victoria","Win"),loss:tr("Derrota","Loss"),draw:tr("Empate","Draw"),cancelled:tr("Cancelada","Cancelled"),disputed:tr("Sin confirmar","Unconfirmed")};
  const date=x=>x.finished_at||x.created_at||x.played_at||null;
  const result=(x,out)=>x.status==="cancelled"?"cancelled":x.status==="disputed"?"disputed":out;
  const entries=[
   ...(st?.history||[]).map(x=>({kind:"competitive",game:"Duelo de preguntas",icon:"logo-duelo-conocimiento.webp",rival:x.opponent,score:x.score,other:x.opponent_score,outcome:result(x,{you:"win",other:"loss",draw:"draw"}[x.winner]),delta:x.delta,date:date(x)})),
   ...duels.filter(x=>["finished","disputed","cancelled"].includes(x.status)).map(x=>({kind:"competitive",game:gameName(x.game),icon:gameIcon(x.game),rival:x.alias,score:x.score,other:x.opponent_score,outcome:result(x,x.outcome),delta:x.delta,date:date(x)})),
   ...(trial?.history||[]).map(x=>({kind:"practice",game:gameName(x.game),icon:gameIcon(x.game),rival:practiceLevel(x.rival),score:x.score,other:x.rival_score,outcome:x.outcome,delta:x.delta,date:date(x)}))
  ].sort((a,b)=>(Date.parse(b.date)||0)-(Date.parse(a.date)||0));
  const counts=["win","loss","draw"].map(k=>entries.filter(x=>x.kind==="competitive"&&x.outcome===k).length);
  const filter=[["all",tr("Todas","All")],["competitive",tr("Competitivas","Competitive")],["practice","◆"]];
  const rows=entries.filter(x=>historyView==="all"||x.kind===historyView);
  const fmt=d=>{if(!d||!Number.isFinite(Date.parse(d)))return "";return new Date(d).toLocaleDateString(window.GYA_IDIOMA==="en"?"en-US":"es-UY",{timeZone:"America/Montevideo",day:"numeric",month:"short",year:"numeric"});};
  const summary='<div class="lg-history-summary">'+[[counts[0],tr("Ganadas","Wins")],[counts[1],tr("Perdidas","Losses")],[counts[2],tr("Empates","Draws")]].map(([n,label])=>'<div><b>'+n+'</b><small>'+label+'</small></div>').join("")+'</div>';
  const items=rows.map(x=>{
   const dateLabel=fmt(x.date),score=Number.isFinite(Number(x.score))&&x.score!=null&&Number.isFinite(Number(x.other))&&x.other!=null?Number(x.score)+" – "+Number(x.other):"",delta=Number(x.delta)||0;
   const cls=x.outcome==="win"?"win":x.outcome==="loss"?"loss":"neutral",badge={win:"🏆",loss:"✕",draw:"🤝",cancelled:"–",disputed:"!"}[x.outcome]||"•";
   return '<article class="lg-history-item"><img src="'+esc(x.icon)+'" alt=""><div class="lg-history-text"><b>'+esc(window.gyaTraducir?.(x.game)||x.game)+'</b><small>'+esc(x.rival||tr("Rival","Opponent"))+' · '+(x.kind==="practice"?'<span title="'+tr("Partida contra un rival virtual","Match against a virtual opponent")+'" aria-label="'+tr("Partida contra un rival virtual","Match against a virtual opponent")+'">◆</span>':tr("Competitiva","Competitive"))+'</small><small>'+esc([score,dateLabel].filter(Boolean).join(" · "))+'</small></div><div class="lg-history-end '+cls+'"><b>'+badge+' '+esc(outcomes[x.outcome]||tr("Finalizada","Finished"))+'</b><small>'+((delta>0?"+":"")+delta)+' '+(x.kind==="practice"?'<span title="'+tr("Puntos no competitivos","Non-competitive points")+'" aria-label="'+tr("Puntos no competitivos","Non-competitive points")+'">pts ◆</span>':"pts")+'</small></div></article>';
  }).join("");
  const empty='<div class="lg-history-empty"><span aria-hidden="true">🎮</span><h3>'+ (entries.length?tr("No hay partidas de este tipo","No games of this type"):tr("Tu historia empieza acá","Your story starts here"))+'</h3><p class="lg-muted">'+(entries.length?tr("Elegí otra categoría o jugá una partida.","Choose another category or play a game."):tr("Jugá tu primera partida y acá vas a ver tus resultados, rivales y puntos.","Play your first match to see your results, opponents and points here."))+'</p><button class="lg-primary" data-act="tab" data-tab="online">'+tr("Buscar rival","Find opponent")+'</button></div>';
  return '<section class="lg-section"><div class="lg-row"><h3>📋 '+tr("Historial de partidas","Match history")+'</h3><button data-act="refresh">'+tr("Actualizar","Refresh")+'</button></div>'+summary+'<div class="lg-history-filters">'+filter.map(([id,label])=>'<button data-act="historyview" data-view="'+id+'"'+(id==="practice"?' title="'+tr("Partidas contra rivales virtuales","Matches against virtual opponents")+'" aria-label="'+tr("Partidas contra rivales virtuales","Matches against virtual opponents")+'"':"")+' class="'+(historyView===id?"lg-active":"")+'" aria-pressed="'+(historyView===id)+'">'+label+'</button>').join("")+'</div>'+ (historyLoaded?items||empty:'<p class="lg-muted" role="status">'+tr("Cargando historial…","Loading history…")+'</p>')+'</section>'+(historyLoaded&&!entries.length&&historyView!=="competitive"?renderHistoryExamples():"");
 }
 function renderHistoryExamples(){
  const tr=(a,b)=>gyaT(a,b);
  const samples=[["rosco",0,1,18,15],["tutti",2,3,75,60],["pee",4,5,5,3]];
  const rows=samples.map(([id,a,b,score,other])=>{
   const first=practiceRoster[a],second=practiceRoster[b];if(!first||!second)return "";
   return '<article class="lg-history-item"><img src="'+esc(gameIcon(id))+'" alt=""><div class="lg-history-text"><b>'+esc(window.gyaTraducir?.(gameName(id))||gameName(id))+'</b><small>'+esc(first.nombre)+' ◆ vs '+esc(second.nombre)+' ◆</small><small>'+tr("Marcador","Score")+' · '+score+' – '+other+'</small></div><div class="lg-history-end win"><b>🏆 '+esc(first.nombre)+'</b><small>'+tr("Ganador","Winner")+'</small></div></article>';
  }).join("");
  return '<section class="lg-section" aria-label="'+tr("Ejemplos simulados","Simulated examples")+'"><h3>🎮 '+tr("Ejemplos de partidas","Example matches")+'</h3><p class="lg-muted">'+tr("Simulación · No suma puntos.","Simulation · No points awarded.")+'</p>'+rows+'</section>';
 }
 function gameIcon(id){const g=games.find(g=>g[0]===id),ext=(window.EXTENSIONES||[]).find(e=>e.id===g?.[2]);return ext?.icono||"assets/logo.webp";}
 function setMatch(x){if(x?.allowed!==true)throw Error("No se pudo consultar la partida competitiva.");match=x.match||null;if(match?.status==="active"){picker=null;realPicker=null;}syncMenu()}

async function refresh(force=false){if(!permitted||busy||refreshing)return;refreshing=true;try{
 if((visible||force)&&!document.hidden&&Date.now()-lastBeat>25000){await api("heartbeat");lastBeat=Date.now()}
 const uid=sessionUser;const current=await real("current");if(uid!==sessionUser||!permitted)return;setMatch(current);
 const mx=await multi("state");if(uid!==sessionUser||!permitted)return;if(mx?.allowed){duels=mx.matches||[];if(playingId&&!duels.some(d=>d.id===playingId&&d.status==="active"))playingId=null;}
 const s=await api("state");if(uid!==sessionUser||!permitted)return;if(!s?.allowed){restore();return}visible=!!s.me?.visible;const history=st?.history||[],ranking=st?.ranking,weekly=st?.weekly;st={...s,history,ranking,weekly};
 if(panel?.open&&(tab==="ranking"||tab==="prizes")){if(tab==="ranking"){const rankData=await api("ranking");if(uid!==sessionUser||!permitted)return;if(rankData?.allowed)st.ranking=rankData.ranking||[];}try{const w=await window.GyaLigaRewards.weekly();if(uid!==sessionUser||!permitted)return;if(w)st.weekly=w;await window.GyaLigaRewards.getDirectory();}catch(_){}}
 if(panel?.open&&tab==="history"){const h=await real("history");if(uid!==sessionUser||!permitted)return;if(h?.allowed)st.history=h.history||[]}
 if(panel?.open){const t=await ext("state");if(uid!==sessionUser||!permitted)return;trial=t?.allowed?t:null;if(tab==="history")historyLoaded=true;}
 syncMenu();
 error="";render();
 }catch(e){error=errorMessage(e);render()}finally{refreshing=false}}
async function action(fn){if(busy||!permitted)return;busy=true;error="";notice="";render();try{await fn()}catch(e){error=errorMessage(e)}finally{busy=false;render();if(!error)refresh(true)}}
function change(e){if(e.target.id!=="lgConsent")return;consentDraft=e.target.checked;render()}
function confirmConsent(v){action(async()=>{const r=await api("consent",{visible:v});if(!r?.ok)throw Error("No se pudo guardar la decisión.");visible=v;lastBeat=Date.now();if(st){st.me={...st.me,visible:v,consent_decided:true};if(!v){st.online=[];st.invites=[]}}consentSettings=false;consentDraft=null;notice="";if(panel?.firstElementChild)panel.firstElementChild.scrollTop=0})}
function click(e){const b=e.target.closest("button[data-act]");if(!b||!panel?.contains(b))return;const a=b.dataset.act;if(a==="close"){close();return}if(a==="retry"){auth(true);return}if(a==="signin"){signInLiga();return}if(!permitted)return;if(a==="privacy"){consentDraft=visible;consentSettings=true;render();panel.firstElementChild.scrollTop=0;return}if(a==="consentaccept"){if(consentDraft??visible)confirmConsent(true);return}if(a==="consentdecline"){confirmConsent(false);return}if(a==="tab"){tab=b.dataset.tab;if(tab==="ranking")rankingView="general";if(tab==="history")historyView="all";render();panel.firstElementChild.scrollTop=0;refresh(true);return}if(a==="historyview"){historyView=["all","competitive","practice"].includes(b.dataset.view)?b.dataset.view:"all";render();return}if(a==="rankingview"){rankingView=b.dataset.view==="weekly"?"weekly":"general";render();return}if(a==="refresh"){refresh(true);return}if(a==="dismiss"){dismissed=match?.id;render();return}if(a==="answer"){if(match?.status!=="active"||match.id!==b.dataset.id||String(match.question?.id)!==b.dataset.question)return;const id=b.dataset.id,question=Number(b.dataset.question),choice=Number(b.dataset.choice);action(async()=>{setMatch(await real("answer",{id,question,choice}))});return}if(a==="bot"){if(!permitted||match?.status==="active"||hasExtension())return;picker=b.dataset.id;realPicker=null;pickerQuery="";error="";render();panel.firstElementChild.scrollTop=0;return}if(a==="cancelpicker"){if(busy)return;picker=null;realPicker=null;pickerQuery="";render();return}if(a==="choosegame"&&realPicker){const r=realPicker,id=b.dataset.id;action(async()=>{const v=id==="quiz"?await api("invite",{uid:r.uid}):await multi("invite",{uid:r.uid,game:id});if(!v?.ok)throw Error("No se pudo invitar");realPicker=null;notice="Invitación enviada a "+r.alias+".";});return}if(a==="choosegame"&&picker){launch(b.dataset.id,picker);return}if(a==="invite"){if(match?.status==="active"||hasExtension())return;const r=st?.online?.find(o=>o.uid===b.dataset.id);if(!r)return;realPicker=r;picker=null;pickerQuery="";error="";render();return}if(a==="multiaccept"||a==="multidecline"){const id=b.dataset.id;action(async()=>{const r=await multi("respond",{id,response:a==="multiaccept"?"accepted":"declined"});if(!r?.ok)throw Error("No se pudo responder.");notice=a==="multiaccept"?"Invitación aceptada. Entrá al juego.":"Invitación rechazada.";});return}if(a==="multienter"){const d=duels.find(x=>x.id===b.dataset.id&&x.status==="active"&&!x.reported);if(d)launchReal(d);return}if(a==="multicancel"){const id=b.dataset.id;action(async()=>{const r=await multi("cancel",{id});if(r.status==="cancelled"){transportClients.get(id)?.end();if(playingId===id)playingId=null;notice="Partida cancelada."}else notice="La partida ya tiene un resultado enviado.";});return}if(a==="accepted"){if(match?.status==="active"||hasExtension())return;action(async()=>{const r=await api("respond",{id:b.dataset.id,response:"accepted"});if(!r?.ok)throw Error("No se pudo aceptar.");picker=null;setMatch(await real("current"));notice="Invitación aceptada."});return}if(a==="declined")action(async()=>{await api("respond",{id:b.dataset.id,response:"declined"});notice="Invitación rechazada."})}

async function tick(){syncMenu();await auth();if(!permitted)return;if(panel?.open||visible||match?.status==="active"||hasExtension())await refresh()}
document.addEventListener("gya-idioma",()=>{syncMenu();if(panel?.open){delete panel.firstElementChild.dataset.pickerKey;render();}});
setInterval(tick,3000);document.addEventListener("visibilitychange",()=>{if(!document.hidden){auth(true).then(()=>refresh(true))}});window.addEventListener("focus",()=>{syncMenu();auth(true)});window.addEventListener("online",()=>{if(panel?.open||authRetrying){auth(true).then(()=>refresh(true));}});syncMenu();auth(true);
})();