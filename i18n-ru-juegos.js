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
})();
