/* Traducción al inglés de las páginas sueltas Puzzle y Pee vs Poop (11/12/2026).
   Solo textos de pantalla; no cambia el juego. Se activa cuando el idioma elegido es inglés. */
(function(){
"use strict";
const q=new URLSearchParams(location.search);
let lang=q.get("lang");
try{if(!["es","en","ru"].includes(lang))lang=localStorage.getItem("gya_menu_ru")==="1"?"ru":(localStorage.getItem("gya_idioma")||"es");}catch(_){}
if(lang!=="en")return;
const map=new Map(`Volver|Back
Gana quien limpia primero las 5 cacas del rival.|Whoever cleans the rival's 5 poops first wins.
Jugar|Play
Dificultad:|Difficulty:
Fácil|Easy
Media|Medium
Difícil|Hard
Invitar a jugar|Invite to play
Escondé tus cacas|Hide your poops
Inodoro rival|Rival toilet
Tu inodoro|Your toilet
Limpiadas: #/5|Cleaned: #/5
Perdidas: #/5|Lost: #/5
Disparos: #|Shots: #
Cacas limpiadas: #/5|Poops cleaned: #/5
Cada jugador usa su propio dispositivo. El tablero rival queda oculto.|Each player uses their own device. The rival board stays hidden.
Conectando con el servidor…|Connecting to the server…
Jugar online|Play online
Buscando rival…|Looking for a rival…
la compu|the computer
¡Todo listo! Tocá una pieza de arriba si querés moverla.|All set! Tap a piece above if you want to move it.
Elegí una casilla libre.|Pick a free square.
No entra: mové la pieza o girala.|It doesn't fit: move or rotate the piece.
Hay otra caca en el camino.|There's another poop in the way.
Mové o girá la pieza y confirmá con Colocar.|Move or rotate the piece and confirm with Place.
Elegí otra pieza arriba, movela o confirmá con Colocar.|Pick another piece above, move it or confirm with Place.
¡Flota lista!|Fleet ready!
Elegí una pieza|Pick a piece
¡Estoy listo!|I'm ready!
¡A jugar!|Let's play!
Elegí una coordenada del inodoro rival.|Pick a square on the rival toilet.
TU TURNO|YOUR TURN
TURNO DEL RIVAL|RIVAL'S TURN
TURNO DE LA COMPU|COMPUTER'S TURN
Rival|Rival
Mi baño|My bathroom
Girar|Rotate
Colocar|Place
Aleatorio|Random
Al azar|Random
Limpiar|Clean
Disparar|Shoot
DISPARAR|SHOOT
¡VICTORIA!|VICTORY!
¡DERROTA!|DEFEAT!
Volver a jugar|Play again
Menú principal|Main menu
¿Empezar una partida nueva?|Start a new game?
Nueva partida|New game
No pudimos conectar con la sala.|We couldn't connect to the room.
Sin conexión. Revisá internet y volvé a intentar.|No connection. Check your internet and try again.
¡Copiado!|Copied!
Copiar enlace|Copy link
Enlace de invitación|Invite link
Salir de la sala|Leave room
Esperando que tu rival termine de esconder sus cacas…|Waiting for your rival to finish hiding their poops…
¡Listo! Esperando que tu rival entre.|Done! Waiting for your rival to join.
¡Tu rival está en la sala!|Your rival is in the room!
Invitá a un amigo. Podés esconder tus cacas mientras llega.|Invite a friend. You can hide your poops while they arrive.
Entrando a la partida|Joining the game
No se pudo entrar|Couldn't join
Reintentar|Try again
Guardando…|Saving…
Esperando el disparo de tu rival.|Waiting for your rival's shot.
Conexión interrumpida. Reconectando…|Connection lost. Reconnecting…
Silenciar sonido|Mute sound
¡Rival encontrado!|Rival found!
Escondé tus cacas y limpiá las del rival por coordenadas|Hide your poops and clean your rival's by coordinates
Vertical|Vertical
Horizontal|Horizontal
Cancelar cambio|Cancel change
Fallo|Miss
Tocado|Hit
Puzzle|Puzzle
Armá rompecabezas de dibujos y ciudades|Build jigsaw puzzles of drawings and cities
Solo|Solo
Con un amigo|With a friend
# piezas|# pieces
# pzs|# pcs
Dibujos|Drawings
Aventuras|Adventures
Héroes|Heroes
Gigantes|Giants
Ciudades|Cities
Paisaje|Landscape
Geométrico|Geometric
Foto (internet)|Photo (internet)
Tu imagen…|Your image…
Elegir|Choose
Guía|Guide
Ver imagen|See image
Chat de la sala|Room chat
Enviar|Send
Arrastrá|Drag
las piezas para unirlas ·|the pieces to join them ·
Tocá/clic|Tap/click
una pieza para girarla ·|a piece to rotate it ·
Clic derecho|Right click
gira al revés ·|rotates the other way ·
R / Espacio|R / Space
gira mientras arrastrás · En celular:|rotates while dragging · On phone:
otro dedo|another finger
mientras sostenés gira ·|while holding rotates ·
Rueda o pellizco|Wheel or pinch
Tocá para volver a armar|Tap to go back to building
Cómo jugar|How to play
¿Con alguien?|With someone?
Tocá|Tap
Armar con un amigo|Build with a friend
(abajo) y armen|(below) and build
el mismo puzzle en vivo|the same puzzle live
, cada uno en su celular.|, each on your own phone.
las piezas a su lugar y|the pieces into place and
tocá una|tap one
para girarla. Pellizcá para acercar.|to rotate it. Pinch to zoom.
Cerca de su lugar o de su compañera,|Near its spot or its neighbor piece,
se pega sola|it snaps in by itself
En|In
Elegir|Choose
: dibujos, aventuras, héroes, ciudades y|: drawings, adventures, heroes, cities and
gigantes|giants
de 1000 piezas.|of 1000 pieces.
La|The
imagen chiquita|small image
de abajo se agranda al tocarla.|below gets bigger when you tap it.
Guía|Guide
la marca en el recuadro.|the mark in the box.
Se guarda solo|Saves automatically
: salí y seguí cuando quieras, aunque pasen días.|: leave and continue whenever you want, even days later.
Armar solo|Build solo
Puzzle cooperativo|Co-op puzzle
Nueva sala|New room
Crear sala nueva|Create new room
¿Te invitaron?|Were you invited?
Unirme|Join
Cancelar|Cancel
Invitá a jugar|Invite to play
Código de la sala|Room code
CÓDIGO|CODE
Invitar por WhatsApp|Invite via WhatsApp
Copiar invitación|Copy invite
Elegí el puzzle|Choose the puzzle
Elegí tu puzzle|Choose your puzzle
Elijan el puzzle|Choose the puzzle
Estadio 3D|3D Stadium
Armado|Built
Tocá una pieza para girarla · arrastrala a su hueco amarillo cuando esté derecha|Tap a piece to rotate it · drag it to its yellow slot when it's straight
¡Estadio armado!|Stadium built!
Armaste la maqueta completa, capa por capa.|You built the whole model, layer by layer.
Armarla de nuevo|Build it again
Volver al Puzzle|Back to Puzzle
Así queda armado · tocá para volver|This is how it looks built · tap to go back
Puzzles 3D|3D Puzzles
Estadios encastrables: elegí cuál armar|Snap-together stadiums: choose one to build
Ya lo armaste|Already built
Puzzles 3D: estadios encastrables|3D Puzzles: snap-together stadiums
Aceptar|Accept
No, hablemos por el chat|No, let's talk in the chat
Chat|Chat
Tenés un puzzle a medio armar|You have a puzzle half built
Seguir armándolo|Keep building it
Empezar otro|Start another
¡Puzzle completo!|Puzzle complete!
Compartir foto|Share photo
Jugar otro|Play another
Escribile algo a tu compañero 👋|Write something to your partner 👋
Invitar|Invite
Pausar y salir|Pause and leave
Tus salas sin terminar|Your unfinished rooms
Quitar|Remove
No|No
Seguís donde quedaste|You continue where you left off
Escribí un mensaje…|Write a message…
Juntar los bordes|Gather the edges
Ver cómo queda armado|See how it looks built
Categoría|Category
Anterior|Previous
Siguiente|Next
Modo|Mode
Piezas|Pieces
Imagen|Image
Guardar|Save
Cerrar|Close
Cerrar instrucciones|Close instructions
Acercar|Zoom in
Alejar|Zoom out
Ver todo|See all
No se pudo cargar el dibujo, uso un paisaje|Couldn't load the drawing, using a landscape
No se pudo cargar la ciudad, uso un paisaje|Couldn't load the city, using a landscape
No se pudo cargar la foto, uso un paisaje|Couldn't load the photo, using a landscape
¿Empezar otro puzzle? Se pierde el que estás armando.|Start another puzzle? You'll lose the one you're building.
No se pudo guardar la sala (sin internet)|Couldn't save the room (no internet)
Guardado. Cuando vuelvas, seguís desde acá|Saved. When you come back, you'll continue from here
No se pudo guardar (poco espacio en el celular)|Couldn't save (low storage on the phone)
¡A armar juntos!|Let's build together!
Seguís con tu puzzle|Back to your puzzle
No se pudo cargar el puzzle de tu compañero|Couldn't load your partner's puzzle
No se pudo abrir el guardado, empiezo otro|Couldn't open the save, starting a new one
¡Lo terminaron juntos!|You finished it together!
No se pudo armar la foto|Couldn't build the photo
¿Te animás?|Are you up for it?
Las piezas de borde ya las estás usando|You're already using the edge pieces
Ya no quedan bordes sueltos|No loose edges left
No se pudo leer la imagen|Couldn't read the image
Sin conexión en vivo: igual se guarda lo que armes|No live connection: what you build is still saved
Tu compañero|Your partner
recién|just now
Para jugar cooperativo necesitás internet|You need internet to play co-op
Creando la sala…|Creating the room…
No se pudo crear la sala. Revisá tu internet.|Couldn't create the room. Check your internet.
Buscando la sala|Looking for the room
No se pudo conectar. Probá con internet.|Couldn't connect. Try with internet.
No existe la sala|The room doesn't exist
Ese puzzle ya lo terminaron 🎉|That puzzle is already finished 🎉
¡Copiada!|Copied!
Ya lo armaste, pero podés volver a armarlo|You already built it, but you can build it again
Armarlo de nuevo|Build it again
Armar este|Build this one
Conectando con la sala…|Connecting to the room…
Si aceptás, arrancás y tu compañero se suma cuando entre|If you accept, you start and your partner joins when they come in
Sí, acepto|Yes, I accept
Aceptado|Accepted
Saliste de la sala: queda guardada para elegir el puzzle después|You left the room: it's saved so you can choose the puzzle later
¿Empezar este puzzle? Se pierde el que estás armando.|Start this puzzle? You'll lose the one you're building.
Las tribunas y las butacas|The stands and the seats
Las torres de luz|The floodlights
El techo de vidrio|The glass roof
Va ahí, pero está girada: tocala para enderezarla 🔄|It goes there, but it's rotated: tap it to straighten it 🔄
Esa no va ahí 😅 Probá en otro hueco|That one doesn't go there 😅 Try another slot
No se pudo armar el estadio|Couldn't build the stadium
Seguís con tu estadio|Back to your stadium
Las piezas vienen giradas: tocalas para enderezarlas 🔄|The pieces come rotated: tap them to straighten them 🔄
El Puzzle 3D es para jugar solo|The 3D Puzzle is for playing solo
Cargando el estadio…|Loading the stadium…
No se pudo cargar el estadio|Couldn't load the stadium
Pausaste. La sala queda guardada para seguirla cuando quieras|You paused. The room is saved so you can continue whenever you want
No se pudo abrir el puzzle|Couldn't open the puzzle
No se pudo continuar la partida|Couldn't continue the game
#% armado|#% built
# movimientos|# moves
Armar con un amigo|Build with a friend
Extensiones|Extensions`.split("\n").map(x=>x.split("|")));
const norm=v=>v.replace(/\s+/g," ").trim();
function translate(v){
 const s=String(v??"");if(!/[A-Za-zÁÉÍÓÚáéíóúÑñ]/.test(s))return s;
 const n=norm(s);let out=map.get(n);
 if(out===undefined){const nums=n.match(/\d+(?:[.,]\d+)*/g)||[],pat=n.replace(/\d+(?:[.,]\d+)*/g,"#");if(map.has(pat)){let i=0;out=map.get(pat).replace(/#/g,()=>nums[i++]??"#");}}
 if(out===undefined&&n.includes(" · ")){const p=n.split(" · "),r=p.map(translate);if(r.some((x,i)=>x!==p[i]))out=r.join(" · ");}
 if(out===undefined){const m=n.match(/^[\s\p{Extended_Pictographic}️‍▶⟵←✓›✕❓]+/u);if(m&&m[0].length<n.length){const t=n.slice(m[0].length).trim(),r=translate(t);if(r!==t)out=m[0]+r;}}
 if(out===undefined){const m=n.match(/^Escondé tus cinco cacas y encontrá las de (.+)\. Si acertás, seguís jugando\.$/);if(m)out="Hide your five poops and find "+(m[1]==="la compu"?"the computer's":m[1]+"'s")+". If you hit, you keep playing.";}
 if(out===undefined&&/^🎯 DISPARAR [A-J]\d+$/.test(n))out=n.replace("DISPARAR","SHOOT");
 if(out===undefined&&/^¡Ganó .+!$/.test(n))out=n.replace(/^¡Ganó (.+)!$/,"$1 wins!");
 return out===undefined||out===n?s:s.match(/^\s*/)[0]+out+s.match(/\s*$/)[0];
}
const skip="script,style,canvas,textarea,input,[contenteditable],#chatLista,#chatBurbuja";
function walk(n){
 if(n.nodeType===3){if(n.parentElement&&!n.parentElement.closest(skip)){const v=translate(n.nodeValue);if(v!==n.nodeValue)n.nodeValue=v;}return;}
 if(n.nodeType!==1||n.closest?.(skip.replace("textarea,input,","")))return;
 for(const a of ["placeholder","aria-label","title","alt"])if(n.hasAttribute(a)){const v=n.getAttribute(a),t=translate(v);if(v!==t)n.setAttribute(a,t);}
 if(!n.matches("input,textarea"))for(const c of n.childNodes)walk(c);
}
function boot(){document.documentElement.lang="en";walk(document.body);document.title=translate(document.title);
 new MutationObserver(ms=>{for(const m of ms){if(m.type==="childList"){for(const c of m.addedNodes)walk(c);}else walk(m.target);}}).observe(document.body,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:["placeholder","aria-label","title","alt"]});}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",boot,{once:true});else boot();
})();
