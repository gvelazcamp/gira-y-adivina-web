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
let permitted=false,checking=false,sessionUser=null,panel=null,busy=false,refreshing=false,visible=false,tab="online",lastBeat=0,lastAuth=0,match=null,st=null,notice="",error="",timer=0,consentDraft=null,consentSettings=false,accessError="",trial=null,picker=null,pickerQuery="";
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
`;
document.head.append(css);
const esc=v=>String(v??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const tiers=[["Bronce",0,600,"🥉"],["Plata",600,1200,"🥈"],["Oro",1200,1800,"🥇"],["Diamante",1800,2500,"💎"],["Leyenda",2500,2500,"👑"]];
function tier(n){return [...tiers].reverse().find(t=>n>=t[1])||tiers[0]}
async function rpc(name,op,p={}){const sb=obtenerSupa();if(!sb)throw Error("Sin conexión");const r=await sb.rpc(name,{op,p});if(r.error)throw Error(r.error.message||"No se pudo conectar");return r.data}
const api=(op,p)=>rpc("gya_liga_pilot",op,p),ext=(op,p)=>rpc("gya_liga_extension",op,p);
const bots={mate:{nombre:"Fabri_Paysandu",avatar:"avatar-03"},pibe:{nombre:"CamiMdeo",avatar:"avatar-08"},campeon:{nombre:"Bruno.Salto",avatar:"avatar-13"}};
const games=[["rosco","El Rosco","rosco-rioplatense","RoscoRioplatense"],["tutti","Tutti Frutti","tutti-frutti","TuttiFrutti"],["palabra","Palabra Secreta","palabra-secreta","PalabraSecreta"],["ahorcado","Ahorcado","ahorcado-rioplatense","AhorcadoRioplatense"],["silabario","Silabario","silabario-rioplatense","SilabarioRioplatense"],["sopa","Sopa Fugaz","sopa-fugaz","SopaFugaz"],["rueda","Rueda de Letras","rueda-de-letras","RuedaDeLetras"],["memoria","Memoria en Giro","memoria-en-giro","MemoriaEnGiro"],["frases","Frases en Giro","frases-en-giro","FrasesEnGiro"],["linea","Línea del tiempo","linea-tiempo","LineaTiempo"],["cien","100 Rioplatenses","cien-rioplatenses","CienRioplatenses"]];
const available=()=>games.filter(g=>{const x=(window.EXTENSIONES||[]).find(x=>x.id===g[2]);return x&&x.estado==="disponible"&&(typeof extensionVisible!=="function"||extensionVisible(x))});
const fold=s=>String(s||"").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"");
function pickerGames(){
 const rows=available().map(g=>{const x=(window.EXTENSIONES||[]).find(x=>x.id===g[2]);return {id:g[0],name:x?.nombre||g[1],desc:x?.descripcion||"",icon:x?.icono||"assets/logo.webp"}});
 rows.sort((a,b)=>a.name.localeCompare(b.name,"es"));
 const tutti=rows.findIndex(g=>g.id==="tutti");if(tutti>=0)rows.splice(1,0,rows.splice(tutti,1)[0]);
 const cien=rows.findIndex(g=>g.id==="cien");if(cien>=0)rows.push(rows.splice(cien,1)[0]);
 return rows;
}
function filterPicker(){const body=panel?.firstElementChild,list=body?.querySelector(".lg-game-list");if(!list)return;let n=0;const q=fold(pickerQuery.trim());list.querySelectorAll(".lg-game-item").forEach(el=>{const ok=fold(el.dataset.search).includes(q);el.hidden=!ok;if(ok)n++});const empty=body.querySelector("#lgGameEmpty");if(empty)empty.hidden=n>0;list.scrollTop=0}
function renderPicker(body){
 const r=bots[picker],rows=pickerGames(),key=JSON.stringify([picker,busy,error,rows]);
 if(body.dataset.pickerKey===key&&body.querySelector("#lgGameSearch"))return;
 body.dataset.pickerKey=key;
 body.innerHTML='<div class="lg-header"><div><small>GIRÁ Y ADIVINÁ</small><h2>🏆 Elegí un juego</h2></div><button data-act="cancelpicker" aria-label="Volver">✕</button></div><p class="lg-muted">Desafiá a <b>'+esc(r.nombre)+'</b> en la liga competitiva.</p>'+(error?'<p class="lg-error" role="alert">'+esc(error)+'</p>':'')+'<input id="lgGameSearch" class="lg-game-search" type="search" placeholder="🔍 Buscar juego…" autocomplete="off" enterkeyhint="search" aria-label="Buscar juego" value="'+esc(pickerQuery)+'"><div class="lg-game-list">'+rows.map(g=>'<button type="button" class="lg-game-item" data-act="choosegame" data-id="'+esc(g.id)+'" data-search="'+esc(g.name+" "+g.desc)+'" '+(busy?"disabled":"")+'><img src="'+esc(g.icon)+'" alt="" loading="lazy"><span><b>'+esc(g.name)+'</b><small>'+esc(g.desc)+'</small></span><em>Competir</em></button>').join("")+'</div><p id="lgGameEmpty" class="lg-muted" style="padding:12px 0" hidden>No encontramos juegos.</p><button data-act="cancelpicker" style="width:100%;margin-top:10px">Cancelar</button>';
 filterPicker();body.scrollTop=0;
}
function launch(gameId,rivalId){action(async()=>{const g=available().find(x=>x[0]===gameId),r=bots[rivalId];if(!g||!r)throw Error("Juego no disponible");const a=await ext("start",{game:gameId,rival:rivalId});if(!a?.allowed||!a.id)throw Error("No se pudo iniciar");const ticket=a.id;const ctx={game:gameId,rival:rivalId,...r,resultado:async(score,rival_score,outcome)=>{const x=await ext("finish",{id:ticket,score,rival_score,outcome});if(!x?.allowed)throw Error("No se pudo guardar");trial=await ext("state");return x},volver:()=>{picker=null;open();}};picker=null;close();Extensiones.abrirJuego(g[2]);let tries=0;const timer=setInterval(()=>{const m=window[g[3]];if(++tries>20){clearInterval(timer);error="No se pudo abrir el juego.";open();return}if(!m||typeof (gameId==="tutti"?m.jugarLiga:m.duelo)!=="function")return;clearInterval(timer);try{if(gameId==="tutti")m.jugarLiga(ctx);else{Duelo.prepararBotLiga(ctx);m.duelo()}}catch(e){error=e.message;open()}},450)})}
function close(){if(panel?.open)panel.close()}
function restore(){permitted=false;visible=false;st=null;match=null;consentDraft=null;consentSettings=false;trial=null;picker=null;if(!syncMenu())close();else render()}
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
function createPanel(){if(panel)return;panel=document.createElement("dialog");panel.id="gyaLigaDialog";panel.setAttribute("aria-label","Liga competitiva online");panel.innerHTML='<div class="lg-body"></div>';document.body.append(panel);panel.addEventListener("click",click);panel.addEventListener("change",change);panel.addEventListener("input",e=>{if(e.target.id==="lgGameSearch"){pickerQuery=e.target.value;filterPicker()}});panel.addEventListener("close",()=>{error="";notice=""});}
function open(){if(!syncMenu())return;picker=null;pickerQuery="";consentSettings=false;consentDraft=null;createPanel();if(!panel.open)panel.showModal();render();if(permitted)refresh(true);else auth(true)}
function render(){
 if(!panel?.open)return;
 const body=panel.firstElementChild;if(permitted&&picker&&bots[picker]){renderPicker(body);return}delete body.dataset.pickerKey;if(!permitted){body.innerHTML='<div class="lg-header"><h2>🏆 Liga competitiva online</h2><button data-act="close" aria-label="Cerrar">✕</button></div><section class="lg-section"><p class="lg-muted">'+esc(accessError||"Comprobando tu acceso…")+'</p><button class="lg-primary" data-act="retry" style="margin-top:12px">Reintentar conexión</button></section>';return}const me=trial||{},n=Number(me.points)||0,t=tier(n),prog=t[2]===t[1]?100:Math.max(0,Math.min(100,(n-t[1])*100/(t[2]-t[1])));
 let html='<div class="lg-header"><div><small>GIRÁ Y ADIVINÁ · PRUEBA PRIVADA</small><h2>🏆 Liga competitiva online</h2></div><button data-act="close" aria-label="Cerrar">✕</button></div>';
 html+='<section class="lg-section lg-rank"><span class="lg-shield">'+t[3]+'</span><div style="flex:1;min-width:0"><h3>'+t[0]+' · '+n+' puntos</h3><div class="lg-progress"><i style="width:'+prog+'%"></i></div><small>'+ (t[0]==="Leyenda"?"Categoría máxima":(t[2]-n)+" puntos para ascender")+' · '+(me.wins||0)+' ganadas · '+(me.losses||0)+' perdidas · Puntos de prueba</small></div></section>';
 if(error)html+='<p class="lg-error" role="alert">'+esc(error)+'</p>';if(notice)html+='<p class="lg-good" role="status">'+esc(notice)+'</p>';

 if(st&&(st.me?.consent_decided!==true||consentSettings)){html+='<section class="lg-section"><h3>¿Aceptás estar visible online?</h3><p class="lg-muted">Otros usuarios habilitados podrán encontrarte e invitarte a jugar. Podés cambiar tu decisión cuando quieras.</p><label class="lg-check" style="margin:12px 0"><input type="checkbox" id="lgConsent" '+((consentDraft??visible)?"checked ":"")+(busy?"disabled":"")+'><span>Acepto aparecer online y recibir invitaciones.</span></label><div class="lg-row"><button class="lg-primary" data-act="consentaccept" '+(busy||!(consentDraft??visible)?"disabled":"")+'>Aceptar</button><button data-act="consentdecline" '+(busy?"disabled":"")+'>No, prefiero estar invisible</button></div></section>'}
 
 html+='<div class="lg-tabs">'+[["online","En línea"],["rank","Categorías"],["history","Historial"]].map(([id,label])=>'<button data-act="tab" data-tab="'+id+'" class="'+(tab===id?"lg-active":"")+'">'+label+'</button>').join("")+'</div>';
 if(tab==="online"){
 html+='<section class="lg-section"><div class="lg-row"><h3>🟢 Rivales disponibles</h3><button data-act="refresh" '+(busy?"disabled":"")+'>Actualizar</button></div>';
 const online=st?.online||[];
 if(!st)html+='<p class="lg-muted">Conectando con la liga…</p>';else if(!visible)html+='<p class="lg-muted">Activá el consentimiento para buscar rivales.</p>';else if(!online.length)html+='<p class="lg-muted">No hay jugadores reales conectados en este momento. Podés practicar contra los bots de abajo.</p>';else online.forEach(o=>html+='<div class="lg-row"><div><b>'+esc(o.alias)+'</b><br><small>'+tier(o.rating)[0]+' · '+o.rating+' puntos</small></div><button class="lg-primary" data-act="invite" data-id="'+esc(o.uid)+'" '+(busy||match?.status==="active"?"disabled":"")+'>Invitar</button></div>');
 html+='</section><section class="lg-section"><h3>Rivales</h3><p class="lg-muted">Rivales virtuales disponibles siempre, incluso en modo invisible. Las partidas suman puntos de prueba.</p>';[["mate","Fabri_Paysandu","avatar-03"],["pibe","CamiMdeo","avatar-08"],["campeon","Bruno.Salto","avatar-13"]].forEach(([id,nivel,ico])=>{html+='<div class="lg-row"><div style="display:flex;align-items:center;gap:10px"><img src="assets/avatars/'+ico+'.webp" alt="" style="width:44px;height:44px;object-fit:cover;border-radius:50%;border:2px solid #a47ae4"><div><b>'+nivel+'</b><br><small class="lg-online">● Disponible</small></div></div><button class="lg-primary" data-act="bot" data-id="'+id+'" '+(busy||match?.status==="active"?"disabled":"")+'>Invitar</button></div>'});html+='</section><section class="lg-section"><h3>Invitaciones</h3>';
 const invites=st?.invites||[];if(!invites.length)html+='<p class="lg-muted">No hay invitaciones recientes.</p>';else invites.forEach(i=>{const status={pending:"Pendiente",accepted:"Aceptada",declined:"Rechazada",cancelled:"Cancelada"}[i.status]||"";html+='<div class="lg-row"><div><b>'+esc(i.alias)+'</b><br><small>'+(i.incoming?"Recibida":"Enviada")+' · '+status+'</small></div>';if(i.incoming&&i.status==="pending")html+='<div><button class="lg-primary" data-act="accepted" data-id="'+esc(i.id)+'" '+(busy?"disabled":"")+'>Aceptar</button> <button data-act="declined" data-id="'+esc(i.id)+'" '+(busy?"disabled":"")+'>Rechazar</button></div>';html+='</div>'});
 html+='</section><p class="lg-muted">Elegí un rival y un juego. Victoria +25, derrota hasta −15, empate 0. Los puntos de prueba no son el ranking público.</p>';
 }else if(tab==="rank"){html+='<section class="lg-section"><h3>Camino a Leyenda</h3>'+tiers.map(x=>'<div class="lg-row"><b>'+x[3]+' '+x[0]+(x[0]===t[0]?" · Tu categoría":"")+'</b><small>'+x[1]+' puntos'+(x[0]==="Leyenda"?" o más":"")+'</small></div>').join("")+'</section>'}
 else{html+='<section class="lg-section"><h3>Últimas partidas</h3>';const h=trial?.history||[];if(!h.length)html+='<p class="lg-muted">Todavía no hay partidas de liga.</p>';else h.forEach(x=>{const g=games.find(g=>g[0]===x.game);html+='<div class="lg-row"><div><b>'+esc(g?.[1]||x.game)+'</b><br><small>'+esc(bots[x.rival]?.nombre||x.rival)+' · '+x.score+' – '+x.rival_score+' · '+({win:"Victoria",loss:"Derrota",draw:"Empate"}[x.outcome]||"")+'</small></div><div><b>'+(x.delta>0?"+":"")+x.delta+' pts</b><br><small>Total '+x.total+'</small></div></div>'});html+='</section>'}
 if(st?.me?.consent_decided===true&&!consentSettings)html+='<div class="lg-row" style="justify-content:center;margin:18px 0 0"><button data-act="privacy" aria-label="Configurar privacidad">⚙ Privacidad</button></div>';
 const scroll=body.scrollTop;body.innerHTML=html;body.scrollTop=scroll;
}
let dismissed=null;
async function refresh(force=false){if(!permitted||busy||refreshing)return;refreshing=true;try{
 if((visible||force)&&!document.hidden&&Date.now()-lastBeat>25000){await api("heartbeat");lastBeat=Date.now()}
 const s=await api("state");if(!s?.allowed){restore();return}visible=!!s.me?.visible;const history=st?.history||[];st={...s,history};
 if(panel?.open){trial=await ext("state");if(!trial?.allowed){restore();return}}
 error="";render();
 }catch(e){error=e.message;render()}finally{refreshing=false}}
async function action(fn){if(busy||!permitted)return;busy=true;error="";notice="";render();try{await fn()}catch(e){error=e.message}finally{busy=false;render();if(!error)refresh(true)}}
function change(e){if(e.target.id!=="lgConsent")return;consentDraft=e.target.checked;render()}
function confirmConsent(v){action(async()=>{const r=await api("consent",{visible:v});if(!r?.ok)throw Error("No se pudo guardar la decisión.");visible=v;lastBeat=Date.now();if(st){st.me={...st.me,visible:v,consent_decided:true};if(!v){st.online=[];st.invites=[]}}consentSettings=false;consentDraft=null;notice="";if(panel?.firstElementChild)panel.firstElementChild.scrollTop=0})}
function click(e){const b=e.target.closest("button[data-act]");if(!b||!panel?.contains(b))return;const a=b.dataset.act;if(a==="close"){close();return}if(a==="retry"){auth(true);return}if(!permitted)return;if(a==="privacy"){consentDraft=visible;consentSettings=true;render();panel.firstElementChild.scrollTop=0;return}if(a==="consentaccept"){if(consentDraft??visible)confirmConsent(true);return}if(a==="consentdecline"){confirmConsent(false);return}if(a==="tab"){tab=b.dataset.tab;render();refresh(true);return}if(a==="refresh"){refresh(true);return}if(a==="dismiss"){dismissed=match?.id;match=null;render();return}if(a==="bot"){picker=b.dataset.id;pickerQuery="";error="";render();panel.firstElementChild.scrollTop=0;return}if(a==="cancelpicker"){if(busy)return;picker=null;pickerQuery="";render();return}if(a==="choosegame"&&picker){launch(b.dataset.id,picker);return}if(a==="invite"||a==="accepted"){notice="Las partidas entre personas se habilitarán cuando se valide la competición real.";render();return}if(a==="declined")action(async()=>{await api("respond",{id:b.dataset.id,response:"declined"});notice="Invitación rechazada."})}

async function tick(){syncMenu();await auth();if(!permitted)return;if(panel?.open||visible)await refresh()}
setInterval(tick,3000);document.addEventListener("visibilitychange",()=>{if(!document.hidden){auth(true).then(()=>refresh(true))}});window.addEventListener("focus",()=>{syncMenu();auth(true)});syncMenu();auth(true);
})();