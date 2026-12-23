/* Edición de práctica: preguntas originales y puntajes de juego, no encuestas reales.
   Cada panel suma 100. Reemplazar puntos por resultados medidos al incorporar encuestas. */
const CIEN_CATEGORIAS_EN=[
  {id:"comida",nombre:"Food",corto:"Food",icono:"🍖",color:"#BE2865"},
  {id:"carnaval",nombre:"Parties",corto:"Parties",icono:"🎉",color:"#7044BD"},
  {id:"futbol",nombre:"Sports",corto:"Sports",icono:"🏈",color:"#087F70"},
  {id:"costumbres",nombre:"Habits",corto:"Habits",icono:"☕",color:"#AF5B20"},
  {id:"lunfardo",nombre:"Slang",corto:"Slang",icono:"💬",color:"#2859AC"},
  {id:"ciudades",nombre:"Cities",corto:"Cities",icono:"🗽",color:"#997218"},
  {id:"playa",nombre:"Beach",corto:"Beach",icono:"🏖️",color:"#087F96"},
  {id:"musica",nombre:"Music",corto:"Music",icono:"🎸",color:"#AE356E"},
  {id:"viajes",nombre:"Travel",corto:"Travel",icono:"🧳",color:"#5152AC"},
  {id:"casa",nombre:"Home",corto:"Home",icono:"🏠",color:"#A54735"},
  {id:"animales",nombre:"Animals",corto:"Animals",icono:"🐾",color:"#337844"},
  {id:"escuela",nombre:"School",corto:"School",icono:"🎒",color:"#815096"}
];
const CIEN_CATEGORIAS=window.GYA_IDIOMA==="en"?CIEN_CATEGORIAS_EN:[
  {id:"comida",nombre:"Comida",corto:"Comida",icono:"🍖",color:"#BE2865"},
  {id:"carnaval",nombre:"Carnaval",corto:"Carnaval",icono:"🥁",color:"#7044BD"},
  {id:"futbol",nombre:"Fútbol",corto:"Fútbol",icono:"⚽",color:"#087F70"},
  {id:"costumbres",nombre:"Costumbres",corto:"Hábitos",icono:"🧉",color:"#AF5B20"},
  {id:"lunfardo",nombre:"Lunfardo",corto:"Lunfardo",icono:"💬",color:"#2859AC"},
  {id:"ciudades",nombre:"Ciudades",corto:"Ciudades",icono:"🏙️",color:"#997218"},
  {id:"playa",nombre:"Playa",corto:"Playa",icono:"🏖️",color:"#087F96"},
  {id:"musica",nombre:"Música",corto:"Música",icono:"🎸",color:"#AE356E"},
  {id:"viajes",nombre:"Viajes",corto:"Viajes",icono:"🧳",color:"#5152AC"},
  {id:"casa",nombre:"Casa",corto:"Casa",icono:"🏠",color:"#A54735"},
  {id:"animales",nombre:"Animales",corto:"Animales",icono:"🐾",color:"#337844"},
  {id:"escuela",nombre:"Escuela",corto:"Escuela",icono:"🎒",color:"#815096"}
];
// id | categoría | pregunta | respuesta:puntos:alias separados por coma; ...
/* 10/12/2026: versión en inglés (preguntas de práctica originales, no encuestas reales). */
const CIEN_TEXTO_EN=`en_picnic|comida|Something you bring to a picnic|Sandwiches:30:sandwich,sandwhich;Fruit:24:fruits,watermelon,apples;Chips:18:crisps,potato chips;Cookies:12:cookie,biscuits;Lemonade:9:juice,drinks;Blanket:7:blanket
en_pizza|comida|A topping people put on pizza|Pepperoni:30:pepperoni;Cheese:24:extra cheese,mozzarella;Mushrooms:18:mushroom;Sausage:12:sausages;Olives:9:olive;Onions:7:onion
en_breakfast|comida|Something people eat for breakfast|Eggs:30:egg,scrambled eggs;Cereal:24:cornflakes,oatmeal;Toast:18:bread;Bacon:12:sausage;Pancakes:9:pancake,waffles;Coffee:7:tea
en_dessert|comida|A popular dessert|Ice cream:30:icecream,ice-cream;Cake:24:cheesecake,chocolate cake;Pie:18:apple pie;Brownies:12:brownie;Pudding:9:custard;Cookies:7:cookie
en_bbq|comida|Something people grill at a barbecue|Burgers:30:burger,hamburgers;Hot dogs:24:hotdogs,hot dog,sausages;Steak:18:ribs,beef;Chicken:12:wings;Corn:9:corn on the cob;Vegetables:7:veggies
en_party_snack|comida|A snack you serve at a party|Chips:30:crisps,potato chips;Pizza:24:slices;Popcorn:18:pop corn;Candy:12:sweets,chocolate;Cake:9:cupcakes;Dip:7:guacamole,salsa
en_holiday|carnaval|Something you see at a birthday party|Cake:30:birthday cake;Balloons:24:balloon;Candles:18:candle;Presents:12:gifts,gift;Music:9:songs;Piñata:7:pinata
en_newyear|carnaval|Something people do on New Year's Eve|Countdown:30:count down;Fireworks:24:firework;Kiss:18:kissing;Toast:12:champagne;Party:9:dance,dancing;Resolutions:7:resolution
en_costume|carnaval|A popular Halloween costume|Witch:30:witches;Ghost:24:ghosts;Vampire:18:dracula;Zombie:12:zombies;Pirate:9:pirates;Skeleton:7:skeleton
en_wedding|carnaval|Something you see at a wedding|Cake:30:wedding cake;Flowers:24:flower,bouquet;Dress:18:wedding dress,gown;Rings:12:ring;Dancing:9:dance,first dance;Kiss:7:kissing
en_christmas|carnaval|Something people put on a Christmas tree|Lights:30:light,fairy lights;Ornaments:24:ornament,baubles;Star:18:stars;Tinsel:12:garland;Candy canes:9:candy cane;Angel:7:angels
en_superbowl|futbol|Something people do during the Super Bowl|Eat snacks:30:snacks,eat,food,wings,chicken wings;Watch the commercials:24:commercials,ads;Cheer:18:yell,scream,shout;Bet:12:betting,gamble;Party:9:watch party,host a party;Watch the halftime show:7:halftime,halftime show
en_ballgame|futbol|Something you eat at a baseball game|Hot dogs:30:hot dog,hotdog,hotdogs;Peanuts:24:peanut;Nachos:18:nacho;Popcorn:12:pop corn;Pretzels:9:pretzel;Cracker Jack:7:cracker jacks,caramel corn
en_nba|futbol|Something that happens in a basketball game|Dunk:30:slam dunk,dunks;Three-pointer:24:three pointer,3 pointer,three;Foul:18:fouls,free throw;Timeout:12:time out;Rebound:9:rebounds;Buzzer beater:7:buzzer
en_football_pos|futbol|A position in American football|Quarterback:30:qb;Running back:24:rb,halfback;Wide receiver:18:receiver,wr;Linebacker:12:lb;Kicker:9:punter;Tight end:7:te
en_us_sport|futbol|A sport Americans love to watch|Football:30:american football,nfl;Basketball:24:nba;Baseball:18:mlb;Hockey:12:ice hockey,nhl;Soccer:9:mls;Golf:7:pga
en_morning|costumbres|Something people do every morning|Brush teeth:30:brushing teeth,brush their teeth;Drink coffee:24:coffee,have coffee;Shower:18:take a shower,showers;Get dressed:12:dress;Check phone:9:phone;Eat breakfast:7:breakfast
en_night|costumbres|Something people do before bed|Brush teeth:30:brush their teeth;Watch TV:24:tv,television;Read:18:read a book,reading;Check phone:12:phone,scroll;Shower:9:bath;Set alarm:7:alarm
en_weekend|costumbres|A weekend activity|Sleep in:30:sleep,rest,sleeping;Go out:24:party,go out with friends;Shop:18:shopping;Watch movies:12:movies,watch tv;Clean:9:cleaning,chores;Barbecue:7:bbq
en_chore|costumbres|A household chore|Dishes:30:wash dishes,washing dishes;Laundry:24:wash clothes;Vacuum:18:vacuuming;Cook:12:cooking;Take out trash:9:trash,garbage;Sweep:7:mop
en_coffee|costumbres|Something people add to their coffee|Sugar:30:sweetener;Milk:24:cream,creamer;Cream:18:whipped cream;Cinnamon:12:cinnamon;Vanilla:9:syrup,flavor;Ice:7:ice cubes
en_wait|costumbres|Something you do while waiting in line|Check phone:30:phone,use phone,scroll;Sigh:24:sighing,complain;Talk:18:chat,talk to someone;Look around:12:stare;Listen to music:9:music,headphones;Tap foot:7:foot tapping
en_friend|lunfardo|Something you call a good friend|Buddy:30:bud;Pal:24:friend;Dude:18:man;Homie:12:homeboy;Bro:9:brother;Bestie:7:best friend,bff
en_money|lunfardo|A slang word for money|Cash:30:dough;Bucks:24:buck;Dough:18:bread;Cheddar:12:cheese;Moolah:9:dollars;Benjamins:7:bills
en_cool|lunfardo|A word that means "great"|Awesome:30:amazing;Cool:24:neat;Fantastic:18:wonderful;Epic:12:excellent;Sweet:9:nice;Rad:7:radical
en_tired|lunfardo|A phrase for being very tired|Exhausted:30:wiped out;Beat:24:dead tired;Sleepy:18:drowsy;Burnt out:12:burned out;Drained:9:worn out;Zonked:7:wrecked
en_hello|lunfardo|A casual way to say hello|Hey:30:hey there;Hi:24:hello;Yo:18:yo yo;What's up:12:wassup,sup,whats up;Howdy:9:howdy;Hiya:7:hi there
en_bigcity|ciudades|A famous city people want to visit|Paris:30:france;New York:24:new york city,nyc;London:18:england;Rome:12:italy;Tokyo:9:japan;Sydney:7:australia
en_landmark|ciudades|A famous landmark|Eiffel Tower:30:eiffel;Statue of Liberty:24:liberty;Big Ben:18:clock tower;Colosseum:12:coliseum;Taj Mahal:9:taj;Great Wall:7:great wall of china
en_citythings|ciudades|Something you see in a big city|Skyscrapers:30:buildings,tall buildings;Traffic:24:cars;Taxis:18:taxi,cabs;Crowds:12:people;Bridges:9:bridge;Subways:7:subway,metro
en_transport|ciudades|A way to get around a city|Bus:30:buses;Subway:24:metro,underground;Taxi:18:cab,uber;Bike:12:bicycle;Walk:9:walking,on foot;Train:7:trains
en_citysound|ciudades|A sound you hear in the city|Car horns:30:horns,honking,horn;Sirens:24:siren;Construction:18:drilling,jackhammer;People talking:12:talking,chatter;Music:9:street music;Trains:7:train
en_seaside|playa|Something you bring to the beach|Towel:30:towels;Sunscreen:24:sun cream,sun lotion;Umbrella:18:parasol;Sunglasses:12:shades;Water:9:drinks,bottle;Chair:7:beach chair
en_beachfun|playa|A fun thing to do at the beach|Swim:30:swimming;Build sandcastles:24:sandcastle,sandcastles;Sunbathe:18:tan,sunbathing;Surf:12:surfing;Collect shells:9:shells;Volleyball:7:play volleyball
en_beachanimal|playa|An animal you can see at the beach|Crab:30:crabs;Seagull:24:gull,seagulls,birds;Fish:18:fishes;Jellyfish:12:jellyfish;Dolphin:9:dolphins;Turtle:7:sea turtle
en_beachbad|playa|Something annoying at the beach|Sand:30:sand in everything;Sunburn:24:burn,sun burn;Crowds:18:people,crowd;Jellyfish:12:jelly fish;Heat:9:hot;Wind:7:windy
en_beachfood|playa|Something people eat at the beach|Ice cream:30:icecream;Sandwiches:24:sandwich;Watermelon:18:fruit;Chips:12:crisps;Hot dogs:9:hot dog;Popsicle:7:ice pop
en_instrument|musica|A popular musical instrument|Guitar:30:guitars;Piano:24:keyboard;Drums:18:drum;Violin:12:fiddle;Trumpet:9:horn;Flute:7:flutes
en_concert|musica|Something you see at a concert|Stage:30:the stage;Lights:24:light show;Band:18:singer,musicians;Crowd:12:fans,people;Speakers:9:amps;Phones:7:cell phones
en_genre|musica|A type of music|Rock:30:rock music;Pop:24:pop music;Jazz:18:blues;Hip hop:12:rap;Country:9:country music;Classical:7:orchestra
en_singwhere|musica|A place where people sing even if they're not good|Shower:30:bath,in the shower;Car:24:in the car;Karaoke:18:karaoke bar;Church:12:choir;Party:9:parties;Stadium:7:concert
en_dance|musica|A type of dance|Salsa:30:latin;Ballet:24:ballerina;Waltz:18:ballroom;Line dance:12:line dancing,country;Hip hop:9:breakdance;Disco:7:disco dancing
en_packing|viajes|Something you pack for a trip|Clothes:30:clothing,outfits;Toothbrush:24:toiletries;Passport:18:id,documents;Phone charger:12:charger,phone;Camera:9:cameras;Shoes:7:sandals
en_flight|viajes|Something that happens on a flight|Turbulence:30:bumps;Food is served:24:meal,snacks,food;Sleep:18:nap,sleeping;Movies:12:watch movie,film;Baby crying:9:baby;Announcements:7:announcement
en_hotel|viajes|Something you find in a hotel room|Bed:30:beds;TV:24:television;Towels:18:towel;Minibar:12:mini bar,fridge;Safe:9:safe box;Remote:7:remote control
en_airport|viajes|Something you do at the airport|Check in:30:check-in;Wait:24:waiting;Go through security:18:security;Buy snacks:12:shop,shopping;Board:9:boarding;Check luggage:7:luggage,bags
en_souvenir|viajes|A souvenir people bring home|Magnet:30:fridge magnet,magnets;T-shirt:24:shirt,tshirt;Keychain:18:key ring,keychain;Postcard:12:postcards;Mug:9:cup;Snow globe:7:snowglobe
en_livingroom|casa|Something in a living room|Sofa:30:couch;TV:24:television;Coffee table:18:table;Lamp:12:lamps;Rug:9:carpet;Bookshelf:7:shelves
en_bedroom|casa|Something in a bedroom|Bed:30:beds;Pillow:24:pillows;Closet:18:wardrobe;Lamp:12:nightstand;Mirror:9:mirrors;Blanket:7:duvet,sheets
en_kitchen|casa|Something you find in a kitchen|Fridge:30:refrigerator;Stove:24:oven;Sink:18:faucet;Microwave:12:micro wave;Knives:9:knife;Plates:7:plate,dishes
en_bathroom|casa|Something in a bathroom|Toilet:30:wc,loo;Sink:24:basin;Mirror:18:mirrors;Shower:12:bath,bathtub;Towel:9:towels;Toothbrush:7:tooth brush
en_lost|casa|Something people often lose at home|Keys:30:key;Remote:24:tv remote,remote control;Phone:18:cell phone;Glasses:12:eyeglasses;Socks:9:sock;Wallet:7:purse
en_loudanimal|animales|An animal that makes a lot of noise|Dog:30:dogs;Rooster:24:cock,chicken;Cat:18:cats;Parrot:12:parrots;Cow:9:cows;Lion:7:lions
en_pet|animales|A popular pet|Dog:30:puppy;Cat:24:kitten;Fish:18:goldfish;Hamster:12:hamsters;Bird:9:parrot,budgie;Rabbit:7:bunny
en_farm|animales|An animal on a farm|Cow:30:cows;Pig:24:pigs;Chicken:18:chickens,hen;Horse:12:horses;Sheep:9:lamb;Duck:7:ducks
en_wild|animales|A dangerous wild animal|Lion:30:lions;Tiger:24:tigers;Bear:18:bears;Snake:12:snakes;Crocodile:9:alligator;Shark:7:sharks
en_zoo|animales|An animal people love at the zoo|Monkey:30:monkeys,chimp;Elephant:24:elephants;Giraffe:18:giraffes;Lion:12:lions;Penguin:9:penguins;Panda:7:pandas
en_backpack|escuela|Something in a school backpack|Notebook:30:notebooks,books;Pencil:24:pencils,pen;Lunch:18:lunchbox,food;Eraser:12:rubber;Ruler:9:rulers;Calculator:7:calculators
en_subject|escuela|A school subject|Math:30:maths,mathematics;Science:24:biology,chemistry;History:18:social studies;English:12:language,literature;Art:9:drawing;Gym:7:pe,physical education
en_excuse|escuela|An excuse for not doing homework|The dog ate it:30:my dog ate it,dog ate it;I forgot:24:forgot;I was sick:18:sick,ill;Lost it:12:i lost it;No internet:9:no wifi,power outage;No time:7:too busy
en_classroom|escuela|Something you see in a classroom|Desks:30:desk,tables;Blackboard:24:whiteboard,board,chalkboard;Teacher:18:teachers;Chairs:12:chair;Books:9:book;Clock:7:clocks
en_recess|escuela|A game kids play at recess|Tag:30:tig,chase;Hide and seek:24:hide-and-seek;Jump rope:18:skipping rope,skipping;Soccer:12:football;Hopscotch:9:hop scotch;Basketball:7:basketball
en_thanksgiving_food|comida|Something on the table at Thanksgiving dinner|Turkey:30:roast turkey;Mashed potatoes:24:potatoes,mash;Stuffing:18:dressing;Pumpkin pie:12:pie,pumpkin;Cranberry sauce:9:cranberry,cranberries;Gravy:7:sauce
en_fastfood|comida|Something you order at a drive-thru|Burger:30:hamburger,cheeseburger;Fries:24:french fries;Soda:18:coke,soft drink,drink;Chicken nuggets:12:nuggets;Milkshake:9:shake;Coffee:7:iced coffee
en_bbq_side|comida|A side dish at a backyard cookout|Potato salad:30:potato salad;Coleslaw:24:slaw;Corn on the cob:18:corn;Baked beans:12:beans;Mac and cheese:9:mac n cheese,macaroni;Chips:7:potato chips
en_gameday_food|comida|A snack for watching the big game|Wings:30:chicken wings,buffalo wings;Pizza:24:pizza;Nachos:18:nacho;Chips and dip:12:chips,dip,salsa;Sliders:9:mini burgers;Pretzels:7:pretzel
en_lunchbox|comida|Something in a kid's lunch box|Sandwich:30:pb&j,peanut butter and jelly,sandwiches;Apple:24:fruit,apples;Juice box:18:juice;Chips:12:crisps;Cookies:9:cookie;Carrots:7:carrot sticks,veggies
en_july4|carnaval|Something you see on the Fourth of July|Fireworks:30:firework;American flags:24:flag,flags;Barbecue:18:bbq,cookout,grill;Parade:12:parades;Hot dogs:9:hot dog,hotdogs;Sparklers:7:sparkler
en_halloween_get|carnaval|Something kids get or say on Halloween|Candy:30:sweets,chocolate;Trick or treat:24:trick or treating;Costumes:18:costume;Pumpkins:12:pumpkin,jack o lantern;Scary masks:9:mask,masks;Toothbrush:7:toothbrushes
en_prom|carnaval|Something you need for prom|Dress:30:gown,prom dress;Date:24:partner;Tux:18:tuxedo,suit;Limo:12:limousine;Corsage:9:flowers;Tickets:7:ticket
en_babyshower|carnaval|A gift at a baby shower|Diapers:30:diaper,nappies;Clothes:24:onesies,onesie,baby clothes;Stroller:18:pram;Blanket:12:blankets;Bottles:9:bottle;Toys:7:toy,teddy bear
en_tailgate|carnaval|Something you bring to a tailgate party|Beer:30:beers,drinks;Grill:24:bbq;Cooler:18:ice chest,ice;Chairs:12:lawn chairs,chair;Burgers:9:hamburgers,brats;Team jersey:7:jersey
en_nfl_team|futbol|A famous NFL team|Cowboys:30:dallas cowboys,dallas;Patriots:24:new england;Packers:18:green bay;Chiefs:12:kansas city;Steelers:9:pittsburgh;49ers:7:niners,san francisco
en_baseball_word|futbol|Something you hear at a baseball game|Strike:30:strike three,strikes;Home run:24:homer,homerun;You're out:18:out,yer out;Take me out to the ball game:12:take me out;Batter up:9:batter;Peanuts:7:get your peanuts
en_hockey|futbol|Something you need to play hockey|Skates:30:ice skates,skate;Stick:24:hockey stick;Puck:18:pucks;Helmet:12:mask;Ice:9:rink;Pads:7:gloves
en_coach|futbol|Something a coach yells|Hustle:30:run,move,go;Defense:24:d,de-fense;Come on:18:let's go;Pass:12:pass the ball;Timeout:9:time out;Hit the showers:7:showers
en_fan_gear|futbol|Something fans bring to the stadium|Foam finger:30:foam hand;Jersey:24:shirt,team jersey;Signs:18:sign,banner;Face paint:12:paint;Cap:9:hat,baseball cap;Binoculars:7:binocular
en_target|costumbres|Something people buy at the store without planning|Snacks:30:candy,food;Clothes:24:shirt;Candles:18:candle;Home decor:12:decor,pillows;Coffee:9:latte;Makeup:7:beauty
en_tip|costumbres|Someone you tip in America|Waiter:30:waitress,server;Bartender:24:bartenders;Hairdresser:18:barber,hairstylist;Delivery driver:12:pizza guy,delivery;Taxi driver:9:uber driver,cab driver;Valet:7:valet parking
en_sunday|costumbres|Something Americans do on Sunday|Watch football:30:football,nfl;Go to church:24:church;Brunch:18:eat brunch;Sleep in:12:sleep;Laundry:9:chores;Grocery shopping:7:shopping,groceries
en_commute|costumbres|Something people do on the drive to work|Listen to music:30:music,radio;Drink coffee:24:coffee;Podcast:18:podcasts;Talk on the phone:12:call,phone;Sit in traffic:9:traffic;Sing:7:singing
en_resolution|costumbres|A popular New Year's resolution|Lose weight:30:diet,weight;Exercise more:24:gym,work out,exercise;Save money:18:money;Eat healthy:12:healthy;Quit smoking:9:stop smoking;Read more:7:read
en_yall|lunfardo|A word Southerners are famous for saying|Y'all:30:yall,you all;Howdy:24:howdy partner;Bless your heart:18:bless;Fixin' to:12:fixin,fixing to;Sweet tea:9:tea;Ma'am:7:maam
en_good_job|lunfardo|Something you say when someone does great|Good job:30:great job,nice job;Awesome:24:great;Way to go:18:nice going;Nailed it:12:you nailed it;High five:9:hi five;Crushed it:7:killed it,you crushed it
en_party_slang|lunfardo|A slang word for a party|Rager:30:rage;Bash:24:blowout;Kegger:18:keg party;Shindig:12:hoedown;Get-together:9:hangout;Turn up:7:function
en_bye|lunfardo|A casual way to say goodbye|Bye:30:bye bye;See ya:24:see you,see you later;Later:18:laters;Take care:12:take it easy;Peace out:9:peace;Catch you later:7:catch ya
en_yum|lunfardo|Something you say when the food is great|Yummy:30:yum;Delicious:24:tasty;Fire:18:lit;Bomb:12:the bomb;Finger lickin' good:9:finger licking;Mmm:7:mm,mmm
en_uscity|ciudades|A big American city|New York:30:nyc,new york city;Los Angeles:24:la,l.a.;Chicago:18:chi;Miami:12:miami beach;Houston:9:houston;Las Vegas:7:vegas
en_nyc|ciudades|Something you see in New York City|Times Square:30:times sq;Yellow cabs:24:taxis,taxi,cabs;Statue of Liberty:18:liberty;Central Park:12:park;Empire State Building:9:empire state;Hot dog carts:7:food carts,hot dogs
en_vegas|ciudades|Something you do in Las Vegas|Gamble:30:casino,gambling;See a show:24:show,shows;Party:18:clubs,go out;Buffet:12:eat;Get married:9:wedding,chapel;Lose money:7:lose
en_la|ciudades|Something Los Angeles is famous for|Hollywood:30:movies;Traffic:24:cars;Beaches:18:beach,santa monica;Celebrities:12:stars,famous people;Palm trees:9:palms;Sunshine:7:sun,weather
en_roadside|ciudades|Something you see on an American highway|Gas stations:30:gas station;Billboards:24:billboard,signs;Diners:18:diner;Motels:12:motel;Trucks:9:semis,18 wheelers;Cops:7:police
en_beach_state|playa|A state with great beaches|Florida:30:fl;California:24:ca,cali;Hawaii:18:hi;Texas:12:tx;South Carolina:9:carolina,north carolina;New Jersey:7:jersey,nj
en_boardwalk|playa|Something you find on a boardwalk|Arcade:30:arcades,games;Funnel cake:24:funnel cakes;Rides:18:ferris wheel,roller coaster;Ice cream stand:12:ice cream;Saltwater taffy:9:taffy,candy;T-shirt shops:7:shops,souvenirs
en_springbreak|playa|Something people do on spring break|Go to the beach:30:beach;Party:24:parties;Drink:18:drinking;Travel:12:trip;Sleep:9:rest;Tan:7:tanning,get a tan
en_lifeguard|playa|Something a lifeguard does|Save people:30:rescue,save;Watch the water:24:watch,watch swimmers;Blow the whistle:18:whistle;CPR:12:first aid;Swim:9:swim fast;Sit in the chair:7:sit,tower
en_pool|playa|Something you find at a public pool|Lifeguard:30:lifeguards;Diving board:24:board;Kids:18:children;Pool noodles:12:floaties,noodle,float;Chlorine:9:chlorine smell;Snack bar:7:snacks
en_country|musica|Something country songs are about|Trucks:30:truck,pickup;Love:24:heartbreak;Beer:18:drinking,whiskey;Dogs:12:dog;Small towns:9:hometown;Mama:7:mom,mother
en_singer|musica|A famous American singer|Taylor Swift:30:taylor;Beyonce:24:beyoncé;Elvis Presley:18:elvis;Michael Jackson:12:mj;Lady Gaga:9:gaga;Frank Sinatra:7:sinatra
en_karaoke|musica|A song people sing at karaoke|Don't Stop Believin':30:dont stop believing,journey;Sweet Caroline:24:caroline;Bohemian Rhapsody:18:bohemian;I Will Survive:12:survive;Livin' on a Prayer:9:livin on a prayer,prayer;Friends in Low Places:7:low places
en_marching|musica|An instrument in a marching band|Drum:30:drums,snare;Trumpet:24:trumpets;Trombone:18:trombones;Tuba:12:sousaphone;Flute:9:flutes;Saxophone:7:sax
en_vacation_spot|viajes|A popular American vacation spot|Disney World:30:disney,disneyland,orlando;Hawaii:24:maui;Las Vegas:18:vegas;New York:12:nyc;Grand Canyon:9:canyon;Florida Keys:7:key west,keys
en_roadtrip_need|viajes|Something you need on a road trip|Snacks:30:snack,food;Gas:24:fuel;Music:18:playlist,radio;GPS:12:map,phone;Water:9:drinks;Pillow:7:blanket
en_national_park|viajes|A famous national park|Yellowstone:30:old faithful;Grand Canyon:24:canyon;Yosemite:18:half dome;Zion:12:zion;Glacier:9:glacier national park;Everglades:7:everglades
en_motel|viajes|Something you find at a cheap motel|Ice machine:30:ice;Vending machine:24:vending;Pool:18:swimming pool;Old TV:12:tv;Neon sign:9:sign;Parking lot:7:parking
en_cruise|viajes|Something you do on a cruise|Eat:30:buffet,food;Swim:24:pool;Relax:18:sunbathe;Dance:12:party;Visit islands:9:excursions,islands;Get seasick:7:seasick
en_garage|casa|Something you find in an American garage|Car:30:cars;Tools:24:tool;Boxes:18:junk,stuff;Bikes:12:bicycle,bike;Lawn mower:9:mower;Freezer:7:fridge
en_yard|casa|Something you find in a backyard|Grill:30:bbq;Grass:24:lawn;Swing set:18:swings;Patio furniture:12:chairs,table;Hot tub:9:pool;Trampoline:7:trampoline
en_porch|casa|Something you find on a front porch|Rocking chair:30:chair,chairs;Welcome mat:24:doormat,mat;Packages:18:package,boxes;Plants:12:flowers;Porch swing:9:swing;Light:7:porch light
en_fridge_door|casa|Something on the fridge door|Magnets:30:magnet;Photos:24:pictures;Kids' drawings:18:drawings,art;Shopping list:12:list;Calendar:9:schedule;Takeout menu:7:menu
en_basement|casa|Something people keep in the basement|Boxes:30:storage;Washer:24:laundry,dryer,washing machine;Old furniture:18:furniture;Christmas decorations:12:decorations;Tools:9:workbench;Pool table:7:ping pong
en_usa_animal|animales|An animal that lives in America|Bald eagle:30:eagle;Bear:24:grizzly,black bear;Deer:18:deer;Raccoon:12:raccoons;Bison:9:buffalo;Alligator:7:gator
en_dog_name|animales|A popular name for a dog|Max:30:max;Buddy:24:bud;Bella:18:bella;Charlie:12:charlie;Lucy:9:lucy;Rocky:7:rocky
en_mascot|animales|An animal used as a team mascot|Eagle:30:eagles;Bear:24:bears;Tiger:18:tigers;Lion:12:lions;Bulldog:9:bulldogs,dog;Wildcat:7:wildcats
en_zoo_kids|animales|An animal kids want to see at the zoo|Lion:30:lions;Elephant:24:elephants;Giraffe:18:giraffes;Monkey:12:monkeys;Penguin:9:penguins;Panda:7:pandas
en_yard_animal|animales|An animal that gets into your yard|Squirrel:30:squirrels;Raccoon:24:raccoons;Rabbit:18:bunny,rabbits;Skunk:12:skunks;Deer:9:deer;Opossum:7:possum
en_school_bus|escuela|Something you see on a yellow school bus|Kids:30:children,students;Bus driver:24:driver;Backpacks:18:backpack;Stop sign:12:stop;Seats:9:seat;Windows:7:window
en_school_event|escuela|A big event at an American high school|Prom:30:prom night;Homecoming:24:homecoming game;Graduation:18:graduate;Football game:12:game;Pep rally:9:rally;Talent show:7:show
en_cafeteria|escuela|Something served in a school cafeteria|Pizza:30:pizza;Chicken nuggets:24:nuggets;Tater tots:18:tots;Milk:12:chocolate milk;Sloppy joe:9:sloppy joes;Mystery meat:7:meatloaf
en_locker|escuela|Something you find in a student's locker|Books:30:textbooks;Backpack:24:bag;Photos:18:pictures;Mirror:12:mirror;Jacket:9:coat,hoodie;Snacks:7:food
en_college|escuela|Something college students do|Study:30:studying;Party:24:parties;Sleep late:18:sleep;Eat ramen:12:ramen,noodles;Pull all-nighters:9:all nighter,cram;Go to football games:7:football,games`;
const CIEN_PREGUNTAS=(window.GYA_IDIOMA==="en"?CIEN_TEXTO_EN:`asado|comida|Algo que ponés en la mesa cuando hay asado|Pan:30:pancito,panes;Ensalada:24:ensaladas;Chorizo:18:chori,chorizos;Vino:12:vinos;Chimichurri:9:chimi;Sal:7:salero
panaderia|comida|Algo que comprás en una panadería|Pan:32:panes,pancito,flauta,flautas,baguette,felipe,felipes,pan flauta;Bizcochos:23:bizcocho,factura,facturas,croissant,cuernitos,cuernito,margarita,margaritas;Medialunas:17:medialuna;Tortas:12:torta,torta frita,tortas fritas,masas,masitas,pasteles,pastel;Galletas:9:galleta,galletitas,galletita,galleta de campaña,galletas marinas,galleta marina;Alfajores:7:alfajor,alfajor de maicena
merienda|comida|Algo dulce para acompañar la merienda|Alfajor:30:alfajores,alfajores de maicena;Galletitas:24:galletita,galletas,galleta,bizcochitos,masitas,galletitas dulces;Torta:18:tortas,bizcochuelo,budin,budines,pastel,pasteles,torta de chocolate;Medialuna:12:medialunas,croissant,factura,facturas,bizcocho,bizcochos;Chocolate:9:chocolates,chocolatin,bombones,bombon;Churros:7:churro,churro con dulce de leche
desfile|carnaval|Algo que ves en un desfile de Carnaval|Disfraces:30:disfraz,disfrazados,vestuario,trajes;Tambores:24:tambor,tamboril,tamboriles,candombe,cuerda de tambores,llamadas;Bailarines:18:bailarin,bailarina,bailarinas,vedettes,vedette,comparsa,comparsas,lubolos;Carrozas:12:carroza,escenario movil;Plumas:9:pluma,plumaje,plumerio;Banderas:7:bandera,estandarte,estandartes,banderin,banderines,estrellas y medias lunas
disfraz|carnaval|Algo que usás para disfrazarte|Máscara:32:mascaras,careta,caretas;Peluca:23:pelucas;Sombrero:17:sombreros;Maquillaje:12:pintura facial,pintura,pintura de cara,pinturas;Capa:9:capas,capa de superheroe;Antifaz:7:antifaces,antifaz de carnaval
tablado|carnaval|Algo que encontrás en un tablado|Murga:30:murgas,conjuntos,conjunto,parodistas,humoristas,carnaval;Escenario:24:escenarios;Público:18:gente,espectadores,hinchada,familias;Micrófonos:12:microfono,sonido,parlantes;Luces:9:luz,iluminacion,reflectores,focos;Sillas:7:silla,asientos,banquitos,gradas
cancha|futbol|Algo que llevás a la cancha para alentar|Camiseta:32:camisetas,remera,casaca,camiseta del cuadro;Bandera:23:banderas;Bufanda:17:bufandas,bufanda del cuadro;Gorro:12:gorra,gorros,gorras;Tambor:9:bombo,tambores,redoblante,bombos,instrumentos;Papel picado:7:papelitos,confeti,papel,papeles,serpentinas,rollos de papel
partido|futbol|Algo que puede cobrar el árbitro|Falta:30:faltas,foul;Penal:24:penales,penalty,penalti,pena maxima;Fuera de juego:18:offside,orsai,posicion adelantada,fuera de lugar,orsay;Mano:12:manos;Tiro de esquina:9:corner,saque de esquina,esquina;Saque de banda:7:lateral,saque lateral,saque de costado,banda
equipo|futbol|Un club de fútbol del Río de la Plata|Boca:30:boca juniors,bostero,xeneize;River:24:river plate,millonario,millonarios;Peñarol:18:manya,manyas,carbonero;Nacional:12:bolso,tricolor,club nacional;Racing:9:racing club,academia;Independiente:7:rojo,el rojo
mate|costumbres|Algo que necesitás para preparar mate|Yerba:32:yerba mate;Agua:23:agua caliente,agua calentita;Bombilla:17:bombillas;Mate:12:calabaza,porongo,el mate;Termo:9:termos;Caldera:7:pava,pava electrica,hervidor,calentador
domingo|costumbres|Un plan para un domingo en familia|Asado:30:hacer asado,comer asado,parrillada,ir a comer asado;Paseo:24:pasear,caminar,salir a pasear,ir a la rambla,rambla,parque,ir al parque,plaza,ir a la plaza;Almuerzo:18:almorzar,comer juntos,comer en familia,ir a comer,almuerzo familiar;Película:12:peliculas,cine,ver una pelicula,ver peli,peli,pelis;Fútbol:9:ver futbol,jugar al futbol,partido,ir a la cancha,cancha;Juegos de mesa:7:juego de mesa,cartas,truco,jugar a las cartas,juegos
lluvia|costumbres|Algo que hacés en casa un día de lluvia|Mirar una película:30:ver una pelicula,pelicula,peliculas,ver television,mirar tele,television,ver series,series,mirar series,netflix,ver tele,tele;Dormir:24:siesta,dormir la siesta,dormir todo el dia,quedarse en la cama;Tomar mate:18:mate,matear,tomar mate con tortas fritas;Leer:12:leer un libro,lectura;Cocinar:9:cocina,hacer tortas fritas,tortas fritas,hornear;Jugar:7:videojuegos,juegos de mesa,jugar a la play,play,jugar a las cartas,cartas
dinero|lunfardo|Una forma popular de decir dinero|Plata:32:platita;Guita:23;Mangos:17:mango;Billetes:12:billete,biyuyo,biyuya;Lucas:9:luca;Pesos:7:peso,morlacos,morlaco,pesitos
trabajo|lunfardo|Una palabra informal que podés escuchar hablando del trabajo|Laburo:30:laburar,laburito;Guita:24;Jefe:18:jefa,patron,capo;Changa:12:changas,changuita,changuitas;Bondi:9:bondis,omnibus;Fiaca:7:pereza
charla|lunfardo|Una palabra bien rioplatense en una charla entre amigos|Che:30;Bo:24:vo,boludo;Dale:18;Ta:12:esta,ta bien;Bárbaro:9;Copado:7:copada,copadisimo
uruguay|ciudades|Una ciudad uruguaya que podrías visitar|Montevideo:32:mvd;Colonia:23:colonia del sacramento;Punta del Este:17:punta;Salto:12;Piriápolis:9;Maldonado:7
argentina|ciudades|Una ciudad argentina conocida para ir de paseo|Buenos Aires:30:capital federal,caba;Córdoba:24;Rosario:18;Mendoza:12;Bariloche:9:san carlos de bariloche;Mar del Plata:7:mardel
plaza|ciudades|Algo que encontrás en una plaza|Bancos:32:banco,banquitos,asientos;Árboles:23:arbol,plantas,pasto,cesped;Juegos:17:hamaca,hamacas,tobogan,juegos infantiles,subibaja,calesita;Fuente:12:fuentes;Monumento:9:monumentos,estatua,busto;Palomas:7:paloma,pajaros,pajaritos
bolsoplaya|playa|Algo que guardás en el bolso para ir a la playa|Toalla:30:toallas,toallon;Protector solar:24:protector,bloqueador,bloqueador solar,crema,crema solar,bronceador;Malla:18:traje de bano,bikini,short de bano,mallas;Agua:12:botella de agua,bebida;Lentes de sol:9:lentes,anteojos,anteojos de sol,gafas,gafas de sol;Libro:7:libros,revista,revistas
arena|playa|Algo que hacés en la arena|Tomar sol:32:broncearse,tomar el sol,broncearme,sol,tirarme al sol;Castillos:23:castillo,hacer castillos,castillos de arena;Jugar a la pelota:17:pelota,futbol,jugar al futbol,futbol playa,voley,paleta,paletas,jugar a la paleta;Caminar:12:pasear,caminar por la orilla,correr;Dormir:9:siesta,descansar;Tejo:7:jugar al tejo
costaplaya|playa|Algo que ves mirando hacia el mar|Olas:30:ola,agua,espuma;Barcos:24:barco,velero,veleros,lanchas,lancha,botes,bote,buque,buques;Gaviotas:18:gaviota,pajaros,aves;Bañistas:12:gente,personas,nadadores,surfers,guardavidas;Surfistas:9:surfista,surf;Horizonte:7:atardecer,puesta de sol,sol,isla
instrumentos|musica|Un instrumento para armar una banda|Guitarra:32:guitarras,guitarra electrica,criolla,guitarra criolla;Batería:23:bateria acustica,tambores,platillos;Bajo:17:bajo electrico;Teclado:12:teclados,piano,sintetizador,organo;Saxofón:9:saxo;Trompeta:7:trompetas,trombon
fiesta|musica|Un ritmo que puede sonar en una fiesta rioplatense|Cumbia:30:cumbia villera,plena,cumbia uruguaya;Cuarteto:24:cuartetazo;Reguetón:18:reggaeton;Rock:12:rock nacional,rocanrol;Salsa:9;Merengue:7
recital|musica|Algo que ves en un recital|Escenario:32;Luces:23:luz,iluminacion;Público:17:gente,espectadores,fans;Cantante:12:cantantes,banda,musicos,grupo;Parlantes:9:parlante,altavoces,sonido,bafles,bafle;Pantallas:7:pantalla,pantalla gigante
valija|viajes|Algo que metés en la valija|Ropa:30:remeras,pantalones,remera,pantalon,abrigo,campera,buzo;Calzado:24:zapatos,zapatillas,championes,champion,ojotas;Cepillo de dientes:18:cepillo,pasta de dientes,neceser,articulos de higiene;Cargador:12:cargador de celular;Documentos:9:documento,pasaporte,cedula,dni,cedula de identidad;Perfume:7:perfumes
transporte|viajes|Un transporte que podés usar para viajar|Auto:32:coche,automovil,carro;Ómnibus:23:omnibus,colectivo,bus,micro,bondi,autobus;Avión:17:aviones;Tren:12:trenes;Barco:9:ferry,buque,buquebus,lancha;Moto:7:motocicleta
rutaparada|viajes|Un motivo para parar durante un viaje en ruta|Ir al baño:30:bano,banio,hacer pis;Cargar combustible:24:nafta,combustible,cargar nafta,gasolina,estacion de servicio,gasoil;Comer:18:almorzar,merendar,parar a comer,comida;Descansar:12:descanso,dormir,estirar las piernas,cansancio;Comprar agua:9:agua,bebida,bebidas,comprar algo,comprar;Sacar fotos:7:fotos,fotografiar,foto,paisaje
cocina|casa|Algo que encontrás en una cocina|Heladera:32:refrigerador,nevera,freezer;Cocina:23:horno,estufa,anafe,hornalla,hornallas;Olla:17:ollas,sarten,cacerola;Platos:12:plato,vajilla,vasos;Cubiertos:9:tenedor,cuchillo,cuchara;Microondas:7:micro
perdido|casa|Algo que buscás por toda la casa|Llaves:30:llave;Celular:24:telefono,movil,cel;Control remoto:18:control,mando,control de la tele;Lentes:12:anteojos,gafas,anteojos de sol;Billetera:9:cartera,monedero;Medias:7:media,calcetines,la otra media
limpieza|casa|Algo que usás para limpiar la casa|Escoba:32:escobas;Trapo:23:trapos,pano,trapo de piso,rejilla;Detergente:17:jabon,limpiador,lavandina,cloro;Balde:12:cubo;Aspiradora:9;Lampazo:7:mopa,fregona,secador
mascotas|animales|Una mascota que alguien puede tener en casa|Perro:32:perros,perrito;Gato:23:gatos,gatito;Pez:17:peces,pecera,pescado,pescadito,pececito;Hámster:12:hamsters,raton,ratoncito;Conejo:9:conejos,conejito;Tortuga:7:tortugas,tortuguita
campo|animales|Un animal que podés ver en el campo rioplatense|Vaca:30:vacas,ternero,toro,ganado,novillo,terneros;Caballo:24:caballos,yegua,potro,yeguas;Oveja:18:ovejas,cordero;Gallina:12:gallinas,gallo,pollo;Cerdo:9:chancho,chanchos;Carpincho:7:carpinchos,capibara
paseoperro|animales|Algo que llevás cuando sacás a pasear al perro|Correa:32:correas;Bolsitas:23:bolsa,bolsas,bolsita;Agua:17:botella de agua;Collar:12:arnes;Pelota:9:pelotita,juguete;Premios:7:galletitas,snacks,comida,premio,galletas para perro
mochila|escuela|Algo que llevás en la mochila para ir a clase|Cuaderno:30:cuadernos,libreta,hojas;Lápiz:24:lapices,lapicera,boligrafo,cartuchera,lapices de colores,colores;Libro:18:libros;Goma:12:goma de borrar,borrador;Regla:9:reglas;Merienda:7:comida,colacion,vianda,alfajor
recreo|escuela|Algo que hacés durante el recreo|Jugar:32:juegos,jugar a la pelota,futbol,mancha,jugar a la mancha;Comer:23:merendar,tomar la merienda;Charlar:17:hablar,conversar;Correr:12:carrera;Ir al baño:9:bano,banio;Tomar agua:7:agua,beber agua
materias|escuela|Una materia que se estudia en la escuela|Matemática:30:matematicas,mate;Lengua:24:idioma espanol,lenguaje,espanol,idioma,lengua española;Historia:18;Geografía:12;Ciencias:9:ciencias naturales,biologia,ciencias sociales;Educación física:7:gimnasia,deporte,deportes
heladeria|comida|Un gusto de helado que todos piden|Dulce de leche:30:ddl,dulce;Chocolate:24:choco,chocolate amargo,chocolate con almendras;Frutilla:18:frutillas,fresa;Vainilla:12:crema americana,crema;Limón:9:limon;Sambayón:7:sambayon
picada|comida|Algo que no puede faltar en una picada|Queso:30:quesos;Salame:24:salamin,salamines,salames;Aceitunas:18:aceituna;Jamón:12:jamon,fiambre;Maní:9:mani;Pan:7:pancito,galletas
domingo_almuerzo|comida|Una comida típica del almuerzo de domingo|Asado:30:parrilla;Pastas:24:ravioles,tallarines,noquis,ñoquis,fideos,pasta,canelones,lasagna,lasaña;Milanesas:18:milanesa,milanga,milangas;Pollo:12:pollo al horno;Pizza:9:pizzas;Guiso:7:puchero
desayuno|comida|Algo que tomás en el desayuno|Café:30:cafe,cafe con leche;Mate:24:mates;Té:18:te;Leche:12:chocolatada,cocoa,leche con chocolate;Jugo:9:jugo de naranja;Agua:7
sandwich|comida|Algo que le ponés a un sándwich|Jamón:30:jamon,fiambre;Queso:24:quesos;Lechuga:18:verdes;Tomate:12:tomates;Mayonesa:9:mayo;Huevo:7:huevos
murga_cosas|carnaval|Algo que lleva puesto un murguista|Maquillaje:30:pintura,cara pintada;Galera:24:sombrero,gorro,sombrero de copa;Traje:18:vestuario,disfraz,traje de murga;Guantes:12:guante;Zapatos:9:zapatos de colores;Moño:7:moño,corbata
carnaval_festejo|carnaval|Algo que tirás en carnaval|Agua:30:bombitas,globos de agua,bombitas de agua,bombita,globos;Papelitos:24:papel picado,confeti,papel;Espuma:18:nieve,espuma de carnaval;Serpentinas:12:serpentina;Harina:9;Huevos:7:huevo
futbol_gritos|futbol|Algo que le grita la hinchada al árbitro|Vendido:30:comprado,arreglado;Ladrón:24:ladron,chorro,choro;Ciego:18:cieguito,anteojos,ponete lentes;Bombero:12;Penal:9:era penal;Fuera:7:afuera,fuera de juego,orsai,offside
futbol_puestos|futbol|Una posición en un equipo de fútbol|Golero:30:arquero,portero;Delantero:24:nueve,goleador,centro delantero,atacante;Defensa:18:zaguero,defensor;Volante:12:mediocampista,medio campo;Lateral:9;Enganche:7:diez
futbol_cancha|futbol|Algo que hay en una cancha de fútbol|Arcos:30:arco,porteria,porterias;Pelota:24;Césped:18:pasto,cesped;Tribuna:12:tribunas;Banderines:9:banderin;Red:7:redes
habito_noche|costumbres|Algo que hacés antes de dormir|Lavarte los dientes:30:dientes,cepillarse,lavarse los dientes,cepillarme los dientes;Mirar el celular:24:celular,ver el celular;Ver tele:18:tele,television;Leer:12;Bañarte:9:ducharse,ducha,bañarse,bañarme;Rezar:7:orar
costumbre_verano|costumbres|Algo que hacés en verano|Ir a la playa:30:playa,ir al mar,banarse en el mar;Tomar helado:24:helado,helados,comer helado;Piscina:18:pileta,ir a la piscina,ir a la pileta,nadar;Tomar mate:12:mate;Viajar:9:vacaciones,viaje,ir de vacaciones,veranear;Dormir siesta:7:siesta,siestita,dormir
lunfardo_amigo|lunfardo|Una forma de llamar a un amigo|Bo:30:vo,bolu,boludo,bobo;Hermano:24:hermanito,brother,bro,hermana;Loco:18:loquito,loca;Amigo:12:amigazo,amiga,amigui;Che:9;Compañero:7:compa,compañera
lunfardo_lindo|lunfardo|Una forma de decir que algo está muy bueno|Bárbaro:30:barbaro;Buenísimo:24:buenisimo;Genial:18:genio;De más:12:demas,re bueno;Espectacular:9;Piola:7:copado,un caño,canio,de diez,diez puntos,joya,la rompe
lunfardo_enojo|lunfardo|Una forma de decir que alguien está enojado|Caliente:30:calentito;Re caliente:24:recaliente;Con bronca:18:bronca,embroncado,enbroncado;Furioso:12:furia,enojado,re enojado;Rabioso:9:rabia,con rabia;Sacado:7:loco,re sacado,con el diablo adentro
ciudades_pasear|ciudades|Un lugar para pasear en Montevideo|Rambla:30:la rambla;Ciudad Vieja:24:peatonal sarandi,sarandi;Prado:18:el prado,rosedal;Parque Rodó:12:parque rodo,el rodo,rodo;Mercado del Puerto:9:mercado,el puerto;Tres Cruces:7:shopping,shopping tres cruces,montevideo shopping
ciudades_playas|ciudades|Un balneario uruguayo para veranear|Punta del Este:30:punta;Piriápolis:24:piriapolis;La Paloma:18:rocha,la pedrera;Atlántida:12:atlantida;Cabo Polonio:9:polonio;Punta del Diablo:7:diablo,el diablo
ciudades_frontera|ciudades|Una ciudad uruguaya de frontera|Rivera:30;Chuy:24:chui;Salto:18;Artigas:12:bella union;Paysandú:9:paysandu;Fray Bentos:7:rio branco
ciudades_turismo|ciudades|Algo que visita un turista en Colonia|Faro:30:el faro;Calle de los Suspiros:24:suspiros;Murallas:18:muralla,portón,porton,porton de campo;Puerto:12;Plaza:9:plaza mayor,plaza de armas;Museos:7:museo
playa_vender|playa|Algo que venden en la playa|Helados:30:helado,palitos,palito,paleta helada;Churros:24:churro;Choclos:18:choclo;Bebidas:12:refresco,agua,bebida,gaseosa,refrescos,cerveza,agua mineral;Alfajores:9:alfajor;Bizcochos:7:tortas fritas,torta frita,pasteles
playa_animales|playa|Un animal que ves en la playa|Gaviota:30:gaviotas;Perro:24:perros;Cangrejo:18:cangrejos;Pez:12:peces,pescado,pescados,pececito,pececitos,mojarra,mojarras;Lobo marino:9:lobos,lobo,lobos marinos,foca,focas,leon marino,leones marinos;Caracol:7:caracoles
musica_fogon|musica|Algo que no falta en un fogón con guitarra|Guitarra:30;Canciones:24:cantar,musica,cantos;Fuego:18:leña,fogata,brasas;Mate:12;Amigos:9:gente,amigas;Bombo:7:tambor,tamboril
musica_recital|musica|Algo que llevás a un recital|Entrada:30:ticket,entradas,tickets;Celular:24:telefono;Plata:18:dinero,efectivo,billetera;Agua:12:botella de agua;Campera:9:abrigo,buzo,impermeable,piloto;Bandera:7:remera de la banda,camiseta de la banda
viajes_problemas|viajes|Algo que sale mal en un viaje|Perder la valija:30:valija,perder el equipaje,equipaje,se pierde la valija,valija perdida;Retraso:24:demora,atraso,vuelo atrasado,perder el vuelo;Llueve:18:lluvia,llover,mal tiempo,tormenta;Se pincha la rueda:12:rueda,pinchar,pinchadura,goma pinchada,rueda pinchada,se rompe el auto,auto roto;Olvidarse algo:9:olvido,me olvide algo,olvidar;Mareo:7:marearse,mareado,vomitar
viajes_hotel|viajes|Algo que hay en la habitación de un hotel|Cama:30:camas;Tele:24:televisor,television,tv;Baño:18:ducha;Toallas:12:toalla;Aire acondicionado:9:aire;Frigobar:7:heladerita,minibar,heladera
casa_living|casa|Algo que hay en el living|Sillón:30:sillon,sofa,sillones;Tele:24:televisor,television,tv;Mesa:18:mesita,mesa ratona,sillas;Alfombra:12;Cuadros:9:cuadro,fotos,portarretratos;Lámpara:7:lampara,velador
casa_arreglos|casa|Algo que siempre se rompe en la casa|Canilla:30:grifo,canillas,pierde la canilla;Lamparita:24:luz,bombita,bombilla,foco;Enchufe:18:enchufes,toma corriente;Cisterna:12:inodoro,water,wc;Persiana:9:cortina,cortinas;Calefón:7:calefon,calentador,termofon
animales_miedo|animales|Un animal que da miedo|Araña:30:arana,aranas;Víbora:24:vibora,serpiente,culebra;Tiburón:18:tiburon;León:12:leon;Alacrán:9:alacran,escorpion;Rata:7:raton,ratas
animales_zoo|animales|Un animal que ves en el zoológico|León:30:leon;Jirafa:24;Elefante:18;Mono:12:monos,chimpance,gorila;Tigre:9;Cebra:7
escuela_maestra|escuela|Algo que dice siempre la maestra|Silencio:30:callense,shh,shhh;Abran el cuaderno:24:cuaderno,saquen el cuaderno,abran los cuadernos;Hagan fila:18:fila,formen fila,en fila;Presten atención:12:atencion,atiendan;Deberes:9:tarea,hagan los deberes,para mañana;Pasen al pizarrón:7:pizarron,pase al pizarron,al pizarron
comida_parrilla|comida|Un corte que se tira a la parrilla|Asado de tira:30:tira,asado,costilla,costillas;Vacío:24:vacio;Entraña:18:entrana;Chorizo:12:chorizos,choripan,salchicha;Pollo:9;Morcilla:7:morcillas,morcilla dulce
comida_feria|comida|Algo que comprás en la feria vecinal|Frutas:30:fruta,manzanas,bananas,naranjas;Verduras:24:verdura,papas,tomates,lechuga,cebolla;Huevos:18:huevo;Queso:12:quesos;Pescado:9;Flores:7:plantas
comida_rapida|comida|Una comida rápida para la noche|Pizza:30:pizzas,pizza a la piedra,muzzarella,fugazzeta;Chivito:24:chivitos;Hamburguesa:18:hamburguesas;Milanesa al pan:12:milanesa,milanga al pan;Panchos:9:pancho,hot dog,frankfruter;Empanadas:7:empanada
carnaval_teatro|carnaval|Una categoría del concurso de carnaval|Murga:30:murgas;Parodistas:24:parodia;Humoristas:18:humor;Revista:12:revistas;Lubolos:9:comparsa,comparsas,negros y lubolos;Sociedades de negros:7:sociedad de negros
futbol_festejo|futbol|Algo que hace un jugador al festejar un gol|Gritar:30:grito,gritar el gol;Abrazarse:24:abrazo,abrazar a los companeros;Correr:18:correr a la tribuna;Besar la camiseta:12:camiseta,besar el escudo;Bailar:9:baile,bailecito;Tirarse al pasto:7:tirarse,arrodillarse,deslizarse
futbol_mundial|futbol|Algo que hacés cuando juega la Celeste en un Mundial|Ver el partido:30:mirar,partido,ver a uruguay,mirar el partido;Ponerte la camiseta:24:camiseta,camiseta celeste,ponerse la celeste;Gritar:18:gritar los goles,alentar;Juntarte con amigos:12:amigos,juntada,juntarse;Comer asado:9:asado;Faltar al trabajo:7:faltar,faltar a clase
costumbre_cumple|costumbres|Algo que no falta en un cumpleaños|Torta:30:pastel;Velitas:24:velas,velita,vela;Globos:18:globo;Regalos:12:regalo;Música:9:musica;Sándwiches:7:sanguchitos,sanguches,bocaditos,saladitos
costumbre_fin_de_anio|costumbres|Algo que hacés el 31 de diciembre|Brindar:30:brindis,champagne,sidra;Comer:24:cena,cenar,comer asado,asado;Abrazarse:18:abrazos,saludarse;Fuegos artificiales:12:cuetes,fuegos,cohetes,petardos;Tirar papeles:9:papeles,tirar los almanaques,almanaques,papelitos;Bailar:7:fiesta
lunfardo_nino|lunfardo|Una forma de decir niño en el Río de la Plata|Gurí:30:guri,gurisito,gurises;Botija:24:botijas;Pibe:18:pibito,piba;Chiquilín:12:chiquilin,chiquilina,chiquilines;Nene:9:nena;Purrete:7:pendejo,mocoso,crio
lunfardo_cansado|lunfardo|Una forma de decir que estás muy cansado|Muerto:30:muerta;Reventado:24:reventada;Fundido:18:fundida;Hecho pelota:12:hecha pelota,hecho bolsa,hecho mierda;Molido:9:molida;Destruido:7:destruida,agotado,liquidado
lunfardo_trabajar|lunfardo|Una forma de decir que vas a trabajar|Voy a laburar:30:laburar;Voy al laburo:24:laburo;Voy a yugarla:18:yugar,yugarla;Voy a trabajar:12:trabajar;Voy a la oficina:9:oficina;Voy al trabajo:7:trabajo
ciudades_interior|ciudades|Un departamento del interior de Uruguay|Canelones:30;Maldonado:24;Salto:18;Colonia:12;Rivera:9;Tacuarembó:7:tacuarembo
ciudades_bsas|ciudades|Un barrio de Buenos Aires|Palermo:30:palermo soho;La Boca:24:boca,caminito;San Telmo:18;Recoleta:12;Belgrano:9;Puerto Madero:7
playa_problemas|playa|Algo que te arruina un día de playa|Viento:30:ventarron;Lluvia:24:llueve,tormenta,nublado;Quemarte:18:quemadura,sol,quemarse,quemado,quemaduras;Aguavivas:12:medusas,aguaviva,medusa;Mucha gente:9:gente,gentio,lleno;Arena en la comida:7:arena,arena en el sandwich,arena en todo
musica_cantar|musica|Un lugar donde cantás aunque no sepas|Ducha:30:baño,bañera,bañandome;Auto:24:coche,manejando;Karaoke:18;Fiesta:12:boliche,cumpleaños;Fogón:9:fogon;Cancha:7:estadio
viajes_avion|viajes|Algo que pasa en un vuelo|Turbulencia:30:turbulencias,se mueve;Te dan comida:24:comida,comida del avion,merienda;Dormís:18:dormir,dormirse;Se te tapan los oídos:12:oidos,oidos tapados,se tapan los oidos;Ves una película:9:pelicula,ver una pelicula,peli;Bebé llorando:7:bebe,llanto
casa_dormitorio|casa|Algo que hay en el dormitorio|Cama:30;Ropero:24:placard,armario,placar;Mesita de luz:18:mesita,mesa de luz;Almohada:12:almohadas;Lámpara:9:lampara,velador;Espejo:7
animales_ruido|animales|Un animal que hace mucho ruido|Perro:30:perros;Gallo:24:gallos;Gato:18:gatos;Loro:12:cotorra,cotorras,cotorrita;Vaca:9:vacas;Teru teru:7:terutero,tero,teros
escuela_tunica|escuela|Algo típico de la escuela pública uruguaya|Túnica:30:tunica,tunica blanca,guardapolvo;Moña:24:mona,moña azul;Copa de leche:18:leche,comedor,almuerzo;Recreo:12;Pizarrón:9:pizarron;Ceibalita:7:ceibal,computadora,plan ceibal,ceibalitas,laptop
escuela_excusas|escuela|Una excusa para no hacer los deberes|Me olvidé:30:olvide,olvido;Se lo comió el perro:24:perro,el perro;Estaba enfermo:18:enfermo,estaba enferma,enfermedad;No entendí:12:no entendi,no lo entendi;Se cortó la luz:9:luz,no habia luz,apagon;No tenía cuaderno:7:cuaderno,me olvide el cuaderno`).split("\n").map(linea=>{
  const [id,categoria,pregunta,panel]=linea.split("|");
  return{id,categoria,pregunta,respuestas:panel.split(";").map(entrada=>{
    const [texto,puntos,alias=""]=entrada.split(":");return{texto,puntos:Number(puntos),alias:alias?alias.split(","):[]};
  })};
});

// Original game panels, not actual surveys. Russian edition.
const CIEN_CATEGORIAS_RU=CIEN_CATEGORIAS_EN.map(c=>({...c,nombre:({"comida":"Еда","carnaval":"Праздники","futbol":"Спорт","costumbres":"Привычки","lunfardo":"Общение","ciudades":"Города","playa":"Пляж","musica":"Музыка","viajes":"Путешествия","casa":"Дом","animales":"Животные","escuela":"Школа"})[c.id],corto:({"comida":"Еда","carnaval":"Праздники","futbol":"Спорт","costumbres":"Привычки","lunfardo":"Общение","ciudades":"Города","playa":"Пляж","musica":"Музыка","viajes":"Путешествия","casa":"Дом","animales":"Животные","escuela":"Школа"})[c.id]}));
const CIEN_PREGUNTAS_RU=[{"id":"ru_1","categoria":"comida","pregunta":"Что можно положить на праздничный стол?","respuestas":[{"texto":"Салат","puntos":30,"alias":["оливье","салаты"]},{"texto":"Торт","puntos":24,"alias":["торты"]},{"texto":"Мясо","puntos":18,"alias":["мясное"]},{"texto":"Фрукты","puntos":12,"alias":["фрукт"]},{"texto":"Сыр","puntos":9,"alias":["сыры"]},{"texto":"Хлеб","puntos":7,"alias":["булка"]}]},{"id":"ru_2","categoria":"comida","pregunta":"Что обычно пьют за завтраком?","respuestas":[{"texto":"Чай","puntos":30,"alias":["чай с лимоном"]},{"texto":"Кофе","puntos":24,"alias":["кофе с молоком"]},{"texto":"Вода","puntos":18,"alias":["водичка"]},{"texto":"Сок","puntos":12,"alias":["соки"]},{"texto":"Молоко","puntos":9,"alias":["молочко"]},{"texto":"Какао","puntos":7,"alias":[]}]},{"id":"ru_3","categoria":"comida","pregunta":"Что можно добавить в суп?","respuestas":[{"texto":"Картофель","puntos":30,"alias":["картошка","картошку"]},{"texto":"Морковь","puntos":24,"alias":["морковка","морковку"]},{"texto":"Лук","puntos":18,"alias":["лучок"]},{"texto":"Мясо","puntos":12,"alias":["курица"]},{"texto":"Соль","puntos":9,"alias":["соли"]},{"texto":"Зелень","puntos":7,"alias":["укроп","петрушка"]}]},{"id":"ru_4","categoria":"costumbres","pregunta":"Что люди делают перед сном?","respuestas":[{"texto":"Чистят зубы","puntos":30,"alias":["почистить зубы","зубы"]},{"texto":"Читают","puntos":24,"alias":["читать","книга"]},{"texto":"Принимают душ","puntos":18,"alias":["душ","мыться"]},{"texto":"Смотрят телефон","puntos":12,"alias":["телефон"]},{"texto":"Ставят будильник","puntos":9,"alias":["будильник"]},{"texto":"Выключают свет","puntos":7,"alias":["свет"]}]},{"id":"ru_5","categoria":"costumbres","pregunta":"Что берут с собой зимой на прогулку?","respuestas":[{"texto":"Шапка","puntos":30,"alias":["шапку"]},{"texto":"Перчатки","puntos":24,"alias":["варежки"]},{"texto":"Шарф","puntos":18,"alias":["шарфик"]},{"texto":"Куртка","puntos":12,"alias":["пуховик","куртку"]},{"texto":"Сапоги","puntos":9,"alias":["ботинки"]},{"texto":"Термос","puntos":7,"alias":["термос с чаем"]}]},{"id":"ru_6","categoria":"costumbres","pregunta":"Что делают на Новый год?","respuestas":[{"texto":"Дарят подарки","puntos":30,"alias":["подарки","дарить подарки"]},{"texto":"Украшают ёлку","puntos":24,"alias":["елка","ёлка","наряжают елку"]},{"texto":"Готовят еду","puntos":18,"alias":["готовка","готовят"]},{"texto":"Смотрят салют","puntos":12,"alias":["салют","фейерверк"]},{"texto":"Встречаются с семьёй","puntos":9,"alias":["семья","семьей"]},{"texto":"Заказывают желание","puntos":7,"alias":["загадывают желание","желание"]}]},{"id":"ru_7","categoria":"viajes","pregunta":"Что кладут в чемодан?","respuestas":[{"texto":"Одежда","puntos":30,"alias":["одежду"]},{"texto":"Обувь","puntos":24,"alias":["ботинки"]},{"texto":"Документы","puntos":18,"alias":["паспорт"]},{"texto":"Зарядка","puntos":12,"alias":["зарядное устройство"]},{"texto":"Зубная щётка","puntos":9,"alias":["зубная щетка","щетка"]},{"texto":"Косметика","puntos":7,"alias":[]}]},{"id":"ru_8","categoria":"viajes","pregunta":"На чём можно путешествовать?","respuestas":[{"texto":"Поезд","puntos":30,"alias":["поезде"]},{"texto":"Самолёт","puntos":24,"alias":["самолет","самолете"]},{"texto":"Автомобиль","puntos":18,"alias":["машина","машине"]},{"texto":"Автобус","puntos":12,"alias":["автобусе"]},{"texto":"Корабль","puntos":9,"alias":["судно"]},{"texto":"Велосипед","puntos":7,"alias":[]}]},{"id":"ru_9","categoria":"viajes","pregunta":"Что турист фотографирует в новом городе?","respuestas":[{"texto":"Достопримечательности","puntos":30,"alias":["памятники"]},{"texto":"Здания","puntos":24,"alias":["архитектура"]},{"texto":"Парки","puntos":18,"alias":["парк"]},{"texto":"Еду","puntos":12,"alias":["еда"]},{"texto":"Улицы","puntos":9,"alias":["улица"]},{"texto":"Себя","puntos":7,"alias":["селфи"]}]},{"id":"ru_10","categoria":"casa","pregunta":"Что есть на кухне?","respuestas":[{"texto":"Холодильник","puntos":30,"alias":[]},{"texto":"Плита","puntos":24,"alias":["печь"]},{"texto":"Стол","puntos":18,"alias":[]},{"texto":"Раковина","puntos":12,"alias":["мойка"]},{"texto":"Чайник","puntos":9,"alias":[]},{"texto":"Посуда","puntos":7,"alias":["тарелки"]}]},{"id":"ru_11","categoria":"casa","pregunta":"Что лежит на рабочем столе?","respuestas":[{"texto":"Компьютер","puntos":30,"alias":["ноутбук"]},{"texto":"Ручка","puntos":24,"alias":["ручки"]},{"texto":"Блокнот","puntos":18,"alias":["тетрадь"]},{"texto":"Телефон","puntos":12,"alias":["смартфон"]},{"texto":"Лампа","puntos":9,"alias":["светильник"]},{"texto":"Чашка","puntos":7,"alias":["кружка"]}]},{"id":"ru_12","categoria":"casa","pregunta":"Что можно найти в ванной комнате?","respuestas":[{"texto":"Мыло","puntos":30,"alias":[]},{"texto":"Полотенце","puntos":24,"alias":[]},{"texto":"Зубная щётка","puntos":18,"alias":["зубная щетка","щетка"]},{"texto":"Шампунь","puntos":12,"alias":[]},{"texto":"Зеркало","puntos":9,"alias":[]},{"texto":"Зубная паста","puntos":7,"alias":["паста"]}]},{"id":"ru_13","categoria":"animales","pregunta":"Назови домашнего питомца.","respuestas":[{"texto":"Кошка","puntos":30,"alias":["кот","котик"]},{"texto":"Собака","puntos":24,"alias":["пес","пёс"]},{"texto":"Хомяк","puntos":18,"alias":["хомячок"]},{"texto":"Попугай","puntos":12,"alias":["попугайчик"]},{"texto":"Рыбка","puntos":9,"alias":["рыба","рыбки"]},{"texto":"Кролик","puntos":7,"alias":["заяц"]}]},{"id":"ru_14","categoria":"animales","pregunta":"Какое животное живёт в лесу?","respuestas":[{"texto":"Медведь","puntos":30,"alias":["мишка"]},{"texto":"Волк","puntos":24,"alias":[]},{"texto":"Лиса","puntos":18,"alias":["лисица"]},{"texto":"Белка","puntos":12,"alias":["белочка"]},{"texto":"Заяц","puntos":9,"alias":["зайчик"]},{"texto":"Лось","puntos":7,"alias":[]}]},{"id":"ru_15","categoria":"animales","pregunta":"Какое животное умеет летать?","respuestas":[{"texto":"Орёл","puntos":30,"alias":["орел"]},{"texto":"Воробей","puntos":24,"alias":[]},{"texto":"Голубь","puntos":18,"alias":[]},{"texto":"Сова","puntos":12,"alias":[]},{"texto":"Летучая мышь","puntos":9,"alias":["мышь"]},{"texto":"Бабочка","puntos":7,"alias":[]}]},{"id":"ru_16","categoria":"escuela","pregunta":"Что школьник носит в рюкзаке?","respuestas":[{"texto":"Учебники","puntos":30,"alias":["учебник","книги"]},{"texto":"Тетради","puntos":24,"alias":["тетрадь"]},{"texto":"Пенал","puntos":18,"alias":[]},{"texto":"Ручки","puntos":12,"alias":["ручка"]},{"texto":"Карандаши","puntos":9,"alias":["карандаш"]},{"texto":"Линейка","puntos":7,"alias":[]}]},{"id":"ru_17","categoria":"escuela","pregunta":"Назови школьный предмет.","respuestas":[{"texto":"Математика","puntos":30,"alias":[]},{"texto":"Русский язык","puntos":24,"alias":["русский"]},{"texto":"История","puntos":18,"alias":[]},{"texto":"География","puntos":12,"alias":[]},{"texto":"Физика","puntos":9,"alias":[]},{"texto":"Литература","puntos":7,"alias":[]}]},{"id":"ru_18","categoria":"escuela","pregunta":"Что можно увидеть в классе?","respuestas":[{"texto":"Доска","puntos":30,"alias":[]},{"texto":"Парты","puntos":24,"alias":["парта"]},{"texto":"Стулья","puntos":18,"alias":["стул"]},{"texto":"Учитель","puntos":12,"alias":["учительница"]},{"texto":"Ученики","puntos":9,"alias":["дети"]},{"texto":"Часы","puntos":7,"alias":[]}]},{"id":"ru_19","categoria":"futbol","pregunta":"Что нужно для игры в футбол?","respuestas":[{"texto":"Мяч","puntos":30,"alias":["мячик"]},{"texto":"Ворота","puntos":24,"alias":[]},{"texto":"Игроки","puntos":18,"alias":["команда"]},{"texto":"Поле","puntos":12,"alias":["стадион"]},{"texto":"Бутсы","puntos":9,"alias":["обувь"]},{"texto":"Судья","puntos":7,"alias":["арбитр"]}]},{"id":"ru_20","categoria":"futbol","pregunta":"Назови зимний вид спорта.","respuestas":[{"texto":"Хоккей","puntos":30,"alias":[]},{"texto":"Лыжи","puntos":24,"alias":["лыжный спорт"]},{"texto":"Фигурное катание","puntos":18,"alias":["коньки"]},{"texto":"Биатлон","puntos":12,"alias":[]},{"texto":"Сноуборд","puntos":9,"alias":[]},{"texto":"Кёрлинг","puntos":7,"alias":["керлинг"]}]},{"id":"ru_21","categoria":"musica","pregunta":"Назови музыкальный инструмент.","respuestas":[{"texto":"Гитара","puntos":30,"alias":[]},{"texto":"Пианино","puntos":24,"alias":["фортепиано"]},{"texto":"Скрипка","puntos":18,"alias":[]},{"texto":"Барабан","puntos":12,"alias":["барабаны"]},{"texto":"Флейта","puntos":9,"alias":[]},{"texto":"Аккордеон","puntos":7,"alias":["гармонь"]}]},{"id":"ru_22","categoria":"musica","pregunta":"Где можно послушать музыку?","respuestas":[{"texto":"Дома","puntos":30,"alias":["дом"]},{"texto":"В машине","puntos":24,"alias":["машина","авто"]},{"texto":"На концерте","puntos":18,"alias":["концерт"]},{"texto":"В наушниках","puntos":12,"alias":["наушники"]},{"texto":"В кафе","puntos":9,"alias":["кафе"]},{"texto":"В парке","puntos":7,"alias":["парк"]}]},{"id":"ru_23","categoria":"ciudades","pregunta":"Что есть почти в каждом городе?","respuestas":[{"texto":"Магазин","puntos":30,"alias":["магазины"]},{"texto":"Школа","puntos":24,"alias":["школы"]},{"texto":"Больница","puntos":18,"alias":["поликлиника"]},{"texto":"Парк","puntos":12,"alias":["парки"]},{"texto":"Дорога","puntos":9,"alias":["дороги"]},{"texto":"Остановка","puntos":7,"alias":["автобусная остановка"]}]},{"id":"ru_24","categoria":"ciudades","pregunta":"Что можно увидеть на городской площади?","respuestas":[{"texto":"Фонтан","puntos":30,"alias":[]},{"texto":"Памятник","puntos":24,"alias":["монумент"]},{"texto":"Скамейка","puntos":18,"alias":["лавочка"]},{"texto":"Люди","puntos":12,"alias":["прохожие"]},{"texto":"Деревья","puntos":9,"alias":["дерево"]},{"texto":"Здания","puntos":7,"alias":["дома"]}]},{"id":"ru_25","categoria":"playa","pregunta":"Что берут на пляж?","respuestas":[{"texto":"Полотенце","puntos":30,"alias":[]},{"texto":"Купальник","puntos":24,"alias":["плавки"]},{"texto":"Солнцезащитный крем","puntos":18,"alias":["крем"]},{"texto":"Вода","puntos":12,"alias":[]},{"texto":"Зонт","puntos":9,"alias":["зонтик"]},{"texto":"Очки","puntos":7,"alias":["солнцезащитные очки"]}]},{"id":"ru_26","categoria":"playa","pregunta":"Что можно делать на пляже?","respuestas":[{"texto":"Плавать","puntos":30,"alias":["купаться"]},{"texto":"Загорать","puntos":24,"alias":["загар"]},{"texto":"Играть в волейбол","puntos":18,"alias":["волейбол"]},{"texto":"Строить замок","puntos":12,"alias":["замок из песка"]},{"texto":"Гулять","puntos":9,"alias":["прогуляться"]},{"texto":"Читать","puntos":7,"alias":["читать книгу"]}]},{"id":"ru_27","categoria":"carnaval","pregunta":"Что можно подарить на день рождения?","respuestas":[{"texto":"Цветы","puntos":30,"alias":["букет"]},{"texto":"Деньги","puntos":24,"alias":[]},{"texto":"Игрушка","puntos":18,"alias":["игрушку"]},{"texto":"Книга","puntos":12,"alias":["книгу"]},{"texto":"Сладости","puntos":9,"alias":["конфеты"]},{"texto":"Одежда","puntos":7,"alias":[]}]},{"id":"ru_28","categoria":"carnaval","pregunta":"Что бывает на детском празднике?","respuestas":[{"texto":"Торт","puntos":30,"alias":[]},{"texto":"Шарики","puntos":24,"alias":["шары"]},{"texto":"Подарки","puntos":18,"alias":["подарок"]},{"texto":"Игры","puntos":12,"alias":["игра"]},{"texto":"Музыка","puntos":9,"alias":[]},{"texto":"Клоун","puntos":7,"alias":["аниматор"]}]},{"id":"ru_29","categoria":"lunfardo","pregunta":"Как можно поздороваться по-русски?","respuestas":[{"texto":"Привет","puntos":30,"alias":["приветик"]},{"texto":"Здравствуйте","puntos":24,"alias":["здравствуй"]},{"texto":"Доброе утро","puntos":18,"alias":[]},{"texto":"Добрый день","puntos":12,"alias":[]},{"texto":"Добрый вечер","puntos":9,"alias":[]},{"texto":"Здорово","puntos":7,"alias":["здоров"]}]},{"id":"ru_30","categoria":"lunfardo","pregunta":"Что говорят, когда прощаются?","respuestas":[{"texto":"Пока","puntos":30,"alias":["пока пока"]},{"texto":"До свидания","puntos":24,"alias":[]},{"texto":"До встречи","puntos":18,"alias":[]},{"texto":"Увидимся","puntos":12,"alias":[]},{"texto":"Всего доброго","puntos":9,"alias":["всего хорошего"]},{"texto":"Спокойной ночи","puntos":7,"alias":[]}]}];

/* 22/12/2026 (Gonzalo): para jugadores de otros países (window.GyaRio, no Uruguay/Argentina) sin Carnaval, Lunfardo ni Ciudades. */
const CIEN_RIO_CATS=new Set(["carnaval","lunfardo","ciudades"]);
const cienExtranjero=window.GYA_IDIOMA!=="en"&&!!window.GyaRio?.extranjero();
/* Y las preguntas de cosas solo de acá (clubes, mate, Celeste, escuela uruguaya, cortes de parrilla). */
/* 22/12/2026 (Gonzalo: «a ellos sacales las rioplatenses»): también fuera las que tienen respuestas de acá (mate, asado, alfajor, dulce de leche, chivito, ómnibus, golero, heladera, lampazo, teru teru…). */
const CIEN_RIO_IDS=new Set(["equipo","mate","futbol_mundial","escuela_tunica","comida_parrilla","asado","panaderia","merienda","domingo","lluvia","fiesta","transporte","campo","heladeria","picada","domingo_almuerzo","desayuno","futbol_puestos","costumbre_verano","playa_vender","musica_fogon","comida_rapida","animales_ruido","casa_arreglos","futbol_gritos","cocina","limpieza"]);
/* 22/12/2026 (Gonzalo: «hacele tipo 200 preguntas con cosas latinoamericanas»): 203 preguntas lat_* SOLO para jugadores de otros países (100 Latinoamericanos Dicen), con respuestas que sirven en toda Latinoamérica. UY/AR no las ven. Puntos 30/24/18/12/9/7; alias sin tildes. */
const CIEN_LATAM=window.GYA_IDIOMA==="en"?[]:`lat_1|comida|Una comida típica de Latinoamérica|Tacos:30:taco;Arepas:24:arepa;Empanadas:18:empanada;Ceviche:12:cebiche;Tamales:9:tamal;Pupusas:7:pupusa
lat_2|comida|Algo que se toma en el desayuno|Café:30:cafecito,tinto;Jugo:24:jugo de naranja,zumo;Leche:18:leche con chocolate,chocolate;Té:12;Agua:9;Avena:7:avena caliente
lat_3|comida|Algo que se come en el desayuno|Huevos:30:huevo,huevos revueltos,huevo frito;Pan:24:pan tostado,tostadas;Arepa:18:arepas;Frutas:12:fruta;Cereal:9:cereales;Tortillas:7:tortilla
lat_4|comida|Una fruta tropical|Mango:30:mangos;Piña:24:anana;Papaya:18:papayas,lechosa;Banano:12:banana,platano,guineo;Coco:9:cocos;Maracuyá:7:parchita,fruta de la pasion
lat_5|comida|Algo que se le pone a un taco|Carne:30:carne asada,pastor,al pastor;Salsa:24:salsa verde,salsa roja,picante;Cebolla:18:cebollita;Cilantro:12;Limón:9:lima;Queso:7
lat_6|comida|Un ingrediente que no falta en la cocina latina|Arroz:30;Frijoles:24:frijol,porotos,caraotas,habichuelas;Maíz:18:elote,choclo;Cebolla:12;Ajo:9;Tomate:7:jitomate
lat_7|comida|Algo que se hace con maíz|Tortillas:30:tortilla;Arepas:24:arepa;Tamales:18:tamal;Palomitas:12:pochoclo,cabritas,canchita,crispetas,cotufas;Pozole:9;Atole:7
lat_8|comida|Algo que se hace con plátano|Tostones:30:patacones,toston;Maduros:24:maduro,platano frito;Chips:18:chifles,mariquitas,platanitos;Mofongo:12;Pastel:9:torta de platano;Batido:7:licuado,jugo
lat_9|comida|Una bebida para un día de calor|Agua:30;Limonada:24;Jugo:18:jugo natural,zumo;Refresco:12:gaseosa,soda;Agua de coco:9:coco;Cerveza:7:chela,birra
lat_10|comida|Algo que se vende en la calle|Elotes:30:elote,choclo,mazorca;Tacos:24:taco;Empanadas:18:empanada;Helados:12:helado,paletas,paleta;Raspados:9:raspado,granizado,cepillado;Frutas:7:fruta picada
lat_11|comida|Un postre latinoamericano|Flan:30;Tres leches:24:pastel de tres leches,torta tres leches;Arroz con leche:18;Churros:12:churro;Dulce de leche:9:cajeta,arequipe,manjar;Brigadeiro:7:brigadeiros
lat_12|comida|Una salsa para acompañar la comida|Guacamole:30;Salsa picante:24:picante,aji,chile;Pico de gallo:18;Mayonesa:12;Kétchup:9:catsup;Salsa verde:7
lat_13|comida|Algo que se pone en una sopa|Papas:30:papa,patatas;Zanahoria:24;Pollo:18:carne;Fideos:12:pasta;Cilantro:9;Yuca:7:mandioca
lat_14|comida|Algo que se come en Navidad|Pavo:30;Tamales:24:tamal;Hallacas:18:hallaca;Pan dulce:12:paneton,panettone;Cerdo:9:lechon,pernil;Ensalada:7:ensalada de papa
lat_15|comida|Algo que se cocina a la parrilla|Carne:30:bistec,res;Pollo:24;Chorizo:18:salchicha;Costillas:12:costilla;Elote:9:mazorca,choclo;Pescado:7
lat_16|comida|Un tipo de chile o ají|Jalapeño:30;Habanero:24;Serrano:18;Chipotle:12;Ají amarillo:9;Rocoto:7
lat_17|comida|Una comida que se prepara con arroz|Arroz con pollo:30;Paella:24;Arroz frito:18:chaufa,arroz chino;Arroz con leche:12;Gallo pinto:9:moros y cristianos,casamiento;Sushi:7
lat_18|comida|Algo que se come en el cine|Palomitas:30:canchita,pochoclo,crispetas,cotufas,cabritas;Nachos:24;Hot dog:18:perro caliente,pancho;Dulces:12:golosinas,caramelos;Refresco:9:gaseosa;Chocolate:7
lat_19|comida|Una comida que se come con las manos|Tacos:30:taco;Pizza:24;Hamburguesa:18;Empanadas:12:empanada;Arepas:9:arepa;Pollo frito:7:alitas
lat_20|comida|Algo que se toma bien caliente|Café:30:tinto;Chocolate caliente:24:chocolate;Té:18;Sopa:12:caldo;Atole:9;Aguapanela:7:agua de panela
lat_21|comida|Una fruta que se pone en un licuado|Fresa:30:fresas,frutilla;Banano:24:banana,platano;Mango:18;Papaya:12:lechosa;Piña:9;Mora:7:moras
lat_22|futbol|Una selección de fútbol de Latinoamérica|Brasil:30;México:24;Colombia:18;Chile:12;Perú:9;Ecuador:7
lat_23|futbol|Algo que hace un hincha en el estadio|Gritar:30:gritar gol;Cantar:24:canciones;Saltar:18;Aplaudir:12;Insultar:9;Comer:7
lat_24|futbol|Algo que se usa para jugar al fútbol|Pelota:30:balon;Zapatos:24:botines,tachones,guayos,taquetes,chimpunes;Camiseta:18:playera,polera;Canilleras:12:espinilleras;Medias:9:calcetas;Guantes:7
lat_25|futbol|Una razón para que un partido se suspenda|Lluvia:30:tormenta;Peleas:24:pelea,violencia;Rayos:18:tormenta electrica;Falta de luz:12:se fue la luz,apagon;Invasión:9:invasion de cancha;Lesión:7
lat_26|futbol|Algo que hace un portero|Atajar:30:tapar,parar la pelota;Saque:24:despejar,sacar;Gritar:18:dirigir;Volar:12:lanzarse,tirarse;Ponerse guantes:9:guantes;Atajar penales:7:penal
lat_27|futbol|Una tarjeta o sanción en el fútbol|Amarilla:30:tarjeta amarilla;Roja:24:tarjeta roja;Penal:18:penalti;Tiro libre:12:falta;Expulsión:9;Suspensión:7
lat_28|futbol|Un deporte popular en Latinoamérica además del fútbol|Béisbol:30;Básquetbol:24:basquet,baloncesto,basketball;Vóleibol:18:voley;Boxeo:12;Tenis:9;Ciclismo:7
lat_29|futbol|Algo que hay en un estadio de béisbol|Bate:30:bates;Pelota:24:bola;Guante:18:guantes,manopla;Bases:12:base,diamante;Lanzador:9:pitcher,picher;Gorra:7:gorras
lat_30|futbol|Una palabra que se grita en un partido|Gol:30:golazo;Penal:24:penalti;Árbitro:18;Fuera:12:fuera de lugar;Falta:9;Vamos:7
lat_31|futbol|Algo que pasa en una final de mundial|Llorar:30:lagrimas,llanto;Celebrar:24:festejo,fiesta;Penales:18:penaltis,tanda de penales;Nervios:12;Gritar:9;Trofeo:7:copa
lat_32|futbol|Algo que hace un jugador antes del partido|Calentar:30:calentamiento;Estirar:24:estiramiento;Rezar:18:persignarse;Cantar el himno:12:himno;Concentrarse:9;Atarse los zapatos:7:zapatos
lat_33|futbol|Algo que se ve en la tele durante un partido|Repetición:30;Marcador:24:resultado;Comerciales:18:anuncios,publicidad;Comentaristas:12:narrador;Público:9:aficion,hinchada;Tiempo:7:reloj
lat_34|futbol|Un jugador latinoamericano famoso|Pelé:30;Neymar:24;Ronaldinho:18;Falcao:12:radamel falcao;James:9:james rodriguez;Luis Díaz:7
lat_35|futbol|Algo que hace un entrenador|Gritar:30;Dar instrucciones:24:instrucciones,indicaciones;Cambios:18:hacer cambios;Entrenar:12;Pensar tácticas:9:tactica,estrategia;Enojarse:7
lat_36|futbol|Algo que se lleva a un partido para animar|Camiseta:30:playera,jersey;Bandera:24;Bufanda:18;Tambor:12:bombo;Corneta:9:trompeta,vuvuzela;Pintura:7:cara pintada
lat_37|futbol|Un lugar donde se juega fútbol|Estadio:30;Cancha:24:campo;Calle:18;Parque:12;Playa:9;Escuela:7:patio
lat_38|futbol|Un país que ganó un mundial|Brasil:30;Alemania:24;Italia:18;Francia:12;España:9;Inglaterra:7
lat_39|costumbres|Algo que se hace en una quinceañera|Bailar:30:vals,baile;Comer:24;Partir el pastel:18:pastel,torta;Cambiar zapatos:12:zapatillas;Fotos:9;Brindar:7
lat_40|costumbres|Algo que no falta en una boda latina|Música:30:baile;Comida:24;Pastel:18:torta;Vestido:12:vestido blanco;Anillos:9:anillo;Flores:7
lat_41|costumbres|Algo que se hace en el Día de los Muertos|Altar:30:ofrenda;Flores:24:cempasuchil;Visitar el cementerio:18:cementerio;Calaveras:12:calaveritas;Pan de muerto:9;Velas:7
lat_42|costumbres|Algo que se hace para recibir el Año Nuevo|Comer uvas:30:uvas,doce uvas;Abrazos:24:abrazar;Brindar:18;Fuegos artificiales:12:cohetes,pirotecnia;Ropa interior amarilla:9:calzones amarillos;Salir con maletas:7:maleta
lat_43|costumbres|Algo que se rompe en una fiesta infantil|Piñata:30;Globos:24:globo;Platos:18;Vasos:12;Juguetes:9;Huevos:7
lat_44|costumbres|Algo que hace una abuela latina|Cocinar:30;Regañar:24;Dar besos:18:besos;Rezar:12;Ver novelas:9:novelas,telenovelas;Dar comida:7
lat_45|costumbres|Algo que dice una mamá latina|Ya te dije:30:te lo dije;Abrígate:24:ponte el sueter,abrigo;Come:18:comete todo;Recoge tu cuarto:12:ordena;Llámame:9:avisame;Pórtate bien:7
lat_46|costumbres|Una telenovela o algo típico de una novela|Gemelos:30:gemela;Amnesia:24;Villana:18:villano;Boda:12;Herencia:9;Bofetada:7:cachetada
lat_47|costumbres|Algo que se hace en un domingo en familia|Almorzar:30:comer;Ir a misa:24:misa,iglesia;Visitar a la abuela:18:abuela;Ver fútbol:12:partido;Descansar:9:dormir;Pasear:7
lat_48|costumbres|Una fiesta que se celebra en Latinoamérica|Navidad:30;Año Nuevo:24;Carnaval:18;Semana Santa:12;Día de la Independencia:9:independencia;Día de Muertos:7
lat_49|costumbres|Algo que se regala en Navidad|Ropa:30;Juguetes:24:juguete;Perfume:18;Dinero:12:plata;Celular:9:telefono;Chocolates:7:dulces
lat_50|costumbres|Algo que no falta en una fiesta latina|Música:30;Baile:24;Comida:18;Bebida:12:tragos;Familia:9;Pastel:7:torta
lat_51|costumbres|Un ritmo para bailar|Salsa:30;Cumbia:24;Bachata:18;Merengue:12;Reguetón:9:reggaeton;Samba:7
lat_52|costumbres|Algo que se pide en un cumpleaños|Deseo:30;Pastel:24:torta;Regalos:18:regalo;Fiesta:12;Mañanitas:9:las mananitas,cancion;Piñata:7
lat_53|costumbres|Algo que se hace en Semana Santa|Ir a la playa:30:playa;Ir a misa:24:misa,iglesia;Procesión:18:procesiones;Comer pescado:12:pescado;Descansar:9;Viajar:7
lat_54|costumbres|Algo que se hace en un velorio|Llorar:30;Rezar:24;Tomar café:18:cafe;Recordar:12;Abrazar:9;Llevar flores:7:flores
lat_55|costumbres|Una superstición latinoamericana|Pasar bajo una escalera:30:escalera;Gato negro:24;Romper un espejo:18:espejo;Martes 13:12;Abrir un paraguas adentro:9:paraguas;Barrer los pies:7:escoba
lat_56|costumbres|Algo que hace la gente en la sobremesa|Conversar:30:hablar;Tomar café:24:cafe;Reírse:18;Comer postre:12:postre;Chismear:9:chisme;Jugar cartas:7:cartas
lat_57|playa|Una playa famosa de Latinoamérica|Cancún:30;Copacabana:24;Punta Cana:18;Tulum:12;Varadero:9;Ipanema:7
lat_58|playa|Algo que se come en la playa|Ceviche:30:cebiche;Pescado frito:24:pescado;Mariscos:18:camarones;Coco:12:agua de coco;Helado:9:paleta;Fruta:7:mango
lat_59|playa|Algo que se hace en el mar|Nadar:30;Surfear:24:surf;Bucear:18:snorkel;Saltar olas:12:olas;Pescar:9;Flotar:7
lat_60|playa|Algo que se encuentra en la arena|Conchas:30:concha,caracoles;Cangrejos:24:cangrejo;Basura:18;Piedras:12;Algas:9;Estrellas de mar:7:estrella de mar
lat_61|playa|Un deporte de playa|Voleibol:30:voley playa,voley;Fútbol playa:24:futbol;Surf:18;Paleta:12:raquetas,paletas;Buceo:9;Kayak:7
lat_62|playa|Algo que hay en un hotel de playa|Piscina:30:alberca;Bar:24;Restaurante:18;Hamacas:12:camastros,reposeras;Spa:9;Buffet:7:bufe
lat_63|playa|Algo que se ve bajo el agua al bucear|Peces:30:pez;Corales:24:coral,arrecife;Tortugas:18:tortuga;Tiburón:12;Medusas:9:aguamala;Pulpo:7
lat_64|playa|Una bebida típica de la playa|Agua de coco:30:coco;Piña colada:24;Cerveza:18:chela;Mojito:12;Limonada:9;Margarita:7
lat_65|playa|Algo que pasa cuando hay mucho sol|Quemarse:30:quemadura;Sudar:24:sudor;Tener sed:18:sed;Broncearse:12:bronceado;Dolor de cabeza:9;Insolación:7
lat_66|playa|Un animal del mar|Delfín:30;Tiburón:24;Ballena:18;Tortuga:12;Pulpo:9;Pez:7
lat_67|playa|Algo que se construye en la arena|Castillo:30:castillo de arena;Hoyo:24:pozo;Muñeco:18:sirena;Túnel:12;Muralla:9;Camino:7
lat_68|musica|Un cantante latino famoso|Shakira:30;Bad Bunny:24;Luis Miguel:18;Juanes:12;Maluma:9;Karol G:7
lat_69|musica|Un instrumento típico de Latinoamérica|Guitarra:30;Maracas:24;Charango:18;Marimba:12;Quena:9:flauta;Bongó:7:bongos
lat_70|musica|Algo que lleva un mariachi|Sombrero:30;Guitarra:24;Trompeta:18;Violín:12;Traje:9:traje de charro;Moño:7:corbata
lat_71|musica|Un género musical latino|Reguetón:30:reggaeton;Salsa:24;Bachata:18;Cumbia:12;Merengue:9;Bolero:7
lat_72|musica|Una canción que se canta en un cumpleaños|Las mañanitas:30:mananitas;Feliz cumpleaños:24:cumpleanos feliz;Happy birthday:18;Que lo baile:12;Ay qué noche tan preciosa:9;Sapo verde:7
lat_73|musica|Algo que se hace en un concierto|Cantar:30;Bailar:24;Gritar:18;Grabar:12:filmar,videos;Saltar:9;Aplaudir:7
lat_74|musica|Una plataforma para escuchar música|Spotify:30;YouTube:24;Apple Music:18;Radio:12;Deezer:9;Amazon Music:7
lat_75|musica|Algo que se necesita para una serenata|Guitarra:30;Mariachi:24:musicos;Flores:18:rosas;Ventana:12:balcon;Canción:9;Valor:7
lat_76|musica|Un tema del que hablan las canciones de amor|Desamor:30:corazon roto;Besos:24:beso;Extrañar:18:te extrano;Traición:12;Boda:9;Celos:7
lat_77|musica|Algo que hace un DJ|Poner música:30:musica;Mezclar:24;Gritar:18:animar;Bailar:12;Subir el volumen:9:volumen;Pedir canciones:7
lat_78|musica|Un baile en pareja|Salsa:30;Bachata:24;Tango:18;Merengue:12;Cumbia:9;Vals:7
lat_79|musica|Algo que se encuentra en un karaoke|Micrófono:30;Pantalla:24:tele;Letra:18:letras;Canciones:12:lista;Bebidas:9:tragos;Amigos:7
lat_80|musica|Un lugar donde se escucha música|Carro:30:auto,coche;Casa:24;Fiesta:18;Radio:12;Discoteca:9:disco,antro;Iglesia:7
lat_81|viajes|Un país de Latinoamérica para visitar|México:30;Brasil:24;Perú:18;Colombia:12;Costa Rica:9;Cuba:7
lat_82|viajes|Algo que se hace en un viaje|Tomar fotos:30:fotos;Comer:24;Pasear:18:caminar;Comprar:12:compras;Nadar:9;Dormir:7
lat_83|viajes|Una maravilla o lugar famoso de Latinoamérica|Machu Picchu:30;Chichén Itzá:24;Cristo Redentor:18;Cataratas del Iguazú:12:iguazu;Islas Galápagos:9:galapagos;Salar de Uyuni:7:uyuni
lat_84|viajes|Algo que pasa en un aeropuerto|Esperar:30:espera;Retrasos:24:retraso,demora;Revisión:18:seguridad,revisan maletas;Comprar:12:tiendas;Despedidas:9:despedirse;Perder la maleta:7:maleta
lat_85|viajes|Un medio de transporte en Latinoamérica|Autobús:30:bus,camion,micro,colectivo,guagua;Taxi:24;Metro:18;Carro:12:auto;Moto:9:mototaxi;Bicicleta:7
lat_86|viajes|Algo que se compra como recuerdo de un viaje|Imán:30:imanes;Llavero:24;Camiseta:18:playera;Artesanías:12:artesania;Postales:9:postal;Taza:7
lat_87|viajes|Algo que se olvida al viajar|Cargador:30;Cepillo de dientes:24:cepillo;Pasaporte:18;Ropa interior:12:calzones;Lentes:9:gafas;Medicinas:7:medicina
lat_88|viajes|Una ciudad grande de Latinoamérica|Ciudad de México:30:cdmx,mexico;São Paulo:24;Bogotá:18;Lima:12;Santiago:9;Río de Janeiro:7:rio
lat_89|viajes|Algo que se lleva en una mochila de viaje|Agua:30;Ropa:24;Celular:18:telefono;Snacks:12:comida;Cargador:9;Dinero:7:plata
lat_90|viajes|Una montaña o volcán de Latinoamérica|Los Andes:30:andes;Aconcagua:24;Chimborazo:18;Popocatépetl:12;Cotopaxi:9;Pico de Orizaba:7:orizaba
lat_91|viajes|Algo que hay en la selva amazónica|Árboles:30;Monos:24:mono;Serpientes:18:serpiente,culebras;Río:12;Insectos:9:mosquitos;Jaguar:7
lat_92|viajes|Algo que pide la aduana|Pasaporte:30;Visa:24;Boleto:18:pasaje;Declaración:12;Maleta:9:maletas;Dirección:7
lat_93|viajes|Algo que se hace en un viaje en autobús|Dormir:30;Escuchar música:24:musica;Mirar por la ventana:18:ventana;Comer:12;Ver películas:9:pelicula;Hablar:7
lat_94|viajes|Algo que se busca al llegar a un hotel|Wifi:30:internet;Cama:24;Baño:18;Piscina:12:alberca;Desayuno:9;Aire acondicionado:7:aire
lat_95|casa|Algo que hay en una cocina|Estufa:30:cocina;Refrigerador:24:nevera,refri,heladera;Microondas:18;Licuadora:12;Ollas:9:olla;Platos:7
lat_96|casa|Algo que se hace los fines de semana en casa|Limpiar:30:limpieza;Dormir:24:descansar;Cocinar:18;Ver tele:12:television,series;Lavar ropa:9:lavar;Jugar:7
lat_97|casa|Algo que se usa para limpiar|Escoba:30;Trapeador:24:trapero,mopa,trapo;Cloro:18:lejia,lavandina;Jabón:12:detergente;Esponja:9;Recogedor:7
lat_98|casa|Algo que hay en el patio|Plantas:30:flores;Perro:24;Ropa tendida:18:tendedero;Árbol:12;Hamaca:9;Sillas:7
lat_99|casa|Algo que se guarda en el refrigerador|Leche:30;Huevos:24;Agua:18;Queso:12;Carne:9;Frutas:7:verduras
lat_100|casa|Un electrodoméstico|Refrigerador:30:nevera,heladera;Lavadora:24:lavarropas;Microondas:18;Licuadora:12;Televisor:9:tele;Plancha:7
lat_101|casa|Algo que hay en el baño|Inodoro:30:taza,retrete,excusado;Ducha:24:regadera;Lavamanos:18:lavabo;Espejo:12;Toalla:9;Papel higiénico:7:papel
lat_102|casa|Algo que se rompe seguido en la casa|Foco:30:bombilla,bombillo;Llave:24:grifo,canilla;Puerta:18;Ventana:12:vidrio;Platos:9:vasos;Control remoto:7:control
lat_103|casa|Algo que se hace al llegar a casa|Quitarse los zapatos:30:zapatos;Comer:24;Bañarse:18:ducharse;Descansar:12:acostarse;Saludar:9;Prender la tele:7:tele
lat_104|casa|Algo que da miedo de noche en la casa|Ruidos:30:ruido;Oscuridad:24;Fantasmas:18:fantasma;Ladrones:12:ladron;Cucarachas:9;Sombras:7
lat_105|casa|Un mueble de la casa|Cama:30;Mesa:24;Silla:18;Sofá:12;Ropero:9:armario,closet;Escritorio:7
lat_106|casa|Algo que se hace cuando se va la luz|Prender velas:30:velas;Usar el celular:24:linterna;Dormir:18;Conversar:12;Jugar:9;Esperar:7
lat_107|animales|Un animal de Latinoamérica|Jaguar:30;Llama:24;Tucán:18;Perezoso:12;Cóndor:9;Guacamaya:7:papagayo
lat_108|animales|Un animal de la granja|Vaca:30;Gallina:24;Cerdo:18:cochino,chancho;Caballo:12;Oveja:9;Cabra:7:chivo
lat_109|animales|Un ave de colores|Guacamaya:30:papagayo;Loro:24:perico;Tucán:18;Colibrí:12;Flamenco:9;Pavo real:7
lat_110|animales|Un animal de la selva|Mono:30;Jaguar:24;Serpiente:18:culebra;Tucán:12;Perezoso:9;Rana:7
lat_111|animales|Un animal que vive en el agua|Pez:30;Delfín:24;Tortuga:18;Cocodrilo:12:caiman;Ballena:9;Pulpo:7
lat_112|animales|Un animal que pica|Mosquito:30:zancudo;Abeja:24;Avispa:18;Hormiga:12;Alacrán:9:escorpion;Araña:7
lat_113|animales|Un animal de los Andes|Llama:30;Alpaca:24;Cóndor:18;Vicuña:12;Puma:9;Cuy:7
lat_114|animales|Algo que hace un perro|Ladrar:30;Jugar:24;Comer:18;Dormir:12;Morder:9;Mover la cola:7:cola
lat_115|animales|Un animal que da leche|Vaca:30;Cabra:24;Oveja:18;Burra:12;Búfala:9;Camella:7
lat_116|animales|Un animal muy lento|Tortuga:30;Caracol:24;Perezoso:18;Koala:12;Babosa:9;Estrella de mar:7
lat_117|animales|Un animal muy rápido|Guepardo:30:chita;Caballo:24;Liebre:18:conejo;Avestruz:12;Halcón:9;Leopardo:7
lat_118|animales|Un animal nocturno|Búho:30:lechuza;Murciélago:24;Gato:18;Zorro:12;Mapache:9;Grillo:7
lat_119|escuela|Algo que se compra para volver a clases|Cuadernos:30:cuaderno;Lápices:24:lapiz;Mochila:18;Uniforme:12;Zapatos:9;Libros:7
lat_120|escuela|Algo que se lleva en la lonchera|Sándwich:30:emparedado;Jugo:24;Fruta:18;Galletas:12;Agua:9;Yogur:7
lat_121|escuela|Algo que hace un estudiante en clase|Escribir:30;Escuchar:24;Hablar:18;Dormir:12;Copiar:9;Preguntar:7
lat_122|escuela|Algo que hace un maestro|Explicar:30:ensenar;Regañar:24;Calificar:18:corregir;Dejar tarea:12:tarea;Escribir en el pizarrón:9:pizarron;Pasar lista:7:lista
lat_123|escuela|Una materia difícil|Matemáticas:30;Física:24;Química:18;Inglés:12;Historia:9;Biología:7
lat_124|escuela|Algo que hay en un salón de clases|Pizarrón:30:pizarra,tablero;Pupitres:24:pupitre,bancos;Escritorio:18;Sillas:12;Reloj:9;Ventanas:7
lat_125|escuela|Algo que pasa en la graduación|Fotos:30;Llorar:24:lagrimas;Fiesta:18;Discursos:12:discurso;Toga:9:birrete;Diploma:7
lat_126|escuela|Un lugar de la escuela|Salón:30:aula;Patio:24;Biblioteca:18;Baños:12:bano;Cafetería:9:comedor;Dirección:7:oficina
lat_127|escuela|Algo que pasa en un examen|Nervios:30;Copiar:24;Olvidarse:18:quedarse en blanco;Sudar:12;Silencio:9;Tiempo:7
lat_128|escuela|Algo que se hace en las vacaciones|Dormir:30;Viajar:24;Jugar:18;Ver tele:12:series;Ir a la playa:9:playa;Visitar familia:7:familia
lat_129|escuela|Algo que se necesita para estudiar|Libros:30:libro;Cuaderno:24;Computadora:18:laptop;Silencio:12;Lápiz:9;Internet:7
lat_130|escuela|Algo que se pierde en la escuela|Lápiz:30;Borrador:24:goma;Suéter:18:chaqueta;Cuaderno:12;Lonchera:9;Botella de agua:7:termo
lat_131|comida|Algo que se pone en una pizza|Queso:30;Jamón:24;Pepperoni:18:peperoni,salami;Piña:12;Champiñones:9:hongos;Tomate:7:salsa
lat_132|comida|Una comida para cuando hace frío|Sopa:30:caldo;Pozole:24;Ajiaco:18;Chocolate caliente:12:chocolate;Café:9;Tamales:7:tamal
lat_133|comida|Algo que se come en una fiesta infantil|Pastel:30:torta;Dulces:24:golosinas;Gelatina:18;Papitas:12:papas fritas;Sándwiches:9:sandwich;Hot dogs:7:perros calientes
lat_134|comida|Algo que se toma en una fiesta|Refresco:30:gaseosa;Cerveza:24:chela;Agua:18;Ponche:12;Vino:9;Tequila:7
lat_135|comida|Algo que se le pone a las papas fritas|Sal:30;Kétchup:24:catsup;Mayonesa:18;Queso:12;Mostaza:9;Picante:7:salsa picante
lat_136|comida|Una verdura|Tomate:30;Lechuga:24;Zanahoria:18;Papa:12;Cebolla:9;Brócoli:7
lat_137|comida|Una comida china que se come en Latinoamérica|Arroz chino:30:chaufa,arroz frito;Chop suey:24;Wantán:18:wonton;Lumpias:12:rollitos,rollos primavera;Pollo agridulce:9;Tallarines:7:chow mein
lat_138|futbol|Algo que se come mientras se ve un partido|Botanas:30:papitas,snacks;Pizza:24;Alitas:18;Cerveza:12;Nachos:9;Tacos:7
lat_139|futbol|Un equipo de fútbol famoso del mundo|Real Madrid:30;Barcelona:24;Manchester United:18;Bayern Múnich:12:bayern;Juventus:9;Liverpool:7
lat_140|futbol|Algo que hace el árbitro|Pitar:30:silbar;Sacar tarjeta:24:tarjetas;Correr:18;Marcar faltas:12:faltas;Ver el VAR:9:var;Agregar tiempo:7:tiempo extra
lat_141|costumbres|Algo que se hace cuando alguien estornuda|Decir salud:30:salud;Taparse:24:taparse la boca;Alejarse:18;Dar un pañuelo:12:panuelo;Decir Jesús:9:jesus;Reírse:7
lat_142|costumbres|Algo que se hace al visitar a alguien|Saludar:30:besito;Llevar algo:24:regalo;Tomar café:18:cafe;Comer:12;Conversar:9;Quitarse los zapatos:7
lat_143|costumbres|Algo que hace la gente en la fila del banco|Esperar:30;Mirar el celular:24:celular;Quejarse:18;Platicar:12;Desesperarse:9;Leer:7
lat_144|costumbres|Algo que se hace en las fiestas patrias|Desfiles:30:desfile;Comer:24;Bailar:18;Fuegos artificiales:12;Cantar el himno:9:himno;Vestirse con los colores:7:bandera
lat_145|costumbres|Algo que se hace en el día de la madre|Regalar flores:30:flores;Comer en familia:24:comida;Dar regalos:18:regalo;Llamar:12:visitar;Cantar:9;Dar abrazos:7:abrazos
lat_146|costumbres|Una excusa para llegar tarde|Tráfico:30:transito;Me quedé dormido:24:dormido;Lluvia:18;El bus:12:autobus;Se me olvidó:9:olvido;Estaba enfermo:7:enfermo
lat_147|costumbres|Algo que se hace en una carne asada con amigos|Comer:30;Tomar:24:cerveza;Conversar:18:platicar;Escuchar música:12:musica;Jugar:9;Reírse:7
lat_148|costumbres|Algo que se usa en un día de lluvia|Paraguas:30:sombrilla;Botas:24;Impermeable:18:capa;Chaqueta:12:abrigo;Gorro:9;Bolsa:7
lat_149|costumbres|Algo que se hace los lunes por la mañana|Tomar café:30:cafe;Ir a trabajar:24:trabajar;Bañarse:18;Quejarse:12;Desayunar:9;Llevar a los niños:7:escuela
lat_150|playa|Algo que vende un vendedor ambulante en la playa|Coco:30:agua de coco;Helados:24:paletas;Fruta:18:mango;Gafas:12:lentes;Collares:9:pulseras,artesanias;Sombreros:7
lat_151|playa|Algo que se hace en un crucero|Comer:30:buffet;Nadar:24:piscina;Bailar:18;Tomar sol:12;Visitar islas:9:islas;Ver shows:7:show
lat_152|playa|Un lugar para pasar las vacaciones|Playa:30;Montaña:24;Campo:18:finca;Ciudad:12;Casa de la abuela:9:abuela;Parque de diversiones:7
lat_153|playa|Algo que da miedo en el mar|Tiburones:30:tiburon;Olas grandes:24:olas;Medusas:18:aguamalas;Ahogarse:12;Corriente:9:remolino;Rayas:7
lat_154|musica|Algo que se ve en un video musical|Baile:30:bailarines;Cantante:24;Carros:18:autos;Playa:12;Luces:9;Fiesta:7
lat_155|musica|Un instrumento de viento|Flauta:30;Trompeta:24;Saxofón:18;Clarinete:12;Trombón:9;Armónica:7
lat_156|musica|Algo que se canta en el carro|Reguetón:30:reggaeton;Canciones de moda:24:moda;Baladas:18;Salsa:12;Rock:9;Cumbia:7
lat_157|musica|Un instrumento de cuerdas|Guitarra:30;Violín:24;Arpa:18;Bajo:12;Charango:9;Ukelele:7
lat_158|viajes|Algo que se hace en un viaje de campamento|Fogata:30:fuego;Dormir en carpa:24:carpa,tienda;Asar malvaviscos:18:malvaviscos;Caminar:12;Pescar:9;Contar historias:7:historias
lat_159|viajes|Algo que hay en un parque de diversiones|Montaña rusa:30;Rueda de la fortuna:24:noria;Carritos chocones:18:chocones;Algodón de azúcar:12:algodon;Carrusel:9:caballitos;Casa del terror:7
lat_160|viajes|Un idioma que se habla en Latinoamérica|Español:30;Portugués:24;Inglés:18;Quechua:12;Guaraní:9;Francés:7
lat_161|viajes|Algo que se lleva para el frío|Chaqueta:30:abrigo,chamarra;Bufanda:24;Guantes:18;Gorro:12;Botas:9;Suéter:7
lat_162|viajes|Algo que se hace en la montaña|Caminar:30:senderismo;Escalar:24;Acampar:18;Tomar fotos:12:fotos;Esquiar:9;Ver el paisaje:7:paisaje
lat_163|viajes|Algo que se ve en una ciudad de noche|Luces:30;Edificios:24;Carros:18:autos;Restaurantes:12;Gente:9;Estrellas:7:luna
lat_164|casa|Algo que hace una mascota en la casa|Dormir:30;Romper cosas:24:romper;Comer:18;Jugar:12;Ladrar:9:maullar;Ensuciar:7
lat_165|casa|Algo que se pone en la mesa para comer|Platos:30;Cubiertos:24:tenedores;Vasos:18;Servilletas:12;Mantel:9;Sal:7
lat_166|casa|Algo que se hace en la cocina|Cocinar:30;Lavar platos:24:lavar;Comer:18;Conversar:12;Hornear:9;Picar:7:cortar
lat_167|casa|Una tarea que nadie quiere hacer en la casa|Lavar platos:30:platos;Limpiar el baño:24:bano;Sacar la basura:18:basura;Planchar:12;Barrer:9;Tender la cama:7:cama
lat_168|casa|Algo que se encuentra debajo de la cama|Polvo:30;Zapatos:24;Juguetes:18;Calcetines:12:medias;Monstruos:9:monstruo;Cajas:7
lat_169|animales|Un animal que vive en el desierto|Camello:30;Serpiente:24:vibora;Escorpión:18:alacran;Lagartija:12;Coyote:9;Buitre:7
lat_170|animales|Un animal que pone huevos|Gallina:30;Pato:24;Tortuga:18;Serpiente:12;Cocodrilo:9;Pájaro:7:pajaros
lat_171|animales|Un animal con trompa, cuernos o algo raro|Elefante:30;Rinoceronte:24;Toro:18;Venado:12;Jirafa:9;Cebra:7
lat_172|animales|Un insecto|Mosca:30;Mosquito:24:zancudo;Hormiga:18;Cucaracha:12;Abeja:9;Mariposa:7
lat_173|animales|Algo que hace un gato|Dormir:30;Maullar:24;Rascar:18:aranar;Comer:12;Jugar:9;Ronronear:7
lat_174|animales|Un animal de cuento infantil|Lobo:30;Cerdito:24:cerditos;Oso:18;Conejo:12;Zorro:9;Pato:7
lat_175|escuela|Algo que se escribe en el pizarrón|Fecha:30;Tarea:24;Ejercicios:18;Nombre:12;Fórmulas:9;Palabras:7
lat_176|escuela|Algo que hace un niño el primer día de clases|Llorar:30;Conocer amigos:24:amigos;Estrenar uniforme:18:uniforme;Jugar:12;Portarse bien:9;Tener miedo:7:nervios
lat_177|escuela|Un castigo en la escuela|Quedarse sin recreo:30:recreo;Llamar a los papás:24:papas;Ir a la dirección:18:direccion;Suspensión:12;Escribir planas:9:planas;Reporte:7
lat_178|escuela|Algo que hace un estudiante cuando no estudia|Copiar:30;Rezar:24;Inventar:18:adivinar;Pedir ayuda:12;Llorar:9;Faltar:7
lat_179|escuela|Un útil escolar|Lápiz:30;Cuaderno:24;Borrador:18:goma;Tijeras:12;Regla:9;Colores:7:crayones
lat_180|escuela|Algo que hace un estudiante en internet|Buscar información:30:investigar;Ver videos:24:videos;Hacer tareas:18:tarea;Chatear:12;Jugar:9;Redes sociales:7
lat_181|comida|Algo que se toma con hielo|Refresco:30:gaseosa;Agua:24;Jugo:18;Té helado:12;Café frío:9:frappe;Limonada:7
lat_182|musica|Algo que se aprende en clases de música|Notas:30:notas musicales;Tocar guitarra:24:guitarra;Cantar:18;Leer partituras:12:partituras;Ritmo:9;Piano:7
lat_183|viajes|Algo que se hace en un pueblo pequeño|Caminar:30;Comer comida típica:24:comida;Ir a la plaza:18:plaza;Visitar la iglesia:12:iglesia;Comprar artesanías:9:artesanias;Descansar:7
lat_184|playa|Algo que se hace al atardecer en la playa|Ver el atardecer:30:atardecer;Tomar fotos:24:fotos;Caminar:18;Cenar:12;Bailar:9;Tomar algo:7:trago
lat_185|casa|Algo que se riega o se cuida en la casa|Plantas:30;Flores:24;Jardín:18;Pasto:12:cesped;Árbol:9;Huerto:7
lat_186|futbol|Algo que se dice cuando un equipo pierde|Robaron:30:robo;Árbitro vendido:24:arbitro;La próxima:18:proxima;Mala suerte:12:suerte;Jugamos mal:9;No importa:7
lat_187|escuela|Algo que se hace en clase de educación física|Correr:30;Jugar fútbol:24:futbol;Saltar:18;Estirar:12;Abdominales:9;Básquetbol:7:basquet
lat_188|comida|Un pan o algo de panadería latina|Pan dulce:30:concha,conchas;Bolillo:24:pan frances,birote;Pan de bono:18:pandebono;Pan de yuca:12;Cachitos:9:cachito;Croissant:7:cuerno,cuernito
lat_189|comida|Una comida típica de México|Tacos:30;Enchiladas:24;Pozole:18;Mole:12;Chilaquiles:9;Tamales:7
lat_190|comida|Una comida típica de Perú|Ceviche:30:cebiche;Lomo saltado:24;Ají de gallina:18;Causa:12;Anticuchos:9;Papa a la huancaína:7:huancaina
lat_191|comida|Una comida típica de Colombia|Bandeja paisa:30;Arepa:24:arepas;Ajiaco:18;Sancocho:12;Empanadas:9;Buñuelos:7:bunuelo
lat_192|comida|Una comida típica de Venezuela|Arepa:30:arepas;Hallaca:24:hallacas;Pabellón:18:pabellon criollo;Cachapa:12:cachapas;Tequeños:9:tequeno;Empanadas:7
lat_193|costumbres|Algo que se hace en una posada o fiesta navideña|Romper piñata:30:pinata;Cantar villancicos:24:villancicos;Comer:18;Tomar ponche:12:ponche;Rezar:9;Pedir posada:7
lat_194|costumbres|Algo que hace un papá latino|Trabajar:30;Ver fútbol:24:futbol;Hacer la carne asada:18:asar;Regañar:12;Contar chistes:9:chistes;Dormirse en el sillón:7:dormir
lat_195|costumbres|Algo que se compra en la tiendita de la esquina|Refresco:30:gaseosa;Pan:24;Leche:18;Huevos:12;Dulces:9:golosinas;Papitas:7:papas
lat_196|viajes|Un país donde se habla español|México:30;España:24;Colombia:18;Argentina:12;Perú:9;Chile:7
lat_197|viajes|Algo que se ve en el Caribe|Playas:30:playa;Palmeras:24:palmera;Mar azul:18:mar;Turistas:12;Cruceros:9:crucero;Islas:7:isla
lat_198|animales|Algo que hace un pájaro|Volar:30;Cantar:24;Comer:18;Hacer nido:12:nido;Picotear:9;Poner huevos:7
lat_199|musica|Un lugar donde se baila salsa|Discoteca:30:disco,antro;Fiesta:24;Casa:18;Salsoteca:12;Calle:9;Boda:7
lat_200|escuela|Algo que se dice al maestro|Buenos días:30;Gracias:24;Puedo ir al baño:18:bano;No entendí:12;Profe:9;No hice la tarea:7:tarea
lat_201|futbol|Algo que se ve en un estadio de fútbol|Jugadores:30;Árbitro:24;Hinchas:18:aficion,fanaticos;Banderas:12;Pantalla:9;Pelota:7
lat_202|playa|Algo que se hace en una piscina|Nadar:30;Clavados:24:tirarse,saltar;Jugar:18;Tomar sol:12;Flotar:9;Bucear:7
lat_203|casa|Algo que se encuentra en el garaje|Carro:30:auto,coche;Herramientas:24;Bicicleta:18;Cajas:12;Llantas:9:llanta;Escalera:7`.split("\n").map(linea=>{
  const [id,categoria,pregunta,panel]=linea.split("|");
  return{id,categoria,pregunta,respuestas:panel.split(";").map(entrada=>{const [texto,puntos,alias=""]=entrada.split(":");return{texto,puntos:Number(puntos),alias:alias?alias.split(","):[]};})};
});
/* En duelo/equipo manda el anfitrión: si es de UY/AR puede tocar una pregunta que este jugador no tiene en su lista; se busca en todas. */
window.GyaCienTodas={preguntas:CIEN_PREGUNTAS.concat(CIEN_LATAM),categorias:CIEN_CATEGORIAS};
/* 23/12/2026 (Gonzalo: «son todas de ellos»): los de otros países juegan SOLO con CIEN_LATAM. Las 35 generales que quedaban
   estaban escritas con voseo y palabras de acá (valija, malla, campera, living, plata, aguavivas…). */
window.GyaCienBase=cienExtranjero?{preguntas:CIEN_LATAM.slice(),categorias:CIEN_CATEGORIAS.filter(c=>!CIEN_RIO_CATS.has(c.id))}:{preguntas:CIEN_PREGUNTAS,categorias:CIEN_CATEGORIAS};
