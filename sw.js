const CACHE_NAME = "gya-cache-v1589-reloj-resultados";
// Máximo que se espera a la red (HTML/JS) antes de abrir con la copia guardada.
// 05/12/2026: 4 s (con 2 s, con datos móviles el celular-tele abría seguido la copia vieja).
// 15/12/2026: 3 s (Gonzalo: con internet lento abrir lo guardado sin esperar tanto).
const ESPERA_RED_MS = 3000;
// Imágenes, audios y videos van en una caché APARTE que NO se borra cuando se
// sube CACHE_NAME. Antes cada actualización del juego (CACHE_NAME nuevo) borraba
// todo y el celular volvía a bajar mapas, videos e íconos: se veía negro/lento
// después de cada cambio. Subir CACHE_ASSETS solo si se reemplaza el CONTENIDO
// de una imagen/video con el mismo nombre (o mejor: usar otro nombre o ?v=).
const CACHE_ASSETS = "gya-assets-v1";
const esArchivoAsset = (u) => /\.(svg|webp|png|jpe?g|gif|mp3|mp4|wav|ogg)$/i.test(u.pathname);
const APP_SHELL = ["./novedades.js?v=mg1530","./liga-competitiva.js?v=sinRombo1474", "./gya-ads-live.js?v=reloj1500", "./", "./index.html", "./truco-uruguayo.html","./truco-uruguayo.html?trucoSolo=1&embedded=1&v=1300","./tele.js?v=reloj1589", "./reloj-mental.js?v=10", "./manifest.json", "./i18n.js?v=logoru1570", "./previa-datos-en.js?v=usa1495", "./lib/mqtt.min.js?v=5.10.1", "./lib/supabase.min.js?v=2.45.4", "./icono-192.png", "./icono-512.png", "./assets/logo.webp", "./assets/logo-chico.webp", "./assets/logo-inicio-chico.webp", "./assets/decor/tagline-chico.webp", "./assets/splash.webp?v=4", "./assets/splash-tv.webp?v=1", "./assets/social/online-icono.webp", "./assets/social/social-icono.webp", "./assets/social/amigos-icono.webp", "./assets/social/tienda-icono.webp", "./assets/eventos/icono-evento.webp", "./ui-icons.js?v=1", "./assets/ui/coin.svg", "./assets/ui/shield.svg", "./tele.js?v=aud1366", "./tele.css?v=reloj1589", "./extensiones.css?v=armado1306", "./rosco-horizontal.css?v=11", "./ruleta-horizontal.css?v=2", "./ahorcado-horizontal.css?v=2", "./cuenta.css?v=1", "./cuenta.js?v=g1525", "./extensiones.js?v=reloj1497", "./palabra-secreta-sala.js?v=2", "./duelo-extensiones.js?v=sb1518", "./sopa-fugaz-datos.js?v=rio1511", "./sopa-fugaz.js?v=rio1511", "./logo-sopa-fugaz.svg", "./rueda-de-letras-datos.js?v=usa1492", "./rueda-de-letras-diccionario.js?v=1", "./rueda-de-letras.js?v=txt1243", "./logo-rueda-de-letras.svg", "./palabra-secreta-datos.js?v=6", "./rosa.js?v=26", "./palabra-secreta.js?v=usa1489", "./palabras-cruzadas.css?v=8", "./palabras-cruzadas-datos.js?v=c90x1513", "./palabras-cruzadas.js?v=c90x1513", "./assets/palabras-cruzadas/logo-v1.png", "./logo-palabra-secreta.svg", "./frases-en-giro-datos.js?v=rio1509", "./frases-en-giro.js?v=rio1509", "./logo-frases-en-giro.svg", "./memoria-en-giro.js?v=so1248", "./logo-memoria-en-giro.svg", "./rosco-rioplatense-datos.js?v=rio1509", "./rosco-english-datos.js?v=usa1487", "./rosco-rioplatense.js?v=rio1509", "./giro-rosco-piloto.js?v=47", "./giro-rosco-piloto.css?v=22", "./logo-rosco-rioplatense.svg", "./silabario-rioplatense-datos.js?v=mas1512", "./silabario-rioplatense.js?v=rio1508", "./logo-silabario-rioplatense.svg", "./cien-rioplatenses-datos.js?v=lat1523", "./cien-rioplatenses.js?v=lat1516", "./logo-cien-rioplatenses.svg", "./ahorcado-rioplatense-datos.js?v=lat1522", "./ahorcado-rioplatense.js?v=rio1509", "./logo-ahorcado-rioplatense.svg", "./contra-reloj-rioplatense-datos.js?v=loc1159", "./contra-reloj-rioplatense-voz.js?v=3", "./contra-reloj-rioplatense-online.js?v=loc1159", "./contra-reloj-rioplatense.js?v=loc1159", "./logo-contra-reloj-rioplatense.svg", "./assets/extensiones/contra-reloj/dado-0.png", "./assets/extensiones/contra-reloj/dado-1.png", "./assets/extensiones/contra-reloj/dado-2.png", "./moon-tap.js?v=txt1243", "./puzzle.js?v=56", "./puzzle.html?v=58", "./pool.js?v=38", "./pool.html?v=38", "./logo-pool.svg", "./logo-puzzle.svg", "./pantalla-fija.js?v=x1234","./compartir-resultado.css?v=1","./compartir-resultado.js?v=7", "./que-numero-soy.js?v=amigo1264", "./logo-que-numero-soy.svg", "./quien-soy-datos.js?v=cap1559", "./quien-soy.js?v=voz1270", "./logo-quien-soy.svg", "./bomba.js?v=usa1495", "./logo-bomba.svg", "./impostor-datos.js?v=rio1509", "./impostor.js?v=niv1549", "./impostor-trivia-en.js?v=1", "./trato-sucio.js?v=3", "./trato-sucio.css?v=2", "./logo-impostor.svg", "./mimica-datos.js?v=simple1558", "./mimica.js?v=simple1558", "./canta-la-cancion-datos.js?v=rio1509", "./canta-la-cancion.js?v=sala1265", "./tutti-frutti-datos.js?v=usa1489", "./tutti-frutti.js?v=dic1543","./rosco-russian-datos.js?v=txt1243","./tutti-frutti-datos-ru.js?v=dict1162","./linea-tiempo-datos.js?v=usa1488","./linea-tiempo.js?v=rio1509","./gira-encaja-preguntas.js?v=2","./gira-encaja.js?v=18", "./logo-mimica.svg", "./logo-canta-la-cancion.svg", "./logo-tutti-frutti.svg", "./logo-moon-tap.webp", "./logo-duelo-conocimiento.webp", "./assets/duelo/ciudades-atlas.png", "./assets/duelo/videojuegos-atlas.png", "./duelo-conocimiento.html?v=36", "./duelo-conocimiento-en.js?v=1", "./duelo-conocimiento-entrada.css?v=2","./duelo-conocimiento-horizontal.css?v=2", "./duelo-conocimiento-modos.js?v=24", "./assets/audio/error-extensiones.mp3", "./assets/extensiones/moon-tap/fondo.webp"];

// Portada y arte de entrada de Extensiones: quedan disponibles localmente
// también en una instalación nueva, antes de abrir cada juego por primera vez.
const EXTENSION_ENTRY_ASSETS = [
  ...["ahorcado","cien","frases-giro","memoria-giro","palabra-secreta","rosco","rueda-letras","silabario"].map(c=>`./assets/${c}/personaje.webp`),
  ...["ahorcado","bomba","canta","cien","frases-giro","impostor","memoria-giro","mimica","palabra-secreta","puzzle-arte","que-numero-soy","quien-soy","rosco","rueda-letras","silabario","sopa","tutti"].map(c=>`./assets/${c}/logo.webp`),
  ...["bomba","canta","mimica","puzzle-arte","que-numero-soy","quien-soy","tutti"].map(c=>`./assets/${c}/como.webp`),
  "./assets/tutti/ficha.webp", "./assets/sopa/mascota.webp",
  "./assets/avatars/avatar-01.webp", "./assets/avatars/avatar-02.webp",
  "./assets/logo-inicio.webp", "./assets/decor/mate.webp", "./assets/decor/banderas.webp", "./assets/decor/tagline.webp",
  "./assets/social/tv-familia-icono.webp", "./assets/puzzle-arte/icono.webp", "./assets/mimica/icono.webp",
  "./assets/canta/icono.webp", "./assets/bomba/icono.webp", "./assets/quien-soy/icono.webp", "./assets/que-numero-soy/icono.webp"
];
/* Logos traducidos (inglés/ruso): guardados de antemano para que los juegos abran sin esperar. */
const LOGOS_IDIOMA=["./assets/logos-en/agarrame-un-huevo.webp", "./assets/logos-en/ahorcado.webp", "./assets/logos-en/bomba-v2.webp", "./assets/logos-en/canta-la-cancion.webp","./assets/logos-en/rueda-letras.webp","./assets/logos-en/frases-giro.webp","./assets/logos-en/memoria-giro.webp","./assets/logos-en/cien.webp", "./assets/logos-en/gira-encaja.webp", "./assets/logos-en/impostor.webp","./assets/logos-en/linea-tiempo.webp", "./assets/logos-en/mimica.webp", "./assets/logos-en/palabra-secreta.webp", "./assets/logos-en/palabras-cruzadas.webp", "./assets/logos-en/que-numero-soy.webp", "./assets/logos-en/quien-soy.webp", "./assets/logos-en/rosco-rioplatense.webp", "./assets/logos-en/silabario-rioplatense.webp", "./assets/logos-en/sopa-fugaz.webp", "./assets/logos-en/tutti-frutti.webp", "./assets/logos-en/tutti-stop.webp", "./assets/logos-ru/ahorcado.webp", "./assets/logos-ru/bomba.webp", "./assets/logos-ru/canta-la-cancion-juego.webp", "./assets/logos-ru/canta-la-cancion.webp","./assets/logos-ru/rueda-letras.webp","./assets/logos-ru/frases-giro.webp","./assets/logos-ru/memoria-giro.webp","./assets/logos-ru/cien.webp", "./assets/logos-ru/gira-encaja.webp", "./assets/logos-ru/impostor.webp","./assets/logos-ru/linea-tiempo.webp", "./assets/logos-ru/mimica-juego.webp", "./assets/logos-ru/mimica.webp", "./assets/logos-ru/palabra-secreta-v2.webp", "./assets/logos-ru/palabra-secreta.webp", "./assets/logos-ru/palabras-cruzadas.webp", "./assets/logos-ru/puzzle.webp", "./assets/logos-ru/que-numero-soy.webp", "./assets/logos-ru/quien-soy-juego.webp", "./assets/logos-ru/quien-soy.webp", "./assets/logos-ru/rosco-juego.webp", "./assets/logos-ru/rosco-rioplatense.webp", "./assets/logos-ru/silabario-rioplatense.webp", "./assets/logos-ru/sopa-fugaz.webp", "./assets/logos-ru/tutti-frutti-icono-v2.webp", "./assets/logos-ru/tutti-frutti-v2.webp", "./assets/logos-ru/tutti-frutti.webp", "./logo-agarrame-un-huevo-ru.png"];
APP_SHELL.push(...LOGOS_IDIOMA);
APP_SHELL.push(...EXTENSION_ENTRY_ASSETS,"./sala-tv.js?v=rul1531");
APP_SHELL.push("./numero-voz.css?v=7","./numero-voz-datos.js?v=rio1509","./numero-voz.js?v=nv1571");
APP_SHELL.push('./assets/gira-encaja/observatory-in-the-clouds-v1.mp3','./gira-encaja-preguntas.js?v=2','./linea-tiempo.css?v=5','./linea-tiempo-datos.js?v=usa1488','./linea-tiempo.js?v=rio1509','./assets/linea-tiempo/logo.webp','./gira-encaja.css?v=7','./gira-encaja.js?v=18','./assets/gira-encaja/icono.svg','./assets/gira-encaja/laboratorio-v1.webp');

/* La instalación no compite con la descarga de todos los juegos/medios.
   Cada recurso que se usa se guarda con el fetch normal. */
const CORE_SHELL=["./apple-touch-icon.png","./apple-touch-icon-precomposed.png","./ru-diccionario-publico.js?v=1","./i18n-ru-games.js?v=reloj1505","./international-campaign.js?v=5","./i18n-ru-egg.js?v=6","./i18n-ru-menu.js?v=g1525","./i18n-ru-juegos.js?v=pool1422","./i18n-ru-extra.js?v=amigo1264","./i18n-ru-tele.js?v=reloj1589","./index.html","./manifest.json","./i18n.js?v=logoru1570","./extensiones.js?v=reloj1497","./extensiones.css?v=armado1306","./icono-192.png"];
// El menú tiene UNA sola copia, independiente de ?app=, invitaciones o URL raíz.
// No aceptar una revisión anterior ni activarse con un menú obsoleto.
const MENU_KEY = new URL("index.html", self.registration.scope).href;
const MENU_MIN = Number(CACHE_NAME.match(/gya-cache-v(\d+)/)[1]);
let colaMenu = Promise.resolve();
function revisionMenu(html) {
  const m = /<meta\s+name="gya-web-release"\s+content="v(\d+)[^"]*"\s*\/?\s*>/i.exec(html);
  return m ? Number(m[1]) : 0;
}
async function leerRevisionMenu(r) {
  if (!r || !r.ok) return 0;
  try { return revisionMenu(await r.clone().text()); } catch (_) { return 0; }
}
async function menuGuardado() {
  const c = await caches.open(CACHE_NAME);
  const r = await c.match(MENU_KEY);
  return (await leerRevisionMenu(r)) >= MENU_MIN ? r : null;
}
function guardarMenu(r) {
  // Serializar comparación/escritura: una descarga lenta nunca pisa una más reciente.
  const tarea = colaMenu.catch(()=>{}).then(async ()=>{
    const rev = await leerRevisionMenu(r);
    const c = await caches.open(CACHE_NAME);
    const anterior = await c.match(MENU_KEY);
    const revAnterior = await leerRevisionMenu(anterior);
    if (rev < MENU_MIN || rev < revAnterior)
      return revAnterior >= MENU_MIN ? anterior : null;
    await c.put(MENU_KEY, r.clone());
    return r;
  });
  colaMenu = tarea;
  return tarea;
}
function esMenuPrincipal(req, url) {
  const raiz = new URL("./", self.registration.scope);
  return req.mode === "navigate" && url.origin === raiz.origin &&
    (url.pathname === raiz.pathname || url.pathname === raiz.pathname + "index.html");
}
function responderMenu(e, url) {
  const forzar = url.searchParams.has("gyaActualizar");
  // Se conserva el límite de 3 s únicamente para una copia ya validada.
  // La consulta de actualización manual espera la red; nunca borra partidas.
  const red = fetch(e.request, {cache:"no-store"})
    .then(r=>guardarMenu(r)).catch(()=>null);
  e.waitUntil(red.catch(()=>{}));
  e.respondWith(new Promise(resolve=>{
    let listo=false, timer;
    const dar=r=>{if(!listo&&r){listo=true;clearTimeout(timer);resolve(r);}};
    if(!forzar)timer=setTimeout(()=>menuGuardado().then(dar).catch(()=>{}), ESPERA_RED_MS);
    red.then(async r=>{
      if(r)dar(r);
      else dar(await menuGuardado().catch(()=>null) || Response.error());
    }).catch(()=>dar(Response.error()));
  }));
}

async function guardarCore(){
  const c=await caches.open(CACHE_NAME);
  await Promise.allSettled(CORE_SHELL.map(async path=>{
    const ac=new AbortController(),t=setTimeout(()=>ac.abort(),path==="./index.html"?90000:30000); /* con señal floja el index (1 MB) no llegaba en 8 s y nunca quedaba guardado */
    try{
      // La revisión del menú debe venir de red: no arrastrar el popup retirado de una copia anterior.
      const fuente=path==="./index.html"?"./index.html?gyaCheck="+encodeURIComponent(CACHE_NAME):path;
      const r=await fetch(new Request(fuente,{cache:path==="./index.html"?"no-store":"reload",signal:ac.signal}));
      if(r.ok){
        if(path==="./index.html"){
          await guardarMenu(r);
        } else {
          await c.put(path,r);
        }
      }
    }
    finally{clearTimeout(t);}
  }));
  if(!await menuGuardado())throw new Error("Menú actualizado todavía no disponible; reintentar instalación");
}
self.addEventListener("install",e=>e.waitUntil(guardarCore().then(()=>self.skipWaiting())));

self.addEventListener("activate", (e) => {
  e.waitUntil(
    (async () => {
      const keys = await caches.keys();
      const assets = await caches.open(CACHE_ASSETS);
      const nueva = await caches.open(CACHE_NAME);
      const versionados = new Set(APP_SHELL.filter(p=>/\.(js|css)\?v=/.test(p)).map(p=>new URL(p,self.registration.scope).href));
      for (const k of keys) {
        if (k === CACHE_NAME || k === CACHE_ASSETS) continue;
        // antes de borrar una caché vieja, se pasan sus imágenes/videos a la de assets (así no se bajan de nuevo)
        try {
          const vieja = await caches.open(k);
          for (const req of await vieja.keys()) {
            const u = new URL(req.url);
            if (u.origin === self.location.origin && esArchivoAsset(u) && !(await assets.match(req))) {
              const r = await vieja.match(req);
              if (r && r.status === 200) await assets.put(req, r);
            }else if((versionados.has(req.url)||(u.origin===self.location.origin&&u.searchParams.has("v")&&/\.(?:js|css|html)$/i.test(u.pathname)))&&!(await nueva.match(req))){ /* 15/12/2026: se pasan TODOS los js/css con ?v= (antes solo los de la lista y cada actualización obligaba a bajar de nuevo los juegos: aparecía "Preparando…") */
              const r=await vieja.match(req);if(r&&r.status===200)await nueva.put(req,r);
            }
          }
        } catch (err) {}
        await caches.delete(k);
      }
      await self.clients.claim();
    })()
  );
});

self.addEventListener("fetch", (e) => {
  if (e.request.method !== "GET") return;

  const url = new URL(e.request.url);
  // Solo el menú principal usa la copia canónica; no interferir con diagnóstico.
  if(esMenuPrincipal(e.request,url)&&!url.searchParams.has("gyaCheck")){
    responderMenu(e,url);return;
  }
  // Granja: no reutilizar una copia HTML/JS de la revisión dañada.
  if(url.origin===self.location.origin&&/\/(?:agarrame-un-huevo\.html|egg-premium\.js)$/.test(url.pathname)){
    e.respondWith(fetch(e.request,{cache:"no-store"}).catch(()=>Response.error()));return;
  }
  // Comprobación del administrador: siempre consultar red, nunca una revisión antigua.
  if (url.origin === self.location.origin && (url.searchParams.has("gyaCheck") || url.searchParams.has("gyaActualizar"))) {
    e.respondWith(fetch(e.request, {cache:"no-store"}));
    return;
  }
  /* Los GET de la base de datos deben ir siempre a la red. Antes se
     consideraban "librerías externas" y quedaban guardados en caché:
     el botón de actualizar podía devolver los mismos perfiles y métricas. */
  // IP geolocation is specific to this connection; never reuse a cached country.
  if (url.hostname === "api.country.is") { e.respondWith(fetch(e.request,{cache:"no-store"})); return; }
  if (/\.supabase\.co$/i.test(url.hostname) && url.pathname.startsWith("/rest/v1/")) {
    e.respondWith(fetch(e.request, { cache: "no-store" }));
    return;
  }
  /* 20/12/2026 (Gonzalo: en /tele seguía viendo la versión vieja): las páginas de /tele/ siempre de la red;
     la copia guardada solo si no hay internet (antes, con red lenta, a los 3 s se abría la copia vieja). */
  /* 24/12/2026: lo mismo para las páginas del sitio (blog, juegos, notas, sobre nosotros…): Gonzalo seguía viendo el blog viejo. */
  if(url.origin===self.location.origin&&e.request.mode==="navigate"&&(/\/(?:tele|blog|juegos|notas|en)\//.test(url.pathname)||/\/(?:sobre-nosotros|contacto|privacidad|terminos|politicas)\.html$/.test(url.pathname))){
    e.respondWith(fetch(e.request,{cache:"no-store"}).then(r=>{if(r&&r.ok){const c=r.clone();caches.open(CACHE_NAME).then(k=>k.put(e.request,c)).catch(()=>{});}return r;})
      .catch(()=>caches.open(CACHE_NAME).then(k=>k.match(e.request)).then(c=>c||Response.error())));return;
  }
  // Imágenes y audios también cuentan como "asset" aunque estén en la raíz
  // (los logos de Extensiones: logo-*.svg/.webp/.png). Antes iban por "red
  // primero, sin caché" y cada vez que se abría Extensiones se volvían a
  // bajar todos, por eso tardaban en aparecer.
  const esAssetLocal = url.pathname.includes("/assets/") ||
    (url.origin === self.location.origin && /\.(svg|webp|png|jpe?g|gif|mp3)$/i.test(url.pathname));
  const esLibreriaExterna = url.origin !== self.location.origin;

  // Las imágenes de assets/ Y las librerías/fuentes externas (Google
  // Fonts, mqtt.js, supabase-js desde sus CDN) se sirven de la caché
  // primero: son archivos que casi nunca cambian, no tiene sentido
  // volver a pedirlos por red en CADA apertura del juego. Antes esto
  // pasaba (caían en la regla de abajo, "red primero, sin caché") y
  // sumaba segundos muertos de pantalla en blanco al abrir la app,
  // sobre todo con mala señal. IMPORTANTE: si se reemplaza el
  // CONTENIDO de un archivo ya existente en assets/ (mismo nombre,
  // distinta imagen), hay que subir CACHE_ASSETS (no CACHE_NAME), si no
  // los celulares que ya lo cachearon nunca ven el cambio.
  // Videos (.mp4): el navegador los pide "por partes" (Range) y esas respuestas
  // parciales no se pueden guardar, así que antes se bajaban de nuevo cada vez
  // (pantalla negra en el mapa). Ahora se baja el archivo entero una vez, se
  // guarda, y las partes se sirven desde lo guardado.
  if (url.origin === self.location.origin && /\.mp4$/i.test(url.pathname)) {
    e.respondWith(videoDesdeCache(e.request, url));
    return;
  }

  if (esAssetLocal || esLibreriaExterna) {
    e.respondWith(
      caches.match(e.request).then((cached) => {
        if (cached) return cached;
        return fetch(e.request).then((resp) => {
          if (resp && resp.status === 200 && resp.type !== "opaque") {
            const clone = resp.clone();
            caches.open(esLibreriaExterna || !esArchivoAsset(url) ? CACHE_NAME : CACHE_ASSETS).then((c) => c.put(e.request, clone));
          }
          return resp;
        }).catch(() => cached);
      })
    );
    return;
  }

  // El Duelo se abre en un iframe y su HTML incluye los dibujos del escenario.
  // Estos archivos llevan ?v=; la versión precargada puede abrirse al instante
  // y una versión nueva recibe otra URL cuando se publica.
  const dueloVersionado = url.origin === self.location.origin && url.searchParams.has("v") &&
    /\/(?:duelo-conocimiento\.html|duelo-conocimiento-modos\.js|duelo-conocimiento-entrada\.css|lib\/mqtt\.min\.js)$/.test(url.pathname);
  if (dueloVersionado) {
    e.respondWith(caches.match(e.request).then(cached => cached ||
      fetch(e.request, { cache: "no-store" }).then(async resp => {
        if (resp && resp.status === 200 && resp.type === "basic")
          await caches.open(CACHE_NAME).then(c => c.put(e.request, resp.clone())).catch(() => {});
        return resp;
      }).catch(() => Response.error())
    ));
    return;
  }

  /* 15/12/2026 (Gonzalo: "que los juegos abran de una"): un js/css con ?v= nunca cambia
     de contenido (cada cambio sube el ?v=), así que si ya está guardado se usa al instante.
     Antes esperaba hasta 1,2 s a la red por cada archivo y el juego mostraba "Preparando…". */
  if (url.origin === self.location.origin && url.searchParams.has("v") && /\.(?:js|css)$/i.test(url.pathname)) {
    e.respondWith(caches.match(e.request).then(cached => cached ||
      fetch(e.request, { cache: "no-store" }).then(resp => {
        if (resp && resp.status === 200 && resp.type === "basic") {
          const cl = resp.clone();
          e.waitUntil(caches.open(CACHE_NAME).then(c => c.put(e.request, cl)).catch(() => {}));
        }
        return resp;
      })
    ));
    return;
  }

  // Red primero para todo lo demás (HTML/JS/manifest): siempre trae la
  // versión más nueva del juego cuando hay internet (antes era
  // cache-primero y por eso el celular seguía viendo versiones viejas
  // aunque ya se hubiera subido un arreglo). Si no hay conexión, usa lo
  // cacheado. cache:"no-store" es clave acá: sin esto, el fetch podía
  // resolverse con la caché HTTP propia del navegador (por los headers
  // que manda GitHub Pages) sin ir realmente a la red, y el celular
  // seguía viendo una versión vieja aunque "network-first" pareciera
  // estar andando.
  // Con señal floja (no cortada) la red puede tardar muchísimo y mientras
  // tanto el celular quedaba en la pantalla de Android con el ícono. Si en
  // ESPERA_RED_MS no llegó la respuesta y hay copia guardada, se abre con la
  // copia; la descarga sigue atrás y la versión nueva entra la próxima vez.
  const deCache = async () => {
    const cache=await caches.open(CACHE_NAME);
    const cached=await cache.match(e.request);
    if(cached)return cached;
    // Only the main menu may fall back to index; never replace a game iframe with the menu.
    const root=new URL("./",self.registration.scope);
    if(e.request.mode==="navigate"&&url.origin===root.origin&&(url.pathname===root.pathname||url.pathname===root.pathname+"index.html"))return cache.match("./index.html");
  };
  const esCodigo=url.origin===self.location.origin&&/\.(?:js|css)$/i.test(url.pathname);
  const ac=esCodigo?new AbortController():null;
  const corte=ac?setTimeout(()=>ac.abort(),15000):null;
  const red = fetch(e.request, { cache: "no-store", ...(ac?{signal:ac.signal}:{}) })
    .then((resp) => {
      if (resp && resp.status === 200 && resp.type === "basic") {
        /* 15/12/2026: antes se esperaba a GUARDAR toda la respuesta antes de dársela al
           juego: con internet lento la pantalla quedaba en blanco ~20 s hasta bajar el
           index entero (1 MB). Ahora el juego la recibe y dibuja mientras baja; se guarda atrás. */
        const clone = resp.clone();
        e.waitUntil(caches.open(CACHE_NAME).then((c) => c.put(e.request, clone)).catch(() => {}));
      }
      return resp;
    }).finally(()=>{if(corte)clearTimeout(corte);});
  e.waitUntil(red.catch(() => {}));
  e.respondWith(new Promise((resolve) => {
    let listo = false;
    const dar = (r) => { if (!listo && r) { listo = true; resolve(r); } };
    const timer = setTimeout(() => deCache().then(dar).catch(()=>{}), esCodigo&&url.searchParams.has("v")?1200:ESPERA_RED_MS);
    const respaldo=()=>deCache().catch(()=>null).then(c=>{if(c)dar(c);else dar(Response.error());});
    red.then((r) => { clearTimeout(timer); if(r.ok)dar(r);else deCache().catch(()=>null).then(c=>dar(c||r)); })
      .catch(() => { clearTimeout(timer); void respaldo(); });
  }));
});



async function videoDesdeCache(req, url) {
  const clave = url.origin + url.pathname;
  try {
    const cache = await caches.open(CACHE_ASSETS);
    let entero = await cache.match(clave);
    if (!entero) {
      // Servir directamente los rangos no cacheados: no bloquear iPhone descargando el MP4 entero.
      if(req.headers.has("range"))return fetch(req);
      const r=await fetch(req);
      if(!r||r.status!==200)return r;
      cache.put(clave,r.clone()).catch(()=>{});
      return r;
    }
    const rango = req.headers.get("range");
    if (!rango) return entero;
    const blob = await entero.blob();
    const m = /bytes=(\d*)-(\d*)/.exec(rango) || [];
    const total = blob.size;
    let ini = m[1] ? parseInt(m[1], 10) : 0;
    let fin = m[2] ? parseInt(m[2], 10) : total - 1;
    if (!m[1] && m[2]) { ini = Math.max(0, total - parseInt(m[2], 10)); fin = total - 1; }
    fin = Math.min(fin, total - 1);
    if (ini > fin) return new Response(null, { status: 416, headers: { "Content-Range": "bytes */" + total } });
    return new Response(blob.slice(ini, fin + 1), {
      status: 206,
      headers: {
        "Content-Type": entero.headers.get("Content-Type") || "video/mp4",
        "Content-Range": "bytes " + ini + "-" + fin + "/" + total,
        "Content-Length": String(fin - ini + 1),
        "Accept-Ranges": "bytes"
      }
    });
  } catch (err) {
    return fetch(req);
  }
}

self.addEventListener("message", e => {
  if(e.data?.type==="GYA_VERSION_QUERY" && e.ports?.[0]) e.ports[0].postMessage({cache:CACHE_NAME});
});
