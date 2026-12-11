/* Contra Reloj Rioplatense: cada tarjeta trae 5 respuestas que el
   descriptor tiene que hacer adivinar sin decirlas (lugar, comida,
   personaje, color y algo de la vida cotidiana).
   Antes de agregar tarjetas: node tests/auditar-palabras.cjs
   (ninguna respuesta puede estar en otro juego). */
window.CONTRA_RELOJ_TARJETAS=[
  ["PARÍS", "CHOCOTORTA", "DEADPOOL", "ROJO", "ESTADIO"],
  ["ROMA", "MASITAS", "MESSI", "AZUL", "PALMERAS"],
  ["LONDRES", "BUÑUELOS", "BATMAN", "AMARILLO", "COLECTIVO"],
  ["TOKIO", "POLENTA", "SPIDER-MAN", "BLANCO", "QUINIELA"],
  ["NUEVA YORK", "PEBETE", "HARRY POTTER", "VIOLETA", "CAÑA"],
  ["MADRID", "PANCHO", "SUPERMAN", "ROSADO", "RECREO"],
  ["RÍO DE JANEIRO", "ÑOQUIS", "SHAKIRA", "MARRÓN", "PIQUETE"],
  ["CATARATAS", "MOLLEJAS", "MICKEY MOUSE", "CELESTE", "TRUCO"],
  ["LA BOCA", "CHOCLO", "IRON MAN", "GRIS", "DOMINÓ"],
  ["SAN TELMO", "ARROZ CON LECHE", "WONDER WOMAN", "DORADO", "TOBOGÁN"],
  ["USHUAIA", "FLAN", "ELVIS PRESLEY", "PLATEADO", "GARDEL"],
  ["CABO POLONIO", "GARRAPIÑADA", "THE SIMPSONS", "TURQUESA", "CUMPLEAÑOS"],
  ["LA PALOMA", "PANQUEQUES", "GOKU", "LILA", "KERMÉS"],
  ["CARRASCO", "TALLARINES", "JACK SPARROW", "BORDÓ", "CALESITA"],
  ["POCITOS", "LENTEJAS", "HULK", "FUCSIA", "BARRILETE"],
  ["CIUDAD VIEJA", "HUEVO FRITO", "SHREK", "BEIGE", "PICADO"],
  ["PALERMO", "SALCHICHÓN", "PIKACHU", "AGUAMARINA", "ESCONDIDA"],
  ["RECOLETA", "ENSALADA RUSA", "ELSA", "OCRE", "RAYUELA"],
  ["EL CALAFATE", "PAPAS FRITAS", "DARTH VADER", "ESMERALDA", "BALERO"],
  ["JUJUY", "HAMBURGUESA", "MAFALDA", "CARMESÍ", "TROMPO"],
  ["PUNTA BALLENA", "BIZCOCHUELO", "SHERLOCK HOLMES", "BRONCE", "KARAOKE"],
  ["JOSÉ IGNACIO", "TOSTADAS", "LA SIRENITA", "CIRUELA", "SEMÁFORO"],
  ["VALIZAS", "SÁNDWICH", "BOB ESPONJA", "CAQUI", "MOCHILA"],
  ["PUNTA DEL DIABLO", "ALBÓNDIGAS", "CENICIENTA", "MOSTAZA", "BICICLETA"],
  ["PERITO MORENO", "SUPREMA", "SIMBA", "MAGENTA", "GUARDAPOLVO"],
  ["MALVÍN", "CHAMPIÑONES", "EL CHAVO", "ÍNDIGO", "PICNIC"],
  ["MÉXICO", "ESTOFADO", "POPEYE", "SALMÓN", "PERINOLA"],
  ["EGIPTO", "MILHOJAS", "PINOCHO", "PERLA", "MANCHA"],
  ["BARCELONA", "PALMERITAS", "TARZÁN", "VERDE MANZANA", "ESTATUA"],
  ["NUEVA ZELANDA", "BROWNIE", "ALADDÍN", "NEGRO AZABACHE", "TUTTI FRUTTI"]
];

window.CONTRA_RELOJ_TARJETAS_EN=[["PARIS","CHOCOLATE CAKE","DEADPOOL","RED","STADIUM"],["ROME","COOKIES","MESSI","BLUE","PALM TREES"],["LONDON","FRITTERS","BATMAN","YELLOW","BUS"],["TOKYO","POLENTA","SPIDER-MAN","WHITE","LOTTERY"],["NEW YORK","SANDWICH ROLL","HARRY POTTER","PURPLE","FISHING ROD"],["MADRID","HOT DOG","SUPERMAN","PINK","RECESS"],["RIO DE JANEIRO","GNOCCHI","SHAKIRA","BROWN","PROTEST"],["WATERFALLS","SWEETBREADS","MICKEY MOUSE","SKY BLUE","CARD GAME"],["BUENOS AIRES","CORN","IRON MAN","GRAY","DOMINOES"],["OLD TOWN","RICE PUDDING","WONDER WOMAN","GOLD","SLIDE"],["USHUAIA","CARAMEL CUSTARD","ELVIS PRESLEY","SILVER","TANGO"],["LIGHTHOUSE","CANDIED PEANUTS","THE SIMPSONS","TURQUOISE","BIRTHDAY"],["SEASIDE RESORT","PANCAKES","GOKU","LILAC","FAIR"],["AIRPORT","NOODLES","JACK SPARROW","BURGUNDY","CAROUSEL"],["BEACH","LENTILS","HULK","FUCHSIA","KITE"],["HISTORIC DISTRICT","FRIED EGG","SHREK","BEIGE","PICKUP SOCCER"],["CITY PARK","SALAMI","PIKACHU","AQUAMARINE","HIDE AND SEEK"],["MUSEUM","POTATO SALAD","ELSA","OCHRE","HOPSCOTCH"],["GLACIER","FRENCH FRIES","DARTH VADER","EMERALD","CUP AND BALL"],["MOUNTAIN VILLAGE","HAMBURGER","MAFALDA","CRIMSON","SPINNING TOP"],["PENINSULA","SPONGE CAKE","SHERLOCK HOLMES","BRONZE","KARAOKE"],["FISHING VILLAGE","TOAST","THE LITTLE MERMAID","PLUM","TRAFFIC LIGHT"],["SAND DUNES","SANDWICH","SPONGEBOB","KHAKI","BACKPACK"],["COASTAL TOWN","MEATBALLS","CINDERELLA","MUSTARD","BICYCLE"],["ICEBERG","BREADED CHICKEN","SIMBA","MAGENTA","SCHOOL SMOCK"],["NEIGHBORHOOD","MUSHROOMS","CHAPLIN","INDIGO","PICNIC"],["MEXICO","STEW","POPEYE","SALMON","DREIDEL"],["EGYPT","LAYERED PASTRY","PINOCCHIO","PEARL","TAG"],["BARCELONA","PALMIERS","TARZAN","APPLE GREEN","STATUE"],["NEW ZEALAND","BROWNIE","ALADDIN","JET BLACK","FRUIT SALAD"]];
window.CONTRA_RELOJ_TARJETAS_RU=[["ПАРИЖ","ШОКОЛАДНЫЙ ТОРТ","ДЭДПУЛ","КРАСНЫЙ","СТАДИОН"],["РИМ","ПЕЧЕНЬЕ","МЕССИ","СИНИЙ","ПАЛЬМЫ"],["ЛОНДОН","ОЛАДЬИ","БЭТМЕН","ЖЁЛТЫЙ","АВТОБУС"],["ТОКИО","КУКУРУЗНАЯ КАША","ЧЕЛОВЕК-ПАУК","БЕЛЫЙ","ЛОТЕРЕЯ"],["НЬЮ-ЙОРК","БУТЕРБРОД","ГАРРИ ПОТТЕР","ФИОЛЕТОВЫЙ","УДОЧКА"],["МАДРИД","ХОТ-ДОГ","СУПЕРМЕН","РОЗОВЫЙ","ПЕРЕМЕНА"],["РИО-ДЕ-ЖАНЕЙРО","КЛЁЦКИ","ШАКИРА","КОРИЧНЕВЫЙ","ПРОТЕСТ"],["ВОДОПАДЫ","СУБПРОДУКТЫ","МИККИ МАУС","ГОЛУБОЙ","КАРТОЧНАЯ ИГРА"],["БУЭНОС-АЙРЕС","КУКУРУЗА","ЖЕЛЕЗНЫЙ ЧЕЛОВЕК","СЕРЫЙ","ДОМИНО"],["СТАРЫЙ ГОРОД","РИСОВЫЙ ПУДИНГ","ЧУДО-ЖЕНЩИНА","ЗОЛОТОЙ","ГОРКА"],["УШУАЯ","КАРАМЕЛЬНЫЙ ПУДИНГ","ЭЛВИС ПРЕСЛИ","СЕРЕБРЯНЫЙ","ТАНГО"],["МАЯК","АРАХИС В САХАРЕ","СИМПСОНЫ","БИРЮЗОВЫЙ","ДЕНЬ РОЖДЕНИЯ"],["КУРОРТ","БЛИНЫ","ГОКУ","СИРЕНЕВЫЙ","ЯРМАРКА"],["АЭРОПОРТ","ЛАПША","ДЖЕК ВОРОБЕЙ","БОРДОВЫЙ","КАРУСЕЛЬ"],["ПЛЯЖ","ЧЕЧЕВИЦА","ХАЛК","ФУКСИЯ","ВОЗДУШНЫЙ ЗМЕЙ"],["ИСТОРИЧЕСКИЙ РАЙОН","ЯИЧНИЦА","ШРЕК","БЕЖЕВЫЙ","ДВОРОВЫЙ ФУТБОЛ"],["ГОРОДСКОЙ ПАРК","САЛЯМИ","ПИКАЧУ","АКВАМАРИН","ПРЯТКИ"],["МУЗЕЙ","ОЛИВЬЕ","ЭЛЬЗА","ОХРА","КЛАССИКИ"],["ЛЕДНИК","КАРТОФЕЛЬ ФРИ","ДАРТ ВЕЙДЕР","ИЗУМРУДНЫЙ","БИЛЬБОКЕ"],["ГОРНАЯ ДЕРЕВНЯ","ГАМБУРГЕР","МАФАЛЬДА","МАЛИНОВЫЙ","ВОЛЧОК"],["ПОЛУОСТРОВ","БИСКВИТ","ШЕРЛОК ХОЛМС","БРОНЗОВЫЙ","КАРАОКЕ"],["РЫБАЦКАЯ ДЕРЕВНЯ","ТОСТ","РУСАЛОЧКА","СЛИВОВЫЙ","СВЕТОФОР"],["ПЕСЧАНЫЕ ДЮНЫ","СЭНДВИЧ","ГУБКА БОБ","ХАКИ","РЮКЗАК"],["ПРИБРЕЖНЫЙ ГОРОД","ТЕФТЕЛИ","ЗОЛУШКА","ГОРЧИЧНЫЙ","ВЕЛОСИПЕД"],["АЙСБЕРГ","КУРИНАЯ ОТБИВНАЯ","СИМБА","ПУРПУРНЫЙ","ШКОЛЬНЫЙ ХАЛАТ"],["КВАРТАЛ","ШАМПИНЬОНЫ","ЧАПЛИН","ИНДИГО","ПИКНИК"],["МЕКСИКА","РАГУ","МОРЯК ПОПАЙ","ЛОСОСЕВЫЙ","ЮЛА"],["ЕГИПЕТ","НАПОЛЕОН","ПИНОККИО","ЖЕМЧУЖНЫЙ","САЛОЧКИ"],["БАРСЕЛОНА","СЛОЁНЫЕ УШКИ","ТАРЗАН","ЯБЛОЧНО-ЗЕЛЁНЫЙ","СТАТУЯ"],["НОВАЯ ЗЕЛАНДИЯ","БРАУНИ","АЛАДДИН","УГОЛЬНО-ЧЁРНЫЙ","ФРУКТОВЫЙ САЛАТ"]];
