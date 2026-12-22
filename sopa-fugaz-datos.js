/* Sopa de letras: banco de palabras por tema (sin tildes; la Ñ se permite).
   Cada palabra sale una sola vez en todo el juego (gya_vistas_sopa); recién
   cuando se agotan todas vuelven a salir. Antes de agregar: node tests/auditar-palabras.cjs --md
   (ninguna puede estar en otro juego de respuesta única). */
/* 22/12/2026 (Gonzalo): temas rioplatenses. A quien no es de UY/AR (window.GyaRio) no le salen (salvo de vez en cuando). */
const SOPA_TEMAS_RIO=new Set(["Sabores y lugares conocidos","Ciudades del mapa","Mesa rioplatense","Carnaval y costumbres","Fauna del campo y el monte","Ritual del mate","Barrios de Montevideo","Argentina","Asado","Gauchos y tradición","Ríos, lagos y cerros","Lunfardo","Pueblos de la costa","Juegos de mesa"]);
const SOPA_DATOS={
  inicial:{nombre:"Sabores y lugares conocidos",palabras:[
      "PIBA","PIBE","BIRRA","PORTON","PUNTA","CHANGA","QUINTA","FERIA","ALJIBE",
      "BARRIO","VECINO","FIESTA","AMIGO","NOCHE","PATIO","SIESTA","CAMPO","CIELO","MACETA"
  ]},
  categorias:[
    {nombre:"Ciudades del mapa",palabras:[
      "SANCARLOS","FLORIDA","MERCEDES","CARMELO","CASTILLOS","BELLAUNION","MALDONADO","CARDONA",
      "FRAYBENTOS","ROSARIO","TRINIDAD","DOLORES","CHUY","JUNIN","PANDO","ATLANTIDA","TREINTA","MELO","PAROTEPE","JUANLACAZE",
      "NUEVAPALMIRA","LASPIEDRAS","AIGUA","SOLIS","ROSAMARIA"
    ]},
    {nombre:"Mesa rioplatense",palabras:[
      "CHORIPAN","MONDONGO","PUCHERO","MILANESA","GUISO","TORTA","CHURRO","MORCILLA",
      "CANELON","CAPELETIS","PASTELITO","FIAMBRE","RECORTES","BUÑUELO","CROQUETA","PIZZETA","ENSALADA","TORTILLA"
    ]},
    {nombre:"Carnaval y costumbres",palabras:[
      "CANDOMBERO","TAMBOR","PAPELITOS","TAMBORIL","COMPARSA","CABEZUDOS","LUBOLOS","GLOSA","PLATILLOS","SAMBA","MASCARITA",
      "HUMORISTAS","PLUMAS","LENTEJUELAS"
    ]},
    {nombre:"Fauna del campo y el monte",palabras:[
      "VENADO","PERDIZ","VIZCACHA","CUIS","TATU",
      "CHIMANGO","CALANDRIA","GORRION","AGUILUCHO","BIGUA","MACACHIN","CULEBRA","HURON",
      "AGUARA","CIERVO"
    ]},
    {nombre:"Flora y paisaje de campo",palabras:[
      "ALFALFA","TREBOL","PASTIZAL","MONTE","TRANQUERA","PRADERA","CORRAL","TALA",
      "ARRAYAN","PITANGA","PALMAR","SIERRA","LADERA","QUEBRADA","ALAMO","SAUCE","PINO","ACACIA",
      "PARAISO","TUNA","CARDO","ORTIGA","MANZANILLA"
    ]},
    {nombre:"Fútbol de potrero",palabras:[
      "ARQUERO","HINCHA","CANCHA","GOLEADOR","MUNDIAL","DEFENSA","DELANTERO","ARBITRO","ARCO",
      "TACO","CAMISETA","BOTINES","PIQUE","LATERAL","OFFSIDE","BOMBOS","TARJETA","TITULAR","SUPLENTE","AREA",
      "PALO","TRAVESAÑO"
    ]},
    {nombre:"Playa y balneario",palabras:[
      "MEDANO","BALNEARIO","MAREA","CAMPING","BRONCEADOR","OLEAJE","FOGATA","COSTANERA","FARO","MUELLE","OLAS","ARENA",
      "REPOSERA","BALDE","PALITA","ESCOLLERA","BOYA","ALMEJA","BERBERECHO","MEJILLON","TOLDO","PARADOR","BIKINI","PROTECTOR",
      "GORRO","LENTES","CASTILLO"
    ]},
    {nombre:"Ritual del mate",palabras:[
      "ENSILLAR","LAVADO","PAVA","MATECITO","CEBAR","MATERA","AZUCAR","CEBADOR","RONDA","AGUA",
      "AMARGO","DULCE","AZUCARERA","CURADO","HERVIDO","CHIMARRAO","BOQUILLA","FILTRO","BOLSO","ALGARROBO","CUERO","VIROLA"
    ]},
    {nombre:"Barrios de Montevideo",palabras:[
      "BUCEO","CORDON","PARQUERODO","AGUADA","REDUCTO","PRADO","CERRITO","UNION","MAROÑAS","COLON","SAYAGO","PEÑAROL","CASABO",
      "MANGA","CASAVALLE","GOES","JACINTOVERA","LARRAÑAGA","TRESCRUCES","BELVEDERE","NUEVOPARIS","LATEJA","CAPURRO","BELLAVISTA","PUNTAGORDA"
    ]},
    {nombre:"Argentina",palabras:[
      "BUENOSAIRES","CORDOBA","MENDOZA","TUCUMAN","SALTA","SANTAFE","PARANA","CORRIENTES","POSADAS","NEUQUEN","BARILOCHE","MARDELPLATA","LAPLATA","BAHIABLANCA",
      "SANJUAN","SANLUIS","CATAMARCA","LARIOJA","FORMOSA","RESISTENCIA","RAWSON","VIEDMA","CALAFATE","TANDIL","GUALEGUAYCHU","CONCORDIA","QUILMES","LANUS",
      "AVELLANEDA","MORON"
    ]},
    {nombre:"Asado",palabras:[
      "BRASAS","CARBON","PARRILLERO","VACIO","ENTRAÑA","COSTILLA","TIRA","MATAMBRITO","SALMUERA","RIÑONES","ENTRECOT",
      "COLITA","PICAÑA","CUADRIL","PULPA","PAMPLONA","LECHON","CORDERO","PARRILLADA","ASADITO","JUGOSO"
    ]},
    {nombre:"Amor y amigos",palabras:[
      "AMOR","BESO","ABRAZO","CARTA","NOVIO","NOVIA","CITA","AMIGA","TERNURA","ROMANCE","PAREJA","FLECHAZO","SUSPIRO","CARIÑO",
      "MIMOS","PIROPO","BODA","PROMESA","CELOS","AMISTAD","COMPAÑERO","CONFIANZA","LEALTAD","SONRISA","ALEGRIA","RISA","SECRETO","FLORES"
    ]},
    {nombre:"Noche y espacio",palabras:[
      "LUNA","PLANETA","COSMOS","ORBITA","NEBULOSA","METEORITO","VENUS","JUPITER","SATURNO","MERCURIO","NEPTUNO","URANO","OSAMAYOR",
      "GRAVEDAD","CRATER","ASTEROIDE","LUCERO","ESTRELLADO","MADRUGADA","OSCURIDAD"
    ]},
    {nombre:"Música y tango",palabras:[
      "CONTRABAJO","CUMBIA","MURGUISTA","BATERIA","ARPA","CHARANGO","ACORDE","PARTITURA","CANTOR","CANCION","RITMO","COMPAS",
      "DISCO","VINILO","ESCENARIO","RECITAL","MICROFONO","PARLANTE","AFINADOR"
    ]},
    {nombre:"La casa",palabras:[
      "LIVING","BAÑO","TERRAZA","ALTILLO","SOTANO","GARAJE","PASILLO","PERSIANA","PUERTA","TIMBRE","TECHO","PARED",
      "PISO","CERCO"
    ]},
    {nombre:"Muebles",palabras:[
      "MESITA","ROPERO","CAJONERA","COMODA","ESTANTE","BANQUETA","TABURETE","CAMA","CUCHETA","APARADOR","MECEDORA",
      "BAUL","BIOMBO","CUNA","RINCONERA"
    ]},
    {nombre:"En la cocina",palabras:[
      "BATIDORA","CACEROLA","ESPUMADERA","PALOTE","TAZON","PLATO","VASO","COPA","CUBIERTOS","CUCHILLO","ESPATULA",
      "MORTERO","PAVITA","REPASADOR"
    ]},
    {nombre:"Ropa y abrigo",palabras:[
      "PANTALON","POLLERA","CAMISA","SACO","BOINA","ALPARGATAS","BOTAS","SANDALIAS","MEDIAS","CALZONCILLO","CAMISON","TIRADORES",
      "CAPUCHA","SHORT","JOGGING","POLERA"
    ]},
    {nombre:"Escuela",palabras:[
      "GOMA","TUNICA","MOÑA","DEBERES","BOLETIN","CARTUCHERA","CRAYOLAS","PLASTICINA","TERRAQUEO","MAPAMUNDI","DICTADO","ESCRITO",
      "DIRECTORA","CANTINA","SALON"
    ]},
    {nombre:"Oficios",palabras:[
      "ALMACENERO","PINTOR","CONTADOR","COSTURERA","ZAPATERO","ESQUILADOR","ALMACENERA","KIOSQUERO","HELADERO","LECHERO",
      "CHACARERO","CAPATAZ","INGENIERO","PROFESOR","FISCAL","ACTUARIO","RELOJERO","JOYERO","ORFEBRE","TAPICERO","VIDRIERO","CERRAJERO","GOMERO","CHAPISTA",
      "TORNERO","SOLDADOR","GRUISTA","ESTIBADOR","MARINERO","GUARDIA","SERENO","PORTERA","MODISTA","SASTRE","BARBERO","MASAJISTA","KINESIOLOGO","PSICOLOGA",
      "FARMACEUTICO","LOCUTOR"
    ]},
    {nombre:"El campo",palabras:[
      "POTRILLO","TERNERO","NOVILLO","VAQUILLONA","CARNERO","YEGUA","MONTURA","RIENDA","COSECHA",
      "ARADO","SEMBRADO","SILO"
    ]},
    {nombre:"Gauchos y tradición",palabras:[
      "CHINA","PAISANO","GUITARRERO","GUAYACA","PAÑUELO","CRIOLLO","PATRIADA","CIELITO","MEDIACAÑA",
      "RANCHERA","CHACARERA","MALAMBO"
    ]},
    {nombre:"Transporte",palabras:[
      "REMISE","TRENCITO","TRANVIA","CAMIONETA","BALSA","BUQUE","TRACTORCITO","TROLEBUS","MICRO","TAXIMETRO","ACOPLADO","VAGON","ANDEN","PEAJE",
      "RUTA","AUTOPISTA","CARRETERA","TUNEL","GARITA","ESTACION","COMBUSTIBLE","GASOIL","MANUBRIO","PEDAL","CADENA","FRENO","EMBRAGUE","PALANCA",
      "PARABRISAS","PATENTE","CAPOT"
    ]},
    {nombre:"Cuerpo humano",palabras:[
      "CABEZA","CABELLO","FRENTE","CEJAS","PESTAÑAS","MEJILLA","BOCA","LABIOS","DIENTES","LENGUA","BARBILLA","CUELLO","HOMBRO","BRAZO",
      "CODO","MUÑECA","MANO","DEDOS","UÑAS","PECHO","ESPALDA","CINTURA","CADERA","TOBILLO","TALON","PULMON","ESTOMAGO","HIGADO",
      "RIÑON"
    ]},
    {nombre:"Frutas",palabras:[
      "POMELO","FRAMBUESA","ARANDANO","DAMASCO","PELON","MEMBRILLO","HIGO","MELON","MANGO","PALTA","COCO","GUAYABA","MARACUYA",
      "GRANADA","PERA","NISPERO","MORA"
    ]},
    {nombre:"Verduras y huerta",palabras:[
      "LECHUGA","ACELGA","ESPINACA","REPOLLO","BROCOLI","COLIFLOR","PEPINO","MORRON","PUERRO","BONIATO","ARVEJAS","CHAUCHAS",
      "APIO","RABANITO","RUCULA","PEREJIL","ALBAHACA","ROMERO","TOMILLO"
    ]},
    {nombre:"Dulces y panadería",palabras:[
      "CROISSANT","BOLADEFRAILE","ROSCA","PANDULCE","BOMBON","CARAMELO","MERENGUE","PIONONO","CHURROS","POSTRE","MOUSSE","MAZAPAN",
      "BOLITAS","OBLEA"
    ]},
    {nombre:"Bebidas",palabras:[
      "GASEOSA","SODA","LICUADO","CHOCOLATADA","GRAPPAMIEL","GRAPPA","MEDIOYMEDIO","SANGRIA","FERNET","SIDRA","CHAMPAGNE",
      "AGUATONICA","TINTO","MOSTO","COCTEL"
    ]},
    {nombre:"Deportes",palabras:[
      "VOLEIBOL","HANDBOL","SURFING","MARATON","TRIATLON","TAEKWONDO","LUCHA","SQUASH","PALETA","CANASTA","DOBLE","TRIPLE","SAQUE","BLOQUEO",
      "PIRUETA","PODIO","TROFEO","LIGA","TORNEO","FINAL","SEMIFINAL","ENTRENADOR","HINCHAS","CAMPEONATO","OLIMPIADA","RECORD","CRONOMETRO","SILBATO"
    ]},
    {nombre:"Clima y tiempo",palabras:[
      "LLUVIA","LLOVIZNA","TORMENTA","HELADA","ESCARCHA","NIEBLA","RAFAGA","BRISA","NUBARRON","CALOR","FRIO",
      "TEMPLADO","SOLEADO","NUBLADO","PRIMAVERA"
    ]},
    {nombre:"Mar y pesca",palabras:[
      "CORVINA","PESCADILLA","BROTOLA","LENGUADO","MERLUZA","ANCHOA","BRECA","LISA","SARGO","BAGRE","TARARIRA","SURUBI","CARNADA",
      "PLOMADA","SEDAL","REEL","MOJARRA","TIBURONCITO","PULPITO","CALAMAR","LANGOSTINO","CAMARON","LOBOMARINO"
    ]},
    {nombre:"Herramientas",palabras:[
      "ALICATE","PINZA","TALADRO","LIJA","LLAVEINGLESA","TENAZA","CINCEL","FORMON","NIVEL","METRO","CLAVO","TORNILLO","TUERCA",
      "ARANDELA","BULON","TARUGO","PALA","AZADA","HACHA","TIJERON","AMOLADORA"
    ]},
    {nombre:"Familia",palabras:[
      "ABUELO","ABUELA","PADRE","MADRE","HERMANO","HERMANA","PRIMO","PRIMA","SOBRINO","SOBRINA","NIETO","NIETA","BISABUELO","SUEGRO",
      "NUERA","CUÑADO","CUÑADA","PADRINO","MADRINA","AHIJADO","GEMELOS","MELLIZOS","HIJASTRO","PADRASTRO"
    ]},
    {nombre:"Emociones",palabras:[
      "FELICIDAD","TRISTEZA","ENOJO","MIEDO","SORPRESA","ASCO","VERGUENZA","ORGULLO","ANSIEDAD","CALMA","EUFORIA","TERROR","ALIVIO","ESPERANZA",
      "ILUSION","BRONCA","BAJON","EMOCION","ENTUSIASMO","PACIENCIA","ANGUSTIA","ENVIDIA","GRATITUD","CULPA"
    ]},
    {nombre:"Juegos de la infancia",palabras:[
      "PALITROQUES","PATINES","CARRERA","EMBOLSADOS","PIEDRAPAPEL","TATETI","MANCHAVENENO","PELOTITA","SOLDADITO","AUTITO","TITERES","SUBIBAJA","PATINETA","TRICICLO",
      "CHAPITAS","FIGURITAS","BURBUJAS","QUEMADO","ELASTICO","GALLITOCIEGO","MARIONETA","PELOTERO","CASITA"
    ]},
    {nombre:"Cumpleaños y fiesta",palabras:[
      "GLOBOS","VELITAS","GUIRNALDA","PIÑATA","BRINDIS","PISTA","BAILE","TORTITA","CUMPLEAÑERO","REGALITO","MOÑITO","CONFITES","SANGUCHITOS",
      "BOCADITOS","FIESTERO","TRASNOCHE","FESTEJO","FOTOS"
    ]},
    {nombre:"Animales de granja",palabras:[
      "TORO","BUEY","CERDO","GALLO","POLLITO","PATO","GANSO","PAVO","CONEJO","CABRA","MULA","PONI","OVEJITA","CORDERITO",
      "PALOMO","CODORNIZ","AVESTRUZ","ALPACA"
    ]},
    {nombre:"Insectos y bichos",palabras:[
      "AVISPA","MOSCA","POLILLA","LIBELULA","LANGOSTA","CUCARACHA","VAQUITA","ALACRAN","CIEMPIES","LOMBRIZ","BABOSA","CARACOLA","GARRAPATA","PULGA",
      "PIOJO","CHINCHE","MAMBORETA","CIGARRA","TABANO","GUSANO","TERMITA","JEJEN","BICHOBOLITA","CHICHARRA"
    ]},
    {nombre:"Aves del mundo",palabras:[
      "AGUILA","HALCON","COTORRA","PELICANO","CISNE","CUERVO","GOLONDRINA","CANARIO","GAVILAN","BUITRE","PETREL",
      "ALBATROS","GARZAMORA","PICAFLOR","CHORLITO","GAVIOTIN","RAYADOR","PERICO","CACATUA","GUACAMAYO"
    ]},
    {nombre:"Animales salvajes",palabras:[
      "LEON","CHIMPANCE","MONO","PANDA","HIENA","GUEPARDO","PUMA","PEREZOSO","ARMADILLO","ALCE","BISONTE","ANTILOPE","GACELA","BUFALO",
      "LINCE","CHACAL","COYOTE","ZORRILLO","ORANGUTAN","BABUINO","LEMUR","TAPIR","OCELOTE","CASTOR","MARMOTA","ERIZO","TOPO","SURICATA",
      "WOMBAT"
    ]},
    {nombre:"Países",palabras:[
      "ARGENTINA","BRASIL","PARAGUAY","CHILE","BOLIVIA","PERU","ECUADOR","COLOMBIA","VENEZUELA","CUBA","ESPAÑA","ITALIA","FRANCIA","ALEMANIA",
      "PORTUGAL","INGLATERRA","IRLANDA","ESCOCIA","GRECIA","TURQUIA","MARRUECOS","JAPON","INDIA","RUSIA","AUSTRALIA","SUECIA","NORUEGA"
    ]},
    {nombre:"Capitales",palabras:[
      "ASUNCION","SANTIAGO","LIMA","QUITO","BOGOTA","CARACAS","LAPAZ","BRASILIA","BERLIN","LISBOA","DUBLIN","ATENAS","ELCAIRO","PEKIN",
      "MOSCU","OTTAWA","CANBERRA","ESTOCOLMO","OSLO","VIENA","PRAGA","VARSOVIA","BUDAPEST","AMSTERDAM","BRUSELAS"
    ]},
    {nombre:"Ríos, lagos y cerros",palabras:[
      "RIODELAPLATA","RIONEGRO","SANTALUCIA","CEBOLLATIRIO","YAGUARON","TACUARI","QUEGUAY","DAYMAN","ARAPEY","CUAREIM","OLIMAR","LAGUNAMERIN","LAGUNAGARZON","PANDEAZUCAR",
      "VALLEDELEDEN"
    ]},
    {nombre:"Supermercado",palabras:[
      "CARRITO","CAJERA","GONDOLA","ETIQUETA","OFERTA","TICKET","BOLSITA","CONGELADOS","LACTEOS","FIAMBRERIA","ALMACEN","ARROZ","ACEITE",
      "GALLETAS","HUEVOS","DETERGENTE","SHAMPOO"
    ]},
    {nombre:"Ciudad y barrio",palabras:[
      "PARQUE","CALLE","BOULEVARD","ROTONDA","KIOSKO","PARADA","CONVENTILLO","MONOAMBIENTE","AZOTEAS","BARANDA","FAROLA","CABINA","BUZONES",
      "GRAFITI","BICISENDA","CICLOVIA","TERMINAL"
    ]},
    {nombre:"Hospital y salud",palabras:[
      "SANATORIO","EMERGENCIA","CAMILLA","VENDA","CURITA","PASTILLA","RADIOGRAFIA","ECOGRAFIA","ANALISIS","PEDIATRA","PACIENTE","MULETA","TAPABOCAS",
      "ALCOHOL","ALGODON"
    ]},
    {nombre:"Tecnología",palabras:[
      "CELULAR","COMPUTADORA","TABLET","MOUSE","PANTALLA","AURICULARES","CABLE","WIFI","INTERNET","CORREO","MENSAJE","USUARIO","APLICACION","DESCARGA",
      "CARPETA","IMPRESORA","ROUTER","CAMARA","SELFIE","VIDEOLLAMADA","EMOJI"
    ]},
    {nombre:"Cine y televisión",palabras:[
      "PELICULA","ESTRENO","TAQUILLA","BUTACA","ACTRIZ","ACTOR","GUION","ESCENA","RODAJE","TRAILER","SECUELA","SAGA","DOCUMENTAL",
      "TELENOVELA","SERIE","CAPITULO","TEMPORADA","PROGRAMA","CONDUCTOR"
    ]},
    {nombre:"Navidad y fiestas",palabras:[
      "ARBOLITO","PESEBRE","PAPANOEL","REYESMAGOS","CAMELLOS","CUETES","PANDULCERO","TURRONES","NUECES","VILLANCICO","CAMPANA","ESTRELLITA","REGALOS","MEDIANOCHE",
      "NOCHEBUENA","CARNAVALITO","PASCUAS","HUEVITOS"
    ]},
    {nombre:"Viajes",palabras:[
      "MOCHILERO","PASAJE","TERMINALES","HOSTEL","CARPA","EXCURSION","GUIA","TURISTA","SOUVENIR","POSTAL","ESCALA","DESTINO","AVENTURA","VACACIONES",
      "FERIADO"
    ]},
    {nombre:"Baño",palabras:[
      "BIDET","LAVATORIO","TOALLON","JABONERA","CEPILLO","DENTIFRICO","AFEITADORA","PERFUME","ALGODONES","HISOPOS","BOTIQUIN","CORTINITA","ALFOMBRITA"
    ]},
    {nombre:"Jardín",palabras:[
      "SEMILLAS","ROSAL","MARGARITA","HORTENSIA","CLAVEL","TULIPAN","LIRIO","CACTUS","GLICINA","BUGANVILIA","CESPED",
      "PODADORA","BORDEADORA","ABONO","COMPOST"
    ]},
    {nombre:"Lunfardo",palabras:[
      "MINA","CHABON","GURISA","BONDIS","ESCABIO","YUTA","BACAN","CHETO","GROSO","BIRRITA","FAYUTO","CHORRO","GARRON"
    ]},
    {nombre:"Colores y formas",palabras:[
      "VERDE","NARANJITA","ROSA","NEGRO","CREMA","CORAL","ZAFIRO","CIRCULO","CUADRADO","TRIANGULO","RECTANGULO","ROMBO","OVALO","ESFERA",
      "CUBO","CILINDRO","PENTAGONO","HEXAGONO","ESPIRAL","LUNARES","RAYAS","CUADRILLE","PASTEL","FLUOR","TORNASOL","DEGRADE","MATIZ",
      "TONO"
    ]},
    {nombre:"Números y medidas",palabras:[
      "TRES","CUATRO","CINCO","SEIS","SIETE","OCHO","NUEVE","DIEZ","ONCE","DOCE","VEINTE","CIEN","MILLON","MEDIA",
      "CUARTO","GRAMO","LITRO","METROS","CENTIMETRO","HECTAREA","CUADRA","LEGUA","PULGADA"
    ]},
    {nombre:"Días y fechas",palabras:[
      "MARTES","MIERCOLES","JUEVES","VIERNES","SABADO","ENERO","FEBRERO","MARZO","ABRIL","MAYO","JUNIO","JULIO","AGOSTO","SETIEMBRE",
      "OCTUBRE","DICIEMBRE","FERIADOS","QUINCENA","SEMANA","FINDE","MAÑANA","TARDECITA","ANOCHE","PASADO","AGENDA"
    ]},
    {nombre:"Útiles de oficina",palabras:[
      "ABROCHADORA","CLIPS","CHINCHES","PERFORADORA","SOBRE","ESTAMPILLA","SELLO","TAMPON","CARPETITA","BIBLIORATO","RESALTADOR","CORRECTOR","POSTIT","FOTOCOPIA",
      "PLANILLA","EXPEDIENTE","FORMULARIO","ARCHIVERO"
    ]},
    {nombre:"Pueblos de la costa",palabras:[
      "AGUASDULCES","LAPEDRERA","LAJUANITA","SOLANA","SANFRANCISCO","PORTEZUELO","ELPINAR","SHANGRILA","LAFLORESTA","COSTAAZUL","NEPTUNIA","KIYU"
    ]},
    {nombre:"Cosas del almacén",palabras:[
      "FIDEITOS","GALLETA","MAICENA","POLVORIN","LEVADURA","PIMIENTA","COMINO","PIMENTON","NUEZMOSCADA","CANELA","VAINILLA","CACAO","MAYONESA","ACEITUNAS",
      "PICKLES","ARVEJITAS","ATUN","SARDINAS","CABALLA","LECHEENPOLVO","CEREALES","GRANOLA"
    ]},
    {nombre:"Instrumentos y sonidos",palabras:[
      "CAMPANITA","SILBIDO","APLAUSO","TAMBORILEO","MARACAS","PANDERETA","CASTAÑUELAS","XILOFONO","OBOE","CLARINETE","FAGOT","TROMBON","TUBA","CORNETA",
      "ARMONICA","BANJO","MANDOLINA","VIOLONCHELO","CELLO","SINTETIZADOR","GUIRO","CAJON","BONGO","TIMBAL","GONG"
    ]},
    {nombre:"Naturaleza",palabras:[
      "BOSQUE","SELVA","MONTAÑA","LAGUNA","PENINSULA","BAHIA","GOLFO","ESTRECHO","CANAL","PLAYITA","ACANTILADO","CUEVA",
      "GRUTA","VALLE","MESETA","LLANURA","COLINA","ROCA","PIEDRA","ARENISCA","BARRO","MUSGO","LIQUEN","HONGO"
    ]},
    {nombre:"Sentidos y acciones",palabras:[
      "MIRAR","ESCUCHAR","OLER","TOCAR","PROBAR","SALTAR","CORRER","CAMINAR","NADAR","BAILAR","CANTAR","REIR","LLORAR","DORMIR",
      "SOÑAR","COCINAR","LIMPIAR","BARRER","PLANCHAR","LAVAR","ESCRIBIR","LEER","DIBUJAR","PINTAR","JUGAR","GANAR","PERDER","BUSCAR",
      "ENCONTRAR","ESCONDER"
    ]},
    {nombre:"Fiesta de quince",palabras:[
      "VALS","PEINADO","MAQUILLAJE","CENTRODEMESA","SOUVENIRS","VELAS","CEREMONIA","DISCURSO","MADRINAS","CARIOCA","COTILLONES"
    ]},
    {nombre:"Personajes de cuento",palabras:[
      "PRINCESA","PRINCIPE","DRAGON","BRUJA","GIGANTE","ENANITO","CABALLERO","REINA","OGRO","HECHICERO","MOMIA","ZOMBI","VIKINGO","NINJA",
      "SAMURAI","CASTILLITO"
    ]},
    {nombre:"Juegos de mesa",palabras:[
      "DADOS","FICHAS","TABLERO","GENERALA","CHINCHON","TUTE","CANASTITA","BURACO","DAMAS","BINGO","NAIPES","BARAJA","ESPADAS",
      "BASTOS","COPAS","OROS","COMODIN","ANCHO","SIETEDEORO","RETRUCO"
    ]},
    {nombre:"Mundo del colegio",palabras:[
      "LICEO","FACULTAD","BACHILLERATO","MATERIA","PARCIAL","CREDITOS","SEMESTRE","TESIS","BECA","DOCENTE","ALUMNO","CLASE","HORARIO","FALTA",
      "RECUPERACION","AULA","LABORATORIO","BIBLIOTECAS","GIRA","EXCURSIONES"
    ]}
  ]
};
/* Palabras del banco que tienen un dibujo claro: en algunos niveles se muestra
   el dibujo en vez de la palabra (hay que adivinar cuál es y después buscarla). */
const SOPA_DIBUJOS={
  ARANDANO:"🫐",MELON:"🍈",MANGO:"🥭",PALTA:"🥑",COCO:"🥥",PERA:"🍐",
  LECHUGA:"🥬",BROCOLI:"🥦",PEPINO:"🥒",MORRON:"🫑",BERENJENA:"🍆",ARVEJAS:"🫛",
  CARAMELO:"🍬",GALLETITA:"🍪",ENSALADA:"🥗",TORTA:"🎂",
  CHAMPAGNE:"🍾",COCTEL:"🍸",CORTADO:"☕",TINTO:"🍷",
  PANTALON:"👖",CAMISA:"👔",BOTAS:"👢",SANDALIAS:"👡",MEDIAS:"🧦",SHORT:"🩳",GORRO:"🧢",LENTES:"🕶️",BIKINI:"👙",
  OLAS:"🌊",CASTILLO:"🏰",BALDE:"🪣",
  TRANVIA:"🚋",CAMIONETA:"🛻",VAGON:"🚃",TROLEBUS:"🚎",BUQUE:"🚢",
  BOCA:"👄",LABIOS:"💋",DIENTES:"🦷",LENGUA:"👅",MANO:"✋",PULMON:"🫁",BRAZO:"💪",
  TORO:"🐂",CERDO:"🐖",GALLO:"🐓",POLLITO:"🐣",PATO:"🦆",PAVO:"🦃",CONEJO:"🐇",CABRA:"🐐",
  MOSCA:"🪰",CUCARACHA:"🪳",VAQUITA:"🐞",ALACRAN:"🦂",LOMBRIZ:"🪱",GUSANO:"🐛",
  AGUILA:"🦅",CISNE:"🦢",LEON:"🦁",MONO:"🐒",PANDA:"🐼",PEREZOSO:"🦥",BISONTE:"🦬",ERIZO:"🦔",CASTOR:"🦫",
  ZORRO:"🦊",CIERVO:"🦌",PALOMA:"🕊️",CULEBRA:"🐍",
  LLUVIA:"🌧️",TORMENTA:"⛈️",NIEBLA:"🌫️",NEVADA:"🌨️",SOLEADO:"☀️",NUBLADO:"☁️",
  LUNA:"🌙",PLANETA:"🪐",METEORITO:"☄️",
  BATERIA:"🥁",MICROFONO:"🎤",DISCO:"💿",MARACAS:"🪇",BANJO:"🪕",
  TORNILLO:"🔩",HACHA:"🪓",
  CELULAR:"📱",COMPUTADORA:"💻",MOUSE:"🖱️",CAMARA:"📷",IMPRESORA:"🖨️",
  GLOBOS:"🎈",PIÑATA:"🪅",REGALITO:"🎁",ARBOLITO:"🎄",PAPANOEL:"🎅",CAMPANA:"🔔",
  DADOS:"🎲",NAIPES:"🃏",PRINCESA:"👸",DRAGON:"🐉",OGRO:"👹",ZOMBI:"🧟",NINJA:"🥷",
  TULIPAN:"🌷",CACTUS:"🌵",MARGARITA:"🌼",ROSAL:"🌹",PINO:"🌲",TREBOL:"☘️",
  CALAMAR:"🦑",CAMARON:"🦐",PULPITO:"🐙",TROFEO:"🏆",CRONOMETRO:"⏱️",ARCO:"🥅",
  CARRITO:"🛒",ARROZ:"🍚",HUEVOS:"🥚",PASTILLA:"💊",CURITA:"🩹",MULETA:"🩼",CARPA:"⛺",
  CLIPS:"📎",LAPIZ:"✏️",ESPIRAL:"🌀",ABUELO:"👴",ABUELA:"👵",MIEDO:"😱",ENOJO:"😠",
  NADAR:"🏊",CORRER:"🏃",DORMIR:"😴",LEER:"📖",PELICULA:"🎬",CASCADA:"🏞️",HONGO:"🍄",ROCA:"🪨"
};

const SOPA_DATOS_EN={"inicial":{"nombre":"Everyday life","palabras":["HOUSE","CHAIR","TABLE","PHONE","WATCH","CLOCK","PAPER","PENCIL","WINDOW","DOOR","FLOOR","CEILING","GARDEN","BOTTLE","POCKET"]},"categorias":[{"nombre":"Friendship","palabras":["FRIEND","FAMILY","SMILE","TRUST","KINDNESS","LAUGHTER","SUPPORT","RESPECT","HONESTY","PROMISE","HUGS","SHARING","CARING","PATIENCE","LOYALTY"]},{"nombre":"Fruit","palabras":["APPLE","BANANA","ORANGE","PEACH","PEAR","GRAPES","MELON","MANGO","KIWI","PLUM","CHERRY","LEMON","PAPAYA","PINEAPPLE","BLUEBERRY"]},{"nombre":"Vegetables","palabras":["CARROT","POTATO","TOMATO","ONION","GARLIC","LETTUCE","SPINACH","CABBAGE","BROCCOLI","CUCUMBER","EGGPLANT","RADISH","PUMPKIN","CELERY","PEPPER"]},{"nombre":"Farm animals","palabras":["HORSE","SHEEP","GOAT","DONKEY","CHICKEN","ROOSTER","DUCK","TURKEY","RABBIT","CATTLE","PIGLET","GOOSE","CALF","LAMB","PONY"]},{"nombre":"Wild animals","palabras":["LION","TIGER","ELEPHANT","GIRAFFE","ZEBRA","LEOPARD","RHINO","HIPPO","MONKEY","GORILLA","PANDA","HYENA","JACKAL","ANTELOPE"]},{"nombre":"Forest animals","palabras":["SQUIRREL","BADGER","RACCOON","DEER","BEAVER","OTTER","HEDGEHOG","WEASEL","MOOSE","WOLF","FOXES","BOARS","CHIPMUNK","MARTEN","LYNX"]},{"nombre":"Birds","palabras":["EAGLE","SPARROW","PARROT","OWLS","PIGEON","SWALLOW","ROBIN","FALCON","OSTRICH","PENGUIN","FLAMINGO","PELICAN","PEACOCK","SEAGULL","KINGFISHER"]},{"nombre":"Ocean creatures","palabras":["WHALE","DOLPHIN","SHARK","OCTOPUS","SQUID","SEAL","WALRUS","LOBSTER","CRAB","SHRIMP","JELLYFISH","STARFISH","TURTLE","ANCHOVY","SALMON"]},{"nombre":"Insects","palabras":["BUTTERFLY","LADYBUG","BEETLE","MOSQUITO","DRAGONFLY","GRASSHOPPER","CRICKET","HORNET","WASPS","MOTH","FIREFLY","CICADA"]},{"nombre":"Trees and flowers","palabras":["MAPLE","WILLOW","BIRCH","CEDAR","SPRUCE","OAKS","PALMS","TULIP","ROSE","DAISY","ORCHID","LILAC","JASMINE","CLOVER","SUNFLOWER"]},{"nombre":"Weather","palabras":["RAIN","CLOUD","STORM","LIGHTNING","SNOW","HAIL","WIND","BREEZE","FOGGY","FROST","CYCLONE","DRIZZLE"]},{"nombre":"Space","palabras":["PLANET","COMET","GALAXY","NEBULA","ASTEROID","METEOR","ROCKET","ORBIT","SATELLITE","COSMOS","ECLIPSE","GRAVITY","JUPITER","NEPTUNE"]},{"nombre":"Geography","palabras":["MOUNTAIN","VALLEY","RIVER","OCEAN","ISLAND","DESERT","CLIFF","FOREST","LAKE","HARBOR","DELTA","LAGOON","GLACIER","VOLCANO"]},{"nombre":"World cities","palabras":["LONDON","PARIS","BERLIN","MADRID","ROME","DUBLIN","LISBON","ATHENS","OSLO","VIENNA","TOKYO","SEOUL","CAIRO","SYDNEY","TORONTO"]},{"nombre":"Countries","palabras":["CANADA","BRAZIL","URUGUAY","ARGENTINA","MEXICO","SPAIN","FRANCE","GERMANY","ITALY","NORWAY","SWEDEN","JAPAN","CHINA","INDIA","KENYA"]},{"nombre":"Beach","palabras":["SAND","SURF","WAVES","SHELLS","TOWEL","BUCKET","SWIMSUIT","DUNES","BOARDWALK","PIER","LIFEGUARD","SEASHORE","UMBRELLA"]},{"nombre":"Travel","palabras":["PASSPORT","TICKET","LUGGAGE","SUITCASE","HOTEL","HOSTEL","AIRPORT","STATION","JOURNEY","TOURIST","GUIDE","HOLIDAY","VACATION","CHECKIN","BOARDING"]},{"nombre":"Transport","palabras":["AIRPLANE","BICYCLE","SCOOTER","TRAIN","TRUCK","TAXI","TRAM","FERRY","SAILBOAT","MOTORBIKE","HELICOPTER","TRACTOR","AMBULANCE","CARRIAGE"]},{"nombre":"Football","palabras":["SOCCER","GOALKEEPER","STRIKER","REFEREE","STADIUM","PENALTY","CORNER","TACKLE","DRIBBLE","TROPHY","LEAGUE","MATCH","JERSEY","WHISTLE"]},{"nombre":"Sports","palabras":["TENNIS","RUGBY","HOCKEY","CRICKET","BASEBALL","VOLLEYBALL","CYCLING","SWIMMING","BOXING","SKATING","ROWING","FENCING","BADMINTON"]},{"nombre":"Music","palabras":["GUITAR","PIANO","VIOLIN","CELLO","TRUMPET","FLUTE","DRUMS","BANJO","HARP","CLARINET","OBOE","TROMBONE","CYMBALS","SAXOPHONE"]},{"nombre":"Kitchen","palabras":["FORK","SPOON","KNIFE","PLATE","BOWL","KETTLE","TOASTER","BLENDER","GRATER","WHISK","OVEN","FRIDGE","SAUCEPAN","SKILLET","LADLE"]},{"nombre":"Meals","palabras":["BREAKFAST","LUNCH","DINNER","SUPPER","SANDWICH","OMELET","WAFFLE","BURGER","PIZZA","PASTA","STEW","SALAD","RISOTTO","LASAGNA"]},{"nombre":"Desserts","palabras":["CAKE","PUDDING","BROWNIE","MUFFIN","DONUT","TRIFLE","SUNDAE","FUDGE","TART","SORBET","CHEESECAKE","MERINGUE"]},{"nombre":"Drinks","palabras":["WATER","COFFEE","TEACUP","JUICE","LEMONADE","SMOOTHIE","MILKSHAKE","COCOA","SODA","CIDER","ESPRESSO","LATTE","MOCHA","CHAI"]},{"nombre":"Clothing","palabras":["SHIRT","TROUSERS","JACKET","COAT","DRESS","SKIRT","SOCKS","SHOES","BOOTS","SCARF","GLOVES","SWEATER","HOODIE","SHORTS","SANDALS"]},{"nombre":"School","palabras":["TEACHER","STUDENT","LESSON","HOMEWORK","NOTEBOOK","TEXTBOOK","RULER","ERASER","MARKER","DESK","LIBRARY","SCIENCE","HISTORY"]},{"nombre":"Office","palabras":["FOLDER","STAPLER","CLIPBOARD","ENVELOPE","STAMP","PRINTER","SCANNER","KEYBOARD","MONITOR","CALENDAR","INVOICE","DOCUMENT","REPORT","BINDER","HIGHLIGHTER"]},{"nombre":"Technology","palabras":["COMPUTER","LAPTOP","CAMERA","ROUTER","CABLE","CHARGER","BATTERY","SCREEN","MOUSE","HEADSET","SOFTWARE","BROWSER","SERVER","ROBOT"]},{"nombre":"Home","palabras":["BEDROOM","KITCHEN","HALLWAY","GARAGE","ATTIC","BASEMENT","BALCONY","CURTAIN","MIRROR","CARPET","PILLOW","BLANKET","COUCH","SHELF"]},{"nombre":"Tools","palabras":["HAMMER","WRENCH","PLIERS","DRILL","SAWS","CHISEL","RAKE","AXES","LEVEL","TROWEL","MALLET","VISE","CLAMP"]},{"nombre":"Body","palabras":["FINGER","THUMB","ELBOW","SHOULDER","WRIST","KNEE","ANKLE","TOES","HEEL","CHEST","HEART","LUNGS","BRAIN","TONGUE","TEETH"]},{"nombre":"Health","palabras":["DOCTOR","NURSE","CLINIC","HOSPITAL","MEDICINE","BANDAGE","CRUTCHES","THERMOMETER","STRETCH","EXERCISE","FITNESS","VITAMIN","RECOVERY","HEALTHY","HYGIENE"]},{"nombre":"Jobs","palabras":["PILOT","CHEF","FARMER","BAKER","ARTIST","SINGER","ENGINEER","BUILDER","PLUMBER","CARPENTER","LAWYER","ACTOR","NURSE","TAILOR"]},{"nombre":"Colors and shapes","palabras":["GREEN","PURPLE","YELLOW","BLACK","WHITE","SILVER","GOLDEN","CIRCLE","SQUARE","TRIANGLE","OVAL","CUBE","SPHERE","DIAMOND","SPIRAL"]},{"nombre":"Numbers and measures","palabras":["THREE","FOUR","FIVE","SIXTEEN","SEVEN","EIGHT","NINETEEN","TWELVE","TWENTY","HUNDRED","THOUSAND","MILLION","METER","LITER","GRAM"]},{"nombre":"Months and days","palabras":["MONDAY","TUESDAY","WEDNESDAY","THURSDAY","FRIDAY","SATURDAY","SUNDAY","JANUARY","FEBRUARY","MARCH","APRIL","JUNE","JULY","AUGUST","OCTOBER"]},{"nombre":"Hobbies","palabras":["READING","PAINTING","DRAWING","KNITTING","SEWING","GARDENING","COOKING","BAKING","FISHING","HIKING","CAMPING","DANCING","SINGING","WRITING","PHOTOGRAPHY"]},{"nombre":"Games","palabras":["CHESS","CHECKERS","PUZZLE","BINGO","DOMINOES","CARDS","DICE","COUNTERS","BOARD","GAMEPAD","JOYSTICK","RIDDLE","TRIVIA","CROSSWORD","SCORE"]},{"nombre":"Celebrations","palabras":["BIRTHDAY","PARTY","BALLOON","CANDLE","CONFETTI","PRESENT","RIBBON","CAKE","PARADE","FESTIVAL","MUSIC","INVITATION","DECORATION"]},{"nombre":"Fairy tales","palabras":["PRINCESS","PRINCE","QUEEN","KNIGHT","CASTLE","DRAGON","WITCH","WIZARD","GIANT","FAIRY","MAGIC","SPELL","SWORD","CROWN"]},{"nombre":"Feelings","palabras":["HAPPY","SADNESS","ANGER","FEAR","SURPRISE","EXCITED","CALM","WORRY","PRIDE","HOPE","JOYFUL","LONELY","NERVOUS","CURIOUS","RELIEF"]},{"nombre":"Actions","palabras":["WALK","RUNNING","JUMPING","SWIM","SLEEP","DREAM","SPEAK","LISTEN","SEARCH","FIND","BUILD","REPAIR","CLEAN","WASH","WRITE"]},{"nombre":"Camping","palabras":["TENT","CAMPFIRE","FLASHLIGHT","COMPASS","MAPS","SLEEPINGBAG","CAMPER","TRAIL","MATCHES","FIREWOOD","THERMOS","CANTEEN","BINOCULARS","HIKER"]}]};
const SOPA_DIBUJOS_EN={"APPLE":"🍎","BANANA":"🍌","ORANGE":"🍊","PEACH":"🍑","PEAR":"🍐","GRAPES":"🍇","MELON":"🍈","MANGO":"🥭","CHERRY":"🍒","LEMON":"🍋","PINEAPPLE":"🍍","BLUEBERRY":"🫐","CARROT":"🥕","POTATO":"🥔","TOMATO":"🍅","ONION":"🧅","GARLIC":"🧄","LETTUCE":"🥬","BROCCOLI":"🥦","CUCUMBER":"🥒","EGGPLANT":"🍆","PEPPER":"🫑","HORSE":"🐎","SHEEP":"🐑","GOAT":"🐐","DONKEY":"🫏","CHICKEN":"🐔","ROOSTER":"🐓","DUCK":"🦆","TURKEY":"🦃","RABBIT":"🐇","LION":"🦁","TIGER":"🐅","ELEPHANT":"🐘","GIRAFFE":"🦒","ZEBRA":"🦓","RHINO":"🦏","HIPPO":"🦛","MONKEY":"🐒","GORILLA":"🦍","PANDA":"🐼","DEER":"🦌","OTTER":"🦦","WOLF":"🐺","EAGLE":"🦅","PARROT":"🦜","PENGUIN":"🐧","FLAMINGO":"🦩","WHALE":"🐋","DOLPHIN":"🐬","SHARK":"🦈","OCTOPUS":"🐙","SQUID":"🦑","SEAL":"🦭","LOBSTER":"🦞","CRAB":"🦀","SHRIMP":"🦐","TURTLE":"🐢","BUTTERFLY":"🦋","LADYBUG":"🐞","BEETLE":"🪲","MOSQUITO":"🦟","TULIP":"🌷","ROSE":"🌹","SUNFLOWER":"🌻","CLOVER":"☘️","RAIN":"🌧️","CLOUD":"☁️","STORM":"⛈️","LIGHTNING":"⚡","SNOW":"❄️","ROCKET":"🚀","COMET":"☄️","PLANET":"🪐","MOUNTAIN":"⛰️","ISLAND":"🏝️","VOLCANO":"🌋","SHELLS":"🐚","BUCKET":"🪣","UMBRELLA":"☂️","PASSPORT":"🛂","TICKET":"🎟️","SUITCASE":"🧳","AIRPLANE":"✈️","BICYCLE":"🚲","SCOOTER":"🛴","TRAIN":"🚆","TRUCK":"🚚","TAXI":"🚕","TRAM":"🚋","FERRY":"⛴️","SAILBOAT":"⛵","HELICOPTER":"🚁","TRACTOR":"🚜","AMBULANCE":"🚑","TROPHY":"🏆","TENNIS":"🎾","BASEBALL":"⚾","BASKETBALL":"🏀","VOLLEYBALL":"🏐","GUITAR":"🎸","PIANO":"🎹","VIOLIN":"🎻","TRUMPET":"🎺","FLUTE":"🪈","DRUMS":"🥁","FORK":"🍴","SPOON":"🥄","KNIFE":"🔪","BOWL":"🥣","PIZZA":"🍕","BURGER":"🍔","PANCAKE":"🥞","WAFFLE":"🧇","SALAD":"🥗","COOKIE":"🍪","CAKE":"🎂","DONUT":"🍩","COFFEE":"☕","SHIRT":"👕","DRESS":"👗","SOCKS":"🧦","BOOTS":"👢","SCARF":"🧣","GLOVES":"🧤","PENCIL":"✏️","RULER":"📏","NOTEBOOK":"📓","ENVELOPE":"✉️","CALENDAR":"📅","COMPUTER":"💻","CAMERA":"📷","PRINTER":"🖨️","KEYBOARD":"⌨️","BATTERY":"🔋","MOUSE":"🖱️","MIRROR":"🪞","COUCH":"🛋️","HAMMER":"🔨","WRENCH":"🔧","HEART":"❤️","LUNGS":"🫁","BRAIN":"🧠","TONGUE":"👅","BANDAGE":"🩹","THERMOMETER":"🌡️","BALLOON":"🎈","CANDLE":"🕯️","PRESENT":"🎁","CROWN":"👑","CASTLE":"🏰","DRAGON":"🐉","DICE":"🎲","CARDS":"🃏","TENT":"⛺","COMPASS":"🧭","BACKPACK":"🎒","FLASHLIGHT":"🔦"};

/* Ruso (10/12/2026): con la bandera 🇷🇺 (gya_menu_ru) la sopa usa estos temas (palabras en mayúsculas А-Я, sin Ё; ninguna repite las del Ahorcado ruso). */
const SOPA_DATOS_RU={"inicial":{"nombre":"Повседневная жизнь","palabras":["ДОМ","СТУЛ","ОКНО","ДВЕРЬ","ЧАСЫ","БУМАГА","КАРАНДАШ","ПОЛ","ПОТОЛОК","САД","БУТЫЛКА","КАРМАН","ЗЕРКАЛО","КРОВАТЬ","ЛАМПА"]},"categorias":[{"nombre":"Дружба","palabras":["ДРУГ","ПОДРУГА","ДОВЕРИЕ","ОБЪЯТИЕ","УЛЫБКА","СЕКРЕТ","ПОМОЩЬ","ВЕРНОСТЬ","СМЕХ","ВСТРЕЧА","ПИСЬМО","ДОБРОТА","ЗАБОТА","ПРИВЕТ","СОВЕТ"]},{"nombre":"Фрукты","palabras":["ЯБЛОКО","ГРУША","СЛИВА","ВИШНЯ","ЧЕРЕШНЯ","ПЕРСИК","АБРИКОС","ЛИМОН","АПЕЛЬСИН","МАНДАРИН","ВИНОГРАД","АНАНАС","КИВИ","ГРАНАТ","ХУРМА"]},{"nombre":"Овощи","palabras":["МОРКОВЬ","КАРТОШКА","КАПУСТА","СВЕКЛА","ОГУРЕЦ","ПОМИДОР","ЛУК","ЧЕСНОК","РЕДИС","ПЕРЕЦ","КАБАЧОК","БАКЛАЖАН","ГОРОХ","ФАСОЛЬ","ТЫКВА"]},{"nombre":"Домашние животные","palabras":["КОРОВА","ЛОШАДЬ","ОВЦА","КОЗА","СВИНЬЯ","КУРИЦА","ПЕТУХ","УТКА","ГУСЬ","ИНДЮК","КРОЛИК","ОСЕЛ","КОТ","ТЕЛЕНОК","ЯГНЕНОК"]},{"nombre":"Дикие животные","palabras":["ЛЕВ","ТИГР","СЛОН","ЗЕБРА","НОСОРОГ","ГОРИЛЛА","ЛЕОПАРД","ВЕРБЛЮД","ГИЕНА","АНТИЛОПА","ЯГУАР","ПУМА","ЛЕМУР","КОАЛА"]},{"nombre":"Лесные звери","palabras":["ВОЛК","ЛИСА","МЕДВЕДЬ","ЗАЯЦ","ЕЖ","БЕЛКА","ЛОСЬ","РЫСЬ","КАБАН","КУНИЦА","СОБОЛЬ","БОБР","ОЛЕНЬ","ХОРЕК","ЛАСКА"]},{"nombre":"Птицы","palabras":["ВОРОБЕЙ","СИНИЦА","СНЕГИРЬ","ГОЛУБЬ","ВОРОНА","СОРОКА","СОВА","ОРЕЛ","АИСТ","ЛАСТОЧКА","СОЛОВЕЙ","ЖУРАВЛЬ","ЦАПЛЯ","ФИЛИН","ДРОЗД"]},{"nombre":"Морские обитатели","palabras":["КИТ","ДЕЛЬФИН","АКУЛА","КРАБ","КРЕВЕТКА","МОРЖ","ТЮЛЕНЬ","КАЛЬМАР","СКАТ","ОМАР","МИДИЯ","КАМБАЛА","ТРЕСКА","СЕЛЬДЬ","ЗВЕЗДА"]},{"nombre":"Насекомые","palabras":["ПЧЕЛА","ОСА","ШМЕЛЬ","БАБОЧКА","ЖУК","КОМАР","МУХА","КУЗНЕЧИК","СВЕРЧОК","ГУСЕНИЦА","БОЖЬЯКОРОВКА","ТАРАКАН"]},{"nombre":"Деревья и цветы","palabras":["ДУБ","КЛЕН","ЕЛЬ","СОСНА","ЛИПА","ИВА","ОСИНА","ТОПОЛЬ","РОЗА","ТЮЛЬПАН","РОМАШКА","ЛИЛИЯ","ВАСИЛЕК","ПИОН","СИРЕНЬ"]},{"nombre":"Погода","palabras":["ДОЖДЬ","СНЕГ","ВЕТЕР","ГРОЗА","МОЛНИЯ","ГРОМ","ГРАД","ИНЕЙ","МОРОЗ","ЖАРА","ОБЛАКО","ВЬЮГА"]},{"nombre":"Космос","palabras":["СОЛНЦЕ","ЛУНА","МАРС","ВЕНЕРА","ЮПИТЕР","САТУРН","ЗЕМЛЯ","АСТЕРОИД","РАКЕТА","МЛЕЧНЫЙПУТЬ","ТУМАННОСТЬ","МЕТЕОР","ЗАТМЕНИЕ","ВСЕЛЕННАЯ"]},{"nombre":"География","palabras":["ГОРА","ХОЛМ","РЕКА","ОЗЕРО","МОРЕ","ОКЕАН","ОСТРОВ","ПУСТЫНЯ","ДОЛИНА","ЗАЛИВ","ПРОЛИВ","ПОЛУОСТРОВ","РАВНИНА","ТУНДРА"]},{"nombre":"Города мира","palabras":["ПАРИЖ","ЛОНДОН","РИМ","МАДРИД","БЕРЛИН","ВЕНА","ПРАГА","ТОКИО","ПЕКИН","НЬЮЙОРК","КАИР","СИДНЕЙ","ЛИССАБОН","БУЭНОСАЙРЕС","МИНСК"]},{"nombre":"Страны","palabras":["РОССИЯ","ФРАНЦИЯ","ГЕРМАНИЯ","КИТАЙ","ИНДИЯ","КАНАДА","ПЕРУ","ЧИЛИ","КУБА","ГРЕЦИЯ","ТУРЦИЯ","НОРВЕГИЯ","ШВЕЦИЯ","ПОЛЬША","ИРЛАНДИЯ"]},{"nombre":"Пляж","palabras":["ПЕСОК","ВОЛНА","МОРЯК","ЧАЙКА","ЛОДКА","МАЯК","ПРИЧАЛ","ПОЛОТЕНЦЕ","КУПАЛЬНИК","ЛАСТЫ","МАСКА","ДЮНА","БРИЗ"]},{"nombre":"Путешествия","palabras":["БИЛЕТ","БАГАЖ","РЮКЗАК","КАРТА","КОМПАС","ПОЕЗД","САМОЛЕТ","АЭРОПОРТ","ОТЕЛЬ","ВИЗА","СУВЕНИР","ГИД","ФОТОАППАРАТ","ВАЛЮТА","ПЛЯЖ"]},{"nombre":"Транспорт","palabras":["АВТОБУС","ТРАМВАЙ","ТРОЛЛЕЙБУС","МЕТРО","ТАКСИ","ВЕЛОСИПЕД","МОТОЦИКЛ","ГРУЗОВИК","КОРАБЛЬ","ВЕРТОЛЕТ","ЯХТА","САМОКАТ","ЭЛЕКТРИЧКА","ПАРОМ"]},{"nombre":"Футбол","palabras":["МЯЧ","ГОЛ","ВОРОТА","ПОЛЕ","СУДЬЯ","КОМАНДА","МАТЧ","ТАЙМ","УГЛОВОЙ","ФОЛ","КАПИТАН","КУБОК","ЛИГА","СВИСТОК"]},{"nombre":"Спорт","palabras":["ТЕННИС","БАСКЕТБОЛ","ГАНДБОЛ","ЛЫЖИ","КОНЬКИ","БЕГ","ПРЫЖОК","ГРЕБЛЯ","БОРЬБА","КАРАТЭ","ДЗЮДО","РЕГБИ","ГОЛЬФ"]},{"nombre":"Музыка","palabras":["ГИТАРА","ПИАНИНО","ФЛЕЙТА","ТРУБА","АРФА","ВИОЛОНЧЕЛЬ","ОРКЕСТР","ХОР","НОТА","РИТМ","ПЕСНЯ","АККОРД","ДУЭТ","ОПЕРА"]},{"nombre":"Кухня","palabras":["ТАРЕЛКА","ЛОЖКА","ВИЛКА","НОЖ","ЧАШКА","КРУЖКА","ПЛИТА","МИСКА","СИТО","КОВШ","ПОДНОС","БЛЮДЦЕ","САЛФЕТКА","ТОСТЕР","ВЕНЧИК"]},{"nombre":"Блюда","palabras":["СУП","ЩИ","КАША","ПЛОВ","ОМЛЕТ","САЛАТ","ПИРОГ","БЛИНЫ","ВАТРУШКА","БУТЕРБРОД","ГУЛЯШ","ЖАРКОЕ","РАГУ","УХА"]},{"nombre":"Сладости","palabras":["БИСКВИТ","КОНФЕТА","ПРЯНИК","ВАРЕНЬЕ","МЕД","ЗЕФИР","ПАСТИЛА","ХАЛВА","ЭКЛЕР","МАРМЕЛАД","ПЕЧЕНЬЕ","ПОНЧИК"]},{"nombre":"Напитки","palabras":["ЧАЙ","КОФЕ","КОМПОТ","КИСЕЛЬ","КВАС","МОРС","СОК","МОЛОКО","КЕФИР","ЛИМОНАД","КАКАО","КОКТЕЙЛЬ","ВОДА","МАТЕ"]},{"nombre":"Одежда","palabras":["РУБАШКА","ФУТБОЛКА","ЮБКА","ПЛАТЬЕ","КУРТКА","СВИТЕР","ШОРТЫ","НОСКИ","ШЛЯПА","КЕПКА","ГАЛСТУК","ПЕРЧАТКИ","САПОГИ","ХАЛАТ","ПИЖАМА"]},{"nombre":"Школа","palabras":["УРОК","КЛАСС","ДОСКА","МЕЛ","ПАРТА","ТЕТРАДЬ","РУЧКА","ОЦЕНКА","ЗВОНОК","ЭКЗАМЕН","ДИРЕКТОР","КАНИКУЛЫ","ПОРТФЕЛЬ"]},{"nombre":"Офис","palabras":["СТОЛ","КРЕСЛО","ПАПКА","СТЕПЛЕР","СКРЕПКА","ДОКУМЕНТ","ОТЧЕТ","СОВЕЩАНИЕ","НАЧАЛЬНИК","КОЛЛЕГА","ЗАРПЛАТА","ПЕЧАТЬ","КОПИЯ","ВИЗИТКА","БЛОКНОТ"]},{"nombre":"Технологии","palabras":["ЭКРАН","МЫШКА","КАБЕЛЬ","ВАЙФАЙ","ИНТЕРНЕТ","САЙТ","ПРИЛОЖЕНИЕ","БАТАРЕЯ","КАМЕРА","ДИНАМИК","ФЛЕШКА","ПРОЦЕССОР","РОБОТ","ЧАТ"]},{"nombre":"Дом","palabras":["КУХНЯ","СПАЛЬНЯ","ВАННАЯ","БАЛКОН","ПОДВАЛ","ЛЕСТНИЦА","КРЫША","СТЕНА","ШКАФ","ПОЛКА","КОВЕР","ТАБУРЕТ","КАМИН","ГАРАЖ"]},{"nombre":"Инструменты","palabras":["ПИЛА","КЛЕЩИ","ГАЕЧНЫЙКЛЮЧ","ШУРУП","ГВОЗДЬ","ВИНТ","УРОВЕНЬ","ОТВЕС","ЛОМ","ГРАБЛИ","ВЕДРО","КИСТЬ"]},{"nombre":"Тело","palabras":["ГОЛОВА","ШЕЯ","ПЛЕЧО","РУКА","НОГА","СПИНА","ГРУДЬ","ПАЛЕЦ","НОГОТЬ","ЛОБ","ЩЕКА","ГУБЫ","ЯЗЫК","ЗУБ","СЕРДЦЕ"]},{"nombre":"Здоровье","palabras":["ВРАЧ","БОЛЬНИЦА","АПТЕКА","ТАБЛЕТКА","УКОЛ","БИНТ","ПЛАСТЫРЬ","ГРАДУСНИК","ПРОСТУДА","КАШЕЛЬ","НАСМОРК","ВИТАМИН","СОН","ОТДЫХ"]},{"nombre":"Профессии","palabras":["УЧИТЕЛЬ","ПОЖАРНЫЙ","ПОЛИЦЕЙСКИЙ","ИНЖЕНЕР","АРХИТЕКТОР","ПЕКАРЬ","ФЕРМЕР","ХИРУРГ","ЮРИСТ","ЖУРНАЛИСТ","ПИЛОТ","ПРОДАВЕЦ","МЕХАНИК","ХУДОЖНИК"]},{"nombre":"Цвета и фигуры","palabras":["КРАСНЫЙ","СИНИЙ","ЗЕЛЕНЫЙ","ЖЕЛТЫЙ","БЕЛЫЙ","ЧЕРНЫЙ","СЕРЫЙ","РОЗОВЫЙ","КРУГ","КВАДРАТ","ТРЕУГОЛЬНИК","ОВАЛ","РОМБ","КУБ","ШАР"]},{"nombre":"Числа и меры","palabras":["ОДИН","ДВА","ТРИ","ДЕСЯТЬ","СТО","ТЫСЯЧА","МЕТР","КИЛОГРАММ","ЛИТР","ГРАММ","СЕКУНДА","ЧАС","НЕДЕЛЯ","ГОД","ВЕК"]},{"nombre":"Месяцы и дни","palabras":["ЯНВАРЬ","ФЕВРАЛЬ","МАРТ","АПРЕЛЬ","МАЙ","ИЮНЬ","ИЮЛЬ","АВГУСТ","СЕНТЯБРЬ","ОКТЯБРЬ","НОЯБРЬ","ДЕКАБРЬ","СУББОТА","ВОСКРЕСЕНЬЕ","ПЯТНИЦА"]},{"nombre":"Хобби","palabras":["РИСОВАНИЕ","ВЯЗАНИЕ","ЧТЕНИЕ","РЫБАЛКА","ФОТОГРАФИЯ","ТАНЦЫ","ПЕНИЕ","ПОХОД","КОЛЛЕКЦИЯ","ПАЗЛ","ОРИГАМИ","ВЫШИВКА","ГОНЧАРСТВО","САДОВОДСТВО","КУЛИНАРИЯ"]},{"nombre":"Игры","palabras":["ПРЯТКИ","САЛКИ","КЛАССИКИ","ДОМИНО","ЛОТО","КАРТЫ","ШАШКИ","КУБИК","ФИШКА","ЖМУРКИ","СКАКАЛКА","ВОЗДУШНЫЙЗМЕЙ","ЮЛА","МОЗАИКА","ГОЛОВОЛОМКА"]},{"nombre":"Праздники","palabras":["ДЕНЬРОЖДЕНИЯ","СВАДЬБА","ПАСХА","РОЖДЕСТВО","ВЫПУСКНОЙ","ПРАЗДНИК","ГОСТИ","ТОСТ","СВЕЧИ","ШАРИКИ","КОНФЕТТИ","МАСКАРАД","ПАРАД"]},{"nombre":"Сказки","palabras":["КОЛОБОК","РЕПКА","ЖАРПТИЦА","КОЩЕЙ","ЕМЕЛЯ","ЦАРЕВНА","ЛЯГУШКА","ГОРЫНЫЧ","СКАЗОЧНИК","ВОЛШЕБСТВО","ЗОЛУШКА","ТЕРЕМОК","ПРИНЦ","ДРАКОН"]},{"nombre":"Чувства","palabras":["РАДОСТЬ","ГРУСТЬ","СТРАХ","ГНЕВ","ЛЮБОВЬ","НАДЕЖДА","СТЫД","ГОРДОСТЬ","СКУКА","ВОСТОРГ","ТРЕВОГА","ЗАВИСТЬ","НЕЖНОСТЬ","УДИВЛЕНИЕ","СПОКОЙСТВИЕ"]},{"nombre":"Действия","palabras":["БЕЖАТЬ","ПРЫГАТЬ","ЧИТАТЬ","ПИСАТЬ","ПЕТЬ","ПЛАВАТЬ","ЛЕТАТЬ","ИГРАТЬ","СПАТЬ","ЕСТЬ","ПИТЬ","СМЕЯТЬСЯ","ДУМАТЬ","СЛУШАТЬ","СТРОИТЬ"]},{"nombre":"Поход","palabras":["ПАЛАТКА","КОСТЕР","КОТЕЛОК","ФОНАРИК","СПАЛЬНИК","ТРОПА","ПРИВАЛ","ТОПОРИК","ВЕРЕВКА","КАРАБИН","ФЛЯГА","ТЕРМОС","СПИЧКИ","НАВИГАТОР"]}]};
const SOPA_DIBUJOS_RU={"ЯБЛОКО":"🍎","ГРУША":"🍐","ВИШНЯ":"🍒","ПЕРСИК":"🍑","ЛИМОН":"🍋","АПЕЛЬСИН":"🍊","ВИНОГРАД":"🍇","АНАНАС":"🍍","КИВИ":"🥝","МОРКОВЬ":"🥕","КАРТОШКА":"🥔","ПОМИДОР":"🍅","ОГУРЕЦ":"🥒","ЛУК":"🧅","ЧЕСНОК":"🧄","БАКЛАЖАН":"🍆","ПЕРЕЦ":"🫑","КОРОВА":"🐄","ЛОШАДЬ":"🐎","ОВЦА":"🐑","КОЗА":"🐐","СВИНЬЯ":"🐖","КУРИЦА":"🐔","ПЕТУХ":"🐓","УТКА":"🦆","ИНДЮК":"🦃","КРОЛИК":"🐇","КОТ":"🐈","ЛЕВ":"🦁","ТИГР":"🐅","СЛОН":"🐘","ЗЕБРА":"🦓","НОСОРОГ":"🦏","ГОРИЛЛА":"🦍","ЛЕОПАРД":"🐆","ВЕРБЛЮД":"🐫","КОАЛА":"🐨","ВОЛК":"🐺","ЛИСА":"🦊","МЕДВЕДЬ":"🐻","ЕЖ":"🦔","БЕЛКА":"🐿️","ОЛЕНЬ":"🦌","БОБР":"🦫","ГОЛУБЬ":"🕊️","СОВА":"🦉","ОРЕЛ":"🦅","КИТ":"🐳","ДЕЛЬФИН":"🐬","АКУЛА":"🦈","КРАБ":"🦀","КРЕВЕТКА":"🦐","ТЮЛЕНЬ":"🦭","КАЛЬМАР":"🦑","ПЧЕЛА":"🐝","БАБОЧКА":"🦋","ЖУК":"🪲","МУХА":"🪰","КОМАР":"🦟","СВЕРЧОК":"🦗","ГУСЕНИЦА":"🐛","РОЗА":"🌹","ТЮЛЬПАН":"🌷","СОЛНЦЕ":"☀️","ЛУНА":"🌙","РАКЕТА":"🚀","ДОЖДЬ":"🌧️","СНЕГ":"❄️","МОЛНИЯ":"⚡","ОБЛАКО":"☁️","ГОРА":"⛰️","ОСТРОВ":"🏝️","АВТОБУС":"🚌","ТРАМВАЙ":"🚋","ТАКСИ":"🚕","ВЕЛОСИПЕД":"🚲","МОТОЦИКЛ":"🏍️","ГРУЗОВИК":"🚚","КОРАБЛЬ":"🚢","ВЕРТОЛЕТ":"🚁","МЯЧ":"⚽","ГИТАРА":"🎸","ТРУБА":"🎺","ПИАНИНО":"🎹","КОНФЕТА":"🍬","МЕД":"🍯","ПОНЧИК":"🍩","ЧАЙ":"🍵","КОФЕ":"☕","МОЛОКО":"🥛","ПЛАТЬЕ":"👗","ШЛЯПА":"👒","НОСКИ":"🧦","ПЕРЧАТКИ":"🧤","КЕПКА":"🧢","ГАЛСТУК":"👔","ЛАМПА":"💡","КРОВАТЬ":"🛏️","СТУЛ":"🪑","ЗЕРКАЛО":"🪞","КАМЕРА":"📷","РОБОТ":"🤖","ПАЛАТКА":"⛺","КОСТЕР":"🔥","ФОНАРИК":"🔦","СЕРДЦЕ":"❤️","ЗУБ":"🦷","ДРАКОН":"🐉","ПРИНЦ":"🤴"};
window.gyaRuAgregar&&window.gyaRuAgregar(`Sopa Fugaz|Быстрый филворд
Word Search Rush|Быстрый филворд
Sopa de letras gigante: tableros con forma y contra reloj|Огромный филворд: поля-фигуры и игра на время
Tema|Тема
Sopa de letras|Филворд
Nivel|Уровень
Puntos|Очки
Mejor|Рекорд
Tiempo|Время
Pausa|Пауза
⏸ Pausa|⏸ Пауза
Seguir|Продолжить
El reloj está parado y el tablero tapado.|Часы остановлены, поле закрыто.
¿Cómo se juega?|Как играть?
¿Cómo querés jugar?|Как будешь играть?
🔎 Sopa clásica|🔎 Классический филворд
🌀 Sopa giratoria|🌀 Крутящийся филворд
Sopa clásica|Классический филворд
Sopa giratoria|Крутящийся филворд
Sopa giratoria 🌀|Крутящийся филворд 🌀
🤝 Jugá colaborativo con tu amigo|🤝 Играть командой
Jugar en equipo|Играть командой
Jugar con un amigo|Играть с другом
Elegir modo|Выбрать режим
Todavía no encontraste ninguna.|Ты ещё ничего не нашёл.
Con dibujos 🖼️|С картинками 🖼️
Nivel con dibujos: adiviná y buscá|Уровень с картинками: угадай и найди
¡Las letras se están mudando!|Буквы переезжают!
Mudanza en espera: terminá de marcar|Переезд ждёт: закончи выделять
¡Sopa completa!|Филворд собран!
¡SOPA COMPLETA!|ФИЛВОРД СОБРАН!
Se acabó el tiempo|Время вышло
SE ACABÓ EL TIEMPO|ВРЕМЯ ВЫШЛО
Siguiente nivel|Следующий уровень
Jugar de nuevo|Играть снова
📲 Compartir resultado|📲 Поделиться результатом
¡La completaron juntos! 🤝|Вы собрали его вместе! 🤝
Otra sopa juntos|Ещё один филворд вместе
Salir del equipo|Выйти из команды
Siguen con la misma sopa|Продолжаете тот же филворд
Una sopa · Entre los dos|Один филворд · На двоих
te invita a buscar palabras juntos en|приглашает искать слова вместе в
puntos de la ronda|очки за раунд
Escalerita|Лесенка
Ojo: desde ahora hay palabras en escalerita. Marcalas siguiendo el camino con el dedo.|Внимание: теперь есть слова-лесенки. Выделяй их, проводя пальцем по пути.
Marcá en línea recta. Cada pocos segundos las letras se mudan.|Выделяй по прямой. Каждые несколько секунд буквы переезжают.
Marcá en línea recta (también diagonal y al revés). Las escaleritas se marcan siguiendo el camino.|Выделяй по прямой (также по диагонали и задом наперёд). Лесенки выделяются по их пути.
Encontrá todas las palabras antes de que se acabe el reloj. Arrastrá el dedo: pueden estar horizontales, verticales, en diagonal, al revés y, desde el nivel 4, en escalerita (seguí el camino). Algunas se muestran con un dibujo: adiviná cuál es y buscala. Cada pocos niveles el tablero cambia de forma. Las palabras no se repiten nunca.|Найди все слова, пока не кончилось время. Веди пальцем: слова могут идти по горизонтали, по вертикали, по диагонали, задом наперёд, а с 4-го уровня — лесенкой (следуй по пути). Некоторые показаны картинкой: угадай слово и найди его. Каждые несколько уровней поле меняет форму. Слова никогда не повторяются.
Encontrá las palabras antes de que se acabe el reloj, pero ojo: cada pocos segundos la sopa gira y las letras se mudan de lugar. Si estás marcando una palabra, la mudanza te espera un ratito.|Найди слова, пока не кончилось время, но осторожно: каждые несколько секунд поле крутится и буквы переезжают. Если ты выделяешь слово, переезд немного подождёт.
Sopa|Филворд
Corazón|Сердце
Mate|Мате
Sol de Mayo|Майское солнце
Mapa de Uruguay|Карта Уругвая
Pelota|Мяч
Estrella|Звезда
Los dos buscan en|Вы оба ищете в
la misma sopa|одном филворде
, cada uno en su celular. Lo que encuentra uno|, каждый на своём телефоне. Что находит один,
se marca en los dos tableros|отмечается на обоих полях
. ¡Completenla antes de que se acabe el tiempo!|. Соберите его, пока не кончилось время!`,[
 [/^🔎 Clásica: tablero gigante, formas, escaleritas y dibujos\. 🌀 Giratoria: las letras se mudan cada pocos segundos\.$/,()=>"🔎 Классический: огромное поле, фигуры, лесенки и картинки.\n🌀 Крутящийся: буквы переезжают каждые несколько секунд."],
 [/^Pista \((\d+)\)$/,(_,n)=>"Подсказка ("+n+")"],
 [/^Mis palabras encontradas \((\d+)\)$/,(_,n)=>"Мои найденные слова ("+n+")"],
 [/^Las letras se mudan en (\d+) s$/,(_,n)=>"Буквы переедут через "+n+" с"],
 [/^Tablero (.+)$/,(_,f)=>"Поле: "+(window.gyaRu?window.gyaRu(f):f)],
 [/^(\d+) letras$/,(_,n)=>n+" "+window.gyaRuPlural(n,"буква","буквы","букв")],
 [/^Llevás (\d+) puntos\. Te sobraron (.+)\.$/,(_,p,t)=>"У тебя "+p+" "+window.gyaRuPlural(p,"очко","очка","очков")+". Осталось времени: "+t+"."],
 [/^Te faltaron: (.+)\. Hiciste (\d+) puntos\.$/,(_,f,p)=>"Не нашёл: "+f+". Ты набрал "+p+" "+window.gyaRuPlural(p,"очко","очка","очков")+"."],
 [/^(?:Encontraron las (\d+) palabras|Les faltaron: (.+))\. Vos: (\d+) · (.+): (\d+) · (\d+) puntos en equipo\.$/,(_,n,f,a,o,b,p)=>(n?"Вы нашли все "+n+" "+window.gyaRuPlural(n,"слово","слова","слов"):"Не нашли: "+f)+". Ты: "+a+" · "+(o==="tu compañero"?"напарник":o)+": "+b+" · "+p+" "+window.gyaRuPlural(p,"очко","очка","очков")+" команды."],
 [/^Esperando que (.+) arranque otra…$/,(_,o)=>"Ждём, пока "+(o==="tu compañero"?"напарник":o)+" начнёт новый…"],
 [/^(.+) encontró (.+)$/,(_,o,w)=>(o==="Tu compañero"?"Напарник":o)+" нашёл "+w],
 [/^(.+) salió del equipo$/,(_,o)=>(o==="Tu compañero"?"Напарник":o)+" вышел из команды"],
 [/^(Sopa clásica|Sopa giratoria) · Nivel (\d+)$/,(_,m,n)=>(m==="Sopa clásica"?"Классический филворд":"Крутящийся филворд")+" · Уровень "+n],
 [/^Los dos buscan en la misma sopa, cada uno en su celular\. Lo que encuentra uno se marca en los dos tableros\. ¡Completenla antes de que se acabe el tiempo!$/,()=>"Вы оба ищете в одном филворде, каждый на своём телефоне. Что находит один — отмечается на обоих полях. Соберите его, пока не кончилось время!"]
]);

/* Public dictionary — additional everyday vocabulary, separate from existing topics. */
SOPA_DATOS_RU.categorias.push({nombre:"Предметы вокруг нас",palabras:["АТМОСФЕРА","БИНОКЛЬ","БРАСЛЕТ","ВАННА","ВЕСЛО","ВОРОТНИК","ГАЛЕРЕЯ","ГРИБ","ЗАБОР","ЗАПИСЬ","КАБЛУК","КАНЦЕЛЯРИЯ","КЛАВИША","КЛЮЧ","КОЛЕСО","КОЛЬЦО","КОШЕЛЕК","КРЫЛЬЦО","КУВШИН","МОСТ","ОБЛОЖКА","ПАУТИНА","ПЕЧКА","ПРИБОР","ПРОВОД","ПУГОВИЦА","РАМА","РЕШЕТКА","РУЛЬ","СКАМЕЙКА","СОКРОВИЩЕ","СУНДУК","ТУМБОЧКА","УЗОР","ФЛАГ","ЦЕПОЧКА","ШЛЕМ","ЩЕТКА","ЯЩИК"]});
