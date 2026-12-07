/* Idioma de los menús (Español / English). El contenido del juego (frases,
   dichos, palabras de las extensiones) queda en español a propósito.
   No toca el código de cada pantalla: traduce el texto ya dibujado
   (nodos de texto y placeholder/title/aria-label) buscando la frase exacta
   en EN; los números se reemplazan por # para usar la misma traducción
   ("🪙 120 monedas" → "# monedas" → "# coins"). Se elige en
   ⚙️ Más opciones; si nunca se eligió, sale del idioma del celular. */
(function(){
  let idioma="es";
  try{idioma=localStorage.getItem("gya_idioma")||(/^es\b/i.test(navigator.language||"es")?"es":"en");}catch(e){}
  window.GYA_IDIOMA=idioma;

  const EN={
  /* ---- Inicio / menú ---- */
  "Jugar ahora":"Play now","¡Jugar ahora!":"Play now!","Jugar online":"Play online","Jugar con amigos":"Play with friends",
  "Buscá un rival y arrancá ya":"Find a rival and start right away","Compartí y conectá con amigos":"Share and connect with friends",
  "Girá, resolvé y recorré Uruguay y Argentina":"Spin, solve and travel across Uruguay and Argentina","Social":"Social","Tienda":"Shop","Eventos":"Events","EVENTOS":"EVENTS",
  "Torneos":"Tournaments","Torneo":"Tournament","Logros":"Achievements","Mis récords":"My records","Compartir el juego":"Share the game",
  "Pruebas":"Tests","Instalar app en el celular":"Install the app on your phone","Más opciones":"More options","Cerrar":"Close",
  "Volver":"Back","Volver al inicio":"Back to home","Volver al mapa":"Back to map","Salir":"Exit","Continuar":"Continue","CONTINUAR":"CONTINUE",
  "Aceptar":"OK","Cancelar":"Cancel","Entendido":"Got it","Genial":"Great","Vamos":"Let's go","Ahora no":"Not now","Más tarde":"Later",
  "No, gracias":"No, thanks","Compartir":"Share","Comprar":"Buy","Usar":"Use","Enviar":"Send","Responder":"Reply","Revancha":"Rematch",
  "Abandonar":"Quit","Abandonar partida":"Quit match","Entrar":"Enter","Elegí":"Choose","Siguiente →":"Next →","Aviso":"Notice",
  "Jugá más juegos de Girá y Adiviná":"Play more Girá y Adiviná games","Más juegos para descubrir":"More games to discover",
  /* Palabra Secreta en inglés (07/12/2026) */
  
  /* Ahorcado en inglés (07/12/2026) */
  "Ahorcado Rioplatense":"Hangman","La ruleta elige la categoría, vos adiviná la palabra.":"The wheel picks the category, you guess the word.","Palabra":"Word","Puntos":"Points","Mejor":"Best","Jugar":"Play",
  "Siguiente palabra ▶":"Next word ▶","👥 Con un amigo · Por turnos":"👥 With a friend · Turn by turn","👥 Con un amigo · Carrera":"👥 With a friend · Race","El Ahorcado":"Hangman","Girando…":"Spinning…",
  "🎯 ¡Tu turno! Elegí una letra":"🎯 Your turn! Pick a letter","¡La completaste vos! Palabra para vos 🧉":"You completed it! The word is yours 🧉","Palabra Secreta":"Secret Word","PALABRA SECRETA":"SECRET WORD","💡 Tocá \"?\" para ver cómo se juega":"💡 Tap \"?\" to see how to play","🗓️ Del día":"🗓️ Daily","Nivel # · # intentos":"Level # · # tries",
  "Gris: no está o sobra":"Gray: not in the word, or extra","Amarillo: otro lugar":"Yellow: wrong spot","Verde: lugar correcto":"Green: right spot","Raya violeta: hay otra más":"Purple line: there's one more",
  "Borrar":"Delete","👥 Jugar con un amigo":"👥 Play with a friend","🤝 Jugar colaborativo":"🤝 Play co-op","¿Cómo se juega?":"How to play?","Cómo se juega":"How to play","Estadísticas":"Stats",
  "Adiviná la palabra secreta escribiendo palabras completas. Cada nivel tiene menos intentos.":"Guess the secret word by typing full words. Each level has fewer tries.",
  "Verde:":"Green:","Amarillo:":"Yellow:","Gris:":"Gray:","Raya violeta:":"Purple line:","está, pero en otro lugar":"it's in the word, but in another spot","hay otra O más":"there's another O",
  "⭐ Algunos niveles traen retos: repetir una palabra o ⏱ contrarreloj.":"⭐ Some levels bring challenges: repeat a word or ⏱ beat the clock.","⟵ Volver a Extensiones":"⟵ Back to Extensions",
  "Esa palabra no está en el diccionario.":"That word isn't in the dictionary.","Buscando en el diccionario…":"Checking the dictionary…","⏱ ¡Se acabó el tiempo!":"⏱ Time's up!","⏱ ¡Se acabó el tiempo! Perdiste ese intento.":"⏱ Time's up! You lost that try.",
  "Escribí la primera palabra que pensás":"Type the first word you think of","💡 Ya tenés todas las letras en su lugar.":"💡 You already have all the letters in place.","Ver el tablero":"See the board",
  "🗓️ Palabra del día · igual para todos · 6 intentos":"🗓️ Word of the day · same for everyone · 6 tries","🗓️ Palabra del día: hoy es la misma para todos. ¡Suerte!":"🗓️ Word of the day: it's the same for everyone today. Good luck!",
  "📲 Compartir la del día":"📲 Share today's","🤝 Desafiá a otro amigo":"🤝 Challenge another friend","🤝 Desafiá a un amigo con esta palabra":"🤝 Challenge a friend with this word","Otra palabra juntos":"Another word together",
  "¡PALABRA ENCONTRADA!":"WORD FOUND!","¡INTENTOS AGOTADOS!":"OUT OF TRIES!","⚠️ ¡No pierdas la racha!":"⚠️ Don't lose your streak!","Resultado copiado. ¡Compartilo!":"Result copied. Share it!","Elegí un juego:":"Pick a game:","🔍 Buscar juego…":"🔍 Search game…","No hay juegos con ese nombre.":"No games with that name.","🌐 Rival online":"🌐 Online rival","Tutti Frutti, El Rosco, Ahorcado y más":"Tutti Frutti, El Rosco, Hangman and more",
  "Pantallas":"Screens","Jugá en modo TV":"Play in TV mode","Usar modo TV":"Use TV mode",
  "Los juegos se adaptan al formato horizontal para aprovechar mejor la pantalla.":"Games adapt to a horizontal layout to make better use of the screen.",
  "En los juegos que permiten hablar, te recomendamos activar el micrófono. Si preferís escribir, podés usar el teclado adaptado del juego.":"For games with voice input, we recommend turning on the microphone. If you prefer to type, you can use the game's adapted keyboard.",
  "El modo horizontal se activa al abrir un juego.":"Horizontal mode starts when you open a game.",
  "Ranking de amigos":"Friends ranking","Objetivos diarios":"Daily goals","Racha de días jugados":"Days-played streak",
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
  "Jugás solo en tu celular, contra la máquina, avanzando por el Mapa de Uruguay. Elegís 3, 5 o 7 rondas y arrancás al toque.":"You play alone on your phone against the computer, moving across the Map of Uruguay. Choose 3, 5 or 7 rounds and start right away.",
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
  "Vidas infinitas por 24hs":"Unlimited lives for 24h","Vidas infinitas por 30 min":"Unlimited lives for 30 min","Jugá sin límite por un día":"Play without limits for a day","Jugá sin límite un rato":"Play without limits for a while",
  "Jugá todo el día sin límite":"Play all day without limits","Para cuando no tenés monedas":"For when you're out of coins","Sin publicidad":"No ads","Sacá los anuncios para siempre":"Remove ads forever",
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
  "Crear sala":"Create room","Entrar con código":"Join with code","Crear sala o entrar con código":"Create a room or join with a code","Código":"Code","Pasale este código a la otra persona":"Give this code to the other person",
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
  "Encontrá una respuesta en 100 Rioplatenses":"Find an answer in 100 Rioplatenses","Completá un panel de 100 Rioplatenses sin errores":"Complete a 100 Rioplatenses board without mistakes",
  "Completá las tres rondas de 100 Rioplatenses sin errores":"Complete the three 100 Rioplatenses rounds without mistakes","Derrotá a La Campeona y terminá el mapa":"Beat La Campeona and finish the map",
  "Se completa una sola vez":"Can only be completed once","Completá una colección":"Complete a collection","Abrí 1 sobre de colección":"Open 1 collection pack",
  /* ---- Objetivos diarios ---- */
  "Jugá # partidas":"Play # matches","Ganá # partida":"Win # match","Ganá # partidas seguidas":"Win # matches in a row","Comprá # vocal":"Buy # vowel","Girá la rueda # veces":"Spin the wheel # times",
  "Jugá una Rueda de Letras":"Play a Rueda de Letras","Jugá una ronda de Sopa Fugaz":"Play a round of Sopa Fugaz","Jugá una ronda de 100 Rioplatenses":"Play a round of 100 Rioplatenses",
  "Resolvé la Palabra Secreta de hoy":"Solve today's Palabra Secreta","Respondé # letras del Rosco":"Answer # Rosco letters","Reclamar":"Claim",
  "⟵ Extensiones":"⟵ Extensions","Jugar con un amigo 👥":"Play with a friend 👥","Empezar":"Start","Nivel":"Level","Puntos":"Points","Mejor":"Best","Tiempo":"Time","Jugar otra":"Play another"
  };
  /* Extensiones: lobby y records (07/12/2026) */
  Object.assign(EN,{
  "Jugar en la tele":"Play on TV","✦ MÁS JUEGOS, MÁS DESAFÍOS":"✦ MORE GAMES, MORE CHALLENGES","Extensiones":"Extensions","Elegí un juego del universo Girá y Adiviná. Jugá gratis, sin gastar vidas ni monedas.":"Pick a game from the Girá y Adiviná universe. Play free, without spending lives or coins.",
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
  "Jugar con un amigo":"Play with a friend","Crear sala":"Create room","Unirme con código":"Join with a code","CÓDIGO":"CODE","Unirme":"Join","Código":"Code","Cancelar":"Cancel","Revancha":"Rematch","Enviar":"Send","Mensaje":"Message"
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
  "Truco Uruguayo":"Uruguayan Truco","Muestra, flor, envido y truco contra la computadora":"Muestra, flor, envido and truco against the computer",
  "Cada uno con su celular: letra al azar y ¡BASTA!":"Each on their own phone: random letter and STOP!",
  "Armá rompecabezas de dibujos y ciudades":"Build jigsaw puzzles of drawings and cities",
  "Adiviná palabras y subí de nivel: cada vez tenés menos intentos":"Guess words and level up: you get fewer tries each time",
  "Palabras Cruzadas":"Crosswords","Crucigramas con pistas rioplatenses: completá horizontales y verticales":"Crosswords with Rio de la Plata clues: fill in across and down",
  "Línea del tiempo":"Timeline","Ubicá cada hecho de Uruguay, Argentina y el mundo en su año":"Place each event from Uruguay, Argentina and the world in its year",
  "Girá y encajá":"Spin & Fit","Clasificá las fichas que caen y giralas para entrar por el huequito":"Sort the falling tiles and spin them to fit through the gap",
  "No te caigas":"Don't Fall","Sorteá un rival, descubrí las palabras y evitá la caída":"Draw a rival, uncover the words and avoid the fall",
  "Frases en Giro":"Spinning Phrases","Ordená frases entre giros y señuelos":"Put phrases in order between spins and decoys",
  "Memoria en Giro":"Spinning Memory","Encontrá los pares antes de que giren":"Find the pairs before they flip",
  "El Rosco":"El Rosco","Girá, leé la pista y descubrí la palabra":"Spin, read the clue and find the word",
  "Silabario Rioplatense":"Syllable Board","Armá la respuesta con las sílabas del tablero que gira":"Build the answer with the syllables on the spinning board",
  "100 Rioplatenses Dicen":"100 Locals Say","Girá por un tema y descubrí el panel":"Spin for a topic and uncover the board",
  "La ruleta elige la categoría, adiviná la palabra":"The wheel picks the category, you guess the word",
  "Contra Reloj":"Against the Clock","Describí 5 palabras antes de que termine el tiempo · 4+ jugadores":"Describe 5 words before time runs out · 4+ players",
  "Juegos en la tele":"TV games","La tele muestra el juego y respondés desde el celular":"The TV shows the game and you answer from your phone",
  "El Trato Sucio":"The Dirty Deal","Pactos, sospechas y traiciones · prueba contra bots":"Pacts, suspicion and betrayal · test against bots",
  "Impostor":"Impostor","Todos tienen la misma palabra… menos uno":"Everyone has the same word… except one",
  "Mímica rioplatense":"Rioplatense Charades","Actuá sin hablar, tu equipo adivina":"Act without speaking, your team guesses",
  "Canta la Canción":"Sing the Song","Cantá una canción con la palabra antes de que se acabe el tiempo":"Sing a song with the word before time runs out",
  "Sopa Fugaz":"Word Search Rush","Sopa de letras gigante: tableros con forma y contra reloj":"Giant word search: shaped boards against the clock",
  "¿Quién soy?":"Who am I?","Celular en la frente: adiviná la palabra":"Phone on your forehead: guess the word",
  "Bomba":"Bomb","Decí una palabra y pasala antes de que explote":"Say a word and pass it before it explodes",
  "¿Qué número soy?":"What number am I?","Preguntas por voz: da vuelta el celular y acertá en 30 segundos":"Voice questions: flip the phone and get it right in 30 seconds",
  "Rueda de Letras":"Letter Wheel","Completá el crucigrama uniendo letras":"Complete the crossword by joining letters",
  "Duelo de Conocimiento":"Knowledge Duel","Banderas, matemática, famosos y fútbol · Contra BOT u online con micrófono":"Flags, maths, celebrities and soccer · Against a BOT or online with microphone",
  "🔥 Más populares":"🔥 Most popular","Los que más se juegan":"The most played","⚔️ Desafiá a un amigo":"⚔️ Challenge a friend","1 vs 1, cada uno en su celular":"1 vs 1, each on their own phone",
  "🤝 Colaborativos":"🤝 Co-op","Jueguen juntos en el mismo tablero":"Play together on the same board","🏆 Desafíos":"🏆 Challenges","Superá tus récords":"Beat your records",
  "🎉 Juegos de previa":"🎉 Party games","Para jugar en grupo con un solo celular":"To play in a group with a single phone","Todos":"All","🤝 En equipo":"🤝 Team","⚔️ Vs amigo":"⚔️ Vs friend","🎉 Previa":"🎉 Party",
  "❤️ Mis favoritos":"❤️ My favorites","Tocá el corazón de un juego para tenerlo acá":"Tap a game's heart to keep it here","Palabra Secreta":"Secret Word","Ahorcado Rioplatense":"Hangman","Tutti Frutti":"Tutti Frutti"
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
  "¡SOPA COMPLETA!": "WORD SEARCH COMPLETE!",
  "SE ACABÓ EL TIEMPO": "TIME'S UP",
  "Sopa clásica": "Classic word search",
  "Sopa giratoria": "Spinning word search",
  "Encontrá las palabras antes de que se acabe el reloj, pero ojo: cada pocos segundos la sopa gira y las letras se mudan de lugar. Si estás marcando una palabra, la mudanza te espera un ratito.": "Find the words before time runs out. Watch out: every few seconds the board spins and the letters move. If you're selecting a word, the move waits a moment.",
  "¿Cómo querés jugar?": "How do you want to play?",
  "🔎 Sopa clásica": "🔎 Classic word search",
  "🤝 Jugar en equipo": "🤝 Play as a team",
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
  Object.assign(EN,{"No se repiten hasta que salgan las #.":"They won't repeat until all # have appeared.","Jugar con amigos":"Play with friends","¿Contra qué rivales querés jugar?":"Which opponents do you want to play?","No se pudo confirmar esta respuesta en la categoría. Podés apelar para que los jugadores la revisen.":"This answer could not be confirmed in the category. You can appeal for other players to review it."});
  /* Frases que empiezan igual y siguen con un dato. */
  const PREFIJOS=[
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
  const norm=t=>t.replace(/\s+/g," ").trim();
  const MAPA=new Map();for(const k in EN)MAPA.set(norm(k),EN[k]);
  const PREFIJO_RE=/^[\s\p{Extended_Pictographic}️‍]+/u;
  function traducirTexto(t){
    if(idioma!=="en")return null;
    if(!t||!/[A-Za-zÁÉÍÓÚáéíóúÑñ]/.test(t))return null;
    const ini=t.match(/^\s*/)[0],fin=t.match(/\s*$/)[0],n=norm(t);
    let r=MAPA.get(n);
    if(r===undefined){const m=n.match(PREFIJO_RE);if(m){const resto=MAPA.get(n.slice(m[0].length));if(resto!==undefined)r=m[0]+resto;}}
    if(r===undefined&&/\d/.test(n)){const nums=n.match(/\d+(?:[.,]\d+)*/g),plantilla=n.replace(/\d+(?:[.,]\d+)*/g,"#");
      let p=MAPA.get(plantilla);if(p===undefined){const m=plantilla.match(PREFIJO_RE);if(m){const resto=MAPA.get(plantilla.slice(m[0].length));if(resto!==undefined)p=m[0]+resto;}}
      if(p!==undefined){let i=0;r=p.replace(/#/g,()=>nums[i++]||"");}}
    if(r===undefined)for(const [re,rep] of PREFIJOS)if(re.test(n)){r=n.replace(re,rep);break;}
    if(r===undefined&&n.length>12){const trozos=n.split(/(?<=[.!?])\s+/);if(trozos.length>1){let alguno=false;const out=trozos.map(z=>{const m=z.match(/^[\s·—-]*/)[0],cuerpo=z.slice(m.length),x=cuerpo?traducirTexto(cuerpo):null;if(x!==null){alguno=true;return m+x.trim();}return z;});if(alguno)r=out.join(" ");}}
    return r===undefined||r===n?null:ini+r+fin;
  }
  /* 07/12/2026 (Gonzalo): el idioma cambia al instante, sin recargar. Se guarda el texto original en español de
     cada nodo/atributo traducido para poder volver; si el juego cambia el texto, se toma el nuevo como original. */
  const SALTEAR="#frase,.chat-msg,script,style,textarea";
  const ORIG=new Map(),PUESTO=new WeakMap(),ORIG_AT=new Map();
  function ponerTexto(c){const v=c.nodeValue;if(PUESTO.get(c)===v)return;const r=traducirTexto(v);if(r!==null&&r!==v){ORIG.set(c,v);PUESTO.set(c,r);c.nodeValue=r;}else if(ORIG.has(c))ORIG.delete(c);}
  function attrs(el){for(const a of ["placeholder","title","aria-label"])if(el.hasAttribute(a)){const v=el.getAttribute(a),k=el,m=ORIG_AT.get(k)||{};if(m["_"+a]===v)continue;const r=traducirTexto(v);if(r!==null&&r!==v){m[a]=v;m["_"+a]=r;ORIG_AT.set(k,m);el.setAttribute(a,r);}}
    if(el.tagName==="INPUT"&&(el.type==="button"||el.type==="submit")){const m=ORIG_AT.get(el)||{};if(m._value!==el.value){const r=traducirTexto(el.value);if(r!==null){m.value=el.value;m._value=r;ORIG_AT.set(el,m);el.value=r;}}}}
  function recorrer(el){for(let c=el.firstChild;c;c=c.nextSibling){
    if(c.nodeType===3)ponerTexto(c);
    else if(c.nodeType===1&&!c.matches(SALTEAR)){attrs(c);recorrer(c);}}}
  function nodo(n){
    if(idioma!=="en")return;
    if(n.nodeType===3){const p=n.parentElement;if(!p||p.closest(SALTEAR))return;ponerTexto(n);return;}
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
  function activar(){try{document.documentElement.lang="en";}catch(e){}if(!css.isConnected)(document.head||document.documentElement).appendChild(css);
    obs.observe(document.documentElement,OPC);const ir=()=>{bienvenidaEn();if(document.body)nodo(document.body);};
    if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",ir,{once:true});else ir();}
  function desactivar(){obs.disconnect();try{document.documentElement.lang="es";}catch(e){}css.remove();
    for(const [n,v] of ORIG){if(n.isConnected&&PUESTO.get(n)===n.nodeValue)n.nodeValue=v;}ORIG.clear();
    for(const [el,m] of ORIG_AT){for(const a of ["placeholder","title","aria-label"])if(a in m&&el.getAttribute(a)===m["_"+a])el.setAttribute(a,m[a]);if("value" in m&&el.value===m._value)el.value=m.value;}ORIG_AT.clear();
    if(tarjetaEn&&tarjetaEn.isConnected&&imgBienvenida)tarjetaEn.replaceWith(imgBienvenida);tarjetaEn=null;}
  /* Ayudas para textos armados en el código (07/12/2026): gyaT("español","English") elige según el idioma activo en ese momento. */
  window.gyaEn=function(){return window.GYA_IDIOMA==="en";};
  window.gyaT=function(es,en){return window.GYA_IDIOMA==="en"?en:es;};
  window.gyaTexto=function(es){return window.GYA_IDIOMA==="en"&&EN[es]?EN[es]:es;};
  window.gyaCambiarIdioma=function(nuevo){nuevo=nuevo==="en"?"en":"es";try{localStorage.setItem("gya_idioma",nuevo);}catch(e){}
    if(nuevo===idioma)return;idioma=nuevo;window.GYA_IDIOMA=nuevo;if(nuevo==="en")activar();else desactivar();
    try{document.dispatchEvent(new CustomEvent("gya-idioma",{detail:nuevo}));}catch(e){}};
  if(idioma==="en")activar();
})();
