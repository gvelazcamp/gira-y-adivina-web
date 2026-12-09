/* Novedades oficiales. Agregar entradas con identificadores únicos e inmutables.
   El contador de lectura se guarda localmente por perfil, sin pedir permisos ni usar push. */
(function(){
"use strict";
const news=[
 {id:"2026-12-09-huevo",date:"2026-12-09",icon:"🐔",es:["¡Nuevo juego: Agárrame un huevo!","Recorré los mapas, recolectá huevos y desbloqueá mejoras. Encontralo en Jugá más juegos de Girá y Adiviná."],en:["New game: Catch me an egg!","Explore maps, collect eggs and unlock upgrades. Find it in More Girá y Adiviná games."]},
 {id:"2026-12-09-comunidad",date:"2026-12-09",icon:"🌎",es:["¡Nueva función: Comunidad!","Entrá en Social → Comunidad para conocer jugadores, publicar invitaciones en el Muro y conversar en el chat general."],en:["New feature: Community!","Open Social → Community to meet players, post invitations on the wall and join the general chat."]},
 {id:"2026-12-09-liga",date:"2026-12-09",icon:"🏆",es:["¡Liga competitiva online!","Competí en los juegos de la liga, sumá puntos y ascendé en el ranking. Encontrala en el menú principal."],en:["Online competitive league!","Play league games, earn points and climb the standings. Find it in the main menu."]}
];
const el=id=>document.getElementById(id);
const en=()=>window.GYA_IDIOMA==="en", tr=(es,e)=>en()?e:es;
const fallback=new Map();
const storageKey=()=>{let name="";try{name=(localStorage.getItem("gya_nombre")||"").trim().toLowerCase();}catch(_){}return "gya_novedades_leidas_v1:"+name;};
function read(){const k=storageKey();try{const v=localStorage.getItem(k);if(v!==null){const ids=JSON.parse(v);if(Array.isArray(ids))return new Set(ids);}}catch(_){}return new Set(fallback.get(k)||[]);}
function save(ids){const k=storageKey();fallback.set(k,[...ids]);try{localStorage.setItem(k,JSON.stringify([...ids]));}catch(_){}}
function badge(){const seen=read(),n=news.filter(x=>!seen.has(x.id)).length;for(const id of ["newsGearCount","newsOptionCount"]){const b=el(id);b.textContent=n>99?"99+":String(n);b.hidden=!n;}const gear=el("bMasOpciones");gear.setAttribute("aria-label",tr("Más opciones","More options")+(n?tr(", "+n+" novedades sin leer",", "+n+" unread updates"):""));el("newsOptionText").textContent=tr("Novedades","What's new");}
function render(){const seen=read(),list=el("newsList");list.replaceChildren();const n=news.filter(x=>!seen.has(x.id)).length;
el("newsTitle").textContent=tr("🔔 Novedades","🔔 What's new");el("newsSubtitle").textContent=tr("Enterate de los nuevos juegos y funcionalidades.","Discover new games and features.");el("newsStatus").textContent=n?tr(n+" sin leer",n+" unread"):tr("Estás al día","You're all caught up");el("newsReadAll").hidden=!n;el("newsReadAll").textContent=tr("Marcar todas como leídas","Mark all as read");el("newsClose").textContent=tr("Volver","Back");
for(const item of news){const unread=!seen.has(item.id),copy=en()?item.en:item.es,card=document.createElement("article");card.className="news-card"+(unread?" unread":"");const title=document.createElement("h3");title.textContent=item.icon+" "+copy[0];const date=document.createElement("div");date.className="news-date";date.textContent=new Date(item.date+"T12:00:00").toLocaleDateString(en()?"en-US":"es-UY")+(unread?tr(" · Nueva"," · New"):"");const p=document.createElement("p");p.textContent=copy[1];card.append(title,date,p);if(unread){const b=document.createElement("button");b.type="button";b.className="no news-read";b.textContent=tr("Marcar como leída","Mark as read");b.onclick=()=>{const s=read();s.add(item.id);save(s);badge();render();};card.append(b);}list.append(card);}badge();}
el("bNovedades").onclick=()=>{el("capaMas").classList.remove("ver");el("capaNovedades").classList.add("ver");render();};
el("newsClose").onclick=()=>{el("capaNovedades").classList.remove("ver");el("capaMas").classList.add("ver");badge();};
el("newsReadAll").onclick=()=>{const s=read();news.forEach(x=>s.add(x.id));save(s);render();};
el("bMasOpciones").addEventListener("click",badge);
document.addEventListener("gya-idioma",()=>{badge();if(el("capaNovedades").classList.contains("ver"))render();});
window.addEventListener("storage",()=>badge());document.addEventListener("visibilitychange",()=>{if(!document.hidden)badge();});
badge();setInterval(badge,2000);
})();
