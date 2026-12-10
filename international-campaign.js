/* International campaigns: explicit URL wins; saved language is not changed. */
(function(){
"use strict";
const q=new URLSearchParams(location.search);
const campaigns={ru:{egg:{path:"agarrame-un-huevo.html",title:"Лови яйцо!"}}};
const lang=q.get("lang"),game=q.get("game"),ref=q.get("ref");
const config=campaigns[lang]?.[game];
if(!config||!ref||!/^[-a-zA-Z0-9_]{1,32}$/.test(ref))return;
const isGame=/\/agarrame-un-huevo\.html$/i.test(location.pathname);
const storageKey="gya_campaign_v1_"+lang+"_"+game+"_"+ref;
let state={};try{state=JSON.parse(localStorage.getItem(storageKey)||"{}")||{};}catch(_){}
if(!state.id)state.id=globalThis.crypto?.randomUUID?.()||Date.now().toString(36)+Math.random().toString(36).slice(2);
let campaignClient=null;
async function track(stage){
 if(!["visit","registration","entry","game","play"].includes(stage))return;
 state[stage]??=Date.now();
 try{localStorage.setItem(storageKey,JSON.stringify(state));}catch(_){}
 // Use the application's existing database client, never a separate credential.
 try{
  const db=typeof obtenerSupa==="function"?obtenerSupa():campaignClient?.();
  if(!db)return;
  const rows=["visit","registration","entry","game","play"].filter(k=>state[k]&&!state["sent_"+k]).map(k=>({grupo:"international_campaign",apodo:lang+"_"+game+"_"+ref+"_"+state.id+"_"+k,monedas_totales:0,ciudades_ganadas:0,mejor_racha:0,logros:0,estado_juego:{stage:k,lang,game,ref,visitor:state.id,t:state[k]},actualizado_en:new Date(state[k]).toISOString()}));
  if(!rows.length)return;
  const result=await db.from("gya_ranking").upsert(rows,{onConflict:"grupo,apodo",ignoreDuplicates:true});
  if(!result.error){for(const row of rows)state["sent_"+row.estado_juego.stage]=true;try{localStorage.setItem(storageKey,JSON.stringify(state));}catch(_){}}
 }catch(_){}
}
async function open(){await Promise.race([track("entry"),new Promise(r=>setTimeout(r,1200))]);const u=new URL(config.path,location.origin);u.searchParams.set("lang",lang);u.searchParams.set("game",game);u.searchParams.set("ref",ref);location.assign(u.href);}
function start(hasProfile,showRegister){
 if(isGame)return false;
 track("visit");
 if(hasProfile){open();return true;}
 document.documentElement.dataset.gyaCampaign=lang;
 window.gyaCambiarIdioma?.("es",false);
 document.documentElement.lang=lang;
 showRegister(async()=>{await Promise.race([track("registration"),new Promise(r=>setTimeout(r,1000))]);open();});
 const host=document.getElementById("perfilVitrina");
 if(host){host.hidden=false;host.replaceChildren();const img=document.createElement("img");img.src="logo-agarrame-un-huevo-v2.png";img.alt=config.title;img.style.cssText="width:min(170px,42vw);max-height:24vh;object-fit:contain";const h=document.createElement("h2");h.textContent=config.title;const p=document.createElement("p");p.textContent="Собери миллион яиц! Создай игрока и начни своё приключение.";host.append(img,h,p);}
 const choices=document.getElementById("perfilIdiomas");if(choices)choices.style.display="none";
 return true;
}
window.GyaCampaign={active:true,lang,game,ref,start,track,open,bindClient(fn){campaignClient=fn;if(isGame)void track("game");}};
if(isGame)track("game");
})();
