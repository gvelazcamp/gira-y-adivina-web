# Notas / artículos originales. Cada nota: (slug, titulo, descripcion, subtitulo, fecha, html)
J = lambda s, t: f'<a href="/juegos/{s}.html">{t}</a>'
NOTAS = [
("truco-uruguayo-historia-y-reglas",
 "Truco uruguayo: historia, reglas y diferencias con el argentino",
 "Cómo se juega el truco uruguayo, qué son la muestra y las piezas, cómo funciona la flor y en qué se diferencia del truco argentino.",
 "La muestra, las piezas y la flor: lo que lo hace único", "12/12/2026",
 f"""<p>El truco es probablemente el juego de cartas más popular del Río de la Plata. Se juega en boliches, en clubes, en la playa y en cualquier sobremesa larga. Pero aunque uruguayos y argentinos lo llamen igual, no juegan exactamente lo mismo: el truco uruguayo tiene una carta extra en la mesa que cambia toda la estrategia, la <strong>muestra</strong>.</p>
<h2>Un poco de historia</h2><p>El truco llegó al Río de la Plata desde España, donde existían juegos de bazas con nombres parecidos. Con el tiempo cada orilla le fue agregando sus costumbres. En Uruguay se consolidó una versión con muestra y piezas, más cercana a otros juegos españoles de triunfo, mientras que en Argentina se impuso una versión sin muestra. Lo que sí comparten las dos es lo más importante: el engaño, las señas y el arte de cantar en el momento justo.</p>
<h2>El mazo y el reparto</h2><p>Se usa la baraja española de 40 cartas, sin ochos ni nueves. Cada jugador recibe tres cartas y, en el truco uruguayo, se da vuelta una carta más que queda boca arriba sobre el mazo: la muestra. El palo de esa carta pasa a ser el palo más importante de la mano.</p>
<h2>Las piezas: las cartas que mandan</h2><p>Del palo de la muestra, cinco cartas se transforman en <strong>piezas</strong> y pasan a ser las más fuertes del juego, en este orden: el 2, el 4, el 5, el 11 (el perico) y el 10 (la perica). Después de las piezas vienen las cartas fijas conocidas como matas: el ancho de espadas, el ancho de bastos, el siete de espadas y el siete de oro. Recién después siguen los treses, los doses y el resto de las cartas.</p><p>Esto significa que una mano que parece mala puede ser excelente si la muestra acompaña. Un cuatro de copas no vale nada en una mano normal, pero si la muestra es de copas se convierte en una de las cartas más altas. Por eso el primer gesto de cualquier jugador uruguayo es mirar la muestra antes que sus propias cartas.</p>
<h2>La flor y el envido</h2><p>Al principio de cada mano, antes de jugar la primera carta, se pueden cantar el envido o la flor. El envido se gana sumando dos cartas del mismo palo más veinte. La <strong>flor</strong> aparece cuando tenés tres cartas del mismo palo, y en el truco uruguayo las piezas ayudan a formarla: una pieza cuenta como si fuera del palo que necesitás. Cuando alguien canta flor, el envido queda anulado, y la flor puede responderse con contraflor.</p>
<h2>Truco, retruco y vale cuatro</h2><p>La mano se gana ganando dos de las tres bazas. En cualquier momento se puede cantar truco para que la mano valga más puntos; el rival puede aceptar, irse o subir con retruco, y después puede llegar el vale cuatro. Irse a tiempo es tan importante como cantar: perder un punto es mucho mejor que perder cuatro.</p>
<h2>Diferencias con el truco argentino</h2><ul><li><strong>Muestra:</strong> en Uruguay hay muestra y piezas; en el truco argentino más común no existe.</li><li><strong>Orden de las cartas:</strong> en Argentina las cuatro matas son siempre las más fuertes; en Uruguay las piezas están por encima.</li><li><strong>Flor:</strong> en Uruguay es parte central del juego; en Argentina muchas mesas la juegan sin flor.</li><li><strong>Puntos:</strong> en las dos orillas es común jugar a 30 puntos, divididos en malas y buenas.</li></ul>
<h2>Consejos para empezar</h2><p>Mirá la muestra antes que nada, guardá una carta fuerte para la tercera baza cuando puedas y no cantes envido con poco si sospechás que el rival tiene flor. Y sobre todo, jugá muchas manos: el truco se aprende jugando. Podés practicar contra la máquina, 1 contra 1 o en parejas en {J("truco-uruguayo", "Truco Uruguayo online")}.</p>"""),

("palabras-del-lunfardo-rioplatense",
 "25 palabras del lunfardo rioplatense y de dónde vienen",
 "Laburo, guita, bondi, fiaca, gurí, quilombo: el origen de las palabras del lunfardo que usamos todos los días en Uruguay y Argentina.",
 "El italiano, el portugués, el guaraní y el vesre en nuestra forma de hablar", "12/12/2026",
 f"""<p>El lunfardo nació a fines del siglo XIX en los puertos de Montevideo y Buenos Aires, cuando millones de inmigrantes llegaron al Río de la Plata. Italianos, españoles, franceses, africanos y criollos mezclaron sus idiomas en conventillos, cafés y mercados. Muchas de esas palabras pasaron al tango y de ahí a la calle, y hoy las usamos sin pensar de dónde salieron.</p>
<h2>Las que vinieron del italiano</h2><dl>
<dt>Laburo</dt><dd>Trabajo. Del italiano <em>lavoro</em>. De ahí también laburar.</dd>
<dt>Birra</dt><dd>Cerveza. Es directamente la palabra italiana.</dd>
<dt>Fiaca</dt><dd>Pereza, ganas de no hacer nada. Del italiano <em>fiacca</em>, cansancio.</dd>
<dt>Pibe</dt><dd>Chico, muchacho. Se suele relacionar con el genovés <em>pivetto</em>.</dd>
<dt>Mina</dt><dd>Mujer. Viene del lunfardo antiguo y tiene raíces en el italiano popular.</dd>
<dt>Manyar</dt><dd>Comer, y también entender o darse cuenta. Del italiano <em>mangiare</em>.</dd>
<dt>Gamba</dt><dd>Pierna. "Hacer la gamba" es acompañar o ayudar a alguien.</dd>
</dl>
<h2>Las que vinieron de otros idiomas</h2><dl>
<dt>Bondi</dt><dd>Ómnibus. Del portugués de Brasil <em>bonde</em>, como llamaban a los tranvías.</dd>
<dt>Morfar</dt><dd>Comer. Del francés popular <em>morfer</em>.</dd>
<dt>Gurí</dt><dd>Niño, muy usado en Uruguay. Del guaraní.</dd>
<dt>Quilombo</dt><dd>Lío, desorden. De una lengua africana, el kimbundu, donde nombraba un poblado.</dd>
<dt>Che</dt><dd>La interjección más rioplatense de todas. Su origen se discute: hay quienes lo vinculan al guaraní y quienes al valenciano.</dd>
</dl>
<h2>Las del vesre: hablar al revés</h2><p>El vesre (revés, dado vuelta) consiste en invertir las sílabas de una palabra. Empezó como una forma de hablar en clave y quedó para siempre en el habla cotidiana.</p><dl>
<dt>Feca</dt><dd>Café.</dd><dt>Garpar</dt><dd>Pagar.</dd><dt>Telo</dt><dd>Hotel.</dd><dt>Jermu</dt><dd>Mujer.</dd><dt>Dorima</dt><dd>Marido.</dd>
</dl>
<h2>Las nuestras de todos los días</h2><dl>
<dt>Guita</dt><dd>Dinero.</dd><dt>Mango</dt><dd>Un peso. "No tengo un mango" es no tener nada.</dd>
<dt>Chamuyo</dt><dd>Charla para convencer o seducir.</dd><dt>Afanar</dt><dd>Robar.</dd>
<dt>Botija</dt><dd>Niño, en Uruguay.</dd><dt>Trucho</dt><dd>Falso, de mala calidad.</dd>
<dt>Changa</dt><dd>Trabajo corto o informal, una changuita.</dd>
<dt>Bancar</dt><dd>Aguantar o apoyar a alguien: "te banco".</dd>
</dl>
<h2>Una lengua viva</h2><p>El lunfardo no es una pieza de museo: sigue creando palabras y perdiendo otras. Cada generación incorpora términos nuevos y deja de usar algunos que sus abuelos decían todo el tiempo. Jugar con estas palabras es una linda forma de mantenerlas vivas. Muchas de ellas aparecen en {J("rosco", "el Rosco")}, {J("ahorcado", "el Ahorcado")} y {J("palabra-secreta", "Palabra Secreta")}.</p>"""),

("juegos-para-la-previa-con-un-celular",
 "10 juegos para la previa que se juegan con un solo celular",
 "Ideas de juegos para una previa, un cumpleaños o una reunión de amigos que solo necesitan un celular: impostor, mímica, quién soy y más.",
 "Sin cartas, sin tableros, sin instalar nada", "12/12/2026",
 f"""<p>La previa es ese rato antes de salir en el que se junta el grupo, se pone música y se arma la charla. Un buen juego la convierte en el mejor momento de la noche. La ventaja de hoy es que no hace falta llevar cartas ni tableros: con un celular alcanza. Estas son diez ideas que funcionan en grupos de cuatro a quince personas.</p>
<h2>1. El Impostor</h2><p>Todos reciben la misma palabra menos uno, que no sabe cuál es. Por turnos cada uno dice algo relacionado y después se vota quién es el impostor. Funciona muy bien porque obliga a decir pistas ni muy obvias ni muy vagas. Probalo en {J("impostor", "Impostor")}.</p>
<h2>2. Mímica</h2><p>Un clásico que nunca falla. Uno actúa sin hablar y el resto adivina antes de que se termine el tiempo. Mejor en equipos, con un contador de puntos. Está en {J("mimica", "Mímica")}.</p>
<h2>3. ¿Quién soy?</h2><p>Te ponés el celular en la frente con un personaje que no ves, y tus amigos te dan pistas. Es ideal para reírse de las pistas malas. Jugalo en {J("quien-soy", "¿Quién soy?")}.</p>
<h2>4. La Bomba</h2><p>Hay una categoría y una bomba con tiempo oculto. Cada uno dice una palabra y pasa el celular; al que le explota, pierde. Genera tensión y gritos garantizados: {J("bomba", "Bomba")}.</p>
<h2>5. Canta la canción</h2><p>Aparece una palabra y hay que cantar un pedazo de una canción que la tenga. Ideal para grupos con buena memoria musical: {J("canta-la-cancion", "Canta la Canción")}.</p>
<h2>6. 100 Rioplatenses</h2><p>Dos equipos intentan adivinar las respuestas más populares de una encuesta. ¿Qué es lo primero que llevás a la playa? Es como un programa de televisión en el living: {J("100-rioplatenses", "100 Rioplatenses")}.</p>
<h2>7. ¿Qué número soy?</h2><p>Cada uno recibe un número secreto y tiene que describirlo según un tema sin decirlo. Después hay que ordenarse del más bajo al más alto. Es cooperativo y muy divertido: {J("que-numero-soy", "¿Qué número soy?")}.</p>
<h2>8. Tutti Frutti</h2><p>El clásico de las categorías con una letra. Si cada uno tiene su celular, se puede jugar online y el juego corrige solo: {J("tutti-frutti", "Tutti Frutti")}.</p>
<h2>9. Juegos en la tele</h2><p>Si hay una tele inteligente, se puede proyectar el juego y usar los celulares como mandos. Así todos ven la pantalla grande: {J("juegos-en-la-tele", "Juegos en la tele")}.</p>
<h2>10. Truco en parejas</h2><p>Para el final de la noche, nada mejor que unas manos de truco. Si no hay mazo a mano, se puede jugar en el celular: {J("truco-uruguayo", "Truco Uruguayo")}.</p>
<h2>Consejos para que salga bien</h2><ul><li>Elegí juegos cortos: mejor varias rondas de cinco minutos que una de media hora.</li><li>Armá equipos mezclando gente que no se conoce mucho.</li><li>Poné una prenda simpática para el que pierde, nada que incomode.</li><li>Cargá el celular antes: la pantalla encendida gasta batería.</li></ul>"""),

("candombe-y-carnaval-uruguayo",
 "Candombe y carnaval uruguayo: tambores, llamadas y murgas",
 "Qué es el candombe, cuáles son sus tambores, qué son las Llamadas y cómo es el carnaval uruguayo, uno de los más largos del mundo.",
 "La fiesta más larga del año en Uruguay", "12/12/2026",
 """<p>Si hay un sonido que identifica a Montevideo es el de los tambores de candombe resonando en las calles de Barrio Sur y Palermo. Y si hay una fiesta que define el verano uruguayo es el carnaval, que dura más de un mes y llena los barrios de escenarios populares. Las dos cosas están unidas, pero no son lo mismo.</p>
<h2>Qué es el candombe</h2><p>El candombe es una expresión musical y cultural de origen africano, creada por los descendientes de las personas esclavizadas que llegaron al Río de la Plata. Durante generaciones se mantuvo vivo en los barrios montevideanos, sobre todo en los conventillos de Barrio Sur y Palermo, y con el tiempo pasó a ser un símbolo de todo el país. En 2009 la UNESCO lo inscribió en la Lista del Patrimonio Cultural Inmaterial de la Humanidad.</p>
<h2>Los tres tambores</h2><p>Una cuerda de candombe se forma con tres tipos de tambor, cada uno con su papel:</p><ul><li><strong>Chico:</strong> el más agudo, marca un ritmo constante y rápido.</li><li><strong>Repique:</strong> el que improvisa y dialoga con los demás.</li><li><strong>Piano:</strong> el más grave, da la base y el peso.</li></ul><p>Los tambores se tocan con una mano y un palo, y se afinan con el calor del fuego, una imagen típica antes de cada salida.</p>
<h2>Las Llamadas</h2><p>Las llamadas son los recorridos que hacen las comparsas tocando por las calles del barrio. El momento más importante es el Desfile de Llamadas, que se hace cada año en febrero por las calles de Barrio Sur y Palermo. Allí desfilan las comparsas con sus cuerdas de tambores, bailarines, banderas y personajes tradicionales como la mama vieja, el gramillero y el escobero.</p>
<h2>El carnaval más largo</h2><p>El carnaval uruguayo se extiende por unos cuarenta días entre enero y marzo, y suele presentarse como el más largo del mundo. Además del desfile inaugural por la avenida 18 de Julio, su corazón son los tablados, escenarios barriales donde se presentan los conjuntos, y el concurso oficial en el Teatro de Verano.</p>
<h2>La murga</h2><p>La murga es el género más característico del carnaval uruguayo: un coro de voces acompañado por bombo, platillos y redoblante, con letras que critican y se ríen de la actualidad. Un espectáculo de murga tiene una estructura clásica: la presentación o saludo, el popurrí o los cuplés con los temas del año, y la retirada, la despedida emotiva. Además de murgas compiten parodistas, humoristas, revistas y sociedades de negros y lubolos.</p>
<h2>Para jugar y aprender</h2><p>Muchas palabras del candombe y del carnaval, como repique, tablado o retirada, aparecen en los juegos de palabras de Girá y Adiviná. Una forma divertida de repasarlas es <a href="/juegos/rosco.html">el Rosco</a> o <a href="/juegos/sopa-fugaz.html">la Sopa Fugaz</a>.</p>"""),

("como-ganar-al-ahorcado",
 "Cómo ganar al ahorcado: las letras más frecuentes del español",
 "Estrategias para ganar al ahorcado en español: qué letras probar primero, cómo leer la palabra y errores comunes.",
 "Un poco de estadística para no quedar colgado", "12/12/2026",
 f"""<p>El ahorcado parece un juego de suerte, pero tiene mucho de estrategia. Elegir bien las primeras letras puede ser la diferencia entre adivinar con margen o terminar con el muñeco completo. La clave está en algo que los lingüistas estudian hace tiempo: no todas las letras aparecen con la misma frecuencia.</p>
<h2>Las letras más comunes</h2><p>En los textos en español, las letras que más se repiten suelen ser la <strong>E</strong> y la <strong>A</strong>, seguidas por la O, la S, la R, la N, la I, la D, la L y la C. Las menos frecuentes son la K, la W, la X, la Ñ y la Z. Por eso empezar por las vocales casi siempre es buena idea: una E o una A bien colocadas revelan la forma de la palabra.</p>
<h2>Un orden recomendado</h2><ol><li>Primero las vocales: E, A, O. Después la I y la U si hace falta.</li><li>Seguí con las consonantes más usadas: S, R, N, L, D.</li><li>Recién después probá C, T, M, P y B.</li><li>Dejá para el final las raras, salvo que la palabra te las pida.</li></ol>
<h2>Mirá la forma de la palabra</h2><p>Una vez que tenés algunas letras, la estructura habla. En español, las palabras que terminan en dos casilleros con una A al final muchas veces terminan en -DA, -TA o -RA. Si la palabra termina en S, puede ser un plural. Si ves QU, seguro sigue una E o una I. Si hay una R entre vocales, probablemente sea un verbo o un sustantivo largo.</p>
<h2>Usá la categoría</h2><p>Si el juego te dice la categoría, aprovechala. No es lo mismo adivinar una comida que un animal o un lugar. En un juego rioplatense, si la categoría es comidas, pensá en chivito, milanesa o asado antes que en palabras raras.</p>
<h2>Errores comunes</h2><ul><li>Arrancar con consonantes raras porque "suenan" a la palabra.</li><li>Repetir intentos parecidos sin mirar las casillas.</li><li>Arriesgar la palabra entera demasiado pronto.</li><li>Olvidarse de las tildes: en muchos juegos la Á cuenta como A.</li></ul>
<h2>A practicar</h2><p>Como todo, el ahorcado mejora con la práctica. Probá estas ideas en {J("ahorcado", "el Ahorcado rioplatense")}, donde antes de cada palabra girás una ruleta que decide la categoría y los puntos. Si te gustan los desafíos de letras, también podés jugar {J("palabra-secreta", "Palabra Secreta")}, donde tenés seis intentos para adivinar una palabra de cinco letras.</p>"""),

("juegos-de-palabras-para-chicos",
 "Juegos de palabras para chicos: por qué ayudan a aprender",
 "Beneficios de los juegos de palabras para niños y adolescentes: vocabulario, ortografía y lectura. Ideas para usar en casa y en clase.",
 "Vocabulario, ortografía y memoria jugando", "12/12/2026",
 f"""<p>Los juegos de palabras están entre las herramientas más simples y efectivas para que los chicos aprendan sin sentir que están estudiando. Una sopa de letras, un rosco o un ahorcado ejercitan habilidades que después aparecen en la lectura, la escritura y la conversación.</p>
<h2>Qué se aprende jugando</h2><ul><li><strong>Vocabulario:</strong> cada definición nueva es una palabra que se suma.</li><li><strong>Ortografía:</strong> para completar una palabra hay que escribirla bien, letra por letra.</li><li><strong>Comprensión lectora:</strong> entender una definición rápido es leer con atención.</li><li><strong>Memoria y atención:</strong> recordar letras usadas o palabras encontradas entrena la concentración.</li><li><strong>Tolerancia a la frustración:</strong> perder una ronda y volver a intentar es parte del juego.</li></ul>
<h2>Ideas según la edad</h2><p><strong>De 6 a 8 años:</strong> sopas de letras cortas y juegos de sílabas, donde formar palabras simples ya es un logro. El {J("silabario", "Silabario")} sirve para esto.</p><p><strong>De 9 a 12 años:</strong> ahorcado con categorías, crucigramas sencillos y juegos de adivinar con pistas. Probá {J("palabras-cruzadas", "Palabras Cruzadas")} o {J("ahorcado", "el Ahorcado")}.</p><p><strong>Adolescentes:</strong> el rosco, que exige vocabulario amplio, o juegos de palabras ocultas como {J("palabra-secreta", "Palabra Secreta")}.</p>
<h2>En clase</h2><p>Muchos docentes usan juegos de palabras como cierre de una clase o para repasar un tema. Proyectar un juego en el pizarrón digital o en la tele y que los grupos compitan genera participación incluso en los alumnos más callados. Los juegos con palabras del lugar, como las del español rioplatense, además ayudan a valorar la forma de hablar propia.</p>
<h2>Algunos consejos</h2><ul><li>Elegí la dificultad justa: si es muy fácil aburre, si es muy difícil frustra.</li><li>Jugá con ellos y comentá las palabras nuevas que aparecen.</li><li>Poné límites de tiempo de pantalla: unos minutos por día alcanzan.</li><li>Celebrá el esfuerzo, no solo el resultado.</li></ul>
<h2>Jugar juntos</h2><p>El mejor juego de palabras es el que se juega acompañado. Una partida en familia, en la tele o con el celular en la mesa, convierte el aprendizaje en un momento compartido. En <a href="/juegos/">Girá y Adiviná</a> hay más de veinte juegos gratis para elegir según la edad y las ganas.</p>"""),
]
