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

/* Catálogo RU completo: mismas etiquetas y descripciones que EN, con plurales rusos. */
window.gyaRuAgregar("Silabario Rioplatense|Слоги\nSyllable Board|Слоги\nArmá la respuesta con las sílabas del tablero que gira|Составь ответ из слогов на вращающемся поле\nBuild the answer with the syllables on the spinning board|Составь ответ из слогов на вращающемся поле\nRueda de Letras|Колесо букв\nLetter Wheel|Колесо букв\nCompletá el crucigrama uniendo letras|Заполни кроссворд, соединяя буквы\nComplete the crossword by joining letters|Заполни кроссворд, соединяя буквы\nDuelo de Conocimiento|Дуэль знаний\nKnowledge Duel|Дуэль знаний\nBanderas, matemática, famosos y fútbol · Contra BOT u online con micrófono|Флаги, математика, знаменитости и футбол · С компьютером или онлайн с микрофоном\nFlags, maths, celebrities and soccer · Against a BOT or online with microphone|Флаги, математика, знаменитости и футбол · С компьютером или онлайн с микрофоном\nBOT · Online · Voz|Компьютер · Онлайн · Голос\nBOT · Online · Voice|Компьютер · Онлайн · Голос\nVoz|Голос\nVoice|Голос\nPalabras Cruzadas|Кроссворды\nCrosswords|Кроссворды\nCrucigramas con pistas rioplatenses: completá horizontales y verticales|Решай кроссворды: слова по горизонтали и вертикали\nCrosswords with Rio de la Plata clues: fill in across and down|Решай кроссворды: слова по горизонтали и вертикали\nLínea del tiempo|Линия времени\nTimeline|Линия времени\nUbicá cada hecho de Uruguay, Argentina y el mundo en su año|Определи год каждого события в мировой истории\nPlace each event from Uruguay, Argentina and the world in its year|Определи год каждого события в мировой истории\nContra Reloj|На время\nAgainst the Clock|На время\nDescribí 5 palabras antes de que termine el tiempo · 4+ jugadores|Объясни 5 слов до истечения времени · от 4 игроков\nDescribe 5 words before time runs out · 4+ players|Объясни 5 слов до истечения времени · от 4 игроков\nImpostor|Самозванец\nTodos tienen la misma palabra… menos uno|У всех одно и то же слово… кроме одного игрока\nEveryone has the same word… except one|У всех одно и то же слово… кроме одного игрока\nMímica rioplatense|Крокодил\nRioplatense Charades|Крокодил\nMímica|Крокодил\nCharades|Крокодил\nActuá sin hablar, tu equipo adivina|Показывай без слов, а команда пусть угадывает\nAct without speaking, your team guesses|Показывай без слов, а команда пусть угадывает\nCanta la Canción|Спой песню\nSing the Song|Спой песню\nCantá una canción con la palabra antes de que se acabe el tiempo|Спой песню с заданным словом, пока не вышло время\nSing a song with the word before time runs out|Спой песню с заданным словом, пока не вышло время\n¿Quién soy?|Кто я?\nWho am I?|Кто я?\nCelular en la frente: adiviná la palabra|Приложи телефон ко лбу и угадай слово\nPhone on your forehead: guess the word|Приложи телефон ко лбу и угадай слово\nBomba|Бомба\nBomb|Бомба\nDecí una palabra y pasala antes de que explote|Назови слово и передай телефон до взрыва\nSay a word and pass it before it explodes|Назови слово и передай телефон до взрыва\n¿Qué número soy?|Какое я число?\nWhat number am I?|Какое я число?\nPreguntas por voz: da vuelta el celular y acertá en 30 segundos|Голосовые вопросы: переверни телефон и угадай за 30 секунд\nVoice questions: flip the phone and get it right in 30 seconds|Голосовые вопросы: переверни телефон и угадай за 30 секунд\n🤝 Colaborativos|🤝 Совместные игры\n🤝 Co-op|🤝 Совместные игры\nColaborativos|Совместные игры\nCo-op|Совместные игры\nJueguen juntos en el mismo tablero|Играйте вместе на одном поле\nPlay together on the same board|Играйте вместе на одном поле\n🎉 Juegos de previa|🎉 Игры для компании\n🎉 Party games|🎉 Игры для компании\nJuegos de previa|Игры для компании\nParty games|Игры для компании\nPara jugar en grupo con un solo celular|Играйте компанией на одном телефоне\nTo play in a group with a single phone|Играйте компанией на одном телефоне\n🔥 Más populares|🔥 Популярные игры\n🔥 Most popular|🔥 Популярные игры\nLos que más se juegan|Самые популярные игры\nThe most played|Самые популярные игры\n🏆 Desafíos|🏆 Испытания\n🏆 Challenges|🏆 Испытания\nSuperá tus récords|Побей свои рекорды\nBeat your records|Побей свои рекорды\n❤️ Mis favoritos|❤️ Избранное\n❤️ My favorites|❤️ Избранное\nTocá el corazón de un juego para tenerlo acá|Нажми на сердечко, чтобы добавить игру сюда\nTap a game's heart to keep it here|Нажми на сердечко, чтобы добавить игру сюда\nDesafiá a un amigo, cada uno en su celular|Брось вызов другу: каждый на своём телефоне\nChallenge a friend, each on their own phone|Брось вызов другу: каждый на своём телефоне\n🧪 Prueba|🧪 Бета\n🧪 Beta|🧪 Бета\nPrueba|Бета\nBeta|Бета\nPróximamente|Скоро\nComing soon|Скоро\nPuzzle|Пазлы\nArmá rompecabezas de dibujos y ciudades|Собирай пазлы с рисунками и городами\nBuild jigsaw puzzles of drawings and cities|Собирай пазлы с рисунками и городами\nGirá y encajá|Сортировка фигур\nSpin & Fit|Сортировка фигур\nClasificá las fichas que caen y giralas para entrar por el huequito|Сортируй падающие фигурки и поворачивай их, чтобы они прошли в отверстие\nSort the falling tiles and spin them to fit through the gap|Сортируй падающие фигурки и поворачивай их, чтобы они прошли в отверстие\nNo te caigas|Не упади\nDon't Fall|Не упади\nSorteá un rival, descubrí las palabras y evitá la caída|Выбери соперника, угадывай слова и не упади\nDraw a rival, uncover the words and avoid the fall|Выбери соперника, угадывай слова и не упади\nFrases en Giro|Собери фразу\nSpinning Phrases|Собери фразу\nOrdená frases entre giros y señuelos|Составляй фразы, не попадаясь на ложные варианты\nPut phrases in order between spins and decoys|Составляй фразы, не попадаясь на ложные варианты\nMemoria en Giro|Игра на память\nSpinning Memory|Игра на память\nEncontrá los pares antes de que giren|Найди пары, пока карточки не перевернулись\nFind the pairs before they flip|Найди пары, пока карточки не перевернулись\n100 Rioplatenses Dicen|100 ответов\n100 Locals Say|100 ответов\nGirá por un tema y descubrí el panel|Вращай колесо, выбирай тему и открывай ответы\nSpin for a topic and uncover the board|Вращай колесо, выбирай тему и открывай ответы\nJuegos en la tele|Игры на ТВ\nTV games|Игры на ТВ\nLa tele muestra el juego y respondés desde el celular|Игра отображается на ТВ, а ответы даёшь с телефона\nThe TV shows the game and you answer from your phone|Игра отображается на ТВ, а ответы даёшь с телефона\nEl Trato Sucio|Грязная сделка\nThe Dirty Deal|Грязная сделка\nPactos, sospechas y traiciones · prueba contra bots|Союзы, подозрения и предательства · тест с компьютером\nPacts, suspicion and betrayal · test against bots|Союзы, подозрения и предательства · тест с компьютером\nTruco Uruguayo|Уругвайское труко\nUruguayan Truco|Уругвайское труко\nMuestra, flor, envido y truco contra la computadora|Карточная игра труко против компьютера\nMuestra, flor, envido and truco against the computer|Карточная игра труко против компьютера\nContra la compu|Против компьютера\nAgainst the computer|Против компьютера\nDuelo contra bots|Дуэль с компьютером\nDuel against bots|Дуэль с компьютером\nSimulador 3D|3D-симулятор\n3D simulator|3D-симулятор\nSimulador 3D · Recolectá un millón de huevos|3D-симулятор · Собери миллион яиц\n3D simulator · Collect one million eggs|3D-симулятор · Собери миллион яиц\nJugadores|Игроки\nPlayers|Игроки\nCambiar jugadores|Сменить игроков\nChange players|Сменить игроков\nOtra ronda|Ещё раунд\nAnother round|Ещё раунд\nElegí una categoría|Выбери категорию\nChoose a category|Выбери категорию\nMezcla|Смешанные\nMix|Смешанные\nTu palabra es|Твоё слово\nYour word is|Твоё слово\nQue nadie más mire la pantalla|Никто другой не должен смотреть на экран\nMake sure nobody else sees the screen|Никто другой не должен смотреть на экран\nVer mi palabra|Показать моё слово\nSee my word|Показать моё слово\nNo la digas: decí algo relacionado.|Не называй слово: дай связанную с ним подсказку.\nDon't say it: say something related.|Не называй слово: дай связанную с ним подсказку.\nDisimulá: escuchá a los demás y decí algo que encaje.|Не выдавай себя: слушай остальных и дай подходящую подсказку.\nBlend in: listen to the others and say something that fits.|Не выдавай себя: слушай остальных и дай подходящую подсказку.\nIr a votar|Голосовать\nGo vote|Голосовать\nPónganse de acuerdo y toquen al más votado|Обсудите и выберите игрока с большинством голосов\nAgree and tap the most voted|Обсудите и выберите игрока с большинством голосов\nNo adivinó|Не угадал\nDidn't guess|Не угадал\nAdivinó|Угадал\nGuessed it|Угадал\nPasar|Пропустить\nSkip|Пропустить\nEmpezar|Начать\nStart|Начать\nCorrecto|Правильно\nCorrect|Правильно\nIncorrecto|Неверно\nIncorrect|Неверно\nPuntos|Очки\nPoints|Очки\nTiempo|Время\nTime|Время\nRonda|Раунд\nRound|Раунд\nNivel|Уровень\nLevel|Уровень\nAciertos|Верные ответы\nHits|Верные ответы\nJugá de nuevo|Играть снова\nPlay again|Играть снова\nLínea del Tiempo|Линия времени\nBOT · Онлайн · Voz|Компьютер · Онлайн · Голос\nBanderas, matemática, famosos y fútbol|Флаги, математика, знаменитости и футбол\nContra BOT u online con micrófono|С компьютером или онлайн с микрофоном",[
[/^(?:Mejor|Best):\s*(\d+)\s*(puntos|points|partidas?|games?|rondas?|rounds?|aciertos|hits|resueltos?|solved|armados?|built|pares|pairs|palabras|words|victorias|wins|segundos|seconds)$/i,(_,n,u)=>{
const grupos=[[/^(puntos|points)$/i,"очко","очка","очков"],[/^(partidas?|games?)$/i,"игра","игры","игр"],[/^(rondas?|rounds?)$/i,"раунд","раунда","раундов"],[/^(aciertos|hits)$/i,"верный ответ","верных ответа","верных ответов"],[/^(resueltos?|solved)$/i,"решённый кроссворд","решённых кроссворда","решённых кроссвордов"],[/^(armados?|built)$/i,"собранный пазл","собранных пазла","собранных пазлов"],[/^(pares|pairs)$/i,"пара","пары","пар"],[/^(palabras|words)$/i,"слово","слова","слов"],[/^(victorias|wins)$/i,"победа","победы","побед"],[/^(segundos|seconds)$/i,"секунда","секунды","секунд"]];
const g=grupos.find(x=>x[0].test(u));return "Рекорд: "+n+" "+window.gyaRuPlural(n,...g.slice(1));}],
[/^(?:Mejor|Best):\s*(?:Nivel|Level)\s*(\d+)$/i,(_,n)=>"Рекорд: уровень "+n],
[/^(?:Agregar a favoritos:|Add to favorites:)\s*(.+)$/,(_,n)=>"Добавить в избранное: "+(buscar(n)??n)],
[/^(?:Sacar de favoritos:|Remove from favorites:)\s*(.+)$/,(_,n)=>"Убрать из избранного: "+(buscar(n)??n)]
]);

/* Russian party game UI (same English/Spanish keys). */
window.gyaRuAgregar("Pasen el celular: cada uno ve su <b>carta en secreto</b>.|Передавайте телефон: каждый смотрит свою <b>карту тайно</b>.\nPass the phone around: everyone sees their <b>card in secret</b>.|Передавайте телефон: каждый смотрит свою <b>карту тайно</b>.\nTodos tienen la <b>misma palabra</b> menos el impostor, que solo ve la categoría.|У всех <b>одно слово</b>, кроме самозванца, который видит только категорию.\nEveryone has the <b>same word</b> except the impostor, who only sees the category.|У всех <b>одно слово</b>, кроме самозванца, который видит только категорию.\nPor turnos, cada uno dice una palabra <b>relacionada</b> sin regalarla.|По очереди называйте <b>связанные слова</b>, не раскрывая ответ.\nTake turns saying a <b>related</b> word without giving it away.|По очереди называйте <b>связанные слова</b>, не раскрывая ответ.\nAl final <b>votan</b> quién es el impostor.|В конце <b>голосуйте</b>, кто самозванец.\nAt the end you <b>vote</b> on who the impostor is.|В конце <b>голосуйте</b>, кто самозванец.\nTodos ven la misma palabra menos el impostor. Cada uno dice una palabra relacionada y votan quién es.|Все видят одно слово, кроме самозванца. Давайте подсказки и голосуйте, кто самозванец.\nEveryone sees the same word except the impostor. Each person says a related word and you vote on who it is.|Все видят одно слово, кроме самозванца. Давайте подсказки и голосуйте, кто самозванец.\nImpostores|Самозванцы\nImpostors|Самозванцы\n1 impostor|1 самозванец\n2 impostores|2 самозванца\n2 impostors|2 самозванца\nTocá una categoría para repartir las palabras|Выбери категорию, чтобы раздать слова\nTap a category to deal the words|Выбери категорию, чтобы раздать слова\nInvitar por WhatsApp|Пригласить через WhatsApp\nInvite on WhatsApp|Пригласить через WhatsApp\nPasale el celular a|Передай телефон игроку\nPass the phone to|Передай телефон игроку\nSOS EL IMPOSTOR|ТЫ САМОЗВАНЕЦ\nYOU ARE THE IMPOSTOR|ТЫ САМОЗВАНЕЦ\nCategoría|Категория\nCategory|Категория\nYa la vi · Empezar ➜|Посмотрел · Начать ➜\nGot it · Start ➜|Посмотрел · Начать ➜\nYa la vi · Ocultar y pasar ➜|Посмотрел · Скрыть и передать ➜\nGot it · Hide and pass ➜|Посмотрел · Скрыть и передать ➜\nEmpieza|Начинает\nStarts|Начинает\nEn ronda, cada uno dice <b>una palabra</b> relacionada con la suya. Pueden dar 2 o 3 vueltas.|По кругу каждый называет <b>одно слово</b>, связанное со своим. Можно сделать 2 или 3 круга.\nGo around the circle: everyone says <b>one word</b> related to theirs. You can do 2 or 3 rounds.|По кругу каждый называет <b>одно слово</b>, связанное со своим. Можно сделать 2 или 3 круга.\nHay <b>2 impostores</b>|Есть <b>2 самозванца</b>\nThere are <b>2 impostors</b>|Есть <b>2 самозванца</b>\nHay <b>1 impostor</b>|Есть <b>1 самозванец</b>\nThere is <b>1 impostor</b>|Есть <b>1 самозванец</b>\nentre ustedes|среди вас\namong you|среди вас\n¿Quién es el impostor?|Кто самозванец?\nWho is the impostor?|Кто самозванец?\n🎉 ¡Ganaron los jugadores!|🎉 Игроки победили!\n🎉 The players win!|🎉 Игроки победили!\n😈 ¡El impostor adivinó la palabra!|😈 Самозванец угадал слово!\n😈 The impostor guessed the word!|😈 Самозванец угадал слово!\n😈 ¡Ganó el impostor!|😈 Самозванец победил!\n😈 The impostor wins!|😈 Самозванец победил!\nLos impostores eran|Самозванцами были\nThe impostors were|Самозванцами были\nEl impostor era|Самозванцем был\nThe impostor was|Самозванцем был\nLa palabra era|Загаданное слово\nThe word was|Загаданное слово\nVotaron a|Вы проголосовали за\nYou voted for|Вы проголосовали за\nJugador|Игрок\nPlayer|Игрок\nLugares|Места\nPlaces|Места\nComidas|Еда\nFood|Еда\nDeportes|Спорт\nSports|Спорт\nTransportes|Транспорт\nTransport|Транспорт\nRopa|Одежда\nClothes|Одежда\nMomentos|Ситуации\nMoments|Ситуации\nCasa|Дом\nHome|Дом\nDos equipos: uno <b>actúa sin hablar</b> y su equipo adivina.|Две команды: один игрок <b>показывает без слов</b>, его команда угадывает.\nTwo teams: one <b>acts without speaking</b> and their team guesses.|Две команды: один игрок <b>показывает без слов</b>, его команда угадывает.\nSalen frases cortas mezcladas: cada una que adivinan vale <b>1 punto</b>.|Появляются короткие фразы: за каждую угаданную фразу <b>1 очко</b>.\nShort mixed phrases come up: each one they guess is worth <b>1 point</b>.|Появляются короткие фразы: за каждую угаданную фразу <b>1 очко</b>.\nSi adivinan sale otra; si se traban, <b>Pasar</b> (no suma).|Угадали — следующая фраза; не получается — <b>Пропустить</b> (без очков).\nIf they guess it, another comes up; if stuck, <b>Skip</b> (no point).|Угадали — следующая фраза; не получается — <b>Пропустить</b> (без очков).\nGana el primer equipo que llega a los <b>puntos elegidos</b>.|Побеждает команда, первой набравшая <b>заданное число очков</b>.\nThe first team to reach the <b>chosen points</b> wins.|Побеждает команда, первой набравшая <b>заданное число очков</b>.\nActuá <b>sin hablar</b>. Tu equipo adivina.|Показывай <b>без слов</b>. Твоя команда угадывает.\nAct <b>without speaking</b>. Your team guesses.|Показывай <b>без слов</b>. Твоя команда угадывает.\nEquipos|Команды\nTeams|Команды\nTiempo por turno|Время на ход\nTime per turn|Время на ход\nGana el que llega a|Побеждает тот, кто наберёт\nFirst to reach|Побеждает тот, кто наберёт\npts|очк.\nAbrir el telón|Открыть занавес\nRaise the curtain|Открыть занавес\nCómo se juega|Как играть\nHow to play|Как играть\nInvitar|Пригласить\nInvite|Пригласить\nSube al escenario|Выходит на сцену\nTake the stage|Выходит на сцену\n¡Acción!|Начали!\nAction!|Начали!\nSin hablar · sin señalar cosas|Не говори и не указывай на предметы\nNo talking · no pointing at things|Не говори и не указывай на предметы\n¡Adivinaron! +1|Угадали! +1\nGuessed it! +1|Угадали! +1\n¡Se cierra el telón!|Занавес закрывается!\nThe curtain falls!|Занавес закрывается!\npasó|пропущено\nskipped|пропущено\nNo llegaron a adivinar ninguna.|Не угадали ни одной фразы.\nThey didn't guess any.|Не угадали ни одной фразы.\nAplausos de pie|Бурные аплодисменты\nStanding ovation|Бурные аплодисменты\nRevancha|Реванш\nRematch|Реванш\nCambiar equipos|Сменить команды\nChange teams|Сменить команды\nRojos|Красные\nReds|Красные\nAzules|Синие\nBlues|Синие\n<ol><li>Pasale el celular al que actúa; su equipo no mira.</li><li>Le sale una frase corta al azar: si la adivinan, suma 1 punto.</li><li>La actúa sin hablar ni señalar cosas. Si adivinan, ✔ y sale otra.</li><li>Si se traba, <b>Pasar</b> (no suma) y sale otra.</li><li>Cuando suena el tiempo, le toca al otro equipo.</li></ol>|<ol><li>Передай телефон игроку, который показывает; команда не смотрит.</li><li>Появится случайная короткая фраза. Угадали — +1 очко.</li><li>Показывай без слов и не указывай на предметы. Угадали — ✔ и следующая фраза.</li><li>Не получается — <b>Пропустить</b> без очков.</li><li>Когда время вышло, ход другой команды.</li></ol>\n<ol><li>Hand the phone to the actor; their team doesn't look.</li><li>A short random phrase comes up: if they guess it, +1 point.</li><li>Act it out without speaking or pointing at things. If they guess, ✔ and another comes up.</li><li>If stuck, <b>Skip</b> (no point) and another comes up.</li><li>When time is up, it's the other team's turn.</li></ol>|<ol><li>Передай телефон игроку, который показывает; команда не смотрит.</li><li>Появится случайная короткая фраза. Угадали — +1 очко.</li><li>Показывай без слов и не указывай на предметы. Угадали — ✔ и следующая фраза.</li><li>Не получается — <b>Пропустить</b> без очков.</li><li>Когда время вышло, ход другой команды.</li></ol>\nPonete el celular en la <b>frente</b> sin mirar la pantalla.|Приложи телефон ко <b>лбу</b>, не глядя на экран.\nHold the phone on your <b>forehead</b> without looking at the screen.|Приложи телефон ко <b>лбу</b>, не глядя на экран.\nTus amigos te <b>describen</b> la palabra sin decirla.|Друзья <b>описывают</b> слово, не называя его.\nYour friends <b>describe</b> the word without saying it.|Друзья <b>описывают</b> слово, не называя его.\n<b>Un toque</b> si acertaste · <b>dos toques rápidos</b> para pasar.|<b>Одно касание</b>, если угадал · <b>два быстрых касания</b>, чтобы пропустить.\n<b>One tap</b> if you got it · <b>two quick taps</b> to skip.|<b>Одно касание</b>, если угадал · <b>два быстрых касания</b>, чтобы пропустить.\nAdiviná todas las que puedas antes de que se termine el <b>tiempo</b>.|Угадай как можно больше, пока не вышло <b>время</b>.\nGuess as many as you can before <b>time</b> runs out.|Угадай как можно больше, пока не вышло <b>время</b>.\nPonete el celular en la frente. Los demás te describen la palabra sin decirla y vos adiviná.|Приложи телефон ко лбу. Остальные описывают слово, а ты угадываешь.\nHold the phone on your forehead. The others describe the word without saying it and you guess.|Приложи телефон ко лбу. Остальные описывают слово, а ты угадываешь.\n<b>Un toque</b> en cualquier lado si acertaste|<b>Одно касание</b> в любом месте, если угадал\n<b>One tap</b> anywhere if you got it|<b>Одно касание</b> в любом месте, если угадал\n<b>Dos toques rápidos</b> para pasar|<b>Два быстрых касания</b>, чтобы пропустить\n<b>Two quick taps</b> to skip|<b>Два быстрых касания</b>, чтобы пропустить\nElegí la categoría para empezar|Выбери категорию, чтобы начать\nPick a category to start|Выбери категорию, чтобы начать\n1 toque = ¡Acerté!|1 касание = Угадал!\n1 tap = Got it!|1 касание = Угадал!\n2 toques = Paso|2 касания = Пропустить\n2 taps = Skip|2 касания = Пропустить\nPonete el celular en la frente|Приложи телефон ко лбу\nHold the phone on your forehead|Приложи телефон ко лбу\n¡Récord!|Новый рекорд!\nNew record!|Новый рекорд!\n¡Tiempo!|Время вышло!\nTime's up!|Время вышло!\nCambiar categoría|Сменить категорию\nChange category|Сменить категорию\nSale una palabra: <b>cantá un pedacito</b> de una canción que la tenga.|Появится слово: <b>спой отрывок</b> песни с этим словом.\nA word comes up: <b>sing a bit</b> of a song that has it.|Появится слово: <b>спой отрывок</b> песни с этим словом.\nCantás hasta que termina el <b>tiempo</b> o tocás <b>Terminé</b>.|Пой, пока не вышло <b>время</b>, или нажми <b>Готово</b>.\nYou sing until <b>time</b> runs out or you tap <b>Done</b>.|Пой, пока не вышло <b>время</b>, или нажми <b>Готово</b>.\nEl <b>jurado</b> (los demás) vota si valió. Empate vale.|<b>Жюри</b> (остальные игроки) голосует. При равенстве голосов ответ засчитывается.\nThe <b>jury</b> (everyone else) votes on whether it counts. A tie counts.|<b>Жюри</b> (остальные игроки) голосует. При равенстве голосов ответ засчитывается.\nGana el que suma <b>más puntos</b>.|Побеждает тот, кто набрал <b>больше всего очков</b>.\nWhoever scores the <b>most points</b> wins.|Побеждает тот, кто набрал <b>больше всего очков</b>.\nSale una palabra y tenés que <b>cantar un pedacito de una canción</b> que la tenga. Cuando termina el tiempo, <b>el jurado</b> (los demás) vota si valió.|Появится слово, и нужно <b>спеть отрывок песни</b> с этим словом. Когда время выйдет, <b>жюри</b> проголосует.\nA word comes up and you have to <b>sing a bit of a song</b> that has it. When time is up, <b>the jury</b> (everyone else) votes on whether it counts.|Появится слово, и нужно <b>спеть отрывок песни</b> с этим словом. Когда время выйдет, <b>жюри</b> проголосует.\nSe graba lo que cantás para que el jurado lo escuche de nuevo.|Пение записывается, чтобы жюри могло прослушать его снова.\nWhat you sing is recorded so the jury can listen again.|Пение записывается, чтобы жюри могло прослушать его снова.\nTiempo para cantar|Время на пение\nTime to sing|Время на пение\nVueltas|Круги\nRounds|Круги\nvueltas|кругов\nrounds|кругов\nLe toca cantar a|Поёт игрок\nUp to sing:|Поёт игрок\nEmpezar a cantar|Начать петь\nStart singing|Начать петь\ncantá una canción con|спой песню со словом\nsing a song with|спой песню со словом\n🔴 Grabando… cantá tranquilo hasta el final|🔴 Запись… пой до конца\n🔴 Recording… sing calmly until the end|🔴 Запись… пой до конца\nCantá tranquilo hasta el final|Пой до конца\nSing calmly until the end|Пой до конца\nTerminé|Готово\nDone|Готово\n🎤 Sin permiso de micrófono: el jurado decide igual|🎤 Нет доступа к микрофону: жюри всё равно голосует\n🎤 No microphone permission: the jury decides anyway|🎤 Нет доступа к микрофону: жюри всё равно голосует\n¿Vale?|Засчитать?\nDoes it count?|Засчитать?\nEscuchar de nuevo|Прослушать снова\nListen again|Прослушать снова\nJurado: ¿era una canción con la palabra?|Жюри: в песне было заданное слово?\nJury: was it a song with the word?|Жюри: в песне было заданное слово?\nVale|Засчитать\nCounts|Засчитать\nNo vale|Не засчитать\nDoesn't count|Не засчитать\nCada uno del jurado toca 👍 o 👎. Cuando votan todos, sigue el juego (gana la mayoría; empate vale).|Каждый член жюри нажимает 👍 или 👎. После голосования игра продолжается. При равенстве ответ засчитывается.\nEach juror taps 👍 or 👎. When everyone has voted the game goes on (majority wins; a tie counts).|Каждый член жюри нажимает 👍 или 👎. После голосования игра продолжается. При равенстве ответ засчитывается.\n¡Vale!|Засчитано!\nIt counts!|Засчитано!\nEl jurado votó|Жюри проголосовало\nThe jury voted|Жюри проголосовало\nsuma 1 punto.|получает 1 очко.\nscores 1 point.|получает 1 очко.\nno suma.|не получает очков.\ndoesn't score.|не получает очков.\n🏆 Ver ganador|🏆 Показать победителя\n🏆 See winner|🏆 Показать победителя\nSiguiente ➜|Далее ➜\nNext ➜|Далее ➜\n¡Empate!|Ничья!\nIt's a tie!|Ничья!\n¡Ganó!|Победитель!\nWinner!|Победитель!");
})();
