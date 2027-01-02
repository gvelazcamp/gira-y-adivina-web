/* 2/1/2027 (Gonzalo: «donde hoy tenemos las banderas, una flechita en idioma y poner portugués; arrancar traduciendo el menú
   y los nombres de los juegos y extensiones»). El portugués va ARRIBA del español: el menú, el lobby de extensiones y los
   nombres/descripciones de los juegos se muestran en portugués; el contenido de cada juego sigue en español por ahora.
   Se activa con localStorage gya_menu_pt="1" (el resto del juego cree que está en español). Cambiar de/para portugués recarga. */
(function(){
"use strict";
const KEY="gya_menu_pt";
let pt=false;try{pt=localStorage.getItem(KEY)==="1"&&localStorage.getItem("gya_menu_ru")!=="1"&&(localStorage.getItem("gya_idioma")||"es")==="es"&&!/[?&]lang=(en|ru)\b/.test(location.search);}catch(e){}
window.GYA_PT=pt;
const D={
/* Inicio */
"Continuar tus partidas":"Continuar suas partidas","Girá y Adiviná":"Gire e Adivinhe","Juego principal":"Jogo principal",
"Girá, resolvé y recorré Uruguay y Argentina":"Gire, resolva e percorra o Uruguai e a Argentina","Jugar online":"Jogar online","🌐 Jugar online":"🌐 Jogar online",
"Buscá un rival y arrancá ya":"Encontre um rival e comece já","Sala TV / Familia":"Sala TV / Família","Jugá todos juntos":"Joguem todos juntos",
"Compartí y conectá con amigos":"Compartilhe e conecte-se com amigos","Comunidad":"Comunidade","Conocé jugadores y chateá":"Conheça jogadores e converse",
"Tienda":"Loja","Monedas, marcos y más":"Moedas, molduras e mais","Liga competitiva online":"Liga competitiva online","Competí y ascendé":"Compita e suba de divisão",
"Jugá más juegos de Girá y Adiviná":"Jogue mais jogos do Gire e Adivinhe","Tutti Frutti, El Rosco, Ahorcado y más":"Stop, O Rosco, Forca e mais",
"Ruleta de premios":"Roleta de prêmios","¡Lista!":"Pronta!","Ranking de amigos":"Ranking de amigos","Misiones diarias":"Missões diárias","Logros":"Conquistas",
"Elegí un juego:":"Escolha um jogo:","🌐 Rival online":"🌐 Rival online","Buscar juego…":"Buscar jogo…","Buscar juego...":"Buscar jogo...","No hay juegos con ese nombre":"Nenhum jogo com esse nome",
"Racha de # día seguido — +#":"Sequência de # dia seguido — +#","Racha de # días seguidos — +#":"Sequência de # dias seguidos — +#",
"Idioma":"Idioma","# monedas":"# moedas","monedas":"moedas","Más opciones":"Mais opções","Salir":"Sair","Volver":"Voltar","Cerrar":"Fechar","Jugar":"Jogar","Ahora no":"Agora não",
/* Lobby de extensiones */
"✦ MÁS JUEGOS, MÁS DESAFÍOS":"✦ MAIS JOGOS, MAIS DESAFIOS","Extensiones":"Extensões",
"Elegí un juego del universo Girá y Adiviná. Cada juego tiene su propia energía ⚡ que se recarga sola con el tiempo":"Escolha um jogo do universo Gire e Adivinhe. Cada jogo tem sua própria energia ⚡ que recarrega sozinha com o tempo",
"Elegí un juego del universo Girá y Adiviná. Cada juego tiene su propia energía ⚡ que se recarga sola con el tiempo.":"Escolha um jogo do universo Gire e Adivinhe. Cada jogo tem sua própria energia ⚡ que recarrega sozinha com o tempo.",
"Todos":"Todos","✨ Novedades":"✨ Novidades","🤝 En equipo":"🤝 Em equipe","⚔️ Vs amigo":"⚔️ Vs amigo","🎉 Previa":"🎉 Esquenta","🔥 Más populares":"🔥 Mais populares",
"Pantallas":"Telas","📱 Celular":"📱 Celular","📺 TV":"📺 TV","Los que más se juegan":"Os mais jogados","🤝 Equipo":"🤝 Equipe",
"⚔️ Desafiá a un amigo":"⚔️ Desafie um amigo","# vs #, cada uno en su celular":"# vs #, cada um no seu celular","BOT · Online · Voz":"BOT · Online · Voz",
"🤝 Colaborativos":"🤝 Colaborativos","Jueguen juntos en el mismo tablero":"Joguem juntos no mesmo tabuleiro","🏆 Desafíos":"🏆 Desafios","Superá tus récords":"Supere seus recordes",
"Contra la compu":"Contra o computador","🎉 Juegos de previa":"🎉 Jogos de esquenta","Para jugar en grupo con un solo celular":"Para jogar em grupo com um só celular",
"Modo TV":"Modo TV","Filtrar juegos":"Filtrar jogos","Modo de pantalla":"Modo de tela",
/* Lo que va después de «Mejor:» */
"# victorias":"# vitórias","# partidas":"# partidas","# puntos":"# pontos","Nivel #":"Nível #","# armados":"# montados","# resueltos":"# resolvidos","Bolsa de #":"Bolsa de #",
"Simulador #D":"Simulador #D","# vs #":"# vs #","Cartas con comodín":"Cartas com curinga","# triples":"# cestas de 3","# rondas":"# rodadas","# aciertos":"# acertos","# × #,#":"# × #,#",
/* Selección de categorías de los juegos (2/1/2027: «traducí todos los juegos a portugués: la selección de categorías») */
"¿Solo o con amigos?":"Sozinho ou com amigos?","Jugar solo":"Jogar sozinho","Encontrá al intruso y superá tu récord.":"Encontre o intruso e supere seu recorde.","⚡ # energías":"⚡ # energias","Crear sala":"Criar sala",
"Cada uno con su celular, gana el que más sabe.":"Cada um com seu celular, ganha quem sabe mais.","👥 De # a #":"👥 De # a #","🔑 ¿Te pasaron un código?":"🔑 Recebeu um código?","Entrar ▶":"Entrar ▶","← Modalidades":"← Modalidades",
"Elegí categorías":"Escolha as categorias","Jugá con tus favoritas o mezclalas todas.":"Jogue com suas favoritas ou misture todas.","# de #":"# de #","Todas":"Todas","Ninguna":"Nenhuma","# desafíos":"# desafios",
"Seleccioná al menos una categoría.":"Selecione pelo menos uma categoria.","¡A jugar! ➜":"Vamos jogar! ➜","¡A jugar!":"Vamos jogar!","Elegí las categorías":"Escolha as categorias","Siguiente ➜":"Próximo ➜","← Categorías":"← Categorias",
"¿Cuántas preguntas y cuánto tiempo?":"Quantas perguntas e quanto tempo?","Preguntas":"Perguntas","Segundos":"Segundos","categorías":"categorias","Categorías":"Categorias","Categoría":"Categoria","Tema":"Tema",
"Fútbol":"Futebol","Anime":"Anime","Dibujos animados":"Desenhos animados","Cine":"Cinema","Música":"Música","Geografía":"Geografia","Cultura general":"Conhecimentos gerais","Animales":"Animais","Ciencia":"Ciência","Comidas":"Comidas",
"Videojuegos":"Videogames","Deportes":"Esportes","Historia":"História","Mundiales":"Copas do Mundo","Cracks del fútbol":"Craques do futebol","Fútbol rioplatense":"Futebol rioplatense",
"🗂️ Tocá una categoría para repartir las palabras":"🗂️ Toque numa categoria para distribuir as palavras","👥 Jugadores":"👥 Jogadores","🕵️ Impostores":"🕵️ Impostores","# impostor":"# impostor","# impostores":"# impostores",
"Lugares":"Lugares","Transportes":"Transportes","Ropa":"Roupas","Ropa y accesorios":"Roupas e acessórios","Momentos":"Momentos","Mezcla":"Misturado","Comidas y bebidas":"Comidas e bebidas","Deportes y juegos":"Esportes e jogos",
"🗂️ Categorías ·":"🗂️ Categorias ·","❓ Cómo se juega":"❓ Como se joga","Nombre":"Nome","Apellido":"Sobrenome","País / ciudad":"País / cidade","Comida":"Comida","Animal":"Animal","Color":"Cor","Marca":"Marca",
"Fruta/verdura":"Fruta/verdura","Cosa":"Coisa","Profesión":"Profissão","Famoso":"Famoso","Peli / serie":"Filme / série","⏱️ Tiempo":"⏱️ Tempo","# s":"# s","🌎 Defendé tu país":"🌎 Defenda seu país","📱 Crear sala":"📱 Criar sala","🔑 Unirme":"🔑 Entrar",
"La ruleta elige la categoría, vos adiviná la palabra.":"A roleta escolhe a categoria, você adivinha a palavra.","Palabra":"Palavra","Puntos":"Pontos","Mejor":"Melhor","Carnaval":"Carnaval","Costumbres":"Costumes","Lunfardo":"Gírias (lunfardo)",
"Ciudades":"Cidades","La casa":"A casa","Casa":"Casa","Tecnología":"Tecnologia","Escuela":"Escola","Playa":"Praia","Cuerpo humano":"Corpo humano","Oficios":"Profissões","Cine y tele":"Cinema e TV","Herramientas":"Ferramentas",
"Naturaleza":"Natureza","Países":"Países","Viajes":"Viagens","Hábitos":"Hábitos","Jugar":"Jogar","Cuerpo humano · # letras":"Corpo humano · # letras",
"👥 Equipos":"👥 Equipes","⏱️ Tiempo por turno":"⏱️ Tempo por vez","🏆 Gana el que llega a":"🏆 Ganha quem chegar a","# pts":"# pts","🎭 Abrir el telón":"🎭 Abrir as cortinas",
"Elegí tu categoría y comenzá":"Escolha sua categoria e comece","Tiempo":"Tempo","📱 Con un celular":"📱 Com um celular","Famosos":"Famosos","Personajes":"Personagens","Cosas de la casa":"Coisas da casa",
"🌐 Jugá con un amigo":"🌐 Jogue com um amigo","🔑 Entrar con código":"🔑 Entrar com código","Tiempo para cantar":"Tempo para cantar","🔁 Vueltas":"🔁 Rodadas","# vueltas":"# rodadas","🎤 Empezar":"🎤 Começar",
"🧩 Elegir el puzzle":"🧩 Escolher o quebra-cabeça","🧩 Elijan el puzzle":"🧩 Escolham o quebra-cabeça","🧩 Elegí tu puzzle":"🧩 Escolha seu quebra-cabeça","Dibujos":"Desenhos","Aventuras":"Aventuras","Héroes":"Heróis","Gigantes":"Gigantes",
"# piezas":"# peças","# pzs":"# pçs","Paisaje":"Paisagem","Geométrico":"Geométrico","Foto (internet)":"Foto (internet)","Tu imagen…":"Sua imagem…","👤 Solo":"👤 Sozinho","👥 Con un amigo":"👥 Com um amigo","Cidades":"Cidades","▶ Armar este":"▶ Montar este","🧩 Elegir":"🧩 Escolher","🧩 Armar solo":"🧩 Montar sozinho","✅ Aceptar":"✅ Aceitar","Cancelar":"Cancelar",
"Elegí los desafíos":"Escolha os desafios","Banderas":"Bandeiras","Matemática":"Matemática","Futbolistas":"Jogadores de futebol","Ciudades turísticas":"Cidades turísticas","Tiempo por jugador":"Tempo por jogador",
"Responder":"Responder","Voz":"Voz","Escribir":"Escrever","▶ EMPEZAR DUELO":"▶ COMEÇAR DUELO","¿Contra quién jugás?":"Contra quem você joga?","Rival virtual":"Rival virtual","Mismo celular":"Mesmo celular","Con un amigo":"Com um amigo",
"Elegí cómo querés ver las fichas:":"Escolha como quer ver as peças:","Imágenes":"Imagens","Palabras":"Palavras","Récord: #":"Recorde: #","# categorías · # niveles · # vidas":"# categorias · # níveis · # vidas","Plantas":"Plantas","Espacio":"Espaço",
"¿Cómo querés jugar?":"Como você quer jogar?","🔎 Sopa clásica":"🔎 Caça-palavras clássico","🌀 Sopa giratoria":"🌀 Caça-palavras giratório","👓 Letras grandes":"👓 Letras grandes",
"¿Qué tema te toca?":"Qual tema é o seu?","Girar y jugar":"Girar e jogar","# temas · una nueva sorpresa en cada giro":"# temas · uma nova surpresa a cada giro","Ronda":"Rodada","Multiplicador":"Multiplicador",
"Elegí un tema":"Escolha um tema","Récord":"Recorde","# hechos":"# fatos","Música y tango":"Música e tango","Tele y famosos":"TV e famosos","Inventos y el mundo":"Invenções e o mundo","Historia mundial":"História mundial",
"Ciencia y tecnología":"Ciência e tecnologia","Espacio y exploración":"Espaço e exploração","Deportes mundiales":"Esportes mundiais","Cine y TV mundial":"Cinema e TV mundial","Música y cultura mundial":"Música e cultura mundial",
"Internet y tecnología":"Internet e tecnologia","Libros y arte":"Livros e arte","Marcas famosas":"Marcas famosas","Dibujos e historietas":"Desenhos e quadrinhos","🗓️ Del día":"🗓️ Do dia","Nivel # · # intentos":"Nível # · # tentativas",
/* Nombres de los juegos */
"Canicas":"Bolinhas","El pife brasileño: 9 cartas, armá trincas y secuencias y batí":"O pife brasileiro: 9 cartas, forme trincas e sequências e bata","Tutti Frutti":"Stop","Palabra Secreta":"Palavra Secreta","El Rosco":"O Rosco","¡Agarrame un huevo!":"Pega um ovo!",
"Ahorcado Rioplatense":"Forca Rioplatense","Concurso de Triples":"Concurso de 3 Pontos","Frases en Giro":"Frases em Giro",
"Girá y Adiviná · Ruleta":"Gire e Adivinhe · Roleta","Girá y Adiviná · Velocidad":"Gire e Adivinhe · Velocidade","Girá y encajá":"Gire e encaixe",
"Línea del tiempo":"Linha do tempo","Memoria en Giro":"Memória em Giro","Palabras Cruzadas":"Palavras Cruzadas","Puzzle":"Quebra-cabeça","Reloj Mental":"Relógio Mental",
"Rueda de Letras":"Roda de Letras","Silabario Rioplatense":"Silabário Rioplatense","Sopa Fugaz":"Caça-palavras Relâmpago","Truco Uruguayo":"Truco Uruguaio",
"# Rioplatenses Dicen":"# Rioplatenses Dizem","Duelo de Conocimiento":"Duelo de Conhecimento","Contra Reloj":"Contra o Relógio","Juegos en la tele":"Jogos na TV",
"El Trato Sucio":"O Trato Sujo","Mímica rioplatense":"Mímica rioplatense","Canta la Canción":"Cante a Música","¿Quién soy?":"Quem sou eu?","¿Qué número soy?":"Que número sou eu?",
/* Descripciones */
"Simulador #D · Recolectá un millón de huevos":"Simulador #D · Colete um milhão de ovos","Escondé tus cacas y limpiá las del rival por coordenadas":"Esconda seus cocôs e limpe os do rival por coordenadas",
"Muestra, flor, envido y truco contra la computadora":"Muestra, flor, envido e truco contra o computador","Cada uno con su celular: letra al azar y ¡BASTA!":"Cada um com seu celular: letra sorteada e STOP!",
"Como en el bar: la negra a la tronera de tu última":"Como no bar: a preta na caçapa da sua última","La conga uruguaya: armá juegos con comodín y cortá con # o menos":"A conga uruguaia: forme jogos com curinga e bata com # ou menos",
"# posiciones, # pelotas y contra reloj, como en el All-Star":"# posições, # bolas e contra o relógio, como no All-Star","Dale el tape a las figuritas: las que das vuelta son tuyas":"Bata o bafo nas figurinhas: as que você virar são suas",
"Pegale a las canicas del otro y llevate las que toques":"Acerte as bolinhas do outro e leve as que tocar","Fútbol de tapitas con banderas: elegí formación y defendé tu país":"Futebol de tampinhas com bandeiras: escolha a formação e defenda seu país",
"Armá rompecabezas de dibujos y ciudades":"Monte quebra-cabeças de desenhos e cidades","Adiviná palabras y subí de nivel: cada vez tenés menos intentos":"Adivinhe palavras e suba de nível: a cada vez você tem menos tentativas",
"Crucigramas con pistas rioplatenses: completá horizontales y verticales":"Palavras cruzadas com dicas rioplatenses: complete horizontais e verticais","Ubicá cada hecho de Uruguay, Argentina y el mundo en su año":"Coloque cada fato do Uruguai, da Argentina e do mundo no seu ano",
"Frená el cronómetro a ciegas justo en #,# · Ranking mundial":"Pare o cronômetro às cegas em #,# · Ranking mundial","Clasificá las fichas que caen y giralas para entrar por el huequito":"Classifique as peças que caem e gire-as para entrar no buraquinho",
"Ordená frases entre giros y señuelos":"Ordene frases entre giros e iscas","Encontrá los pares antes de que giren":"Encontre os pares antes que girem","Girá, leé la pista y descubrí la palabra":"Gire, leia a dica e descubra a palavra",
"Armá la respuesta con las sílabas del tablero que gira":"Monte a resposta com as sílabas do tabuleiro que gira","Girá por un tema y descubrí el panel":"Gire por um tema e descubra o painel",
"La ruleta elige la categoría, adiviná la palabra":"A roleta escolhe a categoria, adivinhe a palavra","Describí # palabras antes de que termine el tiempo · #+ jugadores":"Descreva # palavras antes que o tempo acabe · #+ jogadores",
"La tele muestra el juego y respondés desde el celular":"A TV mostra o jogo e você responde pelo celular","Pactos, sospechas y traiciones · prueba contra bots":"Pactos, suspeitas e traições · teste contra bots",
"Encontrá al intruso · Solo o con amigos (de # a #)":"Encontre o intruso · Sozinho ou com amigos (de # a #)","Todos tienen la misma palabra… menos uno":"Todos têm a mesma palavra… menos um",
"Actuá sin hablar, tu equipo adivina":"Atue sem falar, sua equipe adivinha","Cantá una canción con la palabra antes de que se acabe el tiempo":"Cante uma música com a palavra antes que o tempo acabe",
"Sopa de letras gigante: tableros con forma y contra reloj":"Caça-palavras gigante: tabuleiros com formas e contra o relógio","Celular en la frente: adiviná la palabra":"Celular na testa: adivinhe a palavra",
"Decí una palabra y pasala antes de que explote":"Diga uma palavra e passe antes que exploda","Preguntas por voz: da vuelta el celular y acertá en # segundos":"Perguntas por voz: vire o celular e acerte em # segundos",
"Completá el crucigrama uniendo letras":"Complete as palavras cruzadas unindo letras","Banderas, matemática, famosos y fútbol · Contra BOT u online con micrófono":"Bandeiras, matemática, famosos e futebol · Contra BOT ou online com microfone",
"Girá, resolvé y recorré Uruguay y Argentina.":"Gire, resolva e percorra o Uruguai e a Argentina.","Las letras aparecen solas: resolvé antes que se acabe el tiempo":"As letras aparecem sozinhas: resolva antes que o tempo acabe"
};
const PAT=[[/^Mejor: (.+)$/,m=>"Melhor: "+(tr(m[1])??m[1])],[/^Agregar a favoritos: (.+)$/,m=>"Adicionar aos favoritos: "+(tr(m[1])??m[1])],[/^Quitar de favoritos: (.+)$/,m=>"Remover dos favoritos: "+(tr(m[1])??m[1])],[/^Jugá a (.+)$/,m=>"Jogue "+(tr(m[1])??m[1])]];
function tr(t){const s=String(t).replace(/\s+/g," ").trim();if(!s)return null;const nums=s.match(/\d+/g)||[],v=D[s.replace(/\d+/g,"#")];
 if(v==null){for(const [re,f] of PAT){const m=s.match(re);if(m)return f(m);}return null;}let i=0;return v.replace(/#/g,()=>nums[i++]??"#");}
window.gyaPt=tr;
/* ---------- Selector de idioma con flechita (reemplaza a la fila de banderas) ---------- */
const OPC=[["es","🇪🇸","Español"],["en","🇺🇸","English"],["ru","🇷🇺","Русский"],["pt","🇧🇷","Português"]];
function actual(){if(pt)return "pt";const a=document.querySelector("#idiomasChip [data-idioma].activo");return a?a.dataset.idioma:(window.GYA_IDIOMA==="en"?"en":"es");}
function elegir(id){cerrarMenu();const cur=actual();if(id===cur)return;
 const url=new URL(location.href);
 if(id==="pt"){try{localStorage.setItem(KEY,"1");localStorage.removeItem("gya_menu_ru");localStorage.setItem("gya_idioma","es");}catch(e){}url.searchParams.delete("lang");location.replace(url.href);return;}
 if(pt){try{localStorage.removeItem(KEY);}catch(e){}
  if(id==="es"){try{localStorage.setItem("gya_idioma","es");}catch(e){}url.searchParams.delete("lang");location.replace(url.href);return;}
  if(typeof window.GyaRuMenuSelect==="function"){window.GyaRuMenuSelect(id);return;}
  try{localStorage.setItem("gya_idioma",id==="ru"?"es":id);if(id==="ru")localStorage.setItem("gya_menu_ru","1");}catch(e){}location.reload();return;}
 document.querySelector('#idiomasChip [data-idioma="'+id+'"]')?.click();setTimeout(pintarSel,50);setTimeout(pintarSel,600);}
function cerrarMenu(){document.getElementById("idiomaMenu")?.remove();}
function abrirMenu(btn){if(document.getElementById("idiomaMenu")){cerrarMenu();return;}const r=btn.getBoundingClientRect(),cur=actual(),m=document.createElement("div");m.id="idiomaMenu";m.setAttribute("role","menu");
 m.innerHTML=OPC.map(([id,f,n])=>'<button type="button" role="menuitem" data-pt-idioma="'+id+'" class="'+(id===cur?"on":"")+'"><span>'+f+'</span>'+n+(id===cur?' <b>✓</b>':'')+'</button>').join("");
 m.style.top=Math.round(r.bottom+6)+"px";m.style.right=Math.max(8,Math.round(innerWidth-r.right))+"px";document.body.appendChild(m);
 m.querySelectorAll("[data-pt-idioma]").forEach(b=>b.onclick=ev=>{ev.stopPropagation();elegir(b.dataset.ptIdioma);});
 setTimeout(()=>document.addEventListener("click",function f(ev){if(!m.contains(ev.target)){cerrarMenu();document.removeEventListener("click",f,true);}},true),0);}
function pintarSel(){const b=document.getElementById("idiomaSel");if(!b)return;const o=OPC.find(x=>x[0]===actual())||OPC[0];b.innerHTML='<span>'+o[1]+'</span><i>▾</i>';b.setAttribute("aria-label","Idioma: "+o[2]);}
function armarSel(){const chip=document.getElementById("idiomasChip");if(!chip||document.getElementById("idiomaSel"))return;
 const st=document.createElement("style");st.textContent="#idiomasChip>button[data-idioma]{display:none!important}#idiomasChip>#idiomaSel{display:flex;align-items:center;gap:4px;width:auto;min-width:58px;height:34px;padding:0 8px;border-radius:10px;border:2px solid #F5B301;background:#F5B30122;opacity:1;filter:none;font-size:20px;line-height:1;cursor:pointer;color:#fff}#idiomaSel i{font-style:normal;font-size:13px;color:#F5B301}#idiomaMenu{position:fixed;z-index:2147483600;min-width:170px;padding:6px;border-radius:14px;border:2px solid #f5b301;background:linear-gradient(180deg,#3a2766,#22163f);box-shadow:0 10px 30px #0009;display:grid;gap:4px}#idiomaMenu button{display:flex;align-items:center;gap:10px;width:100%;padding:9px 10px;border:0;border-radius:10px;background:transparent;color:#fff;font:600 15px/1.2 inherit;font-family:inherit;text-align:left;cursor:pointer}#idiomaMenu button span{font-size:20px}#idiomaMenu button.on{background:#F5B30126}#idiomaMenu button b{margin-left:auto;color:#F5B301}";
 document.head.appendChild(st);const b=document.createElement("button");b.type="button";b.id="idiomaSel";b.onclick=ev=>{ev.stopPropagation();abrirMenu(b);};chip.appendChild(b);pintarSel();}
document.addEventListener("gya-idioma",()=>setTimeout(pintarSel,0));
/* ---------- Traducción del menú en portugués ---------- */
function vale(el){if(!el||el.closest("script,style,textarea,input,[contenteditable],[data-no-ru],#chatLista,.dl-chat-lista,.tf-chat-lista,#juego,#idiomaMenu"))return false;return true;}
/* Juegos dentro de un iframe (Puzzle, etc.): se traduce también su documento. */
function engancharIframe(fr){if(fr.__pt)return;fr.__pt=1;const ir=()=>{try{const d=fr.contentDocument;if(!d||!d.body||d.__pt)return;d.__pt=1;todo(d.body);new MutationObserver(ms=>{for(const m of ms){if(m.type==="characterData")nodoTxt(m.target);else if(m.type==="attributes")attrs(m.target);else m.addedNodes.forEach(todo);}}).observe(d.body,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:["placeholder","title","aria-label"]});}catch(e){}};fr.addEventListener("load",()=>setTimeout(ir,300));setTimeout(ir,800);}
function nodoTxt(n){const el=n.parentElement;if(!vale(el))return;const v=n.nodeValue;if(!v||!/[A-Za-zÁÉÍÓÚÑáéíóúñ¿¡]/.test(v))return;const t=tr(v);if(t!=null&&t!==v.trim())n.nodeValue=v.match(/^\s*/)[0]+t+v.match(/\s*$/)[0];}
function attrs(el){if(!vale(el))return;for(const a of ["placeholder","title","aria-label"]){const v=el.getAttribute(a);if(v){const t=tr(v);if(t!=null&&t!==v)el.setAttribute(a,t);}}}
function todo(root){if(root.nodeType===3){nodoTxt(root);return;}if(root.nodeType!==1)return;attrs(root);if(pt){if(root.tagName==="IFRAME")engancharIframe(root);root.querySelectorAll?.("iframe").forEach(engancharIframe);}const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);let n;while(n=w.nextNode())nodoTxt(n);root.querySelectorAll("[placeholder],[title],[aria-label]").forEach(attrs);}
function iniciarPt(){try{document.documentElement.lang="pt-BR";}catch(e){}todo(document.body);
 new MutationObserver(ms=>{for(const m of ms){if(m.type==="characterData")nodoTxt(m.target);else if(m.type==="attributes")attrs(m.target);else{m.addedNodes.forEach(todo);
  /* El lobby de extensiones se arma en #extContenido: al aparecer .ext-hero se traduce todo lo que ya estaba. */
  if(m.target.id==="extContenido")todo(m.target);}}}).observe(document.body,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:["placeholder","title","aria-label"]});
 /* Si algo cambia el idioma a inglés o ruso por otro lado (⚙️ Más opciones), se sale del portugués. */
 document.addEventListener("gya-idioma",e=>{if(e.detail==="en"||e.detail==="ru"){try{localStorage.removeItem(KEY);}catch(_){}location.reload();}});}
function boot(){armarSel();if(pt)iniciarPt();}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",boot,{once:true});else boot();
})();
