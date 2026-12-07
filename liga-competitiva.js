/* Liga competitiva: piloto autenticado, con rivales de práctica identificados como bots. */
(function(){
"use strict";
const admin="c2bb4da2-24be-4e27-bb50-7060b079bc8a";
const btn=document.getElementById("bMenuEventosPrueba");
if(!btn||typeof obtenerSupa!=="function")return;
const title=btn.querySelector(".mc-tit"),sub=btn.querySelector(".mc-sub"),original=btn.onclick;
const oldTitle="Eventos",oldSub="Volvé cada día por algo nuevo";
const testerProfile=()=>{try{return typeof esGonzalo==="function"&&esGonzalo()}catch(_){return false}};
function syncMenu(){const show=testerProfile()||sessionUser===admin;title.textContent=show?"Liga competitiva online":oldTitle;sub.textContent=show?"Competí y ascendé · PRUEBA":oldSub;btn.onclick=show?open:original;return show}
let permitted=false,checking=false,sessionUser=null,panel=null,busy=false,refreshing=false,visible=false,tab="online",lastBeat=0,lastAuth=0,match=null,st=null,notice="",error="",timer=0,consentDraft=null,consentSettings=false,accessError="";
const css=document.createElement("style");
css.textContent=`
#gyaLigaDialog{box-sizing:border-box;position:fixed;inset:0;margin:auto;width:min(94vw,650px);max-width:94vw;max-height:92dvh;padding:0;border:1px solid #9a78db88;border-radius:24px;background:#1b102d;color:#fff;box-shadow:0 16px 65px #000a;overflow:hidden;z-index:100000;font-family:inherit;text-align:left}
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
#gyaLigaDialog .lg-tabs{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px;margin:12px 0}
#gyaLigaDialog button{cursor:pointer;border:1px solid #ffffff25;border-radius:11px;padding:9px 12px;color:#fff;background:#ffffff12;font:inherit;font-size:13px;font-weight:700;min-height:40px;white-space:normal}
#gyaLigaDialog button:disabled{opacity:.45;cursor:default}
#gyaLigaDialog .lg-primary,#gyaLigaDialog .lg-active{background:#7045bc;border-color:#a47ae4}
#gyaLigaDialog .lg-opt{display:block;width:100%;text-align:left;margin:7px 0;padding:12px}
#gyaLigaDialog .lg-check{display:flex;align-items:flex-start;gap:10px;cursor:pointer;line-height:1.35}
#gyaLigaDialog .lg-check input{width:20px;height:20px;flex-shrink:0;accent-color:#a77af2}
#gyaLigaDialog .lg-error{color:#ffb6b6;font-size:13px;margin:8px 0}
#gyaLigaDialog .lg-good{color:#a6e9b7;font-size:13px;margin:8px 0}
#gyaLigaDialog .lg-online{color:#a6e9b7}
@media(max-width:420px){#gyaLigaDialog .lg-body{padding:12px}#gyaLigaDialog .lg-section{padding:11px}}
`;
document.head.append(css);
const esc=v=>String(v??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const tiers=[["Bronce",0,600,"🥉"],["Plata",600,1200,"🥈"],["Oro",1200,1800,"🥇"],["Diamante",1800,2500,"💎"],["Leyenda",2500,2500,"👑"]];
function tier(n){return [...tiers].reverse().find(t=>n>=t[1])||tiers[0]}
async function rpc(name,op,p={}){const sb=obtenerSupa();if(!sb)throw Error("Sin conexión");const r=await sb.rpc(name,{op,p});if(r.error)throw Error(r.error.message||"No se pudo conectar");return r.data}
const api=(op,p)=>rpc("gya_liga_pilot",op,p),game=(op,p)=>rpc("gya_liga_game",op,p),bot=(op,p)=>rpc("gya_liga_bot",op,p);
function close(){if(panel?.open)panel.close()}
function restore(){permitted=false;visible=false;st=null;match=null;consentDraft=null;consentSettings=false;if(!syncMenu())close();else render()}
async function auth(force=false){
 if(checking||(!force&&Date.now()-lastAuth<15000))return;
 checking=true;lastAuth=Date.now();try{
 const sb=obtenerSupa();if(!sb)throw Error("Sin conexión con Supabase.");
 const r=await sb.auth.getSession();if(r.error)throw r.error;
 const uid=r.data?.session?.user?.id||null;
 if(uid!==sessionUser){sessionUser=uid;accessError="";restore()}
 if(uid!==admin){accessError=uid?"Esta cuenta no tiene acceso al piloto.":"Iniciá sesión con tu cuenta autorizada para entrar a la liga.";restore();return}
 const a=await api("access");if(a?.allowed!==true){accessError="No se pudo confirmar el acceso a la liga.";restore();return}
 permitted=true;accessError="";syncMenu();if(panel?.open){render();await refresh(true)}
 }catch(e){accessError="No pudimos comprobar tu sesión. Probá nuevamente.";if(!permitted)restore();else if(panel?.open){error=accessError;render()}}
 finally{checking=false;syncMenu()}
}
function createPanel(){if(panel)return;panel=document.createElement("dialog");panel.id="gyaLigaDialog";panel.setAttribute("aria-label","Liga competitiva online");panel.innerHTML='<div class="lg-body"></div>';document.body.append(panel);panel.addEventListener("click",click);panel.addEventListener("change",change);panel.addEventListener("close",()=>{error="";notice=""});}
function open(){if(!syncMenu())return;consentSettings=false;consentDraft=null;createPanel();if(!panel.open)panel.showModal();render();if(permitted)refresh(true);else auth(true)}
function render(){
 if(!panel?.open)return;
 const body=panel.firstElementChild;if(!permitted){body.innerHTML='<div class="lg-header"><h2>🏆 Liga competitiva online</h2><button data-act="close" aria-label="Cerrar">✕</button></div><section class="lg-section"><p class="lg-muted">'+esc(accessError||"Comprobando tu acceso…")+'</p><button class="lg-primary" data-act="retry" style="margin-top:12px">Reintentar conexión</button></section>';return}const me=st?.me||{},n=Number(me.rating)||0,t=tier(n),prog=t[2]===t[1]?100:Math.max(0,Math.min(100,(n-t[1])*100/(t[2]-t[1])));
 let html='<div class="lg-header"><div><small>GIRÁ Y ADIVINÁ · PRUEBA PRIVADA</small><h2>🏆 Liga competitiva online</h2></div><button data-act="close" aria-label="Cerrar">✕</button></div>';
 html+='<section class="lg-section lg-rank"><span class="lg-shield">'+t[3]+'</span><div style="flex:1;min-width:0"><h3>'+t[0]+' · '+n+' puntos</h3><div class="lg-progress"><i style="width:'+prog+'%"></i></div><small>'+ (t[0]==="Leyenda"?"Categoría máxima":(t[2]-n)+" puntos para ascender")+' · '+(me.wins||0)+' ganadas · '+(me.losses||0)+' perdidas</small></div></section>';
 if(error)html+='<p class="lg-error" role="alert">'+esc(error)+'</p>';if(notice)html+='<p class="lg-good" role="status">'+esc(notice)+'</p>';
 if(match?.status==="active"){
 const q=match.question;html+='<section class="lg-section"><div class="lg-row"><strong>⚔️ '+esc(match.opponent)+'</strong><strong>⏱️ '+Math.floor(match.remaining/60)+':'+String(match.remaining%60).padStart(2,"0")+'</strong></div><small>Respondidas '+match.answered+'/'+match.total+' · Rival '+match.opponent_answered+'/'+match.total+'</small>';
 if(q){html+='<h3 style="margin-top:12px">'+esc(q.text)+'</h3>';q.options.forEach((v,i)=>{html+='<button class="lg-opt" data-act="answer" data-choice="'+i+'" '+(busy?"disabled":"")+'>'+esc(v)+'</button>'})}else html+='<p style="margin-top:12px">Terminaste. Esperando el resultado del rival…</p>';
 if(match.bot)html+='<p class="lg-muted">Práctica contra IA · No modifica tu liga.</p><button data-act="cancelbot" '+(busy?"disabled":"")+'>Abandonar práctica</button>';html+='</section>';
 }else if(match&&match.status!=="active"){html+='<section class="lg-section"><h3>'+ (match.status==="cancelled"?"Partida cancelada":match.winner==="you"?"🏆 ¡Victoria!":match.winner==="other"?"Derrota":"Empate")+'</h3><p>'+match.score+' – '+match.opponent_score+' · '+(match.bot?'Práctica contra IA · Sin puntos de liga':(match.delta>0?"+":"")+match.delta+' puntos')+'</p><button data-act="dismiss">Volver a la liga</button> '+(match.bot?'<button class="lg-primary" data-act="bot" data-id="'+esc(match.bot_id)+'">Revancha</button>':'')+'</section>'}
 if(st&&(st.me?.consent_decided!==true||consentSettings)){html+='<section class="lg-section"><h3>¿Aceptás estar visible online?</h3><p class="lg-muted">Otros usuarios habilitados podrán encontrarte e invitarte a jugar. Podés cambiar tu decisión cuando quieras.</p><label class="lg-check" style="margin:12px 0"><input type="checkbox" id="lgConsent" '+((consentDraft??visible)?"checked ":"")+(busy?"disabled":"")+'><span>Acepto aparecer online y recibir invitaciones.</span></label><div class="lg-row"><button class="lg-primary" data-act="consentaccept" '+(busy||!(consentDraft??visible)?"disabled":"")+'>Aceptar</button><button data-act="consentdecline" '+(busy?"disabled":"")+'>No, prefiero estar invisible</button></div></section>'}
 
 html+='<div class="lg-tabs">'+[["online","En línea"],["rank","Categorías"],["history","Historial"]].map(([id,label])=>'<button data-act="tab" data-tab="'+id+'" class="'+(tab===id?"lg-active":"")+'">'+label+'</button>').join("")+'</div>';
 if(tab==="online"){
 html+='<section class="lg-section"><div class="lg-row"><h3>🟢 Rivales disponibles</h3><button data-act="refresh" '+(busy?"disabled":"")+'>Actualizar</button></div>';
 const online=st?.online||[];
 if(!st)html+='<p class="lg-muted">Conectando con la liga…</p>';else if(!visible)html+='<p class="lg-muted">Activá el consentimiento para buscar rivales.</p>';else if(!online.length)html+='<p class="lg-muted">No hay jugadores reales conectados en este momento. Podés practicar contra los bots de abajo.</p>';else online.forEach(o=>html+='<div class="lg-row"><div><b>'+esc(o.alias)+'</b><br><small>'+tier(o.rating)[0]+' · '+o.rating+' puntos</small></div><button class="lg-primary" data-act="invite" data-id="'+esc(o.uid)+'" '+(busy||match?.status==="active"?"disabled":"")+'>Invitar</button></div>');
 html+='</section><section class="lg-section"><h3>Rivales</h3><p class="lg-muted">Disponibles siempre, incluso en modo invisible. No suman puntos competitivos.</p>';[["mate","Fabri_Paysandu","Fácil","avatar-03"],["pibe","CamiMdeo","Normal","avatar-08"],["campeon","Bruno.Salto","Difícil","avatar-13"]].forEach(([id,nivel,dif,ico])=>{html+='<div class="lg-row"><div style="display:flex;align-items:center;gap:10px"><img src="assets/avatars/'+ico+'.webp" alt="" style="width:44px;height:44px;object-fit:cover;border-radius:50%;border:2px solid #a47ae4"><div><b>'+nivel+'</b><br><small class="lg-online">● Disponible · Bot '+dif+'</small></div></div><button class="lg-primary" data-act="bot" data-id="'+id+'" '+(busy||match?.status==="active"?"disabled":"")+'>Invitar</button></div>'});html+='</section><section class="lg-section"><h3>Invitaciones</h3>';
 const invites=st?.invites||[];if(!invites.length)html+='<p class="lg-muted">No hay invitaciones recientes.</p>';else invites.forEach(i=>{const status={pending:"Pendiente",accepted:"Aceptada",declined:"Rechazada",cancelled:"Cancelada"}[i.status]||"";html+='<div class="lg-row"><div><b>'+esc(i.alias)+'</b><br><small>'+(i.incoming?"Recibida":"Enviada")+' · '+status+'</small></div>';if(i.incoming&&i.status==="pending")html+='<div><button class="lg-primary" data-act="accepted" data-id="'+esc(i.id)+'" '+(busy?"disabled":"")+'>Aceptar</button> <button data-act="declined" data-id="'+esc(i.id)+'" '+(busy?"disabled":"")+'>Rechazar</button></div>';html+='</div>'});
 html+='</section><p class="lg-muted">Duelo de conocimiento: 5 preguntas iguales, 2 minutos. Victoria +25, derrota hasta −15, empate 0. No se compran puntos.</p>';
 }else if(tab==="rank"){html+='<section class="lg-section"><h3>Camino a Leyenda</h3>'+tiers.map(x=>'<div class="lg-row"><b>'+x[3]+' '+x[0]+(x[0]===t[0]?" · Tu categoría":"")+'</b><small>'+x[1]+' puntos'+(x[0]==="Leyenda"?" o más":"")+'</small></div>').join("")+'</section>'}
 else{html+='<section class="lg-section"><h3>Últimas partidas</h3>';const h=st?.history||[];if(!h.length)html+='<p class="lg-muted">Todavía no hay partidas competitivas.</p>';else h.forEach(x=>html+='<div class="lg-row"><div><b>'+esc(x.opponent)+(x.bot?' · Bot':'')+'</b><br><small>'+x.score+' – '+x.opponent_score+' · '+(x.status==="cancelled"?"Cancelada":x.winner==="you"?"Victoria":x.winner==="other"?"Derrota":"Empate")+'</small></div><b>'+(x.delta>0?"+":"")+x.delta+' pts</b></div>');html+='</section>'}
 if(st?.me?.consent_decided===true&&!consentSettings)html+='<div class="lg-row" style="justify-content:center;margin:18px 0 0"><button data-act="privacy" aria-label="Configurar privacidad">⚙ Privacidad</button></div>';
 const scroll=body.scrollTop;body.innerHTML=html;body.scrollTop=scroll;
}
let dismissed=null;
async function refresh(force=false){if(!permitted||busy||refreshing)return;refreshing=true;try{
 if((visible||force)&&!document.hidden&&Date.now()-lastBeat>25000){await api("heartbeat");lastBeat=Date.now()}
 const s=await api("state");if(!s?.allowed){restore();return}visible=!!s.me?.visible;const history=st?.history||[];st={...s,history};
 if(panel?.open){const r=await game("current");if(!r?.allowed){restore();return}const b=await bot("current");if(!b?.allowed){restore();return}const real=r.match&&r.match.id!==dismissed?r.match:null,practice=b.match&&b.match.id!==dismissed?b.match:null;match=real?.status==='active'?real:practice?.status==='active'?practice:practice||real;if(tab==="history"){const [h,bh]=await Promise.all([game("history"),bot("history")]);st.history=[...(h.history||[]),...(bh.history||[])]}}
 error="";render();
 }catch(e){error=e.message;render()}finally{refreshing=false}}
async function action(fn){if(busy||!permitted)return;busy=true;error="";notice="";render();try{await fn()}catch(e){error=e.message}finally{busy=false;render();if(!error)refresh(true)}}
function change(e){if(e.target.id!=="lgConsent")return;consentDraft=e.target.checked;render()}
function confirmConsent(v){action(async()=>{const r=await api("consent",{visible:v});if(!r?.ok)throw Error("No se pudo guardar la decisión.");visible=v;lastBeat=Date.now();if(st){st.me={...st.me,visible:v,consent_decided:true};if(!v){st.online=[];st.invites=[]}}consentSettings=false;consentDraft=null;notice="";if(panel?.firstElementChild)panel.firstElementChild.scrollTop=0})}
function click(e){const b=e.target.closest("button[data-act]");if(!b||!panel?.contains(b))return;const a=b.dataset.act;if(a==="close"){close();return}if(a==="retry"){auth(true);return}if(!permitted)return;if(a==="privacy"){consentDraft=visible;consentSettings=true;render();panel.firstElementChild.scrollTop=0;return}if(a==="consentaccept"){if(consentDraft??visible)confirmConsent(true);return}if(a==="consentdecline"){confirmConsent(false);return}if(a==="tab"){tab=b.dataset.tab;render();refresh(true);return}if(a==="refresh"){refresh(true);return}if(a==="dismiss"){dismissed=match?.id;match=null;render();return}if(a==="bot")action(async()=>{const r=await bot("start",{bot:b.dataset.id});match=r.match;notice="¡Rival automático listo!"});else if(a==="cancelbot"&&match?.bot)action(async()=>{const r=await bot("cancel",{id:match.id});match=r.match});else if(a==="invite")action(async()=>{await api("invite",{uid:b.dataset.id});notice="Invitación enviada."});else if(a==="accepted"||a==="declined")action(async()=>{await api("respond",{id:b.dataset.id,response:a});notice=a==="accepted"?"Duelo aceptado.":"Invitación rechazada."});else if(a==="answer"&&match?.question){const id=match.id,question=match.question.id,choice=Number(b.dataset.choice);action(async()=>{const r=await (match?.bot?bot:game)("answer",{id,question,choice});match=r.match})}}
async function tick(){syncMenu();await auth();if(!permitted)return;if(panel?.open||visible)await refresh()}
setInterval(tick,3000);document.addEventListener("visibilitychange",()=>{if(!document.hidden){auth(true).then(()=>refresh(true))}});window.addEventListener("focus",()=>{syncMenu();auth(true)});syncMenu();auth(true);
})();