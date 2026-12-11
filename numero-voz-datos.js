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
