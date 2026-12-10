/* Ruso dentro de los juegos (10/12/2026, Gonzalo: "tercera etapa").
   Con la bandera 🇷🇺 (gya_menu_ru=1) los juegos preparados corren en su modo inglés por dentro
   (datos propios en ruso, alfabeto cirílico) y lo que se ve se pasa al ruso:
   gyaT(es,en) devuelve el ruso del texto inglés, y los textos del DOM dentro de #extShell
   se traducen español→inglés (diccionario de i18n.js) →ruso (diccionarios de cada juego, claves en inglés).
   Si falta una traducción queda en inglés. Cada juego agrega sus frases con gyaRuAgregar(`english|русский`). */
(function(){
"use strict";
let ru=false;try{ru=localStorage.getItem("gya_menu_ru")==="1";}catch(e){}
window.GYA_RU=ru;
window.GYA_RU_JUEGOS=["ahorcado-rioplatense","palabra-secreta","sopa-fugaz","rosco-rioplatense","tutti-frutti"];
const MAP=new Map(),REGLAS=[];
const RAICES="#extShell,.pf-capa,.pantalla-fija,#popTeleNov,.tf-pop,.tf-modos,[data-ru-raiz]";
const norm=s=>String(s).replace(/\s+/g," ").trim();
window.gyaRuAgregar=function(txt,reglas){for(const l of String(txt).split("\n")){const i=l.indexOf("|");if(i>0)MAP.set(norm(l.slice(0,i)),l.slice(i+1).trim());}if(reglas)REGLAS.push(...reglas);
  if(ru&&window.gyaRuPintar&&document.body)setTimeout(()=>document.querySelectorAll(RAICES).forEach(window.gyaRuPintar),0);};
const PREF=/^[\s\p{Extended_Pictographic}️‍✓✔✕✖←→▶◀⏳⏱️🎯·•\-–—:]+/u;
function buscar(n){
  let r=MAP.get(n);if(r!==undefined)return r;
  const m=n.match(PREF);if(m&&m[0].length<n.length){const x=buscar(n.slice(m[0].length));if(x!==undefined)return m[0]+x;}
  const f=n.match(/[\s!?.:…]+$/);if(f&&f[0].length<n.length){const x=MAP.get(n.slice(0,-f[0].length));if(x!==undefined)return x+f[0];}
  if(/\d/.test(n)){const nums=n.match(/\d+(?:[.,]\d+)*/g),k=n.replace(/\d+(?:[.,]\d+)*/g,"#");let p=MAP.get(k);
    if(p===undefined){const mm=k.match(PREF);if(mm&&mm[0].length<k.length){const x=MAP.get(k.slice(mm[0].length));if(x!==undefined)p=mm[0]+x;}}
    if(p!==undefined){let i=0;return p.replace(/#/g,()=>nums[i++]??"#");}}
  for(const [re,fn] of REGLAS){const mm=n.match(re);if(mm)return typeof fn==="function"?fn(...mm):n.replace(re,fn);}
  if(n.includes(" · ")){const ps=n.split(" · "),out=ps.map(x=>buscar(x)??x);if(out.some((v,i)=>v!==ps[i]))return out.join(" · ");}
  return undefined;
}
function enRuso(t,inglesSiFalta){
  if(t==null)return t;const s=String(t),n=norm(s);if(!n||!/[A-Za-zÁÉÍÓÚáéíóúÑñ]/.test(n))return s;
  let r=buscar(n);
  if(r===undefined&&window.gyaEsAEn){const en=window.gyaEsAEn(n);if(en){r=buscar(norm(en));if(r===undefined&&inglesSiFalta)r=en;}}
  return r===undefined?s:s.match(/^\s*/)[0]+r+s.match(/\s*$/)[0];
}
window.gyaRu=enRuso;
/* Plural ruso: plural(5,"буква","буквы","букв") */
window.gyaRuPlural=function(n,a,b,c){n=Math.abs(+n)%100;const d=n%10;return n>10&&n<20?c:d===1?a:d>=2&&d<=4?b:c;};
if(!ru)return;
document.documentElement.lang="ru";
const tOrig=window.gyaT;
/* Dentro de #extShell (lobby y juegos) se traduce y, si falta, queda en inglés; afuera, si no hay ruso, sigue en español
   para que lo traduzca el menú ruso (i18n-ru-menu.js). */
/* Solo cuando el juego abierto es uno de los que tienen diccionario ruso (los demás los traduce i18n-ru-games.js desde el español). */
const enJuegos=()=>{const sh=document.getElementById("extShell");return !!(sh&&(!sh.hidden||document.querySelector(".pantalla-fija,.pf-capa"))&&window.GYA_RU_JUEGOS.includes(sh.dataset.juego));};
function exacto(es,en){let r=en!=null?buscar(norm(en)):undefined;if(r===undefined&&es!=null){r=buscar(norm(es));if(r===undefined&&window.gyaEsAEn){const x=window.gyaEsAEn(norm(es));if(x)r=buscar(norm(x));}}return r;}
const bordes=(src,r)=>{src=String(src??"");return src.match(/^\s*/)[0]+String(r).trim()+src.match(/\s*$/)[0];};
window.gyaT=function(es,en){const r=exacto(es,en);if(r!==undefined)return bordes(en??es,r);return enJuegos()?(en??es):es;};
window.gyaTexto=function(es){const r=exacto(es,null);return r!==undefined?bordes(es,r):es;};
window.gyaEn=function(){return window.GYA_IDIOMA==="en"||enJuegos();};
const SKIP="script,style,textarea,canvas,input,[contenteditable],[data-no-ru]";
const ATR=["placeholder","title","aria-label","alt"];
function walk(n){
  if(n.nodeType===3){const p=n.parentElement;if(p&&!p.closest(SKIP)){const v=enRuso(n.nodeValue,enJuegos());if(v!==n.nodeValue)n.nodeValue=v;}return;}
  if(n.nodeType!==1)return;
  if(n.matches(SKIP)){if(n.matches("input,textarea")&&!n.closest("[data-no-ru]"))for(const a of ATR)if(n.hasAttribute(a)){const v=n.getAttribute(a),t=enRuso(v,enJuegos());if(t!==v)n.setAttribute(a,t);}return;}
  for(const a of ATR)if(n.hasAttribute(a)){const v=n.getAttribute(a),t=enRuso(v,enJuegos());if(t!==v)n.setAttribute(a,t);}
  for(const c of n.childNodes)walk(c);
}
window.gyaRuPintar=walk;
const dentro=n=>{const el=n.nodeType===1?n:n.parentElement;return !!el?.closest?.(RAICES);};
let pend=new Set(),prog=false;
function flush(){prog=false;const xs=[...pend];pend.clear();for(const n of xs)if(n.isConnected)walk(n);}
const obs=new MutationObserver(ms=>{for(const m of ms){if(m.type==="childList"){for(const n of m.addedNodes)if(dentro(n))pend.add(n);}else if(dentro(m.target))pend.add(m.target);}
  if(pend.size&&!prog){prog=true;queueMicrotask(flush);}});
const go=()=>{obs.observe(document.body,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:ATR});document.querySelectorAll(RAICES).forEach(walk);};
if(document.body)go();else document.addEventListener("DOMContentLoaded",go,{once:true});
/* Textos comunes del contenedor de juegos */
window.gyaRuAgregar(`More games|Ещё игры
Back|Назад
Exit|Выйти
✕ Exit|✕ Выйти
Play|Играть
Play again|Играть снова
Play another|Сыграть в другую
Try another|Попробовать другую
Points|Очки
Best|Рекорд
Record|Рекорд
Share|Поделиться
Loading…|Загрузка…
Close|Закрыть
Continue|Продолжить
Start|Начать
Yes|Да
No|Нет
Cancel|Отмена
Solo|Один
With a friend|С другом
Online|Онлайн
Rules|Правила
How to play|Как играть
Level|Уровень
Lives|Жизни
Time|Время
Score|Очки
Results|Результаты
You won!|Ты победил!
You lost|Ты проиграл
Draw|Ничья
Waiting…|Ожидание…
Next|Далее
Menu|Меню
⟵ Extensions|⟵ Все игры
Extensions|Все игры
⟵ Back to Extensions|⟵ Назад ко всем играм
← Back to Extensions|← Назад ко всем играм
Back to Extensions|Назад ко всем играм
TV|ТВ
Modo TV|Режим ТВ
TV mode|Режим ТВ
TV mode, optional landscape|Режим ТВ, можно горизонтально
Vos|Ты
Close|Закрыть
NEW!|НОВИНКА!
New game!|Новая игра!
The chickens escaped!<br>6 maps and a million eggs.<br><b>Can you collect them all?</b>|Куры сбежали!<br>6 карт и миллион яиц.<br><b>Сможешь собрать их все?</b>
The chickens escaped!|Куры сбежали!
6 maps and a million eggs.|6 карт и миллион яиц.
Can you collect them all?|Сможешь собрать их все?
Imagine playing on your TV!|Представь игру на телевизоре!
Your phone becomes the controller.|Телефон становится пультом.
Available on TV, PC and More Games.|Доступно на ТВ, ПК и в разделе «Ещё игры».
▶ Play now!|▶ Играть сейчас!
Play now!|Играть сейчас!
Not now|Не сейчас
Play more Girá y Adiviná games|Больше игр Girá y Adiviná
✦ MORE GAMES, MORE CHALLENGES|✦ БОЛЬШЕ ИГР, БОЛЬШЕ ВЫЗОВОВ
MORE GAMES, MORE CHALLENGES|БОЛЬШЕ ИГР, БОЛЬШЕ ВЫЗОВОВ
Pick a game from the Girá y Adiviná universe. Play free, without spending lives or coins.|Выбери игру из вселенной Girá y Adiviná. Играй бесплатно, без жизней и монет.
All|Все
🤝 Team|🤝 Команда
⚔️ Vs friend|⚔️ Против друга
🎉 Party|🎉 Вечеринка
⚔️ Challenge a friend|⚔️ Вызови друга
Screens|Экраны
📱 Phone|📱 Телефон
1 vs 1, each on their own phone|1 на 1, каждый со своего телефона
Listo para jugar|Готово к игре
Ready to play|Готово к игре
Filtrar juegos|Фильтр игр
Filter games|Фильтр игр
Screen mode|Режим экрана
Ahorcado Rioplatense|Виселица
The wheel picks a category; guess the word|Колесо выбирает тему, угадай слово
Rosco|Роско
El Rosco|Роско
Tutti Frutti|Тутти Фрутти
Sopa Fugaz|Быстрый филворд
Word Search Rush|Быстрый филворд
Palabra Secreta|Секретное слово
Secret Word|Секретное слово
La ruleta elige la categoría, adiviná la palabra|Колесо выбирает тему, угадай слово
Cada uno con su celular: letra al azar y ¡BASTA!|Каждый со своего телефона: случайная буква и «СТОП!»
Adiviná palabras y subí de nivel: cada vez tenés menos intentos|Угадывай слова и проходи уровни: попыток всё меньше
Girá, leé la pista y descubrí la palabra|Крути, читай подсказку и отгадай слово
Sopa de letras gigante: tableros con forma y contra reloj|Огромный филворд: фигурные поля и игра на время
📲 Share result|📲 Поделиться результатом
Share result|Поделиться результатом
Points: #. Best: #.|Очки: #. Рекорд: #.`,[[/^Add to favorites: (.+)$/,(_,n)=>"Добавить в избранное: "+(buscar(n)??n)],[/^Remove from favorites: (.+)$/,(_,n)=>"Убрать из избранного: "+(buscar(n)??n)],[/^\+(\d+) in (\d+:\d+)$/,(_,a,t)=>"+"+a+" через "+t]]);
})();
