/* Menú de inicio en ruso (bandera 🇷🇺). Solo traduce la pantalla #setup; el juego sigue en español. */
(function(){
"use strict";
const KEY="gya_menu_ru";
const params=new URLSearchParams(location.search),explicit=params.get("lang");
const on=()=>{try{return explicit==="ru"||(!["es","en"].includes(explicit)&&localStorage.getItem(KEY)==="1");}catch(e){return explicit==="ru";}};
window.GyaRuMenuActive=on;
if(on()){
  try{localStorage.setItem(KEY,"1");localStorage.setItem("gya_idioma","es");}catch(e){}
  window.gyaCambiarIdioma?.("es",false);document.documentElement.lang="ru";
}
const pairs=`Girá, pedí una consonante y adiviná la frase antes que el otro.|Крути, называй согласную и угадай фразу раньше соперника.
Tu nombre|Твоё имя
escribí tu nombre|введи своё имя
# rondas|Раундов: #
Tutorial|Обучение
Girá y Adiviná|Крути и угадывай
Juego principal|Главная игра
Girá, resolvé y recorré Uruguay y Argentina|Крути, отгадывай и путешествуй по Уругваю и Аргентине
Jugar online|Играть онлайн
Buscá un rival y arrancá ya|Найди соперника и начни сразу
Sala TV / Familia|Комната ТВ / Семья
Jugá todos juntos|Играйте все вместе
Social|Соцсеть
Compartí y conectá con amigos|Делись и общайся с друзьями
Jugar con amigos|Играть с друзьями
Crear sala o entrar con código|Создать комнату или войти по коду
Tienda|Магазин
Monedas, marcos y más|Монеты, рамки и многое другое
Torneos|Турниры
Competí contra otros jugadores|Соревнуйся с другими игроками
Liga competitiva online|Онлайн-лига
Competí y ascendé|Соревнуйся и расти в лиге
Jugá más juegos de Girá y Adiviná|Больше игр Girá y Adiviná
Tutti Frutti, El Rosco, Ahorcado y más|Tutti Frutti, Роско, Виселица и другие
Ruleta de premios|Рулетка призов
Ranking de amigos|Рейтинг друзей
Objetivos diarios|Ежедневные задания
Logros|Достижения
¡Lista!|Готова!
Entrar a Sala TV|Войти в комнату ТВ
Crear sala|Создать комнату
Entrar con código|Войти по коду
Continuar con Google|Продолжить через Google
monedas|монет
Racha de días jugados|Дни игры подряд
Monedas: se ganan jugando y sirven para comprar en la Tienda|Монеты: зарабатываются в игре и тратятся в магазине
Silenciar todo el sonido|Отключить звук
Jugar en la tele|Играть на ТВ
Novedades|Новости
Más opciones|Ещё
Cambiar perfil|Сменить профиль
Idioma|Язык
Más para disfrutar|Ещё больше удовольствия
Pequeños desafíos, grandes momentos|Маленькие вызовы, большие моменты
Cultura. Amigos. Trivia. Rioplatense.|Культура. Друзья. Викторина. Рио-де-ла-Плата.
ELEGÍ TU NOMBRE|ВВЕДИ СВОЁ ИМЯ
ELEGÍ TU AVATAR|ВЫБЕРИ АВАТАР
EDITAR PERFIL|РЕДАКТИРОВАТЬ ПРОФИЛЬ
GUARDAR CAMBIOS|СОХРАНИТЬ ИЗМЕНЕНИЯ
Nombre|Имя
Confirmar nombre|Подтвердить имя
País de origen|Страна
¿De qué país sos?|Из какой ты страны?
Buscar país…|Поиск страны…
Ver más países|Другие страны
Sin resultados|Нет результатов
América del Sur|Южная Америка
América del Norte|Северная Америка
América Central y Caribe|Центральная Америка и Карибы
Europa|Европа
Asia|Азия
África|Африка
Oceanía|Океания
Otros territorios|Другие территории
Ahora elegí tu avatar|Теперь выбери аватар
Elegí tu avatar|Выбери аватар
Cambiar nombre|Изменить имя
CONTINUAR|ПРОДОЛЖИТЬ
Cerrar|Закрыть
Volver|Назад
Volver atrás|Назад
Traé tu partida|Восстановить игру
¿Ya jugás en otro celular, en la app o en la compu?|Уже играешь на другом устройстве?
Iniciá sesión con Google para recuperar tu partida.|Войди через Google, чтобы восстановить игру.
La Ruleta|Рулетка
Palabra Secreta|Секретное слово
El Rosco|Роско
Ahorcado|Виселица
Truco|Труко
Se juega en la tele|Играй на ТВ
Online|Онлайн
Con amigos|С друзьями
Creá tu jugador y empezá a jugar|Создай игрока и начни играть
Más de # juegos|Более # игр
Jugar ahora|Играть сейчас
¡Agarrame un huevo!|Лови яйцо!
Un millón de huevos. ¿Podrás juntarlos todos?|Миллион яиц. Сможешь собрать их все?
Ajustes|Настройки
Salir|Выйти
Cancelar|Отмена
Aceptar|Принять
Continuar|Продолжить
Guardar|Сохранить
Recuperar partida|Восстановить игру
Juegos|Игры
Buscar juego|Поиск игры
Próximamente|Скоро
Más juegos|Другие игры
Juegos disponibles|Доступные игры
Avatar #|Аватар #
Idioma / Language: Español|Язык: Русский
Idioma / Language: English|Язык: Русский`;
const map=new Map(pairs.split("\n").map(l=>l.split("|")));
const norm=s=>s.replace(/\s+/g," ").trim();
function tr(v){
  const s=String(v??""),n=norm(s);if(!n||!/[A-Za-zÁÉÍÓÚáéíóúÑñ]/.test(n))return s;
  let r=map.get(n);
  if(r===undefined){const nums=n.match(/\d+/g)||[],p=map.get(n.replace(/\d+/g,"#"));if(p!==undefined){let i=0;r=p.replace(/#/g,()=>nums[i++]??"#");}}
  if(r===undefined){const m=n.match(/^[\s\p{Extended_Pictographic}️‍❓✎✦✧▶›]+\s*/u);if(m&&m[0].length<n.length){const t=n.slice(m[0].length),x=tr(t);if(x!==t)r=m[0]+x;}}
  if(r===undefined&&n.includes(" · ")){const parts=n.split(" · "),out=parts.map(tr);if(out.some((v,i)=>v!==parts[i]))r=out.join(" · ");}
  if(r===undefined&&/^Ese nombre ya lo usa otro jugador/.test(n))r="Это имя уже занято. Выбери другое.";
  if(r===undefined&&/^Elegí un nombre propio/.test(n))r="Выбери уникальное имя.";
  return r===undefined?s:s.match(/^\s*/)[0]+r+s.match(/\s*$/)[0];
}
window.GyaRuMenu=tr;
const skip="script,style,textarea,canvas,#perfilNombreTxt,[contenteditable]";
function walk(n){
  if(n.nodeType===3){if(n.parentElement&&!n.parentElement.closest(skip+",input")){const v=tr(n.nodeValue);if(v!==n.nodeValue)n.nodeValue=v;}return;}
  if(n.nodeType!==1||n.closest?.(skip))return;
  for(const a of ["placeholder","title","aria-label","alt"]){if(n.hasAttribute(a)){const v=n.getAttribute(a),t=tr(v);if(v!==t)n.setAttribute(a,t);}}
  for(const c of n.childNodes)walk(c);
}
function select(id){
  if(!["es","en","ru"].includes(id))return;
  const current=on()?"ru":(window.GYA_IDIOMA||"es");
  if(id===current){
    try{localStorage.setItem("gya_idioma",id==="ru"?"es":id);if(id==="ru")localStorage.setItem(KEY,"1");}catch(e){}
    return;
  }
  const url=new URL(location.href);
  try{if(id==="ru")localStorage.setItem(KEY,"1");else localStorage.removeItem(KEY);localStorage.setItem("gya_idioma",id==="ru"?"es":id);}catch(e){}
  if(id==="ru"){url.searchParams.set("lang","ru");}
  else if(url.searchParams.get("lang")==="ru"){url.searchParams.delete("lang");if(url.searchParams.get("game")==="egg"){url.searchParams.delete("game");url.searchParams.delete("ref");}}
  else if(url.searchParams.has("lang"))url.searchParams.set("lang",id);
  // Preserve a partially typed name when switching the registration language.
  try{const name=document.getElementById("perfilNombre"),profile=document.getElementById("pantPerfil");if(name&&profile&&profile.style.display!=="none")sessionStorage.setItem("gya_reg_lang_draft",name.value);}catch(e){}
  location.replace(url.href);
}
window.GyaRuMenuSelect=select;
window.GyaRuMenuOpenEgg=function(){
  if(window.GyaCampaign?.active&&window.GyaCampaign.lang==="ru"){void window.GyaCampaign.open();return;}
  location.assign(new URL("agarrame-un-huevo.html?lang=ru",location.href).href);
};
function paintPrincipal(){
  const b=document.getElementById("bBot");if(!b)return;
  const t=b.querySelector(".cta-txt");if(t&&!t.dataset.ruPrincipal){
    t.dataset.ruPrincipal="1";t.replaceChildren();
    const name=document.createElement("b");name.textContent="Лови яйцо!";
    const main=document.createElement("small");main.textContent="Главная игра · Играть сейчас";
    const desc=document.createElement("small");desc.textContent="Собери миллион яиц!";
    t.append(name,main,desc);
    const play=b.querySelector(".cta-play");if(play){const img=document.createElement("img");img.src="logo-agarrame-un-huevo-ru.png";img.alt="";img.style.cssText="width:100%;height:100%;object-fit:contain;border-radius:8px";play.replaceChildren(img);}
  }
  const r=document.getElementById("rondas");if(r)r.style.display="none";
}
function paintVitrina(){
  const v=document.getElementById("perfilVitrina");if(!v||v.dataset.ruVitrina)return;
  v.dataset.ruVitrina="1";
  const lema=v.querySelector(".pv-lema");if(lema)lema.textContent="Более 20 игр: играй один, с друзьями, онлайн или на телевизоре";
  const juegos=v.querySelector(".pv-juegos");
  if(juegos){const span=document.createElement("span"),img=document.createElement("img"),txt=document.createElement("small");img.src="logo-agarrame-un-huevo-ru.png";img.alt="";txt.textContent="Лови яйцо!";span.append(img,txt);juegos.prepend(span);}
  const tele=v.querySelector(".pv-tele");if(tele)tele.textContent="📺 На ТВ · 🌐 Онлайн · 👥 С друзьями";
  const em=v.querySelector(".pv-empeza");if(em)em.textContent="Создай игрока и начни играть 👇";
}
let obs=null;
function activar(){
  document.documentElement.lang="ru";paintPrincipal();paintVitrina();
  const roots=["setup","pantPerfil","capaRecuperar","capaTraer","capaMas","toast"].map(id=>document.getElementById(id)).filter(Boolean);
  roots.forEach(walk);
  if(!obs){obs=new MutationObserver(ms=>{for(const m of ms){if(m.type==="childList"){for(const n of m.addedNodes)walk(n);}else walk(m.target);}});
    roots.forEach(root=>obs.observe(root,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:["placeholder","title","aria-label","alt"]}));}
  pintarChip();
}
function pintarChip(){
  const ru=on();
  document.querySelectorAll("#idiomasChip [data-idioma],#perfilIdiomas [data-perfil-idioma]").forEach(b=>{
    const id=b.dataset.idioma||b.dataset.perfilIdioma,active=ru?id==="ru":id===(window.GYA_IDIOMA||"es");
    b.classList.toggle(b.dataset.idioma?"activo":"elegido",active);b.setAttribute("aria-pressed",String(active));
  });
  if(ru){const l=document.getElementById("bIdiomaTxt");if(l&&l.textContent!=="Язык: Русский")l.textContent="Язык: Русский";}
}
function boot(){
  const chip=document.getElementById("idiomasChip"),profile=document.getElementById("perfilIdiomas");
  for(const [host,attr] of [[chip,"idioma"],[profile,"perfilIdioma"]]){
    if(host&&!Array.from(host.querySelectorAll("button")).some(b=>b.dataset[attr]==="ru")){
      const b=document.createElement("button");b.type="button";b.dataset[attr]="ru";b.setAttribute("aria-label","Русский");b.textContent="🇷🇺";if(host===profile)b.className="perfil-pais-btn";host.appendChild(b);
    }
  }
  document.addEventListener("click",ev=>{
    const b=ev.target.closest?.("#idiomasChip [data-idioma],#perfilIdiomas [data-perfil-idioma]");
    if(!b)return;
    const id=b.dataset.idioma||b.dataset.perfilIdioma;
    if(id==="ru"||on()){ev.preventDefault();ev.stopImmediatePropagation();select(id);}
  },true);
  try{const draft=sessionStorage.getItem("gya_reg_lang_draft");if(draft!==null){sessionStorage.removeItem("gya_reg_lang_draft");const name=document.getElementById("perfilNombre");if(name)name.value=draft;}}catch(e){}
  if(on())activar();else pintarChip();
}
document.addEventListener("gya-idioma",()=>{if(on())document.documentElement.lang="ru";setTimeout(pintarChip,0);});
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",boot,{once:true});else boot();
})();
