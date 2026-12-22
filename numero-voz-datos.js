/* ¿Qué número soy? — preguntas para turnos de 30 segundos. */
window.NUMERO_VOZ_DATOS=[
  ['guerra-1939','¿En qué año se inició la Segunda Guerra Mundial en el continente europeo?',1939],
  ['uruguay-1825','¿En qué año se declaró la independencia de Uruguay?',1825],
  ['constitucion-1830','¿En qué año se juró la primera Constitución uruguaya?',1830],
  ['argentina-1816','¿En qué año se declaró la independencia argentina en Tucumán?',1816],
  ['guerra-1914','¿En qué año empezó la Primera Guerra Mundial?',1914],
  ['luna-1969','¿En qué año pisaron la Luna los primeros seres humanos?',1969],
  ['berlin-1989','¿En qué año cayó el Muro de Berlín?',1989],
  ['mundial-1930','¿En qué año se disputó el primer Mundial de fútbol masculino?',1930],
  ['departamentos','¿Cuántos departamentos tiene Uruguay?',19],
  ['planetas','Según la clasificación actual, ¿cuántos planetas tiene el sistema solar?',8],
  ['futbol','Sin contar suplentes, ¿cuántos futbolistas tiene un equipo completo en la cancha?',11],
  ['basquet','¿Cuántos jugadores de un mismo equipo juegan a la vez en una cancha de básquet?',5],
  ['tenis','¿Cuántos torneos integran el Grand Slam del tenis cada año?',4],
  ['ajedrez','¿Cuántas casillas tiene un tablero de ajedrez estándar?',64],
  ['piano','¿Cuántas teclas tiene un piano moderno estándar?',88],
  ['guitarra','¿Cuántas cuerdas tiene una guitarra clásica convencional?',6],
  ['piezas','¿Con cuántas piezas empieza cada jugador una partida de ajedrez?',16],
  ['domino','¿Cuántas fichas tiene un dominó doble seis completo?',28],
  ['blackjack','En blackjack, ¿qué número se intenta alcanzar sin pasarse?',21],
  ['francesa','Sin comodines, ¿cuántas cartas tiene una baraja francesa estándar?',52],
  ['truco','¿Cuántas cartas tiene la baraja española que se usa para jugar al truco?',40],
  ['heptagono','¿Cuántos lados tiene un heptágono?',7],
  ['dodecagono','¿Cuántos lados tiene un dodecágono?',12],
  ['decada','¿Cuántos años abarca una década?',10],
  ['cuarto','¿Cuántos minutos hay en un cuarto de hora?',15],
  ['dos-dias','¿Cuántas horas suman dos días completos?',48],
  ['semana','¿Cuántos días forman una semana?',7],
  ['vuelta','¿Cuántos grados tiene una vuelta completa?',360],
  ['angulo','¿Cuántos grados mide un ángulo recto?',90],
  ['media-vuelta','¿Cuántos grados corresponden a media vuelta?',180],
  ['centimetros','¿Cuántos centímetros hay en un metro de longitud?',100],
  ['kilometro','¿Cuántos metros forman un kilómetro?',1000],
  ['medio-metro','¿Cuántos centímetros mide medio metro?',50],
  ['agua-hierve','A nivel del mar, ¿a cuántos grados Celsius hierve el agua pura?',100],
  ['agua-hielo','En condiciones normales, ¿a cuántos grados Celsius se congela el agua pura?',0],
  ['dia','¿Cuántas horas tiene un día convencional?',24],
  ['comun','¿Cuántos días tiene un año que no es bisiesto?',365],
  ['bisiesto','¿Cuántos días tiene un año bisiesto?',366],
  ['meses','¿Cuántos meses componen un año?',12],
  ['pentagrama','¿Cuántas líneas tiene un pentagrama musical?',5],
  ['byte','¿Cuántos bits forman un byte?',8],
  ['milenio','¿Cuántos años forman un milenio?',1000],
  ['siglo','¿Cuántos años reúne un siglo?',100],
  ['segundos','¿Cuántos segundos forman un minuto?',60],
  ['cubo','¿Cuánto es tres elevado al cubo?',27],
  ['nueve','¿Cuánto es nueve multiplicado por nueve?',81],
  ['potencia','¿Cuánto es dos elevado a la décima potencia?',1024],
  ['dados','¿Cuánto suman todas las caras de un dado común de seis caras?',21],
  ['balon','¿Cuántos minutos reglamentarios tiene un partido de fútbol, sin descuentos ni alargue?',90],
  ['minutos-semana','¿Cuántos minutos suman los siete días de una semana?',10080]
].map(([id,pregunta,respuesta])=>({id,pregunta,respuesta}));

window.NUMERO_VOZ_DATOS_EN=[
  {
    "id": "guerra-1939",
    "pregunta": "In what year did World War II begin in Europe?",
    "respuesta": 1939
  },
  {
    "id": "uruguay-1825",
    "pregunta": "In what year did Uruguay declare independence?",
    "respuesta": 1825
  },
  {
    "id": "constitucion-1830",
    "pregunta": "In what year was Uruguay's first constitution sworn in?",
    "respuesta": 1830
  },
  {
    "id": "argentina-1816",
    "pregunta": "In what year was Argentina's independence declared in Tucumán?",
    "respuesta": 1816
  },
  {
    "id": "guerra-1914",
    "pregunta": "In what year did World War I begin?",
    "respuesta": 1914
  },
  {
    "id": "luna-1969",
    "pregunta": "In what year did humans first land on the Moon?",
    "respuesta": 1969
  },
  {
    "id": "berlin-1989",
    "pregunta": "In what year did the Berlin Wall fall?",
    "respuesta": 1989
  },
  {
    "id": "mundial-1930",
    "pregunta": "In what year was the first men's FIFA World Cup held?",
    "respuesta": 1930
  },
  {
    "id": "departamentos",
    "pregunta": "How many departments does Uruguay have?",
    "respuesta": 19
  },
  {
    "id": "planetas",
    "pregunta": "According to the current classification, how many planets are in the solar system?",
    "respuesta": 8
  },
  {
    "id": "futbol",
    "pregunta": "Excluding substitutes, how many soccer players are on the field for a full team?",
    "respuesta": 11
  },
  {
    "id": "basquet",
    "pregunta": "How many players from one team are on a basketball court at a time?",
    "respuesta": 5
  },
  {
    "id": "tenis",
    "pregunta": "How many tournaments make up the tennis Grand Slam each year?",
    "respuesta": 4
  },
  {
    "id": "ajedrez",
    "pregunta": "How many squares are on a standard chessboard?",
    "respuesta": 64
  },
  {
    "id": "piano",
    "pregunta": "How many keys does a standard modern piano have?",
    "respuesta": 88
  },
  {
    "id": "guitarra",
    "pregunta": "How many strings does a conventional classical guitar have?",
    "respuesta": 6
  },
  {
    "id": "piezas",
    "pregunta": "How many pieces does each player start with in chess?",
    "respuesta": 16
  },
  {
    "id": "domino",
    "pregunta": "How many tiles are in a complete double-six domino set?",
    "respuesta": 28
  },
  {
    "id": "blackjack",
    "pregunta": "In blackjack, what number do you aim to reach without going over?",
    "respuesta": 21
  },
  {
    "id": "francesa",
    "pregunta": "Excluding jokers, how many cards are in a standard deck?",
    "respuesta": 52
  },
  {
    "id": "truco",
    "pregunta": "How many cards are in the Spanish deck used to play Truco?",
    "respuesta": 40
  },
  {
    "id": "heptagono",
    "pregunta": "How many sides does a heptagon have?",
    "respuesta": 7
  },
  {
    "id": "dodecagono",
    "pregunta": "How many sides does a dodecagon have?",
    "respuesta": 12
  },
  {
    "id": "decada",
    "pregunta": "How many years are in a decade?",
    "respuesta": 10
  },
  {
    "id": "cuarto",
    "pregunta": "How many minutes are in a quarter of an hour?",
    "respuesta": 15
  },
  {
    "id": "dos-dias",
    "pregunta": "How many hours are in two full days?",
    "respuesta": 48
  },
  {
    "id": "semana",
    "pregunta": "How many days are in a week?",
    "respuesta": 7
  },
  {
    "id": "vuelta",
    "pregunta": "How many degrees are in a full rotation?",
    "respuesta": 360
  },
  {
    "id": "angulo",
    "pregunta": "How many degrees are in a right angle?",
    "respuesta": 90
  },
  {
    "id": "media-vuelta",
    "pregunta": "How many degrees are in half a rotation?",
    "respuesta": 180
  },
  {
    "id": "centimetros",
    "pregunta": "How many centimeters are in a meter?",
    "respuesta": 100
  },
  {
    "id": "kilometro",
    "pregunta": "How many meters are in a kilometer?",
    "respuesta": 1000
  },
  {
    "id": "medio-metro",
    "pregunta": "How many centimeters are in half a meter?",
    "respuesta": 50
  },
  {
    "id": "agua-hierve",
    "pregunta": "At sea level, at how many degrees Celsius does pure water boil?",
    "respuesta": 100
  },
  {
    "id": "agua-hielo",
    "pregunta": "Under normal conditions, at how many degrees Celsius does pure water freeze?",
    "respuesta": 0
  },
  {
    "id": "dia",
    "pregunta": "How many hours are in a conventional day?",
    "respuesta": 24
  },
  {
    "id": "comun",
    "pregunta": "How many days are in a non-leap year?",
    "respuesta": 365
  },
  {
    "id": "bisiesto",
    "pregunta": "How many days are in a leap year?",
    "respuesta": 366
  },
  {
    "id": "meses",
    "pregunta": "How many months are in a year?",
    "respuesta": 12
  },
  {
    "id": "pentagrama",
    "pregunta": "How many lines are on a musical staff?",
    "respuesta": 5
  },
  {
    "id": "byte",
    "pregunta": "How many bits are in a byte?",
    "respuesta": 8
  },
  {
    "id": "milenio",
    "pregunta": "How many years are in a millennium?",
    "respuesta": 1000
  },
  {
    "id": "siglo",
    "pregunta": "How many years are in a century?",
    "respuesta": 100
  },
  {
    "id": "segundos",
    "pregunta": "How many seconds are in a minute?",
    "respuesta": 60
  },
  {
    "id": "cubo",
    "pregunta": "What is three cubed?",
    "respuesta": 27
  },
  {
    "id": "nueve",
    "pregunta": "What is nine times nine?",
    "respuesta": 81
  },
  {
    "id": "potencia",
    "pregunta": "What is two to the tenth power?",
    "respuesta": 1024
  },
  {
    "id": "dados",
    "pregunta": "What is the sum of all the faces of a standard six-sided die?",
    "respuesta": 21
  },
  {
    "id": "balon",
    "pregunta": "How many regulation minutes are in a soccer match, excluding stoppage time and extra time?",
    "respuesta": 90
  },
  {
    "id": "minutos-semana",
    "pregunta": "How many minutes are in seven days?",
    "respuesta": 10080
  }
];

window.NUMERO_VOZ_DATOS_RU=[{"id":"ru-num-1","pregunta":"В каком году началась Вторая мировая война в Европе?","respuesta":1939},{"id":"ru-num-2","pregunta":"В каком году человек впервые полетел в космос?","respuesta":1961},{"id":"ru-num-3","pregunta":"В каком году люди впервые высадились на Луну?","respuesta":1969},{"id":"ru-num-4","pregunta":"В каком году пала Берлинская стена?","respuesta":1989},{"id":"ru-num-5","pregunta":"В каком году началась Первая мировая война?","respuesta":1914},{"id":"ru-num-6","pregunta":"Сколько планет в Солнечной системе?","respuesta":8},{"id":"ru-num-7","pregunta":"Сколько игроков в футбольной команде на поле?","respuesta":11},{"id":"ru-num-8","pregunta":"Сколько игроков одной команды одновременно на баскетбольной площадке?","respuesta":5},{"id":"ru-num-9","pregunta":"Сколько клеток на шахматной доске?","respuesta":64},{"id":"ru-num-10","pregunta":"Сколько клавиш у стандартного современного пианино?","respuesta":88},{"id":"ru-num-11","pregunta":"Сколько струн у классической гитары?","respuesta":6},{"id":"ru-num-12","pregunta":"Сколько фигур у каждого шахматиста в начале игры?","respuesta":16},{"id":"ru-num-13","pregunta":"Сколько карт в стандартной колоде без джокеров?","respuesta":52},{"id":"ru-num-14","pregunta":"Сколько сторон у восьмиугольника?","respuesta":8},{"id":"ru-num-15","pregunta":"Сколько лет в одном десятилетии?","respuesta":10},{"id":"ru-num-16","pregunta":"Сколько минут в четверти часа?","respuesta":15},{"id":"ru-num-17","pregunta":"Сколько часов в двух сутках?","respuesta":48},{"id":"ru-num-18","pregunta":"Сколько секунд в трёх минутах?","respuesta":180},{"id":"ru-num-19","pregunta":"Сколько дней в високосном году?","respuesta":366},{"id":"ru-num-20","pregunta":"Сколько месяцев в году?","respuesta":12},{"id":"ru-num-21","pregunta":"Сколько граммов в одном килограмме?","respuesta":1000},{"id":"ru-num-22","pregunta":"Сколько метров в одном километре?","respuesta":1000},{"id":"ru-num-23","pregunta":"Сколько градусов в прямом угле?","respuesta":90},{"id":"ru-num-24","pregunta":"Сколько градусов в полном обороте?","respuesta":360},{"id":"ru-num-25","pregunta":"Сколько ног у паука?","respuesta":8},{"id":"ru-num-26","pregunta":"Сколько крыльев у бабочки?","respuesta":4},{"id":"ru-num-27","pregunta":"Сколько ног у муравья?","respuesta":6},{"id":"ru-num-28","pregunta":"Сколько океанов принято выделять на Земле?","respuesta":5},{"id":"ru-num-29","pregunta":"Сколько зубов у взрослого человека при полном комплекте?","respuesta":32},{"id":"ru-num-30","pregunta":"Сколько костей в скелете взрослого человека обычно?","respuesta":206},{"id":"ru-num-31","pregunta":"Сколько колец на олимпийском символе?","respuesta":5},{"id":"ru-num-32","pregunta":"Сколько минут в полутора часах?","respuesta":90},{"id":"ru-num-33","pregunta":"Сколько букв в русском алфавите?","respuesta":33},{"id":"ru-num-34","pregunta":"Сколько сторон у шестиугольника?","respuesta":6},{"id":"ru-num-35","pregunta":"Сколько сантиметров в одном метре?","respuesta":100},{"id":"ru-num-36","pregunta":"Сколько секунд в одном часе?","respuesta":3600},{"id":"ru-num-37","pregunta":"Сколько дней в неделе?","respuesta":7},{"id":"ru-num-38","pregunta":"Сколько часов в сутках?","respuesta":24},{"id":"ru-num-39","pregunta":"Сколько нот в диатонической гамме без повторения октавы?","respuesta":7},{"id":"ru-num-40","pregunta":"Сколько полей занимает ладья на шахматной доске в один момент?","respuesta":1}];

/* 22/12/2026: en inglés, preguntas de EE.UU. y fuera las del Río de la Plata y del fútbol. */
(function(){const L=window.NUMERO_VOZ_DATOS_EN;if(!L)return;for(let i=L.length-1;i>=0;i--)if(/Uruguay|Argentin|Tucum|soccer|World Cup|Copa|Mundial|River Plate/i.test(L[i].pregunta))L.splice(i,1);const ya=new Set(L.map(x=>x.pregunta.toLowerCase()));for(const x of [{"id": "usa-1", "pregunta": "In what year did the United States declare independence?", "respuesta": 1776}, {"id": "usa-2", "pregunta": "How many stars are on the US flag?", "respuesta": 50}, {"id": "usa-3", "pregunta": "How many stripes are on the US flag?", "respuesta": 13}, {"id": "usa-4", "pregunta": "How many states are in the United States?", "respuesta": 50}, {"id": "usa-5", "pregunta": "How many original colonies formed the United States?", "respuesta": 13}, {"id": "usa-6", "pregunta": "In what year did Columbus first reach the Americas?", "respuesta": 1492}, {"id": "usa-7", "pregunta": "In what year did the Pilgrims arrive on the Mayflower?", "respuesta": 1620}, {"id": "usa-8", "pregunta": "In what year did the US Civil War begin?", "respuesta": 1861}, {"id": "usa-9", "pregunta": "In what year did the US Civil War end?", "respuesta": 1865}, {"id": "usa-10", "pregunta": "In what year was the US Constitution signed?", "respuesta": 1787}, {"id": "usa-11", "pregunta": "In what year did the attack on Pearl Harbor happen?", "respuesta": 1941}, {"id": "usa-12", "pregunta": "In what year did World War II end?", "respuesta": 1945}, {"id": "usa-13", "pregunta": "In what year was John F. Kennedy elected president?", "respuesta": 1960}, {"id": "usa-14", "pregunta": "In what year did the September 11 attacks happen?", "respuesta": 2001}, {"id": "usa-15", "pregunta": "In what year was Barack Obama first elected president?", "respuesta": 2008}, {"id": "usa-16", "pregunta": "In what year was the Statue of Liberty dedicated?", "respuesta": 1886}, {"id": "usa-17", "pregunta": "In what year did Alaska become a US state?", "respuesta": 1959}, {"id": "usa-18", "pregunta": "In what year did Hawaii become a US state?", "respuesta": 1959}, {"id": "usa-19", "pregunta": "In what year was the first Super Bowl played?", "respuesta": 1967}, {"id": "usa-20", "pregunta": "In what year did the Wright brothers make their first flight?", "respuesta": 1903}, {"id": "usa-21", "pregunta": "In what year did the Titanic sink?", "respuesta": 1912}, {"id": "usa-22", "pregunta": "In what year did the stock market crash that started the Great Depression?", "respuesta": 1929}, {"id": "usa-23", "pregunta": "In what year was the first iPhone released?", "respuesta": 2007}, {"id": "usa-24", "pregunta": "In what year was Facebook founded?", "respuesta": 2004}, {"id": "usa-25", "pregunta": "In what year was YouTube founded?", "respuesta": 2005}, {"id": "usa-26", "pregunta": "In what year did Disneyland open?", "respuesta": 1955}, {"id": "usa-27", "pregunta": "In what year was Google founded?", "respuesta": 1998}, {"id": "usa-28", "pregunta": "In what year did Elvis Presley die?", "respuesta": 1977}, {"id": "usa-29", "pregunta": "In what year did Michael Jackson release Thriller?", "respuesta": 1982}, {"id": "usa-30", "pregunta": "In what year did the Beatles first appear on The Ed Sullivan Show?", "respuesta": 1964}, {"id": "usa-31", "pregunta": "In what year did the Golden Gate Bridge open?", "respuesta": 1937}, {"id": "usa-32", "pregunta": "In what year did Apollo 11 return from the Moon?", "respuesta": 1969}, {"id": "usa-33", "pregunta": "Which number president was George Washington?", "respuesta": 1}, {"id": "usa-34", "pregunta": "Which number president was Abraham Lincoln?", "respuesta": 16}, {"id": "usa-35", "pregunta": "Which number president was Barack Obama?", "respuesta": 44}, {"id": "usa-36", "pregunta": "How many US senators does each state have?", "respuesta": 2}, {"id": "usa-37", "pregunta": "How many US senators are there in total?", "respuesta": 100}, {"id": "usa-38", "pregunta": "How many members are in the US House of Representatives?", "respuesta": 435}, {"id": "usa-39", "pregunta": "How many years is a US presidential term?", "respuesta": 4}, {"id": "usa-40", "pregunta": "How many years is a US senator's term?", "respuesta": 6}, {"id": "usa-41", "pregunta": "How many justices sit on the US Supreme Court?", "respuesta": 9}, {"id": "usa-42", "pregunta": "How many presidents are carved on Mount Rushmore?", "respuesta": 4}, {"id": "usa-43", "pregunta": "How many Great Lakes are there?", "respuesta": 5}, {"id": "usa-44", "pregunta": "How many time zones does the contiguous United States have?", "respuesta": 4}, {"id": "usa-45", "pregunta": "How many points is a touchdown worth?", "respuesta": 6}, {"id": "usa-46", "pregunta": "How many points is a field goal worth?", "respuesta": 3}, {"id": "usa-47", "pregunta": "How many points is a safety worth?", "respuesta": 2}, {"id": "usa-48", "pregunta": "How many players does each NFL team have on the field?", "respuesta": 11}, {"id": "usa-49", "pregunta": "How many quarters are in an NFL game?", "respuesta": 4}, {"id": "usa-50", "pregunta": "How many minutes is one NFL quarter?", "respuesta": 15}, {"id": "usa-51", "pregunta": "How many yards long is an American football field, without the end zones?", "respuesta": 100}, {"id": "usa-52", "pregunta": "How many teams are in the NFL?", "respuesta": 32}, {"id": "usa-53", "pregunta": "How many teams are in the NBA?", "respuesta": 30}, {"id": "usa-54", "pregunta": "How many teams are in Major League Baseball?", "respuesta": 30}, {"id": "usa-55", "pregunta": "How many teams are in the NHL?", "respuesta": 32}, {"id": "usa-56", "pregunta": "How many innings are in a regular baseball game?", "respuesta": 9}, {"id": "usa-57", "pregunta": "How many strikes make an out in baseball?", "respuesta": 3}, {"id": "usa-58", "pregunta": "How many balls make a walk in baseball?", "respuesta": 4}, {"id": "usa-59", "pregunta": "How many outs are in one half-inning of baseball?", "respuesta": 3}, {"id": "usa-60", "pregunta": "How many bases are on a baseball field, counting home plate?", "respuesta": 4}, {"id": "usa-61", "pregunta": "How many feet apart are the bases in Major League Baseball?", "respuesta": 90}, {"id": "usa-62", "pregunta": "How many players does a baseball team have on the field?", "respuesta": 9}, {"id": "usa-63", "pregunta": "How many minutes is one NBA quarter?", "respuesta": 12}, {"id": "usa-64", "pregunta": "How many points is a shot from behind the arc worth in basketball?", "respuesta": 3}, {"id": "usa-65", "pregunta": "How many feet high is a basketball hoop?", "respuesta": 10}, {"id": "usa-66", "pregunta": "How many periods are in an NHL hockey game?", "respuesta": 3}, {"id": "usa-67", "pregunta": "How many players does a hockey team have on the ice, counting the goalie?", "respuesta": 6}, {"id": "usa-68", "pregunta": "How many holes are on a standard golf course?", "respuesta": 18}, {"id": "usa-69", "pregunta": "How many rings are on the Olympic flag?", "respuesta": 5}, {"id": "usa-70", "pregunta": "How many Super Bowls did Tom Brady win?", "respuesta": 7}, {"id": "usa-71", "pregunta": "How many championships did Michael Jordan win with the Chicago Bulls?", "respuesta": 6}, {"id": "usa-72", "pregunta": "What jersey number did Michael Jordan wear with the Bulls?", "respuesta": 23}, {"id": "usa-73", "pregunta": "What jersey number did Kobe Bryant wear at the end of his career?", "respuesta": 24}, {"id": "usa-74", "pregunta": "How many gold medals did Michael Phelps win in his career?", "respuesta": 23}, {"id": "usa-75", "pregunta": "How many miles long is a marathon, rounded down?", "respuesta": 26}, {"id": "usa-76", "pregunta": "How many feet are in a mile?", "respuesta": 5280}, {"id": "usa-77", "pregunta": "How many inches are in a foot?", "respuesta": 12}, {"id": "usa-78", "pregunta": "How many inches are in a yard?", "respuesta": 36}, {"id": "usa-79", "pregunta": "How many feet are in a yard?", "respuesta": 3}, {"id": "usa-80", "pregunta": "How many ounces are in a pound?", "respuesta": 16}, {"id": "usa-81", "pregunta": "How many cups are in a pint?", "respuesta": 2}, {"id": "usa-82", "pregunta": "How many pints are in a quart?", "respuesta": 2}, {"id": "usa-83", "pregunta": "How many quarts are in a gallon?", "respuesta": 4}, {"id": "usa-84", "pregunta": "How many ounces are in a cup?", "respuesta": 8}, {"id": "usa-85", "pregunta": "At how many degrees Fahrenheit does water freeze?", "respuesta": 32}, {"id": "usa-86", "pregunta": "At how many degrees Fahrenheit does water boil?", "respuesta": 212}, {"id": "usa-87", "pregunta": "How many cents are in a dollar?", "respuesta": 100}, {"id": "usa-88", "pregunta": "How many cents is a quarter worth?", "respuesta": 25}, {"id": "usa-89", "pregunta": "How many cents is a dime worth?", "respuesta": 10}, {"id": "usa-90", "pregunta": "How many cents is a nickel worth?", "respuesta": 5}, {"id": "usa-91", "pregunta": "How many quarters make a dollar?", "respuesta": 4}, {"id": "usa-92", "pregunta": "What bill has Benjamin Franklin on it?", "respuesta": 100}, {"id": "usa-93", "pregunta": "What bill has Alexander Hamilton on it?", "respuesta": 10}, {"id": "usa-94", "pregunta": "What bill has Andrew Jackson on it?", "respuesta": 20}, {"id": "usa-95", "pregunta": "What bill has Ulysses S. Grant on it?", "respuesta": 50}, {"id": "usa-96", "pregunta": "How many days are in a leap year?", "respuesta": 366}, {"id": "usa-97", "pregunta": "How many days are in February in a regular year?", "respuesta": 28}, {"id": "usa-98", "pregunta": "How many days are in the month of July?", "respuesta": 31}, {"id": "usa-99", "pregunta": "How many weeks are in a year?", "respuesta": 52}, {"id": "usa-100", "pregunta": "How many hours are in a week?", "respuesta": 168}, {"id": "usa-101", "pregunta": "How many minutes are in a day?", "respuesta": 1440}, {"id": "usa-102", "pregunta": "How many seconds are in an hour?", "respuesta": 3600}, {"id": "usa-103", "pregunta": "How many sides does a pentagon have?", "respuesta": 5}, {"id": "usa-104", "pregunta": "How many sides does a hexagon have?", "respuesta": 6}, {"id": "usa-105", "pregunta": "How many sides does an octagon, like a stop sign, have?", "respuesta": 8}, {"id": "usa-106", "pregunta": "How many degrees are in a right angle?", "respuesta": 90}, {"id": "usa-107", "pregunta": "How many degrees are in a circle?", "respuesta": 360}, {"id": "usa-108", "pregunta": "How many cards are in a deck without jokers?", "respuesta": 52}, {"id": "usa-109", "pregunta": "How many squares are on a chess board?", "respuesta": 64}, {"id": "usa-110", "pregunta": "How many dots are on a pair of dice in total?", "respuesta": 42}, {"id": "usa-111", "pregunta": "How many keys does a standard piano have?", "respuesta": 88}, {"id": "usa-112", "pregunta": "How many strings does a standard guitar have?", "respuesta": 6}, {"id": "usa-113", "pregunta": "How many strings does a violin have?", "respuesta": 4}, {"id": "usa-114", "pregunta": "How many legs does a spider have?", "respuesta": 8}, {"id": "usa-115", "pregunta": "How many legs does an insect have?", "respuesta": 6}, {"id": "usa-116", "pregunta": "How many hearts does an octopus have?", "respuesta": 3}, {"id": "usa-117", "pregunta": "How many teeth does an adult human usually have?", "respuesta": 32}, {"id": "usa-118", "pregunta": "How many bones are in the adult human body?", "respuesta": 206}, {"id": "usa-119", "pregunta": "How many chambers does the human heart have?", "respuesta": 4}, {"id": "usa-120", "pregunta": "How many planets are in our solar system?", "respuesta": 8}, {"id": "usa-121", "pregunta": "How many continents are there?", "respuesta": 7}, {"id": "usa-122", "pregunta": "How many oceans are there on Earth?", "respuesta": 5}, {"id": "usa-123", "pregunta": "How many colors are in a rainbow?", "respuesta": 7}, {"id": "usa-124", "pregunta": "How many letters are in the English alphabet?", "respuesta": 26}, {"id": "usa-125", "pregunta": "How many vowels are in the English alphabet, not counting Y?", "respuesta": 5}, {"id": "usa-126", "pregunta": "How many players are on a volleyball team on the court?", "respuesta": 6}, {"id": "usa-127", "pregunta": "How many dwarfs are in Snow White?", "respuesta": 7}, {"id": "usa-128", "pregunta": "How many Harry Potter books are there?", "respuesta": 7}, {"id": "usa-129", "pregunta": "How many ghosts visit Scrooge in A Christmas Carol, counting Marley?", "respuesta": 4}, {"id": "usa-130", "pregunta": "How many reindeer pull Santa's sleigh, counting Rudolph?", "respuesta": 9}, {"id": "usa-131", "pregunta": "How many candles are on a Hanukkah menorah?", "respuesta": 9}, {"id": "usa-132", "pregunta": "How many days are in the 12 Days of Christmas?", "respuesta": 12}, {"id": "usa-133", "pregunta": "How many seasons did Friends run?", "respuesta": 10}, {"id": "usa-134", "pregunta": "How many seasons did The Office have?", "respuesta": 9}, {"id": "usa-135", "pregunta": "How many Infinity Stones are there in the Marvel movies?", "respuesta": 6}, {"id": "usa-136", "pregunta": "How many Ghostbusters are in the original team?", "respuesta": 4}, {"id": "usa-137", "pregunta": "How many Teenage Mutant Ninja Turtles are there?", "respuesta": 4}, {"id": "usa-138", "pregunta": "How many Jonas Brothers are in the band?", "respuesta": 3}, {"id": "usa-139", "pregunta": "How many members did the Beatles have?", "respuesta": 4}, {"id": "usa-140", "pregunta": "What is the emergency phone number in the United States?", "respuesta": 911}, {"id": "usa-141", "pregunta": "How many digits are in a US ZIP code?", "respuesta": 5}, {"id": "usa-142", "pregunta": "How many digits are in a US phone number, counting the area code?", "respuesta": 10}, {"id": "usa-143", "pregunta": "How many US states start with the letter M?", "respuesta": 8}, {"id": "usa-144", "pregunta": "How many US states start with the word New?", "respuesta": 4}, {"id": "usa-145", "pregunta": "How many US states border the Pacific Ocean, counting Alaska and Hawaii?", "respuesta": 5}, {"id": "usa-146", "pregunta": "How many states touch Canada?", "respuesta": 13}, {"id": "usa-147", "pregunta": "How many states touch Mexico?", "respuesta": 4}, {"id": "usa-148", "pregunta": "How many stories tall is the Empire State Building?", "respuesta": 102}, {"id": "usa-149", "pregunta": "How many feet tall is the Statue of Liberty from heel to torch, rounded?", "respuesta": 151}, {"id": "usa-150", "pregunta": "In what year was Walt Disney World opened in Florida?", "respuesta": 1971}, {"id": "usa-151", "pregunta": "In what year was Mickey Mouse first shown in Steamboat Willie?", "respuesta": 1928}, {"id": "usa-152", "pregunta": "In what year did Hurricane Katrina hit New Orleans?", "respuesta": 2005}, {"id": "usa-153", "pregunta": "In what year did the first Star Wars movie come out?", "respuesta": 1977}, {"id": "usa-154", "pregunta": "In what year did Toy Story come out?", "respuesta": 1995}, {"id": "usa-155", "pregunta": "In what year did Titanic win the Oscar for Best Picture?", "respuesta": 1998}])if(!ya.has(x.pregunta.toLowerCase()))L.push(x);})();
/* 22/12/2026 (Gonzalo): a jugadores de otros países (window.GyaRio, no Uruguay/Argentina) no les salen estas (lo filtra numero-voz.js). */
window.NUMERO_VOZ_RIO=["uruguay-1825","constitucion-1830","argentina-1816","departamentos"];
