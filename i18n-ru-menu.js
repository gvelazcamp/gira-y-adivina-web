/* Menú de inicio en ruso (bandera 🇷🇺). Solo traduce la pantalla #setup; el juego sigue en español. */
(function(){
"use strict";
const KEY="gya_menu_ru";
const on=()=>{try{return localStorage.getItem(KEY)==="1";}catch(e){return false;}};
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
Cultura. Amigos. Trivia. Rioplatense.|Культура. Друзья. Викторина. Рио-де-ла-Плата.`;
const map=new Map(pairs.split("\n").map(l=>l.split("|")));
const norm=s=>s.replace(/\s+/g," ").trim();
function tr(v){
  const s=String(v??""),n=norm(s);if(!n||!/[A-Za-zÁÉÍÓÚáéíóúÑñ]/.test(n))return s;
  let r=map.get(n);
  if(r===undefined){const nums=n.match(/\d+/g)||[],p=map.get(n.replace(/\d+/g,"#"));if(p!==undefined){let i=0;r=p.replace(/#/g,()=>nums[i++]??"#");}}
  if(r===undefined){const m=n.match(/^[\s\p{Extended_Pictographic}️‍❓✎✦✧▶›]+\s*/u);if(m&&m[0].length<n.length){const t=n.slice(m[0].length),x=tr(t);if(x!==t)r=m[0]+x;}}
  return r===undefined?s:s.match(/^\s*/)[0]+r+s.match(/\s*$/)[0];
}
window.GyaRuMenu=tr;
const skip="script,style,textarea,input,canvas,#perfilNombreTxt";
function walk(n){
  if(n.nodeType===3){if(n.parentElement&&!n.parentElement.closest(skip)){const v=tr(n.nodeValue);if(v!==n.nodeValue)n.nodeValue=v;}return;}
  if(n.nodeType!==1||n.matches?.(skip))return;
  for(const a of ["placeholder","title","aria-label","alt"]){if(n.hasAttribute(a)){const v=n.getAttribute(a),t=tr(v);if(v!==t)n.setAttribute(a,t);}}
  for(const c of n.childNodes)walk(c);
}
function boot(){
  const chip=document.getElementById("idiomasChip");
  if(chip&&!chip.querySelector('[data-idioma="ru"]')){
    const b=document.createElement("button");b.type="button";b.dataset.idioma="ru";b.setAttribute("aria-label","Русский");b.textContent="🇷🇺";chip.appendChild(b);
  }
  if(chip)chip.querySelectorAll("[data-idioma]").forEach(b=>{b.onclick=ev=>{
    ev.stopImmediatePropagation();const id=b.dataset.idioma;
    if(id==="ru"){if(on())return;try{localStorage.setItem(KEY,"1");}catch(e){}activar();pintarChip();return;}
    const eraRu=on();try{localStorage.removeItem(KEY);}catch(e){}
    if(id==="en"){try{localStorage.setItem("gya_idioma","en");}catch(e){}location.reload();return;}
    if(eraRu){try{localStorage.setItem("gya_idioma","es");}catch(e){}location.reload();return;}
    if((window.GYA_IDIOMA||"es")!==id)window.gyaCambiarIdioma?.(id);
  };});
  if(on())activar();else pintarChip();
}
let obs=null;
function activar(){
  const s=document.getElementById("setup");if(!s)return;
  document.documentElement.lang="ru";walk(s);
  if(!obs){obs=new MutationObserver(ms=>{for(const m of ms){if(m.type==="childList"){for(const n of m.addedNodes)walk(n);}else walk(m.target);}});
    obs.observe(s,{subtree:true,childList:true,characterData:true});}
  pintarChip();
}
function pintarChip(){
  const chip=document.getElementById("idiomasChip");if(!chip)return;
  const ru=on();
  chip.querySelectorAll("[data-idioma]").forEach(b=>{const id=b.dataset.idioma;b.classList.toggle("activo",ru?id==="ru":id===(window.GYA_IDIOMA||"es"));});
}
document.addEventListener("gya-idioma",()=>setTimeout(pintarChip,0));
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",boot,{once:true});else boot();
})();
