/* Impostor: se pasan el celular y cada uno ve su palabra en secreto;
   todos tienen la misma menos el impostor. En ronda, cada uno dice una
   palabra relacionada; después votan. Si atrapan al impostor, él tiene
   una última chance: adivinar la palabra. Puntos por ronda: civiles +1 si
   atrapan al impostor (y no adivina); impostor +2 si se salva o adivina.
   Pantalla completa sin apagarse (PantallaFija). Datos en gya_impostor;
   Vistas evita repetir palabras entre días. */
const Impostor=(()=>{
  const CLAVE="gya_impostor",MIN=3,MAX=12;
  let raiz=null,cant=4,nombres=[],cantImp=1,catId="mezcla",partidas=0;
  let ronda=null,puntos={};
  function cargar(){try{const d=JSON.parse(localStorage.getItem(CLAVE));if(d&&typeof d==="object"){cant=Math.min(MAX,Math.max(MIN,Number(d.cant)||4));nombres=Array.isArray(d.nombres)?d.nombres.map(String):[];cantImp=d.cantImp===2?2:1;catId=d.catId||"mezcla";partidas=Number(d.partidas)||0;}}catch(e){}}
  function guardar(){try{localStorage.setItem(CLAVE,JSON.stringify({cant,nombres,cantImp,catId,partidas}));}catch(e){}}
  cargar();
  const q=id=>raiz.querySelector("#"+id);
  const esc=t=>String(t).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[c]);
  const cats=()=>window.IMPOSTOR_CATEGORIAS||[];
  const nombre=i=>(nombres[i]||"").trim()||itT("Jugador ")+(i+1);
  function sonar(f,d,t,v){if(typeof bip==="function")bip(f,d,t,v);}
  /* Dibujos en assets/impostor/ (hoja hecha con ChatGPT, recortada en 9). */
  const ARTE=["logo","pasar","carta_dorso","carta_palabra","carta_impostor","ronda","votar","atrapado","gano_impostor"];
  const src=n=>"assets/impostor/"+n+".webp";
  /* Tarjetas de categorías (assets/impostor/cat_<id>.webp, 22/10/2026): nombre corto en la franja de abajo. */
  const CORTO_ES={lugares:"Lugares",comidas:"Comidas",deportes:"Deportes",transporte:"Transportes",ropa:"Ropa",situaciones:"Momentos"},CORTO_EN={lugares:"Places",comidas:"Food",deportes:"Sports",transporte:"Transport",ropa:"Clothes",situaciones:"Moments"};
  const tarjeta=(id,nom)=>`<button type="button" class="imp-tarjeta${id===catId?" ultima":""}" data-cat="${id}" style="background-image:url(${src("cat_"+id)})"><span>${esc(nom)}</span></button>`;
  const img=n=>`<img class="imp-arte imp-a-${n}" src="${src(n)}" alt="" draggable="false">`;


  // Modo experimental: solo el administrador autenticado; no se usa el apodo.
  /* 15/12/2026 (Gonzalo): Impostor Trivia y el menú de modalidades, publicados para todos (antes solo Gonzalo). Las preguntas están en español: en inglés/ruso sigue el clásico. */
  const esPrueba=()=>true;
  const TRIVIA_CLAVE="gya_impostor_trivia_best",TIEMPO_TRIVIA=15;
  let trivia=null,triviaTimer=null;
  // [categoría, pregunta, tres elementos del grupo y el intruso, explicación]
  const preguntasTrivia=[
    ["Fútbol","¿Quién no ganó el Mundial de mayores entre 2002 y 2022?",["Lionel Messi","Andrea Pirlo","Ronaldinho","Cristiano Ronaldo"],"Cristiano Ronaldo no ganó ninguna de esas ediciones."],
    ["Fútbol","¿Quién no fue campeón del Mundial de 2022?",["Lionel Messi","Ángel Di María","Leandro Paredes","Kylian Mbappé"],"Mbappé fue subcampeón con Francia en 2022."],
    ["Fútbol","¿Cuál no es una selección sudamericana?",["Uruguay","Brasil","Argentina","Portugal"],"Portugal pertenece a Europa."],
    ["Fútbol","¿Cuál no es un club italiano?",["Juventus","Milan","Inter","Liverpool"],"Liverpool es un club inglés."],
    ["Fútbol","¿Cuál no es un club uruguayo?",["Peñarol","Nacional","Defensor Sporting","Boca Juniors"],"Boca Juniors es de Argentina."],
    ["Fútbol","¿Quién no fue campeón del Mundial de 2010?",["Xavi","Iniesta","Iker Casillas","Arjen Robben"],"Robben fue subcampeón con Países Bajos."],
    ["Anime","¿Quién no pertenece a Dragon Ball?",["Goku","Vegeta","Piccolo","Naruto"],"Naruto pertenece a su propia serie."],
    ["Anime","¿Quién no pertenece a Pokémon?",["Pikachu","Charmander","Bulbasaur","Agumon"],"Agumon es un Digimon."],
    ["Anime","¿Quién no pertenece al equipo 7 original de Naruto?",["Naruto","Sasuke","Sakura","Gaara"],"Gaara es de la Aldea de la Arena."],
    ["Anime","¿Quién no es un saiyajin?",["Goku","Vegeta","Raditz","Krillin"],"Krillin es humano."],
    ["Dibujos animados","¿Quién no pertenece a Los Simpson?",["Homero","Marge","Bart","Bob Esponja"],"Bob Esponja vive en Fondo de Bikini."],
    ["Dibujos animados","¿Quién no vive en Fondo de Bikini?",["Patricio","Calamardo","Bob Esponja","Garfield"],"Garfield es de otra serie."],
    ["Dibujos animados","¿Quién no es un personaje de Mickey Mouse?",["Minnie","Goofy","Pluto","Tom"],"Tom es el gato de Tom y Jerry."],
    ["Dibujos animados","¿Quién no forma parte de Mystery Inc.?",["Scooby-Doo","Shaggy","Velma","Bugs Bunny"],"Bugs Bunny pertenece a Looney Tunes."],
    ["Cine","¿Quién no pertenece a Harry Potter?",["Hermione","Ron","Dumbledore","Frodo"],"Frodo pertenece a El Señor de los Anillos."],
    ["Cine","¿Cuál no es una película de Pixar?",["Toy Story","Cars","Buscando a Nemo","Shrek"],"Shrek es de DreamWorks."],
    ["Cine","¿Quién no pertenece a Star Wars?",["Luke Skywalker","Leia Organa","Han Solo","Indiana Jones"],"Indiana Jones pertenece a otra saga."],
    ["Cine","¿Quién no fue integrante de los Vengadores originales de la película de 2012?",["Iron Man","Thor","Hulk","Spider-Man"],"Spider-Man no integró el equipo de esa película."],
    ["Música","¿Quién no fue integrante de los Beatles?",["John Lennon","Paul McCartney","Ringo Starr","Freddie Mercury"],"Freddie Mercury fue cantante de Queen."],
    ["Música","¿Cuál no es un instrumento de cuerda?",["Guitarra","Violín","Arpa","Trompeta"],"La trompeta es de viento."],
    ["Música","¿Cuál no es una nota musical?",["Do","Fa","Sol","Jazz"],"Jazz es un género musical."],
    ["Geografía","¿Cuál no es un país?",["Uruguay","Chile","Perú","Montevideo"],"Montevideo es una ciudad."],
    ["Geografía","¿Cuál no está en América del Sur?",["Buenos Aires","Lima","Santiago","Madrid"],"Madrid está en España."],
    ["Geografía","¿Cuál no es un océano?",["Atlántico","Pacífico","Índico","Sahara"],"El Sahara es un desierto."],
    ["Geografía","¿Cuál no limita con Uruguay?",["Argentina","Brasil","Río de la Plata","Chile"],"Chile no tiene frontera con Uruguay."],
    ["Cultura general","¿Cuál no es un planeta?",["Marte","Venus","Júpiter","Luna"],"La Luna es un satélite natural."],
    ["Cultura general","¿Cuál no es un mamífero?",["Delfín","Elefante","Murciélago","Pingüino"],"El pingüino es un ave."],
    ["Cultura general","¿Cuál no es un número primo?",["2","3","7","9"],"9 es divisible entre 3."],
    ["Cultura general","¿Cuál no es un metal?",["Oro","Hierro","Cobre","Madera"],"La madera es un material orgánico."],
    ["Cultura general","¿Cuál no es una estación del año?",["Verano","Invierno","Primavera","Lunes"],"Lunes es un día de la semana."],
    ["Cultura general","¿Cuál no es un deporte olímpico de verano en París 2024?",["Natación","Atletismo","Judo","Ajedrez"],"El ajedrez no integró el programa de París 2024."],
    ["Cultura general","¿Cuál no es un insecto?",["Mariposa","Hormiga","Abeja","Araña"],"La araña es un arácnido."]
  ];
  // Cada grupo aporta cuatro preguntas con distractores diferentes; se evita repetir el enunciado durante una partida.
  const gruposTrivia=[["Fútbol","¿Cuál no es un club español?",["Real Madrid","Barcelona","Atlético de Madrid","Valencia"],["Bayern Múnich","Ajax","Inter","Arsenal"]],["Fútbol","¿Cuál no es un club inglés?",["Manchester United","Liverpool","Chelsea","Arsenal"],["Napoli","Porto","Benfica","Juventus"]],["Fútbol","¿Cuál no es un club argentino?",["River Plate","Boca Juniors","Racing","Independiente"],["Peñarol","Nacional","Flamengo","Palmeiras"]],["Fútbol","¿Cuál no es un club brasileño?",["Flamengo","Palmeiras","Santos","Corinthians"],["River Plate","Colo-Colo","Peñarol","Alianza Lima"]],["Fútbol","¿Qué selección no pertenece a la UEFA?",["España","Italia","Alemania","Francia"],["Uruguay","Argentina","Brasil","Chile"]],["Fútbol","¿Quién no fue campeón del Mundial 2002 con Brasil?",["Ronaldo Nazário","Ronaldinho","Rivaldo","Cafu"],["Zinedine Zidane","David Beckham","Oliver Kahn","Luis Figo"]],["Fútbol","¿Quién no fue campeón del Mundial 2006 con Italia?",["Andrea Pirlo","Gianluigi Buffon","Fabio Cannavaro","Francesco Totti"],["Thierry Henry","Michael Ballack","Luis Figo","Wayne Rooney"]],["Fútbol","¿Quién no fue campeón del Mundial 2014 con Alemania?",["Manuel Neuer","Thomas Müller","Mario Götze","Miroslav Klose"],["Lionel Messi","Neymar","Arjen Robben","James Rodríguez"]],["Fútbol","¿Quién no fue campeón del Mundial 2018 con Francia?",["Kylian Mbappé","Antoine Griezmann","Paul Pogba","Hugo Lloris"],["Luka Modrić","Harry Kane","Eden Hazard","Lionel Messi"]],["Anime","¿Quién no es un personaje de One Piece?",["Luffy","Zoro","Nami","Sanji"],["Goku","Naruto","Ichigo","Saitama"]],["Anime","¿Quién no pertenece a Sailor Moon?",["Usagi","Ami","Rei","Makoto"],["Ash Ketchum","Vegeta","Inuyasha","Tanjiro"]],["Anime","¿Quién no aparece en Death Note?",["Light Yagami","L","Ryuk","Misa Amane"],["Naruto","Goku","Edward Elric","Luffy"]],["Anime","¿Quién no pertenece a Demon Slayer?",["Tanjiro","Nezuko","Zenitsu","Inosuke"],["Sasuke","Killua","Vegeta","Sanji"]],["Anime","¿Quién no pertenece a My Hero Academia?",["Deku","Bakugo","Todoroki","All Might"],["Goku","Luffy","Naruto","Levi Ackerman"]],["Anime","¿Quién no pertenece a Hunter × Hunter?",["Gon","Killua","Kurapika","Leorio"],["Piccolo","Gaara","Zoro","Saitama"]],["Anime","¿Quién no pertenece a Attack on Titan?",["Eren","Mikasa","Armin","Levi"],["Ash Ketchum","Goku","Inosuke","Light Yagami"]],["Anime","¿Cuál no es un Pokémon de tipo fuego en primera generación?",["Charmander","Vulpix","Growlithe","Ponyta"],["Squirtle","Bulbasaur","Pikachu","Oddish"]],["Dibujos animados","¿Quién no pertenece a Looney Tunes?",["Bugs Bunny","Pato Lucas","Piolín","Silvestre"],["Homero Simpson","Bob Esponja","Garfield","Snoopy"]],["Dibujos animados","¿Quién no pertenece a la familia Simpson?",["Homero","Marge","Lisa","Maggie"],["Peter Griffin","Stan Smith","Fred Flintstone","George Jetson"]],["Dibujos animados","¿Quién no pertenece a Hora de Aventura?",["Finn","Jake","Marceline","Dulce Princesa"],["Mickey","Garfield","Piolín","Popeye"]],["Dibujos animados","¿Quién no pertenece a Avatar: La leyenda de Aang?",["Aang","Katara","Sokka","Toph"],["Goku","Sonic","Homero","Shrek"]],["Dibujos animados","¿Quién no pertenece a Los Picapiedra?",["Pedro","Vilma","Pablo","Betty"],["Bob Esponja","Garfield","Snoopy","Pato Lucas"]],["Dibujos animados","¿Quién no pertenece a Peanuts?",["Charlie Brown","Snoopy","Lucy","Linus"],["Garfield","Mickey","Donald","Tom"]],["Dibujos animados","¿Quién no pertenece a Las Chicas Superpoderosas?",["Bombón","Burbuja","Bellota","Profesor Utonio"],["Patricio","Homero","Popeye","Bugs Bunny"]],["Dibujos animados","¿Quién no pertenece a Futurama?",["Fry","Leela","Bender","Profesor Farnsworth"],["Snoopy","Garfield","Mickey","Scooby-Doo"]],["Cine","¿Cuál no es una película de la saga Harry Potter?",["La piedra filosofal","La cámara secreta","El prisionero de Azkaban","El cáliz de fuego"],["El hobbit","Jurassic Park","Titanic","Gladiador"]],["Cine","¿Quién no es un personaje de El Señor de los Anillos?",["Frodo","Sam","Gandalf","Aragorn"],["Harry Potter","Luke Skywalker","Indiana Jones","Jack Sparrow"]],["Cine","¿Quién no es un personaje de Toy Story?",["Woody","Buzz Lightyear","Jessie","Rex"],["Shrek","Simba","Elsa","Po"]],["Cine","¿Quién no es un personaje de Shrek?",["Shrek","Fiona","Burro","Gato con Botas"],["Buzz Lightyear","Simba","Nemo","Wall-E"]],["Cine","¿Cuál no fue dirigida por Steven Spielberg?",["Tiburón","E.T.","Jurassic Park","La lista de Schindler"],["Titanic","Avatar","Gladiador","El Padrino"]],["Cine","¿Quién no pertenece a la película El Rey León de 1994?",["Simba","Nala","Mufasa","Scar"],["Shrek","Woody","Nemo","Elsa"]],["Cine","¿Quién no es un personaje de Buscando a Nemo?",["Nemo","Marlin","Dory","Gill"],["Woody","Shrek","Simba","Elsa"]],["Música","¿Quién no fue integrante de Queen?",["Freddie Mercury","Brian May","Roger Taylor","John Deacon"],["John Lennon","David Bowie","Elton John","Sting"]],["Música","¿Quién no fue integrante de los Beatles?",["John Lennon","Paul McCartney","George Harrison","Ringo Starr"],["Mick Jagger","Freddie Mercury","Elton John","Eric Clapton"]],["Música","¿Cuál no es un instrumento de percusión?",["Tambor","Bongó","Maracas","Xilófono"],["Violín","Flauta","Clarinete","Arpa"]],["Música","¿Cuál no es un instrumento de viento?",["Trompeta","Flauta","Saxofón","Clarinete"],["Guitarra","Violín","Arpa","Contrabajo"]],["Música","¿Cuál no es un álbum de estudio de los Beatles?",["Abbey Road","Revolver","Rubber Soul","Let It Be"],["Thriller","The Wall","Nevermind","Back in Black"]],["Música","¿Cuál no es un género musical?",["Jazz","Rock","Tango","Salsa"],["Violín","Trompeta","Partitura","Micrófono"]],["Música","¿Quién no es un compositor de música clásica?",["Mozart","Beethoven","Bach","Chopin"],["Lionel Messi","Albert Einstein","Charles Darwin","Pablo Picasso"]],["Música","¿Cuál no es una nota musical en solfeo?",["Do","Re","Mi","Fa"],["Rock","Jazz","Tango","Salsa"]],["Geografía","¿Cuál no es un país europeo?",["España","Portugal","Italia","Francia"],["Uruguay","Perú","Japón","Egipto"]],["Geografía","¿Cuál no es un país asiático?",["Japón","China","India","Tailandia"],["Argentina","Chile","Italia","Canadá"]],["Geografía","¿Cuál no es un país africano?",["Egipto","Kenia","Marruecos","Senegal"],["México","India","España","Nueva Zelanda"]],["Geografía","¿Cuál no es un país de América del Sur?",["Uruguay","Argentina","Brasil","Paraguay"],["Canadá","México","España","Japón"]],["Geografía","¿Cuál no es una capital nacional?",["Montevideo","Lima","Santiago","Bogotá"],["Punta del Este","Mar del Plata","Barcelona","Florianópolis"]],["Geografía","¿Cuál no es una ciudad uruguaya?",["Salto","Paysandú","Maldonado","Rivera"],["Rosario","Córdoba","Asunción","Lima"]],["Geografía","¿Cuál no es un departamento de Uruguay?",["Artigas","Canelones","Colonia","Rocha"],["Córdoba","Misiones","Mendoza","Santa Fe"]],["Geografía","¿Cuál no es un río?",["Amazonas","Nilo","Paraná","Danubio"],["Sahara","Everest","Andes","Atlántico"]],["Geografía","¿Cuál no es una cordillera?",["Andes","Alpes","Himalaya","Pirineos"],["Nilo","Amazonas","Pacífico","Sahara"]],["Cultura general","¿Cuál no es un mes del año?",["Enero","Febrero","Marzo","Abril"],["Lunes","Martes","Verano","Invierno"]],["Cultura general","¿Cuál no es un día de la semana?",["Lunes","Martes","Miércoles","Jueves"],["Enero","Marzo","Abril","Agosto"]],["Cultura general","¿Cuál no es una figura geométrica plana?",["Triángulo","Cuadrado","Círculo","Rectángulo"],["Esfera","Cubo","Cilindro","Cono"]],["Cultura general","¿Cuál no es una unidad de longitud?",["Metro","Kilómetro","Centímetro","Milímetro"],["Litro","Kilogramo","Segundo","Grado Celsius"]],["Cultura general","¿Cuál no es una unidad de tiempo?",["Segundo","Minuto","Hora","Día"],["Metro","Litro","Gramo","Kilómetro"]],["Cultura general","¿Cuál no es un número par?",["2","8","14","20"],["3","7","11","19"]],["Cultura general","¿Cuál no es un número primo?",["2","5","11","17"],["4","9","15","21"]],["Cultura general","¿Cuál no es una pieza del ajedrez tradicional?",["Rey","Dama","Torre","Alfil"],["Joker","Dominó","Dado","Ficha de póquer"]],["Animales","¿Cuál no es un mamífero?",["Elefante","Delfín","Jirafa","Murciélago"],["Pingüino","Cocodrilo","Tiburón","Águila"]],["Animales","¿Cuál no es un ave?",["Águila","Paloma","Pingüino","Avestruz"],["Delfín","León","Iguana","Tortuga"]],["Animales","¿Cuál no es un reptil?",["Cocodrilo","Iguana","Serpiente","Tortuga"],["Rana","Sapo","Águila","Delfín"]],["Animales","¿Cuál no es un insecto?",["Abeja","Mariposa","Hormiga","Libélula"],["Araña","Escorpión","Caracol","Cangrejo"]],["Animales","¿Cuál no es un felino?",["León","Tigre","Jaguar","Leopardo"],["Lobo","Zorro","Oso","Elefante"]],["Animales","¿Cuál no es un cánido?",["Lobo","Zorro","Coyote","Chacal"],["Tigre","León","Puma","Jaguar"]],["Animales","¿Cuál no es un molusco?",["Pulpo","Calamar","Caracol","Mejillón"],["Cangrejo","Langosta marina","Estrella de mar","Medusa"]],["Animales","¿Cuál no es un crustáceo?",["Cangrejo","Camarón","Langosta marina","Krill"],["Pulpo","Calamar","Caracol","Medusa"]],["Ciencia","¿Cuál no es un planeta del sistema solar?",["Mercurio","Venus","Marte","Neptuno"],["Luna","Sol","Europa","Titán"]],["Ciencia","¿Cuál no es un elemento químico?",["Oxígeno","Carbono","Hierro","Helio"],["Agua","Sal común","Azúcar","Metano"]],["Ciencia","¿Cuál no es un metal?",["Hierro","Cobre","Aluminio","Oro"],["Azufre","Oxígeno","Carbono","Cloro"]],["Ciencia","¿Cuál no es un hueso humano?",["Fémur","Tibia","Húmero","Radio"],["Corazón","Hígado","Pulmón","Estómago"]],["Ciencia","¿Cuál no es un órgano del sistema digestivo humano?",["Estómago","Esófago","Intestino delgado","Intestino grueso"],["Corazón","Pulmón","Riñón","Cerebro"]],["Ciencia","¿Cuál no es un estado de la materia?",["Sólido","Líquido","Gaseoso","Plasma"],["Gravedad","Temperatura","Masa","Velocidad"]],["Ciencia","¿Cuál no es una fuente renovable de energía?",["Solar","Eólica","Hidroeléctrica","Geotérmica"],["Petróleo","Carbón","Gas natural","Uranio"]],["Ciencia","¿Cuál no es una vitamina?",["Vitamina A","Vitamina C","Vitamina D","Vitamina K"],["Hierro","Calcio","Sodio","Potasio"]],["Comidas","¿Cuál no es una fruta en sentido botánico?",["Manzana","Pera","Uva","Naranja"],["Zanahoria","Lechuga","Espinaca","Apio"]],["Comidas","¿Cuál no es una legumbre?",["Lenteja","Garbanzos","Porotos","Arvejas"],["Arroz","Trigo","Maíz","Avena"]],["Comidas","¿Cuál no es un cereal?",["Trigo","Arroz","Maíz","Avena"],["Lenteja","Garbanzos","Porotos","Arvejas"]],["Comidas","¿Cuál no es un producto lácteo?",["Yogur","Queso","Manteca","Crema de leche"],["Aceite de oliva","Harina","Arroz","Azúcar"]],["Comidas","¿Cuál no es un tipo de pasta italiana?",["Espagueti","Ravioles","Penne","Fusilli"],["Sushi","Taco","Ceviche","Falafel"]],["Comidas","¿Cuál no es una bebida?",["Té","Café","Jugo","Limonada"],["Pan","Queso","Arroz","Pasta"]],["Comidas","¿Cuál no es un cítrico?",["Naranja","Limón","Mandarina","Pomelo"],["Banana","Manzana","Pera","Sandía"]],["Comidas","¿Cuál no es una hortaliza de raíz comestible?",["Zanahoria","Remolacha","Rábano","Nabo"],["Lechuga","Espinaca","Brócoli","Coliflor"]],["Videojuegos","¿Quién no es un personaje de Super Mario?",["Mario","Luigi","Peach","Bowser"],["Sonic","Kratos","Pac-Man","Master Chief"]],["Videojuegos","¿Quién no pertenece a Sonic the Hedgehog?",["Sonic","Tails","Knuckles","Amy"],["Mario","Luigi","Kratos","Kirby"]],["Videojuegos","¿Cuál no es un juego de la saga principal de Zelda?",["Ocarina of Time","Majora's Mask","Breath of the Wild","Tears of the Kingdom"],["Minecraft","Tetris","Pac-Man","Halo"]],["Videojuegos","¿Cuál no es un Pokémon inicial de primera generación o su evolución?",["Bulbasaur","Charmander","Squirtle","Charizard"],["Pidgey","Geodude","Onix","Magikarp"]],["Videojuegos","¿Cuál no es una consola de Nintendo?",["NES","SNES","Nintendo 64","GameCube"],["PlayStation","Xbox","Atari 2600","Dreamcast"]],["Videojuegos","¿Cuál no es una consola de Sony?",["PlayStation","PlayStation 2","PlayStation 3","PlayStation 4"],["Xbox","GameCube","Dreamcast","Nintendo 64"]],["Videojuegos","¿Cuál no es un personaje jugable clásico de Street Fighter II original?",["Ryu","Ken","Chun-Li","Guile"],["Mario","Sonic","Link","Kirby"]],["Videojuegos","¿Cuál no es una criatura de Minecraft?",["Creeper","Enderman","Zombi","Esqueleto"],["Pikachu","Goomba","Koopa Troopa","Kirby"]],["Deportes","¿Cuál no es un deporte de raqueta?",["Tenis","Bádminton","Squash","Pádel"],["Fútbol","Baloncesto","Rugby","Natación"]],["Deportes","¿Cuál no es una disciplina de atletismo?",["100 metros lisos","Salto en largo","Lanzamiento de jabalina","Maratón"],["Tenis","Golf","Natación","Esgrima"]],["Deportes","¿Cuál no es un estilo de natación competitiva?",["Crol","Espalda","Braza","Mariposa"],["Saques","Voleas","Dribbling","Remate"]],["Deportes","¿Cuál no se practica sobre una mesa de juego?",["Tenis de mesa","Billar","Futbolín","Hockey de aire"],["Maratón","Rugby","Natación","Ciclismo"]],["Deportes","¿Cuál no es un deporte de combate?",["Boxeo","Judo","Taekwondo","Lucha libre olímpica"],["Golf","Natación","Ciclismo","Tenis"]],["Deportes","¿Cuál no se disputa habitualmente sobre hielo?",["Hockey sobre hielo","Curling","Patinaje artístico","Patinaje de velocidad sobre hielo"],["Vóley playa","Surf","Golf","Baloncesto"]],["Deportes","¿Cuál no fue deporte olímpico de verano en París 2024?",["Atletismo","Natación","Judo","Esgrima"],["Ajedrez","Billar","Bolos","Dardos"]],["Deportes","¿Cuál no es un torneo de Grand Slam de tenis?",["Wimbledon","Roland Garros","US Open","Australian Open"],["Copa Libertadores","Champions League","Copa América","Super Bowl"]],["Historia","¿Cuál no es una civilización de la Antigüedad?",["Egipcia","Griega","Romana","Mesopotámica"],["Imperio británico","Estados Unidos contemporáneo","Unión Europea","Unión Soviética"]],["Historia","¿Quién no fue un emperador romano?",["Augusto","Nerón","Trajano","Adriano"],["Napoleón Bonaparte","Luis XIV","Enrique VIII","Pedro el Grande"]],["Historia","¿Cuál no fue una ciudad de la antigua Grecia?",["Atenas","Esparta","Corinto","Tebas"],["Montevideo","Buenos Aires","Brasilia","Ottawa"]],["Historia","¿Quién no fue un explorador marítimo de los siglos XV y XVI?",["Cristóbal Colón","Vasco da Gama","Fernando de Magallanes","Juan Sebastián Elcano"],["Albert Einstein","Isaac Newton","Ludwig van Beethoven","Pablo Picasso"]],["Historia","¿Cuál no es una de las siete maravillas del mundo antiguo?",["Gran Pirámide de Guiza","Coloso de Rodas","Faro de Alejandría","Templo de Artemisa"],["Torre Eiffel","Estatua de la Libertad","Coliseo romano","Taj Mahal"]],["Historia","¿Quién no fue un artista del Renacimiento italiano?",["Leonardo da Vinci","Miguel Ángel","Rafael Sanzio","Sandro Botticelli"],["Vincent van Gogh","Claude Monet","Salvador Dalí","Andy Warhol"]],["Cine","¿Cuál no es una película animada de Disney estrenada en los años noventa?",["Aladdín","El Rey León","Pocahontas","Mulán"],["Shrek","Ice Age","Madagascar","Kung Fu Panda"]]];
  /* 19/12/2026 (Gonzalo): más categorías de fútbol, difíciles. */
  gruposTrivia.push(...[["Mundiales","¿Quién no fue campeón del Mundial 1986 con Argentina?",["Diego Maradona","Jorge Valdano","Jorge Burruchaga","Oscar Ruggeri"],["Mario Kempes","Gabriel Batistuta","Claudio Caniggia","Juan Román Riquelme"]],["Mundiales","¿Qué país nunca organizó un Mundial?",["Uruguay","Qatar","Sudáfrica","Corea del Sur"],["Colombia","Perú","Turquía","Egipto"]],["Mundiales","¿Quién no fue goleador de un Mundial?",["James Rodríguez","Harry Kane","Ronaldo Nazário","Davor Šuker"],["Lionel Messi","Diego Maradona","Cristiano Ronaldo","Neymar"]],["Mundiales","¿Qué selección nunca fue campeona del mundo?",["Uruguay","Inglaterra","Francia","España"],["Países Bajos","Croacia","Hungría","Suecia"]],["Mundiales","¿Quién no fue campeón del Mundial 1998 con Francia?",["Zinedine Zidane","Thierry Henry","Didier Deschamps","Fabien Barthez"],["Eric Cantona","Jean-Pierre Papin","Karim Benzema","David Ginola"]],["Mundiales","¿Quién no fue campeón del Mundial 1950 con Uruguay?",["Obdulio Varela","Alcides Ghiggia","Juan Alberto Schiaffino","Roque Máspoli"],["José Nasazzi","Héctor Scarone","Enzo Francescoli","Pedro Cea"]],["Cracks del fútbol","¿Quién nunca jugó en el Barcelona?",["Ronaldinho","Luis Suárez","Ronaldo Nazário","Zlatan Ibrahimović"],["Kaká","Raúl González","Fernando Torres","Paolo Maldini"]],["Cracks del fútbol","¿Quién nunca jugó en el Real Madrid?",["Luís Figo","David Beckham","Ronaldo Nazário","Gonzalo Higuaín"],["Diego Forlán","Fernando Torres","Ronaldinho","Francesco Totti"]],["Cracks del fútbol","¿Quién no ganó el Balón de Oro?",["Luka Modrić","Kaká","Rodri","Karim Benzema"],["Andrés Iniesta","Xavi","Thierry Henry","Neymar"]],["Cracks del fútbol","¿Quién nunca jugó en la Juventus?",["Zinedine Zidane","Cristiano Ronaldo","Gonzalo Higuaín","Paulo Dybala"],["Kaká","Francesco Totti","Diego Maradona","Javier Zanetti"]],["Cracks del fútbol","¿Quién nunca jugó en el Manchester United?",["Cristiano Ronaldo","Wayne Rooney","Diego Forlán","Ángel Di María"],["Steven Gerrard","Frank Lampard","Thierry Henry","Luis Suárez"]],["Cracks del fútbol","¿Quién nunca jugó en el PSG?",["Lionel Messi","Neymar","Zlatan Ibrahimović","Edinson Cavani"],["Luis Suárez","Karim Benzema","Antoine Griezmann","Robert Lewandowski"]],["Fútbol rioplatense","¿Quién nunca jugó en Peñarol?",["Fernando Morena","Pablo Bengoechea","Diego Forlán","Alberto Spencer"],["Luis Suárez","Álvaro Recoba","Edinson Cavani","Diego Godín"]],["Fútbol rioplatense","¿Quién nunca jugó en Nacional?",["Luis Suárez","Álvaro Recoba","Atilio García","Sebastián Abreu"],["Fernando Morena","Pablo Bengoechea","Edinson Cavani","Antonio Pacheco"]],["Fútbol rioplatense","¿Quién nunca jugó en Boca Juniors?",["Juan Román Riquelme","Martín Palermo","Carlos Tevez","Edinson Cavani"],["Enzo Francescoli","Marcelo Gallardo","Ariel Ortega","Gonzalo Higuaín"]],["Fútbol rioplatense","¿Quién nunca jugó en River Plate?",["Enzo Francescoli","Ariel Ortega","Marcelo Gallardo","Radamel Falcao"],["Martín Palermo","Juan Román Riquelme","Carlos Tevez","Diego Maradona"]],["Fútbol rioplatense","¿Qué club no es de Montevideo?",["Peñarol","Nacional","Defensor Sporting","Danubio"],["Plaza Colonia","Deportivo Maldonado","Cerro Largo","Juventud de Las Piedras"]],["Fútbol rioplatense","¿Quién no fue campeón de la Copa América 2021 con Argentina?",["Lionel Messi","Ángel Di María","Emiliano Martínez","Rodrigo De Paul"],["Gonzalo Higuaín","Paulo Dybala","Mauro Icardi","Enzo Fernández"]],["Fútbol rioplatense","¿Quién no fue campeón de la Copa América 2011 con Uruguay?",["Diego Forlán","Luis Suárez","Fernando Muslera","Diego Lugano"],["Álvaro Recoba","Federico Valverde","Enzo Francescoli","Darwin Núñez"]]]);
  /* 23/12/2026 (Gonzalo: «cosas de fútbol medio difíciles… que vaya subiendo niveles mientras emboca»): más fútbol de nivel 2 y 3 (nada que dependa del Mundial 2026 ni de Champions recientes). */
  gruposTrivia.push(...[["Cracks del fútbol", "¿Quién nunca jugó en el Bayern Múnich?", ["Robert Lewandowski", "Arjen Robben", "Franck Ribéry", "Thomas Müller"], ["Zlatan Ibrahimović", "Wayne Rooney", "Kaká", "Luis Suárez"]], ["Cracks del fútbol", "¿Quién nunca jugó en el Liverpool?", ["Steven Gerrard", "Luis Suárez", "Mohamed Salah", "Fernando Torres"], ["Frank Lampard", "Thierry Henry", "Didier Drogba", "Cristiano Ronaldo"]], ["Cracks del fútbol", "¿Quién nunca jugó en el Chelsea?", ["Didier Drogba", "Frank Lampard", "John Terry", "Eden Hazard"], ["Wayne Rooney", "Steven Gerrard", "Thierry Henry", "Paul Scholes"]], ["Cracks del fútbol", "¿Quién nunca jugó en la Premier League?", ["Mohamed Salah", "Sergio Agüero", "Cristiano Ronaldo", "Luis Suárez"], ["Lionel Messi", "Kaká", "Francesco Totti", "Karim Benzema"]], ["Cracks del fútbol", "¿Quién nunca jugó en el Inter de Milán?", ["Ronaldo Nazário", "Javier Zanetti", "Diego Milito", "Samuel Eto'o"], ["Kaká", "Alessandro Del Piero", "Paolo Maldini", "Gianluigi Buffon"]], ["Cracks del fútbol", "¿Quién nunca jugó en el Napoli?", ["Diego Maradona", "Edinson Cavani", "Gonzalo Higuaín", "Marek Hamšík"], ["Gabriel Batistuta", "Hernán Crespo", "Luis Suárez", "Diego Forlán"]], ["Fútbol", "¿Cuál no es un club alemán?", ["Borussia Dortmund", "Schalke 04", "Bayer Leverkusen", "Werder Bremen"], ["PSV Eindhoven", "Galatasaray", "Celtic", "Olympique de Marsella"]], ["Fútbol", "¿Quién nunca ganó la Champions League?", ["Cristiano Ronaldo", "Lionel Messi", "Kaká", "Luka Modrić"], ["Zlatan Ibrahimović", "Gianluigi Buffon", "Ronaldo Nazário", "Francesco Totti"]], ["Fútbol", "¿Quién nunca fue DT del Barcelona?", ["Pep Guardiola", "Johan Cruyff", "Luis Enrique", "Xavi Hernández"], ["Carlo Ancelotti", "Zinedine Zidane", "Diego Simeone", "Jürgen Klopp"]], ["Fútbol", "¿Qué club nunca ganó la Copa de Europa (Champions)?", ["Porto", "Celtic", "Estrella Roja", "Nottingham Forest"], ["Valencia", "Sevilla", "Lazio", "Galatasaray"]], ["Fútbol", "¿Quién nunca dirigió a la selección argentina?", ["Carlos Bilardo", "Marcelo Bielsa", "José Pékerman", "Lionel Scaloni"], ["Marcelo Gallardo", "Ramón Díaz", "Carlos Bianchi", "Diego Simeone"]], ["Mundiales", "¿Qué arquero no fue campeón del mundo?", ["Gianluigi Buffon", "Iker Casillas", "Manuel Neuer", "Emiliano Martínez"], ["Oliver Kahn", "Edwin van der Sar", "Peter Schmeichel", "Petr Čech"]], ["Mundiales", "¿Quién no fue campeón del Mundial 1978 con Argentina?", ["Mario Kempes", "Daniel Passarella", "Ubaldo Fillol", "Osvaldo Ardiles"], ["Diego Maradona", "Jorge Valdano", "Claudio Caniggia", "Gabriel Batistuta"]], ["Mundiales", "¿Qué selección nunca ganó un Mundial jugando de local?", ["Uruguay", "Italia", "Inglaterra", "Argentina"], ["Brasil", "España", "Sudáfrica", "Qatar"]], ["Mundiales", "¿Quién no fue elegido mejor jugador (Balón de Oro) de un Mundial?", ["Diego Forlán", "Luka Modrić", "Zinedine Zidane", "Oliver Kahn"], ["Thierry Henry", "Kaká", "Andrés Iniesta", "Ronaldinho"]], ["Fútbol rioplatense", "¿Qué uruguayo nunca jugó en el Atlético de Madrid?", ["Diego Forlán", "Diego Godín", "José María Giménez", "Luis Suárez"], ["Enzo Francescoli", "Álvaro Recoba", "Paolo Montero", "Diego Lugano"]], ["Fútbol rioplatense", "¿Quién nunca jugó en Independiente?", ["Ricardo Bochini", "Sergio Agüero", "Diego Forlán", "Daniel Bertoni"], ["Juan Román Riquelme", "Enzo Francescoli", "Martín Palermo", "Gabriel Batistuta"]], ["Fútbol rioplatense", "¿Qué club argentino no ganó la Copa Intercontinental (1960-2004)?", ["Estudiantes", "Racing", "Vélez Sarsfield", "Independiente"], ["San Lorenzo", "Argentinos Juniors", "Newell's", "Huracán"]], ["Fútbol rioplatense", "¿Quién nunca dirigió a la selección uruguaya?", ["Óscar Tabárez", "Marcelo Bielsa", "Jorge Fossati", "Víctor Púa"], ["Marcelo Gallardo", "Carlos Bianchi", "Diego Simeone", "Gustavo Poyet"]]]);
  gruposTrivia.forEach(([cat,preg,miembros,ajenos])=>ajenos.forEach((intruso,i)=>{
    const opciones=miembros.filter((_,j)=>j!==i).concat(intruso);
    preguntasTrivia.push([cat,preg,opciones,intruso+" es el intruso; los otros tres sí pertenecen al grupo."]);
  }));
  /* Niveles del fútbol (1 fácil, 2 media, 3 difícil; sin anotar = 2). En la partida arranca en 1 y sube con los aciertos: 3 aciertos → nivel 2, 7 → nivel 3. */
  const NIVEL_FUT={"¿Quién no fue campeón del Mundial de 2022?": 1, "¿Cuál no es una selección sudamericana?": 1, "¿Cuál no es un club italiano?": 1, "¿Cuál no es un club uruguayo?": 1, "¿Cuál no es un club español?": 1, "¿Cuál no es un club inglés?": 1, "¿Cuál no es un club argentino?": 1, "¿Cuál no es un club brasileño?": 1, "¿Qué selección no pertenece a la UEFA?": 1, "¿Quién no fue campeón del Mundial 1986 con Argentina?": 3, "¿Quién no fue goleador de un Mundial?": 3, "¿Qué selección nunca fue campeona del mundo?": 3, "¿Quién no fue campeón del Mundial 1998 con Francia?": 3, "¿Quién no fue campeón del Mundial 1950 con Uruguay?": 3, "¿Quién nunca jugó en Peñarol?": 3, "¿Quién nunca jugó en Nacional?": 3, "¿Quién no fue campeón de la Copa América 2011 con Uruguay?": 3, "¿Quién nunca jugó en el Bayern Múnich?": 2, "¿Quién nunca jugó en el Liverpool?": 2, "¿Quién nunca jugó en el Chelsea?": 2, "¿Quién nunca jugó en la Premier League?": 2, "¿Quién nunca jugó en el Inter de Milán?": 3, "¿Quién nunca jugó en el Napoli?": 3, "¿Cuál no es un club alemán?": 2, "¿Quién nunca ganó la Champions League?": 2, "¿Quién nunca fue DT del Barcelona?": 2, "¿Qué club nunca ganó la Copa de Europa (Champions)?": 3, "¿Quién nunca dirigió a la selección argentina?": 3, "¿Qué arquero no fue campeón del mundo?": 2, "¿Quién no fue campeón del Mundial 1978 con Argentina?": 3, "¿Qué selección nunca ganó un Mundial jugando de local?": 3, "¿Quién no fue elegido mejor jugador (Balón de Oro) de un Mundial?": 3, "¿Qué uruguayo nunca jugó en el Atlético de Madrid?": 2, "¿Quién nunca jugó en Independiente?": 3, "¿Qué club argentino no ganó la Copa Intercontinental (1960-2004)?": 3, "¿Quién nunca dirigió a la selección uruguaya?": 3};
  const CAT_FUT=new Set(["Fútbol","Mundiales","Cracks del fútbol","Fútbol rioplatense"]);
  const nivelTrivia=p=>p&&CAT_FUT.has(p[0])?(NIVEL_FUT[p[1]]||2):0;
  const metaTrivia=t=>t.aciertos<3?1:t.aciertos<7?2:3;
  function ordenarNivelTrivia(t){const meta=metaTrivia(t);let mejor=-1,dif=9;
    for(let k=t.i;k<t.lista.length;k++){const n=nivelTrivia(t.lista[k]),d=n?Math.abs(n-meta):0;if(d<dif){dif=d;mejor=k;if(!d)break;}}
    if(mejor>t.i){const [x]=t.lista.splice(mejor,1);t.lista.splice(t.i,0,x);}}
  const coloresTrivia=["#f5b301","#37d6c0","#e5197c","#a88cff"];
  const emojiTrivia={"Fútbol":"⚽","Anime":"⚡","Dibujos animados":"🎬","Cine":"🍿","Música":"🎵","Geografía":"🌍","Cultura general":"💡","Animales":"🐾","Ciencia":"🔬","Comidas":"🍕","Videojuegos":"🎮","Deportes":"🏅","Historia":"🏛️","Mundiales":"🏆","Cracks del fútbol":"⭐","Fútbol rioplatense":"🧉"};
  const temasTrivia=Object.keys(emojiTrivia);
  /* 22/12/2026: en inglés usa su propio banco (impostor-trivia-en.js). */
  const enTrivia=()=>window.IMPOSTOR_TRIVIA_EN&&window.IMPOSTOR_TRIVIA_EN_ACTIVO?.()?window.IMPOSTOR_TRIVIA_EN:null;
  const PT=()=>enTrivia()?.banco||preguntasTrivia,TT=()=>enTrivia()?Object.keys(enTrivia().emoji):temasTrivia,ET=()=>enTrivia()?.emoji||emojiTrivia;
  let seleccionTrivia=[];
  function listaTrivia(){
    const vistas=new Set();
    return mezclarTrivia(PT().filter(p=>seleccionTrivia.includes(p[0]))).filter(p=>{const k=p[0]+"|"+p[1];if(vistas.has(k))return false;vistas.add(k);return true;});
  }
  function mezclarTrivia(a){const b=a.slice();for(let i=b.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[b[i],b[j]]=[b[j],b[i]];}return b;}
  function pararTrivia(){if(triviaTimer!==null){clearInterval(triviaTimer);triviaTimer=null;}if(triviaHabla){triviaHabla=false;try{window.speechSynthesis&&speechSynthesis.cancel();}catch(_){}}}
  let triviaHabla=false;
  /* 20/12/2026 (Gonzalo: «que tenga un sonido de correcto y error, sino no entendés nada»): mismo efecto que Mímica. */
  let triviaEfecto=null;
  function efectoTrivia(ok){
    if(ok){sonar(660,.12,"sine",.22);setTimeout(()=>sonar(880,.12,"sine",.22),110);setTimeout(()=>sonar(1320,.25,"sine",.22),220);}
    else sonar(170,.35,"square",.22);
    try{navigator.vibrate&&navigator.vibrate(ok?40:[90,60,90]);}catch(_){}
    try{if(typeof sonidoPermitido==="function"&&!sonidoPermitido())return;if(triviaEfecto)triviaEfecto.pause();
      const a=new Audio(ok?"assets/audio/festejo-frase.mp3":"assets/audio/error-extensiones.mp3");triviaEfecto=a;a.volume=ok?.8:.6;a.play().catch(()=>{});
      if(ok)setTimeout(()=>{try{a.pause();}catch(_){}},1300);}catch(_){}}
  /* 20/12/2026 (Gonzalo): en el celular la pregunta también se lee en voz alta, como en la tele. Se corta al responder. */
  function leerTrivia(txt){try{if(!window.speechSynthesis||(typeof sonidoPermitido==="function"&&!sonidoPermitido()))return;speechSynthesis.cancel();
    const L=window.GyaRuMenuActive?.()?"ru":window.GYA_IDIOMA==="en"?"en":"es",u=new SpeechSynthesisUtterance(txt);u.lang=L==="en"?"en-US":L==="ru"?"ru-RU":"es-UY";u.rate=1.05;
    const vm=typeof obtenerVozMasculina==="function"?obtenerVozMasculina():null;if(vm)u.voice=vm;triviaHabla=true;speechSynthesis.speak(u);}catch(_){}}
  function recordTrivia(){try{return Math.max(0,Number(localStorage.getItem(TRIVIA_CLAVE))||0);}catch(_){return 0;}}
  function estiloTrivia(){
    if(document.getElementById("impTriviaEstilo"))return;
    const s=document.createElement("style");s.id="impTriviaEstilo";
    s.textContent=`
      .imp .it-wrap{width:min(100%,480px);box-sizing:border-box;margin:auto;display:grid;gap:clamp(8px,1.8vh,16px);padding:clamp(10px,3vw,22px);color:#fff;font-family:inherit}
      .imp .it-play{height:100%;min-height:0;max-height:100%;overflow:auto;overscroll-behavior:contain;display:flex;align-items:center;justify-content:center;background:radial-gradient(ellipse at 50% 0,#482261 0,#241239 44%,#160b24 100%)}
      .imp .it-head{display:flex;align-items:center;justify-content:space-between;gap:8px;font-size:clamp(12px,3.5vw,15px)}
      .imp .it-back{justify-self:start;border:1px solid #ffffff35;border-radius:12px;background:#ffffff0c;color:#fff;padding:8px 12px;font:inherit;font-weight:800;cursor:pointer}
      .imp .it-kicker{color:#37d6c0;font-weight:900;font-size:.78rem;letter-spacing:.12em;text-transform:uppercase;text-align:center}
      .imp .it-title{text-align:center;font-size:clamp(24px,7vw,39px);line-height:1.05;margin:0;font-weight:950;color:#fff;text-shadow:0 3px 0 #0005}
      .imp .it-title em{font-style:normal;color:#f5b301}
      .imp .it-sub{text-align:center;color:#e8dcee;margin:0;font-size:clamp(12px,3.6vw,15px)}
      .imp .it-mode{display:grid;grid-template-columns:52px 1fr;gap:12px;align-items:center;text-align:left;width:100%;box-sizing:border-box;border:1px solid #ffffff30;background:linear-gradient(145deg,#49296c,#2c1848);border-radius:20px;padding:16px;color:#fff;cursor:pointer;box-shadow:0 5px 0 #100820;font:inherit}
      .imp .it-mode strong{display:block;font-size:1.12rem;color:#f5b301}.imp .it-mode small{display:block;margin-top:4px;color:#eee1f5;line-height:1.3}
      .imp .it-mode .it-icon{font-size:30px;background:#ffffff13;border-radius:15px;display:grid;place-items:center;width:52px;height:52px}
      .imp .it-mode.it-new{border-color:#37d6c0aa;background:linear-gradient(145deg,#244c61,#30204f)}.imp .it-mode.it-new strong{color:#37d6c0}
      .imp .it-cats{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}
      .imp .it-cat{position:relative;min-width:0;min-height:86px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;text-align:center;border:2px solid #ffffff20;border-radius:15px;background:linear-gradient(150deg,#40265f,#28153e);color:#f6efe2;font:inherit;padding:7px 3px;cursor:pointer;opacity:.63;box-shadow:0 3px 0 #100820}
      .imp .it-cat[aria-pressed="true"]{border-color:var(--it-cat-color);opacity:1;background:linear-gradient(150deg,#513371,#30204d)}
      .imp .it-cat i{position:absolute;right:5px;top:5px;font-style:normal;font-size:12px;color:#160b24;background:#37d6c0;width:17px;height:17px;line-height:17px;border-radius:50%;visibility:hidden}
      .imp .it-cat[aria-pressed="true"] i{visibility:visible}.imp .it-cat b{font-size:25px;line-height:1.1}.imp .it-cat strong{font-size:clamp(10px,3vw,13px);line-height:1.15;overflow-wrap:anywhere}.imp .it-cat small{font-size:10px;opacity:.85}
      .imp .it-tools{display:flex;align-items:center;justify-content:space-between;gap:6px}.imp .it-tools button{font-size:12px;padding:6px 9px}.imp .it-cat-screen{max-height:100%;overflow:auto;overscroll-behavior:contain}.imp .it-start{position:sticky;bottom:0;display:grid;gap:5px;background:#241239;padding:5px 0 max(5px,env(safe-area-inset-bottom));z-index:1}.imp .it-action:disabled{opacity:.5;cursor:default}
      @media(max-height:650px){.imp .it-cat{min-height:65px;gap:2px}.imp .it-cat b{font-size:20px}.imp .it-cats{gap:5px}.imp .it-cat-screen .it-wrap{gap:7px;padding:8px}}
      @media(min-width:550px){.imp .it-cats{grid-template-columns:repeat(4,minmax(0,1fr))}}

      /* Solo Trivia categorías: el contenedor real de Extensiones determina la altura.
         Las cinco filas se reparten el espacio sobrante, sin scroll ni pie recortado. */
      .ext-shell:has(.imp .it-cat-screen){box-sizing:border-box;overflow:hidden!important;padding-bottom:max(8px,var(--safe-bottom,0px))}
      .ext-shell:has(.imp .it-cat-screen)>.ext-wrap{height:100%;min-height:0;display:flex;flex-direction:column}
      .ext-shell:has(.imp .it-cat-screen) .ext-header{flex:0 0 auto;margin-bottom:4px}
      .ext-shell:has(.imp .it-cat-screen) #extContenido{flex:1 1 0;min-height:0;display:flex;flex-direction:column;overflow:hidden}
      .ext-shell:has(.imp .it-cat-screen) #extContenido>.imp{flex:1 1 0;min-height:0;display:flex;flex-direction:column;overflow:hidden}
      .imp .it-cat-screen{flex:1 1 0;height:100%;min-height:0;max-height:100%;overflow:hidden;display:flex;justify-content:center}
      .imp .it-cat-screen>.it-wrap{height:100%;min-height:0;max-height:100%;width:min(100%,480px);margin:0 auto;box-sizing:border-box;display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);grid-template-rows:auto auto auto auto minmax(0,1fr) auto;gap:clamp(3px,0.8dvh,7px);padding:2px 2px 5px}
      .imp .it-cat-screen #itVolver{grid-column:1;grid-row:1;align-self:center;font-size:clamp(11px,3.2vw,14px);padding:5px 9px;min-height:30px}
      .imp .it-cat-screen .it-wrap>.it-kicker{grid-column:2;grid-row:1;align-self:center;text-align:right;font-size:clamp(10px,2.8vw,13px);letter-spacing:.06em}
      .imp .it-cat-screen .it-title{grid-column:1/-1;font-size:clamp(19px,5.5vw,28px);line-height:1.05}
      .imp .it-cat-screen .it-wrap>.it-sub{grid-column:1/-1;font-size:clamp(11px,3.3vw,14px);line-height:1.15}
      .imp .it-cat-screen .it-tools{grid-column:1/-1;min-height:0;font-size:clamp(11px,3.4vw,14px)}
      .imp .it-cat-screen .it-tools button{min-height:30px;padding:4px 9px}
      .imp .it-cat-screen .it-cats{grid-column:1/-1;min-height:0;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));grid-template-rows:repeat(5,minmax(0,1fr));gap:clamp(4px,0.9dvh,8px)}
      .imp .it-cat-screen .it-cat{min-height:0;height:100%;width:100%;box-sizing:border-box;padding:2px;gap:2px;border-radius:12px;box-shadow:none;overflow:hidden}
      .imp .it-cat-screen .it-cat b{font-size:clamp(16px,3.5dvh,25px);line-height:1}
      .imp .it-cat-screen .it-cat strong{font-size:clamp(10px,3.1vw,13px);line-height:1.05}
      .imp .it-cat-screen .it-cat small{font-size:clamp(9px,2.7vw,11px);line-height:1.05}
      .imp .it-cat-screen .it-cat i{top:3px;right:3px;width:15px;height:15px;line-height:15px;font-size:11px}
      .imp .it-cat-screen .it-start{grid-column:1/-1;position:static;min-height:0;gap:3px;padding:3px 0 3px;background:transparent}
      .imp .it-cat-screen .it-start .it-sub{font-size:11px;line-height:1.15}
      .imp .it-cat-screen #itJugar{width:100%;min-height:44px;padding:8px 10px;margin:0;font-size:clamp(14px,4.2vw,18px);box-shadow:0 3px 0 #a96c09}
      @media(max-height:620px) and (orientation:portrait){.imp .it-cat-screen .it-wrap>.it-sub{display:none}.imp .it-cat-screen>.it-wrap{grid-template-rows:auto auto auto minmax(0,1fr) auto}.imp .it-cat-screen .it-cat b{font-size:17px}.imp .it-cat-screen .it-cat small{font-size:9px}}
      @media(orientation:landscape){.imp .it-cat-screen>.it-wrap{width:min(100%,850px);grid-template-rows:auto auto minmax(0,1fr) auto;gap:4px}.imp .it-cat-screen .it-wrap>.it-sub{display:none}.imp .it-cat-screen .it-title{grid-column:1;grid-row:2;text-align:left;font-size:20px;align-self:center}.imp .it-cat-screen .it-tools{grid-column:2;grid-row:2}.imp .it-cat-screen .it-cats{grid-row:3;grid-template-columns:repeat(7,minmax(0,1fr));grid-template-rows:repeat(2,minmax(0,1fr));gap:5px}.imp .it-cat-screen .it-start{grid-row:4;display:grid;grid-template-columns:1fr 1fr;align-items:center}.imp .it-cat-screen .it-cat b{font-size:18px}.imp .it-cat-screen .it-cat strong{font-size:11px}.imp .it-cat-screen .it-cat small{font-size:10px}.imp .it-cat-screen #itJugar{min-height:38px}}
      .imp .it-record{text-align:center;color:#ffe39b;font-size:.9rem;font-weight:800}
      .imp .it-centro{min-height:calc(100dvh - 110px);display:grid;place-items:center;grid-template-columns:minmax(0,1fr)}.imp .it-centro .it-portada{margin:0 auto}
      .imp .it-portada{background:radial-gradient(120% 70% at 50% 0%,#5b2a86 0%,#2a1442 55%,#1b0d2c 100%);border:2px solid #f5b30166;border-radius:26px;box-shadow:0 18px 40px #0008,inset 0 1px 0 #ffffff22;margin-top:clamp(6px,2vh,18px);padding:clamp(14px,4vw,24px)}
      .imp .it-logo{display:block;width:min(70%,260px);height:auto;margin:-4px auto 0;filter:drop-shadow(0 8px 16px #000a)}
      .imp .it-portada .it-sub{font-size:clamp(15px,4.2vw,18px);font-weight:800;color:#ffe39b}
      .imp .it-mode2{grid-template-columns:clamp(70px,20vw,92px) 1fr;padding:10px 14px 10px 10px;border-radius:20px;border:2px solid #f5b30199;background:linear-gradient(145deg,#6a2f8f,#3a1a5c);box-shadow:0 5px 0 #1a0a2a;transition:transform .12s}
      .imp .it-mode2:active{transform:translateY(3px);box-shadow:0 2px 0 #1a0a2a}
      .imp .it-mode2 img{width:100%;height:auto;max-height:110px;object-fit:contain;filter:drop-shadow(0 4px 8px #0009);transform:rotate(-5deg)}
      .imp .it-mode2.it-new img{transform:rotate(4deg)}
      .imp .it-mode2 strong{font-size:clamp(1.05rem,4.6vw,1.3rem)}
      .imp .it-mode2 em{display:inline-block;margin-top:8px;font-style:normal;font-size:.78rem;font-weight:800;background:#00000040;border-radius:99px;padding:3px 10px;color:#fff}
      .imp .it-mode2.it-new{border-color:#37d6c0;background:linear-gradient(145deg,#1f5a6e,#2d1d52)}
      .imp .it-record b{color:#f5b301;font-size:1.1em}
      .imp .it-logo-chico{width:min(52%,190px)}
      .imp .it-portada{grid-template-columns:minmax(0,1fr);max-width:100%}.imp .it-portada>*{min-width:0;max-width:100%}.imp .it-mode2>span{min-width:0}.imp .it-mode2 small{overflow-wrap:anywhere}.imp .it-unir button{flex:none}.imp .it-unir{grid-template-columns:minmax(0,1fr)}.imp .it-unir input{width:0}
      .imp .it-trivia-tit{text-align:center;margin-top:-6px;font-weight:950;font-size:clamp(20px,6vw,28px);letter-spacing:.08em;color:#37d6c0;text-shadow:0 3px 0 #0006}
      .imp .it-unir{display:grid;gap:8px;background:#00000030;border:1px dashed #f5b30188;border-radius:18px;padding:12px 14px}
      .imp .it-unir strong{color:#ffe39b;font-size:1rem}
      .imp .it-unir-fila{display:flex;gap:8px}
      .imp .it-unir input{flex:1;min-width:0;font:inherit;font-size:18px;font-weight:900;letter-spacing:.2em;text-transform:uppercase;text-align:center;color:#fff;background:#1b0d2c;border:2px solid #ffffff30;border-radius:14px;padding:10px}
      .imp .it-unir input:focus{outline:none;border-color:#f5b301}
      .imp .it-unir button{border:0;border-radius:14px;padding:0 16px;font:inherit;font-weight:950;color:#21112f;background:linear-gradient(100deg,#f5b301,#ffe39b);box-shadow:0 4px 0 #a96c09;cursor:pointer;min-height:44px}
      .imp .it-unir small:empty{display:none}.imp .it-unir small{color:#ff8fa8;font-weight:800}
      .imp .it-volver2{border:0;background:none;color:#cbbfd8;font:inherit;font-weight:800;padding:8px;cursor:pointer;min-height:44px}
      .imp .it-chip{background:#ffffff12;border-radius:12px;padding:7px 10px;white-space:nowrap;font-weight:850}
      .imp .it-bar{height:9px;background:#ffffff18;border-radius:20px;overflow:hidden}.imp .it-bar i{display:block;height:100%;background:linear-gradient(90deg,#37d6c0,#f5b301);border-radius:20px;transition:width .15s linear}
      .imp .it-question{text-align:center;display:grid;gap:7px;padding:clamp(10px,3vh,22px) 10px;background:#ffffff0a;border:1px solid #ffffff20;border-radius:20px}
      .imp .it-question h3{font-size:clamp(18px,5vw,26px);line-height:1.2;margin:0;color:#fff}
      .imp .it-answers{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}
      .imp .it-answer{position:relative;display:grid;place-items:center;gap:4px;min-height:clamp(64px,12vh,100px);box-sizing:border-box;text-align:center;overflow-wrap:anywhere;background:linear-gradient(160deg,#40275e,#29163f);border:2px solid var(--it-accent);border-radius:17px;color:#fff;padding:9px 6px;font:inherit;font-size:clamp(13px,4vw,18px);font-weight:850;cursor:pointer;box-shadow:0 4px 0 #100820}
      .imp .it-answer small{font-size:11px;color:var(--it-accent);font-weight:900}.imp .it-answer:disabled{opacity:1;cursor:default}.imp .it-answer.it-good{background:#185943;border-color:#52e3a4}.imp .it-answer.it-bad{background:#70233e;border-color:#ff7292}
      .imp .it-feedback{min-height:3em;text-align:center;color:#f6efe2;font-size:clamp(12px,3.6vw,15px);line-height:1.35}.imp .it-feedback b{color:#f5b301}
      .imp .it-action{border:0;border-radius:15px;background:linear-gradient(100deg,#f5b301,#ffe39b);color:#21112f;font:inherit;font-weight:950;padding:12px;min-height:44px;cursor:pointer;box-shadow:0 4px 0 #a96c09}
      .imp .it-action[hidden]{display:none}.imp .it-action:focus-visible,.imp .it-answer:focus-visible,.imp .it-mode:focus-visible,.imp .it-back:focus-visible{outline:3px solid #fff;outline-offset:3px}
      .imp .it-end{border:1px solid #f5b30166;background:#ffffff0c;border-radius:22px;padding:24px 12px;display:grid;gap:12px;text-align:center}.imp .it-score{font-size:clamp(42px,14vw,74px);font-weight:950;color:#f5b301;line-height:1}
      @media(max-height:560px){.imp .it-wrap{gap:6px;padding:8px}.imp .it-question{padding:7px}.imp .it-answer{min-height:50px}.imp .it-play{align-items:flex-start}}
    `;
    document.head.appendChild(s);
  }
  const ITL=()=>window.ImpostorIdioma;
  const logoImp=()=>{const l=ITL()?.idioma();return l==="ru"||l==="en"?"assets/logos-"+l+"/impostor.webp":src("logo");};
  const itT=v=>ITL()?.t(v)??v;
  const itC=v=>ITL()?.cat(v)??v;
  const itQ=v=>ITL()?.q(v)??v;
  const itA=(v,p)=>ITL()?.a(v,p)??v;
  const itE=(v,p,c)=>ITL()?.e(v,p,c)??v;
  let salaConcurso=null;
  function cerrarConcurso(){if(salaConcurso){salaConcurso.cerrar();salaConcurso=null;}}
  function menuModos(){
    cerrarConcurso();
    pararTrivia();trivia=null;ronda=null;PantallaFija.desactivar();
    /* 21/12/2026 (Gonzalo): Impostor Trivia tiene su propia tarjeta, así que el Impostor normal va directo al clásico (sin elegir modalidad) y la Trivia vuelve a su menú. */
    if(!esPrueba()||!soloTrivia){configurar();return;}
    menuTrivia();return;
    estiloTrivia();
    /* 15/12/2026 (Gonzalo): portada más linda, estilo del popup de Tutti Frutti (logo grande + tarjetas con dibujo). */
    raiz.innerHTML=`<div class="it-centro"><div class="it-wrap it-portada"><img class="it-logo" src="${logoImp()}" alt="${itT("Impostor")}"><p class="it-sub">${itT("¿Cómo querés jugar?")}</p>
      <button type="button" class="it-mode it-mode2" id="itClasico"><img src="assets/impostor/carta_impostor.webp" alt=""><span><strong>${itT("Impostor clásico")}</strong><small>${itT("Pasen el celular y descubran quién tiene la palabra diferente.")}</small><em>${itT("👥 En grupo · 1 celular")}</em></span></button>
      <button type="button" class="it-mode it-mode2 it-new" id="itTrivia"><img src="assets/impostor/atrapado.webp" alt=""><span><strong>${itT("Impostor Trivia")}</strong><small>${itT("Encontrá al intruso entre cuatro opciones.")}</small><em>${itT("🙋 Solo · 3 energías")}</em></span></button>
      <p class="it-record">${itT("🏆 Tu récord de Trivia:")} <b>${recordTrivia()}</b></p></div></div>`;
    q("itClasico").onclick=()=>abrirClasico(raiz.parentElement);
    q("itTrivia").onclick=menuTrivia;
  }

  function menuTrivia(){
    cerrarConcurso();pararTrivia();trivia=null;PantallaFija.desactivar();
    if(!esPrueba())return menuModos();
    if(!window.ImpostorConcurso){raiz.innerHTML=`<div class="it-wrap"><p>${itT("No se cargó el concurso. Volvé a entrar al juego.")}</p><button id="itVolver" type="button">${itT("Volver")}</button></div>`;q("itVolver").onclick=menuModos;return;}
    ImpostorConcurso.css();
    /* 15/12/2026 (Gonzalo): mismo estilo que la portada (tarjeta centrada, logo y botones con dibujo). */
    raiz.innerHTML=`<div class="it-centro"><div class="it-wrap it-portada">
      <img class="it-logo it-logo-chico" src="${logoImp()}" alt="${itT("Impostor")}"><div class="it-trivia-tit">${itT("🔎 TRIVIA")}</div><p class="it-sub">${itT("¿Solo o con amigos?")}</p>
      <button type="button" class="it-mode it-mode2" id="itSolo"><img src="assets/impostor/atrapado.webp" alt=""><span><strong>${itT("Jugar solo")}</strong><small>${itT("Encontrá al intruso y superá tu récord.")}</small><em>${itT("⚡ 3 energías")}</em></span></button>
      <button type="button" class="it-mode it-mode2 it-new" id="itCrearSala"><img src="assets/impostor/votar.webp" alt=""><span><strong>${itT("Crear sala")}</strong><small>${itT("Cada uno con su celular, gana el que más sabe.")}</small><em>${itT("👥 De 2 a 12")}</em></span></button>
      <div class="it-unir"><strong>${itT("🔑 ¿Te pasaron un código?")}</strong><div class="it-unir-fila"><input id="itCodigo" placeholder="${itT("CÓDIGO")}" maxlength="6" autocomplete="off" autocapitalize="characters"><button type="button" id="itUnir">${itT("Entrar ▶")}</button></div><small id="itError" role="status"></small></div>
      </div></div>`;
    q("itSolo").onclick=elegirCategoriasTrivia;
    q("itCrearSala").onclick=()=>abrirConcurso(true);
    q("itUnir").onclick=()=>{const c=q("itCodigo").value.trim().toUpperCase();if(!/^[A-HJ-NP-Z2-9]{6}$/.test(c)){q("itError").textContent=itT("Ingresá el código de 6 caracteres.");return;}abrirConcurso(false,c);};
  }
  function abrirConcurso(host,code){
    if(!raiz||host&&!esPrueba()||!window.ImpostorConcurso)return;
    cerrarConcurso();pararTrivia();trivia=null;PantallaFija.salir();ImpostorConcurso.css();
    let nombre=itT("Jugador");try{nombre=String(perfil?.nombre||itT("Jugador")).slice(0,14);}catch(_){}
    salaConcurso=ImpostorConcurso.salaMovil(raiz,{host,code,nombre,volver:()=>{salaConcurso=null;if(!raiz)return;esPrueba()?menuTrivia():configurar();}});
  }
  function elegirCategoriasTrivia(){
    pararTrivia();trivia=null;PantallaFija.desactivar();
    seleccionTrivia=[];
    if(!esPrueba())return menuModos();
    estiloTrivia();
    raiz.innerHTML=`<div class="it-cat-screen"><div class="it-wrap"><button type="button" class="it-back" id="itVolver">${itT("← Modalidades")}</button><div class="it-kicker">${itT("IMPOSTOR TRIVIA")}</div><h2 class="it-title">${itT("Elegí categorías")}</h2><p class="it-sub">${itT("Jugá con tus favoritas o mezclalas todas.")}</p><div class="it-tools"><strong id="itCuenta"></strong><button class="it-back" type="button" id="itTodas">${itT("Todas")}</button><button class="it-back" type="button" id="itNinguna">${itT("Ninguna")}</button></div><div class="it-cats">${TT().map((c,i)=>`<button type="button" class="it-cat" data-cat-trivia="${esc(c)}" aria-pressed="false" style="--it-cat-color:${coloresTrivia[i%coloresTrivia.length]}"><i>✓</i><b>${ET()[c]}</b><strong>${esc(itC(c))}</strong><small>${PT().filter(p=>p[0]===c).length} ${itT("desafíos")}</small></button>`).join("")}</div><div class="it-start"><p class="it-sub" id="itTotal" aria-live="polite"></p><button type="button" class="it-action" id="itJugar">${itT("¡A jugar! ➜")}</button></div></div></div>`;
    const pintar=()=>{
      raiz.querySelectorAll("[data-cat-trivia]").forEach(b=>b.setAttribute("aria-pressed",String(seleccionTrivia.includes(b.dataset.catTrivia))));
      q("itCuenta").textContent=seleccionTrivia.length+" "+itT("de")+" "+TT().length;
      const n=PT().filter(p=>seleccionTrivia.includes(p[0])).length;
      q("itTotal").textContent=n?n+" "+itT("desafíos disponibles"):itT("Seleccioná al menos una categoría.");
      q("itJugar").disabled=!n;
    };
    raiz.querySelectorAll("[data-cat-trivia]").forEach(b=>b.onclick=()=>{const c=b.dataset.catTrivia;seleccionTrivia=seleccionTrivia.includes(c)?seleccionTrivia.filter(x=>x!==c):TT().filter(x=>x===c||seleccionTrivia.includes(x));pintar();});
    q("itTodas").onclick=()=>{seleccionTrivia=TT().slice();pintar();};
    q("itNinguna").onclick=()=>{seleccionTrivia=[];pintar();};
    q("itVolver").onclick=menuTrivia;q("itJugar").onclick=iniciarTrivia;pintar();
  }
  function iniciarTrivia(){
    if(!esPrueba())return menuModos();
    const lista=listaTrivia();if(!lista.length)return elegirCategoriasTrivia();
    /* 21/12/2026 (Gonzalo): fichas ⚡ como los demás juegos de Populares (1 por partida solo; la sala con amigos no gasta). */
    if(window.Fichas&&!Fichas.usar("impostor-trivia",iniciarTrivia))return;
    pararTrivia();trivia={lista,i:0,energias:3,aciertos:0,puntos:0,racha:0,bloqueada:false};
    PantallaFija.activar();mostrarTrivia();
  }
  function mostrarTrivia(){
    if(!esPrueba()||!trivia)return menuModos();
    pararTrivia();const t=trivia;
    if(t.energias<=0||t.i>=t.lista.length)return finTrivia();
    ordenarNivelTrivia(t);const nivelAct=nivelTrivia(t.lista[t.i]);
    const [cat,preg,op,exp]=t.lista[t.i];t.correcta=op[3];t.opciones=mezclarTrivia(op);t.bloqueada=false;
    raiz.innerHTML=`<div class="qns-pantalla imp-juego it-play"><div class="it-wrap">
      <div class="it-head"><button type="button" class="it-back" id="itSalir" aria-label="${itT("Salir de Trivia")}">${itT("✕ Salir")}</button><span class="it-chip">⚡ ${t.energias}/3</span><span class="it-chip">⭐ ${t.puntos}</span></div>
      <div class="it-head"><span>${itT("Ronda")} ${t.i+1}/${t.lista.length}${nivelAct?` · ⚽ ${itT("Nivel")} ${nivelAct}`:""}</span><strong id="itSeg">15${itT(" s")}</strong></div>
      <div class="it-bar" role="progressbar" aria-label="${itT("Tiempo restante")}" aria-valuemin="0" aria-valuemax="15" aria-valuenow="15" id="itBar"><i id="itTiempo" style="width:100%"></i></div>
      <div class="it-question"><div class="it-kicker">${ET()[cat]} ${esc(itC(cat))} · ${itT("Encontrá al impostor")}</div><h3>${esc(itQ(preg))}</h3></div>
      <div class="it-answers">${t.opciones.map((a,i)=>`<button type="button" class="it-answer" data-it="${i}" style="--it-accent:${coloresTrivia[i]}"><small>${"ABCD"[i]}</small><span>${esc(itA(a,preg))}</span></button>`).join("")}</div>
      <div class="it-feedback" id="itFeedback" role="status" aria-live="polite">${itT("Elegí la opción que no pertenece al grupo.")}</div>
      <button type="button" class="it-action" id="itSiguiente" hidden>${itT("Siguiente ➜")}</button>
    </div></div>`;
    PantallaFija.confirmar(q("itSalir"),menuModos,itT("¿Terminar la partida?"),{si:itT("Sí, terminar"),no:itT("No, seguir jugando")});
    raiz.querySelectorAll("[data-it]").forEach(b=>b.onclick=()=>resolverTrivia(Number(b.dataset.it)));
    q("itSiguiente").onclick=()=>{if(trivia!==t||!t.bloqueada)return;t.i++;mostrarTrivia();};
    t.limite=Date.now()+TIEMPO_TRIVIA*1000;leerTrivia(itQ(preg));
    triviaTimer=setInterval(()=>{
      if(trivia!==t||!raiz||!esPrueba()){pararTrivia();if(raiz&&!esPrueba())menuModos();return;}
      const ms=Math.max(0,t.limite-Date.now()),seg=Math.ceil(ms/1000);
      q("itSeg").textContent=seg+itT(" s");q("itTiempo").style.width=(ms/(TIEMPO_TRIVIA*1000)*100)+"%";q("itBar").setAttribute("aria-valuenow",String(seg));
      if(ms<=0)resolverTrivia(-1);
    },100);
  }
  function resolverTrivia(idx){
    const t=trivia;if(!t||t.bloqueada||!esPrueba())return;
    if(Date.now()>=t.limite)idx=-1;
    t.bloqueada=true;pararTrivia();
    const ok=idx>=0&&t.opciones[idx]===t.correcta;
    let sube=false;
    if(ok){t.aciertos++;t.racha++;t.puntos+=100+Math.min(50,(t.racha-1)*10);sube=(t.aciertos===3||t.aciertos===7)&&t.lista.slice(t.i+1).some(p=>nivelTrivia(p)>=metaTrivia(t));}
    else{t.energias--;t.racha=0;}
    efectoTrivia(ok);
    raiz.querySelectorAll("[data-it]").forEach(b=>{const i=Number(b.dataset.it);b.disabled=true;if(t.opciones[i]===t.correcta)b.classList.add("it-good");else if(i===idx)b.classList.add("it-bad");});
    q("itFeedback").innerHTML="<b>"+itT(ok?"¡Correcto!":idx<0?"¡Se terminó el tiempo!":"¡No era ese!")+(sube?" "+itT("⬆️ ¡Subís de nivel!"):"")+"</b><br>"+esc(itE(t.lista[t.i][3],t.lista[t.i][1],t.correcta));
    raiz.querySelector(".it-head .it-chip").textContent="⚡ "+t.energias+"/3";
    raiz.querySelectorAll(".it-head .it-chip")[1].textContent="⭐ "+t.puntos;
    const sig=q("itSiguiente");sig.hidden=false;sig.textContent=itT(t.energias<=0||t.i+1>=t.lista.length?"Ver resultado ➜":"Siguiente ➜");
  }
  function finTrivia(){
    pararTrivia();if(!esPrueba()||!trivia)return menuModos();
    const t=trivia,prev=recordTrivia(),mejor=Math.max(prev,t.puntos);
    window.GyaPinterest?.played('impostor-trivia');
    window.GYAAds?.complete("impostor-trivia",t);/* 28/12/2026 (Gonzalo: «todos tienen que tener anuncios»): Impostor Trivia solo no pedía anuncio */
    window.GyaReferral?.completed("impostor");
    try{localStorage.setItem(TRIVIA_CLAVE,String(mejor));}catch(_){}
    PantallaFija.desactivar();
    raiz.innerHTML=`<div class="it-wrap"><div class="it-kicker">${itT("IMPOSTOR TRIVIA")}</div><h2 class="it-title">${itT("¡Partida terminada!")}</h2><div class="it-end"><span>${itT(t.puntos>prev?"🎉 ¡Nuevo récord!":"🏆 Tu resultado")}</span><div class="it-score">${t.puntos}</div><strong>${itT("PUNTOS")}</strong><p class="it-sub">${t.aciertos} ${itT("respuestas correctas de")} ${t.i} · ${itT("Récord:")} ${mejor}</p></div><button type="button" class="it-action" id="itOtra">${itT("🔄 Volver a jugar")}</button><button type="button" class="it-back" id="itMenu">${itT("← Elegir modalidad")}</button></div>`;
    q("itOtra").onclick=iniciarTrivia;q("itMenu").onclick=elegirCategoriasTrivia;
    window.GyaReferral?.attach(q("itOtra"),"impostor");
  }

  let soloTrivia=false;
  function abrir(contenedor,modo){
    salir();cargar();puntos={};
    raiz=document.createElement("section");raiz.className="imp";
    contenedor.appendChild(raiz);
    /* 21/12/2026 (Gonzalo): la tarjeta propia «Impostor Trivia» (en Populares) entra directo a la trivia. */
    soloTrivia=modo==="trivia";
    if(esPrueba()&&soloTrivia&&window.ImpostorConcurso){estiloTrivia();menuTrivia();return;}
    abrirClasico(contenedor);
  }
  function abrirClasico(contenedor){
    ARTE.forEach(n=>{const i=new Image();i.src=src(n);});   /* precarga: las dos cartas aparecen igual de rápido y nadie sospecha */
    PantallaFija.bienvenida(contenedor,{logo:logoImp(),alt:itT("Impostor"),textos:{ok:itT("¡A jugar!"),cerrar:itT("Cerrar")},items:[["🃏",itT("Pasen el celular: cada uno ve su <b>carta en secreto</b>.")],["🕵️",itT("Todos tienen la <b>misma palabra</b> menos el impostor, que solo ve la categoría.")],["🗣️",itT("Por turnos, cada uno dice una palabra <b>relacionada</b> sin regalarla.")],["🗳️",itT("Al final <b>votan</b> quién es el impostor.")]]});configurar();
  }
  function configurar(){
    PantallaFija.desactivar();ronda=null;
    raiz.innerHTML=`<div class="mg-panel imp-panel">
      <p>${itT("Todos ven la misma palabra menos el impostor. Cada uno dice una palabra relacionada y votan quién es.")}</p>
      <div class="qs-sub">👥 ${itT("Jugadores")}</div>
      <div class="imp-cant"><button type="button" id="impMenos">−</button><b id="impCant">${cant}</b><button type="button" id="impMas">+</button></div>
      <div class="imp-nombres" id="impNombres"></div>
      <div class="qs-sub">🕵️ ${itT("Impostores")}</div>
      <div class="qns-rangos imp-dos" id="impImp"><button type="button" data-n="1">${itT("1 impostor")}</button><button type="button" data-n="2">${itT("2 impostores")}</button></div>
      <div class="qs-sub">🗂️ ${itT("Tocá una categoría para repartir las palabras")}</div>
      <div class="imp-tarjetas" id="impCats">${cats().map(c=>tarjeta(c.id,ITL()?.idioma()==="ru"?c.nombre:(ITL()?.idioma()==="en"?CORTO_EN:CORTO_ES)[c.id]||c.nombre)).join("")}${tarjeta("mezcla",itT("Mezcla"))}</div>
      <button type="button" id="impWpp">💬 ${itT("Jugar con un amigo")}</button>
      
    </div>`;
    const pintar=()=>{
      q("impCant").textContent=cant;
      if(cant<6&&cantImp===2)cantImp=1;
      raiz.querySelectorAll("#impImp button").forEach(b=>{b.classList.toggle("activo",Number(b.dataset.n)===cantImp);b.disabled=Number(b.dataset.n)===2&&cant<6;});
      const cont=q("impNombres"),previos=[...cont.querySelectorAll("input")].map(i=>i.value);
      previos.forEach((v,i)=>nombres[i]=v);
      cont.innerHTML="";
      for(let i=0;i<cant;i++){const inp=document.createElement("input");inp.type="text";inp.maxLength=14;inp.placeholder=itT("Jugador ")+(i+1);inp.value=nombres[i]||"";inp.oninput=()=>{nombres[i]=inp.value;guardar();};cont.appendChild(inp);}
    };
    pintar();
    q("impMenos").onclick=()=>{if(cant>MIN){cant--;guardar();pintar();}};
    q("impMas").onclick=()=>{if(cant<MAX){cant++;guardar();pintar();}};
    q("impImp").onclick=e=>{const b=e.target.closest("button[data-n]");if(!b||b.disabled)return;cantImp=Number(b.dataset.n);guardar();pintar();};
    q("impCats").onclick=e=>{const b=e.target.closest("button[data-cat]");if(!b)return;catId=b.dataset.cat;guardar();nuevaRonda();};
    q("impWpp").onclick=()=>PantallaFija.invitar("impostor",itT("Impostor"));
    if(q("impModos"))q("impModos").onclick=menuModos;
  }
  function elegirPalabra(){
    const todas=cats().flatMap(c=>c.palabras.map(w=>({w,cat:c})));
    const lista=catId==="mezcla"?todas:todas.filter(x=>x.cat.id===catId);
    /* Una sola memoria para todas las categorías (antes "mezcla" y cada categoría
       llevaban la cuenta por separado y una palabra podía volver a salir). */
    Vistas.unir("impostor");
    const libres=Vistas.filtrar("impostor",lista,x=>x.w);
    const p=libres[Math.floor(Math.random()*libres.length)];
    Vistas.marcar("impostor",p.w);return p;
  }
  function nuevaRonda(){
    const p=elegirPalabra(),idx=[...Array(cant).keys()];
    for(let i=idx.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[idx[i],idx[j]]=[idx[j],idx[i]];}
    ronda={palabra:p.w,cat:p.cat,impostores:idx.slice(0,cantImp),turno:0,empieza:Math.floor(Math.random()*cant)};
    for(let i=0;i<cant;i++)if(!(nombre(i) in puntos))puntos[nombre(i)]=0;
    PantallaFija.activar();
    pase();
  }
  function pantallaJuego(html){
    raiz.innerHTML=`<div class="qns-pantalla imp-juego"><button type="button" class="pf-salir" id="impSalir">${itT("✕ Salir")}</button>${html}</div>`;
    PantallaFija.confirmar(q("impSalir"),configurar,itT("¿Terminar la partida?"),{si:itT("Sí, terminar"),no:itT("No, seguir jugando")});
  }
  /* Reparto: "Pasale el celular a X" → ver palabra → ocultar y pasar. */
  function pase(){
    const i=ronda.turno;
    pantallaJuego(`<div class="imp-centro">${img("pasar")}<small>${i+1} ${itT("de")} ${cant}</small><div class="imp-quien">📱 ${itT("Pasale el celular a")}</div><div class="imp-nombre">${esc(nombre(i))}</div>
      <p class="imp-ayuda">${itT("Que nadie más mire la pantalla")}</p><button type="button" class="bb-pasar" id="impVer">${itT("👁 Ver mi palabra")}</button></div>`);
    q("impVer").onclick=ver;
  }
  function ver(){
    const i=ronda.turno,esImp=ronda.impostores.includes(i),ultimo=i===cant-1;
    /* La carta se da vuelta igual para todos (misma animación y tiempo): solo cambia el frente. */
    pantallaJuego(`<div class="imp-centro"><div class="imp-flip"><div class="imp-flip-in">
      <div class="imp-cara imp-dorso"><img src="${src("carta_dorso")}" alt="" draggable="false"></div>
      ${esImp
      ?`<div class="imp-cara imp-fr-imp"><img src="${src("carta_impostor")}" alt="" draggable="false"><div class="imp-en-carta"><div class="imp-rol">${itT("SOS EL IMPOSTOR")}</div><div class="imp-pista">${itT("Categoría")}: ${ronda.cat.emoji} ${esc(ronda.cat.nombre)}</div></div></div></div></div>
      <p class="imp-ayuda">${itT("Disimulá: escuchá a los demás y decí algo que encaje.")}</p>`
      :`<div class="imp-cara imp-fr-civil"><img src="${src("carta_palabra")}" alt="" draggable="false"><div class="imp-en-carta"><small>${itT("Tu palabra es")}</small><div class="imp-palabra">${esc(ronda.palabra)}</div></div></div></div></div>
      <p class="imp-ayuda">${itT("No la digas: decí algo relacionado.")}</p>`}
      <button type="button" class="bb-pasar" id="impListo">${ultimo?itT("Ya la vi · Empezar ➜"):itT("Ya la vi · Ocultar y pasar ➜")}</button></div>`);
    /* Igual para todos (sin sonido): que nadie se dé cuenta de quién es el impostor. */
    if(typeof vibrar==="function")vibrar(20);
    q("impListo").onclick=()=>{ronda.turno++;if(ronda.turno<cant)pase();else charla();};
  }
  function charla(){
    pantallaJuego(`<div class="imp-centro">${img("ronda")}<div class="imp-quien">🗣️ ${itT("Empieza")}</div><div class="imp-nombre">${esc(nombre(ronda.empieza))}</div>
      <p class="imp-ayuda">${itT("En ronda, cada uno dice <b>una palabra</b> relacionada con la suya. Pueden dar 2 o 3 vueltas.")}<br>${cantImp===2?itT("Hay <b>2 impostores</b>"):itT("Hay <b>1 impostor</b>")} ${itT("entre ustedes")} 👀</p>
      <button type="button" class="bb-pasar" id="impVotar">${itT("🗳️ Ir a votar")}</button></div>`);
    q("impVotar").onclick=votar;
  }
  function votar(){
    pantallaJuego(`<div class="imp-centro">${img("votar")}<div class="imp-quien">🗳️ ${itT("¿Quién es el impostor?")}</div><p class="imp-ayuda">${itT("Pónganse de acuerdo y toquen al más votado")}</p>
      <div class="imp-votos">${[...Array(cant).keys()].map(i=>`<button type="button" data-i="${i}">${esc(nombre(i))}</button>`).join("")}</div></div>`);
    raiz.querySelector(".imp-votos").onclick=e=>{const b=e.target.closest("button[data-i]");if(b)resultadoVoto(Number(b.dataset.i));};
  }
  function resultadoVoto(i){
    const atrapado=ronda.impostores.includes(i);
    if(!atrapado){fin(false,i);return;}
    sonar(660,.15,"sine",.06);sonar(990,.25,"triangle",.04);
    pantallaJuego(`<div class="imp-centro">${img("atrapado")}<div class="imp-carta"><div class="imp-rol imp-ok">🎯 ${itT("¡Atraparon a")+" "+esc(nombre(i))+"!"}</div>
      <p>${itT("Última chance: el impostor dice en voz alta cuál cree que es la palabra.")}</p></div>
      <div class="imp-dos-btn"><button type="button" class="bb-pasar" id="impNo">${itT("❌ No adivinó")}</button><button type="button" class="bb-pasar imp-gris" id="impSi">${itT("✔ Adivinó")}</button></div></div>`);
    q("impNo").onclick=()=>fin(true,i);q("impSi").onclick=()=>fin(false,i,true);
  }
  function fin(ganaronCiviles,votado,adivino){
    window.GYAAds?.complete("impostor",ronda);
    const imps=ronda.impostores.map(nombre);
    if(ganaronCiviles){for(let i=0;i<cant;i++)if(!ronda.impostores.includes(i))puntos[nombre(i)]=(puntos[nombre(i)]||0)+1;}
    else imps.forEach(n=>puntos[n]=(puntos[n]||0)+2);
    partidas++;guardar();
    if(ganaronCiviles){sonar(523,.15);setTimeout(()=>sonar(659,.15),140);setTimeout(()=>sonar(784,.3),280);}
    else{sonar(330,.2,"sawtooth",.04);setTimeout(()=>sonar(220,.35,"sawtooth",.04),180);}
    const titulo=ganaronCiviles?itT("🎉 ¡Ganaron los jugadores!"):adivino?itT("😈 ¡El impostor adivinó la palabra!"):itT("😈 ¡Ganó el impostor!");
    const tabla=Object.entries(puntos).sort((a,b)=>b[1]-a[1]).map(([n,p])=>`<li><span>${esc(n)}</span><b>${p}</b></li>`).join("");
    pantallaJuego(`<div class="mg-panel imp-panel imp-fin">${img(ganaronCiviles?"atrapado":"gano_impostor")}<h3>${titulo}</h3>
      <p>${imps.length>1?itT("Los impostores eran"):itT("El impostor era")} <b>${esc(imps.join(itT(" y ")))}</b>.<br>${itT("La palabra era")} <b>${esc(ronda.palabra)}</b>.${!ganaronCiviles&&!adivino?`<br>${itT("Votaron a")} ${esc(nombre(votado))}.`:""}</p>
      <div class="qs-sub">${itT("🏆 Puntos")}</div><ul class="imp-tabla">${tabla}</ul>
      <button type="button" class="mg-principal" id="impOtra">${itT("🔄 Otra ronda")}</button>
      <button type="button" id="impCambiar">${itT("👥 Cambiar jugadores")}</button></div>`);
    q("impOtra").onclick=nuevaRonda;q("impCambiar").onclick=configurar;
  }
  function salir(){cerrarConcurso();pararTrivia();trivia=null;if(raiz)PantallaFija.salir();if(raiz)raiz.remove();raiz=null;ronda=null;}
  return{abrir,salir,abrirTrivia:()=>{if(raiz&&esPrueba()){soloTrivia=true;estiloTrivia();menuTrivia();}},abrirInvitacion:code=>{if(raiz&&/^[A-HJ-NP-Z2-9]{6}$/.test(code))abrirConcurso(false,code);},partidasJugadas:()=>{cargar();return partidas;}};
})();
window.Impostor=Impostor;
