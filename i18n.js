/* Common game locale: translate whole messages before individual DOM nodes. ES is canonical; EN/RU share one registry. */
(function(){
const rows=[["Aparece una <b>sílaba</b>: decí una palabra que la tenga.","A <b>syllable</b> appears: say a word that contains it.","Появится <b>слог</b>: назови слово, в котором он есть."],["Tocá <b>Pasar</b> y dale el celular al de al lado.","Tap <b>Pass</b> and hand the phone to the next person.","Нажми <b>Передать</b> и передай телефон следующему игроку."],["La bomba explota en un <b>momento secreto</b>: pierde el que la tiene en la mano.","The bomb explodes at a <b>secret moment</b>: whoever holds it loses.","Бомба взорвётся в <b>неожиданный момент</b>: проиграет тот, у кого она в руках."],["Con el <b>árbitro por voz</b> pasa sola si la palabra está bien. ¡Subí el volumen!","With the <b>voice referee</b> it passes by itself if the word is right. Turn the volume up!","С <b>голосовым судьёй</b> ход передаётся автоматически, если слово верное. Прибавь громкость!"],["Aparece una sílaba: decí una palabra que la tenga (al principio, al medio o al final), tocá <b>Pasar</b> y dale el celular al de al lado.","A syllable appears: say a word that contains it (at the start, middle or end), tap <b>Pass</b> and hand the phone to the next person.","Появится слог: назови слово с ним в начале, середине или конце, нажми <b>Передать</b> и передай телефон следующему игроку."],["La bomba explota en un momento secreto. Pierde el que la tiene en la mano. ¡Subí el volumen!","The bomb explodes at a secret moment. Whoever holds it loses. Turn the volume up!","Бомба взорвётся в неожиданный момент. Проиграет тот, у кого она в руках. Прибавь громкость!"],["Armá frases disparatadas tocando las palabras en orden. Cada giro mezcla las fichas libres; lo que ya colocaste queda seguro. Desde el nivel 2 aparecen palabras señuelo. Tenés 3 intentos: cada error te quita 10 segundos y te obliga a rearmar la frase. Si perdés, se corta la racha y los puntos de esta partida.","Build silly sentences by tapping the words in order. Each spin shuffles the free tiles; what you already placed stays safe. From level 2, decoy words appear. You have 3 tries: each mistake costs you 10 seconds and forces you to rebuild the sentence. If you lose, your streak and this game's points are gone.","Составляй забавные фразы, нажимая на слова по порядку. При каждом вращении свободные карточки перемешиваются, а уже размещённые остаются на месте. Со второго уровня появляются лишние слова. У тебя 3 попытки: каждая ошибка отнимает 10 секунд и заставляет составлять фразу заново. При проигрыше серия и очки текущей игры сбрасываются."],["Arrastrá entre letras para formar palabras y completar el crucigrama. Sin apuro: no hay reloj. ¿Trabado? Usá 💡 Pista. Las palabras extra caen en tu cajón y cada 3 te ganan una pista.","Drag between letters to make words and complete the crossword. No rush: there's no timer. Stuck? Use a 💡 Hint. Extra words go into your collection and every three earn you a hint.","Соединяй буквы, чтобы составлять слова и заполнить кроссворд. Не спеши: время не ограничено. Застрял? Используй 💡 Подсказку. Дополнительные слова попадают в коллекцию: за каждые три слова получишь подсказку."],["Leé la <b>pista</b> y tocá sus casillas.","Read the <b>clue</b> and tap its squares.","Прочитай <b>подсказку</b> и нажми на её клетки."],["Escribí la respuesta: el <b>borde violeta</b> marca dónde va la letra.","Type the answer: the <b>purple border</b> shows where the letter goes.","Введи ответ: <b>фиолетовая рамка</b> показывает, куда вводить букву."],["<b>Comprobar</b> revisa tus letras; tenés 3 ayudas para revelar.","<b>Check</b> checks your letters; you have 3 hints to reveal letters.","<b>Проверить</b> — проверка букв. Есть 3 подсказки, чтобы открыть буквы."],["Completá todas las palabras para ganar el crucigrama.","Complete all the words to solve the crossword.","Заполни все слова, чтобы решить кроссворд."],["Caen <b>fichas</b> con dibujos o palabras.","<b>Tiles</b> with pictures or words fall down.","Падают <b>фишки</b> с картинками или словами."],["<b>Arrastrala</b> hasta la ranura de su categoría y <b>tocala</b> para girarla.","<b>Drag</b> a tile to its category slot and <b>tap</b> it to rotate.","<b>Перетащи</b> фишку к отверстию нужной категории и <b>нажми</b> на неё, чтобы повернуть."],["El botón ⇄ cambia la ficha que movés.","The ⇄ button switches the tile you're moving.","Кнопка ⇄ переключает выбранную фишку."],["Entre tandas sale una <b>pregunta</b>: metela por la respuesta correcta.","Between batches, a <b>question</b> appears: send it through the correct answer slot.","Между сериями появляется <b>вопрос</b>: направь фишку в отверстие с правильным ответом."],["<b>Celular horizontal y dado vuelta</b>: los demás ven solo el número gigante.","<b>Hold the phone sideways, facing away</b>: the others only see the giant number.","<b>Держи телефон горизонтально, экраном к другим</b>: они увидят только большое число."],["Elegí <b>jugar con micrófono</b> y aceptá el permiso. La pregunta solo se escucha: respondé o decí «paso».","Choose <b>play with microphone</b> and grant permission. The question is spoken: answer or say “pass”.","Выбери <b>игру с микрофоном</b> и разреши доступ. Вопрос звучит голосом: ответь или скажи «пас»."],["Con micrófono o sin él: <b>un toque es acierto; dos toques rápidos, pasar</b>.","With or without a microphone: <b>one tap means correct; two quick taps mean pass</b>.","С микрофоном или без него: <b>одно касание — верный ответ, два быстрых — пропуск</b>."],["Cada jugador tiene <b>30 segundos</b>. Gana quien suma más aciertos.","Each player has <b>30 seconds</b>. Whoever gets the most correct answers wins.","У каждого игрока <b>30 секунд</b>. Побеждает тот, кто даст больше верных ответов."],["¡Bienvenidos a 100 Rioplatenses Dicen!","Welcome to 100 Americans Say!","Добро пожаловать в «100 ответов»!"],["La ruleta elige el tema y te hago una pregunta. Tenés que adivinar las <b>6 respuestas</b> que dio la gente.","The wheel picks a topic and I ask a question. Guess the <b>6 answers</b> people gave.","Колесо выбирает тему, а я задаю вопрос. Угадай <b>6 популярных ответов</b>."],["Escribí una respuesta y mandala: si está en el panel, sumás sus puntos.","Type an answer and submit it: if it's on the board, you earn its points.","Введи ответ и отправь его: если он есть на табло, ты получишь очки."],["Tenés <b>3 errores</b> por ronda. Al tercero se revelan las que faltan.","You get <b>3 mistakes</b> per round. After the third, the missing answers are revealed.","В каждом раунде можно допустить <b>3 ошибки</b>. После третьей откроются оставшиеся ответы."],["Son <b>3 rondas</b> y los puntos valen ×1, ×2 y ×3.","There are <b>3 rounds</b> and points are multiplied by ×1, ×2 and ×3.","Всего <b>3 раунда</b>, очки умножаются на ×1, ×2 и ×3."],["También podés jugar con un amigo.","You can also play with a friend.","Можно также играть с другом."],["Juego en grupo","Group game","Игра для компании"],["Contra Reloj se juega con <strong>4 o más personas</strong>: uno describe y su equipo adivina. No se puede jugar solo.","Against the Clock is for <strong>4 or more players</strong>: one describes and their team guesses. You cannot play alone.","«На время» — игра для <strong>4 и более игроков</strong>: один объясняет, команда угадывает. Играть одному нельзя."],["📱 <strong>Juntos en un celular</strong> (Normal o Árbitro): todos en el mismo lugar, el que describe tiene el celular.","📱 <strong>Together on one phone</strong> (Normal or Referee): everyone is in the same place; the person describing holds the phone.","📱 <strong>Вместе на одном телефоне</strong> (обычный режим или судья): все находятся рядом, телефон у того, кто объясняет."],["🏠 <strong>Online desde casa</strong>: cada uno en su celular, entran a la misma sala con el código y juegan con el audio prendido.","🏠 <strong>Online from home</strong>: everyone uses their own phone, joins the same room with a code and plays with audio on.","🏠 <strong>Онлайн из дома</strong>: каждый играет со своего телефона, входит в общую комнату по коду и включает звук."],["¡DALE, SOMOS 4 O MÁS!","LET'S GO, THERE ARE 4 OR MORE OF US!","НАЧНЁМ, НАС 4 ИЛИ БОЛЬШЕ!"],["Una tarjeta trae <strong>5 palabras</strong>. Tenés <strong>30 segundos</strong> para lograr que tu equipo adivine la mayor cantidad posible sin decir ninguna de las respuestas.","A card has <strong>5 words</strong>. You have <strong>30 seconds</strong> to get your team to guess as many as possible without saying any of the answers.","На карточке <strong>5 слов</strong>. За <strong>30 секунд</strong> объясни команде как можно больше слов, не называя сами ответы."],["👥 JUEGO EN GRUPO · 4+ JUGADORES","👥 GROUP GAME · 4+ PLAYERS","👥 ИГРА ДЛЯ КОМПАНИИ · ОТ 4 ИГРОКОВ"],["Juntos en un celular. Marcás las acertadas a mano.","Together on one phone. Mark correct guesses manually.","Вместе на одном телефоне. Отмечай верные ответы вручную."],["Juntos en un celular. Anula la respuesta si la decís.","Together on one phone. Cancels the answer if you say it.","Вместе на одном телефоне. Ответ отменяется, если ты произнесёшь его."],["Cada uno en su celular con el audio prendido · 4+ jugadores · mínimo 2 por grupo.","Everyone uses their own phone with audio on · 4+ players · at least 2 per team.","Каждый со своего телефона со звуком · от 4 игроков · не менее 2 в команде."],["Primero ves todas las cartas. Cuando se tapen, encontrá los pares antes de que termine el tiempo. Tenés 3 giros con pista: solo giran las cartas pendientes y luego podés verlas unos segundos más. Después el tablero queda quieto. Una pareja equivocada te quita 3 segundos. Estos corazones no gastan vidas del juego principal.","First you see all the cards. When they turn over, find the pairs before time runs out. You have 3 hint spins: only unmatched cards move, then you see them for a few seconds. The board then stays still. A wrong pair costs 3 seconds. These hearts do not spend lives from the main game.","Сначала видны все карты. Когда они перевернутся, найди пары до истечения времени. Есть 3 перемешивания с подсказкой: перемещаются только оставшиеся карты, затем их можно ненадолго увидеть. Потом поле остаётся неподвижным. Ошибка отнимает 3 секунды. Эти сердца не расходуют жизни основной игры."],["La línea está vacía: cada «¿va acá?» es un lugar, de <b>más antiguo</b> (arriba) a <b>más nuevo</b> (abajo).","The timeline is empty: each slot goes from <b>oldest</b> (top) to <b>newest</b> (bottom).","Линия пуста: расположи события от <b>самого раннего</b> (сверху) до <b>самого позднего</b> (снизу)."],["<b>Arrastrá</b> cada acontecimiento de la pila a su lugar. Podés moverlos y cambiarlos.","<b>Drag</b> each event from the pile to its place. You can move and swap them.","<b>Перетащи</b> каждое событие на своё место. Карточки можно перемещать и менять местами."],["Cuando están todos, tocá <b>¡Listo!</b>: 100 puntos por acierto y bonus por rapidez.","When all are placed, tap <b>Done!</b>: 100 points per correct answer and a speed bonus.","Когда всё расставлено, нажми <b>Готово!</b>: 100 очков за верный ответ и бонус за скорость."],["Jugá <b>contra un amigo</b>: mismas cartas, gana el que más acierta y más rápido.","Play <b>against a friend</b>: same cards; the most correct and fastest player wins.","Играй <b>с другом</b>: одинаковые карточки, побеждает тот, кто ответит точнее и быстрее."],["<b>Sorteá un rival</b> entre los 10 del estudio.","<b>Draw an opponent</b> from the 10 contestants in the studio.","<b>Выбери случайного соперника</b> из 10 участников студии."],["Una pregunta para vos, otra para él: <b>30 segundos</b> y letras de ayuda.","One question for you, another for your opponent: <b>30 seconds</b> and hint letters.","Один вопрос тебе, другой сопернику: <b>30 секунд</b> и буквы-подсказки."],["¿No la sabés? <b>Pasásela</b>: tiene 20 segundos. Tenés 3 pases.","Don't know? <b>Pass it</b>: they have 20 seconds. You have 3 passes.","Не знаешь? <b>Передай вопрос</b>: у соперника 20 секунд. У тебя 3 передачи."],["Quien falla <b>se cae por la trampilla</b>. ¡Eliminá a los 10!","Whoever fails <b>falls through the trapdoor</b>. Eliminate all 10!","Кто ошибётся, <b>провалится в люк</b>. Победи всех десятерых!"],["Multiplicador","Multiplier","Множитель"],["¿Qué tema te toca?","Which topic will you get?","Какая тема выпадет?"],["Girar y jugar","Spin and play","Крутить и играть"],["DICEN","ANSWERS","ОТВЕТОВ"],["Juego en grupo","Group game","Игра для компании"],["NORMAL","NORMAL","ОБЫЧНЫЙ"],["ÁRBITRO","REFEREE","СУДЬЯ"],["ONLINE DESDE CASA","ONLINE FROM HOME","ОНЛАЙН ИЗ ДОМА"],["CÓMO SE JUEGA","HOW TO PLAY","КАК ИГРАТЬ"],["ENTENDÍ","GOT IT","ПОНЯТНО"],["EMPEZAR","START","НАЧАТЬ"],["VOLVER","BACK","НАЗАД"],["Volver al inicio","Back to start","Вернуться в начало"],["Pista","Hint","Подсказка"],["Elegí cómo querés ver las fichas:","Choose how to display the tiles:","Выбери вид фишек:"],["En pausa","Paused","Пауза"],["Tus fichas te esperan.","Your tiles are waiting.","Твои фишки ждут."],["Elegir modo","Choose mode","Выбрать режим"],["Tocá una ficha para girarla · Arrastrala para moverla","Tap a tile to rotate it · Drag to move it","Нажми, чтобы повернуть фишку · Перетащи, чтобы переместить"],["Adiviná el número · Preguntas por voz","Guess the number · Voice questions","Угадай число · Голосовые вопросы"],["Da vuelta el celular","Turn the phone around","Поверни телефон"],["Los demás verán el número.<br>Vos escuchás la pregunta y respondés.","The others see the number.<br>You listen to the question and answer.","Другие увидят число.<br>Ты слушаешь вопрос и отвечаешь."],["No se pudo cargar el juego. Volvé a abrirlo.","The game couldn't load. Open it again.","Не удалось загрузить игру. Открой её снова."]];
rows.push(...[["Preparando micrófono","Preparing microphone","Подготовка микрофона"],["Escuchá al jugador","Listen to the player","Слушай игрока"],["Respondé hablando","Speak your answer","Ответь голосом"],["Escuchá la pregunta","Listen to the question","Слушай вопрос"],["Leé la pregunta en voz alta","Read the question aloud","Прочитай вопрос вслух"],["No se pudieron cargar las preguntas","Couldn't load the questions","Не удалось загрузить вопросы"],["De espaldas a la tele","Face away from the TV","Повернись спиной к телевизору"],["No llegó el audio. Activá el micrófono o continuá marcando desde el control.","No audio received. Enable the microphone or keep marking answers with the controller.","Звук не поступил. Включи микрофон или продолжай отмечать ответы вручную."],["Probá otra vez","Try again","Попробуй ещё раз"],["Tenés tres segundos para dar vuelta el celular. Los demás ven solo el número; la pregunta solo se escucha. Un toque: acierto. Dos toques rápidos: pasar.","You have three seconds to turn the phone around. Others only see the number; the question is spoken. One tap: correct. Two quick taps: pass.","У тебя три секунды, чтобы повернуть телефон. Остальные видят только число; вопрос звучит голосом. Одно касание — верно. Два быстрых касания — пропуск."],["De espaldas a la tele. La pregunta solo se escucha: respondé hablando al celular o decí «paso».","Face away from the TV. The question is spoken: answer into your phone or say “pass”.","Повернись спиной к телевизору. Вопрос звучит голосом: ответь в телефон или скажи «пас»."],["Jugar con micrófono · 30 segundos","Play with microphone · 30 seconds","Играть с микрофоном · 30 секунд"],["Jugar con toques · 30 segundos","Play by tapping · 30 seconds","Играть касаниями · 30 секунд"],["La voz está leyendo…","Reading aloud…","Вопрос зачитывается…"],["Conectando micrófono…","Connecting microphone…","Подключение микрофона…"],["Activá el micrófono para responder","Enable microphone to answer","Включи микрофон для ответа"],["Activar micrófono","Enable microphone","Включить микрофон"],["O escribí tu respuesta","Or type your answer","Или введи ответ"],["Respuesta numérica","Numeric answer","Числовой ответ"],["Responder","Answer","Ответить"],["Controles de la partida","Game controls","Управление игрой"],["Le toca a","It's the turn of","Ход игрока"],["¿Volver al inicio del juego?","Return to the start of the game?","Вернуться в меню игры?"]]);
const clean=s=>String(s??"").replace(/&nbsp;|\u00a0/g," ").replace(/<br\s*\/?\s*>/gi," ").replace(/<\/?(?:b|strong|em|i|span)>/gi,"").replace(/\s+/g," ").trim();
const key=s=>clean(s);
const catalog=new Map();for(const row of rows)for(const value of row)catalog.set(key(value),row);
const lang=()=>window.GyaRuMenuActive?.()||window.GYA_RU?"ru":window.GYA_IDIOMA==="en"?"en":"es";
const lookup=(value,locale=lang(),html=false)=>{
 const raw=String(value??""),n=key(raw),row=catalog.get(n);
 if(row){const out=row[locale==="ru"?2:locale==="en"?1:0];return raw.match(/^\s*/)[0]+(html?out:clean(out))+raw.match(/\s*$/)[0];}
 const m=n.match(/^Un tablero de (\d+)×(\d+) con todas las sílabas de las respuestas de este nivel\..*Mejor: (\d+) puntos\.$/)||n.match(/^A (\d+)×(\d+) board with all the syllables of this level's answers\..*Best: (\d+) points\.$/);
 if(m&&locale==="ru")return "Поле "+m[1]+"×"+m[2]+" со всеми слогами ответов этого уровня. Нажимай на слоги по порядку, чтобы составить ответ. После каждого верного ответа появляются новые слоги и лишние варианты. Поле перемешивается между вопросами и когда ты застрял. Если не знаешь ответ, нажми «Пропустить». Ответь верно на большинство вопросов, чтобы перейти на следующий уровень. Играй бесплатно, не расходуя жизни и монеты. Рекорд: "+m[3]+" очк.";
 if(m&&locale==="en")return "A "+m[1]+"×"+m[2]+" board with all the syllables of this level's answers. Tap the syllables in order to make each answer. New syllables and decoys appear after each correct answer. The board reshuffles between questions and if you get stuck. Tap Skip if you don't know. Answer most questions correctly to advance. Free to play, no lives or coins used. Best: "+m[3]+" points.";
 return null;
};
const scope="#extShell,#teleTV,#teleCel,.pf-bienv,.pf-confirmar,.dl-capa,.dl-propuesta,.fx-capa,.tf-pop,.ps-salida,[data-ru-raiz]";
const saved=new Map();
function block(el,locale=lang()){
 if(locale==="es"||!el?.matches?.("p,h1,h2,h3,h4,em,li,small,strong,span")||!el.closest(scope)||el.closest("[data-no-ru],[contenteditable],.dl-chat-lista,.tf-chat-lista,#chatLista")||!el.children.length||Array.from(el.children).some(c=>!c.matches("b,strong,em,i,br,span")||c.children.length||c.attributes.length))return false;
 const old=el.innerHTML,translated=lookup(old,locale,true);if(translated===null)return false;
 if(translated!==old){if(!saved.has(el))saved.set(el,{old,translated});else saved.get(el).translated=translated;el.innerHTML=translated;}return true;
}
function restore(){for(const [el,v] of saved)if(el.isConnected&&el.innerHTML===v.translated)el.innerHTML=v.old;saved.clear();}
function text(es,en,html=false){const l=lang();if(l==="es")return es;return lookup(es,l,html)??(en==null?null:lookup(en,l,html))??(l==="ru"?(window.gyaRu?.(es)??es):(en??window.gyaEsAEn?.(es)??es));}
function paint(root){if(!root||lang()==="es")return;for(const el of root.querySelectorAll("p,h1,h2,h3,h4,em,li,small,strong,span,button,label")){if(block(el))continue;if(el.children.length||el.closest("[data-no-ru],[contenteditable],.dl-chat-lista,.tf-chat-lista,#chatLista"))continue;const old=el.textContent,v=lookup(old);if(v!==null&&v!==old){if(!saved.has(el))saved.set(el,{old:el.innerHTML,translated:""});el.textContent=v;saved.get(el).translated=el.innerHTML;}}}
window.GyaGameLocale={lang,lookup,block,restore,text,paint};
})();
/* Idioma de los menús (Español / English). El contenido del juego (frases,
   dichos, palabras de las extensiones) queda en español a propósito.
   No toca el código de cada pantalla: traduce el texto ya dibujado
   (nodos de texto y placeholder/title/aria-label) buscando la frase exacta
   en EN; los números se reemplazan por # para usar la misma traducción
   ("🪙 120 monedas" → "# monedas" → "# coins"). Se elige en
   ⚙️ Más opciones; si nunca se eligió, sale del idioma del celular. */
(function(){
  // País de origen: no depende del mapa que recorre el jugador.
  const paisesES=new Set("AR BO CL CO CR CU DO EC ES GT HN MX NI PA PE PR PY SV UY VE GQ".split(" "));
  const nombresES=new Set("argentina bolivia chile colombia costarica cuba republicadominicana ecuador espana guatemala honduras mexico nicaragua panama peru puertorico paraguay elsalvador uruguay venezuela guineaecuatorial".split(" "));
  window.gyaIdiomaPorPais=function(pais){
    const p=String(pais||"").trim().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[^a-z]/gi,"");
    if(!p)return null;
    return paisesES.has(p.toUpperCase())||nombresES.has(p.toLowerCase())?"es":"en";
  };
  let idioma="es";
  try{
    const guardado=localStorage.getItem("gya_idioma");
    const origen=localStorage.getItem("gya_pais_origen")||localStorage.getItem("gya_pais");
    idioma=guardado==="es"||guardado==="en"?guardado:window.gyaIdiomaPorPais(origen)||(/^es\b/i.test(navigator.language||"es")?"es":"en");
  }catch(e){}
  window.GYA_IDIOMA=idioma;

  const EN={"🔍 Buscar usuario…":"🔍 Search player…","🔍 Buscar usuario o país…":"🔍 Search player or country…","🔍 Buscar usuario, país o juego…":"🔍 Search player, country or game…",
  /* Menú de la televisión */
  "Juega uno, los demás miran":"One plays, everyone else watches",
  "Silabario":"Syllables",
  "Armá la palabra con las sílabas":"Build the word from syllables",
  "Ordená la frase antes que nadie":"Arrange the phrase before everyone else",
  "Ahorcado":"Hangman",
  "El celular es el teclado":"Use your phone as the keyboard",
  "100 Rioplatenses":"100 Americans Say",
  "Un celular, juega el grupo":"One phone, the whole group plays",
  "La Ruleta":"The Wheel",
  "Cada uno con su celular":"Everyone uses their own phone",
  "Todos juegan desde su celular":"Everyone plays from their phone",
  "Encontrá las palabras antes que los demás":"Find the words before the others",
  "Armalo en tu celular y se ve en la tele":"Solve it on your phone and watch on TV",
  "Por niveles, como en el celular: adivinen entre todos":"Play through levels and guess together",
  "Memoria del Guardián":"Guardian's Memory",
  "De a 1 por niveles o en 2 equipos: encontrá lo que pide el guardián":"Play solo or in two teams: find what the guardian asks for",
  "Por niveles, como en el celular: armá palabras":"Build words through levels, just like on your phone",
  "Respondé hablando al celular":"Speak your answer into your phone",
  "La tele muestra quién sos: adiviná de espaldas":"Guess who you are with your back to the TV",
  "Mímica":"Charades",
  "Uno de espaldas adivina, los demás actúan":"One guesses with their back turned, the others act",
  "La tele muestra el número: adiviná de espaldas":"Guess the number with your back to the TV",
  "Tiro al blanco":"Target Shooting",
  "Apuntá con tu celular, cargá y dispará":"Aim with your phone, load and shoot",
  "El Sapo":"Frog Toss",
  "Embocá la ficha en la boca del sapo":"Toss the token into the frog's mouth",
  "Penales":"Penalty Shootout",
  "Elegí dónde patear y dónde atajar":"Choose where to shoot and where to save",
  "Tirá desde el celular y mirá la mesa en la tele":"Shoot from your phone and watch the table on TV",
  "Reloj Mental":"Mental Clock",
  "Contá 10 segundos a ciegas y apretá":"Count ten seconds without looking and press",
  "Frená el cronómetro a ciegas justo en 10,00 · Ranking mundial":"Stop the stopwatch blind right at 10.00 · World ranking",
  "Pará el cronómetro a ciegas justo en la meta":"Stop the stopwatch blind, right on the target",
  "Atrapá el Barril":"Catch the Barrel",
  "Agarralo antes de que toque el piso":"Catch it before it hits the floor",
  "Muestra, flor, envido y truco: 1 contra 1 o parejas":"Uruguayan Truco: one-on-one or teams",
  "📷 Escaneá con la cámara del celular":"📷 Scan with your phone camera",
  "o entrá a":"or go to",
  "con el código":"with the code",
  "En el celular entrá a":"On your phone, go to",
  "y poné el código":"and enter the code",
  "Esperando celulares…":"Waiting for phones…",
  "Código QR para unirse":"QR code to join",
  "elige el juego desde su celular (o con el control remoto).":"chooses the game on their phone (or with the remote).",
  "🔊 Para que suene la música y la voz de Giro: tocá la tele o apretá OK en el control una vez.":"🔊 To enable music and Giro's voice, press OK on the remote once or tap the screen.",
  "Primero uní un celular con el código 📱":"Connect a phone using the code first 📱",
  "¿Sacar? OK":"Remove? OK",
  "⟵ Menú de juegos":"⟵ Game menu",
  "OK otra vez para volver al menú":"Press OK again to return to the menu",
  "¿Entre ustedes o contra la máquina?":"Play against each other or against the computer?",
  "¿Rosco solo o de a dos?":"Play the Rosco solo or together?",
  "Preparando el estudio…":"Preparing the studio…",
  "Abriendo la Ruleta…":"Opening the Wheel…",
  "Los celulares de esta sala entran solos en unos segundos 📱":"Phones in this room will join automatically in a few seconds 📱",
  "No se pudo conectar. Revisá el internet de la tele y recargá.":"Could not connect. Check the TV's internet connection and reload.",
  /* ---- Inicio / menú ---- */
  "Jugar ahora":"Play now","¡Jugar ahora!":"Play now!","Juego principal":"Main game","Jugar online":"Play online","Jugar con amigos":"Play with friends",
  "Buscá un rival y arrancá ya":"Find a rival and start right away","Compartí y conectá con amigos":"Share and connect with friends",
  "Girá, resolvé y recorré Uruguay y Argentina":"Spin, solve and travel across Uruguay and Argentina","Social":"Social","Tienda":"Shop","Eventos":"Events","EVENTOS":"EVENTS",
  "Torneos":"Tournaments","Torneo":"Tournament","Logros":"Achievements","Mis récords":"My records","Compartir el juego":"Share the game",
  "Pruebas":"Tests","Instalar app en el celular":"Install the app on your phone","Más opciones":"More options","Cerrar":"Close",
  "Seguir ›":"Next ›","💬 Contactanos":"💬 Contact us",
  "Volver":"Back","Volver al inicio":"Back to home","Volver al mapa":"Back to map","Salir":"Exit","Continuar":"Continue","CONTINUAR":"CONTINUE",
  "Aceptar":"OK","Cancelar":"Cancel","Entendido":"Got it","Genial":"Great","Vamos":"Let's go","Ahora no":"Not now","Más tarde":"Later",
  "No, gracias":"No, thanks","Compartir":"Share","Comprar":"Buy","Usar":"Use","Enviar":"Send","Intentos":"Tries","va en ese lugar":"it's in the right spot","no está":"it's not in the word","Pasar":"Skip","Hablar":"Speak","Apagar":"Turn off","Responder":"Reply","Revancha":"Rematch",
  "Abandonar":"Quit","Abandonar partida":"Quit match","Entrar":"Enter","Elegí":"Choose","Siguiente →":"Next →","Aviso":"Notice",
  "Jugá más juegos de Girá y Adiviná":"Play more Girá y Adiviná games","Más juegos para descubrir":"More games to discover",
  /* Palabra Secreta en inglés (07/12/2026) */
  
  /* Ahorcado en inglés (07/12/2026) */
  "Ahorcado Rioplatense":"Hangman","La ruleta elige la categoría, vos adiviná la palabra.":"The wheel picks the category, you guess the word.","Palabra":"Word","Puntos":"Points","Mejor":"Best","Jugar":"Play",
  "Siguiente palabra ▶":"Next word ▶","⚔️ Contra un amigo · Por turnos":"⚔️ Against a friend · Turn by turn","⚔️ Contra un amigo · Carrera":"⚔️ Against a friend · Race","El Ahorcado":"Hangman","Girando…":"Spinning…",
  "🎯 ¡Tu turno! Elegí una letra":"🎯 Your turn! Pick a letter","¡La completaste vos! Palabra para vos 🧉":"You completed it! The word is yours 🧉","Palabra Secreta":"Secret Word","PALABRA SECRETA":"SECRET WORD","💡 Tocá \"?\" para ver cómo se juega":"💡 Tap \"?\" to see how to play","🗓️ Del día":"🗓️ Daily","Nivel # · # intentos":"Level # · # tries",
  "Gris: no está o sobra":"Gray: not in the word, or extra","Amarillo: otro lugar":"Yellow: wrong spot","Verde: lugar correcto":"Green: right spot","Raya violeta: hay otra más":"Purple line: there's one more",
  "Borrar":"Delete","⚔️ Jugá contra un amigo":"⚔️ Play against a friend","🤝 Jugá colaborativo con tu amigo":"🤝 Play co-op","¿Cómo se juega?":"How to play?","Cómo se juega":"How to play","Estadísticas":"Stats",
  "Adiviná la palabra secreta escribiendo palabras completas. Cada nivel tiene menos intentos.":"Guess the secret word by typing full words. Each level has fewer tries.",
  "Verde:":"Green:","Amarillo:":"Yellow:","Gris:":"Gray:","Raya violeta:":"Purple line:","está, pero en otro lugar":"it's in the word, but in another spot","hay otra O más":"there's another O",
  "⭐ Algunos niveles traen retos: repetir una palabra o ⏱ contrarreloj.":"⭐ Some levels bring challenges: repeat a word or ⏱ beat the clock.","⟵ Volver a Extensiones":"⟵ Back to Extensions",
  "Esa palabra no está en el diccionario.":"That word isn't in the dictionary.","Buscando en el diccionario…":"Checking the dictionary…","⏱ ¡Se acabó el tiempo!":"⏱ Time's up!","⏱ ¡Se acabó el tiempo! Perdiste ese intento.":"⏱ Time's up! You lost that try.",
  "Escribí la primera palabra que pensás":"Type the first word you think of","💡 Ya tenés todas las letras en su lugar.":"💡 You already have all the letters in place.","Ver el tablero":"See the board",
  "🗓️ Palabra del día · igual para todos · 6 intentos":"🗓️ Word of the day · same for everyone · 6 tries","🗓️ Palabra del día: hoy es la misma para todos. ¡Suerte!":"🗓️ Word of the day: it's the same for everyone today. Good luck!",
  "📲 Compartir la del día":"📲 Share today's","🤝 Desafiá a otro amigo":"🤝 Challenge another friend","🤝 Desafiá a un amigo con esta palabra":"🤝 Challenge a friend with this word","Otra palabra juntos":"Another word together",
  "¡PALABRA ENCONTRADA!":"WORD FOUND!","¡INTENTOS AGOTADOS!":"OUT OF TRIES!","⚠️ ¡No pierdas la racha!":"⚠️ Don't lose your streak!","Resultado copiado. ¡Compartilo!":"Result copied. Share it!","Elegí un juego:":"Pick a game:","🔍 Buscar juego…":"🔍 Search game…","No hay juegos con ese nombre.":"No games with that name.","🌐 Rival online":"🌐 Online rival","Tutti Frutti, El Rosco, Ahorcado y más":"Stop, The Alphabet Wheel, Hangman and more",
  "Pantallas":"Screens","Jugá en modo TV":"Play in TV mode","Usar modo TV":"Use TV mode",
  "Los juegos se adaptan al formato horizontal para aprovechar mejor la pantalla.":"Games adapt to a horizontal layout to make better use of the screen.",
  "En los juegos que permiten hablar, te recomendamos activar el micrófono. Si preferís escribir, podés usar el teclado adaptado del juego.":"For games with voice input, we recommend turning on the microphone. If you prefer to type, you can use the game's adapted keyboard.",
  "El modo horizontal se activa al abrir un juego.":"Horizontal mode starts when you open a game.",
  "Ranking de amigos":"Friends ranking","Objetivos diarios":"Daily goals","Misiones diarias":"Daily missions","🎯 Misiones diarias":"🎯 Daily missions","Racha de días jugados":"Days-played streak",
  "Ruleta de premios":"Prize wheel","Partida Diaria":"Daily Match","Jugar la Partida Diaria":"Play the Daily Match",
  "Evento diario":"Daily event","Evento de ciudad":"City event","Desafío especial":"Special challenge","Competí contra otros jugadores":"Compete against other players",
  "Practicá las mecánicas más difíciles, sin gastar vidas ni monedas":"Practice the hardest mechanics without spending lives or coins",
  "Volvé cada día por algo nuevo":"Come back every day for something new","Monedas, marcos y más":"Coins, frames and more",
  "Ver el avance de los jugadores":"See players' progress","Jugá todos juntos":"Play all together","Sala TV":"TV Room","SALA TV":"TV ROOM",
  "Sala TV / Familia":"TV Room / Family","Jugá con varios celulares usando la tele como pantalla grande.":"Play with several phones using the TV as a big screen.",
  "Jugá 1 contra 1 a la distancia, cada uno desde su celular.":"Play 1 vs 1 remotely, each one from their own phone.",
  "Girá, pedí una consonante y adiviná la frase antes que el otro.":"Spin, call a consonant and guess the phrase before the other player.",
  "Girá y Adiviná Rioplatense — juego de frases para dos":"Girá y Adiviná Rioplatense — a phrase game for two",
  "Activar sonido":"Turn sound on","Silenciar todo el sonido":"Mute all sound","Cambiar perfil":"Change profile",
  "Cargando… con internet lento puede tardar un poco":"Loading… it may take a moment on a slow connection",
  "Monedas":"Coins","monedas":"coins","# monedas":"# coins","+# monedas":"+# coins","tickets":"tickets","ronda":"round","total":"total","turno":"turn",
  "Vidas llenas":"Full lives","Próxima vida en":"Next life in","Próxima vida en ":"Next life in ","Próxima ruleta en":"Next wheel in",
  "¡Te quedaste sin vidas!":"You're out of lives!","Pedile una vida a un amigo":"Ask a friend for a life",
  "Compartí el juego y te regalamos 1 ❤️ — una vez por día":"Share the game and get 1 ❤️ — once a day",
  "+1 vida por compartir el juego":"+1 life for sharing the game",
  /* ---- Configuración ---- */
  "⚙️ Más opciones":"⚙️ More options","Idioma":"Language",
  /* ---- Perfil ---- */
  "ELEGÍ TU NOMBRE":"CHOOSE YOUR NAME","ELEGÍ TU AVATAR":"CHOOSE YOUR AVATAR","Elegí tu avatar":"Choose your avatar","Ahora elegí tu avatar":"Now choose your avatar",
  "Elegí tu nombre y tu avatar":"Choose your name and avatar","Tu nombre":"Your name","escribí tu nombre":"type your name","Nombre":"Name","ej: Fede":"e.g. Alex",
  "Confirmar nombre":"Confirm name","← Cambiar nombre":"← Change name","País de origen":"Country of origin","EDITAR PERFIL":"EDIT PROFILE","GUARDAR CAMBIOS":"SAVE CHANGES",
  "Elegí tu país para habilitar el perfil.":"Choose your country to enable your profile.",
  "Elegí tu país para habilitar el perfil. La expansión sugerida queda cruzada al otro lado del Río de la Plata.":"Choose your country to enable your profile. The suggested expansion is across the Río de la Plata.",
  "Tu expansión sugerida será Argentina.":"Your suggested expansion will be Argentina.","Tu expansión sugerida será Uruguay.":"Your suggested expansion will be Uruguay.",
  "Ese nombre ya lo usa otro jugador. Probá otro, por ej.":"That name is already taken. Try another one, e.g.",
  "Elegí un nombre propio, distinto de":"Choose your own name, different from",
  "Escribí el nombre.":"Type the name.","Elegí el avatar.":"Choose the avatar.",
  /* ---- Bienvenida / tutorial ---- */
  "❓ Cómo jugar":"❓ How to play","❓ Tutorial":"❓ Tutorial","▶️ Completar tutorial":"▶️ Do the tutorial","Completá el tutorial al comenzar":"Complete the tutorial at the start",
  "Girá la ruleta":"Spin the wheel","Girá la ruleta para descubrir qué te toca:":"Spin the wheel to see what you get:",
  "💰 Dinero: se suma a tu acumulado.":"💰 Money: it's added to your total.","💥 Quiebra: perdés todo el dinero acumulado.":"💥 Bankrupt: you lose all the money you collected.",
  "⏭️ Perdés el turno: pasa al siguiente jugador.":"⏭️ Lose a turn: it passes to the next player.",
  "Si te toca dinero, elegí una consonante para revelar las letras de la frase.":"If you land on money, pick a consonant to reveal letters of the phrase.",
  "También podés:":"You can also:","Comprar una vocal.":"Buy a vowel.","Pedir una pista (disponible una sola vez por partida).":"Ask for a hint (only once per match).",
  "Adiviná la frase":"Guess the phrase",
  "Con las letras que van saliendo, tratá de descubrirla. Tocá \"Resolver\" para arriesgarte y decir la frase completa cuando quieras.":"Use the letters that appear to figure it out. Tap \"Resolver\" (Solve) whenever you want to try the full phrase.",
  "Jugás solo en tu celular, contra la máquina, avanzando por el Mapa de Uruguay. Arrancás al toque.":"You play alone on your phone against the computer, moving across the Map of Uruguay. Start right away.",
  "Sellos, sobres y colecciones":"Stamps, packs and collections","Cada ciudad tiene un pasaporte con 5 sellos:":"Each city has a passport with 5 stamps:",
  "Ganás una partida → sumás un sello.":"Win a match → get a stamp.","El último sello es especial: se gana venciendo al rival de esa ciudad.":"The last stamp is special: you get it by beating that city's rival.",
  "Cada vez que acertás 3 frases en esa ciudad (no hace falta ganar la partida) te regalan un sobre.":"Every time you guess 3 phrases in that city (you don't need to win the match) you get a pack.",
  "Cada sobre te da un coleccionable nuevo, hasta juntarlos todos.":"Each pack gives you a new collectible, until you have them all.",
  "Te empareja al instante con otro jugador conectado, cada uno desde su propio celular.":"Instantly matches you with another online player, each on their own phone.",
  "Creás una sala y le pasás el código a un amigo para jugar 1 contra 1 a la distancia.":"Create a room and send the code to a friend to play 1 vs 1 remotely.",
  "Para jugar todos juntos: una pantalla grande hace de tablero y cada uno juega desde su celular.":"To play all together: a big screen is the board and everyone plays from their phone.",
  "¡Bienvenido! Seguí las indicaciones en pantalla para aprender a jugar.":"Welcome! Follow the on-screen tips to learn how to play.",
  "Tocá acá para girar la ruleta.":"Tap here to spin the wheel.","Elegí la consonante M.":"Pick the consonant M.","¡Mirá! Ya juntaste esta plata en la ronda.":"Look! You already collected this money in the round.",
  "Con esa plata podés comprar una vocal por $250. Tocá acá.":"With that money you can buy a vowel for $250. Tap here.","Elegí la vocal A.":"Pick the vowel A.",
  "¿Te trabaste? Pedí una pista (gratis en el tutorial).":"Stuck? Ask for a hint (free in the tutorial).","Ahora resolvé: escribí la frase completa y confirmá.":"Now solve it: type the full phrase and confirm.",
  "🎉 ¡Aprendiste a jugar!":"🎉 You learned how to play!",
  "Ya sabés girar, comprar vocales, pedir pistas y resolver. Desbloqueaste el logro Primer tutorial: +150 🪙.":"You now know how to spin, buy vowels, ask for hints and solve. You unlocked the First tutorial achievement: +150 🪙.",
  "Primer tutorial":"First tutorial","Primeros pasos":"First steps",
  /* ---- Partida ---- */
  "Girar":"Spin","GIRAR":"SPIN","🎡 GIRAR":"🎡 SPIN","Girando…":"Spinning…","Resolver":"Solve","RESOLVER":"SOLVE","Pista":"Hint","💡 Pista":"💡 Hint",
  "Comprar vocal $#":"Buy vowel $#","Decí la frase":"Say the phrase","escribí la frase completa":"type the full phrase","Quiebra":"Bankrupt","Pierde turno":"Lose a turn","PIERDE TURNO":"LOSE A TURN",
  "Comodín":"Wild card","Ronda Bonus":"Bonus Round","⭐ RONDA BONUS":"⭐ BONUS ROUND","Toss-Up":"Toss-Up","⚡ PRUEBA DE VELOCIDAD":"⚡ SPEED ROUND","Prueba de velocidad":"Speed round",
  "Poné a prueba tu velocidad":"Test your speed","Las letras aparecen solas. Resolvé antes de que se termine el tiempo.":"Letters appear by themselves. Solve before time runs out.",
  "Resolvé sin límite de tiempo":"Solve with no time limit","Jugador":"Player","Jugador 1":"Player 1","Jugador 2":"Player 2","Jugador 1 resuelve":"Player 1 solves","Jugador 2 resuelve":"Player 2 solves",
  "Máquina (en pausa)":"Computer (paused)","Otro jugador":"Another player","Seguís vos.":"Your turn again.",
  "gira la ruleta.":"spins the wheel.","compra una vocal.":"buys a vowel.","cree saber la frase y va a resolver.":"thinks they know the phrase and will solve.",
  "elige la consonante":"picks the consonant","elige la vocal":"picks the vowel",": girar, comprar vocal o resolver.":": spin, buy a vowel or solve.",
  "Le toca a":"It's the turn of",". Girá para pedir una consonante.":". Spin to call a consonant.",
  "Girá para pedir una consonante.":"Spin to call a consonant.",". Pasa el turno.":". The turn passes.","Pasa el turno.":"The turn passes.","pasa el turno":"the turn passes",
  "No quedan consonantes: resolvé la frase para seguir.":"No consonants left: solve the phrase to continue.",
  "¿Seguro que querés abandonar la partida? Se cuenta como partida perdida.":"Are you sure you want to quit the match? It counts as a loss.",
  "¿Salir del entrenamiento? No afecta vidas, monedas ni progreso.":"Leave the training? It doesn't affect lives, coins or progress.",
  "¡Acertaste una frase!":"You guessed a phrase!","¡RESUELTO!":"SOLVED!","Ganaste":"You won","¡Ganaste":"You won","Te ganó":"You lost to","Partida terminada":"Match over","Partida terminada.":"Match over.",
  "Jugar de nuevo":"Play again","🔁 Jugar de nuevo":"🔁 Play again","🗺️ Volver al mapa":"🗺️ Back to map","📤 Compartir resultado":"📤 Share result","🚩 Reportar frase repetida":"🚩 Report repeated phrase",
  "¡Gracias! La marcamos como repetida.":"Thanks! We marked it as repeated.","Elegí la modalidad de la partida:":"Choose the match mode:","Elegir modalidad":"Choose mode",
  "Clásica":"Classic","Normal":"Normal","Empezar partida":"Start match","Comenzar partida":"Start match","Arrancando la partida…":"Starting the match…",
  "3 rondas":"3 rounds","5 rondas":"5 rounds","7 rondas":"7 rounds","# rondas":"# rounds","Ronda":"Round",
  "Dale, vamos que se puede!":"Come on, you can do it!","Dale que la sacás":"Come on, you'll get it","Uy, casi la tenía":"Oops, I almost had it","Ese lo sabía seguro":"I knew that one for sure",
  "Ahora me toca a mí 😏":"My turn now 😏","Jaja buena esa":"Haha nice one","Qué frase rara jaja":"What a weird phrase haha","Te tocó una difícil esa frase":"You got a hard one",
  "Vamos arriba loco":"Let's go, mate","está bueno":"nice","Las sabías todas":"You knew them all",
  /* ---- Mapa / pasaporte / colecciones ---- */
  "Abrir pasaporte":"Open passport","Cerrar pasaporte":"Close passport","Abrir colección":"Open collection","🎒 Colección":"🎒 Collection","🏅 Pasaporte":"🏅 Passport",
  "# / # sellos":"# / # stamps","# / # encontrados":"# / # found","# / # desbloqueados":"# / # unlocked","ABRIR SOBRE":"OPEN PACK","ABRIR AHORA":"OPEN NOW","GUARDAR PARA DESPUÉS":"SAVE FOR LATER",
  "Abriendo…":"Opening…","✨ NUEVO COLECCIONABLE":"✨ NEW COLLECTIBLE","♻️ COLECCIONABLE REPETIDO":"♻️ REPEATED COLLECTIBLE","¡Sobre sorpresa!":"Surprise pack!",
  "Entrar al mapa Argentina":"Enter the Argentina map","🔒 Continuar expansión":"🔒 Continue expansion","CONTINUAR EXPANSIÓN":"CONTINUE EXPANSION",
  "🔒 Muy pronto vas a poder cruzar el Río de la Plata y jugar en Argentina.":"🔒 Soon you'll be able to cross the Río de la Plata and play in Argentina.",
  "¡COMPLETASTE URUGUAY!":"YOU COMPLETED URUGUAY!","¡Gracias por jugar el Mapa de Uruguay! 🧉":"Thanks for playing the Map of Uruguay! 🧉",
  "Recorriste las 21 ciudades y llenaste tu pasaporte entero.":"You visited all 21 cities and filled your whole passport.",
  "CONTINUAR AL MAPA →":"CONTINUE TO MAP →","SEGUIR JUGANDO":"KEEP PLAYING","DESAFÍO DE LOCALIDAD":"CITY CHALLENGE","ENTRENAMIENTO":"TRAINING","ENTRENAMIENTOS":"TRAININGS",
  "Entrenar ›":"Train ›","3 rondas · Reintentá hasta ganar · Cada derrota cuesta 1 vida":"3 rounds · Retry until you win · Each loss costs 1 life",
  "5 rondas · Reintentá hasta ganar · Cada derrota cuesta 1 vida":"5 rounds · Retry until you win · Each loss costs 1 life","4 rondas · Ganá más de la mitad para superarlo":"4 rounds · Win more than half to pass",
  "JUGAR ❤️ #":"PLAY ❤️ #","🗺️ Todavía no empezó el mapa ·":"🗺️ Hasn't started the map yet ·","🗺️ Va por":"🗺️ Currently in",
  /* ---- Carteles diarios / eventos ---- */
  "🎁 ¡NUEVO PREMIO DIARIO!":"🎁 NEW DAILY PRIZE!","Premio directo de hoy":"Today's direct prize","Seguí jugando ya":"Keep playing now","Ir a Tienda":"Go to Shop","Ir a Eventos":"Go to Events",
  "¡Jugá los Eventos!":"Play the Events!","Jugá los Eventos":"Play the Events","Cada evento que jugás te da 🎟️":"Every event you play gives you 🎟️",
  "Jugá 3 rondas contra la máquina. Si ganás, recibís 1 vida, 100 monedas y un premio chico directo: coleccionable, marco o puntero. Un solo intento por día.":"Play 3 rounds against the computer. If you win, you get 1 life, 100 coins and a small direct prize: collectible, frame or pointer. One try per day.",
  "🎉 ¡EVENTO DE FIN DE SEMANA!":"🎉 WEEKEND EVENT!","EVENTO DE FIN DE SEMANA":"WEEKEND EVENT","Disponible sábados y domingos · 5 rondas":"Available Saturdays and Sundays · 5 rounds",
  "Este evento solo está disponible sábado y domingo.":"This event is only available on Saturday and Sunday.","🏆 ¡NUEVO DESAFÍO!":"🏆 NEW CHALLENGE!",
  "Ganá partidas seguidas contra la Máquina y subí la escalera de premios.":"Win matches in a row against the computer and climb the prize ladder.",
  "✓ Completado · Volvé mañana":"✓ Completed · Come back tomorrow","✓ Completado · Volvé el próximo fin de semana":"✓ Completed · Come back next weekend",
  "⏳ Termina en":"⏳ Ends in","Empieza en":"Starts in","Evento terminado.":"Event finished.","¡Evento completado!":"Event completed!","Perdiste el evento":"You lost the event","Volver a Eventos":"Back to Events","Volver a Torneos":"Back to Tournaments",
  "Sumá tickets para el Torneo":"Collect tickets for the Tournament","🎟️ Ganá un ticket y entrá a Torneos por premios increíbles":"🎟️ Win a ticket and join Tournaments for amazing prizes",
  "Se gana jugando los Eventos":"You earn it by playing Events","y competir por premios increíbles.":"and compete for amazing prizes.","para entrar a los":"to enter the",
  "🎡 Ruleta de premios":"🎡 Prize wheel","Girá una vez por día y ganá premios.":"Spin once a day and win prizes.","Sortear ahora":"Spin now","🎡 Tenés otro giro disponible":"🎡 You have another spin available",
  "😅 ¡Sin premio esta vez! Seguí participando mañana, o comprá un giro extra.":"😅 No prize this time! Try again tomorrow, or buy an extra spin.","🪙 Te faltan monedas para el giro extra":"🪙 Not enough coins for the extra spin",
  "🎟️ Comprar giro extra — 🪙 #":"🎟️ Buy extra spin — 🪙 #","🎯 Objetivos diarios":"🎯 Daily goals","Los objetivos diarios se reinician en":"Daily goals reset in",
  "PREMIO SORPRESA":"SURPRISE PRIZE","premio sorpresa":"surprise prize","🎁 premio sorpresa":"🎁 surprise prize","🎉 ¡RECIBISTE!":"🎉 YOU GOT!","❤️ ¡VIDA EXTRA!":"❤️ EXTRA LIFE!","🪙 ¡MONEDAS EXTRA!":"🪙 EXTRA COINS!",
  "¡Logro desbloqueado!":"Achievement unlocked!","🏅 Logros":"🏅 Achievements","🏆 Mis récords":"🏆 My records",
  /* ---- Tienda ---- */
  "🛍️ Tienda":"🛍️ Shop","💳 Ofertas diarias":"💳 Daily deals","🎁 Packs":"🎁 Packs","Paquete chico":"Small pack","Monedas gratis":"Free coins","O gratis":"Or free",
  "✉️ Sobres de colección 🔻":"✉️ Collection packs 🔻","Sobres de colección":"Collection packs","🖼️ Marcos de avatar 🔻":"🖼️ Avatar frames 🔻","🖼️ Marcos de tablero 🔻":"🖼️ Board frames 🔻",
  "🎡 Marcos de ruleta 🔻":"🎡 Wheel frames 🔻","📍 Punteros 🔻":"📍 Pointers 🔻","🎲 Tableros 🔻":"🎲 Boards 🔻","🧑‍🎤 Avatares premium 🔻":"🧑‍🎤 Premium avatars 🔻","Avatares premium":"Premium avatars",
  "🛡️ Escudos de la ruleta":"🛡️ Wheel shields","Escudos de la ruleta":"Wheel shields","Escudo":"Shield","Escudo Quiebra":"Bankrupt Shield","Escudo Pierde Turno":"Lose-a-Turn Shield",
  "Escudo Detener Tiempo":"Stop-Time Shield","Escudo Saltar Toss-up":"Skip Toss-up Shield","Te salva de perder la plata":"Saves you from losing your money","Te salva de perder el turno":"Saves you from losing your turn",
  "Te saltea la Prueba de Velocidad":"Skips the Speed Round for you","Comprar escudos ahora":"Buy shields now","🛡️ Usar escudo":"🛡️ Use shield","🪙 Salvarme ahora":"🪙 Save me now",
  "Comprálos en la Tienda y salvate cuando la ruleta caiga en":"Buy them in the Shop and save yourself when the wheel lands on",
  "Solo sirven en Eventos y en ¡Jugar ahora!. Si tenés uno guardado, cuando caigas en Quiebra o Pierde turno vas a poder usarlo para salvarte. Si no tenés, podés salvarte en el momento pagando monedas.":"They only work in Events and in Play now!. If you have one saved, when you land on Bankrupt or Lose a turn you can use it to save yourself. If not, you can save yourself on the spot by paying coins.",
  "Vida instantánea":"Instant life","Vidas llenas al instante":"Full lives instantly","Vidas infinitas 24hs":"Unlimited lives 24h","Vidas infinitas 30 min":"Unlimited lives 30 min",
  "Vidas infinitas por 24hs":"Unlimited lives for 24h","Vidas infinitas por 30 min":"Unlimited lives for 30 min","Jugá la Rueda sin límite por un día":"Play without limits for a day","Jugá la Rueda sin límite un rato":"Play without limits for a while",
  "Jugá todo el día sin límite":"Play all day without limits","Recargá las vidas de la Rueda":"For when you're out of coins","Sin publicidad":"No ads","Sacá los anuncios para siempre":"Remove ads forever",
  "Listo, sin anuncios para siempre":"Done, no ads forever","Entrada completa a un Torneo":"Full entry to a Tournament","🎟️ Tickets de torneo":"🎟️ Tournament tickets","# ticket de torneo":"# tournament ticket",
  "# tickets de torneo":"# tournament tickets","Un sobre para tu colección — 1 por día":"A pack for your collection — 1 per day","Marco de avatar":"Avatar frame","Marco de tablero":"Board frame",
  "Marcos de ruleta":"Wheel frames","Marcos de tablero":"Board frames","Sin marco":"No frame","Sin puntero especial":"No special pointer","Marco anterior":"Previous frame","Marco siguiente":"Next frame",
  "Puntero anterior":"Previous pointer","Puntero siguiente":"Next pointer","Ruleta anterior":"Previous wheel","Ruleta siguiente":"Next wheel","Diseño anterior":"Previous design","Diseño siguiente":"Next design",
  "EQUIPADO ✓":"EQUIPPED ✓","No te alcanzan las monedas.":"You don't have enough coins.","No tenés suficientes monedas.":"You don't have enough coins.","No se pudo completar la compra":"The purchase couldn't be completed",
  "Lo compraste en la tienda.":"You bought it in the shop.","Disponible cuando el juego esté en la Play Store":"Available when the game is on the Play Store",
  "Disponible solo en la app instalada desde Google Play":"Only available in the app installed from Google Play","Ganás 1 cada vez que acertás una frase":"You earn 1 every time you guess a phrase",
  "Monedas: se ganan jugando y sirven para comprar en la Tienda":"Coins: you earn them by playing and use them to buy in the Shop","❤️ Vidas llenas":"❤️ Full lives",
  /* ---- Social / ranking / invitaciones ---- */
  "👥 Usuarios":"👥 Players","Todos los que jugaron, se hayan anotado al ranking o no.":"Everyone who played, whether they joined the ranking or not.","Invitar":"Invite",
  "📤 Invitar amigos":"📤 Invite friends","Copiar invitación":"Copy invitation","Invitación copiada":"Invitation copied","Copiado. ¡Pegalo donde quieras!":"Copied. Paste it anywhere!",
  "Enviar invitación por WhatsApp":"Send invitation via WhatsApp","Todavía no hay usuarios.":"No players yet.","Todavía no hay nadie más — invitá amigos.":"Nobody else yet — invite friends.",
  "No se pudo cargar. Revisá tu conexión.":"Couldn't load. Check your connection.","Cargando…":"Loading…","# jugadores":"# players","conectado ahora":"online now",
  "Registrándote en Social…":"Registering you in Social…","⚠️ Vos todavía no aparecés":"⚠️ You don't appear yet","🥇 Ranking de amigos":"🥇 Friends ranking","Entrar al ranking":"Join the ranking",
  "Tu apodo":"Your nickname","✏️ Cambiar apodo":"✏️ Change nickname","Elegí un apodo para aparecer en el ranking junto a todos los que jueguen.":"Choose a nickname to appear in the ranking with everyone who plays.",
  "Ese apodo ya lo usa otro jugador. Probá otro.":"That nickname is already taken. Try another one.","Elegí un apodo propio para el ranking.":"Choose your own nickname for the ranking.",
  "El ranking no está disponible ahora mismo.":"The ranking isn't available right now.","Unite al ranking de amigos":"Join the friends ranking","🎮 ¡Te invitaron a jugar!":"🎮 You've been invited to play!",
  "te invitó a una partida en línea.":"invited you to an online match.","🎮 Último juego:":"🎮 Last game:","recién":"just now","ayer":"yesterday",
  "Crear sala":"Create room","Comunidad":"Community","Conocé jugadores y chateá":"Meet players and chat","Entrar con código":"Join with code","Crear sala o entrar con código":"Create a room or join with a code","Código":"Code","Pasale este código a la otra persona":"Give this code to the other person",
  "Entrar a la sala":"Enter the room","Sala lista. Esperando al otro jugador…":"Room ready. Waiting for the other player…","El código tiene 4 caracteres.":"The code has 4 characters.",
  "Pedile el código a quien creó la sala.":"Ask the person who created the room for the code.","Conectando…":"Connecting…","Conectando con jugadores online":"Connecting with online players",
  "🌐 Buscando rival…":"🌐 Looking for a rival…","🌐 Jugar online":"🌐 Play online","👥 Jugar con amigos":"👥 Play with friends","📺 Sala TV / Familia":"📺 TV Room / Family",
  "Escribí un mensaje…":"Type a message…","💬 Chat de sala":"💬 Room chat","Chat de sala":"Room chat",
  "No se pudo conectar. Probá con otra red (datos del celular).":"Couldn't connect. Try another network (mobile data).",
  "No se pudo conectar a internet para la sala. Probá con otra red (datos del celular).":"Couldn't connect to the internet for the room. Try another network (mobile data).",
  "No se pudo conectar a internet para invitar. Probá con otra red (datos del celular).":"Couldn't connect to the internet to invite. Try another network (mobile data).",
  "No se pudo enviar, probá de nuevo.":"Couldn't send, try again.","No se pudo enviar, revisá tu conexión.":"Couldn't send, check your connection.","No se pudo cargar (¿sin internet?).":"Couldn't load (no internet?).",
  "📲 App de Play Store":"📲 Play Store app","🌐 Juega en el navegador":"🌐 Plays in the browser","🌐 Instalada desde el navegador":"🌐 Installed from the browser","❔ Sin dato (todavía no abrió la versión nueva)":"❔ No data (hasn't opened the new version yet)",
  /* ---- Instalar / compartir ---- */
  "Instalá Girá y Adiviná":"Install Girá y Adiviná","Para jugar mejor (a pantalla completa, sin barra del navegador) agregalo a tu pantalla de inicio:":"For a better experience (full screen, no browser bar) add it to your home screen:",
  "Agregar a pantalla de inicio":"Add to Home Screen","Agregar":"Add","Abrir en Safari":"Open in Safari","Tocá":"Tap","Tocá el botón":"Tap the button","arriba y elegí":"at the top and choose","de Safari":"in Safari",
  "Si abriste este link desde WhatsApp, tocá":"If you opened this link from WhatsApp, tap","— listo, ya tenés tu ícono":"— done, you now have your icon","Tocá para continuar":"Tap to continue",
  "Imagen descargada. ¡Compartila donde quieras!":"Image downloaded. Share it anywhere!","📤 Compartir":"📤 Share",
  /* ---- Extensiones (solo menús comunes) ---- */
  "¡Lista!":"Ready!","# + # de regalo":"# + # bonus","Pista (gratis)":"Hint (free)","Pista (gratis, te quedan #)":"Hint (free, # left)","Pista 🪙#":"Hint 🪙#","Pista 🪙 #":"Hint 🪙 #","Pista usada":"Hint used",
  "Tutorial":"Tutorial","Idioma / Language: Español":"Idioma / Language: Español",
  /* ---- Logros ---- */
  "Con identidad":"With identity","Casi campeón":"Almost champion","Campeona del Uruguay":"Champion of Uruguay","Con suerte":"Lucky","¡Pozo grande!":"Jackpot!","Comprador":"Shopper",
  "Ahorrista":"Saver","En la cima":"On top","Primer hallazgo fugaz":"First quick find","Ojo de lince":"Eagle eye","Contra el reloj":"Against the clock","Primera palabra en rueda":"First word on the wheel",
  "Base veloz":"Fast base word","Rueda perfecta":"Perfect wheel","Palabra descubierta":"Word discovered","Intuición veloz":"Quick intuition","Siete días seguidos":"Seven days in a row",
  "Primera letra del Rosco":"First Rosco letter","Vuelta perfecta":"Perfect round","Rosco relámpago":"Lightning Rosco","¡Está en el panel!":"It's on the board!","Panel impecable":"Flawless board",
  "Elegí tu nombre y tu avatar":"Choose your name and avatar","Superá el Paso 1 de Durazno":"Pass Step 1 of Durazno","Superá los 4 pasos de Durazno":"Pass the 4 steps of Durazno",
  "Girá la ruleta de premios":"Spin the prize wheel","Ganá el premio mayor de la ruleta":"Win the wheel's top prize","Comprá algo en la tienda":"Buy something in the shop","Juntá 1000 monedas":"Collect 1000 coins",
  "Llegá al 1er puesto del ranking de amigos":"Reach 1st place in the friends ranking","Entrá al Top 3 del ranking de amigos":"Get into the Top 3 of the friends ranking",
  "Encontrá una palabra en Sopa Fugaz":"Find a word in Sopa Fugaz","Encontrá 10 palabras en Sopa Fugaz":"Find 10 words in Sopa Fugaz",
  "Superá una ronda de Sopa Fugaz con 10 segundos de sobra":"Beat a Sopa Fugaz round with 10 seconds to spare","Encontrá una palabra en Rueda de Letras":"Find a word in Rueda de Letras",
  "Encontrá 15 palabras en Rueda de Letras":"Find 15 words in Rueda de Letras","Encontrá la palabra base en menos de 10 segundos":"Find the base word in less than 10 seconds","Completá una rueda sin errores":"Complete a wheel without mistakes",
  "Ganá tu primera Palabra Secreta":"Win your first Palabra Secreta","Descubrí la palabra en dos intentos":"Guess the word in two tries","Ganá Palabra Secreta siete días seguidos":"Win Palabra Secreta seven days in a row",
  "Acertá una palabra en El Rosco":"Get a word right in El Rosco","Acertá todas las letras de un Rosco":"Get every letter of a Rosco right","Acertá todo el Rosco con más de 30 segundos de sobra":"Finish the whole Rosco with more than 30 seconds to spare",
  "Encontrá una respuesta en 100 Rioplatenses":"Find an answer in 100 Americans Say","Completá un panel de 100 Rioplatenses sin errores":"Complete a 100 Americans Say board without mistakes",
  "Completá las tres rondas de 100 Rioplatenses sin errores":"Complete the three 100 Americans Say rounds without mistakes","Derrotá a La Campeona y terminá el mapa":"Beat La Campeona and finish the map",
  "Se completa una sola vez":"Can only be completed once","Completá una colección":"Complete a collection","Abrí 1 sobre de colección":"Open 1 collection pack",
  /* ---- Objetivos diarios ---- */
  "Jugá # partidas":"Play # matches","Ganá # partida":"Win # match","Ganá # partidas seguidas":"Win # matches in a row","Comprá # vocal":"Buy # vowel","Girá la rueda # veces":"Spin the wheel # times",
  "Jugá una Rueda de Letras":"Play a Rueda de Letras","Jugá una ronda de Sopa Fugaz":"Play a round of Sopa Fugaz","Jugá una ronda de 100 Rioplatenses":"Play a round of 100 Americans Say",
  "Resolvé la Palabra Secreta de hoy":"Solve today's Palabra Secreta","Respondé # letras del Rosco":"Answer # Rosco letters","Reclamar":"Claim",
  "⟵ Extensiones":"⟵ Extensions","⚔️ Jugá contra un amigo":"⚔️ Play against a friend","Empezar":"Start","Nivel":"Level","Puntos":"Points","Mejor":"Best","Tiempo":"Time","Jugar otra":"Play another"
  };
  /* Extensiones: lobby y records (07/12/2026) */
  Object.assign(EN,{
  "Jugar en la tele":"Play on TV","✦ MÁS JUEGOS, MÁS DESAFÍOS":"✦ MORE GAMES, MORE CHALLENGES","Extensiones":"Extensions","Elegí un juego del universo Girá y Adiviná. Cada juego tiene su propia energía ⚡ que se recarga sola con el tiempo.":"Pick a game from the Girá y Adiviná universe. Each game has its own energy ⚡ that refills by itself over time.",
  "Modo de pantalla":"Screen mode","Pantallas":"Screens","📱 Celular":"📱 Phone","📺 TV":"📺 TV","Próximamente":"Coming soon","Contra la compu":"Against the computer","BOT · Online · Voz":"BOT · Online · Voice",
  "Mejor: # partidas":"Best: # games","Mejor: # partida":"Best: # game","Mejor: Nivel #":"Best: Level #","Mejor: # puntos":"Best: # points","Mejor: # armados":"Best: # built","Mejor: # resueltos":"Best: # solved","Mejor: # resuelto":"Best: # solved",
  "Mejor: # rondas":"Best: # rounds","Mejor: # aciertos":"Best: # hits","Mejor: Contra la compu":"Best: Against the computer","Mejor: # pares":"Best: # pairs","Mejor: # palabras":"Best: # words","Mejor: # victorias":"Best: # wins","Mejor: # segundos":"Best: # seconds",
  "Jugadas: # · Ganadas: # · Racha: # · Mejor: #":"Played: # · Won: # · Streak: # · Best: #","# intentos: #":"# tries: #","# intento: #":"# try: #","Muñeco del ahorcado":"Hangman figure","Español":"Español",
  "Girá y Adiviná · Ruleta":"Girá y Adiviná · Wheel","Girá y Adiviná · Velocidad":"Girá y Adiviná · Speed","Girá, resolvé y recorré Uruguay y Argentina":"Spin, solve and tour Uruguay and Argentina","Las letras aparecen solas: resolvé antes que se acabe el tiempo":"Letters appear on their own: solve it before time runs out"
  });
  /* Palabra Secreta: textos fijos (07/12/2026) */
  Object.assign(EN,{
  "🎙️ Activar micrófono":"🎙️ Turn on microphone","🎙️ Micrófono para jugar":"🎙️ Microphone to play","En horizontal podés decir una palabra de cinco letras. Si está en el diccionario, se envía sola.":"In landscape you can say a five-letter word. If it's in the dictionary, it's sent automatically.",
  "El micrófono seguirá activo durante la partida. Podés apagarlo o prenderlo con el botón del juego.":"The microphone will stay on during the game. You can turn it off or on with the game button.","No, usar teclado":"No, use keyboard","Sí, usar micrófono":"Yes, use microphone",
  "Cerrar y jugar sin micrófono":"Close and play without microphone","Significado de los colores":"Color meaning","💡 Proponer":"💡 Suggest","Estadísticas":"Stats","Cómo se juega":"How to play","¿Cómo se juega?":"How to play?",
  "Entendido":"Got it","Aceptar":"OK","Salir igual":"Leave anyway","🎮 Volver a jugar":"🎮 Play again","🎮 Jugar otra palabra":"🎮 Play another word","Cerrar":"Close","Salir":"Leave","Volver":"Back",
  "Jugar con un amigo":"Play with a friend","⚔️ Jugá contra un amigo":"⚔️ Play against a friend","Crear sala":"Create room","Unirme con código":"Join with a code","CÓDIGO":"CODE","Unirme":"Join","Código":"Code","Cancelar":"Cancel","Revancha":"Rematch","Enviar":"Send","Mensaje":"Message"
  });
  /* Nombres, descripciones y secciones de las extensiones (07/12/2026): van acá, al final, para ganar sobre cualquier duplicado. */
  Object.assign(EN,{
  "Que nadie más mire la pantalla":"Make sure nobody else sees the screen","👁 Ver mi palabra":"👁 See my word","Tu palabra es":"Your word is","Disimulá: escuchá a los demás y decí algo que encaje.":"Blend in: listen to the others and say something that fits.","No la digas: decí algo relacionado.":"Don't say it: say something related.","🗳️ Ir a votar":"🗳️ Go vote","Pónganse de acuerdo y toquen al más votado":"Agree and tap the most voted","Última chance: el impostor dice en voz alta cuál cree que es la palabra.":"Last chance: the impostor says out loud what they think the word is.","❌ No adivinó":"❌ Didn't guess","✔ Adivinó":"✔ Guessed it","🏆 Puntos":"🏆 Points","🔄 Otra ronda":"🔄 Another round","👥 Cambiar jugadores":"👥 Change players","✕ Salir":"✕ Exit","Modo TV, horizontal opcional":"TV mode, optional landscape","Mezcla":"Mix","Impostor":"Impostor","Mímica rioplatense":"Charades","Canta la Canción":"Sing the Song","¿Quién soy?":"Who am I?","Bomba":"Bomb","Jugadores":"Players","Invitar":"Invite"
  });
  Object.assign(EN,{
  "¡Empate!":"It's a tie!","¡Empate":"It's a tie","¡Ganaste!":"You win!","No pudiste":"You couldn't do it","Partida abandonada":"Game abandoned","Evento abandonado":"Event abandoned","La partida anterior quedó abandonada: -1 ❤️.":"The previous game was abandoned: -1 ❤️.","¡Entrenamiento superado!":"Training passed!","Entrenamiento no superado":"Training not passed","¡Buen entrenamiento!":"Good training!","Practicá de nuevo cuando quieras.":"Practice again whenever you want.","Esta partida no modifica vidas, monedas, objetivos ni progreso.":"This game doesn't change lives, coins, goals or progress.","Siguiente partida →":"Next game →","Empate — Torneo terminado":"Tie — Tournament over","Perdiste — Torneo terminado":"You lost — Tournament over","Los premios que ya ganaste quedan tuyos.":"The prizes you already won are yours to keep.","No llegaste a ganar ningún premio esta vez.":"You didn't win any prize this time.","Prueba terminada":"Test finished","¡Ganaste la prueba!":"You won the test!","Terminó la prueba":"The test is over","El empate cuenta como derrota.":"A tie counts as a loss.","Probá este paso de nuevo.":"Try this step again.","Probá de nuevo cuando quieras.":"Try again whenever you want.","❤️∞ activo: no gastaste vida.":"❤️∞ active: you didn't spend a life.","-1 ❤️.":"-1 ❤️.","Podés volver a intentarlo.":"You can try again.","❤️∞ activo: no gastaste vida. Podés volver a intentarlo.":"❤️∞ active: you didn't spend a life. You can try again.","Ya habías superado este paso — ¡buen repaso!":"You had already passed this step — good review!","¡Terminaste el mapa!":"You finished the map!","+# 🪙 por lo jugado.":"+# 🪙 for playing.","¡Desafiar!":"Challenge!","¡Desafiar! →":"Challenge! →","Volver a Torneos":"Back to Tournaments","Elegir modalidad":"Choose mode","· Desafío ganado. El Bonus final no dio premio extra.":"· Challenge won. The Final Bonus gave no extra prize.","· Ganaste la partida; el Bonus final no dio premio extra.":"· You won the game; the Final Bonus gave no extra prize.","Desafío ganado. El Bonus final no dio premio extra.":"Challenge won. The Final Bonus gave no extra prize.","Ganaste la partida; el Bonus final no dio premio extra.":"You won the game; the Final Bonus gave no extra prize."
  });
  Object.assign(EN,{
  "Pee vs Poop":"Pee vs Poop","Escondé tus cacas y limpiá las del rival por coordenadas":"Hide your poops and clean up your rival's by coordinates",
  "Truco Uruguayo":"Uruguayan Truco","Canicas":"Marbles","Pegale a las canicas del otro y llevate las que toques":"Hit the other player's marble and take the ones you touch","Bolsa de 50":"Bag of 50","Muestra, flor, envido y truco contra la computadora":"Muestra, flor, envido and truco against the computer",
  "Cada uno con su celular: letra al azar y ¡BASTA!":"Each on their own phone: random letter and STOP!",
  "Armá rompecabezas de dibujos y ciudades":"Build jigsaw puzzles of drawings and cities","La conga uruguaya: armá juegos con comodín y cortá con menos de 3":"Uruguayan Conga: make sets and runs with jokers and cut under 3","Cartas con comodín":"Cards with jokers","El chinchón: armá juegos con comodín y cortá con 5 o menos":"Chinchón: make sets and runs with jokers and cut with 5 or less","Rummy con cartas francesas: armá juegos y cortá antes que los demás":"Rummy with French cards: make sets and runs and cut before the others","El pife brasileño: 9 cartas, armá trincas y secuencias y batí":"Brazilian Pife: 9 cards, make sets and runs and go out","Como en el bar: la negra a la tronera de tu última":"Like at the bar: the 8-ball goes in your last ball's pocket","Fútbol de tapitas con banderas: elegí formación y defendé tu país":"Bottle-cap football with flags: pick a formation and defend your country","Concurso de Triples":"3-Point Contest","5 posiciones, 6 pelotas y contra reloj, como en el All-Star":"5 spots, 6 balls, against the clock, like the All-Star contest",
  "Adiviná palabras y subí de nivel: cada vez tenés menos intentos":"Guess words and level up: you get fewer tries each time",
  "Palabras Cruzadas":"Crosswords","Crucigramas con pistas rioplatenses: completá horizontales y verticales":"Crosswords with Rio de la Plata clues: fill in across and down",
  "Línea del tiempo":"Timeline","Ubicá cada hecho de Uruguay, Argentina y el mundo en su año":"Place each event from America and the world in its year",
  "Girá y encajá":"Spin & Fit","Clasificá las fichas que caen y giralas para entrar por el huequito":"Sort the falling tiles and spin them to fit through the gap",
  "No te caigas":"Don't Fall","Sorteá un rival, descubrí las palabras y evitá la caída":"Draw a rival, uncover the words and avoid the fall",
  "Frases en Giro":"Spinning Phrases","Ordená frases entre giros y señuelos":"Put phrases in order between spins and decoys",
  "Memoria en Giro":"Spinning Memory","Encontrá los pares antes de que giren":"Find the pairs before they flip",
  "El Rosco":"The Alphabet Wheel","Girá, leé la pista y descubrí la palabra":"Spin, read the clue and find the word",
  "Silabario Rioplatense":"Syllable Board","Armá la respuesta con las sílabas del tablero que gira":"Build the answer with the syllables on the spinning board",
  "100 Rioplatenses Dicen":"100 Americans Say","Girá por un tema y descubrí el panel":"Spin for a topic and uncover the board",
  "La ruleta elige la categoría, adiviná la palabra":"The wheel picks the category, you guess the word",
  "Contra Reloj":"Against the Clock","Describí 5 palabras antes de que termine el tiempo · 4+ jugadores":"Describe 5 words before time runs out · 4+ players",
  "Juegos en la tele":"TV games","La tele muestra el juego y respondés desde el celular":"The TV shows the game and you answer from your phone",
  "El Trato Sucio":"The Dirty Deal","Pactos, sospechas y traiciones · prueba contra bots":"Pacts, suspicion and betrayal · test against bots",
  "Impostor":"Impostor","Todos tienen la misma palabra… menos uno":"Everyone has the same word… except one",
  "Mímica rioplatense":"Charades","Actuá sin hablar, tu equipo adivina":"Act without speaking, your team guesses",
  "Canta la Canción":"Sing the Song","Cantá una canción con la palabra antes de que se acabe el tiempo":"Sing a song with the word before time runs out",
  "Sopa Fugaz":"Word Search Rush","Sopa de letras gigante: tableros con forma y contra reloj":"Giant word search: shaped boards against the clock",
  "¿Quién soy?":"Who am I?","Celular en la frente: adiviná la palabra":"Phone on your forehead: guess the word",
  "Bomba":"Bomb","Decí una palabra y pasala antes de que explote":"Say a word and pass it before it explodes",
  "¿Qué número soy?":"What number am I?","Preguntas por voz: da vuelta el celular y acertá en 30 segundos":"Voice questions: flip the phone and get it right in 30 seconds",
  "Rueda de Letras":"Letter Wheel","Completá el crucigrama uniendo letras":"Complete the crossword by joining letters",
  "Duelo de Conocimiento":"Knowledge Duel","Banderas, matemática, famosos y fútbol · Contra BOT u online con micrófono":"Flags, math, celebrities and sports stars · Against a BOT or online by voice",
  "🔥 Más populares":"🔥 Most popular","Los que más se juegan":"The most played","⚔️ Desafiá a un amigo":"⚔️ Challenge a friend","1 vs 1, cada uno en su celular":"1 vs 1, each on their own phone",
  "🤝 Colaborativos":"🤝 Co-op","Jueguen juntos en el mismo tablero":"Play together on the same board","🏆 Desafíos":"🏆 Challenges","Superá tus récords":"Beat your records",
  "🎉 Juegos de previa":"🎉 Party games","Para jugar en grupo con un solo celular":"To play in a group with a single phone","Todos":"All","✨ Novedades":"✨ What's new","Los juegos más nuevos":"The newest games","🤝 En equipo":"🤝 Team","⚔️ Vs amigo":"⚔️ Vs friend","🎉 Previa":"🎉 Party",
  "❤️ Mis favoritos":"❤️ My favorites","Tocá el corazón de un juego para tenerlo acá":"Tap a game's heart to keep it here","Palabra Secreta":"Secret Word","Ahorcado Rioplatense":"Hangman","Tutti Frutti":"Stop"
  });
  Object.assign(EN,{
  "Corazón": "Heart",
  "Sol de Mayo": "Sun of May",
  "Mapa de Uruguay": "Map of Uruguay",
  "Pelota": "Ball",
  "Estrella": "Star",
  "Con dibujos 🖼️": "Picture clues 🖼️",
  "Palabras variadas": "Mixed words",
  "Todavía no encontraste ninguna.": "You haven't found any yet.",
  "¡Las letras se están mudando!": "The letters are moving!",
  "Mudanza en espera: terminá de marcar": "Letters will move when you finish selecting",
  "puntos de la ronda": "round points",
  "tu compañero": "your teammate",
  "¡La completaron juntos! 🤝": "You completed it together! 🤝",
  "Se acabó el tiempo": "Time's up",
  "Salir del equipo": "Leave the team",
  "¡Sopa completa!": "Word search complete!",
  "Siguiente nivel": "Next level",
  "Nivel con dibujos: adiviná y buscá": "Picture level: guess and search",
  "palabra encontrada": "word found",
  "Jugar en equipo": "Play as a team",
  "El reloj está parado y el tablero tapado.": "The clock is paused and the board is covered.",
  "El reloj está en pausa. Prepará tu próxima respuesta.": "The clock is paused. Get ready for your next answer.",
  "La rueda está girando": "The wheel is spinning",
  "El reloj y el micrófono están frenados.": "The clock and microphone are paused.",
  "⏸️ Rosco en pausa": "⏸️ Word Wheel paused",
  "📱 En el celular: «▶ Seguir» · o «⚖️ Apelar» si te entendió mal": "📱 On your phone: Continue or Appeal if you were misunderstood",
  "¡SOPA COMPLETA!": "WORD SEARCH COMPLETE!",
  "SE ACABÓ EL TIEMPO": "TIME'S UP",
  "Sopa clásica": "Classic word search",
  "Sopa giratoria": "Spinning word search",
  "👓 Letras grandes": "👓 Big letters",
  "Letras grandes": "Big letters",
  "Letras grandes 👓": "Big letters 👓",
  "Encontrá las palabras antes de que se acabe el reloj, pero ojo: cada pocos segundos la sopa gira y las letras se mudan de lugar. Si estás marcando una palabra, la mudanza te espera un ratito.": "Find the words before time runs out. Watch out: every few seconds the board spins and the letters move. If you're selecting a word, the move waits a moment.",
  "¿Cómo querés jugar?": "How do you want to play?",
  "🔎 Sopa clásica": "🔎 Classic word search",
  "🤝 Jugá colaborativo con tu amigo": "🤝 Play co-op with your friend",
  "Marcá en línea recta. Cada pocos segundos las letras se mudan.": "Select in a straight line. Every few seconds the letters move.",
  "Marcá en línea recta (también diagonal y al revés). Las escaleritas se marcan siguiendo el camino.": "Select in a straight line (including diagonally and backwards). Follow the path for stair-shaped words.",
  "Pista (#)": "Hint (#)",
  "📖 Mis palabras encontradas (#)": "📖 Words I've found (#)",
  "la misma sopa": "the same word search",
  ", cada uno en su celular. Lo que encuentra uno": ", each on their own phone. What one player finds",
  "se marca en los dos tableros": "is marked on both boards",
  "💡 Te mostré una letra": "💡 I revealed a letter",
  "Tu cajón está vacío.": "Your word collection is empty.",
  "Las palabras que encuentres caen acá": "Words you find go here",
  "la más cercana": "the nearest one",
  "Deslizá por la rueda": "Swipe around the wheel",
  "Esa palabra no está en el diccionario": "That word isn't in the dictionary",
  "Completá el crucigrama": "Complete the crossword",
  "¡Rueda completada!": "Wheel complete!",
  "¡RUEDA COMPLETADA!": "WHEEL COMPLETE!",
  "Arrastrá entre letras para formar palabras y completar el crucigrama. Sin apuro: no hay reloj. ¿Trabado? Usá 💡 Pista. Las palabras extra caen en tu cajón y cada 3 te ganan una pista.": "Drag between letters to make words and complete the crossword. No rush: there's no timer. Stuck? Use a 💡 Hint. Extra words go into your collection and every three earn you a hint.",
  "Completá el crucigrama. Cada palabra destapa letras de las otras.": "Complete the crossword. Each word reveals letters in the others.",
  "Mi cajón ·": "My word collection ·",
  "De esta rueda:": "From this wheel:",
  "Guardadas para próximas partidas": "Saved for future games",
  "¡Las palabras giran!": "The words are spinning!",
  "Armá la frase antes de que se acabe el tiempo": "Build the sentence before time runs out",
  "Tocá una ficha para sumarla. Tocá una colocada para cambiarla.": "Tap a tile to add it. Tap a placed tile to change it.",
  "Frase completa. ¿La comprobamos?": "Sentence complete. Check it?",
  "Tocá las palabras en orden. Podés quitar cualquiera.": "Tap the words in order. You can remove any of them.",
  "puntos · ganó la frase": "points · completed the sentence",
  "puntos · no llegó a armarla": "points · didn't complete the sentence",
  "¡Frase armada!": "Sentence complete!",
  "Perdiste esta frase": "You lost this sentence",
  "Se terminó el tiempo.": "Time's up.",
  "Agotaste los 3 intentos.": "You've used all 3 attempts.",
  "¡FRASE ARMADA!": "SENTENCE COMPLETE!",
  "ESTA SE ME ESCAPÓ": "I MISSED THIS ONE",
  "Frase en construcción": "Sentence in progress",
  "Empezá de nuevo: tocá las palabras en orden.": "Start again: tap the words in order.",
  "Empezar desde el nivel 1": "Start from level 1",
  "Ordená palabras, esquivá señuelos y ganale al reloj.": "Put words in order, avoid decoys and beat the clock.",
  "Palabras disponibles": "Available words",
  "Vaciar": "Clear",
  "Escena:": "Scene:",
  "Nombre": "First name",
  "Apellido": "Last name",
  "País o ciudad": "Country or city",
  "País / ciudad": "Country / city",
  "Comida": "Food",
  "Animal / especie": "Animal / species",
  "Color": "Color",
  "Marca": "Brand",
  "Fruta o verdura": "Fruit or vegetable",
  "Fruta/verdura": "Fruit/vegetable",
  "Cosa": "Object",
  "Profesión": "Occupation",
  "Famoso": "Celebrity",
  "Famoso / banda": "Celebrity / band",
  "Película o serie": "Movie or series",
  "Peli / serie": "Movie / series",
  "Micrófono pausado. Tocá Activar micrófono para reanudar.": "Microphone paused. Tap Activate microphone to resume.",
  "🎙️ Decí ¡BASTA!": "🎙️ Say STOP!",
  "No pude abrir el reconocimiento de voz. Usá el teclado o tocá Activar micrófono para reintentar.": "Couldn't start speech recognition. Use the keyboard or tap Activate microphone to retry.",
  "No te escuché. Acercate al micrófono y repetí la palabra.": "I couldn't hear you. Move closer to the microphone and repeat the word.",
  "No pude iniciar el micrófono. Tocá Activar micrófono para reintentar.": "Couldn't start the microphone. Tap Activate microphone to retry.",
  "Este navegador no permite usar el micrófono. Podés escribir con el teclado.": "This browser doesn't support the microphone. You can type instead.",
  "No se pudo activar el micrófono. Permitilo en Chrome o en la app y tocá Activar micrófono.": "Couldn't activate the microphone. Allow access in Chrome or the app and tap Activate microphone.",
  "⌫ Borrar": "⌫ Delete",
  "✅ Invitación copiada. Pegala en el chat.": "✅ Invitation copied. Paste it into the chat.",
  "Copiá la invitación:": "Copy the invitation:",
  "Todavía conectando… esperá un segundo.": "Still connecting…",
  "Falta que se una al menos un jugador más.": "At least one more player needs to join.",
  "⚡ Difícil": "⚡ Hard",
  "Rivales rápidos que cantan BASTA enseguida": "Fast opponents who call STOP quickly",
  "✅ ¡Sala completa! Arranca la partida…": "✅ Room full! Starting the match…",
  "Escribí algo…": "Type something…",
  "El anfitrión cerró la sala.": "The host closed the room.",
  "Solicitando permiso para el micrófono…": "Requesting microphone permission…",
  "¡Completaste todo primero!": "You finished everything first!",
  "Nadie llegó a completar todo.": "Nobody finished all categories.",
  "Les avisamos a todos: ellos deciden si te suman puntos.": "Everyone has been notified: they decide whether to award you points.",
  "Solo se suma si el que la escribió la apela.": "Points are added only if the writer appeals.",
  "Les preguntamos a los demás si la anulan o no.": "We asked the other players whether to invalidate it.",
  "corrección": "correction",
  "vacía": "empty",
  "nadie más": "nobody else",
  "única": "unique",
  "ÚLTIMA RONDA": "FINAL ROUND",
  "Lista copiada: pegámela en el chat.": "List copied: paste it into the chat.",
  "¡GANÉ EL TUTTI FRUTTI!": "I WON TUTTI FRUTTI!",
  "¡EMPATE!": "TIE!",
  "Guardando puntos de prueba…": "Saving points…",
  "🗂️ Categorías ·": "🗂️ Categories ·",
  "📱 Crear sala": "📱 Create room",
  "🔑 Unirme": "🔑 Join",
  "Sale una": "A random",
  "letra": "letter",
  "y todos completan las categorías con palabras que empiecen con esa letra.": "is chosen and everyone fills the categories with words starting with that letter.",
  "El primero que completa todo canta": "The first to complete all categories calls",
  "¡BASTA!": "STOP!",
  "y se corta la ronda para todos.": "and the round ends for everyone.",
  "Puntos:": "Points:",
  "si tu palabra es única,": "if your word is unique,",
  "si alguien puso la misma y": "if someone used the same one and",
  "si sos el único que completó esa categoría.": "if you're the only one who filled that category.",
  "Se juegan": "There are",
  "3 rondas": "3 rounds",
  ": gana el que gana más rondas.": ": whoever wins more rounds wins.",
  "¡A jugar!": "Let's play!",
  "🔑 Código de la sala": "🔑 Room code",
  "📲 Invitar por WhatsApp": "📲 Invite via WhatsApp",
  "📋 Copiar invitación": "📋 Copy invitation",
  "👥 En la sala": "👥 In the room",
  "🎲 Empezar": "🎲 Start",
  "✖ Cerrar la sala": "✖ Close room",
  "🍓 Sala de Tutti Frutti": "🍓 Tutti Frutti room",
  "Pasales el código o invitalos por WhatsApp. Cuando estén todos, tocá": "Share the code or invite them via WhatsApp. When everyone is ready, tap",
  "¿Contra qué rivales querés jugar?": "Which opponents do you want to play?",
  "🌐 Buscando jugadores online…": "🌐 Looking for online players…",
  "✔ listo": "✔ ready",
  "💬 Chat de la sala": "💬 Room chat",
  "Escriban acá para hablar las respuestas 👇": "Discuss your answers here 👇",
  "🎙️ Micrófono para jugar": "🎙️ Play with your microphone",
  "Para una mejor jugabilidad en horizontal, recomendamos responder con el micrófono.": "For a better landscape experience, we recommend answering with the microphone.",
  "Quedará encendido durante la ronda y se pausará al llegar a": "It stays on during the round and pauses when you reach",
  ". Podés volver a activarlo con el botón del juego.": ". You can turn it on again using the game button.",
  "No, escribir": "No, type",
  "Sí, usar micrófono": "Yes, use microphone",
  "⟵ Anterior": "⟵ Previous",
  "Siguiente ➜": "Next ➜",
  "¿Todo bien? Tocá una respuesta para corregirla.": "All good? Tap an answer to correct it.",
  "✋ ¡BASTA!": "✋ STOP!",
  "⏰ ¡Tiempo!": "⏰ Time's up!",
  "Juntando las respuestas…": "Collecting answers…",
  "▶ Continuar": "▶ Continue",
  "🔤 Ya salieron:": "🔤 Letters already used:",
  "🙋 Apelar mi respuesta": "🙋 Appeal my answer",
  "Revisá tu respuesta y elegí cuántos puntos vale.": "Review your answer and choose how many points it is worth.",
  "🙋 Apelar": "🙋 Appeal",
  "única ·": "unique ·",
  "repetida ·": "duplicate ·",
  "si sos el único.": "if you're the only one.",
  "⚠️ amarilla": "⚠️ yellow",
  "= vale 0, tocala para ver por qué ·": "= worth 0, tap to see why ·",
  "sumale a la de otro.": "add points to someone else's answer.",
  "🚫 Anular una respuesta": "🚫 Invalidate an answer",
  "🏆 Puntos (con esta ronda)": "🏆 Points (including this round)",
  "🏆 Ver ganador de la partida": "🏆 See match winner",
  "Esperando al anfitrión…": "Waiting for the host…",
  "No hay respuestas con puntos.": "No answers with points.",
  "¿La anulamos?": "Invalidate it?",
  "🚫 Anular (pasa a 0)": "🚫 Invalidate (worth 0)",
  "✅ No anular": "✅ Keep answer",
  "Buscando la forma correcta…": "Looking for the correct form…",
  "Entendido": "Got it",
  "es un apellido muy común: en Famoso va con nombre y apellido (ej. «Luis Suárez»).": "is a very common last name: use a first and last name for Celebrity (e.g. Luis Suárez).",
  "Por eso vale 0.": "That's why it is worth 0.",
  "Por eso vale 0: estaba mal escrita.": "That's why it is worth 0: it was misspelled.",
  "Por eso vale 0. Quien la escribió puede apelar.": "That's why it is worth 0. The writer may appeal.",
  "El juego no la reconoció. ¿Le sumás los puntos?": "The game didn't recognize it. Award points?",
  "✅ Sí, vale (+10)": "✅ Yes, valid (+10)",
  "❌ No vale": "❌ Not valid",
  "🍉 Palabras en amarillo": "🍉 Yellow answers",
  "Las que el Tutti Frutti no reconoció. Pasame las que estén bien y las agrego.": "Answers Tutti Frutti didn't recognize. Send the valid ones to be added.",
  "📋 Copiar lista": "📋 Copy list",
  "Esperando que el anfitrión arranque la revancha…": "Waiting for the host to start the rematch…",
  "¡Giran solo las cartas pendientes!": "Only unmatched cards spin!",
  "Sin más giros: el tablero queda quieto": "No more spins: the board stays still",
  "Encontrá todos los pares": "Find all the pairs",
  "Mirá bien dónde está cada símbolo. El reloj empieza cuando se tapen.": "Memorize each symbol's position. The timer starts when they're covered.",
  "puntos · encontró todos los pares": "points · found all pairs",
  "¡Todos los pares!": "All pairs found!",
  "¡TODOS LOS PARES!": "ALL PAIRS FOUND!",
  "Me faltó este par": "I missed this pair",
  "Mirá bien antes del próximo giro.": "Look carefully before the next spin.",
  "Probá otra pareja.": "Try another pair.",
  "¡Giro! Solo se mueven las cartas pendientes. Después podrás verlas otra vez.": "Spin! Only unmatched cards move. Then you can see them again.",
  "Encontrá 2 cartas iguales. Las parejas encontradas quedan fijas.": "Find 2 matching cards. Matched pairs stay in place.",
  "Elegí una pareja. Las cartas encontradas siguen en su lugar.": "Choose a pair. Matched cards stay in place.",
  "30 min de vidas infinitas": "30 min of unlimited lives",
  "1 marco de tablero": "1 board frame",
  "1 marco de ruleta": "1 wheel frame",
  "# seguidas": "# in a row",
  "Entrar (prueba, gratis)": "Enter (test, free)",
  "Siguiente partida →": "Next match →",
  "Liga competitiva online": "Online competitive league",
  "Competí y ascendé": "Compete and rank up",
  "Entrá con Google para competir y guardar tu ranking. Tu partida actual se conserva.": "Sign in with Google to compete and save your ranking. Your current game is preserved.",
  "Continuar con Google": "Continue with Google",
  "Continuar tus partidas": "Continue your games",
  "Reintentar conexión": "Retry connection",
  "Desafíos de juegos": "Game challenges",
  "Entrar al juego": "Enter game",
  "Partida disponible": "Match available",
  "Esperando confirmación": "Awaiting confirmation",
  "Invitación enviada": "Invitation sent",
  "Invitación rechazada.": "Invitation declined.",
  "Historial de juegos": "Game history",
  "Historial de práctica": "Practice history",
  "Resultado no coincide": "Results don't match",
  "Todavía no hay partidas de juegos.": "No matches yet.",
  "Letras ocultas": "Hidden letters"
});
  Object.assign(EN,{"Memoria en Giro":"Spinning Memory","Recordá los símbolos y encontrá sus parejas.":"Remember the symbols and find their matches.","Pares":"Pairs","Tablero de cartas":"Card board","Queda un par: el tablero ya no gira":"One pair left: the board stops spinning","Se terminó el tiempo":"Time's up","No son iguales. −3 segundos.":"Not a match. −3 seconds.","Primero ves todas las cartas. Cuando se tapen, encontrá los pares antes de que termine el tiempo. Tenés 3 giros con pista: solo giran las cartas pendientes y luego podés verlas unos segundos más. Después el tablero queda quieto. Una pareja equivocada te quita 3 segundos. Estos corazones no gastan vidas del juego principal.":"First you see all the cards. When they flip over, find the pairs before time runs out. You have 3 hint spins: only unmatched cards move, and you can see them again for a few seconds. Then the board stays still. A wrong match costs 3 seconds. These hearts do not use lives from the main game.","Línea del tiempo":"Timeline","MÚSICA Y TANGO":"MUSIC AND TANGO","INVENTOS Y EL MUNDO":"INVENTIONS AND THE WORLD","TELE Y FAMOSOS":"TV AND CELEBRITIES","⬆ MÁS ANTIGUO":"⬆ OLDEST","⬇ MÁS NUEVO":"⬇ NEWEST","¿va acá?":"goes here?","Puestas":"Placed","Bien":"Correct","¡PERFECTA!":"PERFECT!","Otra línea juntos ➜":"Another timeline together ➜","Jugar otra":"Play another","Probar de nuevo":"Try again","📲 Compartir mi línea":"📲 Share my timeline","Elegir tema":"Choose topic","última":"last one","Arrastrá cada acontecimiento a su lugar":"Drag each event into place","¡Listo! Ver cómo me fue":"Done! See my results","Podés mover las cartas antes de confirmar":"You can move the cards before confirming","Acontecimiento para ubicar: arrastralo a un ¿va acá?":"Event to place: drag it into an empty slot","Compartí tu línea":"Share your timeline","Armando la foto…":"Creating the image…","No se pudo crear la foto.":"Couldn't create the image.","Foto guardada · subila donde quieras":"Image saved · share it anywhere","Comprobando…":"Checking…","Mi línea del tiempo":"My timeline","Récord":"Record","Elegí un tema":"Choose a topic","En equipo":"Co-op","Mezcla":"Mix","MEZCLA":"MIX","DUELO":"DUEL","EQUIPO":"TEAM","ACONTECIMIENTOS":"EVENTS","FÚTBOL":"FOOTBALL","HISTORIA":"HISTORY","La línea está vacía: cada «¿va acá?» es un lugar, de":"The timeline is empty: each “goes here?” is a slot, from","más antiguo":"oldest","(arriba) a":"(top) to","más nuevo":"newest","(abajo).":"(bottom).","Arrastrá":"Drag","cada acontecimiento de la pila a su lugar. Podés moverlos y cambiarlos.":"each event from the stack into its place. You can rearrange them.","Cuando están todos, tocá":"When all are placed, tap","¡Listo!":"Done!",": 100 puntos por acierto y bonus por rapidez.":": 100 points for each correct answer plus a speed bonus.","contra un amigo":"against a friend",": mismas cartas, gana el que más acierta y más rápido.":": same cards, most correct and fastest wins."});
  Object.assign(EN,{"Palabras Cruzadas":"Crosswords","Crucigrama":"Crossword","Tocá una casilla clara y escribí la respuesta.":"Tap an empty cell and type the answer.","Pista anterior":"Previous clue","Pista siguiente":"Next clue","Otra pista":"Next clue","Pistas":"Clues","Cómo jugar":"How to play","Qué significa cada color":"What each color means","Sin revisar":"Unchecked","Elegida":"Selected","Escribís":"Type here","Correcta":"Correct","Fija":"Locked","Ver todo":"Show all","Acercar":"Zoom in","Acercar a la casilla seleccionada":"Zoom to selected cell","Ver tablero completo":"Show full board","Tablero de palabras cruzadas":"Crossword board","Tablero completo de palabras cruzadas":"Full crossword board","Vista cercana de la casilla seleccionada":"Close-up of selected cell","↔ Cambiar dirección":"↔ Change direction","Cambiar dirección":"Change direction","Comprobar palabra":"Check word","Revelar letra (#)":"Reveal letter (#)","Teclado del crucigrama":"Crossword keyboard","Ver resultado":"See result","Siguiente crucigrama":"Next crossword","Cerrar pistas":"Close clues","Elegí una pista":"Choose a clue","Horizontales →":"Across →","Verticales ↓":"Down ↓","Horizontal →":"Across →","Vertical ↓":"Down ↓","Cerrar ayuda":"Close help","Así se juega":"How to play","¡Crucigrama completo!":"Crossword complete!","¡CRUCIGRAMA COMPLETO!":"CROSSWORD COMPLETE!","Ver el tablero":"View the board","Blanco: sin comprobar":"White: unchecked","Violeta: palabra elegida":"Purple: selected word","Borde violeta: escribís acá":"Purple border: type here","Verde: letra correcta, no se puede cambiar":"Green: correct letter, locked","Rojo: letra incorrecta":"Red: incorrect letter","Dorado: ayuda fija":"Gold: revealed letter, locked","✓ Resuelta. Elegí otra pista.":"✓ Solved. Choose another clue.","🔒 Ayuda fija. Elegí otra casilla.":"🔒 Revealed letter. Choose another cell.","✓ Letra correcta y fija. Elegí otra casilla.":"✓ Correct locked letter. Choose another cell.","Volver a empezar":"Start again","Esta letra es una ayuda fija y no se puede cambiar.":"This revealed letter is locked and cannot be changed.","Esta letra ya es correcta y no se puede cambiar.":"This letter is already correct and cannot be changed.","Tocá la casilla con borde violeta y escribí la respuesta.":"Tap the cell with a purple border and type the answer.","Falta una letra para completar esta palabra.":"One letter is missing to complete this word.","¡Palabra correcta! Elegí otra pista para seguir.":"Correct word! Choose another clue to continue.","Mostramos una letra dorada con 🔒. Seguí en la casilla con borde violeta.":"A gold letter with 🔒 has been revealed. Continue in the cell with the purple border.","No se pudo cargar Palabras Cruzadas. Recargá el juego.":"Couldn't load Crosswords. Reload the game.","Un crucigrama · Entre los dos":"One crossword · Together","🤝 en equipo":"🤝 Co-op","Leé la":"Read the","pista":"clue","y tocá sus casillas.":"and tap its cells.","Escribí la respuesta: el":"Type the answer: the","borde violeta":"purple border","marca dónde va la letra.":"shows where the letter goes.","Comprobar":"Check","revisa tus letras; tenés 3 ayudas para revelar.":"checks your letters; you have 3 letter reveals.","Completá todas las palabras para ganar el crucigrama.":"Complete all words to solve the crossword.","letra sin comprobar.":"unchecked letter.","palabra que elegiste.":"selected word.","próxima letra que escribís.":"next letter you type.","letra correcta, queda fija.":"correct letter, locked.","letra incorrecta: tocala y cambiala.":"wrong letter: tap to change it.","ayuda fija, no se puede cambiar.":"revealed letter, locked.","Escribí sin tildes ni espacios, conservando la Ñ. La partida se guarda.":"Type without accents or spaces. Your progress is saved.","Tocá una roja para cambiarla.":"Tap a red letter to change it."});
  Object.assign(EN,{"GIRÁ Y ENCAJÁ": "SPIN & FIT", "Girá y encajá": "Spin & Fit", "Elegí cómo querés ver las fichas:": "Choose how you want to see the pieces:", "Imágenes": "Pictures", "Palabras": "Words", "¡A jugar!": "Let's play!", "❓ Cómo se juega": "❓ How to play", "Récord: #": "Record: #", "4 categorías · 5 niveles · 3 vidas": "4 categories · 5 levels · 3 lives", "Caen fichas con dibujos o palabras.": "Pieces fall with pictures or words.", "Arrastrala": "Drag it", "hasta la ranura de su categoría y": "to the slot of its category and", "tocala": "tap it", "para girarla.": "to rotate it.", "El botón ⇄ cambia la ficha que movés.": "The ⇄ button switches the piece you're moving.", "Entre tandas sale una": "Between rounds a", "pregunta": "question", "metela por la respuesta correcta.": "appears: drop it into the correct answer.", "Tocá una ficha para girarla · Arrastrala para moverla": "Tap a piece to rotate it · Drag it to move it", "En pausa": "Paused", "Tus fichas te esperan.": "Your pieces are waiting.", "Continuar": "Continue", "¡Laboratorio completo!": "Lab complete!", "¡LABORATORIO COMPLETO!": "LAB COMPLETE!", "Probemos otra vez": "Let's try again", "¡Nuevo récord!": "New record!", "Volver a jugar": "Play again", "Elegir modo": "Choose mode", "Silenciar sonido": "Mute sound", "Activar sonido": "Turn sound on", "Pausar": "Pause", "Jugá": "Play", "Sopa de letras": "Word search", "Ver": "View", "¿Cómo querés jugar?": "How do you want to play?", "🔎 Clásica: tablero gigante, formas, escaleritas y dibujos.": "🔎 Classic: giant board, shapes, staircases and drawings.", "🌀 Giratoria: las letras se mudan cada pocos segundos.": "🌀 Spinning: the letters move around every few seconds.", "🔎 Sopa clásica": "🔎 Classic word search", "🌀 Sopa giratoria": "🌀 Spinning word search", "🤝 Jugá colaborativo con tu amigo": "🤝 Play co-op with your friend", "Jugar con un amigo": "Play with a friend"});
  Object.assign(EN,{"Caen": "Falling", "fichas": "pieces", "con dibujos o palabras.": "with pictures or words.", ": metela por la respuesta correcta.": ": drop it into the correct answer.", "Momento de pensar": "Time to think"});
  Object.assign(EN,{"Nivel # · #/#": "Level # · #/#", "Nivel #": "Level #", "# vidas": "# lives", "Mové con las flechas, girá con espacio, C cambia de ficha y abajo suelta la seleccionada": "Arrow keys to move, space to rotate, C to switch piece, down to drop the selected one", "Mover a la izquierda": "Move left", "Mover a la derecha": "Move right", "Seleccionar otra ficha": "Select another piece", "Cambiar de ficha": "Switch piece", "↻ Girar": "↻ Rotate", "Girar": "Rotate", "Pausar": "Pause", "Continuar": "Continue", "Silenciar sonido": "Mute sound", "Activar sonido": "Turn sound on", "# puntos · Nivel #": "# points · Level #", "# fichas · # preguntas": "# pieces · # questions"});
  Object.assign(EN,{"Un tablero con todas las sílabas. Armá cada respuesta con las que estén.": "A board with all the syllables. Build each answer from the ones you see.", "Aciertos": "Correct", "Errores": "Mistakes", "Tiempo": "Time", "⌫ Borrar": "⌫ Clear", "Pasar ↻": "Skip ↻", "Escuchar la pista": "Listen to the clue", "⟵ Extensiones": "⟵ Extensions"});
  Object.assign(EN,{"¿Qué tema te toca?": "Which topic do you get?", "12 temas · una nueva sorpresa en cada giro": "12 topics · a new surprise on every spin", "¡Bienvenidos a 100 Rioplatenses Dicen!": "Welcome to 100 Americans Say!", "Descubrí las 6 respuestas del panel.": "Find the 6 answers on the board.", "3 rondas · 3 errores por ronda · puntos ×1, ×2 y ×3": "3 rounds · 3 mistakes per round · points ×1, ×2 and ×3", "🔥 y al final, la ronda final con Giro": "🔥 and at the end, the final round with Giro", "Edición de práctica · respuestas y puntajes de juego, sin encuesta real.": "Practice edition · game answers and scores, not a real survey.", "La ruleta elige el tema y te hago una pregunta. Tenés que adivinar las": "The wheel picks the topic and I ask you a question. You have to guess the", "6 respuestas": "6 answers", "que dio la gente.": "people gave.", "Escribí una respuesta y mandala: si está en el panel, sumás sus puntos.": "Type an answer and send it: if it's on the board, you earn its points.", "Tenés": "You have", "3 errores": "3 mistakes", "por ronda. Al tercero se revelan las que faltan.": "per round. On the third, the missing ones are revealed.", "Son": "There are", "3 rondas": "3 rounds", "y los puntos valen ×1, ×2 y ×3.": "and points are worth ×1, ×2 and ×3.", "También podés jugar con un amigo.": "You can also play with a friend.", "❓ Cómo se juega": "❓ How to play", "Enviar": "Send", "Girar y jugar": "Spin and play", "Mejor": "Best", "Multiplicador": "Multiplier", "Puntos": "Points", "Ronda": "Round", "Tu respuesta para el panel": "Your answer for the board", "Volver a girar ↻": "Spin again ↻", "puntos": "points", "¡A jugar!": "Let's play!", "📲 Compartir resultado": "📲 Share result", "Cerrar": "Close", "Escuchar la pregunta": "Listen to the question", "Me rindo · mostrar respuestas": "I give up · show answers", "¡LAS TRES RONDAS COMPLETAS!": "ALL THREE ROUNDS COMPLETE!", "Así quedó tu partida": "Here's how your game went", "Girar la ruleta": "Spin the wheel"});
  Object.assign(EN,{"Adiviná el número · Preguntas por voz": "Guess the number · Voice questions", "Da vuelta el celular para que los demás vean el número. Turnos de 30 segundos.": "Turn the phone around so the others can see the number. 30-second turns.", "💬 Invitar por WhatsApp": "💬 Invite on WhatsApp", ": los demás ven solo el número gigante.": ": the others only see the giant number.", "jugar con micrófono": "play with microphone", "y aceptá el permiso. La pregunta solo se escucha: respondé o decí «paso».": "and allow the permission. The question is only heard: answer or say “pass”.", "Con micrófono o sin él:": "With or without a microphone:", "un toque es acierto; dos toques rápidos, pasar": "one tap is a hit; two quick taps, pass", ". Gana quien suma más aciertos.": ". Whoever scores the most hits wins.", "Fútbol": "Soccer", "no está": "is not there", "Próximo mapa": "Next map", "Mi colección · #/#": "My collection · #/#"});
  Object.assign(EN,{"No se repiten hasta que salgan las #.":"They won't repeat until all # have appeared.","Jugar con amigos":"Play with friends","¿Contra qué rivales querés jugar?":"Which opponents do you want to play?","No se pudo confirmar esta respuesta en la categoría. Podés apelar para que los jugadores la revisen.":"This answer could not be confirmed in the category. You can appeal for other players to review it."});
  Object.assign(EN,{
  "Campeón semanal": "Weekly champion",
  "Subcampeón semanal": "Weekly runner-up",
  "Tercer puesto semanal": "Weekly third place",
  "10 victorias seguidas": "10 wins in a row",
  "Jugador Diamante": "Diamond player",
  "Invicto de la semana": "Undefeated this week",
  "Pentacampeón": "Five-time champion",
  "Jugador fundador": "Founding player",
  "👑 Campeón semanal": "👑 Weekly champion",
  "🥈 Subcampeón semanal": "🥈 Weekly runner-up",
  "🥉 Tercer puesto semanal": "🥉 Weekly third place",
  "🔥 10 victorias seguidas": "🔥 10 wins in a row",
  "💎 Jugador Diamante": "💎 Diamond player",
  "⚡ Invicto de la semana": "⚡ Undefeated this week",
  "🏆 Pentacampeón": "🏆 Five-time champion",
  "🌟 Jugador fundador": "🌟 Founding player",
  "Liga competitiva online": "Online competitive league",
  "Competí y ascendé": "Compete and rank up",
  "⚔️ Duelo en curso": "⚔️ Match in progress",
  "✉️ Tenés una invitación": "✉️ You have an invitation",
  "Sin conexión": "Offline",
  "sin conexión": "offline",
  "Juego no disponible": "Game unavailable",
  "Los resultados no coinciden. Sin puntos.": "Results don't match. No points awarded.",
  "Partida cancelada. Sin puntos.": "Match canceled. No points awarded.",
  "Resultado enviado. Esperando al rival.": "Result submitted. Waiting for your opponent.",
  "Sin autorización": "Not authorized",
  "No se pudo abrir el juego.": "Couldn't open the game.",
  "No se abrió Tutti Frutti": "Tutti Frutti didn't open",
  "No se pudo iniciar": "Couldn't start",
  "No se pudo guardar": "Couldn't save",
  "No se pudo invitar": "Couldn't send the invitation",
  "No se pudo responder.": "Couldn't respond.",
  "No se pudo aceptar.": "Couldn't accept.",
  "No se pudo consultar la partida competitiva.": "Couldn't load the competitive match.",
  "No se pudo guardar la decisión.": "Couldn't save your choice.",
  "Sin conexión con Supabase.": "Couldn't connect to the server.",
  "No pudimos comprobar tu sesión. Probá nuevamente.": "Couldn't verify your session. Try again.",
  "No se pudo iniciar sesión. Probá de nuevo.": "Couldn't sign in. Try again.",
  "Comprobando tu acceso…": "Checking your access…",
  "Categoría máxima": "Highest tier",
  "Bronce": "Bronze",
  "Plata": "Silver",
  "Oro": "Gold",
  "Diamante": "Diamond",
  "Leyenda": "Legend",
  "En línea": "Online",
  "Categorías": "Tiers",
  "Ranking": "Leaderboard",
  "Ranking general": "Overall leaderboard",
  "Ranking semanal": "Weekly leaderboard",
  "Ranking competitivo": "Competitive leaderboard",
  "Historial": "History",
  "Camino a Leyenda": "Road to Legend",
  "Tu categoría": "Your tier",
  "🏆 Elegí un juego": "🏆 Choose a game",
  "Desafiá a": "Challenge",
  "en la liga competitiva.": "in the competitive league.",
  "Competir": "Compete",
  "No encontramos juegos.": "No games found.",
  "Buscar juego": "Search games",
  "🔍 Buscar juego…": "🔍 Search games…",
  "Duelo de preguntas": "Quiz duel",
  "5 preguntas · 2 minutos": "5 questions · 2 minutes",
  "Cargando clasificación semanal…": "Loading weekly standings…",
  "Todavía no hay resultados que clasifiquen para premios.": "No results qualify for rewards yet.",
  "🏆 Ranking semanal": "🏆 Weekly leaderboard",
  "🎁 Premios semanales": "🎁 Weekly rewards",
  "50 vidas compartidas · 7 días sin anuncios": "50 shared lives · 7 ad-free days",
  "30 vidas compartidas · 3 días sin anuncios": "30 shared lives · 3 ad-free days",
  "15 vidas compartidas · 1 día sin anuncios": "15 shared lives · 1 ad-free day",
  "5 vidas compartidas": "5 shared lives",
  "4.º al 10.º": "4th–10th",
  "🥇 1.º": "🥇 1st",
  "🥈 2.º": "🥈 2nd",
  "🥉 3.º": "🥉 3rd",
  "Mis premios": "My rewards",
  "Campeones anteriores": "Past champions",
  "· Usalo en el juego principal o las extensiones.": "· Use it in the main game or the extra games.",
  "Participan resultados competitivos confirmados entre jugadores, con perfil visible, al menos una victoria y puntos positivos. Desempate: victorias, menos derrotas y primera victoria. Los desafíos automáticos no cuentan para premios.": "Confirmed competitive results between players with visible profiles, at least one win and positive points qualify. Tiebreakers: wins, fewer losses, then earliest win. Automated challenges do not count toward rewards.",
  "¿Aceptás estar visible online?": "Do you want to be visible online?",
  "Otros jugadores de la liga podrán encontrarte, ver cuándo estás conectado e invitarte a competir online. También podrán agregarse como amigos desde Social e invitarse a jugar partidas fuera de la liga. Podés cambiar tu decisión de visibilidad en cualquier momento.": "Other league players can find you, see when you're online and invite you to compete. They can also add you as a friend through Social and invite you to play outside the league. You can change your visibility at any time.",
  "Acepto aparecer online y recibir invitaciones.": "I agree to appear online and receive invitations.",
  "No, prefiero estar invisible": "No, keep me hidden",
  "🟢 Rivales disponibles": "🟢 Available opponents",
  "Rivales disponibles": "Available opponents",
  "Actualizar": "Refresh",
  "Conectando con la liga…": "Connecting to the league…",
  "Activá la visibilidad para recibir desafíos de otros jugadores.": "Enable visibility to receive challenges from other players.",
  "Podés elegir un rival disponible.": "You can choose an available opponent.",
  "● Disponible": "● Available",
  "Disponible": "Available",
  "Desafíos automáticos": "Automated challenges",
  "Automático": "Automated",
  "Invitaciones · duelo de preguntas": "Invitations · quiz duel",
  "No hay invitaciones recientes.": "No recent invitations.",
  "Recibida": "Received",
  "Enviada": "Sent",
  "Pendiente": "Pending",
  "Aceptada": "Accepted",
  "Rechazada": "Declined",
  "Cancelada": "Canceled",
  "Rechazar": "Decline",
  "Elegí un rival y cualquiera de los juegos. Victoria +25, derrota hasta −15, empate 0. Los resultados de extensiones se confirman entre ambas cuentas. Ranking competitivo · beta.": "Choose an opponent and a game. Win +25, loss up to −15, draw 0. Extra game results are confirmed by both accounts. Competitive leaderboard · beta.",
  "🏆 Ranking general": "🏆 Overall leaderboard",
  "Posiciones de jugadores con perfil visible, estén conectados o no.": "Standings for players with visible profiles, whether online or offline.",
  "Cargando clasificación…": "Loading standings…",
  "Todavía no hay participantes.": "No participants yet.",
  "Todavía no hay jugadores en el ranking.": "No players on the leaderboard yet.",
  "Historial competitivo": "Competitive history",
  "Todavía no hay duelos competitivos.": "No competitive matches yet.",
  "Todavía no hay partidas de liga.": "No league matches yet.",
  "Todavía no hay partidas de juegos.": "No game matches yet.",
  "Victoria": "Win",
  "Derrota": "Loss",
  "Empate": "Draw",
  "⚙ Privacidad": "⚙ Privacy",
  "Configurar privacidad": "Privacy settings",
  "⚔️ Duelo de preguntas": "⚔️ Quiz duel",
  "Contra": "Against",
  "Terminaste. Esperando al rival…": "You're done. Waiting for your opponent…",
  "Las respuestas y los puntos se validan en el servidor. Podés cerrar y volver antes de que termine el tiempo.": "Answers and points are verified on the server. You can close this screen and return before time runs out.",
  "Partida cancelada": "Match canceled",
  "Partida cancelada.": "Match canceled.",
  "Partida terminada": "Match finished",
  "Partida terminada.": "Match finished.",
  "Invitación aceptada. Entrá al juego.": "Invitation accepted. Enter the game.",
  "Invitación aceptada.": "Invitation accepted.",
  "Invitación rechazada.": "Invitation declined.",
  "La partida ya tiene un resultado enviado.": "A result has already been submitted for this match.",
  "Rival inválido": "Invalid opponent",
  "Jugador no disponible": "Player unavailable",
  "Ya hay una invitación o partida en curso": "An invitation or match is already in progress",
  "Esperá antes de invitar nuevamente": "Wait before sending another invitation",
  "Sala no disponible": "Room unavailable",
  "Mensaje inválido": "Invalid message",
  "Límite de mensajes": "Message limit reached",
  "Partida no disponible": "Match unavailable",
  "Invitación vencida": "Invitation expired",
  "Respuesta inválida": "Invalid response",
  "Partida vencida": "Match expired",
  "Marcador inválido": "Invalid score",
  "Resultado inválido": "Invalid result",
  "Resultado ya enviado": "Result already submitted",
  "Operación inválida": "Invalid operation",
  "Cuenta de Google ✓": "Google account ✓",
  "Revisar sincronización": "Check sync",
  "Cerrar sesión en este dispositivo": "Sign out on this device",
  "Entrá con tu cuenta de Google y tu partida queda guardada: la misma en el celular, en la app de Play Store y en la compu (girayadivina.com). Hacelo en cada aparato con la misma cuenta. Es opcional.": "Sign in with Google to save your progress across your phone, the Play Store app and your computer (girayadivina.com). Use the same account on each device. This is optional.",
  "Inicio de sesión no disponible": "Sign-in unavailable",
  "No se pudo comprobar la conexión con Google. Tu partida sigue guardada en este dispositivo.": "Couldn't verify the Google connection. Your progress is still saved on this device.",
  "Recuperar tu partida": "Restore your progress",
  "No se pudo conectar con Google. Tu partida guardada sigue intacta.": "Couldn't connect to Google. Your saved progress is intact.",
  "No encontramos tu partida en esta cuenta": "We couldn't find your progress in this account",
  "Entrá con la misma cuenta de Google que vinculaste en el otro dispositivo.": "Sign in with the same Google account you linked on your other device.",
  "Cerrar sesión para cambiar de cuenta": "Sign out to switch accounts",
  "No se pudo recuperar": "Couldn't restore",
  "Tu partida guardada sigue intacta. Probá de nuevo con internet.": "Your saved progress is intact. Try again with an internet connection.",
  "Recuperá tu partida con Google": "Restore your progress with Google",
  "Tu partida completa está vinculada a una cuenta de Google. Continuá con la misma cuenta que usaste en el otro dispositivo.": "Your saved progress is linked to a Google account. Continue with the same account you used on your other device.",
  "Probá de nuevo con internet.": "Try again with an internet connection.",
  "No se pudo cerrar sesión": "Couldn't sign out",
  "La partida guardada está incompleta.": "Saved progress is incomplete.",
  "Tu cuenta quedó con la partida más avanzada (la de este aparato)": "Your account now has the most advanced progress (from this device)",
  "Elegí tu partida": "Choose your saved game",
  "☁️ Usar la de mi cuenta (traerla acá)": "☁️ Use my account's progress (download it here)",
  "No se encontró la partida de tu cuenta.": "Couldn't find your account's saved progress.",
  "📱 Usar la de este aparato (subirla a mi cuenta)": "📱 Use this device's progress (upload it to my account)",
  "Decidir después": "Decide later",
  "Sincronización pendiente": "Sync pending",
  "La cuenta ya tiene una partida en la nube, pero no se pudo leer. Comprobá tu sesión y probá otra vez.": "Your account has cloud progress, but it couldn't be loaded. Check your session and try again.",
  "La revisión remota cambió durante el guardado.": "Cloud progress changed during saving.",
  "Trajimos tu partida más avanzada de tu cuenta de Google": "We restored your most advanced progress from your Google account",
  "Guardá tu partida": "Save your progress",
  "Entrar a Sala TV": "Enter TV room",
  "¡Hay una versión nueva!": "A new version is available!",
  "Actualizá Girá y Adiviná en Play Store para tener todo lo nuevo y que el juego ande mejor. Es gratis y tu partida no se pierde.": "Update Girá y Adiviná in the Play Store for the latest features and improvements. It's free and your progress is safe.",
  "¡Llevá el juego en tu celular!": "Take the game with you!",
  "Girá y Adiviná Rioplatense también está disponible en Google Play.": "Girá y Adiviná Rioplatense is also available on Google Play.",
  "👥 Mis amigos": "👥 My friends",
  "Los que invitaste vos o los que te invitaron. Desde acá los invitás a una partida.": "Friends you've invited or who invited you. Invite them to play from here.",
  "➕ Invitar amigos por WhatsApp": "➕ Invite friends via WhatsApp",
  "para jugar solo, con amigos, online o en la tele": "to play solo, with friends, online or on TV","La ruleta rioplatense y": "The Río de la Plata wheel and","+20 juegos": "20+ games",
  "📺 Se juega en la tele · 🌐 Online · 👥 Con amigos": "📺 Play on TV · 🌐 Online · 👥 With friends",
  "Creá tu jugador y empezá a jugar 👇": "Create your player and start playing 👇",
  "🔄 ¿Ya jugás en otro celular, en la app o en la compu?": "🔄 Already playing on another phone, in the app or on your computer?",
  "Traé tu partida": "Restore your progress",
  "🇦🇷 Cruzá el Río de la Plata y jugá en Argentina, con frases propias de allá.": "🇦🇷 Cross the Río de la Plata and play in Argentina with local phrases.",
  "Todos los juegos de Extensiones sin fichas": "All extra games without tokens",
  "Un año sin fichas · ahorrás más del 50%": "One year without tokens · save more than 50%",
  "Sobre de Piriápolis": "Piriápolis pack",
  "Sobre de Tacuarembó": "Tacuarembó pack",
  "Sobre de Paysandú": "Paysandú pack",
  "Sobre de San José de Mayo": "San José de Mayo pack",
  "Probá los 18 juegos": "Try all 18 games",
  "Desbloqueá": "Unlock",
  "de Girá y Adiviná: jugá sin fichas ⚡ y sin esperar.": "from Girá y Adiviná: play without tokens ⚡ or waiting.",
  "Se renueva cada mes · cancelás cuando quieras": "Renews monthly · cancel anytime",
  "Ahorrás más del 50%": "Save more than 50%",
  "Guardar mi progreso": "Save my progress",
  "¡Tu opinión nos ayuda a mejorar!": "Your feedback helps us improve!",
  "🎮 Sugerir un juego": "🎮 Suggest a game",
  "Tu mensaje y nombre de perfil se enviarán al equipo del juego. No incluyas contraseñas ni datos sensibles.": "Your message and profile name will be sent to the game team. Don't include passwords or sensitive information.",
  "Entrar con código (jugás desde tu celular)": "Join with a code (play from your phone)",
  "🔄 Traé tu partida": "🔄 Restore your progress",
  "Escribí el nombre con el que jugás en tu otro aparato (celular, app de Play Store o compu). Te vamos a pedir que toques tu avatar para confirmar que sos vos.": "Enter the name you use on your other device (phone, Play Store app or computer). Tap your avatar to confirm it's you.",
  "Buscar mi partida": "Find my saved game",
  "¿Sos vos?": "Is this you?",
  "Ese nombre ya tiene una partida guardada. Para traerla a este celular, tocá el avatar que usabas:": "That name already has saved progress. To restore it on this phone, tap your previous avatar:",
  "🎁 ¡SOBRE DE DURAZNO CONSEGUIDO!": "🎁 DURAZNO PACK EARNED!",
  "COLECCIÓN DURAZNO": "DURAZNO COLLECTION",
  "Dejá esta pantalla abierta en la televisión. Cada persona entra desde su celular con el código.": "Keep this screen open on the TV. Each player joins from their phone using the code.",
  "🧹 Deslizá para limpiar el lodo": "🧹 Swipe to clear the mud",
  "Desbloqueá la rotación y girá el celular para verlo ancho en la tele.": "Enable screen rotation and turn your phone for a wide TV view.",
  "R S T L N E aparecen primero. Elegí 3 consonantes y 1 vocal.": "R S T L N E are revealed first. Choose 3 consonants and 1 vowel.",
  "Si acertás te llevás la plata de la ronda. Si errás, pasa el turno.": "Solve it to win the round's money. Guess wrong and your turn ends.",
  "🛡️ Usar escudo: sin límite de tiempo": "🛡️ Use shield: unlimited time",
  "Se terminó": "It's over",
  "Ganá 3 rondas y llevate una recompensa sorpresa": "Win 3 rounds to earn a surprise reward",
  "Está tardando más de lo habitual": "Taking longer than usual",
  "¡Te quedaste sin fichas!": "You're out of tokens!",
  "La próxima vuelve en": "Next one returns in",
  "jugá todo sin fichas": "play everything without tokens",
  "Desafiá a un amigo, cada uno en su celular": "Challenge a friend, each on your own phone",
  "letra al azar y ¡BASTA!": "random letter and STOP!",
  "adiviná la palabra con pocos intentos": "guess the word in a few tries",
  "armá palabras con sílabas": "build words from syllables",
  "completá el crucigrama": "complete the crossword",
  "encontrá las palabras escondidas": "find the hidden words",
  "salvá al muñeco letra por letra": "save the hangman letter by letter",
  "adiviná lo que dijo la gente": "guess what people said",
  "actuá sin hablar": "act without speaking",
  "adiviná quién sos": "guess who you are",
  "descubrí quién miente": "find out who's lying",
  "Preparando Duelo de Conocimiento…": "Preparing knowledge duel…",
  "En un momento empieza el desafío": "The challenge will begin shortly",
  "Reintentar": "Retry",
  "Contra la compu": "Against the computer",
  "Cada uno con su celular: letra al azar y ¡BASTA!": "Each on your own phone: random letter and STOP!",
  "Adiviná palabras y subí de nivel: cada vez tenés menos intentos": "Guess words and level up with fewer tries",
  "Crucigramas con pistas rioplatenses: completá horizontales y verticales": "Crosswords in your language: complete across and down clues",
  "Ubicá cada hecho de Uruguay, Argentina y el mundo en su año": "Put events from Uruguay, Argentina and the world in chronological order",
  "Ordená frases entre giros y señuelos": "Arrange sentences while avoiding spins and decoys",
  "Encontrá los pares antes de que giren": "Find pairs before they spin",
  "Girá, leé la pista y descubrí la palabra": "Spin, read the clue and guess the word",
  "La ruleta elige la categoría, adiviná la palabra": "The wheel picks a category; guess the word",
  "Sopa de letras gigante: tableros con forma y contra reloj": "Giant word search: shaped boards against the clock",
  "Completá el crucigrama uniendo letras": "Complete the crossword by connecting letters",
  "Armá rompecabezas de dibujos y ciudades": "Solve puzzles of illustrations and cities",
  "Escondé tus cacas y limpiá las del rival por coordenadas": "Hide your poops and clear your opponent's by coordinates",
  "Muestra, flor, envido y truco contra la computadora": "Play Uruguayan Truco against the computer",
  "Clasificá las fichas que caen y giralas para entrar por el huequito": "Sort and rotate falling pieces to fit through the gap",
  "Todos tienen la misma palabra… menos uno": "Everyone has the same word… except one",
  "Actuá sin hablar, tu equipo adivina": "Act without speaking; your team guesses",
  "Cantá una canción con la palabra antes de que se acabe el tiempo": "Sing a song with the word before time runs out",
  "Celular en la frente: adiviná la palabra": "Phone on your forehead: guess the word",
  "Decí una palabra y pasala antes de que explote": "Say a word and pass it before it explodes",
  "Preguntas por voz: da vuelta el celular y acertá en 30 segundos": "Voice questions: turn your phone over and guess in 30 seconds",
  "La tele muestra el juego y respondés desde el celular": "The TV shows the game and you answer from your phone",
  "Sorteá un rival, descubrí las palabras y evitá la caída": "Face an opponent, guess the words and avoid the fall",
  "Armá la respuesta con las sílabas del tablero que gira": "Build the answer from syllables on the spinning board",
  "Girá por un tema y descubrí el panel": "Spin for a topic and reveal the board",
  "Describí 5 palabras antes de que termine el tiempo · 4+ jugadores": "Describe 5 words before time runs out · 4+ players",
  "Pactos, sospechas y traiciones · prueba contra bots": "Deals, suspicion and betrayals · practice against bots",
  "Para comprar entrá con tu cuenta de Google: así la compra queda guardada y la recuperás en cualquier dispositivo.": "Sign in with Google to make a purchase so it can be restored on any device.",
  "Entrar con Google": "Sign in with Google",
  "31 días · pago único, no se renueva": "31 days · one-time payment, no renewal",
  "366 días · pago único, no se renueva": "366 days · one-time payment, no renewal",
  "Pago único con PayPal · no se renueva": "One-time PayPal payment · no renewal",
  "No se pudo abrir PayPal. Probá de nuevo.": "Couldn't open PayPal. Try again.",
  "Pago cancelado, no se cobró nada": "Payment canceled, nothing was charged",
  "¡Gracias por tu compra!": "Thank you for your purchase!",
  "¡Pase activo! Jugá las extensiones sin fichas": "Pass active! Play extra games without tokens",
  "+1 ticket de torneo": "+1 tournament ticket",
  "+5 tickets de torneo": "+5 tournament tickets",
  "Regalo": "Gift",
  "Sin conexión con el servidor": "Couldn't connect to the server",
  "Sin conexión con el servidor.": "Couldn't connect to the server.",
  "⚠️ No se pudo actualizar. Revisá tu conexión.": "⚠️ Couldn't refresh. Check your connection.",
  "Amigos": "Friends",
  "Todavía no tenés amigos acá. Invitá a alguien por WhatsApp: cuando entre con tu link, aparece en esta lista.": "No friends here yet. Invite someone via WhatsApp: when they join using your link, they'll appear here.",
  "Ninguna todavía": "None yet",
  "Todavía no compró nada.": "No purchases yet.",
  "Actualizá el juego para recuperar tu partida con Google.": "Update the game to restore your progress with Google.",
  "El respaldo está incompleto. No se modificó tu partida.": "The backup is incomplete. Your saved progress wasn't changed.",
  "No se pudo recuperar la partida. Probá de nuevo.": "Couldn't restore your progress. Try again.",
  "No encontramos una partida con ese nombre. Revisá cómo está escrito (necesita internet).": "No saved game found with that name. Check the spelling (internet required).",
  "Partida en curso": "Game in progress",
  "No se pudo conectar la Sala TV. Revisá internet e intentá de nuevo.": "Couldn't connect to the TV room. Check your internet connection and try again.",
  "No se pudo conectar con la TV. Revisá el código o la conexión.": "Couldn't connect to the TV. Check the code or your connection.",
  "ENTRAR A TV": "JOIN TV",
  "Escribí el código que aparece en la televisión.": "Enter the code shown on the TV.",
  "No se pudo mandar la invitación. Probá con otra red.": "Couldn't send the invitation. Try another network.",
  "Te invitaron a una Sala TV. Escribí tu nombre y entrá.": "You've been invited to a TV room. Enter your name to join.",
  "Te invitaron a jugar. Poné tu nombre y entrá.": "You've been invited to play. Enter your name to join.",
  "Escribí tu nombre para entrar.": "Enter your name to join.",
  "Torneo abandonado": "Tournament abandoned",
  "Empate — Torneo terminado": "Draw — Tournament over",
  "Perdiste — Torneo terminado": "You lost — Tournament over",
  "Los premios que ya ganaste quedan tuyos.": "You keep the rewards you've already earned.",
  "No llegaste a ganar ningún premio esta vez.": "You didn't earn any rewards this time.",
  "Volver a Torneos": "Back to tournaments",
  "Marco de avatar": "Avatar frame",
  "Marco de tablero": "Board frame",
  "Marco de ruleta": "Wheel frame",
  "Puntero": "Pointer",
  "Coleccionable": "Collectible",
  "150 monedas extra": "150 bonus coins",
  "Tocá atrás de nuevo para salir": "Press back again to exit",
  "Comprobando versión publicada…": "Checking the published version…",
  "↻ Aplicar actualización": "↻ Apply update",
  "Escribí entre 5 y 2000 caracteres.": "Enter between 5 and 2,000 characters.",
  "Todavía no hay mensajes.": "No messages yet.",
  "Marcar como leído": "Mark as read",
  "Ver más": "See more",
  "Aviso": "Notice",
  "Notificaciones": "Notifications",
  "No hay notificaciones": "No notifications",
  "No hay notificaciones nuevas.": "No new notifications.",
  "Recibiste": "You received",
  "RECIBISTE:": "YOU RECEIVED:",
  "30 min de vidas infinitas": "30 min of unlimited lives",
  "1 marco de tablero": "1 board frame",
  "1 marco de ruleta": "1 wheel frame",
  "Historia mundial": "World history",
  "Ciencia y tecnología": "Science and technology",
  "Espacio y exploración": "Space and exploration",
  "Deportes mundiales": "World sports",
  "Cine y TV mundial": "World film and TV",
  "Música y cultura mundial": "World music and culture"
});
  /* Frases que empiezan igual y siguen con un dato. */
  Object.assign(EN,{"¡Agarrame un huevo!":"Catch an Egg!","Simulador 3D · Recolectá un millón de huevos":"3D simulator · Collect one million eggs","🧪 Prueba":"🧪 Beta","Mejor: Prueba #":"Beta #","Prueba #":"Beta #"});
  const eggPage=/\/agarrame-un-huevo\.html$/i.test(location.pathname);
  if(eggPage)Object.assign(EN,{"¡Agarrame un huevo!":"Catch an Egg!","Simulador 3D · Recolectá un millón de huevos":"3D simulator · Collect one million eggs","🧪 Prueba":"🧪 Beta","Prueba":"Beta","Mejor: Prueba #":"Beta #","Prueba #":"Beta #","VERSIÓN # · SIMULADOR 3D":"VERSION # · 3D SIMULATOR","Un millón de huevos. ¿Podrás juntarlos todos?":"One million eggs. Can you collect them all?","Continuar partida":"Continue game","Nueva partida":"New game","Seleccionar mapa":"Select map","Ajustes":"Settings","Volver a Girá y Adiviná":"Back to Girá y Adiviná","Guardado automático · Controles táctiles":"Autosave · Touch controls","WASD · Ratón · E interactuar · F depositar · P pausa":"WASD · Mouse · E interact · F deposit · P pause","Tu aventura comienza en la granja.":"Your adventure begins on the farm.","Estado de la granja":"Farm status","Huevos lavados de la meta":"Eggs washed toward the goal","Huevos recogidos sin lavar y capacidad":"Unwashed eggs and capacity","META":"GOAL","CARGA":"LOAD","DINERO":"MONEY","GALLINAS":"HENS","EQUIPO":"GEAR","RACIÓN":"FEED","HUEVOS CORRAL":"PEN EGGS","CAJÓN":"CRATE","DEPÓSITO":"STORAGE","DÍA":"DAY","NOCHE":"NIGHT","AMANECER":"DAWN","ATARDECER":"DUSK","Pantalla completa":"Fullscreen","Pantalla":"Screen","Menú":"Menu","Cursor":"Cursor","Cámara":"Camera","Mapa":"Map","M · MAPA":"M · MAP","Mapa de la granja":"Farm map","⚪ Huevo · 🟡 Dorado · 🔴 Gallina libre · 🟢 Gallina en corral · 🔵 Vos":"⚪ Egg · 🟡 Golden · 🔴 Free hen · 🟢 Penned hen · 🔵 You","Galpón, corral y depósito marcados en el plano.":"Barn, pen and storage are marked on the map.","Mi posición":"My location","Volver (M)":"Back (M)","🐔 ¡Una gallina puso un huevo!":"🐔 A hen laid an egg!","Atrapala antes de que siga poniendo.":"Catch her before she lays more.","[W A S D] Caminar · Ratón: mirar · [Esc] Cursor · [Tab] Volver a cámara":"[W A S D] Move · Mouse: look · [Esc] Cursor · [Tab] Return to camera","Clic para volver a controlar el ratón":"Click to regain mouse control","Interactuar":"Interact","Depositar":"Deposit","Tirar huevo":"Throw egg","Tienda de la granja":"Farm shop","← Volver al campo":"← Back to the field","Volver al campo":"Back to the field","LA HISTORIA COMIENZA":"THE STORY BEGINS","¡Las gallinas se escaparon!":"The hens escaped!","Alguien dejó escapar a las gallinas. Ahora tenés un millón de huevos por recoger. ¡Buena suerte!":"Someone let the hens escape. Now you have one million eggs to collect. Good luck!","Empezar a jugar":"Start playing","¿Cómo se juega?":"How to play","Apuntá a un huevo y tocá Agarrar.":"Aim at an egg and tap Grab.","Llevalo a la limpiadora y tocá Depositar: así ganás plata.":"Take it to the egg washer and tap Deposit: that is how you earn money.","Juntar de a uno es solo al principio: con la plata comprá en la tienda herramientas que juntan muchos huevos a la vez.":"Collecting one by one is only at the start: use your money in the shop to buy tools that collect many eggs at once.","Para caminar usá las flechas o dejá el dedo apretado en la pantalla hacia donde quieras ir. Deslizá el dedo para mirar.":"To walk, use the arrows or hold your finger on the screen where you want to go. Swipe to look around.","Ocultar tutorial":"Hide tutorial","AGARRAME UN HUEVO":"GRAB AN EGG","LIMPIADORA":"EGG WASHER","ELEGÍ TU EQUIPO":"CHOOSE YOUR GEAR","CORRAL":"HEN PEN","HUEVOS":"EGGS","APILÁ LOS CAJONES AQUÍ":"STACK CRATES HERE","MEJORAS":"UPGRADES","GALPÓN #":"BARN #","CORRAL #":"PEN #","DEPÓSITO #":"STORAGE #","Mano":"Hand","Canasta":"Basket","Cuchara de cocina":"Kitchen spoon","Cucharón":"Ladle","Colador":"Colander","Pala recolectora":"Collecting shovel","Aspiradora doméstica":"Household vacuum","Aspiradora de mochila":"Backpack vacuum","Succionadora industrial":"Industrial vacuum","Tractor recolector":"Collector tractor","Camión aspirador":"Vacuum truck","Helicóptero recolector":"Collector helicopter","OVNI succionador":"Vacuum UFO","Velocidad":"Speed","Capacidad de transporte":"Carrying capacity","Alcance":"Reach","Caminar y correr más rápido":"Walk and run faster","+15% de capacidad por nivel":"+15% capacity per level","+12% de alcance por nivel":"+12% reach per level","Velocidad de recolección":"Collection speed","Menor intervalo entre recolecciones":"Shorter interval between pickups","Linterna":"Flashlight","Ilumina el suelo por la noche · L":"Light up the ground at night · L","Primero dejá la gallina o el cajón":"Put down the hen or crate first","Depositá los huevos antes de cambiar de herramienta":"Deposit your eggs before switching tools","Tenés huevos de más: dejalos en la lavadora para seguir juntando":"You have extra eggs: take them to the washer to keep collecting","Ya tenés un huevo en la mano · llevalo a la lavadora":"You already have an egg in your hand · take it to the washer","La granja":"The Farm","La pradera":"The Meadow","El bosque":"The Forest","Las montañas":"The Mountains","Valle de las gallinas":"Hen Valley","Isla de los huevos":"Egg Island","huevo":"egg","huevo dorado":"golden egg","huevo de diamante":"diamond egg","huevo arcoíris":"rainbow egg","huevo prehistórico":"prehistoric egg","huevo gigante":"giant egg","huevo luminoso":"glowing egg","¡Mapa completado! Abrí M para viajar al siguiente":"Map complete! Press M to travel to the next one","¡Huevo prehistórico! Desbloqueaste un sombrero":"Prehistoric egg! You unlocked a hat","Q · Más":"Q · More","Abrir tienda de mejoras":"Open upgrade shop","Depositar y lavar huevos":"Deposit and wash eggs","Dejar gallina en el corral":"Put the hen in the pen","Alimentar gallinas":"Feed hens","Recoger huevos del corral":"Collect eggs from the pen","Levantar cajón":"Pick up crate","Levantar cajón de # huevos":"Pick up crate of # eggs","Limpiadora · juntá huevos para depositar":"Washer · collect eggs to deposit","Agarrar gallina":"Catch hen","Desenterrar cofre secreto":"Dig up secret chest","Llevá el cajón al depósito":"Take the crate to storage","Cajón completo: levantalo y llevalo al depósito":"Full crate: pick it up and take it to storage","Llená el cajón y llevalo al depósito":"Fill the crate and take it to storage","Llevá el cajón al depósito (M para ver mapa)":"Take the crate to storage (M to view map)","Depósitos llenos · J para despachar junto al depósito o comprá otro":"Storage full · press J nearby to ship crates or buy another","Cajón listo · levantalo junto a la cinta":"Crate ready · pick it up by the conveyor","Cajón lleno · levantalo junto a la cinta":"Crate full · pick it up by the conveyor","Llevá la gallina a un corral con espacio":"Take the hen to a pen with room","Lavando huevos…":"Washing eggs…","Inventario lleno · volvé a la limpiadora":"Inventory full · return to the washer","Corral · las gallinas atrapadas no ponen huevos":"Hen pen · captured hens lay eggs every 5 minutes","Apuntá a un huevo · mirá hacia el suelo":"Aim at an egg · look toward the ground","Recoge y transporta hasta 3 huevos":"Collect and carry up to 3 eggs","Recoge de a 1 y transporta hasta 25 huevos":"Collect one at a time and carry up to 25 eggs","Recoge # por acción · Capacidad #":"Collect # per action · Capacity #","✓ Equipada":"✓ Equipped","Equipar":"Equip","Requiere mejora anterior":"Requires previous upgrade","¡Herramienta nueva!":"New tool!","✓ Máximo":"✓ Max level","Sombrero de la granja":"Farm hat","Personalización de gallinas y ayudantes":"Customize hens and helpers","Quitar sombreros":"Remove hats","Poner sombreros":"Put on hats","Colección de huevos especiales":"Special egg collection","Descubrí huevos especiales en el campo":"Discover special eggs in the field","Colección":"Collection","Granjero":"Farmer","Mono recolector":"Collector monkey","Cuidador":"Caretaker","Operario":"Operator","Transportista":"Hauler","Robot":"Robot","Dron":"Drone","Recolecta huevos y los lleva al punto de carga":"Collects eggs and takes them to the loading point","Atrapa gallinas y las lleva al corral":"Catches hens and takes them to the pen","Carga huevos de ayudantes en las limpiadoras":"Loads helpers' eggs into washers","Traslada cajones al depósito":"Moves crates to storage","Velocidad de lavado":"Washing speed","Tamaño de cajón":"Crate size","Carga automática":"Auto-loading","Cinta transportadora":"Conveyor belt","# huevos por cajón":"# eggs per crate","Nivel #/#":"Level #/#","Despachar cajones":"Ship crates","Libera el depósito · # huevos enviados":"Frees storage · # eggs shipped","Despachar":"Ship","Nuevo corral":"New hen pen","# plazas adicionales · #/# ocupadas":"# additional spaces · #/# occupied","Bolsa de ración":"Bag of feed","5 porciones · aumenta la felicidad de las gallinas":"5 servings · increases hen happiness","Comprar galpón Agarrame un huevo":"Buy Grab an Egg barn","Nuevo almacén con espacio para 2 limpiadoras":"New barn with room for 2 washers","Comprar limpiadora de huevos":"Buy egg washer","Máquina independiente · cajón de 100 huevos":"Standalone machine · 100-egg crate","Primero comprá otro galpón":"Buy another barn first","Comprar depósito de huevos":"Buy egg storage","Nuevo edificio · # cajones · # depósitos":"New building · # crates · # storage buildings","Corral lleno":"Pen full","¡Gallina en el corral! +$3":"Hen in the pen! +$3","¡Gallinas felices! ❤ +25%":"Happy hens! ❤ +25%","Huevos de ayudantes recogidos":"Helpers' eggs collected","Corrales llenos · comprá otro corral":"Pens full · buy another pen","¡Agarraste una gallina!":"You caught a hen!","¡Lavando # huevos!":"Washing # eggs!","¡Lluvia de huevos!":"Egg rain!","¡Una gallina gigante apareció!":"A giant hen appeared!","¡Una gallina dorada se escapó!":"A golden hen escaped!","¡Tormenta! Buscá con cuidado":"Storm! Search carefully","¡Huevos luminosos!":"Glowing eggs!","¡Invasión de gallinas!":"Hen invasion!","¡Esta noche habrá huevos luminosos!":"Glowing eggs will appear tonight!","Música ambiental":"Background music","Efectos de sonido":"Sound effects","Mostrar tutorial":"Show tutorial","Tu partida se guarda automáticamente en tu perfil de este dispositivo. P: menú · M: mapa · L: linterna.":"Your game autosaves to your profile on this device. P: menu · M: map · L: flashlight.","Pantalla completa no disponible; probá F11":"Fullscreen unavailable; try F11","Comprá una linterna en la tienda":"Buy a flashlight at the shop","Linterna encendida":"Flashlight on","Linterna apagada":"Flashlight off","Salí del galpón por la puerta.":"Leave the barn through the door.","Recogé tu primer huevo. Apuntá y presioná E o Interactuar.":"Collect your first egg. Aim and press E or Interact.","Llevá el huevo a la limpiadora y presioná F o Depositar.":"Take the egg to the washer and press F or Deposit.","Esperá a que termine el lavado y ganá tu primer dólar.":"Wait for washing to finish and earn your first dollar.","Entrá a la tienda y comprá tu primera herramienta.":"Enter the shop and buy your first tool.","Atrapá una gallina libre y llevala al corral.":"Catch a free hen and take her to the pen.","Llená tu primer cajón de huevos limpios.":"Fill your first crate of clean eggs.","Levantá el cajón completo y llevalo al depósito.":"Pick up the full crate and take it to storage.","¡Tutorial completado! Ahora juntá un millón de huevos.":"Tutorial complete! Now collect a million eggs.","✓ Partida guardada":"✓ Game saved","No se pudo guardar en este navegador":"Couldn't save in this browser","Elegí tu mapa inicial":"Choose your starting map","Empieza acá":"Start here","Bloqueado":"Locked","Empezás en La granja. Los demás mapas se desbloquean más adelante.":"You start on The Farm. Other maps unlock later.","▶ Empezar partida":"▶ Start game","Se reemplazará la partida actual de este dispositivo. ¿Querés empezar desde cero?":"The current game on this device will be replaced. Start from scratch?","Sí, empezar de cero":"Yes, start over","No se pudo reiniciar la partida.":"Couldn't restart the game.","¡Nació una gallina!":"A chick hatched!","Moneda":"Coin","Corral · las gallinas ponen un huevo cada 5 minutos":"Pen · hens lay one egg every 5 minutes"});
  if(eggPage)Object.assign(EN,{"VERSIÓN # · SIMULADOR #D":"VERSION # · #D SIMULATOR","VERSIÓN 1.14 · SIMULADOR 3D":"VERSION 1.14 · 3D SIMULATOR","Volver":"Back","Cancelar":"Cancel","Salir":"Exit","Depositar y lavar huevos · #/#":"Deposit and wash eggs · #/#","Llená el cajón y llevalo al depósito · #/#":"Fill the crate and take it to storage · #/#","Corral · las gallinas atrapadas no ponen huevos":"Pen · captured hens do not lay eggs","Guardado":"Saved","TIENDA":"SHOP","GALPÓN":"BARN","DEPÓSITO":"STORAGE"});
  if(eggPage)Object.assign(EN,{"VERSIÓN 1.15 · SIMULADOR 3D":"VERSION 1.15 · 3D SIMULATOR","Huevos originales recogidos de la meta":"Original eggs collected toward the goal","Huevos que llevás con tu herramienta":"Eggs carried with your tool","LLEVÁS":"CARRYING","huevos":"eggs","HERRAMIENTA":"TOOL","Granja ▾":"Farm ▾","OBJETIVO ACTUAL":"CURRENT GOAL","Llená el cajón":"Fill the crate","Cajón de lavado":"Washer crate","Depósito (cajones)":"Storage (crates)","Retirá el cajón lleno":"Pick up the full crate","Llevá tus huevos a la limpiadora":"Take your eggs to the washer"});
  if(eggPage)Object.assign(EN,{"VERSIÓN 1.19 · SIMULADOR 3D":"VERSION 1.19 · 3D SIMULATOR","Corral · las gallinas ponen huevos cada 90–120 segundos; alimentadas, cada 45–60":"Pen · hens lay every 90–120 seconds; fed, every 45–60","🐔 ¡Una gallina puso un huevo!":"🐔 A hen laid an egg!"});
  if(eggPage)Object.assign(EN,{"VERSIÓN 1.21 · SIMULADOR 3D":"VERSION 1.21 · 3D SIMULATOR","Agarrar gallina":"Catch hen","Dejar gallina":"Put hen down","Soltar gallina":"Release hen","¡Gallina atrapada! Necesitás otro corral.":"Hen caught! You need another pen.","Corrales llenos · comprá otro corral o soltá la gallina":"Pens full · buy another pen or release the hen","Gallina liberada":"Hen released","Buscá un lugar libre para soltar la gallina":"Find a clear spot to release the hen"});
  if(eggPage)Object.assign(EN,{"VERSIÓN 1.22 · SIMULADOR 3D":"VERSION 1.22 · 3D SIMULATOR","Herramientas":"Tools","Cambiar herramienta":"Change tool","Ir a la tienda":"Go to shop","Linterna":"Flashlight","Tirar huevo":"Throw egg","Despachar":"Ship crates","Recoger":"Collect","Guardar cajón":"Store crate","Abrir cofre":"Open chest","Alimentar":"Feed"});
  if(eggPage)Object.assign(EN,{"VERSIÓN 1.23 · SIMULADOR 3D":"VERSION 1.23 · 3D SIMULATOR","¡Mapa completado!":"Map complete!"});
  const PREFIJOS=[
    [/^(Bronce|Plata|Oro|Diamante|Leyenda) · (\d+) puntos$/,(_,r,n)=>({Bronce:"Bronze",Plata:"Silver",Oro:"Gold",Diamante:"Diamond",Leyenda:"Legend"})[r]+" · "+n+" points"],
    [/^(Categoría máxima|\d+ puntos para ascender) · (\d+) ganadas · (\d+) perdidas · Ranking competitivo$/,(_,r,w,l)=>(r==="Categoría máxima"?"Highest tier":r.replace("puntos para ascender","points to rank up"))+" · "+w+" wins · "+l+" losses · Competitive leaderboard"],
    [/^(🥉|🥈|🥇|💎|👑) (Bronce|Plata|Oro|Diamante|Leyenda)( · Tu categoría)?$/,(_,e,r,m)=>e+" "+({Bronce:"Bronze",Plata:"Silver",Oro:"Gold",Diamante:"Diamond",Leyenda:"Legend"})[r]+(m?" · Your tier":"")],
    [/^(\d+) puntos o más$/,"$1 points or more"],
    [/^(Bronce|Plata|Oro|Diamante|Leyenda) · (\d+) ganadas · (\d+) perdidas$/,(_,r,w,l)=>({Bronce:"Bronze",Plata:"Silver",Oro:"Gold",Diamante:"Diamond",Leyenda:"Legend"})[r]+" · "+w+" wins · "+l+" losses"],
    [/^(\d+) ganadas · (\d+) perdidas$/,"$1 wins · $2 losses"],
    [/^Desafíos automáticos: (\d+) pts · (\d+) ganadas \(puntuación independiente\)\.$/,"Automated challenges: $1 pts · $2 wins (separate score)."],
    [/^Semana (.+)$/,"Week $1"],
    [/^(.+) · (\d+)\.º puesto$/,(_,w,p)=>w+" · "+p+({1:"st",2:"nd",3:"rd"}[p]||"th")+" place"],
    [/^(\d+) vidas compartidas(?: · (\d+) días? sin anuncios)?$/,(_,n,d)=>n+" shared "+(n==="1"?"life":"lives")+(d?" · "+d+" ad-free "+(d==="1"?"day":"days"):"")],
    [/^❤️⚡ Saldo compartido: (\d+)$/,"❤️⚡ Shared balance: $1"],
    [/^(.+) · (Recibida|Enviada) · (Pendiente|Aceptada|Rechazada|Cancelada)$/,(_,n,d,s)=>n+" · "+({Recibida:"Received",Enviada:"Sent"})[d]+" · "+({Pendiente:"Pending",Aceptada:"Accepted",Rechazada:"Declined",Cancelada:"Canceled"})[s]],
    [/^(Recibida|Enviada) · (Pendiente|Aceptada|Rechazada|Cancelada)$/,(_,d,s)=>({Recibida:"Received",Enviada:"Sent"})[d]+" · "+({Pendiente:"Pending",Aceptada:"Accepted",Rechazada:"Declined",Cancelada:"Canceled"})[s]],
    [/^(.+) · (Recibida|Enviada|Esperando confirmación|Partida disponible|Resultado no coincide|Cancelada)$/,(_,n,s)=>n+" · "+({Recibida:"Received",Enviada:"Sent","Esperando confirmación":"Awaiting confirmation","Partida disponible":"Match available","Resultado no coincide":"Results don't match",Cancelada:"Canceled"})[s]],
    [/^(.+) · Automático · (\d+ – \d+) · (Victoria|Derrota|Empate)$/,(_,n,v,s)=>n+" · Automated · "+v+" · "+({Victoria:"Win",Derrota:"Loss",Empate:"Draw"})[s]],
    [/^Duelo de preguntas · (\d+ – \d+) · (Victoria|Derrota|Empate|Cancelada)$/,(_,v,s)=>"Quiz duel · "+v+" · "+({Victoria:"Win",Derrota:"Loss",Empate:"Draw",Cancelada:"Canceled"})[s]],
    [/^(.+) · (\d+ – \d+) · (Victoria|Derrota|Empate)$/,(_,n,v,s)=>n+" · "+v+" · "+({Victoria:"Win",Derrota:"Loss",Empate:"Draw"})[s]],
    [/^Vos: (\d+\/\d+) · Rival: (\d+\/\d+) · Aciertos propios: (\d+)$/,"You: $1 · Opponent: $2 · Your correct answers: $3"],
    [/^Vos (\d+ – \d+) (.+)$/,"You $1 $2"],
    [/^([+−-]?\d+) puntos competitivos$/,"$1 competitive points"],
    [/^([+−-]?\d+) puntos · Total (\d+)$/,"$1 points · Total $2"],
    [/^Invitación enviada a (.+)\.$/,"Invitation sent to $1."],
    [/^Invitación a (.+)$/,"Invitation to $1"],
    [/^(\d+) puntos para ascender$/,"$1 points to rank up"],
    [/^(\d+) (partidas|rondas|armados|resuelto|resueltos|aciertos|hechos)$/,(_,n,w)=>n+" "+({partidas:"games",rondas:"rounds",armados:"completed",resuelto:"solved",resueltos:"solved",aciertos:"correct",hechos:"events"})[w]],
    [/^¡Doña Rosa te regaló (\d+) monedas! 🪙$/,"Doña Rosa gave you $1 coins! 🪙"],
    [/^Versión cargada: (.+)$/,"Loaded version: $1"],
    [/^🏆 Torneo · Racha (\d+)$/,"🏆 Tournament · Streak $1"],
    [/^Tenés (\d+) tickets? de torneo(?: · acceso de prueba \(Gonzalo\))?$/,(_,n)=>"You have "+n+" tournament ticket"+(n==="1"?"":"s")],
    [/^(\d+) monedas extra$/,"$1 bonus coins"],
    [/^(\d+) minutos de vidas infinitas$/,"$1 minutes of unlimited lives"],
    [/^(\d+) (vida|vidas|moneda|monedas|ficha|fichas|ticket|tickets) de regalo$/,(_,n,s)=>n+" bonus "+({vida:"life",vidas:"lives",moneda:"coin",monedas:"coins",ficha:"token",fichas:"tokens",ticket:"ticket",tickets:"tickets"})[s]],
    [/^Marco de avatar (.+)$/,"Avatar frame $1"],
    [/^Marco de tablero (.+)$/,"Board frame $1"],
    [/^Puntero (.+)$/,"Pointer $1"],
    [/^Coleccionable (.+)$/,"Collectible $1"],
    [/^🎁 ¡SOBRE DE (.+) CONSEGUIDO!$/,"🎁 $1 PACK EARNED!"],
    [/^(.+) te invitó a jugar$/,"$1 invited you to play"],
    [/^¿A qué querés invitar a (.+)\?$/,"What would you like to invite $1 to play?"],
    [/^No se pudo (.+)$/,(_,s)=>({"conectar":"Couldn't connect","guardar":"Couldn't save","iniciar":"Couldn't start","actualizar":"Couldn't refresh","recuperar":"Couldn't restore"}[s]||"No se pudo "+s)],

    [/^Resueltas: (\d+) \/ (\d+)$/,"Solved: $1 / $2"],[/^Pista (\d+) · Horizontal →$/,"Clue $1 · Across →"],[/^Pista (\d+) · Vertical ↓$/,"Clue $1 · Down ↓"],[/^(\d+) letras$/,"$1 letters"],[/^([\d +]+) letras · sin espacio$/,"$1 letters · no spaces"],[/^Borde violeta: (\d+) de (\d+)$/,"Purple border: $1 of $2"],[/^Faltan (\d+) letras para completar esta palabra\.$/,"$1 letters left to complete this word."],[/^Esperá a (.+)$/,"Wait for $1"],
    [/^Pareja encontrada: (.+)$/,"Matched pair: $1"],[/^Carta (\d+) tapada$/,"Card $1 face down"],[/^Carta (\d+): (.+)$/,"Card $1: $2"],[/^Acá iba: (.+)$/,"Correct event: $1"],[/^(.+) · (\d+) ACONTECIMIENTOS$/,"$1 · $2 EVENTS"],[/^Esperá a que (.+) arranque otra…$/,"Waiting for $1 to start another…"],
    [/^Próximo giro en (\d+) s$/,"Next spin in $1 s"],[/^Memorizá: las cartas se tapan en (\d+)(.*)$/,"Memorize: cards flip in $1$2"],[/^Nueva oportunidad: memorizá en (\d+)(.*)$/,"Another chance: memorize in $1$2"],[/^Jugar nivel (\d+)$/,"Play level $1"],[/^Otra frase del nivel (\d+)$/,"Another sentence at level $1"],[/^Otra ronda del nivel (\d+)$/,"Another round at level $1"],[/^Elegí la palabra que va en el lugar (\d+)(.*)$/,"Choose the word that belongs in position $1$2"],[/^Ojo: hay (\d+) palabras? señuelo\.$/,"Watch out: $1 decoy word(s)."],[/^Racha de (\d+) frases$/,"Streak of $1 sentences"],[/^Escuchando\. Decí una palabra con (.+)\.$/,"Listening. Say a word starting with $1."],[/^Escribí una palabra con (.+)$/,"Type a word starting with $1"],[/^Escuchando: (.+)$/,"Listening: $1"],[/^Escuché (.+)\. Tiene que empezar con (.+)\. Probá de nuevo\.$/,"I heard $1. It must start with $2. Try again."],[/^✅ (.+) guardado\. Decí la próxima palabra\.$/,"✅ $1 saved. Say the next word."],[/^(\d+) de (\d+)$/,"$1 of $2"],[/^🎲 Ronda (\d+) de (\d+) · sorteando la letra…$/,"🎲 Round $1 of $2 · picking a letter…"],[/^¡Ganó (.+)!$/,"$1 won!"],[/^RONDA (\d+)$/,"ROUND $1"],[/^¡Ganaste! Racha: (\d+)$/,"You won! Streak: $1"],[/^Marco de tablero: (.+)$/,"Board frame: $1"],[/^Marco de ruleta: (.+)$/,"Wheel frame: $1"],[/^⏳ Esta temporada termina en (.+)$/,"⏳ This season ends in $1"],[/^(\d+) puntos$/,"$1 points"],[/^([A-Z]+) · \+(\d+) puntos$/,"$1 · +$2 points"],[/^([A-Z]+) extra · \+(\d+) puntos(.*)$/,"$1 extra · +$2 points$3"],

    [/^Ronda (\d+) de (\d+)/,"Round $1 of $2"],[/^Hace (\d+) min/,"$1 min ago"],[/^hace (\d+) min/,"$1 min ago"],[/^hace (\d+) h/,"$1 h ago"],[/^hace (\d+) días/,"$1 days ago"],
    [/^Tu avance: (.*)\. Acá ves por qué ciudad del juego va cada persona, no dónde vive\.$/,"Your progress: $1. Here you see which game city each person is in, not where they live."],[/^Tu avance: /,"Your progress: "],[/^Hay (\d+) «/,"There are $1 «"],[/^¡Victoria, (.*)!$/,"Victory, $1!"],[/^Te ganó ([^.]*)$/,"$1 beat you"],[/^¡([^.]*) conquistado!$/,"$1 conquered!"],
    [/^¡Paso (\d+) superado!$/,"Step $1 complete!"],[/^Se abrió ([^.]*)\.$/,"$1 unlocked."],[/^Se destrabó el desafío contra ([^.]*)\.$/,"Challenge against $1 unlocked."],[/^Te falta llegar hasta ([^.]*)\.$/,"You still need to reach $1."],
    [/^([^.]*) terminó con \$(\d+) · (\d+) rondas? ganadas?\.$/,"$1 finished with $$$2 · $3 round(s) won."],[/^Empataron \$(\d+) a \$(\d+) · rondas (\d+) a (\d+)\.$/,"Tied $$$1 to $$$2 · rounds $3 to $4."],
    [/^Ganó por dinero \$(\d+) contra \$(\d+) · rondas (\d+) a (\d+)\.$/,"Won on money $$$1 to $$$2 · rounds $3 to $4."],[/^Empate entre ([^.]*) con \$(\d+)\.$/,"Tie between $1 with $$$2."],[/^Ganó ([^.]*) con \$(\d+) · ([^.]*)\.$/,"$1 won with $$$2 · $3."],
    [/^((?:\+\d+ 🪙 )+)por lo jugado\.$/,"$1for playing."],[/^Bonus final ganado: \+\$(\d+)\.$/,"Final Bonus won: +$$$1."],[/^Terminaste con (\d+) victorias? seguidas? en el torneo\.$/,"You finished with $1 win(s) in a row in the tournament."],
    [/^Partidas del día: ([^.]*) · ([^.]*) lleva (\d+) al hilo\.$/,"Games today: $1 · $2 has won $3 in a row."],[/^Partidas del día: ([^.]*)\.$/,"Games today: $1."],[/^Racha: (\d+)$/,"Streak: $1"],
    [/^Ganaste (\d+) de (\d+) rondas Toss-Up\.$/,"You won $1 of $2 Toss-Up rounds."],[/^([^.]*) lleva (\d+) al hilo\.$/,"$1 has won $2 in a row."],
    [/^¡Ganaste (el Evento diario|la Partida Diaria)! ([^.]*)$/,"You won $1! $2"],
    [/^Tenés (\d+)/,"You have $1"]
  ];
  /* Tele (11/12/2026): frases con nombre o código. */
  PREFIJOS.push(
    [/^📺 Sala ([A-Z0-9]{4,6}) · (.+)$/,"📺 Room $1 · $2"],[/^🎬 Giro presenta (.+)$/,(_,j)=>"🎬 Giro presents "+(traducirTexto(j)??j)],[/^🎮 Juega (.+)$/,"🎮 $1 is playing"],
    [/^🎮 (.+) elige el juego desde su celular \(o con el control remoto\)\.$/,"🎮 $1 chooses the game on their phone (or with the remote)."],[/^🎮 (.+) elige desde su celular$/,"🎮 $1 chooses on their phone"],
    [/^🎮 (.+) responde ahora$/,"🎮 $1 answers now"],[/^(.+) elige el modo desde su celular · niveles como en el celular$/,"$1 chooses the mode on their phone · levels just like on the phone"],
    [/^Empieza con la (.+)$/,"Starts with $1"],[/^Contiene la (.+)$/,"Contains $1"],[/^❌ No era «(.+)»$/,"❌ It wasn't «$1»"],[/^Buscá: (.+)$/,"Find: $1"],
    [/^adivina más frases en (\d+) segundos$/,"guesses the most phrases in $1 seconds"],[/^(.+) · (\d+) segundos$/,(_,t,n)=>(traducirTexto(t)??t)+" · "+n+" seconds"],
    [/^(.+) · (\d+) jugadores · 🎮 se empieza desde el celular$/,(_,t,n)=>(traducirTexto(t)??t)+" · "+n+" players · 🎮 start from the phone"],
    [/^Juegan todos los de la sala \((\d+)\)\. Cada uno, de espaldas a la tele; gana el que adivina más\.$/,"Everyone in the room plays ($1). Each one takes a turn with their back to the TV; whoever guesses the most wins."],
    [/^💡 Pista: (.+)$/,"💡 Clue: $1"],[/^Le toca a (.+)$/,"$1's turn"],[/^Sacar a (.+)$/,"Remove $1"],[/^(Equipo \S+: )?(El Muro|El Pulpo|La Araña|El Gato|Cañonero|Zurdo de Oro|El Tano|Pibe Rayo) y (El Muro|El Pulpo|La Araña|El Gato|Cañonero|Zurdo de Oro|El Tano|Pibe Rayo)$/,(_,e,a,b)=>(e?traducirTexto(e.slice(0,-2))+": ":"")+traducirTexto(a)+" & "+traducirTexto(b)],[/^(⏳ )?Turno de (.+)$/,"$1$2's turn"],[/^¡Ganó (.+?)!?$/,"$1 wins!"]
  );
  Object.assign(EN,{"NIVEL #":"LEVEL #","Palabra # de #":"Word # of #","# intentos":"# tries","(# sílabas)":"(# syllables)","Intentos:":"Tries:","RONDA #/# · VALE x#":"ROUND #/# · WORTH x#","TEMA":"TOPIC","raya violeta":"purple line","en tu celular":"on your phone","↔️ # direcciones":"↔️ # directions","🌀 Giratoria":"🌀 Spinning","🌀 Las letras se mudan":"🌀 The letters move","🌀 gira en # s":"🌀 spins in # s","# rival":"# rival","# rivales":"# rivals","Hacen falta al menos 2 celulares en la sala.":"At least 2 phones are needed in the room.","Letras fijas:":"Fixed letters:","Lo que dice el grupo":"What the group says","Puesto":"Place","⏭ Otra rueda":"⏭ Another wheel","▶ Siguiente rueda":"▶ Next wheel","⏭ Saltar nivel":"⏭ Skip level","⏭ Saltar palabra":"⏭ Skip word","🎙️ Decila":"🎙️ Say it","🎙️ Escuchando…":"🎙️ Listening…","📱 En tu celular: deslizá el dedo sobre la palabra":"📱 On your phone: swipe over the word","📱 Escribí o decí una palabra de":"📱 Type or say a word of","📱 Tocá las letras en tu celular para armar palabras":"📱 Tap the letters on your phone to make words","🔎 SOPA FUGAZ 🌀":"🔎 WORD SEARCH RUSH 🌀","Frases cortas mezcladas":"Short mixed-up phrases","(# sílaba)":"(# syllable)","1 contra 1 o en parejas (2 contra 2); si faltan jugadores, completa la compu 🧉. El del mando elige 15 malas y 15 buenas, o 20 y 20. Los puntos se anotan con porotos.":"1 vs 1 or in pairs (2 vs 2); if players are missing, the computer fills in 🧉. The one with the controller chooses 15 bad and 15 good, or 20 and 20. Points are tallied with beans.","¡Memorizá las cartas! #":"Memorize the cards! #"});
  Object.assign(EN,{"Monedas: se ganan jugando y sirven para comprar en la Tienda":"Coins: earn them by playing and spend them in the shop.","Rival online":"Online rival"});
  /* Control de idiomas 11/12/2026: textos que quedaban en español en inglés. */
  Object.assign(EN,{"Página # de #":"Page # of #","Siguiente":"Next","Una vuelta, muchas palabras nuestras.":"One lap, lots of our words.","Tu palabra":"Your word","La casa":"Home","Mis palabras encontradas (#)":"My found words (#)","What number am I? · Ronda #":"What number am I? · Round #","Ronda #":"Round #","＋ Jugador":"＋ Player","Preparar ronda":"Set up round","🎙 Jugar con micrófono · # segundos":"🎙 Play with microphone · # seconds","👆 Jugar con toques · # segundos":"👆 Play with taps · # seconds","palabras":"words","# por encontrar · # extra más = 💡":"# to find · # more extra = 💡","Elegí una pista":"Choose a clue","Escribí una palabra o tocá Pasar.":"Type a word or tap Pass."});
  Object.assign(EN,{"Deslizá":"Swipe","Cada uno adivina de espaldas a la tele; gana el que adivina más.":"Each one guesses with their back to the TV; whoever guesses the most wins.","Sumá al menos otro jugador con «＋ Jugador».":"Add at least one more player with «＋ Player».","🌟 ¡Tablero perfecto!":"🌟 Perfect board!","⏱ ¡Se terminó el tiempo!":"⏱ Time's up!","Nadie la sacó":"Nobody got it","🎉 ¡Pasan al nivel":"🎉 On to level","Acierten el 70 % y respondan todas para subir":"Get 70% right and answer all to level up","Ya viene el próximo tablero…":"The next board is coming…","😮 Nadie la armó":"😮 Nobody built it","🎉 ¡La armaron!":"🎉 You built it!","Otra frase del mismo nivel":"Another phrase at the same level","Ya viene la siguiente…":"The next one is coming…","Ganó":"Winner:","Jugar otra vez":"Play again"});
  const norm=t=>t.replace(/\s+/g," ").trim();
  /* Tele y celulares conectados (11/12/2026). */
  {const TV={"Explorá la granja 3D con tu celular como mando":"Explore the 3D farm with your phone as a controller","¿Cómo se juega?":"How to play","El que adivina se pone de espaldas a la tele.":"The guesser turns their back to the TV.","En la tele aparece quién es. Los demás le dan pistas sin decirlo.":"The TV shows who they are. The others give clues without saying it.","Otra persona, con su celular, aprieta Acertó o Pasó.":"Someone else taps Got it or Pass on their phone.","Antes, elegí la categoría y el tiempo.":"First, choose the category and the time.","¡Entendido!":"Got it!","La tele muestra el juego en grande y se responde desde el celular.":"The TV shows the game big and you answer from your phone.","📱 Crear sala o entrar desde el celular":"📱 Create a room or join from your phone","📺 Esta pantalla es la tele":"📺 This screen is the TV","En la tele también podés entrar a girayadivina.com y tocar «Sala TV / Familia».":"On the TV you can also go to girayadivina.com and tap «TV Room / Family».","⭐ NUEVO · TELES CON GOOGLE TV / ANDROID TV":"⭐ NEW · GOOGLE TV / ANDROID TV","📲 Instalar en la tele desde Google Play":"📲 Install on the TV from Google Play","Para teles con Play Store y la misma cuenta de Google que tu celular.":"For TVs with Play Store and the same Google account as your phone.","Tocá":"Tap",": se abre la página de Girá y Adiviná en tu celular.":": the Girá y Adiviná page opens on your phone.","Al lado de «Instalar» tocá la flechita":"Next to «Install», tap the little arrow","«Instalar en más dispositivos»":"«Install on more devices»","tu tele":"your TV",": Google la instala sola, sin tocar el control.":": Google installs it by itself, no remote needed.","En la tele abrí":"On the TV, open","y unite con el código desde tu celular.":"and join with the code from your phone.","✔ Una sola vez · si no aparece tu tele, en la tele buscá «Girá y Adiviná Rioplatense» en Google Play":"✔ Just once · if your TV doesn't show up, search «Girá y Adiviná Rioplatense» in Google Play on the TV","⭐ LA MÁS FÁCIL":"⭐ THE EASIEST","Teles con Play Store, Google TV o Chromecast (como la Panavox).":"TVs with Play Store, Google TV or Chromecast (like Panavox).","Tele y celular en el":"TV and phone on the","y elegí tu tele.":"and choose your TV.","La tele abre la sala sola y tu celular queda de control.":"The TV opens the room by itself and your phone becomes the controller.","✔ Sin navegador · sin código · 1 celular alcanza":"✔ No browser · no code · 1 phone is enough","🌐 CUALQUIER TELE CON INTERNET":"🌐 ANY TV WITH INTERNET","🌐 Navegador de la tele":"🌐 TV browser","Teles con navegador (Samsung, LG, cualquiera con internet).":"TVs with a browser (Samsung, LG, any with internet).","En la tele entrá a":"On the TV, go to","«Esta pantalla es la tele»":"«This screen is the TV»",": sale un código.":": a code appears.","En el celular poné tu nombre y ese":"On your phone, enter your name and that","código":"code","No hace falta el mismo wifi.":"You don't need the same Wi-Fi.","✔ Anda en casi todas · hay que escribir el código":"✔ Works on almost all · you have to type the code","🔢 Poner el código":"🔢 Enter the code","📱➜📺 Un celular de tele":"📱➜📺 A phone as the TV","Teles sin navegador ni Chromecast: un celular hace de tele y se emite.":"TVs without a browser or Chromecast: one phone acts as the TV and casts.","En el celular que va a ser la tele tocá":"On the phone that will be the TV, tap","«Este celular es la tele»":"«This phone is the TV»","(o Smart View) a la tele y queda acostado al lado.":"(or Smart View) to the TV and leave it lying next to it.","Los demás se unen desde su celular con el":"The others join from their phones with the","✔ Cualquier tele que acepte emitir · hacen falta 2 celulares":"✔ Any TV that accepts casting · 2 phones needed","📱 Este celular es la tele":"📱 This phone is the TV","Elegí según la tele que tengas":"Choose based on your TV","Cómo instalar en la tele en 4 pasos":"How to install on the TV in 4 steps","⟵ Ver las otras formas":"⟵ See the other ways","✅ Hay una tele disponible en tu wifi":"✅ There's a TV available on your Wi-Fi","No veo teles con Chromecast en tu wifi (igual podés buscar).":"I don't see Chromecast TVs on your Wi-Fi (you can still search).","¡Conectado! La tele está abriendo la sala…":"Connected! The TV is opening the room…","No encontré teles con Chromecast en tu wifi. Probá con el código o con un celular de tele.":"I couldn't find Chromecast TVs on your Wi-Fi. Try the code or a phone as the TV.","Ahora se juega en la tele":"Now playing on the TV","Girá y Adiviná con amigos":"Girá y Adiviná with friends","▶ Elegir un juego":"▶ Choose a game","🎮 ¿Jugamos una ya?":"🎮 Shall we play one now?","Tutti Frutti contra la máquina":"Stop against the computer","O elegí otro:":"Or choose another:","📺 También se juega en la tele":"📺 You can also play on the TV","La ruleta, el Rosco y más en pantalla gigante. Cada uno con su celu.":"The Wheel, the Rosco and more on a giant screen. Everyone with their own phone.","📲 ¿Cómo la instalo?":"📲 How do I install it?","¡NOVEDAD!":"NEW!","¡Nuevo juego!":"New game!","¡Agárrame un huevo!":"Catch an Egg!","¡Las gallinas se escaparon!":"The hens escaped!","6 mapas y un millón de huevos.":"6 maps and a million eggs.","¿Te animás a juntarlos todos?":"Dare to collect them all?","¡Imaginate jugarlo en tu TV!":"Imagine playing it on your TV!","Tu celular se convierte en el mando.":"Your phone becomes the controller.","Disponible en TV, PC y «Jugá más juegos».":"Available on TV, PC and «Play more games».","▶ Seguí tu partida":"▶ Continue your game","Tutti Frutti: sumá otro celular o jugá contra la máquina":"Stop: add another phone or play against the computer","Tutti Frutti necesita al menos un celular que responda":"Stop needs at least one phone to answer","Campo de tiro":"Shooting range","Montañas nevadas":"Snowy mountains","Cañón al atardecer":"Canyon at sunset","📱 Jugás moviendo el celu":"📱 You play by moving your phone","¡Casi!":"Almost!","Con el control":"With the remote","Apretá ✖":"Press ✖","Moviendo el celu":"Moving your phone","Apretá ⭕":"Press ⭕","(o tocá «Calibrar» en el celu)":"(or tap «Calibrate» on your phone)","🎮 Movés la mira con el joystick":"🎮 Move the crosshair with the joystick","Apuntale a la diana y soltá ✖ para disparar":"Aim at the target and release ✖ to shoot","🎯 Apuntale a la diana del medio y disparale":"🎯 Aim at the center target and shoot it","Así queda calibrado y arranca el juego":"That calibrates it and the game starts","En el celular tocá «🎯 Calibrar»":"On your phone, tap «🎯 Calibrate»","Prepará tu puntería":"Get your aim ready","¡Siguiente nivel!":"Next level!","¡Partida terminada!":"Game over!","Conectá tu celular, calibrá la mira y jugá.":"Connect your phone, calibrate the crosshair and play.","Activá el movimiento y calibrá desde tu celular.":"Turn on motion and calibrate from your phone.","El jugador con el mando empieza desde el celular.":"The player with the controller starts from their phone.","Jugá otra vez desde el celular.":"Play again from your phone.","Apuntá y volvé a cargar":"Aim and reload","Arrastrá para apuntar y mantené CARGAR":"Drag to aim and hold LOAD","✅ Calibrado. Si la mira se corre, tocá «Recentrar mira» apuntando al centro.":"✅ Calibrated. If the crosshair drifts, tap «Recenter crosshair» while aiming at the center.","inclinación (sin giroscopio)":"tilt (no gyroscope)","Arco cargado · empujá suavemente hacia adelante":"Bow loaded · push gently forward","Volvé a cargar":"Reload","Sostené el celular vertical, apuntá al centro de la TV y tocá Calibrar.":"Hold your phone upright, aim at the center of the TV and tap Calibrate.","Sensores no disponibles. Usá el control táctil.":"Sensors unavailable. Use touch controls.","Preparación":"Get ready","¡Terminaste!":"You finished!","Mirá la tele":"Look at the TV","Sujetá el celular firmemente, con espacio alrededor. No lo sueltes. Podés jugar con sensores o con la pantalla.":"Hold your phone firmly, with space around you. Don't let go. You can play with sensors or the screen.","Calibrá la mira antes de empezar o usá el panel táctil.":"Calibrate the crosshair before starting or use the touch pad.","Todavía no llegan datos del giroscopio. Probá el control táctil.":"No gyroscope data yet. Try touch controls.","Mira centrada. Mové el celular suavemente para apuntar.":"Crosshair centered. Move your phone gently to aim.","Este celular no tiene sensores (o es una PC): jugás con el dedo o el mouse en el panel.":"This phone has no sensors (or it's a PC): play with your finger or mouse on the pad.","🎯 Le estoy apuntando: ¡listo!":"🎯 I'm aiming at it: ready!","Mirá la tele: apuntale a la diana del medio y disparale (celu atrás y empujá) o tocá el botón.":"Look at the TV: aim at the center target and shoot (pull your phone back and push) or tap the button.","Todavía no llegan datos del celular. Esperá un segundo y probá de nuevo.":"No data from the phone yet. Wait a second and try again.","¡SAPO!":"FROG!","¡Pegó en el molinete!":"It hit the pinwheel!","¡Molinete!":"Pinwheel!","¡Adentro!":"In!","BAR · EL SAPO":"BAR · THE FROG","Turno de":"Turn of","Se le pasó el tiempo a":"Time ran out for","Embocá la ficha en la boca del sapo con tu celular. 6 fichas cada uno, hasta 4 jugadores.":"Toss the token into the frog's mouth with your phone. 6 tokens each, up to 4 players.","Prepará tu tiro":"Get your throw ready","En cada celular: activá el movimiento y calibrá apuntando al centro de la tele (o jugá con la pantalla) y tocá «Estoy listo».":"On each phone: turn on motion and calibrate by aiming at the center of the TV (or play with the screen) and tap «I'm ready».","¡Allá va! Mirá la tele 🐸":"There it goes! Look at the TV 🐸","inclinación (sin giroscopio) · Sapo":"tilt (no gyroscope) · Frog","Ficha cargada · empujá hacia la tele para tirar":"Token loaded · push toward the TV to throw","Sostené el celular vertical, apuntá al centro de la tele y tocá Calibrar.":"Hold your phone upright, aim at the center of the TV and tap Calibrate.","¡Terminó!":"It's over!","Apuntá con el dedo en el panel.":"Aim with your finger on the pad.","¡Te toca! Apuntá, llevá el celu hacia atrás y empujá hacia la tele.":"Your turn! Aim, pull your phone back and push toward the TV.","¡Te toca! Apuntá en el panel y mantené CARGAR.":"Your turn! Aim on the pad and hold LOAD.","🐸 ¡Te toca!":"🐸 Your turn!","Listo ✅ · esperando a los demás":"Ready ✅ · waiting for the others",". Mirá la tele, ya te toca.":". Look at the TV, it's your turn.","El Muro":"The Wall","El Pulpo":"The Octopus","La Araña":"The Spider","El Gato":"The Cat","Cañonero":"Cannon","Zurdo de Oro":"Golden Lefty","La Compu":"The Computer","La compu":"The computer","¡GOOOL!":"GOOOAL!","⚽ ¡GOOOL!":"⚽ GOOOAL!","¡ATAJÓ!":"SAVED!","🧤 ¡ATAJÓ!":"🧤 SAVED!","¡AL PALO!":"OFF THE POST!","¡AFUERA!":"WIDE!","M. Súbita":"Sudden D.","¡Muerte súbita! Se patea hasta que uno erre":"Sudden death! Keep shooting until someone misses","(en muerte súbita)":"(in sudden death)","· ¡Ganaste! 🏆":"· You won! 🏆","¡Ganaste! 🏆":"You won! 🏆","Ya lo eligió":"Already chosen","🦶 ¿Dónde pateás?":"🦶 Where do you shoot?","🧤 ¿Dónde te tirás?":"🧤 Where do you dive?","📺 Mirá la tele":"📺 Look at the TV","Mirá la tele 📺":"Look at the TV 📺","Esperando al otro… ⏱":"Waiting for the other player… ⏱","Están eligiendo…":"They're choosing…","Pará el reloj justo en 10 segundos":"Stop the clock at exactly 10 seconds","¡Contá en tu cabeza!":"Count in your head!","Se tapó: seguí contando y apretá en 10":"It's hidden: keep counting and press at 10","¿Quién quedó más cerca?":"Who got closest?","No apretó":"Didn't press","¡Se apuró! 💥":"Too early! 💥","¡Se apuró!":"Too early!","💥 ¡Se le cayó!":"💥 Dropped it!","✋ ¡La agarró!":"✋ Caught it!","¡ATENTOS!":"GET READY!","fue el más rápido":"was the fastest","Preparate… ¡mirá la tele!":"Get ready… look at the TV!","¡Atentos! Mirá la tele 👀":"Get ready! Look at the TV 👀","Apretá cuando creas que van 10 s":"Press when you think 10 s have passed","¡Apretá cuando caiga!":"Press when it falls!","¡AGARRAR!":"CATCH!","No apretaste 😅":"You didn't press 😅","Paraste en":"You stopped at","¡Te apuraste! 💥":"Too early! 💥","¡Lo agarraste!":"You caught it!","Se te rompió 💥":"It broke 💥","🏆 ¡Ganaste la ronda!":"🏆 You won the round!","Nadie se sacó ventaja":"Nobody pulled ahead","El mejor de":"Best of","CATEGORÍA":"CATEGORY","⏳ En revisión":"⏳ Under review","Los puntos se actualizan al resolver apelaciones y anulaciones. 🎮 Siguiente letra desde el celular con el control.":"Points update when appeals and cancellations are resolved. 🎮 Next letter from the phone with the controller.","En el celular con el control: jugar otra vez o volver al menú.":"On the phone with the controller: play again or go back to the menu.","¿QUIÉN SOY?":"WHO AM I?","ADIVINÓ":"GUESSED","¡Una máquina!":"A machine!","se pone":"stands","de espaldas a la tele":"with their back to the TV",". Los demás le dan pistas sin decir la palabra.":". The others give clues without saying the word.","🎮 Se elige y se empieza desde el celular. En el celular: ✔ Acertó · ⏭ Pasó.":"🎮 Choose and start from the phone. On the phone: ✔ Got it · ⏭ Passed.",", ¡de espaldas! 🙈":", back turned! 🙈","Desde el celular: otra ronda o volver al menú.":"From the phone: another round or back to the menu.","🔢 Matemática":"🔢 Math","Se responde":"You answer","hablando al celular":"by speaking to the phone",". La tele muestra la pregunta.":". The TV shows the question.","🎮 Se configura y se empieza desde el celular con el control.":"🎮 Set up and start from the phone with the controller.","🙂 Fácil":"🙂 Easy","🔥 Difícil":"🔥 Hard","MÍMICA":"CHARADES","El que más adivinó en su turno":"Whoever guessed the most on their turn","Uno se pone":"One player stands","y los demás le hacen":"and the others act out","mímica":"charades","de la frase, sin hablar.":"the phrase, without speaking.","Gana el que":"The winner is whoever","adivina más frases en":"guesses the most phrases in","jugadores · 🎮 se empieza desde el celular":"players · 🎮 start from the phone","¡DE ESPALDAS A LA TELE!":"BACK TO THE TV!","Los demás: hagan la mímica de la frase, ¡sin hablar!":"Everyone else: act out the phrase, no talking!","adivinó":"guessed","Agarrame un huevo en TV":"Catch an Egg on TV","Más herramientas":"More tools","↩ Atrás":"↩ Back","Héroes":"Heroes","¡PUZZLE COMPLETO!":"PUZZLE COMPLETE!","🏆 ¡Puzzle completo!":"🏆 Puzzle complete!","Todo el grupo":"The whole group","No se pudo abrir el puzzle":"Couldn't open the puzzle","🧩 Puzzle en la tele":"🧩 Puzzle on TV","Elegí el dibujo con el celular que tiene el control. Después todos pueden mover piezas.":"Choose the picture with the phone that has the controller. Then everyone can move pieces.","Cargando catálogo…":"Loading catalog…","¡Silabario Rioplatense!":"Syllable Board!","Lean la pista y armen la palabra con las sílabas desde el celular.":"Read the clue and build the word from syllables on your phone.","¡Bienvenidos al Silabario Rioplatense! En la tele sale una pista y unas sílabas mezcladas. Cada uno arma la palabra desde su celular. ¡El más rápido se lleva más puntos!":"Welcome to the Syllable Board! A clue and mixed-up syllables appear on the TV. Everyone builds the word on their phone. The fastest gets the most points!","¡Frases en Giro!":"Spinning Phrases!","Ordenen las palabras de la frase antes que los demás.":"Put the words of the phrase in order before the others.","¡Bienvenidos a Frases en Giro! Las palabras de la frase están todas mezcladas y hay alguna de más. Ordénenla desde el celular. ¡El primero que la arma gana más puntos!":"Welcome to Spinning Phrases! The words of the phrase are all mixed up and there may be an extra one. Put them in order on your phone. The first to finish earns more points!","¡Bienvenidos al Ahorcado!":"Welcome to Hangman!","Adivinen la palabra letra por letra antes de que se complete el muñeco.":"Guess the word letter by letter before the figure is complete.","¡Bienvenidos al Ahorcado Rioplatense! Elijan las letras desde el celular y descubran la palabra antes de que se complete el muñeco. ¡Cuidado con las letras que no están!":"Welcome to Hangman! Pick letters on your phone and uncover the word before the figure is complete. Watch out for letters that aren't there!","¡100 Rioplatenses Dicen!":"100 Americans Say!","Encuentren las respuestas más populares de la encuesta.":"Find the most popular survey answers.","¡Bienvenidos a 100 Rioplatenses Dicen! Preguntamos a cien rioplatenses y ustedes tienen que encontrar las respuestas más populares. Tres errores y se termina la ronda. ¡Vamos!":"Welcome to 100 Americans Say! We asked a hundred Americans and you have to find the most popular answers. Three mistakes and the round is over. Let's go!","Welcome to 100 Americans Say! Preguntamos a cien rioplatenses y ustedes tienen que encontrar las respuestas más populares. Tres errores y se termina la ronda. ¡Vamos!":"Welcome to 100 Americans Say! We asked a hundred Americans and you have to find the most popular answers. Three mistakes and the round is over. Let's go!","¡La Ruleta!":"The Wheel!","Giren la ruleta y adivinen el panel.":"Spin the wheel and guess the board.","¡Bienvenidos a La Ruleta! Giren, compren vocales y adivinen el panel antes que los demás. ¡Que la suerte esté de su lado!":"Welcome to The Wheel! Spin, buy vowels and solve the board before the others. May luck be on your side!","¡Tutti Frutti!":"Stop!","Sale una letra y todos completan las categorías.":"A letter comes up and everyone fills in the categories.","¡Bienvenidos al Tutti Frutti! Sale una letra y cada uno completa las categorías desde su celular. El primero que termina grita ¡basta! ¿Están listos?":"Welcome to Stop! A letter comes up and everyone fills in the categories on their phone. The first to finish shouts stop! Ready?","¡Palabra Secreta!":"Secret Word!","¡Bienvenidos a Palabra Secreta! Hay una palabra escondida de cinco letras. Escribila o decila desde tu celular. Verde es que la letra está en su lugar, amarillo que está pero en otro lado. ¡El que la descubre, suma!":"Welcome to Secret Word! There's a hidden five-letter word. Type it or say it on your phone. Green means the letter is in the right spot, yellow means it's in the word but elsewhere. Whoever finds it scores!","¡Memoria del Guardián!":"Guardian's Memory!","Memoricen las cartas: el guardián pide un objeto y su animal tiene que ir a buscarlo.":"Memorize the cards: the guardian asks for an object and your animal has to fetch it.","¡Bienvenidos a Memoria del Guardián! Miren bien las cartas antes de que se tapen. El guardián levanta un cartel con un objeto: toquen en el celular la carta que lo esconde y su animal va caminando a buscarla. ¡El equipo que encuentra todo primero gana la ronda!":"Welcome to Guardian's Memory! Look carefully at the cards before they flip. The guardian holds up a sign with an object: tap the card hiding it on your phone and your animal walks over to get it. The team that finds everything first wins the round!","¡Rueda de Letras!":"Letter Wheel!","Armen palabras con las letras de la rueda y completen el crucigrama.":"Make words with the letters of the wheel and complete the crossword.","¡Bienvenidos a Rueda de Letras! Con las letras de la rueda armen palabras desde el celular. Cada palabra que encuentran se destapa en el crucigrama. ¡A ver quién encuentra más!":"Welcome to Letter Wheel! Make words from the wheel's letters on your phone. Each word you find is revealed in the crossword. Let's see who finds the most!","¡Sopa Fugaz!":"Word Search Rush!","Encuentren las palabras en la sopa antes que los demás. ¡Ojo que las letras se mudan!":"Find the words in the grid before the others. Watch out, the letters move!","¡Bienvenidos a Sopa Fugaz! En la tele hay una sopa de letras. Desde el celular deslizan el dedo sobre cada palabra. Cada tanto las letras se mudan de lugar. ¡El que encuentra más, gana!":"Welcome to Word Search Rush! There's a word search on the TV. Swipe over each word on your phone. Every so often the letters move. Whoever finds the most wins!","¡El Puzzle!":"The Puzzle!","Armen el mismo rompecabezas entre todos.":"Build the same puzzle together.","¡Bienvenidos al Puzzle! Uno arma el puzzle en su celular y todo lo que hace se ve acá en la tele. ¡Los demás, a ayudar con los ojos!":"Welcome to the Puzzle! One player builds the puzzle on their phone and everything they do shows here on the TV. Everyone else, help with your eyes!","¡Duelo de Conocimiento!":"Knowledge Duel!","Respondan hablando al celular. El reloj corre.":"Answer by speaking to your phone. The clock is ticking.","¡Bienvenidos al Duelo de Conocimiento! Banderas, cuentas, famosos y mucho más. Respondan hablando al celular antes de que se termine el reloj. ¡Que gane el que más sabe!":"Welcome to the Knowledge Duel! Flags, math, celebrities and much more. Answer by speaking to your phone before time runs out. May the smartest win!","¡¿Quién soy?!":"Who am I?!","¡Bienvenidos a Quién soy! Uno se pone de espaldas a la tele y los demás le dan pistas sin decir la palabra. ¡A adivinar antes de que se termine el tiempo!":"Welcome to Who Am I! One player turns their back to the TV and the others give clues without saying the word. Guess before time runs out!","¡¿Qué número soy?!":"What number am I?!","El que juega, de espaldas: los demás le dan pistas del número.":"The player turns their back: the others give clues about the number.","De espaldas a la tele: escuchá la pregunta y respondé el número.":"Back to the TV: listen to the question and say the number.","¡Bienvenidos a Qué número soy! El que juega se pone de espaldas a la tele y los demás le dan pistas para que adivine su número. ¿Más alto o más bajo?":"Welcome to What Number Am I! The player turns their back to the TV and the others give clues so they can guess their number. Higher or lower?","¡Mímica!":"Charades!","¡Bienvenidos a Mímica! Uno se pone de espaldas a la tele y los demás actúan la frase sin hablar. Gana el que adivine más frases en su tiempo. ¡Silencio y a actuar!":"Welcome to Charades! One player turns their back to the TV and the others act out the phrase without speaking. Whoever guesses the most phrases in their time wins. Quiet, and start acting!","tantos de":"points of","Contra flor al resto":"Counter-flor for the rest","No quiero":"I don't accept","Me voy al mazo":"I fold","¡Flor!":"Flor!","tantos de flor!":"points of flor!","¡Contra flor al resto!":"Counter-flor for the rest!","tantos de envido":"points of envido","Con flor me achico":"With flor I back down","se lleva":"takes","¡Quiero!":"I accept!","acepta el":"accepts the","no acepta":"doesn't accept","se van":"fold","Tiene que responder…":"Has to answer…","(se fueron al mazo)":"(they folded)","(no quisieron)":"(they declined)","👥 En parejas (2 contra 2)":"👥 In pairs (2 vs 2)","Parejas: el 1.º y el 3.º de la sala contra el 2.º y el 4.º (con 2, juegan juntos contra la compu). Si faltan, completa la compu 🧉.":"Pairs: 1st and 3rd in the room against 2nd and 4th (with 2, they play together against the computer). If players are missing, the computer fills in 🧉.","Juegan los 2 primeros de la sala. Si estás solo, contra Don Ramón 🧉.":"The first 2 in the room play. If you're alone, you play against Don Ramón 🧉.","🔊 Con voces (los jugadores hablan en la tele)":"🔊 With voices (players talk on the TV)","Mirá la mesa":"Look at the table","cantó":"called","Esperando la respuesta…":"Waiting for the answer…","el otro":"the other one","✅ Con flor quiero":"✅ With flor I accept","❌ Con flor me achico":"❌ With flor I back down","❌ No quiero":"❌ I don't accept","🌸 Tantos de flor":"🌸 Flor points","Tantos de envido":"Envido points","Tu envido:":"Your envido:","· compañero:":"· partner:","🏳️ Me voy al mazo":"🏳️ I fold","¿Te vas al mazo? El otro se lleva los puntos de la mano.":"Fold? The other player takes the points for this hand.",". Mientras decide, el Rosco queda en pausa.":". While they decide, the Rosco is paused.","🔁 Fue ruido: otra vez la":"🔁 It was noise: again the letter","✅ Apelación aceptada":"✅ Appeal accepted","⚖️ Apelación aceptada:":"⚖️ Appeal accepted:","suma la":"scores the letter","· ¡cambió el ganador!":"· the winner changed!","❌ No fue ruido · era":"❌ It wasn't noise · it was","❌ Apelación rechazada":"❌ Appeal rejected","⏸️ ROSCO EN PAUSA":"⏸️ ROSCO PAUSED","⏸️ Rosco en pausa":"⏸️ Rosco paused","🔊 ¿Fue ruido?":"🔊 Was it noise?","el micrófono escuchó «":"the microphone heard «","». ¿Fue otra persona hablando?":"». Was it someone else talking?","📱 Los demás votan: si es Sí, se le vuelve a preguntar la":"📱 The others vote: if Yes, they get asked again the letter","» y la palabra era":"» and the word was","📱 Los demás votan en el celular: ¿vale?":"📱 The others vote on their phones: does it count?","GIRÁ Y ADIVINÁ · EL ROSCO DE A":"GIRÁ Y ADIVINÁ · THE ROSCO FROM A","EL ROSCO DE A":"THE ROSCO FROM A","¡Hoy juegan":"Playing today:","letras cada uno! Juegan por turnos: si errás o pasás, le toca al siguiente. ¿Quién gana?":"letters each! Take turns: if you miss or pass, it's the next player's turn. Who will win?","terminó su rosco · sigue":"finished their rosco · next up","¡FELICITACIONES!":"CONGRATULATIONS!","¡ROSCO PERFECTO!":"PERFECT ROSCO!","Más aciertos (y si empatan, menos errores)":"Most correct (if tied, fewest mistakes)","Empieza con la":"Starts with","Contiene la":"Contains","✓ acertó":"✓ correct","🎉 ¡FELICITACIONES,":"🎉 CONGRATULATIONS,","¡Perfecto!":"Perfect!","¡Completado!":"Completed!","erró":"missed",": ¿fue ruido, apelás o seguimos? Si no,":": was it noise, do you appeal, or do we continue? If not,","📱 En el celular: ◀ ▶ para ver las palabras de cada uno · «Apelar» si el micrófono entendió mal":"📱 On your phone: ◀ ▶ to see each player's words · «Appeal» if the microphone misheard","Pasó":"Passed","✓ ¡Bien":"✓ Well done","¡LO LOGRARON!":"YOU DID IT!","¡SE TERMINÓ!":"IT'S OVER!","¡La sacaron! ✓":"You got it! ✓","SUMÓ":"SCORED","Llegaron al nivel":"You reached level","Se mudaron las letras, probá de nuevo":"The letters moved, try again","Tiene que ser en línea recta":"It has to be in a straight line","» ya la encontró":"» already found it","» no está en la lista":"» isn't on the list","elige el modo desde su celular · niveles como en el celular":"chooses the mode on their phone · levels just like on the phone","Las letras quedan quietas":"The letters stay still","👓 Letras grandes":"👓 Big letters","Letras grandes 👓":"Big letters 👓","Menos casillas y más grandes":"Fewer, bigger squares","La sopa gira y las letras se mudan, cada vez más rápido":"The grid spins and the letters move, faster and faster","La sopa gira y las letras se mudan":"The grid spins and the letters move","🖼️ Con dibujos":"🖼️ With pictures","➡️⬇️ Derecho y para abajo":"➡️⬇️ Across and down","↘️ También en diagonal":"↘️ Diagonals too","🎉 ¡Encontraron todas!":"🎉 You found them all!","⏱ ¡Tiempo! En rojo, las que faltaron":"⏱ Time's up! Missing ones in red","🎉 ¡Completa!":"🎉 Complete!","⏱ ¡Tiempo! Vuelven al nivel 1 ·":"⏱ Time's up! Back to level 1 ·","la ronda":"the round","el nivel":"the level","· tablero con forma":"· shaped board","· con dibujos":"· with pictures","· se mudan cada":"· they move every","Mirá el podio en la tele 🏆":"See the podium on the TV 🏆","· llegaron al nivel":"· you reached level","Tiene que tener":"It must have","En el lugar":"In position","Reto: tienen que repetir":"Challenge: you must repeat","» ya la probaron":"» was already tried","» no está en el diccionario":"» isn't in the dictionary","¡Mandaste":"You sent","¡La descubriste! +":"You found it! +","🔁 Reto: la primera palabra se repite":"🔁 Challenge: the first word repeats","🔁 Reto cumplido: ¡a adivinar!":"🔁 Challenge done: now guess!","s por intento · la 1.ª letra va de regalo":"s per try · the 1st letter is free","😮 ¡Nadie la sacó!":"😮 Nobody got it!","Otra palabra del mismo nivel":"Another word from the same level","🟩 en su lugar · 🟨 está pero en otro lugar · ⬛ no está ·":"🟩 right spot · 🟨 in the word, wrong spot · ⬛ not in the word ·",": hay otra más":": there's one more","por el tiempo que sobró":"for the time left","· racha de":"· streak of","No son iguales · −3 s":"Not a match · −3 s","❌ No son iguales · −3 s":"❌ Not a match · −3 s","MEMORIA EN GIRO":"SPINNING MEMORY","🃏 MEMORIA EN GIRO":"🃏 SPINNING MEMORY","· 60 por par, más racha y tiempo que sobra":"· 60 per pair, plus streak and time left","🎮 ¡Busquen los pares!":"🎮 Find the pairs!","🤝 ¡Busquen los pares!":"🤝 Find the pairs!","👀 ¡Miren dónde quedaron! Quedan":"👀 See where they landed! Remaining:","🌀 ¡EL TABLERO GIRA!":"🌀 THE BOARD SPINS!","🌀 ¡El tablero gira!":"🌀 The board spins!","👀 ¡Memoricen! Se tapan en":"👀 Memorize! They flip in","🌀 ¡Giran solo las pendientes!":"🌀 Only the remaining ones spin!","👀 Miren de nuevo:":"👀 Look again:","pares · otra ronda del nivel":"pairs · another round of the level","con pista":"with a clue","MEMORIA DEL GUARDIÁN":"GUARDIAN'S MEMORY","Llegaste al nivel":"You reached level","Al mejor de 3 rondas":"Best of 3 rounds","elige en su celular cuántas cartas":"chooses on their phone how many cards","👀 ¡Memoricen!":"👀 Memorize!","¡NO! Era otra…":"NO! It was another one…","Buscá:":"Find:","¡Memorizá las cartas!":"Memorize the cards!","¡Nivel superado!":"Level complete!","RUEDA DE LETRAS":"LETTER WHEEL","🔠 RUEDA DE LETRAS":"🔠 LETTER WHEEL","10 puntos por letra de cada palabra del crucigrama":"10 points per letter of each crossword word","Usá las letras de la rueda (3 o más)":"Use the wheel's letters (3 or more)","Todas tienen que llevar la":"All of them must include","🏆 ¡La palabra de la rueda!":"🏆 The wheel word!","» no está":"» isn't there","🎉 ¡Completaron el crucigrama! Pasan al nivel":"🎉 You completed the crossword! On to level","⏱ ¡Tiempo! Vuelven al nivel 1 · en rojo, las que faltaron":"⏱ Time's up! Back to level 1 · missing ones in red","⏱ En rojo, las que faltaron":"⏱ Missing ones in red","¡PUZZLE ARMADO!":"PUZZLE DONE!","Lo armó":"Built by","elige y arma el puzzle en su celular…":"chooses and builds the puzzle on their phone…","Todo lo que arma se ve acá en la tele, en vivo.":"Everything they build shows here on the TV, live.","¡Bien! +100 ·":"Nice! +100 ·","No era «":"It wasn't «","🏁 ¡Tablero terminado!":"🏁 Board finished!","· ¡Pasan al nivel":"· On to level","· Acierten el 70 % y respondan todas para subir":"· Get 70% right and answer all to level up","100 por palabra · llegaron al nivel":"100 per word · you reached level","sílaba":"syllable","FRASES EN GIRO":"SPINNING PHRASES","💬 FRASES EN GIRO":"💬 SPINNING PHRASES","100 + 3 por segundo que sobra + racha · llegaron al nivel":"100 + 3 per second left + streak · you reached level","¡La armaste! +":"You built it! +","en su lugar · −10 s ·":"in place · −10 s ·","ORDENÁ LA FRASE":"ARRANGE THE PHRASE","🎉 ¡La armaron! Pasan al nivel":"🎉 You built it! On to level","😮 Nadie la armó · otra frase del mismo nivel":"😮 Nobody built it · another phrase from the same level","Lo que dijo la gente, en":"What people said, in","¡Ronda final! Primero contesto yo. Después tienen veinticinco segundos.":"Final round! I'll answer first. Then you have twenty-five seconds.","¡LLEGARON A LA META!":"YOU REACHED THE GOAL!","3 rondas y la ronda final con Giro":"3 rounds and the final round with Giro","¡Repetida! Giro ya dijo eso: digan otra":"Repeated! Giro already said that: say another","¡Está!":"It's there!","ya está en el tablero.":"is already on the board.","🤖 Giro sumó":"🤖 Giro scored","toca «¡Empezar!»":"taps «Start!»",": no llegaron":": you didn't make it","👀 Veamos qué dijo la gente…":"👀 Let's see what people said…","META ENTRE LOS DOS:":"GOAL FOR THE TWO OF YOU:","Récord del grupo en esta tele:":"Group record on this TV:","ya está":"already there","🎉 ¡Llegaron a la meta! +":"🎉 You reached the goal! +","😮 No llegaron:":"😮 You didn't make it:","📺 Sala de la tele":"📺 TV room","Conectando con la tele…":"Connecting to the TV…","No encuentro la tele 🤔":"I can't find the TV 🤔","Revisá que el código":"Check that the code","sea el que muestra la tele y que la tele siga abierta.":"is the one shown on the TV and that the TV is still open.","). Probá con datos del celular.":"). Try using mobile data.","). Probá con el código.":"). Try the code.","🚪 Salir de la sala":"🚪 Leave the room","Te sacaron de la sala 📺":"You were removed from the room 📺","Desde la tele sacaron a":"The TV removed","de la sala":"from the room","¿Salir de la sala de la tele?":"Leave the TV room?","¿Volver al menú? El puzzle queda guardado en la tele.":"Back to the menu? The puzzle stays saved on the TV.","El celular con el control elige la imagen. Después todos podrán mover piezas.":"The phone with the controller chooses the picture. Then everyone can move pieces.","Tomar el control":"Take control","🧩 Elegí el Puzzle":"🧩 Choose the Puzzle","El tablero va a aparecer en la tele.":"The board will appear on the TV.","🧩 Mirá la tele":"🧩 Look at the TV","Mové las piezas con el dedo acá abajo.":"Move the pieces with your finger down here.","Arrastrá una pieza mirando la tele":"Drag a piece while watching the TV","👁 Guía":"👁 Guide","¿Elegir otro Puzzle? El actual queda guardado en la tele.":"Choose another Puzzle? The current one stays saved on the TV.","Esperá a la próxima partida":"Wait for the next game","¿Terminar la partida y volver al menú?":"End the game and go back to the menu?","Completá todas las categorías para cantar basta.":"Fill in all the categories to call stop.","Con":"With","Revisá las palabras y los puntos. La tele solo muestra los totales.":"Check the words and points. The TV only shows the totals.","Apelación":"Appeal","Pedido de anulación":"Cancellation request","Sí, anular":"Yes, cancel it","⚡ Prueba de Velocidad":"⚡ Speed Test","Escribí la frase completa":"Type the whole phrase","¿Volver al menú? Se termina la partida de La Ruleta.":"Back to the menu? The Wheel game will end.","Es tu turno":"It's your turn","🎙 Te escucho · respondé":"🎙 I'm listening · answer","está armando el duelo. Si te elige de rival, vas a responder hablando a este celular.":"is setting up the duel. If they pick you as the rival, you'll answer by speaking to this phone.","🤖 Contra el bot":"🤖 Against the bot","⚠️ Falta que otro celular entre a la sala.":"⚠️ Another phone still needs to join the room.","Tiempo de cada uno":"Time per player","¿Volver al menú?":"Back to the menu?","🎙 ¡Te toca!":"🎙 Your turn!","Preparando tu turno…":"Preparing your turn…","Decí tu respuesta en voz alta":"Say your answer out loud","🎙 Activar micrófono":"🎙 Turn on microphone","o escribí la respuesta":"or type the answer","¿Terminar este duelo?":"End this duel?","Este celular no tiene reconocimiento de voz: respondé escribiendo.":"This phone has no speech recognition: answer by typing.","El celular no dio permiso al micrófono. Habilitalo en los permisos del navegador.":"The phone didn't allow the microphone. Enable it in the browser permissions.","está armando el puzzle en su celular. ¡Mirá la tele 📺 y ayudá!":"is building the puzzle on their phone. Look at the TV 📺 and help!","🧩 Armando el puzzle…":"🧩 Building the puzzle…","Se ve en la tele 📺":"It shows on the TV 📺","⟵ Menú":"⟵ Menu","⟵ Menú de juegos":"⟵ Games menu","¿Terminar esta ronda?":"End this round?","Este celular no permite hablar acá. Escribila.":"This phone doesn't allow speaking here. Type it.","¿Saltar esta palabra? Cuenta como no sacada.":"Skip this word? It counts as not solved.","¿Terminar y ver el podio?":"Finish and see the podium?","No te escuché. Probá de nuevo o escribila.":"I didn't hear you. Try again or type it.","Escuché «":"I heard «","». Tiene que tener":"». It must have","Jugás solo":"You're playing solo","👀 ¡Mirá la tele y memorizá!":"👀 Look at the TV and memorize!","🏁 Mirá la tele":"🏁 Look at the TV","🔼 Mirá la tele":"🔼 Look at the TV","❌ ¡No era esa!":"❌ That wasn't it!","🚶 Tu animal va caminando…":"🚶 Your animal is walking…","🎮 ¡Te toca! Tocá la carta":"🎮 Your turn! Tap the card","👀 ¡Memorizá!":"👀 Memorize!","🎮 ¡Te toca! Tocá dos cartas":"🎮 Your turn! Tap two cards","⏱ ¡Terminó la rueda!":"⏱ The wheel is over!","Las letras se mudan en":"The letters move in","¿Saltar esta sopa? Juegan otra del mismo nivel.":"Skip this grid? You'll play another from the same level.","¿Terminar la partida y ver el podio? El nivel queda guardado para la próxima.":"End the game and see the podium? The level is saved for next time.","está eligiendo el modo.":"is choosing the mode.","Niveles como en el celular · ¿Desde dónde arrancan?":"Levels like on the phone · Where do you start?","¿Cómo la juegan?":"How do you want to play it?","¿Cómo lo juegan?":"How do you want to play it?","¿Cómo juegan?":"How do you want to play?","🏁 Terminar y ver podio":"🏁 Finish and see podium","⏱ ¡Terminó el nivel!":"⏱ Level over!","Mirá la tele 📺 · ya viene la siguiente.":"Look at the TV 📺 · the next one is coming.","¿Saltar esta frase? Cuenta como no armada.":"Skip this phrase? It counts as not built.","✅ ¡La armaste!":"✅ You built it!","Mirá la tele 📺 mientras los demás terminan.":"Look at the TV 📺 while the others finish.","Usaste los":"You used your","intentos. Mirá la tele 📺":"tries. Look at the TV 📺","🙈 ¡Te toca adivinar!":"🙈 Your turn to guess!","y no la mires.":"and don't look at it.","Decí en voz alta lo que te parece que hacen.":"Say out loud what you think they're doing.","✔ ¡ADIVINÓ!":"✔ GUESSED IT!","🏆 ¡Terminó!":"🏆 It's over!","Juegan todos los de la sala (":"Everyone in the room plays (","✔ ¡ACERTÓ!":"✔ CORRECT!","⏭ PASÓ":"⏭ PASSED","¿Quién adivina? (se pone de espaldas a la tele)":"Who guesses? (stands with their back to the TV)","Tu celular entra solo en unos segundos. No tenés que hacer nada.":"Your phone joins by itself in a few seconds. You don't need to do anything.","¿No entra? Tocá acá":"Not joining? Tap here","⏸️ El Rosco está en pausa mientras los demás votan…":"⏸️ The Rosco is paused while the others vote…","¿Fue otra persona hablando? Si votás Sí, se le vuelve a preguntar la":"Was it someone else talking? If you vote Yes, they get asked again the letter","✔ Sí, fue ruido":"✔ Yes, it was noise","✘ No, lo dijo él":"✘ No, they said it","apela: en la":"appeals: on the letter","¿El micrófono entendió mal y en realidad lo dijo bien?":"Did the microphone mishear and they actually said it right?","✔ Sí, vale":"✔ Yes, it counts","✘ No vale":"✘ It doesn't count","❌ ¡Uy, no era!":"❌ Oops, that's wrong!","¿Qué pasó?":"What happened?","No, seguir":"No, continue","❌ Me equivoqué: seguir":"❌ I got it wrong: continue","⚖️ ¿Es lo que dijiste?":"⚖️ Is that what you said?","La respuesta era «":"The answer was «","Si es lo que dijiste, vale. Si no, cuenta como error.":"If that's what you said, it counts. If not, it counts as a mistake.","✅ Sí, eso dije":"✅ Yes, that's what I said","❌ No, me equivoqué":"❌ No, I got it wrong","⏸️ Un momento":"⏸️ One moment","erró en la":"missed on the letter","(el micrófono escuchó «":"(the microphone heard «","») y está decidiendo qué hacer…":"») and is deciding what to do…","¿Apelar? Los demás votan si vale.":"Appeal? The others vote whether it counts.","El control lo tiene":"The controller is with",". Ayudalo con las respuestas 😉":". Help them with the answers 😉","¿A qué juegan?":"What are you playing?","Tocá un juego y se abre en la tele 📺":"Tap a game and it opens on the TV 📺","Mirá la tele 📺 · podés esperar o pasar al juego.":"Look at the TV 📺 · you can wait or skip to the game.","Mirá la tele 📺 · podés esperar o pasar a lo siguiente.":"Look at the TV 📺 · you can wait or skip ahead.",": si el micrófono entendió mal, apelá (votan los demás)":": if the microphone misheard, appeal (the others vote)","En la tele:":"On the TV:","¡Terminó! 🎉":"It's over! 🎉","El que tiene el control":"The one with the controller","»? Los demás votan si vale.":"»? The others vote whether it counts.","está eligiendo cómo juegan.":"is choosing how you play.","🤖 Contra la máquina":"🤖 Against the computer","está eligiendo si juega solo o con quiénes.":"is choosing whether to play solo or with whom.","Por turnos, cada uno con su rosco. Marcá con quiénes (hasta 5):":"Take turns, each with their own rosco. Choose who plays (up to 5):","▶ Elegí con quiénes":"▶ Choose who plays","⚖️ Apelar la":"⚖️ Appeal the letter","» · ¿te entendió mal?":"» · did it mishear you?","¿Apelar? El Rosco se pausa y los demás votan si vale.":"Appeal? The Rosco pauses and the others vote whether it counts.","🏁 ¡Rosco terminado!":"🏁 Rosco finished!","Tu rosco ya terminó. Esperá a que":"Your rosco is done. Wait for","termine el suyo para ver quién gana.":"to finish theirs to see who wins.","Mirá la tele 📺 · cuando erre o pase, te toca a vos.":"Look at the TV 📺 · when they miss or pass, it's your turn.","¿Volver al menú? Se termina este juego.":"Back to the menu? This game will end.","⏳ Esperá tu respuesta":"⏳ Wait for your answer","Después de su respuesta te toca a vos.":"After their answer it's your turn.","): tocá para actualizar":"): tap to update","✅ ¡Rival encontrado!":"✅ Rival found!","Tocá las sílabas en orden":"Tap the syllables in order","Tocá las palabras en orden":"Tap the words in order","ARMÁ LA PALABRA":"BUILD THE WORD","📱 Tocá las sílabas en orden en tu celular · el primero que la arma suma 100":"📱 Tap the syllables in order on your phone · the first to build it scores 100","📱 Armala en tu celular · 3 intentos · cada error resta 10 s":"📱 Build it on your phone · 3 tries · each mistake costs 10 s","🎙 Respondé hablando al celular o escribiendo · «Pasar» para pasar":"🎙 Answer by speaking to your phone or typing · «Skip» to pass","🎙 Respondé hablando al celular · «Pasar» para pasar":"🎙 Answer by speaking to your phone · «Skip» to pass","🎬 Giro presenta el Rosco":"🎬 Giro presents the Rosco","Tu respuesta":"Your answer","Mirá la tele…":"Look at the TV…","🏁 Terminar":"🏁 Finish","⏭ Saltar esta":"⏭ Skip this one","⏭ Siguiente":"⏭ Next","🔤 SILABARIO":"🔤 SYLLABLES","🎬 Cine y tele":"🎬 Film and TV","🥁 Carnaval":"🥁 Carnival","Giro cierra el programa":"Giro closes the show","Giro presenta el Rosco":"Giro presents the Rosco"};for(const k in TV)if(!(k in EN))EN[k]=TV[k];}
  {const TV={"15 malas y 15 buenas":"15 bad and 15 good","20 malas y 20 buenas":"20 bad and 20 good","Cada jugador responde de espaldas a la tele. Turnos de 30 segundos.":"Each player answers with their back to the TV. 30-second turns.","Elegí tu personaje":"Choose your character","Equipo Azul":"Blue Team","Equipo Blanco":"White Team","Equipo Celeste":"Sky Blue Team","Equipo Rojo":"Red Team","Lo dijo bien":"They said it right","Menú de juegos":"Games menu","Paso":"Pass","Pibe Rayo":"Lightning Kid","👤 1 contra 1":"👤 1 vs 1","Jugar marcando desde el control":"Play by marking from the controller","marcando desde el control":"marking from the controller","1 contra 1 o en parejas (2 contra 2); si faltan jugadores, completa la compu 🧉. El del mando elige 15 malas y 15 buenas, o 20 y 20. Los puntos se anotan en la tele.":"1 vs 1 or in pairs (2 vs 2); if players are missing, the computer fills in 🧉. The one with the controller chooses 15 bad and 15 good, or 20 and 20. Points are tallied on the TV.","Cada jugador tiene 30 segundos para sumar aciertos. Configurá los nombres desde el celular.":"Each player has 30 seconds to score correct answers. Set the names from your phone.","Eligiendo…":"Choosing…","Muestra, piezas, flor, envido y truco. Cada uno ve sus cartas en el celular.":"Muestra, pieces, flor, envido and truco. Everyone sees their cards on their phone.","Ponete de espaldas a la tele. La pregunta solo se escucha.":"Turn your back to the TV. The question is only heard.","Preguntas por voz":"Voice questions","(sin mover el celu)":"(without moving your phone)","(tu celu es el arco 🏹)":"(your phone is the bow 🏹)","Agarrá el celular":"Hold your phone","Arrastrá en el panel para apuntar, o activá los sensores.":"Drag on the pad to aim, or turn on the sensors.","Calibrá:":"Calibrate:","Categoría":"Category","Juegan hasta 4 de la sala, por turnos. Sujetá el celular firme y con espacio alrededor. Podés jugar con sensores o con la pantalla.":"Up to 4 in the room play, taking turns. Hold your phone firmly with space around you. You can play with sensors or the screen.","Juegan los 2 primeros de la sala. Si estás solo, contra la compu.":"The first 2 in the room play. If you're alone, against the computer.","Jugar con el dedo":"Play with your finger","Tirá:":"Throw:","Tu pateador patea tus penales y tu golero ataja los del otro.":"Your kicker takes your penalties and your keeper saves the other team's.","acercá el celular al cuerpo para cargar y empujalo hacia la tele para disparar (o mantené apretado el botón y soltá).":"pull your phone toward your body to load and push it toward the TV to shoot (or hold the button and release).","apuntá al":"aim at the","centro de la tele":"center of the TV","tocá · mantené para más fuerza":"tap · hold for more power","y tocá el botón. Así la mira queda donde vos apuntás.":"and tap the button. That way the crosshair stays where you aim.","▶ Empezar ya":"▶ Start now","▶ Jugar contra la máquina":"▶ Play against the computer","⚽ Elegí tu equipo":"⚽ Choose your team","🏹 Antes de jugar":"🏹 Before playing","5 penales cada uno; si empatan, muerte súbita hasta que uno erre. Con un solo celular jugás contra la compu.":"5 penalties each; if tied, sudden death until someone misses. With only one phone you play against the computer.","Tanda de penales de verdad: cada uno elige su equipo y se turnan para patear y atajar. El arco tiene 8 zonas y se elige a escondidas en el celular.":"A real penalty shootout: everyone picks a team and you take turns shooting and saving. The goal has 8 zones and you choose secretly on your phone.","Jugar contra la máquina":"Play against the computer","# puntos · te quedan # fichas":"# points · # tokens left","Las letras se mudan en # s":"The letters move in # s","Nivel # / # · # puntos · # s":"Level # / # · # points · # s","MANTENÉ PARA CARGAR · SOLTÁ PARA TIRAR":"HOLD TO LOAD · RELEASE TO THROW","¿QUÉ NÚMERO SOY?":"WHAT NUMBER AM I?","La Compu ✅":"The Computer ✅","Juegan los 2 primeros de la sala. Si estás solo, juega un rival online.":"The first 2 in the room play. If you're alone, an online rival plays.","Juegan hasta 4 de la sala. Si estás solo, juega un rival online.":"Up to 4 in the room play. If you're alone, an online rival plays."};for(const k in TV)if(!(k in EN))EN[k]=TV[k];}
  /* Auditoría del menú (sw v1174) */
Object.assign(EN,{"Pase de extensiones · 31 días":"Mini-games pass · 31 days","Pase de extensiones · 366 días":"Mini-games pass · 366 days","COMPRAR":"BUY","EQUIPAR":"EQUIP","Pase VIP · mensual": "VIP pass · monthly", "Pase VIP · anual": "VIP pass · yearly", "Todos los mini-juegos con energía ⚡ infinita + sin publicidad": "All mini-games with unlimited energy ⚡ + no ads", "Todos los mini-juegos con energía ⚡ infinita + sin publicidad · ahorrás más del 50%": "All mini-games with unlimited energy ⚡ + no ads · save over 50%", "Pase VIP": "VIP pass", "Jugá todos los mini-juegos con energía ⚡ infinita y sin publicidad.": "Play all mini-games with unlimited energy ⚡ and with no ads.", "Pase VIP · 31 días": "VIP pass · 31 days", "Pase VIP · 366 días": "VIP pass · 366 days", "Todos los mini-juegos con energía ⚡ infinita + sin publicidad · pago único PayPal": "All mini-games with unlimited energy ⚡ + no ads · one-time PayPal payment", "El Pase VIP se compra desde la app de Google Play": "The VIP pass is bought from the Google Play app", "Pase VIP (mini-juegos sin vidas + sin publicidad) · 31 días, pago único, NO se renueva": "VIP pass (mini-games without lives + no ads) · 31 days, one-time payment, does NOT renew", "Pase VIP (mini-juegos sin vidas + sin publicidad) · 366 días, pago único, NO se renueva": "VIP pass (mini-games without lives + no ads) · 366 days, one-time payment, does NOT renew","Dorado": "Golden", "Elegancia que destaca tu perfil.": "Elegance that makes your profile stand out.", "Corazón": "Heart", "Mostrale cariño a tu perfil.": "Show your profile some love.", "Fuego": "Fire", "Encendé tu avatar.": "Set your avatar on fire.", "Neón": "Neon", "Brillo urbano nocturno.": "Urban night glow.", "Esmeralda": "Emerald", "Verde precioso y elegante.": "Precious, elegant green.", "Rubí": "Ruby", "Rojo intenso de joya.": "Deep jewel red.", "Eléctrico": "Electric", "Energía pura a tu alrededor.": "Pure energy around you.", "Diamante": "Diamond", "El brillo más exclusivo.": "The most exclusive shine.", "Real": "Royal", "Un marco digno de la corona.": "A frame fit for the crown.", "Celestial": "Celestial", "Estrellas que te acompañan.": "Stars that follow you.", "Avatar exclusivo de la tienda.": "Shop-exclusive avatar.", "Tóxico": "Toxic", "Fantasma Verde": "Green Ghost", "Diablita Neón": "Neon Devil", "Hielo Ártico": "Arctic Ice", "Gatita Lunar": "Moon Kitty", "Arácnida": "Spider Girl", "Calabaza": "Pumpkin", "Slime Rosa": "Pink Slime", "Alien Cósmico": "Cosmic Alien", "Morocho Urbano": "Urban Guy", "Rockera Rioplatense": "River Plate Rocker", "Guerrero de Barrio": "Street Warrior", "Guerrera Solar": "Solar Warrior", "Murguero Neón": "Neon Murga Singer", "Rockero Barbudo": "Bearded Rocker", "Veterano Carnavalero": "Carnival Veteran", "Mutante Verde": "Green Mutant","Palabras del Rosco":"Rosco words","🔤 Palabras del Rosco":"🔤 Rosco words","🗺️ Todavía no empezó el mapa":"🗺️ Map not started yet"});
PREFIJOS.unshift([/^Tu avance: 🗺️ Todavía no empezó el mapa · (\S+)(\. Tocá «Seguir» para ver a tus amigos e invitarlos a jugar\.)?$/,(_,b,t)=>"Your progress: 🗺️ Map not started yet · "+b+(t?". Tap «Continue» to see your friends and invite them to play.":"")],[/^🗺️ Todavía no empezó el mapa · (\S+)$/,"🗺️ Map not started yet · $1"]);
Object.assign(EN,{"RESPUESTA OCULTA": "HIDDEN ANSWER", "El tema de esta ronda es…": "This round's topic is…", "Tu respuesta para el panel": "Your answer for the board", "Tu respuesta…": "Your answer…", "Me rindo · mostrar respuestas": "I give up · show answers", "🔥 RONDA FINAL": "🔥 FINAL ROUND", "Meta entre los dos:": "Goal for both:", "Pregunta": "Question", "Vos": "You", "puntos de la partida": "game points", "Paso 1 de 3": "Step 1 of 3", "Paso 2 de 3": "Step 2 of 3", "Paso 3 de 3": "Step 3 of 3", "Leé la pista:": "Read the clue:", "«Lugar donde vivís»": "«Place where you live»", "(4 letras). Tocá sus casillas violetas y escribí CASA. El borde violeta muestra dónde va la próxima letra.": "(4 letters). Tap its purple squares and type the word. The purple border shows where the next letter goes.", "Falta la última A de CASA. La S se comparte con SOL.": "The last letter is missing. Crossing words share a letter.", "CASA horizontal comparte la S con SOL vertical. Falta la A en la casilla con borde violeta.": "A horizontal word shares a letter with a vertical word. The square with the purple border is missing a letter.", "Anterior": "Previous", "Blanco:": "White:", "Violeta:": "Purple:", "Borde violeta:": "Purple border:", "Verde ✓:": "Green ✓:", "Rojo ×:": "Red ×:", "Dorado:": "Gold:", "Revelar letra": "Reveal letter", "revisa las letras escritas.": "checks the letters you typed.", "escribe una por vos. Hay tres ayudas por crucigrama.": "types one for you. There are three hints per crossword.", "permite elegir otra palabra. En un cruce, usá": "lets you choose another word. At a crossing, use", "En las grillas grandes, la vista sigue tu casilla.": "On big grids, the view follows your square.", "muestra el tablero completo.": "shows the whole board.", "De a una, con tiempo para acomodarlas": "One at a time, with time to place them"}); /* 12/12/2026 barrido de traducciones */
Object.assign(EN,{"Sala lista · esperando celulares…":"Room ready · waiting for phones…","Conectando con la TV…":"Connecting to the TV…"});
PREFIJOS.unshift([/^Buscando la sala (.+)…$/,"Looking for room $1…"],[/^Buscando Sala TV (.+)…$/,"Looking for TV Room $1…"],[/^Conectado como (.+)\. Esperando que la TV inicie…$/,"Connected as $1. Waiting for the TV to start…"],[/^Invitando a (.+)…$/,"Inviting $1…"],[/^Esperando que (.+) acepte…$/,"Waiting for $1 to accept…"]);
const MAPA=new Map();for(const k in EN)MAPA.set(norm(k),EN[k]);
/* Inglés con la plataforma de Catch an Egg! (i18n-ru-menu.js): permite redefinir algunos textos. */
MAPA.set(norm("🤝 Equipo"),"🤝 Team");MAPA.set(norm("Mejor: Simulador 3D"),"Best: 3D simulator");MAPA.set(norm("Simulador 3D"),"3D simulator");
window.gyaEnAgregar=o=>{for(const k in o)MAPA.set(norm(k),o[k]);};
  const PREFIJO_RE=/^[\s\p{Extended_Pictographic}️‍]+/u;
  function traducirTexto(t){
    if(idioma!=="en")return null;
    const common=window.GyaGameLocale?.lookup(t,"en",false);if(common!==null&&common!==undefined)return common===t?null:common;
    if(!t||!/[A-Za-zÁÉÍÓÚáéíóúÑñ]/.test(t))return null;
    const ini=t.match(/^\s*/)[0],fin=t.match(/\s*$/)[0],n=norm(t);
    let r=MAPA.get(n);
    if(r===undefined){const m=n.match(PREFIJO_RE);if(m){const resto=MAPA.get(n.slice(m[0].length));if(resto!==undefined)r=m[0]+resto;}}
    if(r===undefined&&/\d/.test(n)){const nums=n.match(/\d+(?:[.,]\d+)*/g),plantilla=n.replace(/\d+(?:[.,]\d+)*/g,"#");
      let p=MAPA.get(plantilla);if(p===undefined){const m=plantilla.match(PREFIJO_RE);if(m){const resto=MAPA.get(plantilla.slice(m[0].length));if(resto!==undefined)p=m[0]+resto;}}
      if(p!==undefined){let i=0;r=p.replace(/#/g,()=>nums[i++]||"");}}
    if(r===undefined&&eggPage){
      const tr=x=>traducirTexto(x)??x;
      const rules=[
        [/^(.+) · ([\d.,]+) huevos · \$([\d.,]+)(?: · Guardado (.+))?$/,(_,zone,n,cash,time)=>tr(zone)+" · "+n+" eggs · $"+cash+(time?" · Saved "+time:"")],
        [/^(.+) · ([\d.,]+) huevos originales visibles · ([\d.,]+) dorados · ([\d.,]+) gallinas libres · Faltan ([\d.,]+)$/,(_,zone,n,g,h,left)=>tr(zone)+" · "+n+" original eggs visible · "+g+" golden · "+h+" free hens · "+left+" left"],
        [/^💰 \$([\d.,]+) · Equipo: (.+) · Ración: (.+)$/,(_,cash,tool,feed)=>"💰 $"+cash+" · Gear: "+tr(tool)+" · Feed: "+feed],
        [/^Limpiadora (\d+) · (.+)$/,(_,n,name)=>"Washer "+n+" · "+tr(name)],
        [/^(.+) · Nivel (\d+)\/(\d+)$/,(_,s,n,m)=>tr(s)+" · Level "+n+"/"+m],
        [/^(.+) · Contratados (\d+)$/,(_,s,n)=>tr(s)+" · Hired "+n],
        [/^((?:📍 |🔒 )?)(.+) · ([\d.,]+\/[\d.,]+)$/,(_,prefix,s,n)=>prefix+tr(s)+" · "+n],
        [/^(.+) · (Empieza acá|Bloqueado)$/,(_,s,status)=>tr(s)+" · "+tr(status)],
        [/^(\d+) · (.+)$/,(_,n,s)=>n+" · "+tr(s)],
        [/^E \/ Clic · (.+)$/,(_,s)=>"E / Click · "+tr(s)],
        [/^Agarrar (huevo[^·]*?)(?: · grupo de (\d+))?$/,(_,s,n)=>"Pick up "+tr(s.trim())+(n?" · group of "+n:"")],
        [/^Apilar cajón en depósito (\d+) · (.+)$/,"Stack crate in storage $1 · $2"],
        [/^Dejar gallina en corral (\d+) · (.+)$/,"Put hen in pen $1 · $2"],
        [/^Recoger huevos de ayudantes · (.+)$/,"Collect helpers' eggs · $1"],
        [/^(.+) equipada$/,(_,s)=>tr(s)+" equipped"],
        [/^¡Bienvenido a (.+)!$/,(_,s)=>"Welcome to "+tr(s)+"!"],
        [/^¡Cofre descubierto! \+\$(.+)$/,"Secret chest found! +$$1"],
        [/^Cajón de (.+) · llevalo al depósito$/,"Crate of $1 · take it to storage"],
        [/^¡Cajón apilado! (.+)$/,"Crate stacked! $1"],
        [/^Despachaste (.+) huevos limpios$/,"You shipped $1 clean eggs"],
        [/^([+][\d.,]+) huevos del corral$/,"$1 eggs from the pen"],
        [/^([+][\d.,]+) huevos?$/,"$1 eggs"],
        [/^No se pudo iniciar el juego: (.+)$/,"Couldn't start the game: $1"]
      ];
      for(const [re,rep] of rules)if(re.test(n)){r=n.replace(re,rep);break;}
      if(r===undefined&&/^huevo .+:\s*\d/.test(n))r=n.split(" · ").map(s=>{const k=s.lastIndexOf(":");return k<0?s:tr(s.slice(0,k))+s.slice(k);}).join(" · ");
    }
    if(r===undefined)for(const [re,rep] of PREFIJOS)if(re.test(n)){r=n.replace(re,rep);break;}
    if(r===undefined&&n.length>12){const trozos=n.split(/(?<=[.!?])\s+/);if(trozos.length>1){let alguno=false;const out=trozos.map(z=>{const m=z.match(/^[\s·—-]*/)[0],cuerpo=z.slice(m.length),x=cuerpo?traducirTexto(cuerpo):null;if(x!==null){alguno=true;return m+x.trim();}return z;});if(alguno)r=out.join(" ");}}
    return r===undefined||r===n?null:ini+r+fin;
  }
  /* 07/12/2026 (Gonzalo): el idioma cambia al instante, sin recargar. Se guarda el texto original en español de
     cada nodo/atributo traducido para poder volver; si el juego cambia el texto, se toma el nuevo como original. */
  const SALTEAR="#frase,.chat-msg,script,style,textarea,[data-no-ru]";
  const ORIG=new Map(),PUESTO=new WeakMap(),ORIG_AT=new Map();
  function ponerTexto(c){const v=c.nodeValue;if(PUESTO.get(c)===v)return;const r=traducirTexto(v);if(r!==null&&r!==v){ORIG.set(c,v);PUESTO.set(c,r);c.nodeValue=r;}else if(ORIG.has(c))ORIG.delete(c);}
  function attrs(el){for(const a of ["placeholder","title","aria-label"])if(el.hasAttribute(a)){const v=el.getAttribute(a),k=el,m=ORIG_AT.get(k)||{};if(m["_"+a]===v)continue;const r=traducirTexto(v);if(r!==null&&r!==v){m[a]=v;m["_"+a]=r;ORIG_AT.set(k,m);el.setAttribute(a,r);}}
    if(el.tagName==="INPUT"&&(el.type==="button"||el.type==="submit")){const m=ORIG_AT.get(el)||{};if(m._value!==el.value){const r=traducirTexto(el.value);if(r!==null){m.value=el.value;m._value=r;ORIG_AT.set(el,m);el.value=r;}}}}
  function recorrer(el){if(window.GyaGameLocale?.block(el,"en"))return;for(let c=el.firstChild;c;c=c.nextSibling){
    if(c.nodeType===3)ponerTexto(c);
    else if(c.nodeType===1&&!c.matches(SALTEAR)){attrs(c);recorrer(c);}}}
  function nodo(n){
    if(idioma!=="en")return;
    if(n.nodeType===3){const p=n.parentElement;if(!p||p.closest(SALTEAR))return;if(window.GyaGameLocale?.block(p,"en"))return;ponerTexto(n);return;}
    if(n.nodeType!==1||n.closest(SALTEAR))return;
    attrs(n);recorrer(n);
  }
  /* El cartel de bienvenida es una imagen con texto en español: en inglés
     se dibuja una tarjeta equivalente (los botones invisibles de encima
     quedan en el mismo lugar). Los adornos con letra en español se ocultan. */
  const css=document.createElement("style");
  css.textContent='.deco-mas-disfrutar,.deco-pequenos-desafios{visibility:hidden}'+
   '.bv-en{position:relative;aspect-ratio:1008/1467;width:100%;border-radius:20px;border:2px solid #8A5CC7;background:radial-gradient(circle at 50% 30%,#3E2266,#1E1033 75%);color:#fff;font-family:inherit;text-align:center;pointer-events:none;overflow:hidden}'+
   '.bv-en .bv-x{position:absolute;left:86.5%;top:3%;width:11%;aspect-ratio:1;border-radius:50%;background:#FFFFFF22;display:grid;place-items:center;font-size:1.1rem}'+
   '.bv-en h3{position:absolute;top:7%;left:0;right:0;margin:0;font-family:"Archivo Black",sans-serif;font-size:1.55rem;line-height:1.1}.bv-en h3 b{display:block;color:#F5B301;font-size:2.1rem}.bv-en h3 small{display:block;font-family:inherit;font-size:.95rem;color:#E9D9FF;margin-top:4px}'+
   '.bv-en .bv-pasos{position:absolute;top:28.5%;left:4%;width:92%;height:31%;display:flex;gap:3%}.bv-en .bv-paso{flex:1 1 0;min-width:0;box-sizing:border-box;background:#FFFFFF10;border:1px solid #FFFFFF26;border-radius:14px;padding:6% 4%;display:flex;flex-direction:column;align-items:center;gap:4px}'+
   '.bv-en .bv-paso i{font-style:normal;font-size:2.3rem}.bv-en .bv-paso b{color:#F5B301;font-size:.8rem}.bv-en .bv-paso span{font-size:.63rem;color:#E9D9FF;line-height:1.25}'+
   '.bv-en .bv-cinta{position:absolute;top:62.5%;left:8%;right:8%;padding:2.2% 3%;border-radius:12px;border:1px solid #37D6C055;background:#FFFFFF0D;font-size:.72rem;color:#C7FFF4}'+
   '.bv-en .bv-b1{position:absolute;left:6.5%;top:70.5%;width:87%;height:10%;border-radius:16px;background:linear-gradient(#FF4FA3,#E5197C);display:grid;place-items:center;font-weight:900;font-size:1.25rem;box-shadow:0 6px 0 #9C0F55}'+
   '.bv-en .bv-b2{position:absolute;left:12%;top:83%;width:76%;height:5.5%;border-radius:12px;border:1px solid #FFFFFF40;display:grid;place-items:center;font-weight:800;font-size:.85rem}'+
   '.bv-en .bv-pie{position:absolute;top:93.5%;left:0;right:0;font-size:.75rem;color:#FF8CC6}';
  let imgBienvenida=null,tarjetaEn=null;
  function bienvenidaEn(){try{
    const img=imgBienvenida||document.querySelector('#capaBienvenida img[src*="bienvenida"]');if(!img||!img.isConnected)return;imgBienvenida=img;
    const d=document.createElement("div");d.className="bv-en";
    d.innerHTML='<span class="bv-x">✕</span><h3>Learn in<b>30 seconds</b><small>This is how you play</small></h3>'+
      '<div class="bv-pasos"><div class="bv-paso"><i>🎡</i><b>Spin the wheel</b><span>Find prizes or avoid losing your turn.</span></div>'+
      '<div class="bv-paso"><i>🔤</i><b>Pick a letter</b><span>Reveal the phrase little by little.</span></div>'+
      '<div class="bv-paso"><i>🏆</i><b>Guess and win</b><span>Solve it before your rival to earn coins.</span></div></div>'+
      '<div class="bv-cinta">⚡ Fun phrases, rivalry and lots of coins. Ready to play?</div>'+
      '<div class="bv-b1">▶ Start tutorial</div><div class="bv-b2">Play without tutorial</div><div class="bv-pie">See you at the wheel! ♡</div>';
    img.replaceWith(d);tarjetaEn=d;
  }catch(e){}}
  window.gyaTraducir=t=>traducirTexto(String(t))??String(t);
  /* Cartelitos del navegador (alert/confirm/prompt). */
  for(const f of ["alert","confirm","prompt"]){const orig=window[f];if(typeof orig==="function")window[f]=function(msg,...r){if(idioma!=="en")return orig.call(window,msg,...r);return orig.call(window,msg==null?msg:String(msg).split("\n").map(l=>traducirTexto(l)??l).join("\n"),...r);};}
  const obs=new MutationObserver(lista=>{for(const m of lista){
    if(m.type==="characterData")nodo(m.target);
    else if(m.type==="attributes")nodo(m.target);
    else m.addedNodes.forEach(nodo);}});
  const OPC={subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:["placeholder","title","aria-label"]};
  let coinInfoEn=null;
  function coinEnSetup(){const el=document.getElementById("setupMonedas");if(!el||coinInfoEn)return;
    const old={role:el.getAttribute("role"),tab:el.getAttribute("tabindex"),label:el.getAttribute("aria-label"),cursor:el.style.cursor};
    el.setAttribute("role","button");el.tabIndex=0;el.setAttribute("aria-label","Coins. Tap to learn how to use them.");el.style.cursor="pointer";
    const show=()=>{if(idioma!=="en")return;let d=document.getElementById("enCoinInfoDialog");if(!d){d=document.createElement("dialog");d.id="enCoinInfoDialog";d.style.cssText="width:min(88vw,360px);box-sizing:border-box;border:1px solid #f5b301;border-radius:20px;padding:24px;background:#2a1940;color:#f6efe2;text-align:center;font:inherit;z-index:2147483647";d.innerHTML='<h2 style="color:#f5b301;margin:0 0 12px">🪙 Coins</h2><p style="line-height:1.5;margin:0 0 18px">Earn coins by playing. Use them in the shop or to refill energy ⚡ in the mini-games.</p><button type="button" style="width:100%;border:0;border-radius:12px;background:#f5b301;color:#160b24;padding:12px;font:700 16px system-ui">Got it</button>';d.querySelector("button").onclick=()=>d.close();d.addEventListener("click",e=>{if(e.target===d)d.close();});document.body.appendChild(d);}if(!d.open)d.showModal();};
    const key=e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();show();}};
    el.addEventListener("click",show);el.addEventListener("keydown",key);
    coinInfoEn=()=>{el.removeEventListener("click",show);el.removeEventListener("keydown",key);for(const [a,v] of [["role",old.role],["tabindex",old.tab],["aria-label",old.label]]){if(v===null)el.removeAttribute(a);else el.setAttribute(a,v);}el.style.cursor=old.cursor;document.getElementById("enCoinInfoDialog")?.remove();coinInfoEn=null;};
  }
  function activar(){try{document.documentElement.lang="en";}catch(e){}if(!css.isConnected)(document.head||document.documentElement).appendChild(css);
    obs.observe(document.documentElement,OPC);const ir=()=>{if(idioma!=="en")return;bienvenidaEn();if(document.body)nodo(document.body);coinEnSetup();};
    if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",ir,{once:true});else ir();}
  function desactivar(){obs.disconnect();window.GyaGameLocale?.restore();coinInfoEn?.();try{document.documentElement.lang="es";}catch(e){}css.remove();
    for(const [n,v] of ORIG){if(n.isConnected&&PUESTO.get(n)===n.nodeValue)n.nodeValue=v;}ORIG.clear();
    for(const [el,m] of ORIG_AT){for(const a of ["placeholder","title","aria-label"])if(a in m&&el.getAttribute(a)===m["_"+a])el.setAttribute(a,m[a]);if("value" in m&&el.value===m._value)el.value=m.value;}ORIG_AT.clear();
    if(tarjetaEn&&tarjetaEn.isConnected&&imgBienvenida)tarjetaEn.replaceWith(imgBienvenida);tarjetaEn=null;}
  /* Ayudas para textos armados en el código (07/12/2026): gyaT("español","English") elige según el idioma activo en ese momento. */
  /* Ruso (10/12/2026): traduce español→inglés aunque el idioma activo sea español; i18n-ru-juegos.js lo usa de puente. */
  window.gyaEsAEn=function(t){const prev=idioma;idioma="en";try{return traducirTexto(t);}finally{idioma=prev;}};
  window.gyaEn=function(){return window.GYA_IDIOMA==="en";};
  window.gyaT=function(es,en){return window.GYA_IDIOMA==="en"?(window.GyaGameLocale?.lookup(es,"en",/<[^>]+>/.test(String(es)))??en):es;};
  window.gyaTexto=function(es){return window.GYA_IDIOMA==="en"&&EN[es]?EN[es]:es;};
  window.gyaCambiarIdioma=function(nuevo,persistir=true){nuevo=nuevo==="en"?"en":"es";setTimeout(()=>window.gyaImgIdioma?.(),0);if(persistir)try{localStorage.setItem("gya_idioma",nuevo);}catch(e){}
    if(nuevo===idioma)return;idioma=nuevo;window.GYA_IDIOMA=nuevo;if(nuevo==="en")activar();else desactivar();
    try{document.dispatchEvent(new CustomEvent("gya-idioma",{detail:nuevo}));}catch(e){}};
  // Se invoca en el alta, una vez elegido el país. Una bandera elegida expresamente tiene prioridad.
  window.gyaAplicarIdiomaInicial=function(pais){
    let manual=null;try{manual=localStorage.getItem("gya_idioma");}catch(e){}
    if(manual==="es"||manual==="en")return manual;
    const inicial=window.gyaIdiomaPorPais(pais);
    if(inicial)window.gyaCambiarIdioma(inicial);
    return inicial;
  };
  if(idioma==="en")activar();
})();
/* Imágenes con letras en español (11/12/2026): en inglés y ruso se cambian por su versión traducida
   y los carteles decorativos con texto en español se ocultan. Vale para todo el sitio (menú, juegos, tele). */
(function(){
  /* 24/12/2026 (Gonzalo): en inglés el logo principal es «Spin & Guess · Trivia Games»; en ruso «Крути и угадывай». */
  const IMG={"assets/social/promo-redes-v3.webp":{"en":"assets/social/promo-redes-v3-en.webp","ru":"assets/social/promo-redes-v3-ru.webp"},"assets/logo.webp":{"en":"assets/logo-en.webp","ru":"assets/logo-ru.webp"},"assets/logo-inicio.webp":{"en":"assets/logo-en-inicio.webp","ru":"assets/logo-ru-inicio.webp"},"assets/logo-inicio-chico.webp":{"en":"assets/logo-en-inicio-chico.webp","ru":"assets/logo-ru-inicio-chico.webp"},"assets/logo-chico.webp":{"en":"assets/logo-en-chico.webp","ru":"assets/logo-ru-chico.webp"},"assets/logo-lat.webp":{"en":"assets/logo-en.webp","ru":"assets/logo-ru.webp"},"assets/logo-lat-inicio.webp":{"en":"assets/logo-en-inicio.webp","ru":"assets/logo-ru-inicio.webp"},"assets/logo-lat-inicio-chico.webp":{"en":"assets/logo-en-inicio-chico.webp","ru":"assets/logo-ru-inicio-chico.webp"},"assets/logo-lat-chico.webp":{"en":"assets/logo-en-chico.webp","ru":"assets/logo-ru-chico.webp"},"assets/rueda-letras/logo.webp":{"en":"assets/logos-en/rueda-letras.webp","ru":"assets/logos-ru/rueda-letras.webp"},"logo-rueda-de-letras.svg":{"en":"assets/logos-en/rueda-letras.webp","ru":"assets/logos-ru/rueda-letras.webp"},"assets/frases-giro/logo.webp":{"en":"assets/logos-en/frases-giro.webp","ru":"assets/logos-ru/frases-giro.webp"},"logo-frases-en-giro.svg":{"en":"assets/logos-en/frases-giro.webp","ru":"assets/logos-ru/frases-giro.webp"},"assets/memoria-giro/logo.webp":{"en":"assets/logos-en/memoria-giro.webp","ru":"assets/logos-ru/memoria-giro.webp"},"logo-memoria-en-giro.svg":{"en":"assets/logos-en/memoria-giro.webp","ru":"assets/logos-ru/memoria-giro.webp"},"assets/cien/logo.webp":{"en":"assets/logos-en/cien.webp","ru":"assets/logos-ru/cien.webp"},"logo-cien-rioplatenses.svg":{"en":"assets/logos-en/cien.webp","ru":"assets/logos-ru/cien.webp"},"assets/impostor/logo.webp":{"en":"assets/logos-en/impostor.webp","ru":"assets/logos-ru/impostor.webp"},"logo-impostor.svg":{"en":"assets/logos-en/impostor.webp","ru":"assets/logos-ru/impostor.webp"},"assets/bomba/logo.webp":{"en":"assets/logos-en/bomba-v2.webp","ru":"assets/logos-ru/bomba.webp"},"assets/canta/logo.webp":{"en":"assets/logos-en/canta-la-cancion.webp","ru":"assets/logos-ru/canta-la-cancion-juego.webp"},"assets/mimica/logo.webp":{"en":"assets/logos-en/mimica.webp","ru":"assets/logos-ru/mimica-juego.webp"},"assets/que-numero-soy/logo.webp":{"en":"assets/logos-en/que-numero-soy.webp","ru":"assets/logos-ru/que-numero-soy.webp"},"assets/quien-soy/logo.webp":{"en":"assets/logos-en/quien-soy.webp","ru":"assets/logos-ru/quien-soy-juego.webp"},"assets/sopa/logo.webp":{"en":"assets/logos-en/sopa-fugaz.webp","ru":"assets/logos-ru/sopa-fugaz.webp"},"assets/puzzle-arte/logo.webp":{"ru":"assets/logos-ru/puzzle.webp"},"assets/rosco/logo.webp":{"en":"assets/logos-en/rosco-rioplatense.webp","ru":"assets/logos-ru/rosco-juego.webp"},"assets/silabario/logo.webp":{"en":"assets/logos-en/silabario-rioplatense.webp","ru":"assets/logos-ru/silabario-rioplatense.webp"},"assets/palabra-secreta/logo.webp":{"en":"assets/logos-en/palabra-secreta.webp","ru":"assets/logos-ru/palabra-secreta-v2.webp"},"logo-tutti-frutti.svg":{"en":"assets/logos-en/tutti-stop.webp","ru":"assets/logos-ru/tutti-frutti-v2.webp"},"assets/tutti/logo.webp":{"en":"assets/logos-en/tutti-stop.webp","ru":"assets/logos-ru/tutti-frutti-v2.webp"},"assets/ahorcado/logo.webp":{"en":"assets/logos-en/ahorcado.webp","ru":"assets/logos-ru/ahorcado.webp"},"logo-ahorcado-rioplatense.svg":{"en":"assets/logos-en/ahorcado.webp","ru":"assets/logos-ru/ahorcado.webp"},"logo-palabra-secreta.svg":{"en":"assets/logos-en/palabra-secreta.webp","ru":"assets/logos-ru/palabra-secreta-v2.webp"},"logo-agarrame-un-huevo-v2.png":{"ru":"logo-agarrame-un-huevo-ru.png","en":"assets/logos-en/agarrame-un-huevo.webp"},"logo-rosco-rioplatense.svg":{"en":"assets/logos-en/rosco-rioplatense.webp","ru":"assets/logos-ru/rosco-rioplatense.webp"},"assets/mimica/icono.webp":{"en":"assets/logos-en/mimica.webp","ru":"assets/logos-ru/mimica.webp"},"assets/canta/icono.webp":{"en":"assets/logos-en/canta-la-cancion.webp","ru":"assets/logos-ru/canta-la-cancion.webp"},"assets/quien-soy/icono.webp":{"en":"assets/logos-en/quien-soy.webp","ru":"assets/logos-ru/quien-soy.webp"},"assets/bomba/icono.webp":{"en":"assets/logos-en/bomba-v2.webp","ru":"assets/logos-ru/bomba.webp"},"assets/que-numero-soy/icono.webp":{"en":"assets/logos-en/que-numero-soy.webp","ru":"assets/logos-ru/que-numero-soy.webp"},"assets/gira-encaja/logo-v3.webp":{"en":"assets/logos-en/gira-encaja.webp","ru":"assets/logos-ru/gira-encaja.webp"},"assets/palabras-cruzadas/logo-v2.webp":{"en":"assets/logos-en/palabras-cruzadas.webp","ru":"assets/logos-ru/palabras-cruzadas.webp"},"assets/linea-tiempo/logo.webp":{"en":"assets/logos-en/linea-tiempo.webp","ru":"assets/logos-ru/linea-tiempo.webp"},"logo-sopa-fugaz.svg":{"en":"assets/logos-en/sopa-fugaz.webp","ru":"assets/logos-ru/sopa-fugaz.webp"},"logo-silabario-rioplatense.svg":{"en":"assets/logos-en/silabario-rioplatense.webp","ru":"assets/logos-ru/silabario-rioplatense.webp"},"assets/puzzle-arte/icono.webp":{"ru":"assets/logos-ru/puzzle.webp"}};
  const lang=()=>{try{if(window.GYA_RU||localStorage.getItem("gya_menu_ru")==="1"||new URLSearchParams(location.search).get("lang")==="ru")return "ru";}catch(e){}return window.GYA_IDIOMA==="en"?"en":"es";};
  function fix(img){const cur=img.getAttribute("src");if(!cur)return;let base=img.dataset.gyaSrcEs;
    if(!base||(cur!==base&&!Object.values(IMG).some(v=>Object.values(v).some(t=>cur.endsWith(t)))))base=cur;
    const path=base.split(/[?#]/,1)[0];
    const key=Object.keys(IMG).find(k=>path===k||path.endsWith("/"+k));
    if(key){img.dataset.gyaSrcEs=base;const t=IMG[key][lang()];const want=t?path.slice(0,path.length-key.length)+t:base;if(cur!==want)img.setAttribute("src",want);}
    if(img.matches(".deco-mas-disfrutar,.deco-pequenos-desafios"))img.style.display=lang()==="es"?"":"none";}
  const all=r=>{if(r.tagName==="IMG")fix(r);r.querySelectorAll?.("img").forEach(fix);};
  window.gyaImgIdioma=()=>document.body&&all(document.body);
  function start(){all(document.body);new MutationObserver(ms=>{for(const m of ms){if(m.type==="attributes")fix(m.target);else m.addedNodes.forEach(n=>n.nodeType===1&&all(n));}}).observe(document.body,{subtree:true,childList:true,attributes:true,attributeFilter:["src"]});}
  /* En inglés/ruso se bajan de antemano los logos traducidos, así los juegos abren sin esperar (11/12/2026). */
  function precargar(){const l=lang();if(l==="es")return;const cola=[...new Set(Object.values(IMG).map(v=>v[l]).filter(Boolean))];
    const uno=()=>{const u=cola.shift();if(!u)return;const im=new Image();im.decoding="async";im.onload=im.onerror=()=>setTimeout(uno,20);im.src=u;};for(let k=0;k<3;k++)uno();}
  window.addEventListener("load",()=>setTimeout(precargar,1200));
  if(document.body)start();else document.addEventListener("DOMContentLoaded",start);
})();
