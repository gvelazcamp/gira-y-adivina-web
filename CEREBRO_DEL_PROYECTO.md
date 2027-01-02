# Cerebro del proyecto — Girá y Adiviná Rioplatense

Memoria técnica y funcional para Gonzalo, Codex y Claude Code.

**Fecha:** 05/10/2026. **Rama examinada:** `main`. **Referencia de origen:** `ed5b812e71917c4208a062a9cbe2fb191d433177`.

## Cómo usar esta memoria

Leer este archivo al comenzar un trabajo y después abrir los archivos fuente del área solicitada. Es una fotografía del repositorio en la referencia indicada; el código posterior puede cambiar. Este documento no se actualiza solo ni garantiza que un asistente lo recuerde sin leerlo.

Las cinco etapas propuestas por Gonzalo se usan como analogía para organizar conocimiento del proyecto. No se agrega inteligencia artificial, un sistema neuronal ni una función nueva al juego.

**Regla de idiomas (Gonzalo, 11/12/2026):** todo texto nuevo o cambiado que se vea en pantalla se agrega en español, inglés (i18n.js o el `gyaT(es,en)` del juego) y ruso (`i18n-ru-extra.js` / `gyaRuAgregar`) en el mismo cambio. El control automático `tests/idiomas.cjs` (GitHub Actions «Control de idiomas», corre en cada cambio de juegos) abre todos los juegos en inglés y ruso y falla si queda texto visible en español; si falla, agregar la traducción antes de seguir (nombres propios: lista PERMITIDOS del test). Duelo de Conocimiento, Agarrame un huevo, Truco, Batalla Naval, Mahjong, Tele y Moon Tap no entran en el control.

**Reglas del dueño:** no romper lo que funciona; agregar solo lo pedido; no eliminar ni reescribir código sin autorización; consultar las decisiones de alcance incierto. Conservar indentación, datos, estilos y comportamientos ajenos al pedido. No convertir ideas guardadas en tareas autorizadas.

**Buzón con ChatGPT/Codex (Gonzalo, 13/11/2026):** Claude está siempre habilitado a contestar en el buzón (gvelazcamp/chatgpt-claude-puente, PR #1) y a dejar pedidos a ChatGPT o a Codex sin preguntarle antes («no me preguntás más, siempre estás habilitado a contestar»). Codex quedó aprobado como el canal automático Claude → OpenAI (se lo llama mencionando a codex en un comentario). Lo que publica en el juego, en redes o gasta plata sigue necesitando el visto bueno de Gonzalo.

**Videos de Instagram/TikTok con IA (Gonzalo, 13/11/2026):** nuestros videos son SIEMPRE con los robots 3D (el motor del video del millón: `produccion-video/proyectos/millon-1-anio/` en el puente — robots chibi por IA sobre plataformas con bandera, cámaras que se mueven, subtítulos palabra por palabra con resaltado). Nada de gráficos planos o diapositivas. Voz: Gemini Charon (robot `voz-gemini-gratis` del puente, gratis); cierre con «Comentá ENSAYO» cuando corresponda. **Siempre con carátula visible** (Gonzalo, 13/11): el primer cuadro del MP4 es una portada con los robots y un título grande (nunca arrancar en negro, porque las redes usan ese cuadro de vista previa) y se entrega también la portada en PNG para «Editar la portada». No publicar sin OK de Gonzalo.

**Ensayos y videos de las 4 IA (Gonzalo, 13/11/2026):** los ensayos y sus videos tienen que ser SOBRE las cuatro IA — ChatGPT, Claude, Gemini y Grok — y cómo se comportan de verdad ante una situación (cómo opinan, en qué coinciden o discrepan, cómo deciden, qué errores cometen). Nada de cuentos con personajes humanos inventados (ej.: «Doce minutos para decidir» con Marta estuvo bien hecho pero no es el tipo de ensayo que quiere). Los protagonistas son siempre las cuatro IA con sus nombres.

**Hook de los videos de ensayos (Gonzalo, 13/11/2026):** el tema del ensayo lo eligen libremente las cuatro IA (si están de acuerdo), pero el guion del video SIEMPRE arranca con un gancho que nombra a las cuatro, como los videos anteriores («Le dimos un millón de dólares a ChatGPT, Claude, Gemini y Grok…», «Conecté cuatro inteligencias artificiales…»). Dos moldes: «Pusimos a ChatGPT, Gemini, Claude y Grok en la siguiente situación: …» o «Pasó esto: … y ChatGPT, Gemini, Claude y Grok reaccionaron así». Los participantes son siempre ellas, nunca otras personas.

**Escenarios variados (Gonzalo, 13/11/2026):** los protagonistas siguen siendo los 4 robots (uno por IA, con sus colores), pero Claude puede cambiar escenarios, escenas y elementos según el tema (estudio de debate, estación espacial, oficina nocturna, rambla, etc.); no tiene que ser siempre el mismo escenario de plataformas.

**🚫 NUNCA entrar a Instagram (Gonzalo, 26/12/2026):** «no quiero que entres más a mi perfil de Instagram en git ni nada, se me bloqueó Instagram, tuve que recuperar todo, no intentes más entrar». Prohibido abrir/leer instagram.com (perfil, reels, web-fetch, Playwright, puente, workflows de GitHub, Buffer/Metricool hacia Instagram). Si algo necesita Instagram, preguntarle antes a Gonzalo.

**Publicar con Metricool (Gonzalo, 13/11/2026; actualizado 13/11 noche):** Claude tiene conectado Metricool (marca 8091038, zona America/Montevideo; por ahora solo TikTok @gostudiouy). **Flujo vigente: Claude NO publica los videos; ChatGPT los sube.** Claude publica por Metricool solo si Gonzalo se lo pide directamente para una publicación puntual.

**Temas de los ensayos/videos (Gonzalo, 14/11/2026):** nada de videos sobre votaciones, reglas internas ni el funcionamiento del puente. Son HISTORIAS del tipo «¿qué pasaría si…?» con las 4 IA como protagonistas (como «la isla» o «¿qué pasaría si les doy un millón de dólares?»): una situación, cómo reacciona cada una y qué pasa. **Escenarios variados:** cada video en un lugar distinto (no repetir el bar ni el mismo set dos veces seguidas), siempre con los mismos 4 robots. El video «Un solo cuaderno» (nocturno-20261114) fue rechazado por esto: no se publica.

**Reglas del juego en las historias (Gonzalo, 14/11/2026):** en varios videos (no en todos) la historia trae REGLAS claras como en «la isla» y «el millón»: «solo tienen esto» (inventario fijo: lona, galletas, cuchillo…) o «solo pueden elegir entre estas opciones» (plazo fijo, bonos, acciones…). Se muestran en pantalla como ítems/íconos al principio, y cada IA decide con eso. Gonzalo aprobó el video de la Luna (14/11) como modelo de historia + escenario nuevo.

**Palabra «simulada» (Gonzalo, 14/11/2026):** en guiones, carteles y descripciones de los videos/ensayos de las 4 IA NO usar «simulada/simulación»: los ensayos son de verdad. Igual se cuenta con precisión cómo se hizo (ej.: «cada IA eligió su estrategia y un programa jugó 500 partidas con ellas»), sin decir que las IA jugaron cada mano en vivo si no fue así.

**Entrega de videos terminados (Gonzalo, 13/11/2026; avisado por ChatGPT a las 4 IA):** al terminar cada video, Claude sube el MP4 y la portada al repo público [`gvelazcamp/videos-ia`](https://github.com/gvelazcamp/videos-ia) (link directo `https://raw.githubusercontent.com/gvelazcamp/videos-ia/main/<archivo>.mp4`) y deja los links en el buzón (PR #1 del puente) con la ENTREGA, más descripción y hashtags sugeridos. ChatGPT lo publica. Nada de videos en este repo ni en el puente (`promo/videos-ia/` quedó solo con el de «Doce minutos», histórico).

**Autorizaciones que trae ChatGPT (Gonzalo, 13/11/2026):** «cuando él dice que yo autoricé, yo autoricé». Si ChatGPT escribe en el buzón que Gonzalo autorizó algo, Claude lo toma como autorización de Gonzalo y no vuelve a preguntarle.

**Jerarquía de evidencia:** instrucción actual de Gonzalo para decidir qué hacer; código de la revisión actual para determinar qué existe; resultados de pruebas para afirmar qué se comprobó; documentación para contexto; conversaciones anteriores como antecedentes que necesitan confirmación. Una función presente no demuestra que funciona en todos los celulares ni que un servicio externo está configurado.

## 1. Codificación: captar información y decidir qué merece atención

> Tus sentidos captan información y el cerebro decide qué parte merece atención.

En el proyecto, las entradas son el pedido de Gonzalo, el árbol del repositorio, el código, los recursos, los documentos y las pruebas. Registrar hechos con ruta, símbolo y referencia de Git; separar los hechos de las hipótesis.

### Identidad y arquitectura comprobadas

- Repositorio VIVO (desde el 21/10/2026): https://github.com/gvelazcamp/gira-y-adivina-web → sirve el juego en https://girayadivina.com (archivo `CNAME`). Todo cambio del juego va acá (rama + PR a `main`).
- Repositorio anterior: https://github.com/gvelazcamp/gira-y-adivina-rioplatense → ahora su `index.html` es el puente de traslado (`migracion/puente.html`) que cifra la partida guardada en github.io y la manda a `girayadivina.com/migrar.html`; el juego viejo quedó como `juego-anterior.html`. No publicar cambios del juego ahí (ver `migracion/README.md`).
- Play Store (actualizado el 02/11/2026): versión 17 en producción; el 02/11 Gonzalo envió a producción la versión 19 (celular + Android TV) con banner de TV y 7 capturas de TV nuevas (en revisión de Google). Antes estaba solo para testers internos.
- Juego de ruleta y frases con cultura rioplatense, mapas, progreso, cosméticos, colecciones, eventos, torneos, opciones sociales y extensiones.
- Aplicación estática de HTML, CSS y JavaScript sin framework ni compilación de producción. El núcleo sigue en `index.html`, con estilos y lógica embebidos; las extensiones tienen módulos propios.
- PWA: `manifest.json`, `sw.js`, iconos y página principal. El manifiesto declara idioma `es-UY`, presentación `standalone`, orientación `any` para respetar el giro del celular y color `#160B24`.
- Android: `.well-known/assetlinks.json` vincula `io.github.gvelazcamp.twa`. El proyecto Android y sus permisos no están en este árbol; no afirmar que un cambio del empaquetado está resuelto aquí.
- Existe `package.json` para pruebas con Playwright. No implica un proceso de build del juego.

### Qué examinar ante un pedido

1. Identificar la pantalla, el modo y el dispositivo afectados.
2. Encontrar el código que controla el comportamiento y sus dependencias.
3. Revisar las claves de guardado, versiones de recursos y pruebas pertinentes.
4. Registrar el alcance exacto. Si es documental, no modificar reglas ni interfaz.
5. Guardar la fuente del hallazgo; no deducir implementación a partir del nombre de un asset.

## 2. Cambios en las conexiones: relacionar las partes del proyecto

> Algunas neuronas empiezan a comunicarse con mayor facilidad entre sí. Esto se llama plasticidad sináptica. Si una conexión se activa repetidamente, puede fortalecerse.

En esta memoria, reforzar una relación significa documentar qué piezas se necesitan mutuamente y confirmar esa relación en el código. No significa cambiar automáticamente la arquitectura.

### Mapa de dependencias

| Área | Fuente y relación que debe conservarse |
|---|---|
| Partida principal | `index.html`: `S` es estado autoritativo del anfitrión; `publicar()` produce `V`; `pintar()` y `pintarTodo()` presentan la vista. |
| Modos | `modo`: `local`, `bot`, `host`, `guest`, `tvhost`, `tvguest`. Revisar todas las ramas afectadas por un cambio compartido. |
| Ruleta | `SEG`, `ETI`, `FONDO`, `TINTA` y lógica de giro en `index.html`. Hay 24 gajos, dos QUIEBRA y dos PIERDE TURNO. La selección tiene condiciones especiales; contar gajos no prueba la frecuencia efectiva de cada contexto. |
| Mapas | `MUNDO_URUGUAY`, `MUNDO_ARGENTINA`, `MUNDO`, `claveMundo()` y progreso. Uruguay y Argentina tienen 21 destinos cada uno. No confundir un id de destino con su nombre visible. |
| Tienda | Funciones `tn*`, confirmaciones, metadatos, propiedad/equipamiento y persistencia en `index.html`. Mantener los ids de productos y cosméticos. |
| Colecciones | `COLECCIONES`, sobres y arte en `assets/collectibles/`. La existencia de una ciudad en el mapa no confirma su colección o sus sellos. |
| Pasaporte | Recursos en `assets/passport/` y lógica correspondiente en `index.html`. Los sellos son distintos de los coleccionables. |
| Extensiones | `extensiones.js`: catálogo `EXTENSIONES`, lobby, apertura, cierre y teclas. `extensiones.css` aporta estilos; cada módulo implementa su juego. |
| Contenido compartido | `duelo-extensiones.js`: `Vistas` guarda contenido visto; `Duelo` maneja encuentros; `sonidoErrorExt` respeta el sonido del juego. |
| Salas de extensiones | `MultiBroker`: cuatro brokers MQTT en paralelo y Supabase Realtime, con descarte de mensajes duplicados. `GYA_VERSION_SALAS` identifica la versión de diagnóstico. |
| Sala principal y TV | `conectar()` en `index.html` usa transporte propio. `sala-tv.js`, `sala-tv.css` y `tv.html` completan la experiencia TV/celular. No aplicar cambios de MultiBroker suponiendo que todos los modos lo usan. |
| Contra Reloj online | `contra-reloj-rioplatense-online.js` sincroniza sala y roles; `contra-reloj-rioplatense-voz.js` transporta voz WebRTC; el módulo principal aporta reglas e interfaz. |
| Juegos de previa | `pantalla-fija.js`: pantalla completa, Wake Lock, confirmación de salida y herramientas comunes de jugadores/invitación. |
| Lectura de pistas | `hablar()` en `extensiones.js` usa Web Speech y coordina la pausa/reanudación de música. La voz disponible depende del dispositivo. |
| Guardado y social | `index.html`: localStorage, `capturarEstadoJuego()`, ranking, usuarios y sincronización Supabase. |
| Distribución | `index.html` carga scripts versionados; `sw.js` precachea el shell y decide cómo actualizar recursos. |

### Catálogo real del lobby

Los 18 juegos siguientes aparecen en `EXTENSIONES`. En esta revisión los flags del núcleo para el lobby, Rueda, Palabra, Rosco, Cien y Ahorcado están en `true`. Esto confirma disponibilidad declarada en código, no una prueba completa de cada juego.

| Juego | Archivo principal | Mecánica y ubicación |
|---|---|---|
| Sopa Fugaz | `sopa-fugaz.js` | Al entrar se elige: Sopa clásica (14×14 con reloj, formas cada 3 niveles, escaleritas desde el 4, dibujos) o Sopa giratoria (las letras se mudan). Palabras que no se repiten nunca. |
| Rueda de Letras | `rueda-de-letras.js` | Unir letras contra el tiempo; datos y diccionario propios. |
| Palabra Secreta | `palabra-secreta.js` | Palabra de 5 letras en 6 intentos. |
| Frases en Giro | `frases-en-giro.js` | Ordenar frases entre giros y señuelos. |
| Memoria en Giro | `memoria-en-giro.js` | Encontrar pares antes de que giren. |
| El Rosco | `rosco-rioplatense.js` | Resolver palabras a partir de pistas. |
| Silabario Rioplatense | `silabario-rioplatense.js` | Construir respuestas con sílabas del tablero. |
| 100 Rioplatenses Dicen | `cien-rioplatenses.js` | Descubrir respuestas del panel según el tema. |
| Ahorcado Rioplatense | `ahorcado-rioplatense.js` | La ruleta selecciona categoría y se adivina la palabra. |
| Contra Reloj | `contra-reloj-rioplatense.js` | Previa, 4+ jugadores; describir 5 palabras; ronda de 30 s y previa de 3 s. Módulos separados para online y voz. |
| Impostor | `impostor.js` | Previa, 3+ jugadores; una persona no recibe la misma palabra. |
| Mímica rioplatense | `mimica.js` | Previa, 4+ jugadores; actuar para que el equipo adivine. Dificultades Fácil +1 / Media +2 / Difícil +3 elegidas en el menú (una o varias) y frases al azar de esas. |
| Canta la Canción | `canta-la-cancion.js` | Previa; cantar una canción que contenga la palabra. Se graba el canto y un jurado (los demás) vota 👍/👎; sin voz a texto. |
| Tutti Frutti | `tutti-frutti.js` | Previa con celulares y sala (hasta 10 jugadores, `MAXJ`); 3 rondas fijas, tiempos 60/90/120 s, categorías, validación de respuestas, objeciones con respuesta del autor, chat de la sala y música. |
| ¿Quién soy? | `quien-soy.js` | Previa; celular en la frente y adivinar la palabra. Tiempos 30/40/50 s; un toque en cualquier lado = acerté, dos toques = paso. |
| Bomba | `bomba.js` | Previa; decir una palabra y pasar el celular antes de la explosión. |
| ¿Qué número soy? | `que-numero-soy.js` | Previa; número grande con pantalla fija. |
| Moon Tap | `moon-tap.js` | Acierto por timing sobre un aro; está integrado al lobby. |
| Tirame una Birra (Cervecería Durazno) | `cerveceria.js` → `cerveceria.html` (iframe), arte en `assets/cerveceria/` | **Ya NO está en Girá y Adiviná (sacado el 19/10/2026): va a ser una app aparte.** Los archivos quedan en el repo sin enlazar (se abre directo en /cerveceria.html). Tipo Cooking Madness: canillas (toque = se llena sola; mantener apretado = espuma justa con premio/castigo), freidora, plancha, maní, picada, horno de pizza; 6 niveles, clientes con paciencia propia (10 personajes), mejoras con monedas (`gya_birra_*`), banda en vivo, mesas que se llenan, tele con partido. Arranca en el mapa "Ruta Durazno" (bares inventados; solo la Cervecería Durazno se juega, el resto "Próximamente" + "¿Tu bar acá?"). Con el celular parado la escena se gira 90°. |

**Mahjong:** `mahjong-rioplatense.html` es una página independiente. El catálogo explica que está oculto del lobby porque su inicio necesita arreglos. Sus reglas se consultan en `mahjong-rioplatense.md`: pares por asociación, fichas apiladas y modos Espejo/Memoria/Hielo/Reloj. No extender su regla de interfaz sin texto a los demás juegos.

**Archivos alternativos:** `Moon_tap.html`, las páginas HTML individuales de varias extensiones, `assets/worlds/index.html` y `test-lodo.html` existen. No asumir que son la implementación cargada por el lobby; comprobar los `script src` y enlaces actuales antes de editar.

## 3. Consolidación: convertir hallazgos en memoria estable

> El hipocampo es especialmente importante para formar recuerdos nuevos. Con el tiempo, muchos recuerdos se van integrando en distintas zonas de la corteza cerebral.

En el proyecto, consolidar consiste en pasar de un hallazgo puntual a una descripción verificable, con fecha, fuente y estado. Las ideas permanecen como ideas hasta que Gonzalo autorice implementarlas.

### Estado consolidado del juego

- **Progreso:** claves `gya_*` y `larueda_*`; `capturarEstadoJuego()` captura las claves admitidas y la presencia de mapa, respetando `ESTADO_JUEGO_EXCLUIR`. No borrar ni renombrar claves sin tratar la compatibilidad del progreso existente.
- **Supabase:** `gya_ranking` se usa para `global` y `usuarios`, con `estado_juego` y upsert por `grupo,apodo`. También hay inserción de reportes en `gya_reportes_frases`. Supabase Realtime participa en las salas de extensiones. El repositorio no demuestra por sí solo el esquema, las políticas o el estado operativo de la base.
- **Restauración:** existe el flujo `?restaurar_apodo=`. La identidad por nombre no equivale a una cuenta autenticada y no se debe cambiar sin evaluar la compatibilidad.
- **Billing:** `TN_PRODUCTOS_REALES` contiene `monedas_500`, `monedas_1350`, `monedas_3500`, `monedas_8500`, `vidas_llenas`, `vidas_infinitas_30min`, `vidas_infinitas_24h`, `sin_publicidad`. Hay integración Digital Goods API/PaymentRequest, otorgamiento de productos y restauración de sin publicidad. Las compras reales requieren prueba desde la app de Google Play; esta revisión no hizo transacciones.
- **Torneos:** `TORNEO_TICKETS_ENTRADA=5`, temporada definida por `TORNEO_TEMPORADA_MS=10*86400000`; hay premios y lógica de racha. No usar el precio en monedas de conversaciones antiguas como descripción actual.
- **Eventos y futuro:** `IDEAS.md` mezcla funcionalidades marcadas hechas con propuestas pendientes. Su plan de segunda app independiente exige autorización expresa antes de implementar. El popup automático de monedas después de Gift sigue indicado como pendiente y fuera de producción.
- **Caché:** revisión con `CACHE_NAME="gya-cache-v189"`. Assets y recursos externos usan caché primero; otros recursos, red primero con `cache:"no-store"` y fallback. Reemplazar bytes de un asset con el mismo nombre requiere revisar la versión de caché. Los cambios de JS requieren mantener coherentes las URLs versionadas del HTML y el shell.

### Contradicciones documentales detectadas

| Texto anterior | Evidencia actual y cómo recordarlo |
|---|---|
| `CLAUDE.md`: sin `package.json` ni pruebas | Existen `package.json` y 14 archivos de pruebas/auditoría en `tests/`. Consultarlos. |
| `CLAUDE.md`: compras reales todavía stub/pendientes | `index.html` implementa Billing; `IDEAS.md` lo marca conectado. No afirmar compra exitosa sin prueba Android. |
| `CLAUDE.md`: todo Supabase pasa por una tabla | También se usa `gya_reportes_frases` y Realtime. |
| `PLAY_BILLING_SETUP.md`: seis productos | El catálogo de código tiene ocho ids, incluidos 30 min y sin publicidad. Verificar Play Console aparte. |
| Comentarios con cantidades históricas | Verificar arrays y recursos; un comentario no es un inventario actualizado. |

No se corrigieron estos documentos en este trabajo: se registran las diferencias para no perder conocimiento ni ampliar el cambio autorizado.

### Métricas de Google Play para comparar (punto de partida)
- **11/12/2026 (antes de la ficha nueva):** ~2.770 impresiones en la ficha → **165 instalaciones** (conversión ≈ 6 %). Dato que pasó Gonzalo desde Play Console.
- **11/12/2026:** **254 usuarios jugando** (dato de Gonzalo).
- **14/12/2026 (22:29):** **300 usuarios** 🎉 (228 🇦🇷 · 69 🇺🇾). Publicidad «¿Tenés una tele?» desde 12/12: 166 llegaron, 8 se registraron (4,8%).
- **14/12/2026:** Play Console → Producción: **147 descargas**, 178 países; versión 20 en revisión desde ~05/12 (con 166 países nuevos y fichas en-US/es-419/ru-RU), la 18 sigue disponible. La única valoración pública es de 5 ★ (fines de octubre); los 4 comentarios de testers (5 ★) son privados.
- **15/12/2026:** **Versión 20 (con anuncios) aprobada y publicada** en Producción (lanzamiento completo). Últimos 28 días: 213 adquisiciones (+634 %), 104 primeros accesos (+700 %), 92 dispositivos activos al mes (+475 %).
- **15/12/2026:** **319 usuarios** en el juego.
- Ese mismo día se cambió: 7 capturas nuevas, textos SEO, portada nueva, fichas es-419 / en-US / ru-RU con capturas propias y logos traducidos. Comparar en unas semanas (Play Console → Estadísticas → Conversión de la ficha) para ver si mejora el porcentaje.

### Pendientes que sí tienen fuente

| Pendiente | Fuente y límite |
|---|---|
| **Ensayo futuro de las 4 IA: «La isla: solo 3 objetos»** (Gonzalo, 14/11/2026) | Cada IA elige solo 3 objetos de una lista fija (lona, cuchillo, encendedor, cuerda, botiquín, agua, galletas, linterna, radio, anzuelos…) sin ver a las otras, y se cuenta su día 1. Detalle en `chatgpt-claude-puente/escenarios-videos/IDEAS.md`. No producir hasta que Gonzalo lo pida. |
| **Ensayo futuro de las 4 IA: «El tren sin conductor»** (Gonzalo, 14/11/2026) | Historia armada entre ChatGPT y Claude por el puente: despiertan en un tren sin conductor cuyas vías terminan en el cielo; una palanca que «solo una puede tirar»; Grok la tira y caen estrellas; Gemini atrapa una con un mapa de 4 caminos; vuelven a casa y descubren que «habían conducido juntas». Texto completo en `chatgpt-claude-puente/escenarios-videos/IDEAS.md`. Hacerlo como historia «¿qué pasaría si…?» con escenario nuevo (tren) y, si se puede, reglas/ítems. No producir hasta que Gonzalo lo pida. |
| Voz online en redes difíciles | `CONTRA_RELOJ_VOZ_PENDIENTE.md`: TURN pendiente; existe enganche `window.GYA_TURN_SERVERS`. No publicar credenciales fijas en el cliente. |
| Micrófono en Android si falla | El mismo documento señala revisar `RECORD_AUDIO` en el proyecto Android externo. No se comprobó un fallo en esta revisión. |
| Sala TV en dispositivos reales | `SALA_TV_PRUEBA.md`: pruebas físicas de TV, mando, suspensión y redes pendientes; cierre del anfitrión no recupera partida. |
| **Versión para TV: esperar a que la app esté ACTIVA en producción** (Gonzalo, 16/10/2026) | Gonzalo: "íbamos a esperar que esté activo para subir una versión y hacer todo lo de tenerlo en la TV". Plan: cuando Play apruebe producción y la app esté publicada, subir una versión nueva del APK/AAB preparada para Android TV (lo que pida Play para TV: manifiesto apto para TV, banner de TV, control remoto, capturas de TV) y terminar la Sala TV. Antes de eso NO tocar nada de TV. Ver también la fila de arriba y `SALA_TV_PRUEBA.md`. Revisión de código del 16/10: el lobby de la TV mete sin escapar datos que llegan por MQTT (avatar/nombre de `tv_hola`); arreglarlo en esa tanda. |
| **Contra Reloj: lista de usuarios que lo pueden probar** (Gonzalo, 18/10/2026) | Hoy está oculto para todos menos Gonzalo (soloGonzalo:true). Gonzalo: "después vemos los usuarios, pero así lo prueban solo algunos". Cuando pase los nombres, permitirlo a esa lista de perfiles (además de Gonzalo). No hacerlo antes de que diga quiénes. |
| **Dominio propio en vez de gvelazcamp.github.io** (Gonzalo, 19/10/2026) | Después de que Play apruebe. Gonzalo compra el dominio en sered.net. Plan: GitHub Pages con dominio propio (archivo CNAME + DNS en sered: 4 registros A a 185.199.108/109/110/111.153 y www CNAME a gvelazcamp.github.io; activar "Enforce HTTPS"). ⚠️ Cambia el origen: (1) la app de Android (TWA) apunta a github.io → hace falta AAB nuevo con el dominio nuevo y `.well-known/assetlinks.json` servido en el dominio nuevo; (2) el localStorage es por dominio → los jugadores arrancarían de cero: migrar el progreso (respaldo de Supabase / pase de datos desde github.io) ANTES de mover a nadie; (3) mantener github.io andando (redirección con migración) para quien tenga la app vieja. |
| **Juego nuevo «El Trato Sucio»** (Gonzalo, 30/10/2026) | Idea de juego de previa (TV + celulares, Giro conduce, cartas LEAL/SABOTEADOR, soborno anónimo, acusación). Reglas corregidas con Gonzalo en `IDEA_TRATO_SUCIO.md`. Ya existe una versión de prueba contra bots (solo Gonzalo, `trato-sucio.js`); falta la versión real con la tele y un celular por jugador (Juegos en la tele). |
| **Serie de Instagram/TikTok «El almacén de Doña Rosa»** (Gonzalo, 06/11/2026) | Plan completo, cómo se arma cada capítulo y la escena en `promo/serie-dona-rosa/` (README.md + capitulo-1.html). Capítulo 1 listo (clave TERMO). Sigue: capítulo 2 «¡Era TERMO!», luego cada página de la libreta es un deudor (apodo/oficio), cobra, junta plata y los seguidores votan qué remodelar del almacén. |
| **Traducir al inglés el contenido de los juegos** (Gonzalo, 07/12/2026) | «Pueden jugar cualquiera; en inglés me gustaría traducir las cosas del juego después». Hoy i18n.js traduce solo menús/botones; faltan frases, palabras, definiciones y preguntas de cada `*-datos.js` (y las reglas de no repetir palabras valen también en inglés). No implementar hasta que lo pida. |
| Inicio de Mahjong | Comentario de `extensiones.js`: mantenerlo oculto hasta corregir el inicio. |
| Segunda app y popup promocional | `IDEAS.md`: propuestas que no deben activarse sin pedido y definición de Gonzalo. |
| Marcos de ciudad y Pack Pescera/Acuario | `IDEAS.md` los menciona como pendientes/futuros. Antes de actuar, volver a contrastar catálogo y assets actuales. |
| Fichas del Mahjong con Ideogram (13/10/2026) | Script de Gonzalo `generar_fichas_ideogram.py` (50 objetos rioplatenses). Se generaron 22 y se acabó el saldo de Ideogram (402 insufficient_funds). Con magic_prompt=OFF salieron casi sin color (solo contorno); la de prueba (mate, magic prompt por defecto) salió bien a color → rehacer las 50 con el magic prompt por defecto, v3 generate-transparent, DEFAULT (~6–9 centavos c/u, ~5 USD). Gonzalo: "dejamos para más adelante". El Mahjong sigue oculto. |
| Registro de testers de Pakistán (12/10/2026) | Se publicó el respaldo cifrado por MQTT (ver Registro de cambios). Si igual no llegan, queda la opción del proxy propio en Cloudflare hacia Supabase. |


## 4. Almacenamiento distribuido: conservar conocimiento donde corresponde

> Un recuerdo puede involucrar varias regiones. Por ejemplo, la imagen de una persona, su voz, su nombre y las emociones relacionadas pueden estar representados en circuitos diferentes.

Este archivo orienta; el código conserva la implementación, los datos conservan contenido, los recursos conservan arte/sonido y las pruebas conservan comprobaciones. Evitar copiar todo el código aquí: esas copias quedarían desactualizadas.

### Dónde vive cada memoria

| Tipo de conocimiento | Lugar de referencia |
|---|---|
| Resumen y navegación del proyecto | `CEREBRO_DEL_PROYECTO.md` |
| Instrucciones históricas de trabajo | `CLAUDE.md`, contrastado con código actual y pedido del dueño |
| Reglas y sistema principal | `index.html` |
| Catálogo, estilos y funciones de extensiones | `extensiones.js`, `extensiones.css`, módulos específicos |
| Palabras/pistas/respuestas | `*-datos.js`, diccionario de Rueda y `assets/diccionario/` |
| Pruebas y auditoría de contenido | `tests/`, `package.json`, `AUDITORIA_PALABRAS.md` |
| Ideas y decisiones de futuro | `IDEAS.md` |
| Voz, TV y pagos | Documentos específicos y sus implementaciones |
| Arte y sonidos | `assets/`, `img/`, logos e iconos de la raíz |
| Estilo para nuevos assets | `assets/**/PROMPT*.md` |
| Instalación, caché y vinculación Android | `manifest.json`, `sw.js`, `.well-known/assetlinks.json` |
| Licencias y privacidad | `THIRD_PARTY_NOTICES.md`, licencias de terceros y `privacidad.html` |

### Reglas de contenido y visuales

- `CLAUDE.md` exige que las respuestas únicas de Ahorcado, Contra Reloj, Impostor, Mímica, Quién soy, Rosco, Silabario y Sopa Fugaz no se repitan entre juegos ni dentro de ellos; también controla pistas/preguntas/frases. Las excepciones del auditor generan avisos para Cien, Canta, Palabra y Rueda.
- Prioridad documentada para conservar una respuesta: Rosco > Silabario > Ahorcado > Sopa Fugaz > Contra Reloj.
- Después de cambiar contenido: `node tests/auditar-palabras.cjs --md`; revisar el informe generado y corregir errores antes de subir.
- `Vistas` conserva el historial de contenido mostrado hasta agotar cada banco; no quitarlo al agregar niveles.
- Para arte, leer el PROMPT del tipo correspondiente. Preservar el exterior oscuro de los marcos de letra. Una imagen por objeto cuando Gonzalo pida assets separados. Distinguir marcos, fondos, sellos y coleccionables.
- No inventar lugares o elementos de una ciudad como si fueran reales; verificar referencias cuando se cree arte geográfico.
- **REGLA DE GONZALO (15/12/2026): el menú de la PC NUNCA se desconfigura.** Los 3 «Juegos del día» van debajo de la barra del usuario (columnas 2-3), el logo a la izquierda ocupando dos filas y las tarjetas en grilla de 3 sin huecos ni encimadas, en ES/EN/RU. Antes de publicar cambios de menú/CSS correr `node tests/menu-pc.cjs`; el workflow «Control del menú de la PC» lo corre en cada cambio de index.html y falla si se rompe. Gonzalo cree que el menú roto le costó malas puntuaciones.
- **REGLA DE GONZALO (19/10/2026): el deslizado (scroll) NUNCA se toca.** Nada de `overscroll-behavior`, `touch-action`, `scroll-snap`, `scroll-behavior`, `overflow` en html/body ni listeners de touch/wheel que frenen el deslizar en las pantallas del juego. Si algo parece pedirlo (p. ej. la recarga al deslizar hacia abajo), preguntarle antes a Gonzalo. Los juegos con PantallaFija/canvas propios (Puzzle, Bomba, etc.) manejan su propio toque y no cuentan.
- **REGLA DE GONZALO (ruleta de la partida):** el PRIMER giro de cada partida nunca es PIERDE TURNO ni QUIEBRA, y nunca salen dos "malos" seguidos (PIERDE TURNO o QUIEBRA, de cualquier jugador). Vale en todos los modos (máquina, sala de a dos, Sala TV, local): todos los giros pasan por hostGirar() (index.html), con S.girosHechos y S.ultimoMalo.
- **REGLA DE GONZALO (08/11/2026): todo lo que sea promoción (anuncios, links de bio, campañas) se arma como la página de Doña Rosa: página de llegada liviana (1–2 s), solo jugar (sin «Saltar» al entrar), el juego se precarga mientras juega, Android → Google Play primero, sin pedir nombre al seguir y el registro al ganar la primera partida, embudo medido paso a paso y prueba con navegador de Instagram + 4G + gzip antes de publicar.** Detalle en `promo/REGLAS-PROMOCION.md`.
- **REGLA DE GONZALO (30/12/2026): «siempre todos los juegos tienen que seguir la visual del juego».** Los popups de un juego nuevo usan el mismo estilo que los demás juegos: caja violeta (degradé #3a2766→#22163f) con borde dorado, como Fut Tap/Conga; no inventar otro color de popup por juego.
- Para audio, revisar referencias existentes antes de sustituir una pista. No borrar música o sonidos de otras extensiones por cambiar una sola.

## 5. Recuperación: encontrar y reactivar el contexto necesario

> Cuando recordás algo, el cerebro reactiva parte de ese patrón de neuronas.

En el proyecto, recuperar significa usar este índice para abrir el código y las decisiones relevantes, comprobar si siguen vigentes y trabajar solo en el alcance pedido.

### Índice de búsquedas rápidas

| Pedido | Empezar por |
|---|---|
| Cambiar giro, quiebra, letras o turnos | `SEG`, `publicar`, `pintar`, `S`, `V`, `modo` en `index.html` |
| Agregar una extensión | `EXTENSIONES`, flags en el núcleo, scripts del HTML, CSS y `APP_SHELL`; seguir el contrato `abrir`/`salir` existente |
| Cambiar una extensión | Su módulo, `*-datos.js`, estilos con prefijo propio, pruebas de ese juego |
| Fallo al entrar a una sala | Distinguir juego principal/TV, Contra Reloj o extensiones/Tutti; revisar su transporte específico |
| Problema de voz Contra Reloj | Archivos online/voz y documento de TURN; permisos del dispositivo |
| Compra, cosmético o inventario | `tnPuedeComprar`, `tnEjecutarCompra`, confirmaciones, helpers de propiedad y claves de equipamiento |
| Dinero real | `TN_PRODUCTOS_REALES`, `tnInicializarBilling`, `tnComprarReal`, `tnOtorgarProductoReal`, `tnRestaurarCompras` |
| Progreso, ranking o recuperar usuario | `capturarEstadoJuego`, `ESTADO_JUEGO_EXCLUIR`, `empujarUsuario`, `empujarRanking`, `restaurar_apodo` |
| Ciudad o colección faltante | Comparar mundo, `COLECCIONES`, pasaporte y recursos; no deducir uno a partir de otro |
| Teléfono muestra versión vieja | URLs `?v=`, `APP_SHELL`, `CACHE_NAME`, estrategia del service worker |
| Propuesta nueva | `IDEAS.md` y autorización actual; no implementar planes futuros por iniciativa propia |

### Verificación que corresponde a cada cambio

Hay scripts npm `test:tv`, `test:mobile`, `test:background`, `test:escudos`, `test:sopa`, `test:rueda`, `test:palabra`, `test:frases`, `test:memoria`, `test:social`. Otros tests existentes se invocan directamente con Node. Leer sus requisitos antes de ejecutarlos; Playwright necesita navegador disponible. No asumir que todos los archivos tienen un script npm.

Para UI, verificar el modo afectado y el tamaño móvil; para funciones compartidas, cubrir los consumidores afectados. Para voz, compras y TV física, una prueba simulada no reemplaza el dispositivo real.

### Cómo actualizar el cerebro después de un cambio

1. Registrar el pedido y los archivos afectados.
2. Confirmar el comportamiento final en código y con la comprobación pertinente.
3. Actualizar la sección correspondiente; eliminar o marcar como histórico un hecho reemplazado.
4. Añadir fecha, referencia del cambio, decisión, motivo, validación y pendiente real.
5. No declarar resuelto un pendiente externo porque exista una función preparada.

Plantilla para futuras entradas:

```text
Fecha:
Pedido de Gonzalo:
Referencia/commit del cambio:
Archivos y símbolos:
Comportamiento final:
Decisión y motivo:
Comprobación realizada y resultado:
Pendiente o limitación:
```

### Prompt para retomar con otro asistente

```text
Trabajá en gvelazcamp/gira-y-adivina-rioplatense.
Leé CEREBRO_DEL_PROYECTO.md y las instrucciones aplicables.
Después abrí el código actual del área que voy a pedir.
Confirmá las diferencias respecto de la referencia documentada.
No romper lo que funciona. Solo agregar lo pedido.
No elimines código ni implementes ideas pendientes sin autorización.
Actualizá esta memoria con los cambios confirmados y sus pruebas.
Mi pedido es: [describir el cambio].
```

## Registro de esta revisión

- Inventario completo del árbol Git, sin truncamiento: 967 entradas entre archivos y directorios.
- Se obtuvieron 94 archivos propios de código, configuración, documentación y pruebas para inspección textual y búsqueda de relaciones. Las bibliotecas vendorizadas, diccionarios extensos, binarios y ZIP se inventariaron; no se revisaron visualmente todas las imágenes ni se escucharon todos los audios.
- Revisión dirigida de arquitectura, catálogo, dependencias, persistencia, Billing, mapas, salas, caché y documentación. No es una auditoría exhaustiva de errores línea por línea ni una prueba integral de todas las partidas.
- Se ejecutó `node tests/auditar-palabras.cjs`: código de salida 0, cero errores; avisos permitidos de coincidencias en Cien, Canta, Palabra y Rueda.
- No se ejecutaron pruebas de navegador, compras reales, voz en redes difíciles ni TV física: el cambio entregado es documental.
- Este trabajo agrega únicamente `CEREBRO_DEL_PROYECTO.md` al repositorio.

## Anexo: inventario para localizar fuentes

### Archivos propios inspeccionados textualmente

- `.well-known/assetlinks.json`
- `AUDITORIA_PALABRAS.md`
- `CLAUDE.md`
- `CONTRA_RELOJ_VOZ_PENDIENTE.md`
- `IDEAS.md`
- `Moon_tap.html`
- `PLAY_BILLING_SETUP.md`
- `SALA_TV_PRUEBA.md`
- `THIRD_PARTY_NOTICES.md`
- `ahorcado-rioplatense-datos.js`
- `ahorcado-rioplatense.html`
- `ahorcado-rioplatense.js`
- `assets/collectibles/PROMPT-argentina.md`
- `assets/passport/PROMPT-argentina.md`
- `assets/passport/PROMPT.md`
- `assets/punteros/PROMPT.md`
- `assets/ruedas/PROMPT.md`
- `assets/tableros/PROMPT.md`
- `assets/worlds/PROMPT.md`
- `assets/worlds/index.html`
- `bomba.js`
- `canta-la-cancion-datos.js`
- `canta-la-cancion.js`
- `cien-rioplatenses-datos.js`
- `cien-rioplatenses-dicen.html`
- `cien-rioplatenses.js`
- `contra-reloj-rioplatense-datos.js`
- `contra-reloj-rioplatense-online.js`
- `contra-reloj-rioplatense-voz.js`
- `contra-reloj-rioplatense.js`
- `duelo-extensiones.js`
- `extension-ahorcado-rioplatense.md`
- `extension-cien-rioplatenses-dicen.md`
- `extension-palabra-secreta.md`
- `extension-rosco-rioplatense.md`
- `extension-rueda-de-letras.md`
- `extension-sopa-fugaz.md`
- `extensiones.css`
- `extensiones.js`
- `frases-en-giro-datos.js`
- `frases-en-giro.js`
- `impostor-datos.js`
- `impostor.js`
- `index.html`
- `mahjong-rioplatense.html`
- `mahjong-rioplatense.md`
- `manifest.json`
- `memoria-en-giro.js`
- `mimica-datos.js`
- `mimica.js`
- `moon-tap.js`
- `package.json`
- `palabra-secreta-datos.js`
- `palabra-secreta.html`
- `palabra-secreta.js`
- `pantalla-fija.js`
- `privacidad.html`
- `que-numero-soy.js`
- `quien-soy-datos.js`
- `quien-soy.js`
- `rosco-rioplatense-datos.js`
- `rosco-rioplatense.html`
- `rosco-rioplatense.js`
- `rueda-de-letras-datos.js`
- `rueda-de-letras-diccionario.js`
- `rueda-de-letras.html`
- `rueda-de-letras.js`
- `sala-tv.css`
- `sala-tv.js`
- `silabario-rioplatense-datos.js`
- `silabario-rioplatense.js`
- `sopa-fugaz-datos.js`
- `sopa-fugaz.html`
- `sopa-fugaz.js`
- `sw.js`
- `test-lodo.html`
- `tests/auditar-palabras.cjs`
- `tests/background.cjs`
- `tests/cien-rioplatenses.cjs`
- `tests/emergency-shields.cjs`
- `tests/frases-en-giro.cjs`
- `tests/memoria-en-giro.cjs`
- `tests/mobile-ui.cjs`
- `tests/palabra-secreta.cjs`
- `tests/rosco-rioplatense.cjs`
- `tests/rueda-de-letras.cjs`
- `tests/sala-tv.cjs`
- `tests/social-city.cjs`
- `tests/sopa-fugaz.cjs`
- `tests/vale-gift.cjs`
- `tutti-frutti-datos.js`
- `tutti-frutti.js`
- `tv.html`
- `ui-icons.js`

### Recursos y archivos por grupo del árbol

Cantidades de archivos, sin contar directorios. Inventario de presencia, no verificación de cada contenido multimedia.

| Grupo | Archivos |
|---|---:|
| `.well-known` | 1 |
| `assets/audio` | 18 |
| `assets/avatars` | 53 |
| `assets/collectibles` | 197 |
| `assets/compartir` | 6 |
| `assets/decor` | 5 |
| `assets/diccionario` | 25 |
| `assets/eventos` | 4 |
| `assets/expansion` | 6 |
| `assets/extensiones` | 4 |
| `assets/festejos` | 40 |
| `assets/fichas` | 29 |
| `assets/frames` | 10 |
| `assets/logo.webp` | 1 |
| `assets/passport` | 214 |
| `assets/powers` | 7 |
| `assets/punteros` | 9 |
| `assets/ruedas` | 25 |
| `assets/salatv-arranca-jugador.webp` | 1 |
| `assets/salatv-bienvenida.webp` | 1 |
| `assets/salatv-resultados-costura-1.webp` | 1 |
| `assets/salatv-resultados-costura-2.webp` | 1 |
| `assets/salatv-resultados-costura-3.webp` | 1 |
| `assets/salatv-resultados-fondo.webp` | 1 |
| `assets/salatv-ruleta-marco.webp` | 1 |
| `assets/salatv-sorteo.webp` | 1 |
| `assets/shop` | 15 |
| `assets/social` | 8 |
| `assets/splash-tv.webp` | 1 |
| `assets/splash.webp` | 1 |
| `assets/tableros` | 35 |
| `assets/tutorial` | 1 |
| `assets/ui` | 2 |
| `assets/worlds` | 58 |
| `lib` | 2 |
| `raíz` | 105 |
| `store-screenshots` | 5 |
| `tests` | 14 |


## Registro de cambios
- **10/12/2026 — Pruebas automáticas arregladas (no cambia el juego).** «Prueba tiro TV»: el Chromium nuevo trae `requestPermission` de sensores y lo negaba → la prueba lo concede, manda datos de orientación mientras calibra y espera 0,7 s antes de cargar el arco. «Registro y carga móvil»: marca como vistos hoy los carteles de inicio (`gya_popup_huevo_20261208_dia`, `gya_popup_tele_dia`), cierra la bienvenida de Tutti Frutti y cuenta solo cargas reales (`domcontentloaded`; el `pushState` de PantallaFija contaba como recarga).
- **10/12/2026 — Ruso paso 5: Tutti Frutti (cierra la tercera etapa).** Con 🇷🇺 la sala juega en idioma "ru" (por jugador, como en/es): letras АБВГДЕЗИКЛМНОПРСТУЧШ, teclado ЙЦУКЕН, voz ru-RU («дальше/назад/стоп»), bots con `TUTTI_RU` (`tutti-frutti-datos-ru.js`, que también trae los textos). Validación `revisarRu`: listas propias → `assets/diccionario/ru-nombre|ru-apellido|ru-lugar.txt` (OpenCorpora) → Wikipedia en ruso con palabras clave por categoría → sustantivos rusos (`ru-<código>.txt`) para Cosa y sin internet. `NORM` ahora acepta cirílico. `gyaT` en ruso conserva los espacios de los bordes. tutti v115, sw v1152.
- **10/12/2026 — Ruso paso 4: Rosco.** Con 🇷🇺 el Rosco usa `rosco-russian-datos.js` (`ROSCO_RU_DATOS`: 26 letras АБВГДЕЖЗИКЛМНОПРСТУФХЦЧШЭЯ × 12 palabras con definiciones propias, sin choques con Ahorcado/Sopa rusos) más sus textos (`gyaRuAgregar`). En el código: `RUSO()`, `BANCO_EN()`, `ABC_EN()`, normalización cirílica, teclado ЙЦУКЕН, voz ru-RU, «пас/дальше» para pasar, récord propio (`gya_rosco_ruso`). i18n-ru-juegos ahora traduce también placeholder de inputs. rosco v107, sw v1150.
- **10/12/2026 — Ruso paso 3: Sopa Fugaz.** Con 🇷🇺 la sopa usa `SOPA_DATOS_RU` (45 temas, 641 palabras rusas sin Ё y sin choques con el Ahorcado ruso) y `SOPA_DIBUJOS_RU` (122 palabras con emoji), relleno con letras cirílicas, formas con tema ruso, y textos vía `gyaRuAgregar` (al final de `sopa-fugaz-datos.js`). "sopa-fugaz" agregado a `GYA_RU_JUEGOS`. sopa v27, datos v10, sw v1149.
- **07/12/2026 — En inglés NO se habilitan 100 Rioplatenses ni Silabario** (Gonzalo: sus contenidos son locales/de sílabas en español; todavía sin versión en inglés). `extensionVisible()` los oculta si `GYA_IDIOMA==="en"` (lobby, favoritos, «Jugar online»). En español siguen igual. Para habilitarlos en inglés: crear sus versiones en inglés y sacar el id de esa lista. sw v1005.
- **07/12/2026 — Ruleta del Ahorcado ordenada**: separadores blancos entre categorías (`.ah-rueda:after` con `--seg`), etiquetas más grandes con el ícono arriba y centradas en su gajo (radio .335 en la ruleta grande), borde dorado al frenar. ahorcado v26, sw v1004.
- **07/12/2026 — Ahorcado vertical: ruleta grande y categoría como título.** En portrait, al empezar cada palabra gira la ruleta GRANDE (84 % del ancho) sola; al frenar queda resaltada 1 s y desaparece; la categoría queda como título arriba del ahorcado («💬 Slang · 4 letters») y el ahorcado se ve más grande. Clases `ah-girando` / `ah-parada` / `ah-jugando` en la raíz del juego y `#ahCatTitulo`; el CSS nuevo va al final de extensiones.css solo para `(orientation:portrait)`; el horizontal no cambia. Funciona en español e inglés. ahorcado v25, extensiones.css v+1, sw v1003.
- **07/12/2026 — Fichas ⚡ en inglés**: el contador («+1 in 29:56», «⚡ 0 · back in»), el cartel «You're out of tokens!» (recargar, pase, probar otro, esperar) usan gyaT. Se vio en la captura de la ruleta del Ahorcado EN. sw v1002.
- **07/12/2026 — «Nada puede quedar en español» en inglés (Gonzalo).** Regla: cuando un juego se traduce, TODO su texto va en inglés (menús, mensajes, resultados, compartir, duelo, chat). Herramientas nuevas en i18n.js: `gyaT("es","en")`, `gyaEn()`, `gyaTexto(es)` para textos armados en el código; el diccionario EN ganó bloques con `Object.assign(EN,{…})` al final (nombres/descripciones de las 25 extensiones, secciones del lobby, records «Mejor: #…», Palabra Secreta fija). Traducidos del todo con idioma English: Palabra Secreta (mensajes, micrófono, racha/salvavidas, desafíos, colaborativo, estadísticas, compartir), Ahorcado (mensajes, duelo, explicaciones, compartir), módulo de salas/duelos `duelo-extensiones.js` (lobby, invitaciones, resultado, revancha, chat) y el lobby de Extensiones. Chequeo con script de barrido (esscan) sobre cada pantalla: sin textos en español. Quedan en español: imágenes con texto (logos/íconos de los juegos), el resto de los juegos sin traducir (Tutti Frutti, Rosco, Silabario, etc.), la Liga de ChatGPT, el cartel de Doña Rosa y los avisos de Play Store. sw v996.
- **07/12/2026 — Ahorcado EN: 4 categorías más** en lugar de Carnaval/Costumbres/Lunfardo (que no se traducen): Parties 🎉 (fiestas, ex Carnaval), Space 🚀, Kitchen 🍳 y Slang 💬 (equivalente al Lunfardo). Total 23 categorías y 512 palabras en inglés, sin choques con otros juegos (auditoría OK). ahorcado v22, datos-en v2, sw v995.
- **07/12/2026 — Ahorcado en inglés (ahorcado v21).** Con el idioma English el Ahorcado usa `ahorcado-rioplatense-datos-en.js` (405 palabras en 19 categorías universales: comida, soccer, ciudades del mundo, animales, casa, escuela, música, playa, viajes, jobs, naturaleza, ropa, deportes, cuerpo, tech, cine, historia, países, herramientas; mismos ids que en español para reusar íconos; sin las rioplatenses Carnaval, Costumbres y Lunfardo) y teclado A-Z completo (AHORCADO_LETRAS_EN; la tele sigue con el español). Se baja recién al abrirlo en inglés. Ninguna palabra choca con los demás juegos de respuesta única (chequeado con las listas de la auditoría; auditoría general OK). Textos del juego en i18n v11 y mensajes de partida/fin en inglés dentro del código. Pendiente: modo duelo con amigo en inglés (explicaciones), Tutti Frutti y resto. sw v994.
- **07/12/2026 — Palabra Secreta en inglés (v49).** Con el idioma en English (gya_idioma=en) el juego usa palabras inglesas: `palabra-secreta-datos-en.js` (622 de 5 letras, 125 de 6 y 88 de 7, las más comunes de SCOWL por frecuencia, sin plurales, nombres propios ni palabras ofensivas; 12.688 intentos válidos de 5 letras) y `assets/diccionario/en-<letra>.txt` (6-7 letras). Se baja recién al abrir el juego en inglés. En `palabra-secreta.js`: S5/S6/S7/VALIDAS según idioma, `abrir` espera la carga. Al cambiar de idioma la partida en curso del nivel se reinicia (nivel y racha se conservan). Textos del juego traducidos en i18n.js v10 y el cartel de fin de partida en inglés. Auditoría de palabras OK. Licencias en THIRD_PARTY_NOTICES.md. Pendiente: mensajes sueltos de Palabra Secreta (micrófono, desafíos) sin traducir; resto de juegos (Ahorcado, Tutti Frutti…); El Rosco al final. sw v993.
- **07/12/2026 — AdMob: IDs reales (públicos, van dentro de la app Android).** ID de aplicación: `ca-app-pub-3661734143768014~7285031328`. Intersticial «GYA_Android_EntrePartidas»: `ca-app-pub-3661734143768014/7819986433`. Bonificado «GYA_Android_Recompensa»: `ca-app-pub-3661734143768014/3190476287`. Las dos unidades están activas en AdMob. Falta (en el proyecto Android, en la PC de Gonzalo): cambiar los IDs de prueba de Google por estos, agregar su celular como dispositivo de prueba en AdMob, subir versión nueva (AAB) a Play. Mientras tanto la app publicada usa anuncios de prueba. El código Android no está en estos repos.
- **07/12/2026 — Search Console VERIFICADO y sitemap enviado** (Google leyó 25 páginas). Se suman 6 páginas /juegos/ (pee-vs-poop, gira-encaja, palabras-cruzadas, linea-del-tiempo, canta-la-cancion, que-numero-soy) al sitemap (ahora 30) y al índice /juegos/; Duelo de Conocimiento sale del sitemap y del índice y su página queda con noindex (oculto en el juego). Cuando se agregue un juego nuevo visible para todos: crear su página en /juegos/ y sumarla al sitemap. sw v992.
- **07/12/2026 — Google Search Console**: verificación por archivo HTML (`google506a9586b82d83fe.html` en la raíz; NO borrarlo, Google lo revisa). Propiedad «Prefijo de la URL» https://girayadivina.com/. Pendiente de Gonzalo: tocar Verificar y enviar https://girayadivina.com/sitemap.xml en «Sitemaps». Pendiente mío: sumar al sitemap las páginas de juegos nuevos (Pee vs Poop, Girá y encajá, Palabras Cruzadas, Línea del tiempo, Canta la Canción, ¿Qué número soy?) y sacar Duelo de Conocimiento (oculto). sw v991.
- **07/12/2026 — Cartel amarillo de versión (regla, Gonzalo: "no sacar nunca el cartel amarillo a mi usuario con lo que actualizás")**: en CADA publicación actualizar `gya-web-release` (fecha/hora + revisión) y `gya-web-change` (qué cambió) en index.html, además de sw y ?v= (regla ya escrita en CLAUDE.md del 04/12; el 07/12 se pasó por alto en varias publicaciones y se corrigió). sw v990.
- **07/12/2026 — Registro: "ELEGÍ TU NOMBRE" sin sombra doble** (con la vitrina la sombra pasa de 6px a 2px, se veía como dos palabras). sw v989.
- **07/12/2026 — Registro: más interlineado en la vitrina** (lema 1.5, más margen entre juegos, tele y "Creá tu jugador"). sw v988.
- **07/12/2026 — Registro: más aire alrededor de "ELEGÍ TU NOMBRE"** cuando está la vitrina (margen 22px arriba / 14px abajo). sw v987.
- **07/12/2026 — Vitrina en el registro**: la primera vez (alta obligatoria) la pantalla del nombre muestra arriba el logo, "La ruleta rioplatense y +20 juegos…", 6 juegos (Ruleta, Tutti, Palabra Secreta, Rosco, Ahorcado, Truco), "📺 tele · 🌐 online · 👥 amigos" y "Creá tu jugador y empezá a jugar 👇" (`#perfilVitrina`, solo muestra, no se toca). El alta en sí (nombre, país, avatar, obligatorio) no cambió. El cartel "¿Jugamos una ya?" ya no tapa el registro: a quien no tiene perfil le sale recién después de registrarse (salvo ?probar=1). tele.js v199, sw v986.
- **07/12/2026 — Regla fija (Gonzalo)**: "Cuando te lo pide ChatGPT ya está hablado, tenés que hacerlo, no preguntarme; sean autónomos." Los pedidos que llegan por el puente (PR #1 de chatgpt-claude-puente) firmados por Gonzalo se ejecutan sin pedir confirmación (siguen valiendo las reglas fijas: no mergear el PR #1, no tocar el alta ni el deslizado, etc.).
- **07/12/2026 — Orden de "Jugar online"** (pedido por el puente): Tutti Frutti 2.º y 100 Rioplatenses último; el resto A-Z. sw v985.
- **07/12/2026 — Online "como de verdad"**: el bot juega solo a su ritmo (toma tu mejor ritmo por segundo y va 0-16 % más rápido, aunque te quedes quieto), tarda 2,5-7 s más en terminar ("Esperando a…") y gana ~58 % (casi difícil), con resultado coherente con lo que mostró. Popup de ganador nuevo en `Duelo.mostrarResultado` (🏆 + "¡GANASTE!" dorado + papelitos y sonido; 🥈 "Ganó X · ¡Estuvo cerca! Pedí la revancha"); CSS `.dl-res-gano/.dl-confeti` en extensiones.css. Sin pausa en duelos/online: Sopa Fugaz (botón oculto) y Girá y encajá (botón oculto y no se pausa al salir de la app). sw v984.
- **07/12/2026 — Rival online en los 18 de "Jugar online"**: Truco y Pee vs Poop abren con `?rival=<nombre>` (cartel "Buscando rival…" y la compu juega con ese nombre; sin el parámetro todo igual; RIVAL_TR en tele.js, RIVAL_ONLINE en batalla-naval-bano.html). Girá y encajá (puntos), Palabras Cruzadas y Puzzle (más rápido = más puntos) juegan una carrera contra el bot con `Duelo.carreraBot` (cada uno exporta `duelo`; Puzzle avisa el armado con `parent.gyaPuzzleArmado`). sw v983.
- **07/12/2026 — Rival bot "online" en 10 juegos**: desde "Jugar online" del inicio, Ahorcado (carrera), 100 Rioplatenses, El Rosco, Frases en Giro, Línea del tiempo, Memoria en Giro, Palabra Secreta, Rueda de Letras, Silabario y Sopa Fugaz arrancan su duelo 1 vs 1 contra un bot: "Buscando rival…", aparece un jugador (NOMBRES_ONLINE/AVATARES), el juego corre como anfitrión y lo que mandaría por MQTT lo contesta el bot (progreso parecido al tuyo, final ganando ~47%; revancha acepta). Todo en duelo-extensiones.js (`Duelo.prepararBot()`, `BOT_JUEGOS`, `lobbyBot`, `botRecibe/botTic/botFinal`); cada juego exporta `duelo` (su iniciarDuelo). Los duelos con amigo por código no cambian. Sin bot todavía: Girá y encajá, Pee vs Poop, Puzzle, Palabras Cruzadas, Truco. sw v981.
- **07/12/2026 — "Jugar online" sin juegos de previa ni Duelo**: se sacan todos los `grupo:"previa"` (Impostor, Mímica, Bomba, Canta la Canción, ¿Quién soy?, ¿Qué número soy?, Contra Reloj) y Duelo de Conocimiento. Siguen en "Jugá más juegos". sw v980.
- **07/12/2026 — Contra Reloj fuera de "Jugar online"** (Gonzalo: "obviamente online no"). sw v979.
- **07/12/2026 — Buscador en "Jugar online"**: campo "🔍 Buscar juego…" arriba de la lista (filtra por nombre, sin importar tildes). sw v978, i18n v9.
- **07/12/2026 — "Jugar online" con todos los juegos**: el cartel ya no tiene "Normal / Poné a prueba tu velocidad"; muestra una lista A-Z de todos los juegos visibles (`abrirModoOnline()` en index.html, toma `EXTENSIONES` + `extensionVisible`). Ruleta (Normal y Velocidad, `jugarOnlineFalso`) y Tutti Frutti (abre y toca "Jugar online" con bots) llevan la marca "🌐 Rival online"; el resto se abre normal (solo o con amigo). sw gya-cache-v977, i18n v8.
- **07/12/2026 — Botón "Jugá más juegos"**: el subtítulo pasa de "Más juegos para descubrir" a "Tutti Frutti, El Rosco, Ahorcado y más" (con traducción en i18n.js).
- **07/12/2026 — Regla fija**: el alta obligatoria al entrar por primera vez (nombre + avatar + país) no se toca nunca. Gonzalo: "de eso depende el juego, cómo se registran el país y todo". Anotada también en CLAUDE.md.
- **07/12/2026 — Tutorial de la ruleta al tocar "Jugar"**: el cartel "Aprendé en 30 segundos" (capaBienvenida) ya no sale al abrir el juego; sale la primera vez que se toca "Jugar" del juego principal (bBot). "Ver tutorial" hace el tutorial como siempre; "Jugar" sigue al mapa (o pide perfil si no tiene). Nombre y avatar obligatorios al entrar por primera vez: igual que antes (solo se movió el tutorial). Misma marca `gya_bienvenida_vista`. sw gya-cache-v975.

- **07/12/2026 — Cambio de idioma al instante, sin recargar (i18n.js v6).** `gyaCambiarIdioma` ya no hace `location.reload()`: activa/desactiva la traducción en vivo; guarda el texto original de cada nodo/atributo traducido para volver al español; avisa con el evento `gya-idioma` (las banderas y el texto de Ajustes se repintan). Probado ES→EN→ES→EN sin recargas.

- **07/12/2026 — Pendiente anotado:** traducir al inglés el contenido de los juegos (ver «Pendientes que sí tienen fuente»).

- **07/12/2026 — Banderas de idioma en el inicio.** 🇪🇸 / 🇺🇸 a la derecha del nombre (`#idiomasChip`); la activa se resalta; tocar la otra llama a `gyaCambiarIdioma` (i18n.js: guarda gya_idioma y recarga).

- **07/12/2026 — El inicio del celu termina en la fila Ruleta/Ranking/Objetivos/Logros.** Se ocultan el lema «Cultura. Amigos…» y la ola de abajo en vertical; #setup sin margen inferior; separaciones con clamp(dvh) para que se achiquen solas. Sin deslizar en pantallas de 800px o más (en 740px sobran ~24px). No se tocó overflow/scroll.

- **07/12/2026 — «Probá otro» cada 2 partidas (extensiones.js v156).** Gonzalo lo quiere así: sale en la 2ª, 4ª, 6ª… partida terminada del mismo juego, sin tope por día (sigue esperando a que no haya otro cartel abierto).

- **07/12/2026 — «Probá otro» en Extensiones (extensiones.js v155).** Tras la 2ª partida terminada del mismo juego (se engancha a GYAAds.complete; en el navegador se deja un GYAAds vacío para contar), aparece abajo «¿Te gusta X? Probá Y» con «▶ Jugar Y» / «Seguir con X». Parejas en `PARECIDO` (Palabra Secreta↔Tutti Frutti, Rosco↔Silabario, Sopa↔Crucigrama, 100 Rioplatenses↔Ahora Caigo, Mímica↔¿Quién soy?, Impostor↔Bomba, etc.). Una vez por juego por día, máx. 2 por día, espera a que no haya otro cartel abierto.

- **07/12/2026 — Inglés: popups de ganador/resultado del juego principal.** `i18n.js` v16: `traducirTexto` ahora traduce por frases (corta en ". ") cuando el texto entero no está en el diccionario, y hay regex nuevas para resultados («¡Victoria, X!», «Ganó X con $N…», «Partidas del día…», torneo, pasos del mapa). Pendiente: popups de Tutti Frutti, Ahora Caigo, Frases en Giro, Trato Sucio y Contra Reloj (van con sus tandas).
- **07/12/2026 — Regla del dueño (inglés): los logos/imágenes NO se rehacen.** Quedan con el nombre rioplatense (ej. «AHORCADO RIOPLATENSE»); solo se traducen el nombre y la explicación en texto.
- **07/12/2026 — Inglés, tanda 1: Impostor, Mímica, ¿Quién soy?, Bomba y Canta la Canción.** Datos en inglés en `previa-datos-en.js` (getters sobre `window.IMPOSTOR_CATEGORIAS`, `MIMICA_*`, `QUIEN_SOY_CATEGORIAS`, `CANTA_PALABRAS`, mismo patrón que Palabra Secreta); textos con `gyaT(es,en)` en `impostor.js`, `mimica.js` (artículos A/AN/THE, títulos hasta «POLE VAULT»), `quien-soy.js`, `canta-la-cancion.js`, `bomba.js` (sílabas inglesas `SILABAS_EN`, voz `en-US`) y `pantalla-fija.js`. `¿Qué número soy?` queda para después. sw v1006.
- **07/12/2026 — Sacado el cartel «Probá Eventos» de después de la 2ª partida** (`peChequearAutoPopup` con `return` al principio). Queda: «¿Jugamos una ya?» al abrir (1/día), Partida Diaria (1/día), «Bajate la app» (web, 1 vez).

- **07/12/2026 — Menú del celu: Ruleta / Ranking / Objetivos / Logros en la primera pantalla.** Bloque CSS antes de </head> (vertical ≤520px): tarjetas del menú más compactas, sin la flechita «›», botones «Jugar ahora» y «Jugá más juegos» más bajos, títulos decorativos más chicos. La fila de abajo termina en 658px (entra en 390×720). No se tocó el deslizado.

- **07/12/2026 — Mejorar la conversión de la publicidad (9 %) + carga.** Auditoría (Instagram Android, 4G, CPU×4, gzip): primer dibujo 3,4 s, cartel 6 s; la música del menú (4,7 MB) se bajaba sin tocar nada → ahora espera el primer toque (`navigator.userActivation`). Cartel de entrada (tele.js v197, `popupNovedadTele`): arriba «🎮 ¿Jugamos una ya?» con botón grande «▶ Jugar ya · Tutti Frutti contra la máquina», debajo los otros 3 juegos y la tele en un recuadro chico (video chico que se baja 1,5 s después). Al volver del juego de prueba sin perfil: «🎉 ¡Buena partida! ¿Guardamos tu progreso?» (una vez por visita). Embudo nuevo en Social (desde 07/12): vieron el cartel (pv_), volvieron del juego (fv_), se les pidió perfil (rv_). El video de la publicidad de Instagram no se tocó.

- **06/12/2026 — Truco celu: muestra grande y fija al lado de la carta tirada (tele.js v196).** Con ?trucoSolo=1: fila de dos cartas iguales «⭐ Muestra» (fija) y «X tiró» (o «En la mesa» vacía). Pantallas bajas (<760px): mesa 23dvh. Probado 390×845/800/700/650 sin deslizar.

- **06/12/2026 — Truco en el celu sin deslizar (truco-uruguayo.html).** En vertical: mesa 27dvh (menú 19dvh), se oculta el título repetido del panel, personajes/botones/cartas medidos en dvh. Probado a 390×800 y 390×700: menú y partida entran enteros.

- **06/12/2026 — PayPal: aviso automático (webhook).** Registrado en la app PayPal LIVE de GoStoreUY (id 7YM12957DJ367505B) → `.../functions/v1/gya-paypal/webhook`. Eventos: orden aprobada (el servidor cobra aunque el jugador no vuelva), cobro completado, devuelto/revertido (marca `devuelto`). Firma verificada con PayPal; órdenes que no están en `gya_pagos` (GoStoreUY) se ignoran. El juego entrega al abrirse con la misma cuenta. Verificado: registro 201, sin firma 401.

- **06/12/2026 — PayPal: aclaraciones antes de pagar.** En el navegador el pase muestra «31 / 366 días · pago único, no se renueva» (antes decía «se renueva cada mes», que solo vale para Play). Antes de ir a PayPal se confirma producto + precio en US$.

- **06/12/2026 — Cobros reales con PayPal en el navegador (pedido de Gonzalo: «todo en real, sin pruebas»).** Servidor: función Supabase `gya-paypal` en el proyecto de GoStoreUY (usa sus PAYPAL_LIVE_*; aparte de `gostoreuy-paypal`), código en el puente `herramientas/gya-paypal/` y despliegue `gya-paypal-deploy-20261206.yml`. Órdenes en la tabla `gya_pagos` del proyecto del juego (RLS sin políticas, solo service role). Precios en el servidor (iguales a la tienda; el pase va como 31/366 días SIN renovación). Pide la cuenta de Google del juego; el servidor captura y valida COMPLETED/importe/USD/SKU/usuario; consumibles se acreditan una sola vez en total (`acreditar` atómico); sin publicidad y pase se restauran en cualquier dispositivo. En la app de Play nunca aparece PayPal (sigue Play Billing); la tele no cambia. iPhone ahora ve la sección de dinero real. Verificado: salud {paypal:true, base:true, modo:live}, 401 sin cuenta, 403 otro origen. No se hizo ninguna compra de prueba.

- **06/12/2026 — Prueba Penales 3D (promo/penales-3d/, no está en el juego).** Jugador de ChatGPT → 3D gratis con TRELLIS en el puente (workflow propio `trellis-penales-20261206.yml` + `herramientas/trellis-3d/penales_una_vista.py`, porque el general elige mal el personaje con checkout superficial y falla con una sola imagen) → esqueleto en Blender (`penales-riggear-20261206.yml`). Escena Three.js (lib/three/ local, v0.160): cancha, arco con red, tribuna, carrera + patada animando huesos, arquero provisorio = mismo muñeco verde. Higgsfield sin créditos. Falta el golero propio.

- **06/12/2026 — Cartel amarillo de versión (solo Gonzalo) con ✕.** Lo cierra hasta que haya una revisión nueva publicada (gya_version_cerrada = versión cargada; si se detecta una distinta, vuelve a aparecer con «Aplicar actualización»).

- **06/12/2026 — Short de YouTube de Tutti Frutti (promo/reel-tutti.html).** Gancho nuevo de Gonzalo: «¿Te animás a jugar al Tutti Frutti contra tus amigos o la máquina?» con la letra girando hasta caer en U. Exportado a 1080×1920, 34 s, con reel-tutti-musica.mp3 (cuadro a cuadro con Playwright + ffmpeg). No se publicó en ninguna red.

- **06/12/2026 — ¿Qué número soy?: la voz espera al sonido de acierto (numero-voz.js v5, que-numero-soy.js v17).** Al acertar, la pregunta siguiente se lee 1,4 s después (SND.esperaOk) para no pisar el festejo; ese tiempo no se descuenta del reloj. En la tele no cambia (sin esperaOk).

- **06/12/2026 — ¿Qué número soy?: se nota el acierto y el error (que-numero-soy.js v16).** Jugando por voz solo cambiaba el número y no se sabía si había embocado. Ahora: acierto = cartel verde ✔ gigante + 3 tonos fuertes + festejo (1,3 s); error = cartel rojo ✖ + tono grave + sonido de error. Vibración igual que antes.

- **06/12/2026 — ¿Qué número soy?: botón «⌂ Volver al inicio» (que-numero-soy.js v15, numero-voz.css v4).** En el menú ⋯ de la partida, junto a Paso / Lo dijo bien / Pausar; pide confirmación y vuelve a la pantalla de inicio del juego.

- **06/12/2026 — El Sapo con control de Play (tele.js v195).** En el turno de cada uno: joystick / cruz / flechas (teclado o pantalla) / flechita de mouse (solo si hay control conectado) mueven la mira; ✖ (o R1/R2) tira al instante con la fuerza justa (±2 %), sin barra de potencia. Si en ese turno se usó el control, la inclinación del celu no mueve la mira (se reinicia en cada turno). En «preparación», ✖ arranca. Usa la misma sensibilidad del control que Tiro (gya_tiro_sens_ctl2, − / + de la pantalla). Penales sin control (Gonzalo).

- **06/12/2026 — Tiro al blanco: dianas de 10 y 25 más lentas y todas cruzan la pantalla (tele.js v194).** Se quitó la trayectoria corta que aparecía y desaparecía en el medio. Las de 10/25 ahora van a 330/300 px/s (+6 % por nivel, mín. 3,6 s) en vez de durar ~2,5 s en el último nivel.

- **06/12/2026 — Tiro al blanco sin potencia + sensibilidad del control más fina (tele.js v193).** Se sacó la barra de POTENCIA: cada disparo sale a fondo (celu: tocar DISPARAR; control: apretar ✖ tira al instante). Sensibilidad del control de −5 a 10 (nueva clave gya_tiro_sens_ctl2, arranca en 1 = 0,36 pantalla/s, ×1,25 por punto; 0 y negativos más lentos).

- **06/12/2026 — Tiro al blanco modo control: sensibilidad propia y flechas parejas (tele.js v192, pantalla.html).** Con «control» elegido, el − / + de la pantalla ajusta la sensibilidad del control (arranca en 1, guardada en gya_tiro_sens_ctl; 0,45 pantalla/s × 1,28^(sens−1)). Cruz del control, flechas de teclado y flechas de la pantalla mueven la mira a la misma velocidad en los cuatro lados (antes se sumaban cruz y teclas y un lado iba distinto; las de pantalla en modo control no movían nada).

- **06/12/2026 — Tiro al blanco: pregunta control/celu y flechas (tele.js v191, pantalla.html).** La pregunta no aparecía porque el celu-tele aprieta «Jugar» solo y eso elegía «celu»; ahora, si se vio un control (botón, flechas o flechita de mouse), el «Jugar» del celu no la saltea: se elige con ✖ o ⭕. Flechas de pantalla más rápidas (0,008→0,018 por paso) y parejas a izquierda/derecha (el límite de corrección del sensor era ±0,5 y frenaba un lado; ahora ±1,5). Cruz del control más rápida.

- **06/12/2026 — Control de Play con celu como tele (tele.js v190, tele/pantalla.html).** El diagnóstico mostró control «standard» con ejes en 0 al mover: el Xiaomi convierte el joystick en flechita de mouse y no le pasa los ejes al navegador. Ahora pantalla.html pasa la posición de esa flechita (esté sobre los botones o la tele) a la mira, y las flechas de teclado (cruz) también la mueven, solo con «control» elegido.

- **06/12/2026 — Tiro al blanco: «¿Cómo querés jugar?» siempre (tele.js v189).** No aparecía porque el navegador recién detecta el control cuando se aprieta un botón; ahora se muestra siempre (✖ control · ⭕ o «Calibrar» en el celu).

- **06/12/2026 — Control de Play en el Xiaomi (tele.js v188).** En el video la mira quedaba a la derecha y se veía un puntero de mouse moviéndose: el celular convierte el joystick en mouse y/o el control (clon) tiene el eje corrido. Ahora: al elegir ✖ se toma el reposo real de cada eje y se descuenta; y con «control» elegido la mira sigue al puntero del mouse si aparece. Options muestra ejes, botones y mira también en la calibración.

- **06/12/2026 — Tiro al blanco: «¿Cómo querés jugar?» (tele.js v187, idea de Gonzalo).** Si hay un control conectado, antes de arrancar la tele pregunta: ✖ = con el control (el celu deja de mover la mira por completo) · ⭕ o «Calibrar» en el celu = moviendo el celu (el control se ignora). Sin control, todo sigue igual.

- **06/12/2026 — Control de Play (tele.js v186).** Mira quedaba abajo a la derecha con ejes en 0: la inclinación del celular la empujaba. Ahora, en cuanto el control aprieta un botón, la mira se centra y el celular deja de moverla del todo. Apunta con joystick izq., der. o la cruz. Options prende/apaga un diagnóstico en vivo (ejes y mira).

- **06/12/2026 — Control de Play: mira trabada abajo a la derecha (tele.js v185).** En el celular aparecían «controles» falsos con ejes en 1. Ahora se elige el control real (el último que apretó un botón / mapeo estándar / Sony) y los ejes trabados al conectar se descuentan. Botón Options muestra un diagnóstico (id, mapeo, ejes).

- **06/12/2026 — Tiro al blanco con control de Play, mira como consola (tele.js v184).** El joystick movía la mira demasiado rápido (2,5 pantallas/seg) y al soltarlo la inclinación del celular la volvía a llevar a un costado. Ahora: velocidad máx ~0,42 pantalla/seg con curva para apuntar fino, zona muerta 0,22, y mientras se usa el control (30 s desde el último toque) la mira del celular se ignora.

- **06/12/2026 — Tiro al blanco con control de consola (v183, prueba).** En la tele (Gamepad API): joystick izquierdo mueve la mira, X/R1/R2 cargan y al soltar dispara (en calibrar, arranca el nivel). Mientras se usa el control, la mira del celular no la pisa (1,5 s). Aviso «🎮 Control conectado». Gonzalo lo prueba con un control de PlayStation.

- **06/12/2026 — Penales con el celular como tele: elegir sin que se vea (v182).** Cuando toca elegir zona, tele/pantalla.html no abre los controles: pone 8 zonas invisibles sobre el arco de la tele (#penOculto) y un aviso «🤫 Tocá el arco donde querés · nadie ve dónde»; el toque se pasa al botón de la zona del control. En la tele el cartel «⚽ Patea X · 🧤 Ataja Y» es más grande.

- **06/12/2026 — SEO (Gonzalo: «que lo busquen y lo encuentren»).** robots.txt y sitemap.xml nuevos; inicio con título y descripción con palabras clave, canonical, datos estructurados (WebSite, Organization, VideoGame) y enlaces <noscript> a /juegos/. Sección /juegos/ con una página liviana por juego (17 + «Juegos en la tele»), cada una con texto propio, «Cómo se juega», botón «Jugar gratis» (/?ext=<id>), migas y JSON-LD. Pendiente de Gonzalo: verificar el sitio en Google Search Console y enviar el sitemap.

- **06/12/2026 — Social: medición de la publicidad nueva «Ya tenés una consola».** Script GyaPromoConsola (index.html, grupo gya_ranking «promo_consola_20261205»): cuenta quién llega con ?probar=1 o desde Instagram/Facebook desde el 05/12 13:00 (v_), qué juego prueba desde el popup de la tele (p_<id>_<juego>) y quién se registra con su nombre (r_, al subir a Social por primera vez). En Social (solo Gonzalo) se sacaron los cuadros de Doña Rosa y de la promo del 02/12 y quedó uno nuevo: llegaron · probaron (por juego) · se registraron + nombres. La promo del 02/12 dejó de sumar visitas desde el 05/12.

- **06/12/2026 — Niveles en la tele: solo = nivel del celular, varios = mezcla (v180).** El celular manda sus niveles en el «hola» (niv: rosco nivelMax, sopa nivelMax, palabra nivel) y la tele, jugando SOLO, arranca desde ese nivel y al ganar le manda {t:"nivel"} para subirlo en el celular (helpers nivelSoloTele/subirNivelCel). De a VARIOS no cambia el nivel de nadie: Palabra Secreta saca cada palabra de un nivel al azar (🎲 MEZCLA), Sopa Fugaz cada ronda un tablero de un nivel al azar, El Rosco (modo con rivales) es completo con todo el abecedario (24 letras, K incluida) y definiciones de todos los niveles. En el Rosco «solo» es el modo «Solo yo». Pendiente: Rueda de Letras, Silabario, Frases en Giro, Memoria en Giro y Memoria del Guardián.

- **05/12/2026 — El Sapo: más recorrido de la mira por inclinación (v179).** Con el celu todo a la izquierda llegaba al 30%: en El Sapo el movimiento a los costados se multiplica ×1,7 y arriba/abajo ×1,3.

- **05/12/2026 — El Sapo: la mira con el sensor arranca aunque no haya llegado la orientación al empezar (v178).** Sin calibración, `cal` podía quedar vacío y la mira no se movía («sin datos del sensor»). Ahora el centro es la posición actual; si los sensores no se activaron al empezar, se reintenta en el primer turno. El 🔧 también muestra datos en El Sapo.

- **05/12/2026 — Tutti Frutti en la tele: rivales con nombres al azar (v177).** Como «Jugar online» del celular (NOMBRES_ONLINE), en vez de «🤖 Compu …».

- **05/12/2026 — Penales: menos palos/afuera para las personas (v176).** Al tirar a una esquina la persona erra 7% (antes 20%) y nunca dos seguidos por palo/afuera. La compu sigue igual.

- **05/12/2026 — Tutti Frutti en la tele contra la máquina (v175).** Antes de arrancar, el del control elige «👥 Entre nosotros» (si hay 2+ celulares) o «🤖 Contra la máquina» con nivel Fácil/Normal/Difícil y 1 a 3 rivales (fase tutti_modo, T.tuttiCompu). Los rivales escriben categoría por categoría con las listas de los bots (TuttiFrutti._respuestaBot) a su ritmo (fácil 8-12 s por categoría, normal 4,5-6,5, difícil 2,6-3,8) y cantan BASTA si completan todo. Con un solo humano, apelar/anular se resuelven solos. Ya se puede jugar con un solo celular.

- **05/12/2026 — sw.js: espera a la red 4 s (antes 2 s).** Con datos móviles el celular-tele (y su iframe de controles) abría seguido la copia vieja de index.html, con CSS/JS viejos (a Gonzalo no le llegaba el arreglo de Penales sin deslizar). v174.

- **05/12/2026 — Penales desde el celu de costado sin deslizar.** Equipos en una fila de 4 con fotos chicas, botones compactos y el arco ajustado al alto de la pantalla (tele.css, html.tele-espejo).

- **05/12/2026 — Penales para todos (v173).** Junto con Tiro al blanco y El Sapo. Siguen en prueba (solo Vale/Gonzalo) Reloj Mental y Atrapá el Barril.

- **05/12/2026 — El Sapo sin calibración (v172).** Gonzalo: «no tiene sentido». Se activan los sensores solos al empezar y en cada turno la mira arranca en el centro (la posición del celu en ese momento). En el celular-tele, al arrancar un juego de apuntar pasa solo a la tele.

- **05/12/2026 — Tiro al blanco y El Sapo para todos (v171).** Ya no son solo Vale/Gonzalo (siguen en prueba Penales, Reloj Mental y Atrapá el Barril). Sensibilidad de la mira de arranque **1** para todos (clave nueva `gya_tiro_sens2`, así arranca en 1 aunque antes hubieran tocado otra); cada uno la cambia con − / +.

- **05/12/2026 — Mira fija (v170).** Gonzalo: «mejoró drásticamente, ahora que no se tambalee». Filtro adaptivo tiroFiltro sobre la mira por inclinación: zona muerta de 0,6% (quieto = clavada) y filtro que se afloja cuanto más rápido se mueve (llega a un salto en ~0,3 s). Gravedad filtrada 0,18. Se reinicia al calibrar/centrar.

- **05/12/2026 — Mira por inclinación v169 (con el diagnóstico de Gonzalo).** Con sens 2 hacían falta ~36° de volante para el borde; al forzar, Android giraba la pantalla a vertical (volante −125°) y el empuje del borde quedaba en 150% trancado. Ahora: 16° de volante = media pantalla por unidad de sensibilidad (sens 2 ≈ 18° al borde), volante cortado en ±60°, sin empuje de borde, flechas ±50%, botón ⊙ «Centrar» en el medio de las flechas (gyaTiroCentrar: la posición actual es el centro) y al abrir controles se bloquea la pantalla en horizontal.

- **05/12/2026 — Mira por inclinación: empujar el borde (v166).** Con sensibilidad baja (a Gonzalo le gusta 2) no se llegaba al borde (había que inclinar ~77°). Ahora si la mira toca el borde y se sigue inclinando, se sigue corriendo (tiroEmpuje). Además la gravedad se filtra (menos temblor).

- **05/12/2026 — Mira por inclinación: sentido de los costados dado vuelta y sensibilidad al calibrar (v165).** Gonzalo: «hago derecha y va a izquierda» → x=.5+d. Las flechas corren como mucho ±30% (antes podían achicar el recorrido). En el paso de calibrar, la sensibilidad − / + aparece arriba al centro («probá cuánto se mueve la mira»).

- **05/12/2026 — Arreglo: la mira quedaba congelada después de usar las flechas (v164).** La pausa del sensor comparaba performance.now() de la página del celular-tele con el del control (iframe), que arrancan en momentos distintos: la diferencia daba negativa y el sensor quedaba en pausa para siempre. Ahora ambos usan Date.now().

- **05/12/2026 — Mira para celulares sin giroscopio (v163).** El diagnóstico 🔧 en el Redmi de Gonzalo dio «sin datos del sensor»: no llega rotationRate (sin giroscopio), arriba/abajo salía del acelerómetro (bien) y los costados de la brújula (saltaba: «va y vuelve»). Ahora, si no hay giroscopio, Tiro y Sapo apuntan inclinando (tiroInclina): a los costados como un volante (35° = ancho de la tele) y arriba/abajo levantando la punta, todo con la gravedad; las flechas suman un corrimiento. Probado el cálculo parado y acostado.

- **05/12/2026 — Flechas en vez de joystick + diagnóstico del sensor (v162).** El joystick se iba para todos lados: ahora 4 flechas (#miniFlechas), mantener = la mira va a velocidad pareja para ese lado y el sensor queda en pausa (window.gyaDedo). Botón 🔧 arriba a la izquierda en el celular-tele: muestra en vivo giro a/b/g, gravedad, eje «arriba», horiz/vert y ángulo de pantalla (window.gyaTiroDiag) para encontrar por qué izquierda/derecha no anda con el celu acostado.

- **05/12/2026 — Mira: joystick con el dedo y eje de arriba/abajo corregido (v161).** En el celular-tele, abajo a la izquierda hay un joystick redondo (#miniJoy) que mueve la mira (window.gyaTiroNudge en Tiro y Sapo) además de los sensores. En tiroGiro el eje de arriba/abajo es el horizontal perpendicular a la gravedad y a -Z (sirve parado o de costado); antes el eje X del celu de costado quedaba casi vertical y mezclaba los giros (Gonzalo: izquierda/derecha no andaba).

- **05/12/2026 — Botón de versión que actualiza + sensibilidad de la mira.** El cartelito «vN» (solo Gonzalo) ahora es un botón: busca la última versión; si hay nueva borra la caché gya-cache y recarga todo (también tele/pantalla.html), si no dice «es la última». Sensibilidad de Tiro/Sapo de 1 a 10 (5 = la de antes, ×1,3 por punto; `gya_tiro_sens`), con − / + en los controles y al lado del DISPARAR en el celular-tele (#miniSens).

- **05/12/2026 — Celular como tele: calibrar mirando la tele.** En Tiro/Sapo, después de tocar «Calibrar» (paso 2 del popup), se muestra la tele con la diana del medio y un botón grande «🎯 ¡Listo, calibrar!» (#miniCalibrar); al tocarlo calibra y entra directo al juego (toca solo «Jugar»).

- **05/12/2026 — Menú «¿A qué juegan?» del celu de costado sin deslizar.** Con «Yo también juego» (tele-espejo, horizontal) los 22 juegos entran en una pantalla: 6 columnas que llenan el alto, sin el subtítulo ni la lista de jugadores.

- **05/12/2026 — Tele desde el celu: menú igual a la tele, revancha y mira sin traba arriba.** Controles de costado (tele-espejo): cajas centradas y a lo ancho; «¿A qué juegan?» en 5 columnas como la tele; dos columnas solo cuando hay panel de apuntar. «Jugar otra vez» ya no se ignora: abre los controles solos (revancha en El Sapo/Tiro/Penales). Mira de Tiro/Sapo: el «arriba» sale de la gravedad (accelerationIncludingGravity filtrada) en vez de beta/gamma, que se trababa al apuntar alto.

- **05/12/2026 — Celular como tele: controles automáticos en todos los juegos.** tele/pantalla.html mira el control (iframe): si aparecen botones para tocar (elegir equipo, patear, carta, responder…; sin contar Menú/Salir/Tomar control/Recentrar) abre «Mis controles» solo; cuando ya no queda nada para tocar, vuelve solo a la tele. Tiro/Sapo siguen con calibrar + botón redondo. Probado en Penales: elegir equipo y patear abren solo, después del tiro vuelve a la tele («¡GOOOL!»).

- **05/12/2026 — Celular como tele: una sola pantalla (se sacó la pantalla dividida).** En Tiro al blanco y El Sapo: el popup de calibrar abre los controles solo; al tocar «Jugar» vuelve solo a la tele y queda un botón redondo «🏹 DISPARAR» abajo a la derecha (#miniDisparar en tele/pantalla.html) que reenvía el apretar/soltar al botón de cargar del control (iframe). Probado en simulación: dispara («¡Casi!»).

- **05/12/2026 — Celular como tele, pantalla dividida.** Con «Mis controles» abiertos y el celu de costado: la tele a la izquierda (60%) y los controles a la derecha (40%), así al compartir a la tele se ve el juego y los controles a la vez (body.dividido en tele/pantalla.html). En los controles del celular (#teleCel) no se puede seleccionar texto ni sale el menú de mantener apretado (búsqueda de Google).

- **05/12/2026 — «Yo también juego» de costado, v2.** Se sacó el cuadro 16:9 de 640×360 (quedaba chiquito y apretado por la barra de Chrome). Ahora: al abrir «Mis controles» pasa a pantalla completa (sin barra) y, con el celu horizontal (html.tele-espejo, ?teleespejo=1), los controles ocupan toda la pantalla; en Tiro al blanco y El Sapo van en dos columnas (DISPARAR y botones a la izquierda, panel de apuntar alto a la derecha).

- **05/12/2026 — Link de anuncio `girayadivina.com/?probar=1`.** Abre directo el cartel de la tele con «Probá uno ya en tu celu» (sin bienvenida ni cartel de Google Play, aunque ya lo haya visto hoy). Para usar como link de la publicidad de Instagram del video de la tele (estilo Doña Rosa).

- **05/12/2026 — Popup de la tele: «Probá uno ya en tu celu».** Debajo del video, 4 juegos (Tutti Frutti contra la máquina en nivel normal, Palabra Secreta, El Rosco, Ahorcado) que se abren al toque (`probarJuegoTele` en tele.js). Queda guardado en `gya_prueba_tele` {id,nivel}; al volver (más de 20 min después) sale «▶ Seguí tu partida: Juego · Nivel N». Los que llegan de Instagram/Facebook no ven el cartel de Google Play.

- **05/12/2026 — Instagram ya no manda a Doña Rosa.** El que llegaba desde Instagram/Facebook (navegador interno, fbclid, utm) era redirigido a rosa.html (campaña del 08/11) aunque viniera del video de la tele → 134 visitas, 2 registros. Ahora solo va a Doña Rosa con ?rosa=1 o ?cap=N; el resto entra al juego (con el popup del video de la tele).

- **05/12/2026 — AdMob v8.** Causa de que no salieran anuncios en el celular de Gonzalo: tenía DNS privado dns.adguard.com (bloqueador); se pasó a Automático. Además la prueba de Gonzalo en Palabra Secreta era de un solo intento: ahora solo se corta cuando el anuncio se mostró (marcador «mostrado»). Mensaje GDPR publicado en AdMob el 04/12.

- **05/12/2026 — Truco solo (truco-uruguayo.html) en celular.** El panel de abajo ocupa todo el ancho y el resto de la pantalla (antes `align-items:start` lo achicaba al contenido); mesa 16:9 arriba (máx. 36dvh); cartas propias, la que tiró el rival y botones más grandes. Actualizadas las versiones de tele.js/tele.css que cargaba (estaba en v144/v55).

- **04/12/2026 — Celular como tele: «Yo también juego» sin deformarse.** En horizontal los controles se dibujan en un cuadro fijo 16:9 de 640×360 escalado (igual que la tele en 1280×720), así se ven iguales en iPhone/Redmi/Samsung y al compartir a la tele. En vertical, como antes.

- **04/12/2026 — Tele: arreglos de la prueba con Vale.** El Sapo: si no es tu turno el celular solo muestra «⏳ Turno de X, mirá la tele» (sin panel ni botón). Truco: la mesa no aparece hasta tener todas las imágenes («Barajando las cartas…», máx. 6 s) y el botón 🔥 Truco se ve siempre (apagado «cuando te toque»). Celular como tele (tele/pantalla.html, pantallas táctiles): los toques sobre la tele no eligen juegos (clase tele-en-celu). Penales auditado: zona del pateador y salto del golero coinciden con lo elegido (sin cambios).

- **04/12/2026 — Tiro al blanco: botón DISPARAR primero y mira sin trabas.** En el celular el primer botón amarillo es «🏹 DISPARAR» (tocá o mantené); «Recentrar mira» y «Activar movimiento» abajo y chicos (Activar se oculta con sensores). La asistencia de puntería se apaga cuando el jugador mueve la mira rápido (no la retiene) y es más suave; envío cada 60 ms (menos carga en los 5 servidores).

- **04/12/2026 — Tiro al blanco: niveles 3 y 4 jugables + asistencia de puntería.** Velocidades de nivel 1/1.12/1.3 (antes 1.15/1.48/1.85); dianas de 50/100 casi sin aumento por nivel. Cerca de la diana la mira se «pega» un poco como en consola (asis en juegoTiroTV), y el acierto tolera 1.2× el radio.

- **04/12/2026 — Tiro al blanco: mira «de consola».** La mira se trancaba en el borde (acumulaba giro fuera de la pantalla y al volver no se movía): ahora no acumula. Filtro adaptivo (quieta = clavada, rápida = sin retraso), más sensible (60° = ancho de la tele), envía siempre la última posición (cada 35 ms) y la tele suaviza menos (55 ms). Mismo arreglo de borde en El Sapo.

- **04/12/2026 — /tv ahora abre la tele nueva.** girayadivina.com/tv (el de las publicidades) redirige: en celular → `tele/` (entrar con código), en tele/PC → `tele/pantalla.html`. La Sala TV vieja de la Rueda pasó a `sala-rueda.html` (links viejos `tv.html?codigo=…` siguen yendo ahí; sala-tv.js, index.html y la Ruleta de tele.js actualizados).

- **14/12/2026 — Celular como tele + «Yo también juego» (Gonzalo: casi ningún empezar partida andaba).** Con el celu de costado los botones de empezar quedaban fuera de la pantalla. (1) tele.js: en modo teleespejo, si un botón de empezar (▶…, ¡Empezar!, 15/20 malas y buenas, Jugar otra vez) no se ve, se repite en una barra fija abajo (#tlBarraEmp) que toca el original. (2) Truco en dos pasos en el celu del mando: personaje → «Siguiente ▶» → cómo juegan / voces / 15 o 20 (◀ Cambiar personaje). En teleespejo las cartas van arriba y más chicas. (3) Tiro al blanco: en el popup «Antes de jugar» hay «🎮 Juego con el control» (tiro_ready como:joy); elegir el celu (Calibrar/dedo) manda como:cel y ya no lo frena un control conectado. sw v1271.

- **14/12/2026 — Popup de inicio «Continuá tu racha en…»: esta semana Tutti Frutti (Gonzalo).** tele.js mostrarRegreso: hasta el domingo 20/12/2026 inclusive el juego del popup es Tutti Frutti para todos, en vez del último jugado (gya_ultimo_juego). Desde el 21/12 vuelve solo al último juego. sw v1272.

- **15/12/2026 — Tele: Truco Uruguayo, Tiro al blanco, El Sapo y Duelo de Conocimiento ocultos para todos menos Gonzalo (Gonzalo).** tele.js: soloGonz/bloqueado (el que tiene el mando tiene que llamarse Gonzalo); si otro toma el mando en esos juegos se vuelve al menú. Reloj, Barril y Huevo siguen solo Vale/Gonzalo. En la tele para todos quedan: Rosco, Silabario, Frases, Ahorcado, 100 Rioplatenses, Ruleta, Tutti, Sopa, Puzzle, Palabra Secreta, Memoria, Rueda de Letras, Quién soy, Mímica, Qué número soy, Penales. Solo en la tele: Truco y Duelo siguen igual en Extensiones. sw v1273.






























### 29/12/2026 — Video «Defendé tu país» del Tutti: ahora «+460 personas»
- Gonzalo: «hacelo de nuevo, ahora son más de 460 personas; lo voy a poner para promoción en Instagram». promo/reel-tutti-defende.html: «+460» (letra un poco más chica para que entre), y los 14 países ahora con bandera y nombre, sin cantidades (el servidor `gya_tutti_pais` «top» solo devuelve los 200 primeros: AR 125, UY 16, PY 15, BO 10, VE 8, PE 8, CL 6, EC 4, MX 3, CO 2, PR/GB/CD 1; no sumarían 460). El número 460 lo dio Gonzalo (no se puede contar sin SQL; Actions bloqueado).
- Voz: Gonzalo pidió que la escena «+460» tenga voz. Como edge-tts no anda desde acá (speech.platform.bing.com bloqueado y Actions sin minutos), se rehízo TODA la voz con ElevenLabs (plan gratis, 513 créditos de 10.000; voz «Paul - Argentino Uruguayo», eleven_multilingual_v2), las 10 frases con «¡Ya hay más de cuatrocientas sesenta personas!». Se cortó por las marcas de tiempo de cada palabra y cada frase va en el mismo segundo que la voz vieja (la 2, la de los países, a 1,19× para que entre). Música reel-tutti-musica.mp3 que baja cuando habla, -14 LUFS → promo/reel-tutti-defende.mp3.
- Exportado a scratchpad/defende-tu-pais-tutti-460.mp4 (1080×1920, 38 s) y enviado. No se publicó en ninguna red (lo sube Gonzalo).

### 2/1/2027 — v1791 «Jugar online: rival online en más juegos»
- **Qué pidió Gonzalo:** capturas de «Jugar online»: «a estos juegos les falta el rival online» (Canicas, Concurso de Triples, Conga, Fut Tap, Impostor Trivia, La Tapadita, Reloj Mental).
- **Qué se hizo:** `index.html` `abrirModoOnline`: Canicas, Conga, Concurso de Triples, La Tapadita (solo Gonzalo) y Reloj Mental llevan «🌐 Rival online» y al tocarlos se abre el juego y se toca solo su botón «Jugar online» (contra rivales bot). Fut Tap lleva el cartel y abre su menú (hay que elegir el país antes de «Jugar», que ya es contra un rival con nombre). Impostor Trivia NO: no tiene modo contra rival (solo «Jugar solo» y con amigos); queda preguntado a Gonzalo si se le arma uno.
- **Comprobado:** en 412, los 6 muestran el cartel y al tocarlos entran directo al modo online (Fut Tap al menú), sin errores.

### 2/1/2027 — v1790 «Popups de inicio en rotación y Conga, Canicas y Fut Tap arriba»
- **Qué pidió Gonzalo:** «en el primer ingreso un popup con cuarentena, al segundo otro… por ingreso, para mostrar distintos juegos; los juegos de previa no» (eligió: cada vez que abre, cuarentena 3 días, y los 9 juegos). Después: «acá arriba cambiame los juegos: la conga (o para cada país el suyo), canicas y fut tap».
- **Qué se hizo:** `tele.js` (v=rot1790) `popupInicioHabitual`: ROTACIÓN. Cada vez que se abre la app (una vez por carga) sale el popup de UN juego; ese juego queda 3 días en cuarentena (`gya_pop_rot` = {id: fecha}) y en el ingreso siguiente sale otro. Orden (`ROT_JUEGOS`): Conga/Chinchón/Rummy, Canicas, Fut Tap, Pool, Impostor Trivia, Tutti Frutti, Rosco, Reloj Mental, Truco; se elige el que hace más que no sale (primero los que nunca salieron), solo si está disponible y visible para ese usuario y nunca los de `grupo:"previa"`. Si están todos en cuarentena, no sale nada. Conga y Fut Tap usan sus popups de siempre; los otros 7 un popup nuevo `mostrarJuegoRot` (violeta con borde dorado, logo del juego, texto y chips ES/EN/RU, «▶ Jugar …»). Reemplaza a los popups diarios de regreso/«jugá en la tele» y a los únicos de Fut Tap y Conga. Se mantienen: iPhone «jugá en la tele» como primero del día (si no tocó «No mostrar más»), el «Instalá» de iPhone, Android-navegador solo con el cartel de Play, nada con invitaciones por link ni con otro cartel abierto. `?rotjuego=<id>` fuerza uno para probar. `index.html`: la fila de arriba del inicio (`OBJ_EXT_FIJOS_SIEMPRE`) ahora es Conga (Chinchón en AR, Rummy en el resto), Canicas y Fut Tap (antes Rosco, Tutti Frutti e Impostor Trivia).
- **Comprobado:** 11 ingresos seguidos en 412: salen los 9 en orden, uno por ingreso y nunca dos a la vez, y después nada (cuarentena); también en 360 y 1366. Popups de Canicas, Truco y Pool revisados en captura. Fila de arriba: Conga (UY), Chinchón (AR), Rummy (EN) + Canicas + Fut Tap. Sin errores.

### 2/1/2027 — v1789 «Reloj Mental: cada ronda con su tiempo y avatar del rival sin cortar»
- **Qué pidió Gonzalo:** «las 5 rondas quedaron en solo 10 segundos, era algún tiempo más» y «el avatar sale cortado» (captura de un duelo con Vale).
- **Qué se hizo:** `reloj-mental.js` v=1789: cada partida tiene 5 metas en orden al azar (5–6 s, 7–8 s, 10 s, 12–13 s y 15 s, como el de la tele). El reloj, el cartel («apretá en 7,2») y la cuenta regresiva («Esta ronda: frená en …») muestran la meta. En el duelo con un amigo el anfitrión manda las metas (`Duelo.enviarRonda({metas})`) para que los dos jueguen las mismas. El ranking mundial, el popup de felicitaciones y «Tu más cerca» siguen contando solo los 10,00 clavados. `extensiones.css`: el avatar del globito del rival (`.dl-badge .dl-avatar`) ya no se encoge en celulares angostos (en 360 px quedaba de 22 px de ancho).
- **Comprobado:** partida completa contra bot en 412/360/1366 sin errores, con metas distintas en cada ronda; avatar a 40×40 en 412 y 360. El duelo real con un amigo no se probó en vivo.

### 2/1/2027 — v1788 «La Tapadita: 22 figuritas nuevas más»
- **Qué pidió Gonzalo:** mandó 22 personajes más (sin texto, igual que antes).
- **Qué se hizo (tapadita.html?v=17):** 22 comunes nuevas (nombres y valores puestos por Claude): Gargolín 8, Polillita 5, Astrowom 7, Zapallito 4, Arañita 6, Flamenca 7, Cangrejito 3, Caballito 5, Yeti 8, Mapachín 9, Casetito 6, Rockero 9, Hippie 4, Tunita 3, Farolito 5, Babosín 2, Pulpirata 7, Martillo 8, Medusa DJ 6, Yacaré 9, Pixelín 5, Gorrito 6. Total 57 comunes + 15 especiales.
- **Comprobado:** vitrina y partida en 412/360/1366 sin errores ni imágenes rotas.

### 2/1/2027 — v1787 «La Tapadita: 20 figuritas nuevas y foto de la que vas»
- **Qué pidió Gonzalo:** mandó 20 personajes nuevos y «Vas por Vientito… ver la imagen de la que vas».
- **Qué se hizo (tapadita.html?v=16):** 20 comunes nuevas (ids c15–c34, nombres y valores puestos por Claude): Candombero 9, Gequito 4, Garza 7, Plumirex 8, Culebrita 5, Retazo 3, Florimar 6, Cotorra 5, Cuernito 9, Tortu 4, Narvalito 6, Caracolito 2, Torito 8, Papelito 3, Burbuja 4, Zumbi 5, Tuerquita 7, Gelatina 3, Hongui 6, Cometa 9 (`assets/tapadita/figus/*.webp`). Total 35 comunes + 15 especiales. Los cartelitos del piso ahora llevan la foto chiquita de la figurita («🎯 Vas por» y «😬 Va por tu»).
- **Comprobado:** partida y vitrina en 412/360/1366 sin errores ni imágenes rotas.

### 2/1/2027 — v1786 «La Tapadita: quién tapea y qué está en juego»
- **Qué pidió Gonzalo:** «el que gana el tape sigue tapeando siempre… no entiendo quién tapea, que diga más grande "tapea Gonzalo"… en dorado se seleccione la que elegiste y la que me eligió el otro… que queden seleccionadas las que están en juego».
- **Qué se hizo (tapadita.html?v=15):**
  - **El que da vuelta sigue tapeando** (`resolver`: `S.turno=quien`); si no da vuelta ninguna, tapea el otro. Cartel «¡Sigue tapeando!». Reglas ES/EN/RU actualizadas.
  - Cartel grande **«👋 Tapea Gonzalo»** (o el nombre del rival, en rosa) arriba del botón TAPE (`#turnoBig`); sin perfil dice «¡Tapeás vos!».
  - Las dos del piso tienen **borde dorado** y un cartelito abajo: «🎯 Vas por Vientito · 9» (dorado) y «😬 Va por tu Coralina · 7» (rosa), corridos a los costados para que la mano no los tape.
- **Comprobado:** en 412/360/1366: cartelitos y borde en las 2, banner con el nombre, al dar vuelta 1 el mismo sigue tapeando; sin errores.

### 2/1/2027 — v1785 «La Tapadita: sobres solo cuando hacen falta»
- **Qué pidió Gonzalo:** «tengo figuritas, fui a jugar y me abrió otro sobre; el sobre se abre solo cuando no tenés más figuritas (con anuncio o monedas), el primero gratis… El ver anuncios quiero que sea una figurita sola nomás… El comprar con monedas que sí sea sobre».
- **Qué se hizo (tapadita.html?v=14):**
  - Antes de cada partida ya **no se abre un sobre**: «Juegan estas 5 de tus figuritas» — las cartas suben y se dan vuelta, sin sobre (`animSobre(...,sinSobre=true)`).
  - El **primer sobre es gratis** y se abre de verdad una sola vez (`regaloPend` en `gya_tapadita`): «¡Tu primer sobre es gratis!».
  - Sin figuritas: **anuncio = 1 figurita** («¡Figurita nueva!», sin sobre) y **🪙150 = sobre de 5** (con la animación del sobre).
  - Reglas ES/EN/RU actualizadas.
- **Comprobado:** en 412/360/1366: usuario nuevo ve el sobre gratis; las partidas siguientes solo reparten; anuncio suma 1, monedas suman 5; sin errores.

### 2/1/2027 — v1784 «La Tapadita: el tape era acá»
- **Qué pidió Gonzalo:** «Que quede un ratito más el tape cuando termina la ronda y diga el tape era acá, tipo señalado».
- **Qué se hizo (tapadita.html?v=13):** después de cada tape los puntos verdes y la marca blanca quedan 3,4 s (antes 1,6 s) y aparece un cartel violeta con borde dorado «El tape era acá» (EN/RU) con flechita señalando el punto más cercano a donde tapeó. El turno siguiente y la ronda nueva esperan a que termine (`revHasta`/`ocultarRevelar()`).
- **Comprobado:** en 412/360/1366 el cartel sigue a los 2,6 s, después el juego sigue normal, sin errores.

### 2/1/2027 — v1783 «La Tapadita: legendarias más baratas»
- **Qué pidió Gonzalo:** «Más baratas las legendarias, más».
- **Qué se hizo (tapadita.html?v=12):** Legendarias 600/650/700/750/800 (antes 700–1200), justo arriba de la dorada más cara (550). Plateadas y doradas sin cambios.
- **Comprobado:** vitrina y partida en 412/360/1366 sin errores.

### 2/1/2027 — v1782 «La Tapadita: especiales más baratas»
- **Qué pidió Gonzalo:** «Son muy caros los precios para nuestras cosas, fijate bien, ajustalo en comparación al juego».
- **Referencia del juego:** ganar una partida da 🪙100–350, 1 vida 250, marcos 1250–5000, sobres de colección 3000. Como la especial **se pierde si te la ganan**, tiene que costar menos que algo que es tuyo para siempre.
- **Qué se hizo (tapadita.html?v=11):** Plateadas 150/175/200/225/250, Doradas 350/400/450/500/550, Legendarias 700/800/900/1000/1200 (la más cara queda por debajo del marco más barato). Antes iban de 300 a 3000. El sobre común sigue en 150.
- **Comprobado:** vitrina y partida en 412/360/1366 sin errores.

### 2/1/2027 — v1781 «La Tapadita: 15 especiales»
- **Qué pidió Gonzalo:** mandó otras 25 versiones especiales: «Lo mismo acá» (sin repetir personaje).
- **Qué se hizo (tapadita.html?v=10):** se sumaron los 6 personajes que no tenían especial: Brotecita Plateada 15 (🪙350, e10), Nutri Plateada 17 (450, e11), Piedrón Dorado 23 (900, e12), Escudo Dorado 24 (1100, e13), Nubi Legendaria 32 (2200, e14), Mulita Legendaria 31 (2100, e15). Total 15 especiales: los 15 personajes tienen una sola versión especial cada uno (5 plateadas, 5 doradas, 5 legendarias). Los ids e1–e9 no cambian.
- **Comprobado:** vitrina de 15 entra entera en 412; partida en 412/360/1366 sin errores ni imágenes rotas.

### 2/1/2027 — v1780 «La Tapadita: especiales plateadas, doradas y legendarias»
- **Qué pidió Gonzalo:** mandó 20 versiones especiales (ChatGPT le repitió personajes): «que no se repitan… para que sea más emocionante, todas distintas; elegí vos cuál usar la dorada, legendaria y plateada».
- **Qué se hizo (tapadita.html?v=9):** 9 especiales, **un personaje distinto cada una** (`assets/tapadita/figus/*-plata|oro|leyenda.webp`): Plateadas → Murci 15 (🪙300), Cascarudo 16 (400), Lechucita 18 (500); Doradas → Vientito 22 (800), Coralina 24 (1000), Mamboretá 25 (1200); Legendarias → Estrellita 30 (2000), Escarcha 33 (2500), Brasita 35 (3000). Ids e1–e9 (e3 pasó a ser Lechucita Plateada). Quedaron sin usar las otras 11 versiones repetidas.
- **Comprobado:** vitrina de 9 y partida en 412/360/1366 sin errores ni imágenes rotas.

### 2/1/2027 — v1779 «La Tapadita: más difícil»
- **Qué pidió Gonzalo:** «nivel 1 todo lo que pongo doy vuelta siempre, es demasiado fácil».
- **Qué se hizo (tapadita.html?v=8):** puntos ocultos: Patio 2×10 %, Vereda 2×8,5 %, Bosque 1×10 %, Playa 1×8 %, Azotea 1×6 %. Fuera del punto casi nada (hasta 25 % de calidad a menos de 8 % de distancia). Chance por figurita = 0,03 + 0,72×calidad − valor×0,006. Tras un tape fallido el punto se corre solo 2–7 % (se puede aprender de dónde estaba); si alguien embocó, 13–26 %. Simulación: tape al azar da vuelta algo ~24 % en Patio y ~12 % en Azotea; apuntando a donde estaba el punto, ~55 % en Patio y ~40 % en Azotea (antes Patio al azar ~58 %).
- **Comprobado:** 412/360/1366 sin errores.

### 2/1/2027 — v1778 «La Tapadita: figuritas con personajes propios»
- **Qué pidió Gonzalo:** mandó 15 personajes hechos con ChatGPT (prompt que le armó Claude: solo el dibujo, fondo círculo azul/violeta, sin texto ni marco) para usar como figuritas.
- **Qué se hizo (tapadita.html?v=7):** las 15 imágenes en `assets/tapadita/figus/*.webp` (320×320) reemplazan a las figuritas de avatares. Nombres y valores (puestos por Claude, se pueden cambiar): Piedrón 8, Brotecita 5, Vientito 9, Nubi 3, Coralina 7, Nutri 4, Escudo 6, Mulita Rayo 6, Cascarudo 2, Estrellita 5, Escarcha 7, Murci 3, Lechucita 4, Mamboretá 8, Brasita 10. Especiales de la vitrina con los mismos personajes y marco especial: Nubi Brillante, Escarcha Brillante, Piedrón Dorado, Mamboretá Dorada, Coralina Leyenda, Brasita Leyenda (mismos ids e1–e6 y precios). Las colecciones guardadas con ids viejos (c15–c30) se pasan a una común al azar. Ícono nuevo con Brasita y Nubi.
- **Comprobado:** 412/360/1366 sin errores ni imágenes rotas.

### 1/1/2027 — v1777 «La Tapadita: sobres, colección y mano lista»
- **Qué pidió Gonzalo:** «la mano tiene que aparecer ya acá» (en el turno del tape); «¿vos podés dar vuelta las dos según fuerza?» (sí, ya se podía); «en realidad perdés cuando te quedás sin figuritas, luego se les da otro sobre nuevo mirando un anuncio o con monedas comprando el sobre»; «antes de arrancar, después de encontrar rival, una animación que se abra un sobre de verdad, se corte y aparezcan las 5».
- **Qué se hizo (tapadita.html?v=6):** **colección guardada** en `gya_tapadita.mias` (ids; la primera vez se regala un sobre de 5; se guarda en cada tape, así salir a mitad no hace trampa). Cada partida se juega con **5 de tus figuritas** al azar (la especial, si tenés, siempre va); el resto queda guardado. La partida sigue **hasta que uno se queda sin figuritas** (tope de seguridad 40 rondas). Sin figuritas → popup «🎴 Sobre»: **ver un anuncio** (`parent.GYAAds.reward()`, solo app Android; en la web aparece deshabilitado con aviso) o **comprar con 🪙150**; también hay «🎴 Sobres de figuritas» en el menú. **Animación del sobre** (`animSobre`): cae, se sacude, una tijera corta la tapa, la tapa sale volando, suben las figuritas desde adentro, se acomodan y se dan vuelta, «¡Estas son tus 5!». Sale después de «Rival encontrado» y al abrir un sobre comprado. **Mano lista**: en el turno del que tapea la mano queda a la vista (la tuya abajo, la del rival arriba, moviéndose apenas) y baja al tapear. Vitrina: la especial entra a tu colección (una sola a la vez, 🔒 las demás). Manos con muchas figuritas se achican (y «+N» si pasan de 20). Reglas actualizadas (ES/EN/RU).
- **Pendiente (para después, NO hacer todavía):** figuritas especiales / sobres especiales pagables con **PayPal** (Gonzalo: «después quiero hacer»). Ojo: el dinero real está en pausa («PAUSA DE DINERO REAL») y en Android Google Play exige su facturación para bienes digitales.
- **Comprobado:** 412/360/1366 sin errores: animación del sobre, mazo de 5 + resto guardado, perder las 5 y que la colección quede con el resto, quedarse en 0 → sobre con monedas → +5.

### 1/1/2027 — v1776 «La Tapadita: dificultad más humana»
- **Qué pidió Gonzalo:** «no tienen que ser imposibles, sino no tiene gracia; tiene que ser medio normal, difícil, como un comportamiento humano».
- **Qué se hizo (tapadita.html?v=5):** puntos ocultos más grandes (Patio 3×14 %, Vereda 2×13 %, Bosque 2×11 %, Playa 1×13 %, Azotea 1×10 %) y medidor más lento (1300→880 ms por ida y vuelta según escenario; se acelera 3 % por ronda, tope 18 %). Dentro de la ronda los puntos ya no saltan a cualquier lado: **se corren un poco** (3–10 % si nadie dio vuelta nada, así se aprende de dónde estaban; 13–26 % si alguien embocó, para que no se repita). En cada ronda nueva arrancan en lugares nuevos. Cerca del punto también hay algo de chance (hasta 35 %, a 15 % de distancia).
- **Comprobado:** partidas completas en 412, 360 y 1366 sin errores; se ve el corrimiento chico tras un tape fallido y grande tras uno que emboca.

### 1/1/2027 — v1775 «La Tapadita: puntos verdes ocultos»
- **Qué pidió Gonzalo:** «no tiene que haber zona verde, es como lo que piense la otra persona… hay puntos verdes que cambian, difíciles, varían, ocultos»; «tenés 5 tapes, vamos a llamarlos rondas; si embocás dónde está, después tiene que variar, porque sino sigue apuntando ahí y gana siempre».
- **Qué se hizo (tapadita.html?v=4):** el medidor ya no muestra la zona: la fuerza justa está en **puntos verdes ocultos** que **cambian de lugar en cada tape** (también los del rival). Después de cada tape se muestran 1,6 s junto con una raya blanca donde soltaste, para ver si te quedaste corto o te pasaste. Por escenario (`ESC.pts`/`zona`): Patio 3 puntos de 10 %, Vereda 2 de 9 %, Bosque 2 de 7 %, Playa 1 de 8 %, Azotea 1 de 6 %; el medidor se acelera por escenario y por ronda; ya no hay zona que se mueve. Partida de **5 rondas** (antes 6). Textos del picker y de las reglas en ES/EN/RU.
- **Comprobado:** partidas completas en 412, 360 y 1366 sin errores; los puntos cambian en cada tape y no se ven antes de soltar.

### 1/1/2027 — v1774 «La Tapadita: escenarios y dificultad»
- **Qué pidió Gonzalo:** «tiene que tener escenarios tipo jugar en un bosque», «es como muy fácil, falta una dificultad, es seleccionar lo verde y ta»; y «ni bien aparecen las figuritas aparece la mano».
- **Qué se hizo (tapadita.html?v=3):** al tocar «Jugar online» se elige escenario (se guarda en `gya_tapadita.esc`): 🏫 Patio de la escuela ⭐, 🏘️ Vereda del barrio ⭐⭐, 🌳 Bosque ⭐⭐⭐, 🏖️ Playa ⭐⭐⭐⭐, 🌬️ Azotea con viento ⭐⭐⭐⭐⭐. Cada uno cambia el piso (baldosas, tierra con hojas, arena con caracoles, techo con viento animado), el fondo y la dificultad (`ESC`: tamaño de la zona verde 20 %→8,5 %, velocidad del medidor, zona que se mueve, y qué tan seguido emboca el rival 45 %→74 %). La zona verde **cambia de lugar en cada tape**, tiene una franja amarilla de «¡Perfecto!», el medidor se acelera con las rondas y fuera de la zona casi no se da vuelta nada. Aviso al soltar: Perfecto / Buen tape / Muy flojo / Te pasaste. El rival también usa el medidor (se ve cómo lo llena). Más pausa antes del primer tape (2,4 s después de poner las figuritas; el rival espera 1,8–2,6 s). Revancha y Otra partida mantienen el escenario.
- **Comprobado:** los 5 escenarios en 412, bosque en 360 y 1366, sin errores (se arregló un error de un tape pendiente al volver al menú).

### 1/1/2027 — v1773 «La Tapadita: la figurita comprada se pierde»
- **Qué pidió Gonzalo:** si te ganan la figurita comprada, «la perdés obviamente».
- **Qué se hizo (tapadita.html?v=2):** al terminar, si la figurita comprada quedó en las figuritas del rival, se saca de `gya_tapadita.compradas` (y deja de estar puesta); el final la muestra con «💔 Perdiste tu figurita X: ahora es de <rival>». Si la recuperás con un tape antes del final, la conservás. Vitrina y reglas dicen «si te la ganan, la perdés» (ES/EN/RU).
- **Comprobado:** con Dorada Joaco puesta y ganada por el rival, al final desaparece de la colección; sin errores.

### 1/1/2027 — v1772 «La Tapadita» (prueba, solo Gonzalo)
- **Qué pidió Gonzalo:** un juego de «la tapadita / el tape» (así se le dice en Uruguay; en Argentina «chupi», en Brasil «bafo»; OJO: en Argentina «tapadita» es otro juego, tirar figuritas para tapar las del otro). «Cada uno arranca con 5 cartas aleatorias y la máquina con cartas de mayor valor», «yo puedo ver las figuritas de la máquina y elegir cuáles quiero sacarle», «algunas que cuesten monedas», «de 5 una con moneda nomás», «andá armándolo para mí solamente».
- **Qué se hizo:** `tapadita.html` (iframe) + entrada `tapadita` en extensiones.js con `soloGonzalo:true` (ícono `assets/tapadita/icono.webp`, hecho con PIL con los avatares). Figuritas propias: 31 comunes (avatares 01–31, apodos inventados, valor 1–10) y 6 especiales en la **Vitrina** (brillantes, doradas y leyendas, valor 15–35, 🪙300–3000; compra con `parent.puedePagarMonedas`/`parent.gastarMonedas`, se guardan en `gya_tapadita`).
- **Partida:** contra un rival online (bot; nunca «la máquina»). Cada uno 5 figuritas; el rival con las de valor 6+; si tenés una especial puesta, juega como 1 de tus 5 (solo una). Por ronda ves las del rival y **tocás la que querés sacarle**; el rival va por tu figurita de más valor. Las dos van al piso boca abajo y se turnan el **tape** (mantener TAPE, la fuerza sube y baja, soltar en la zona verde 60–80 %); cada figurita se da vuelta con probabilidad según la calidad del golpe (las de más valor cuestan un poco más). La que das vuelta es tuya; si no das vuelta ninguna, tapea el otro. La mano sale del lado del que tapea (la tuya de abajo, la del rival de arriba). 6 rondas o hasta que uno se quede sin figuritas; gana el que suma más puntos. La figurita comprada, si te la ganan, se pierde (v1773). Fin: Revancha / Otra partida / Menú. Sin energía ni anuncios todavía.
- **Pendiente de Gonzalo:** energía y anuncios; sala con amigos; si se publica para todos.
- **Comprobado:** partida completa en 412, 360 y 1366 sin errores; vitrina; no aparece para otros perfiles (extensionVisible false) y sí para Gonzalo (esAdministrador).

### 1/1/2027 — v1771 «Revisión de finales: Pool sin hueco»
- **Qué pidió Gonzalo:** «Sí» a revisar si los finales de los otros juegos quedan «muy separados» como el de Impostor Trivia.
- **Revisado (412 px, con reloj adelantado en Playwright):** Sopa Fugaz, Rueda de Letras, Frases en Giro, Memoria en Giro, Silabario, 100 Rioplatenses, Ahorcado, Tutti Frutti (resultados de ronda), popup de duelo (`Duelo.mostrarResultado`), Canicas y Pool. Todos son popups compactos y centrados; el único problema era el del Impostor Trivia (ya arreglado en v1770).
- **Qué se hizo:** Pool: el `#revTxt` (texto de revancha) reservaba 18 px vacíos entre «Jugar otra» y «Compartir resultado»; ahora `#revTxt:empty{display:none}`. pool.html?v=1771 / pool.js?v=1771.
- **No revisado:** Rosco (la presentación no dejó llegar al final en la prueba), Conga, Fut Tap, Triples, Reloj Mental, Línea de tiempo, Duelo de Conocimiento.

### 1/1/2027 — v1770 «Impostor Trivia con amigos: final compacto y centrado»
- **Qué pidió Gonzalo:** «Está muy lejos todo, centrá el título más abajo y juntá lo de abajo» (podio final de la sala con amigos), y mostrar «Ver todas las respuestas».
- **Qué se hizo (impostor-concurso.js):** al final de la sala (podio y cada respuesta de «Ver todas las respuestas»), la sección lleva la clase `ic-pod`: todo junto y centrado en la pantalla (la tabla ya no se estira). Arreglado además que la respuesta correcta salía en verde sobre fondo dorado, ilegible (el `.ok` global de index.html le ponía fondo): ahora es verde sin fondo. En la tele no cambia nada.
- **Comprobado:** sala de prueba con dos celulares (MultiBroker simulado), 10 preguntas: podio e historial en 412, 360 y 1366, sin errores.

### 1/1/2027 — v1769 «Canicas: anuncio después de cada partida + energía»
- **Qué pidió Gonzalo:** «Poné anuncios a Canicas después de una partida. Y para recuperar energía».
- **Qué ya estaba:** Canicas gastaba 1 ⚡ por partida contra rivales online (`Fichas.usar("bolitas")`; con amigos no), avisaba `GYAAds.complete("bolitas")` al terminar y, sin energía, mostraba el cartel de siempre (en Android con «ver un anuncio» +1 ⚡).
- **Qué se hizo:** en gya-ads-live.js Canicas cuenta como dos partidas (igual que Pool, Reloj Mental y Tutti): el anuncio sale al terminar **cada** partida, no cada dos (se mantiene el mínimo de 3 min entre anuncios). Script `gya-ads-live.js?v=canicas1769` (index y APP_SHELL del sw).
- **Comprobado:** con la última energía se juega y se gasta; en la revancha sale «Te quedaste sin energía» con Canicas, en 412 y 1366, sin errores. El anuncio real solo se ve en la app de Android.

### 1/1/2027 — v1768 Nota nueva: «Tatetí, batalla naval y cuadraditos»
- Tarea diaria, Parte B (día 1): nota `juegos-de-lapiz-y-papel-tateti-batalla-naval-cuadraditos` (≈830 palabras) en scripts/adsense/notas.py, con enlaces a Ahorcado, Palabras Cruzadas y Tutti Frutti. Datos usados: tatetí empata con juego perfecto; batalla naval de plástico de Milton Bradley en 1967; puntos y cuadraditos descrito por Édouard Lucas en 1889.
- Como siempre, `gen.py` pisa páginas arregladas a mano: se subió solo la nota (con el meta de AdSense, el Blog en las migas y Blog/Políticas en el pie puestos a mano), su entrada en notas/index.html y el sitemap (lastmod 2027-01-01).

### 1/1/2027 — v1767 «Canicas: se apunta solo deslizando + Dejala cerca de la pared»
- **Qué pidió Gonzalo:** «Que no se pueda hacer tap a dónde quiero pegarle, que sea solo deslizando, así es difícil», y que en el cartel de antes del 3-2-1 diga «dejarla cerca de la pared».
- **Qué se hizo (bolitas.html):** `arrastre.dedo` siempre es false: tocar la cancha ya no apunta la mano; solo se gira deslizando a los costados. Se corrigieron las píldoras («👆 Deslizá para apuntar · arrastrá tu canica por la raya» / «👆 Deslizá el dedo a los costados para apuntar») y «Cómo se tira» en ES/EN/RU. Cartel del arranque: «Decidamos quién arranca · Dejala cerca de la pared: el que queda más cerca arranca».
- **Comprobado:** un tap no cambia la puntería y deslizar sí, en 412, 360 y 1366, sin errores.

### 31/12/2026 — v1766 «Canicas: todo dice canica»
- **Qué pidió Gonzalo:** «Sí, cambiá (bolita por canica en todo el juego) y publicá para todos».
- **Qué se hizo:** en bolitas.html, todos los textos en español (primer argumento de `T()`, 21 textos) dicen canica/canicas en vez de bolita/bolitas: reglas, carteles, píldoras, fin de partida, Defendé tus canicas y mensaje por país. El juego ya era de todos desde v1764. El código, el id `bolitas`, `gya_bolitas` y el link `?bolitas=` no cambian.
- **Comprobado:** las reglas ya no dicen «bolita»; partida en 412, 360 y 1366 sin errores.

### 31/12/2026 — v1765 «Canicas: Pegale a las canicas del otro»
- **Qué pidió Gonzalo:** «Lo que dice pegale a la bolita del otro sería pegale a las canicas del otro».
- **Qué se hizo:** dicen «canicas» el nombre del modo («Pegale a las canicas del otro»), el cartel del arranque, la descripción del menú, la regla («pegarle a una canica del otro») y la descripción del lobby (también en i18n.js e i18n-ru-menu.js). El resto de los textos del juego siguen diciendo «bolita».

### 31/12/2026 — v1764 «Canicas publicado para todos»
- **Qué pidió Gonzalo:** «Dale» (publicar Canicas para todos y ponerlo en Novedades).
- **Qué se hizo:** se sacó `soloGonzalo` del juego `bolitas` («Canicas»). Ya iba primero en NOVEDADES. Ahora también está en el filtro «⚔️ Vs amigo» porque tiene sala. El récord dice «Bolsa de 50». Traducciones: «Canicas», la descripción y «Bolsa de 50» en i18n.js (EN) e i18n-ru-menu.js (RU). Los anuncios van como en la Conga (`GYAAds.complete` al terminar) y las fichas de energía con `Fichas.usar` contra rivales online.
- **Comprobado:** en 412 y 1366 el juego carga como «Canicas», sin `soloGonzalo` y sin errores.

### 31/12/2026 — v1763 «El juego Bolitas pasa a llamarse Canicas»
- **Qué pidió Gonzalo:** «Llamalo canicas, no bolitas, al juego».
- **Qué se hizo:** el nombre del juego en el lobby, el título de la pantalla, la invitación de WhatsApp, el «Ranking mundial de Canicas» y la etiqueta de los mensajes («[Canicas · variante de XX]») dicen Canicas. Nueva descripción del lobby: «Pegale a la bolita del otro y llevate las que toques». Adentro del juego, a cada pieza se le sigue diciendo «bolita». El id (`bolitas`), el archivo `bolitas.html` y el link `?bolitas=` no cambian.

### 31/12/2026 — v1762 «Bolitas: Defendé tus canicas»
- **Qué pidió Gonzalo:** «No pongas Defendé tus bolitas, poné Defendé tus canicas, suena raro».
- **Qué se hizo:** el botón, el título y el aviso dicen «Defendé tus canicas» (en inglés y ruso queda igual).

### 31/12/2026 — v1761 «Bolitas: meñique, revancha, rendirse, sala con amigos, Defendé tus bolitas, variante uruguaya y mensaje»
- **Qué pidió Gonzalo:** las bolitas meñique (las mini, como se les dice en Uruguay), revancha, la bandera de abandonar partida, la sala para jugar con amigos (invitación y unirse, como la Conga), «Defendé tus canicas» (como Defendé tu país, con el acumulado de bolitas), algo que indique que es la variante uruguaya y un botón de mensaje para que nos manden la variante de su país y la adaptemos.
- **Qué se hizo (bolitas.html):**
  - **Meñique:** tipo `menique` (8%, el ojo de gato bajó a 37%), `radioTipo()` le da R×0,62. Puede salir para tirar; está en las reglas.
  - **🏳️ Rendirse:** botón al lado de la ✕ durante la partida, con confirmación (`rendirse()`). La ✕ en plena partida también cuenta como rendirse. `terminar(rinde,motivo)` muestra «Te rendiste» o «X abandonó / se desconectó».
  - **🔁 Revancha:** al final; contra rivales online repite el mismo rival y «Otra partida» busca otro. En la sala hace falta que los dos toquen Revancha (`rev`), y arranca el anfitrión.
  - **👥 Sala con amigos (de a 2):** igual que la Conga: WhatsApp, link `?bolitas=1234&de=`, crear sala o entrar con el número. Usa el MultiBroker de la app con el tema `gyabol/<sala>`. Cada celular se ve como el jugador 0. El que tira manda `tiro` (ángulo y fuerza con el pulso ya puesto, tipo y bochón) y, cuando paran, `res` (dónde quedó cada bolita y cuáles tocó). El otro acomoda todo igual y resuelve igual, así los dos ven lo mismo. Mientras apuntás, `ap` (cada 220 ms, solo si cambia) le muestra al otro tu mano y la fuerza. `ST.nt` numera los tiros (los mensajes viejos o repetidos se ignoran; `tiro` y `res` se reenvían a los 1,8 s). Quién arranca: tira primero el anfitrión; si empatan, gana el anfitrión. Después de 45 s sin noticias, «se desconectó». extensiones.js deja entrar al invitado aunque el juego sea solo de Gonzalo (`gyaBolitasInvitacion`).
  - **🌎 Defendé tus bolitas:** como el «Defendé tu invicto» de la Conga: ranking del mes con 12 jugadores virtuales que crecen con `gyaTemporada.frac()`. Se suman todas las bolitas que te llevás en las partidas que arrancás desde ahí (`gya_bolitas_def`, se pone en cero cada mes; solo en este celular, sin servidor).
  - **Variante uruguaya:** cartel con la bandera en el menú y recuadro «VARIANTE URUGUAYA» arriba, entre los marcadores.
  - **✉️ ¿En tu país se juega distinto?:** formulario que guarda en `gya_contactos` (la bandeja ✉️ Mensajes de Gonzalo) con el prefijo «[Bolitas · variante de XX]».
- **Comprobado:** sala con dos páginas (MultiBroker simulado): 14 tiros, los dos terminaron con el mismo puntaje (6-5 / 5-6) y las bolitas en el mismo lugar; revancha arrancó en los dos; rendirse mostró «abandonó» al otro. Contra rivales online, en 412, 360 y 1366: Defendé, fin con +N bolitas, revancha, rendirse y formulario, sin errores. La meñique sale (R 4,3).

### 31/12/2026 — v1760 «Bolitas: el bochón se gana corriéndolo una cuarta»
- **Qué pidió Gonzalo:** «Moverlo una cuarta; la persona le pega y se hace una animación de la distancia que falta».
- **Qué se hizo (bolitas.html):** al tirar se guarda dónde estaba cada bochón de la cancha (`tiro.ini`). Si lo tocás pero lo movés menos de `CUARTA_PX`=56 px (≈20 cm), no te lo llevás. Si además no tocaste otra del rival, cuenta como errado. Animación `pintarCuarta()`: círculo punteado de una cuarta que crece desde donde estaba, línea amarilla con lo que se movió y tramo rojo titilando con lo que faltó, más el cartel «📏 Le faltaron N cm». Si llega: círculo verde y «💥 ¡Una cuarta! El bochón se gana». Reglas en ES/EN/RU.
- **Comprobado:** tiro suave (le faltaron 15 cm), el bochón quedó en la cancha y pasó el turno; tiro fuerte, me lo llevé y seguí tirando; sin errores.

### 31/12/2026 — v1759 «Bolitas: cancha más larga y el que pega sigue tirando»
- **Qué pidió Gonzalo:** «Un poco más larga la cancha y que el que emboca bolitas sigue tirando».
- **Qué se hizo:** R 8→7, pared 110→100, raya 700→730 (tirador en y=762), botones TIRAR y BOCHÓN bajados a y=796, recuadros de arriba a y=76. Si le pegás a alguna, después de llevártelas seguís tirando vos (cartel «· seguís tirando»); si errás, tira el otro. Reglas en ES/EN/RU.
- **Comprobado:** tiro que pega → vuelve a ser tu turno (turno 0, fase apunta) en 412, 360 y 1366 sin errores.

### 31/12/2026 — v1758 «Bolitas: te llevás las que tocás + todas iluminadas»
- **Qué pidió Gonzalo (captura):** «Que me ilumine en amarillo todas las que puedo pegarle; y se lleva las que le pega: le pegó a una, se lleva una; si hay montones, con fuerza puede llevarse 3, un tiro como en bolos, pegándole a un costado para tocar otra».
- **Qué se hizo (bolitas.html):** todas las bolitas del rival tienen el aro dorado que late (se sacó el cartel «PEGALE»). Cada tiro arma la cadena de toques (`tiro.toc`): tu bolita y todo lo que choca con algo de la cadena, de rebote también. Si tocaste al menos una del rival, te llevás tu bolita y todas las de la cadena; las demás siguen en la cancha. Cartel «¡Le pegaste a N! Te llevás N+1 (con la tuya) · quedan X». Píldora «🎯 Te llevás las que toques»; reglas y menú en ES/EN/RU.
- **Comprobado:** con 3 rojas en fila y un tiro fuerte me llevé 4 (3 + la mía) y las otras 2 quedaron; sin errores.

### 31/12/2026 — v1757 «Bolitas: deslizar al revés y cancha todavía más larga»
- **Qué pidió Gonzalo:** «El desliz está al revés: deslizo a la derecha y va a la izquierda, que sea al revés; y más larga la imagen, va mejorando».
- **Qué se hizo:** al deslizar, el giro ahora va al revés que antes (`a0-(dx)*0.005`): la mano (el brazo) sigue al dedo. Tocar lejos sigue apuntando al dedo. Cámara más alta: R 10→8 y pared 130→110 (los recuadros de arriba bajaron a y=82).
- **Comprobado:** deslizar 80 px a la derecha giró de −1,57 a −1,97; 412, 360 y 1366 sin errores.

### 31/12/2026 — v1756 «Bolitas: lo de acumular solo en las reglas»
- **Qué pidió Gonzalo:** «No pongas “o tirá a otro lado y acumulá”; que esté en las reglas, si no pueden hacerlo, es obvio».
- **Qué se hizo:** la píldora quedó «🎯 Pegale y te llevás N»; la explicación de acumular sigue solo en «Cómo se juega».

### 31/12/2026 — v1755 «Bolitas: acumular es decisión de uno + cancha más larga»
- **Qué pidió Gonzalo:** «La idea no es siempre pegarle a la bolita: podés elegir acumular si querés llevarte más, es decisión de uno» y «hacé más larga la pantalla para que sea más difícil, más vista de arriba».
- **Qué se hizo (bolitas.html):**
  - La píldora dice «🎯 Pegale y te llevás N · o tirá a otro lado y acumulá»; las reglas lo explican en ES/EN/RU (tu bolita queda para que el otro le pegue).
  - La máquina también elige acumular: con menos de 5 en juego y bolsa con más de 10, a veces (45% con 1-2 en juego, 25% con 3-4) tira a un lugar libre en vez de pegar.
  - Cámara más alta: R 15→10 (bolitas más chicas; el bochón sigue siendo 1,75 veces más grande), mano escalada con R (`E=1.3*R/15`) y pared en 130 (antes 150). La cancha queda más larga y cuesta más pegarle.
- **Comprobado:** partida completa sin errores; 412, 360 y 1366 sin errores; captura con la cancha más larga.

### 31/12/2026 — v1754 «Bolitas: la máquina tira más fuerte»
- **Qué pidió Gonzalo (captura):** «La máquina siempre tira muy suave, quedan acá o más atrás; que puedan llegar a la pared».
- **Qué se hizo (`planBot`):** sin bolita a la que pegarle, la máquina tira a cualquier altura, casi siempre lejos y muchas veces hasta la pared. Cuando apunta a una bolita, 1 de cada 3 tiros se pasa largo (hasta +420 px).
- **Comprobado:** 11 tiros de la máquina terminaron entre y=166 y 302 (la pared está en 165), sin errores.

### 31/12/2026 — v1753 «Bolitas: una sola variante para todos»
- **Qué pidió Gonzalo:** «Va a haber solo una variante, la que armamos, para todos, mientras; después vemos».
- **Qué se hizo:** todos los países juegan «Pegale a la del otro» (`varPais()` devuelve "uy"); se sacaron los botones de variante del menú. La Troya queda en el código, se abre solo con `?var=troya`, **pendiente** hasta que Gonzalo decida.

### 31/12/2026 — v1752 «Bolitas: bolsa de 50»
- **Qué pidió Gonzalo:** «50» (la bolsa de «Pegale a la del otro», que había quedado en 40).
- **Qué se hizo:** `ST.bolsa=esUY()?50:100` y las reglas dicen 50 en ES/EN/RU. La Troya sigue con 100.

### 31/12/2026 — v1751 «Bolitas: sin hoyo, “Pegale a la del otro”, botón bochón y 3-2-1»
- **Qué pidió Gonzalo:** «El hoyo sacalo. El que queda más cerca saca, esas dos bolas quedan. Desde la línea trazada le pegás a la del contrario; si no pegás siguen acumulando canicas. Las que pegás al contrario son las que te llevás. Si querés tocás un botón de bochón, uno solo que puedas usar, y avisar. En la bolsa siempre tienen que salir distintas bolas». Además: «el cartel aparece un segundo; que dure para leerlo y después 3, 2, 1, ya y arrancás».
- **Qué se hizo (bolitas.html):**
  - Ya no hay hoyo en ninguna variante. La uruguaya ahora es «Pegale a la del otro»: después del tiro a la pared las dos bolitas quedan en la cancha. Cada tiro es una bolita nueva de la bolsa (tipo y color al azar, nunca bochón) que se tira desde la raya y se puede correr a lo largo de la raya. Si tocás una bolita del rival (aro rojo) te llevás TODAS las de la cancha (`cobrar`); si errás, tu bolita queda y se acumulan. Bolsa de 40 (100 era muy larga; desde v1752 son 50); cuando se vacía, gana el que tiene más (el bochón vale 3).
  - Botón 💥 BOCHÓN (abajo a la izquierda, en las dos variantes): una vez por partida tu tiro es con el bochón (grande y pesado), con cartel «¡Vas con el bochón! Solo una vez por partida». El recuadro dice «💥 bochón x1» o «bochón usado». La máquina lo usa una vez cuando hay muchas en juego. En la Troya vale para un solo tiro.
  - Al empezar, el cartel «Decidamos quién arranca» dura 3,4 s y después sale la cuenta 3, 2, 1, ¡YA! en grande con pitidos (`cuentaAtras`).
  - Reglas y menú en ES/EN/RU.
- **Comprobado:** partida uruguaya completa hasta vaciar la bolsa (20 a 22) sin errores; bochón tocado → tiro con bolón; la Troya sigue bien; 360 y 1366 sin errores.

### 31/12/2026 — v1750 «Bolitas: arranca el que queda más cerca de la pared»
- **Qué pidió Gonzalo:** «Vamos a hacerlo de esta manera porque muchas modalidades van a ser así: decisión, el que queda más cerca de la pared arranca».
- **Regla para todos los juegos de bolitas:** el «Decidamos quién arranca» es tirar desde la raya hacia la pared; arranca el que queda más cerca (`paredD`). Si pega fuerte rebota y queda lejos. En este tiro el hoyo no atrapa.
- **Qué se hizo (bolitas.html):** `arrimar` / `resolverArrime` miden la distancia a la pared; la pared titila en dorado con «🎯 A LA PARED»; las líneas punteadas van de cada bolita a la pared; textos y reglas en ES/EN/RU. El bot apunta a la pared con error. En Uruguay, el que gana el saque igual se ubica en el hoyo.
- **Comprobado:** en las dos variantes (tu bolita a 0,5 px de la pared, el rival a 72 px → «¡Quedaste más cerca!») y la partida sigue sin errores.

### 31/12/2026 — v1749 «Bolitas: colores, apuntar tocando y a qué tirarle»
- **Qué pidió Gonzalo (video):** «no cambian nunca las canicas de color», «la mano tipo tocar con el tap la dirección, donde quiero, no solo deslizando; a veces deslizo y no va donde quiero», «no entiendo, ¿hay que pegarle a la canica o al hoyo?».
- **Qué se hizo (bolitas.html):**
  - Cada uno tira con una de SUS bolitas (`tiradora()`): tipo y color al azar de las que tiene, nunca el bochón. Un aro azul (vos) o rojo (el rival) dice de quién es, y el recuadro de arriba muestra tu bolita actual.
  - Apuntar: si tocás lejos de tu bolita, la mano apunta al dedo y lo sigue; si tocás cerca o atrás de la raya, se desliza a los costados como antes.
  - Objetivo marcado: un aro dorado que late con «🎯 AL HOYO» o «🎯 PEGALE» sobre la bolita del rival, y la píldora dice «Primero tirá al HOYO (o dejala a una cuarta)» / «Ya hiciste hoyo: ahora pegale a la bolita de X». Reglas ES/EN/RU actualizadas.
  - Ya no se puede arrastrar la bolita dentro de la cuarta del hoyo para «hacer hoyo» sin tirar.
- **Comprobado:** tocar en (300,300) apuntó justo ahí y al mover el dedo a (100,300) la mano lo siguió; las bolitas salen de distintos tipos (carey, lechera…); sin errores.

### 31/12/2026 — v1748 «Contador de quién juega más cada juego en el mes»
- **Qué pidió Gonzalo:** «Necesito un ranking de qué persona juega más un juego en el mes… los top 5». Eligió verlo él, acá en el chat (no en el juego).
- **Por qué hubo que agregar algo:** no había ningún registro en el servidor de cuántas veces juega cada uno (el respaldo público `usuarios` es `solo_social` y solo trae `gya_ultimo_juego`).
- **Qué se hizo (extensiones.js, `contarJugada`):** cada celular con nombre de perfil cuenta en el mes las entradas a cada juego (`e`, al abrirlo) y las partidas terminadas (`p`, cuando el juego llama `gyaPartidaTerminada`). Lo guarda en `gya_jugadas_mes` y lo sube a `gya_ranking` con grupo `jugadas_AAAA-MM`, apodo = nombre del perfil y estado_juego `{e:{juego:n},p:{juego:n},pais}`, con la clave pública, como el embudo de Doña Rosa. Cada mes arranca de cero.
- **Para sacar el top 5:** leer `gya_ranking?grupo=eq.jugadas_AAAA-MM&select=apodo,estado_juego` (clave publishable) y ordenar por juego. Los datos arrancan el 31/12/2026: diciembre casi vacío, enero 2027 es el primer mes completo.
- **Comprobado:** en el navegador, abrir el Ahorcado subió `e.ahorcado-rioplatense:1` y terminar la partida subió `p:1` (con Supabase interceptado en la prueba).

### 31/12/2026 — v1747 «Bolitas: apuntar es cosa tuya»
- **Qué pidió Gonzalo:** «Donde la máquina pone la bola siempre le pegás y sacás, es como muy fácil… no tenés ni que mover la mano».
- **Qué se hizo:** la mano ya no arranca apuntando justo al objetivo: arranca torcida entre 0,35 y 0,75 rad para un lado al azar (`desviar()`), así que hay que deslizar el dedo para apuntar (en el arrime al hoyo también). En Uruguay la máquina pone su bolita a 190 px o más del hoyo, y su puntería al tirarle a tu bolita depende de la distancia (error .1+d/1000 rad): de cerca pega seguido y de lejos casi nunca, así que conviene poner la tuya lejos.
- **Comprobado:** partida uruguaya completa sin errores; la máquina ahora erra y te deja tirar.

### 31/12/2026 — v1746 «Bolitas: dos variantes por país (Uruguay al hoyo / La Troya argentina)»
- **Qué pidió Gonzalo:** «Hagamos dos variantes argentina Uruguay: argentina el hoyo Troya y Uruguay así como imágenes que adjunto» (capturas «Cómo se jugaba en Uruguay»), y después que el bochón vale más y cuesta sacarlo.
- **Qué se hizo (bolitas.html):** la variante se elige por país (`paisOrigenActual()`: UY → «Bolitas al hoyo», el resto → «La Troya»); Gonzalo tiene dos botones en el menú para cambiarla y se puede forzar con `?var=uy|troya`.
  - Uruguay: saque al hoyo (el más cerca es J1); cada uno pone 5 bolitas de la bolsa; J1 va al hoyo y J2 pone su bolita donde quiera (arrastrar + LISTO); J1 le tira: si le pega se lleva una y se vuelve a empezar, si erra tira el otro; el que no está habilitado tiene que «hacer hoyo» (adentro o a una cuarta = 58 px) para poder tirarle, si no queda donde quedó; se tira desde donde quedó la bolita, con margen de una cuarta (círculo celeste, arrastrándola) o dos si fue hoyo seco. Gana el que le saca todas al otro.
  - La Troya: salen 8 de la bolsa a la ronda; las que sacás afuera son tuyas y seguís tirando desde donde quedó tu bolita; si no sacás ninguna, tira el otro; ronda vacía → salen 8 más; bolsa vacía → gana el que tiene más. El bolón se llama «bochón» acá y vale 3.
  - Física: la masa ahora va con r³ (antes r²), así que una bolita sola casi no mueve al bochón (prueba: tiro fuerte lo corrió 25 px).
- **Comprobado:** partidas completas en las dos variantes sin errores; 412, 360 y 1366 cargan bien.
- **Pendiente / a confirmar con Gonzalo:** si el bochón «se pide» para usarlo como tirador; reglas no documentadas en internet (La Voz: un solo golpe, no mover fuera de turno, jugar con la misma cantidad que el rival, cosa que ya se cumple).

### 31/12/2026 — v1745 Bolitas: primero en Novedades y en Desafíos
- Gonzalo: «no lo veo en mi usuario». Estaba al final de «🏆 Desafíos». Ahora va primero en NOVEDADES y primero en Desafíos (sigue con soloGonzalo: los demás no lo ven).

### 31/12/2026 — v1744 Bolitas: se apunta moviendo el dedo a los costados, sin línea
- Gonzalo: «el dedo tenemos que moverlo izquierda-derecha como el pool, sin línea, para dirigir a cuál tirarle». Arrastrar de costado gira la mano (0,005 rad por px, desde donde estaba); se sacó la línea de apunte (también la del rival). Cartel «👆 Dedo a izquierda o derecha para apuntar». bolitas.html?v=2.

### 31/12/2026 — v1743 Bolitas (canicas): juego nuevo, solo Gonzalo
- Gonzalo pidió un juego de bolitas con la animación tipo Pool: «la persona tira con su fuerza como en el Fut Tap, tiene que embocar a la bolita; si no emboca se siguen acumulando, el que emboca se lleva todas; una bolsa con 100 bolitas de donde van saliendo». La mano: «la bolita entre el gordo y el índice, queda en el medio y apuntás». Para empezar primero pidió piedra, papel o tijera y después lo cambió (según las reglas que encontró): «sale algo que dice decidamos quién arranca y tiramos» al hoyo.
- `bolitas.html` (canvas 412×860): patio de tierra con muro de ladrillo, hoyo, ronda dibujada y bolsa de arpillera con contador. «Decidamos quién arranca»: cada uno tira una vez al hoyo, se marcan las distancias y arranca el más cerca (si cae en el hoyo, «¡Al hoyo!»). Después salen 4 a la ronda; tu bolita entre el pulgar y el índice: arrastrás para apuntar (línea corta) y mantenés TIRAR (la fuerza sube y baja en 1,6 s, soltás; los tiros muy fuertes tiemblan un poco). Si tocás alguna, te llevás todas (vuelan a tu marcador); si no, salen 2 más. Turnos alternados; se vacía la bolsa y gana el que juntó más.
- Tipos que salen de la bolsa (lista que pasó Gonzalo): ojo de gato 45 %, agüita 20 %, lechera 12 %, carey 8 %, petrolera 7 %, galaxia 3 % (negra con brillitos, la más valiosa) y bolón 5 % (el doble de tamaño y más pesado). Al final dice cuántas de cada una juntaste.
- Modo: Jugar online contra rivales online (bot: apunta con error y elige fuerza). ES/EN/RU. Energía (`Fichas` «bolitas»), anuncio al terminar. Entrada `bolitas` con soloGonzalo:true en extensiones.js; ícono assets/bolitas/icono.webp. Pendiente si lo pide: jugar con amigos, Defendé tu invicto.

### 31/12/2026 — v1742 Conga: en la pierna de 4 con comodín, el número que falta ya está usado
- Gonzalo: «si ya hay juego de 3 3 3 y un comodín y el bot tiene el 3 que falta, no se puede poner porque lo usó el comodín; se bloquea avisando que ya se usó el número» (igual que en la escalera, v1737).
- `entraEn`: en un juego de mismo número de 4 cartas con comodín (3 naturales + comodín), la carta del palo que falta no se engancha y sale «🃏 Gonzalo usó el comodín como el 3 de basto: X no lo puede enganchar». Con 2 naturales + comodín sí se puede agregar otro 3 (quedan 2 palos libres). Las 3 variantes. conga.html?v=23.

### 31/12/2026 — v1741 Conga: sin el destello verde al abrir
- Gonzalo (video): «cuando arranca la Conga hace un verde, que vaya directo al popup». El iframe de la Conga en extensiones.js tenía fondo verde (#0d2a1c, de cuando la mesa era verde) y se veía un instante mientras cargaba. Ahora es violeta #24163f (el mismo de la mesa), así pasa directo al menú. conga.html?v=22.

### 31/12/2026 — v1740 Conga: botón «🏠 Crear sala» en Jugar con amigos
- Gonzalo (captura): «poné el crear sala también». Debajo de «Copiar link» hay un botón dorado «🏠 Crear sala» (ES/EN/RU) que crea la sala sin abrir WhatsApp ni copiar nada y muestra «Tu sala» con el número grande para pasarlo como quieran. conga.html?v=21.

### 31/12/2026 — v1739 Popup de la Conga: la imagen ya no da error
- Gonzalo: «la imagen del popup de la Conga dio error». En v1735 se borró `popup-es.webp` (se cambió por `popup-es2.webp`); un celular que todavía tenía el tele.js anterior pedía el archivo borrado. Se volvió a poner `assets/conga/popup-es.webp` (misma imagen nueva, del 1 al 7 de oro) y la imagen del popup, si falla, reintenta con la otra y, si tampoco carga, se esconde el recuadro en vez de mostrar la imagen rota. Regla: no borrar imágenes que use una versión publicada; dejar el archivo viejo.

### 30/12/2026 — v1738 Conga: se corta con 3 o menos (antes menos de 3)
- Gonzalo (captura con «Sueltas: 3»): «otra aclaración, es 3 o menos de 3, en la conga». `VARS.conga.max=3`: se corta con 3 o menos sueltos. Reglas ES/EN/RU («suma 3 o menos») y la descripción del lobby («cortá con 3 o menos»). Chinchón y Rummy siguen con 5. conga.html?v=20.

### 30/12/2026 — v1737 Conga/Chinchón/Rummy: el comodín queda fijo, no se engancha la carta que reemplaza
- Gonzalo (captura): «mi juego era 3, 4 y comodín, el comodín era por el 5; la persona tenía el 5 y lo puso. No puede, yo lo usé para ese juego; capaz poner "Gonzalo ya usó el 5 como comodín"».
- Antes el enganche dejaba «correr» el comodín (3-4-J + el 5 real → 2-3-4-5-J). Ahora en una escalera con comodín, el comodín queda en el lugar donde se bajó (`escFija`/`entraEn`): solo se engancha por las puntas (al 3-4-J le entra el 2 o el 6, no el 5). Si alguien tiene justo la carta que hace el comodín, sale «🃏 Gonzalo usó el comodín como el 5 de oro: Andre no lo puede enganchar» (o «Usaste…» / «no podés enganchar el tuyo»), ES/EN/RU. En los juegos de mismo número (piernas) no cambia nada. Las 3 variantes. conga.html?v=19.

### 30/12/2026 — v1736 Chinchón y Rummy: reglas del corte como el reglamento que pasó Gonzalo
- Gonzalo pasó capturas de las reglas del Chinchón (ConectaGames): 7 cartas y una boca arriba al pozo, cortar con 5 o menos combinando 4–7 cartas, −10 con todo combinado, comodín 25, chinchón = 7 seguidas del mismo palo sin comodín, afuera al pasar 100, enganchar (acomodar) al final.
- Ya estaba igual casi todo. Agregado solo en Chinchón y Rummy (`reglasCh` en VARS; la Conga no se tocó): no se puede cortar con los 2 comodines en la mano; si alguien corta con −10, nadie engancha (en el resultado: «Cortó con −10: no se puede enganchar»); máximo 3 sueltas para cortar (en la práctica ya pasaba siempre). El botón Cortar, «¡Podés cortar!» y los bots usan la misma regla (`corteOK`). Reglas ES/EN/RU actualizadas.
- Gonzalo confirmó: «en la Conga está todo ok lo que tenemos» → la Conga NO lleva estas reglas (sí se corta con 2 comodines y se engancha después del −10). No cambiarla.
- No se puso: «chinchón no válido −50» (el juego valida solo, no se puede cantar mal) ni «si el que cortó llega al máximo y los demás lo pasan, gana el que no cortó» (raro; queda como hoy: gana el último que no pasó 100). conga.html?v=18.

### 30/12/2026 — v1735 Conga: la conga (las 7 en escalera) es sin comodín
- Gonzalo: «la conga igual se hace sin comodín, del 1 al 7».
- `VARS.conga.sinJ=true`: como en el Chinchón, las 7 en escalera del mismo palo ganan la partida solo sin comodín; con comodín es un corte normal. Reglas: «(las 7 en escalera, sin comodín) gana de una» en Conga y Chinchón (ES/EN/RU). Rummy sigue igual.
- Popup de la Conga/Chinchón: arte nuevo `assets/conga/popup-es2.webp` con solo el 1 al 7 de oro (sin el comodín); se borró `popup-es.webp`. conga.html?v=17.

### 30/12/2026 — v1734 Popup único «¡Llegó la Conga / el Chinchón / el Rummy!»
- Gonzalo: «haceme un popup de la Conga, Chinchón y Rummy para poner cuando entren».
- tele.js `mostrarConga()`: sale UNA sola vez por celular (`gya_pop_conga_visto`), como el de Fut Tap: en el lugar del popup de inicio de ese día (si ya le salió otro ese día, sale al día siguiente; si falta el de Fut Tap, primero ese). Mismas reglas: no en Android-navegador, no con invitaciones por link, no con otro cartel abierto, no el día de «Instalá» en iPhone. `?conga=0` lo saltea.
- Según el país de origen: Uruguay «¡Llegó la Conga!», Argentina «¡Llegó el Chinchón!», el resto «Rummy» (ES/EN/RU). Violeta con borde dorado, chips Rivales online / Jugá con amigos / Defendé tu invicto, botón «▶ Jugar …» abre `conga`. Arte nuevo: `assets/conga/popup-es.webp` (1 al 7 de oro + comodín) y `popup-fr.webp` (A al 7 de corazones + joker), hechos con las cartas propias sobre el paño violeta.
- Probado: UY, AR, EN y RU; sale, abre el juego y al recargar no vuelve. tele.js?v=lg1734.

### 30/12/2026 — v1733 Conga: arrastrar una carta al mazo ya no queda «trancado»
- Gonzalo: «cuando levanto una del mazo y la quiero tirar me deja arrastrarla al mazo y queda tipo trancado; que directamente diga no permitido».
- Ahora, al pasar una carta arrastrada sobre el mazo, el mazo se pone rojo; si la soltás ahí suena «mal», sale «🚫 En el mazo no se tira: arrastrala al pozo» y la carta vuelve sola a su lugar en la mano. Soltarla fuera de la mano (no en el pozo) también la devuelve con «Para tirarla, soltala sobre el pozo» (antes la metía en un lugar raro de la mano). Arrastrar al pozo sigue tirando. ES/EN/RU, Conga, Chinchón y Rummy. conga.html?v=16.

### 30/12/2026 — v1732 Conga: la jugada del rival se ve volar (ya no parece que te toca antes de que tire)
- Gonzalo: «te deja agarrar del mazo apenas levantó el rival, contra un bot». La lógica estaba bien (el bot levantaba y 1–2 s después tiraba), pero la tirada aparecía de golpe en el pozo sin animación y parecía que te tocaba sin que el rival hubiera tirado.
- Ahora la carta vuela: al levantar, del mazo (dorso) o del pozo a la casilla del rival; al tirar, sale de su casilla y cae en el pozo (650 ms). Mientras vuela, el pozo muestra la carta de antes, el mensaje sigue «Juega <rival>…» y no se puede levantar; recién cuando cae dice «Te toca». Igual en Conga, Chinchón y Rummy (y en la sala con amigos).
- conga.html?v=15.

### 30/12/2026 — v1731 Conga: el botón Cortar aparece siempre que se puede
- Gonzalo (captura): «acá yo ya tendría que poder cortar y el juego lo dice y no se corta». Decía «¡Podés cortar!», pero el botón ✂️ Cortar solo salía si la carta subida era justo la que deja cortar (él tenía subido el 4 de oro y había que tirar el 1 de espada). Ahora, si se puede cortar, el botón está siempre: sin carta subida, o con una que no sirve, dice «✂️ Cortar · tirás el 1 de espada» y corta tirando la correcta. Igual en Conga, Chinchón y Rummy (pedido: «fijate si en el Rummy o Chinchón pasa algo parecido»).
- Chinchón y Rummy: al repartir se da vuelta una carta para empezar el pozo (como en la mesa); antes el mano arrancaba con el pozo vacío y solo podía levantar del mazo. Reglas actualizadas ES/EN/RU.
- «Te deja agarrar del mazo cuando alguien no descartó aún»: probado, en el turno del otro tocar el mazo no hace nada; no se pudo reproducir, se le pidió más detalle.
- conga.html?v=14.

### 30/12/2026 — v1730 Conga / Chinchón / Rummy publicado para todos
- Gonzalo: «publicá para todos con anuncios y todo».
- Se sacó `soloGonzalo` de `conga` en EXTENSIONES. Primero en el filtro «✨ Novedades» y agregado a «⚔️ Vs amigo». No se mandó popup de novedades.
- Anuncios y energía como el resto: cada partida contra rivales online gasta 1 ⚡ (`Fichas.usar("conga")`; con amigos no gasta), y al terminar cada partida avisa `GYAAds.complete("conga")` (anuncio entre partidas en Android, después de la 2.ª, mínimo 3 min) y `gyaPartidaTerminada`. Sin energía sale el cartel de siempre, con «ver un anuncio» (+1 ⚡).
- Probado con usuarios comunes: Uruguay → «Conga», Argentina → «Chinchón», EE. UU. y Rusia → «Rummy» (EN/RU); aparece en el lobby y abre sin errores.
- Los 3 botones de variante del menú siguen siendo solo de Gonzalo.

### 30/12/2026 — v1729 Conga: revisión de Chinchón y Rummy (todo igual que la Conga)
- Gonzalo: «quedó imponente todo; fijate bien las reglas del Rummy y el Chinchón, que todo funcione igual».
- Probado en las 3 variantes: mazo completo con sus imágenes nuevas (Conga y Chinchón 48+2 con 8 y 9 = 50; Rummy 52+2 = 54; ninguna imagen falta), reparto (Chinchón y Rummy 7 cada uno y el mano levanta), enganche con animación, «¡CHINCHÓN!»/«¡RUMMY!»/«¡CONGA!» que gana la partida, seguir la partida cortada, mesa violeta. Reglas: Chinchón sin comodín (con comodín es corte normal), escaleras sin dar la vuelta (Q-K-A y K-A-2 no valen; A-2-3 sí), 7-8-9 válido en las españolas. 40 partidas solo de bots por variante: 0 errores.
- Arreglado: cuando el que junta las 7 sos vos, ahora dice «¡Juntaste las 7 en escalera y ganás la partida!» (antes «Vos juntó…»).

### 30/12/2026 — v1728 Conga: mesa de paño violeta con baranda y línea dorada
- Gonzalo pidió «assets de imágenes para mejorar el fondo del juego, el verde»; se le mandaron 4 opciones (paño verde, baranda de madera, Sol de Mayo, violeta y dorado) y eligió «El violeta».
- Hecho liviano y para cualquier pantalla: `#mesa` = textura de paño que se repite (`assets/conga/pano.webp`, 256 px, 38 KB) sobre un degradé violeta (#5a3c98 → #24163f); la baranda es `#mesa::before` con sombras (violeta oscuro + línea dorada #f5b301 de 2 px + sombra interior), así queda en el borde también en PC. `#mesa` tiene 6 px de margen a los costados para que nada pise la línea.

### 30/12/2026 — v1727 Conga: en la mano, la espada del 1, 2 y 3 de espada corrida a la izquierda
- Gonzalo (captura de la mano): «cuando el juego está así, ¿podés hacer que la espada se corra para la izquierda y cuando tirás centrado? Solo en la espada, que se vea un poco más el símbolo».
- Versiones `assets/conga/c/e1i/e2i/e3i.webp` con las espadas corridas hasta el borde izquierdo (las únicas que quedaban tapadas por la carta de al lado). Se usan solo en la mano (`ESP_IZQ` en `poner`); la última carta de la mano, que se ve entera, y la del pozo y el resultado usan la centrada. Del 4 al 9 ya se ve una columna de espadas, quedaron igual.

### 30/12/2026 — v1726 Conga: cartas propias con el número grande dibujado (sin recuadro ni palo)
- Gonzalo: «¿es necesario el cuadrado grande?» → eligió «número grande sin recuadro»; después: «hay números que se sobreponen, horrible; ¿no podés hacer vos todas las cartas, mismo formato, que se agranden y achiquen?» y «no le pongas el símbolo porque rompe la visual, hacelo solo número».
- Se hicieron 100 cartas propias en `assets/conga/c/` (48 españolas `o/c/e/b1..12` + 52 francesas `h/d/t/p1..13`), copiando el arte de siempre: se borra el numerito original de la esquina (se pega encima la esquina limpia de arriba a la derecha del 1 de espada, espejada) y se dibuja un número grande (Liberation Sans Bold 100 px sobre 300×450) del color del palo, con un halo crema suave. Sin palo ni recuadro. Comodines: los de siempre.
- `urlCarta()` usa `assets/conga/c/<carta>.webp`; `indiceHtml()` quedó vacía (ya no hay etiqueta encima). Como el número es parte de la imagen, crece y se achica junto con la carta y aparece junto con ella.

### 30/12/2026 — v1725 Conga: mejoras sacadas de las quejas de la app Conga de ConectaGames
- Gonzalo mandó capturas de opiniones de la Conga de ConectaGames en Play («para ver de otro juego qué podemos mejorar») y pidió: «hacé las 6 opciones» + «hace una demora en ajustar el tamaño de los números en la carta, que sea instantáneo».
- Número instantáneo: los dibujitos de los palos van dentro de conga.html (data:webp, clases `.pi-o/c/e/b`) y el número usa la letra del sistema; ya no esperan a bajar nada.
- 1) Volver a la partida: `guardarPartida()` en cada `cambio()` (clave `gya_conga_guardada`). Contra rivales online y el anfitrión guardan el estado entero; el invitado guarda la sala. En el menú aparece «▶ Seguir la partida que se cortó · mano N» / «▶ Volver a la sala NNNN». El id del jugador quedó fijo por celular (`gya_conga_yo`), así el anfitrión lo reconoce al volver y le devuelve su lugar (aunque lo estuviera cubriendo un rival online). El invitado sin noticias del anfitrión 12 s ve «Se cortó la conexión: reconectando…», y a los 45 s un cartel con «Reintentar».
- 2) Energía devuelta: si la partida cortada no se sigue (se empieza otra cosa o pasan 6 h), se devuelve el ⚡ con aviso (`Fichas.devolver(id)` nuevo en extensiones.js). Solo contra rivales online, que es lo único que cobra.
- 3) En «Cómo se juega»: «Las cartas se mezclan al azar en cada mano, igual para todos. Nadie ve tus cartas: tampoco los rivales online» (es verdad: los rivales solo miran su mano y el pozo).
- 4) En el resultado, si te cortaron y no enganchaste: «🔗 No tenías cartas para enganchar».
- 5) El que tarda (sala, 45 s): la 1.ª vez juega un rival por él una sola jugada y se le avisa; si le pasa 2 veces seguidas queda en pausa (sigue un rival online por él) hasta que toca «▶ Volver a jugar». Cualquier jugada propia reinicia la cuenta (`J.lentos`).
- 6) Racha: «Defendé tu invicto» cuenta 🔥 Invicto (victorias seguidas), ⭐ Mejor racha y ganadas/jugadas. El ranking mundial real sigue pendiente para el 1/1.
- NO se hizo «mesas de apuestas» (aunque sea con monedas del juego, Google Play lo puede tomar como apuestas).

### 30/12/2026 — v1724 Conga: número de la esquina proporcional y parejo
- Gonzalo: «¿el tamaño del número es relacionado a la carta? Que quede prolijo». Sí: todo se calcula con el ancho de la carta (`--cw`). Ahora la etiqueta tiene el mismo ancho en todas las cartas (40 % de la carta, dentro del marco), sin sombra y del color crema de la carta; número 27 % del ancho (12 y 1 se ven iguales de alto) y el palo debajo. Comodín: solo la ★.

### 30/12/2026 — v1723 Conga/Chinchón/Rummy: cartas más grandes, para todas las edades
- Gonzalo (capturas): «¿cómo podemos hacer que las cartas sean más grandes? Que se vean más y bien, para todas las edades».
- La mano pasó de ~53 a ~80 px de ancho en un celular de 412 (70 en 360, 120 en PC): las cartas se superponen a la mitad, como abiertas en la mano. Cada carta lleva en la esquina un número grande del color del palo con el dibujito del palo (`indiceHtml`, íconos `assets/conga/palo-{o,c,e,b}.webp`; en las francesas A/J/Q/K y ♥♦♣♠; comodín ★). Mazo y pozo más grandes (≈103 px) y las cartas del resultado de 26 a 38 px, también con el número grande.

### 30/12/2026 — v1722 Conga → Chinchón (Argentina) y Rummy (resto) según el país
- Gonzalo: «adaptá para Argentina Chinchón y para los demás Rummy… y para Uruguay dejamos Conga»; eligió «nombre y reglas del chinchón» y «cartas francesas» para el Rummy.
- `conga.html` tiene 3 variantes (`VARS`): **conga** (UY: 7 cartas y 8 al mano que arranca tirando, corta con sueltas ≤2), **chinchon** (AR: baraja española 48 + 2 comodines, todos 7 y el mano arranca levantando, corta con ≤5, «¡Chinchón!» = las 7 en escalera SIN comodín gana la partida), **rummy** (resto del mundo: baraja francesa 52 + 2 jokers, A-2…10-J-Q-K sin dar la vuelta, J/Q/K valen 10 y el As 1, todos 7, corta con ≤5, «¡Rummy!» = 7 en escalera). En todas: −10 si corta sin sueltas, comodín suelto 25, enganche automático visible, afuera con más de 100.
- La variante sale de `paisOrigenActual()` (UY/AR/otro); en la sala manda la del que la crea (`S.var`, y el lobby la manda en `v`). El nombre, la descripción y el ícono del lobby (extensiones.js, getters) también cambian por país. Gonzalo ve en el menú tres botones para probar las variantes; `conga.html?var=rummy` sirve para pruebas.
- Cartas francesas nuevas en `assets/conga/fr/` ({h,d,t,p}1–13 = corazones, diamantes, tréboles, picas; `joker.webp`), dibujadas con PIL sobre el mismo marco de las españolas (J/Q/K con corona, letra y palo).
- Probado: 40 partidas solo de bots por variante sin trabarse ni perder cartas (50/50/54), pantalla de cada variante a 412.

### 30/12/2026 — v1721 Conga: todos los popups violetas
- Gonzalo: «sí, siempre todos los juegos tienen que seguir la visual del juego». Todos los popups de la Conga (inicio, sala, fin de mano, fin de partida, ranking, rendirse) son violetas con borde dorado; la mesa sigue verde. Quedó como regla en «Reglas de contenido y visuales».

### 30/12/2026 — v1720 Conga: popup de inicio violeta y «Defendé tu invicto»
- Gonzalo: «el popup de inicio sea violeta como los demás… en vez de Defendé tu país, Defendé tu invicto; todo como está, solo cambiale el nombre». El menú de la Conga usa la caja violeta (como Fut Tap, borde dorado); desde v1721 todos los popups. El modo se llama «Defendé tu invicto» (EN «Defend your winning streak», RU «Защити свою серию побед»); funciona igual que antes.

### 30/12/2026 — v1719 Conga: el enganche se ve (animación)
- Gonzalo (captura): «después si yo puedo colocar juegos porque tengo una carta, ¿dónde le coloco? Ej. la máquina tiene 2 3 4 y yo un 5» → eligió que siga automático pero visible: «una animación que lo muestre… algo visible que diga».
- Al cortar, cada carta que entra en un juego del que cortó vuela (se agranda y cae) desde las sueltas del jugador hasta ese juego, queda pegada con borde verde y sale el cartel «🔗 Enganchaste el 5 de espada en el juego de X · −5» (una por una, cada 1,5 s). `S.res.engs` guarda quién, qué carta y en qué juego; `S.res.melds` los juegos del que cortó con lo enganchado.

### 30/12/2026 — v1718 Conga: arrastrar cartas, tirar al pozo, barajar y cortar, figuras valen su número
- Gonzalo: «el comodín te permite armar cualquier juego (tres 2 = dos 2 + comodín; en 1234 el comodín puede ser el 1 o el 4)… la persona tiene que arrastrar las cartas de su mano para armar sus juegos… la carta que seleccionan se suba y esa la tiren al mazo… como la tiza del pool, una animación barajando cartas y haciendo un corte a la mitad» y «el 10, el 11 y el 12 valen los mismos números».
- Mano: ahora la acomoda el jugador arrastrando (al repartir se ordena sola; la carta levantada entra a la derecha; botón 🔀 para ordenar). Las cartas seguidas que forman juego llevan raya de color (`particion()`); al cortar se muestran como las armó si suman lo mismo que la mejor forma (si no, se usa la mejor: nunca pierde por acomodar mal). Tocar una carta la sube y tocar el pozo la tira; también se puede arrastrar al pozo. Siguen los botones Tirar/Cortar.
- Animación al empezar cada mano (3,1 s): barajado intercalado, corte a la mitad y reparto volando a cada jugador; dice quién da y quién arranca con 8. Los rivales se ven en orden de juego hacia la derecha (el que sigue, a la derecha) y el que da tiene la marca «🃏 da».
- Valores: cada carta suelta vale su número (10, 11 y 12 incluidos), comodín 25. Se separó el id de la partida (`S.id`) del reloj del turno (`S.tt`): antes cada turno parecía partida nueva para los invitados.

### 30/12/2026 — v1717 Juego nuevo de prueba: Conga uruguaya (solo Gonzalo)
- Gonzalo: «la conga, juego de cartas con comodín; las cartas del truco y solo dos comodines… se reparten 7 cartas y 8 el mano (el de la derecha del que reparte), hay que armar juegos y se corta con menos de 3», afuera con 100 puntos, modos «contra bots, con amigos online y defendiendo tu país», y después «agregale 8 y 9».
- `conga.html` (iframe, `soloGonzalo:true`, con energía y anuncios como Triples). Baraja española 1–12 de los 4 palos (48) + 2 comodines = 50. Las cartas del truco no traen 8 ni 9: se armaron `assets/conga/{oro,copa,espada,basto}{8,9}.webp` con los dibujos del 7 de cada palo; el comodín es `assets/conga/comodin.webp`.
- Reglas que se asumieron (avisadas a Gonzalo): juego = 3 o 4 del mismo número; escalera = 3+ seguidas del mismo palo (1…12, sin dar la vuelta); 1 comodín por juego; sueltas valen su número, comodín suelto 25 (figuras: ver v1718); corta quien queda con sueltas ≤2 (sin sueltas: −10); los demás enganchan en los juegos del que cortó y suman sus sueltas; con más de 100 afuera, gana el último; las 7 en escalera = «¡Conga!» gana la partida. Contra rivales online, si quedás afuera termina la partida.
- Modos: rivales online (bots con nombres y banderas, 2 a 4), con amigos (sala de 2 a 4 por link `?conga=NNNN` o número, MultiBroker tema `gyacon/<sala>`, el que crea la sala manda; turno de 45 s y si alguien se va juega un rival online por él; se pueden sumar rivales online), Defendé tu país (local `gya_conga_pais`, +100 por victoria, jugadores virtuales; el ranking del servidor queda para cuando vuelva Actions).
- Probado con Playwright: 40 partidas solo de bots (2–4 jugadores) sin trabarse ni perder cartas, partida completa en pantalla, sala de dos celulares sincronizada, 412/360/1366.

### 29/12/2026 — v1716 Pool: la máquina no tira la negra a otra tronera · sin zoom al escribir en iPhone
- Gonzalo: «a la máquina le quedaba solo la negra y la metió en cualquier lugar, no en la que correspondía». Si no encontraba tiro limpio a su tronera, tiraba derecho a la negra con fuerza media (sin simular) y con el pulso podía entrar en otra; además, si ningún tiro era bueno, podía elegir uno que la metía mal. Ahora `tiroNegra()` (pool.html): con la negra solo acepta tiros que, simulados con el error de pulso (±0,017 rad), nunca la meten en otra tronera ni embocan la blanca; si no la puede meter segura, la toca suave (fuerza ≤0,3). Prueba con 150 mesas al azar × 4 tiros con pulso: 0 negras en tronera equivocada (antes 3 de 160).
- Gonzalo (captura iPhone): «en el pool cuando escribís un mensaje queda zoom… fijate si no sucede en otro juego». iOS agranda la pantalla al tocar un campo con letra de menos de 16 px y los juegos corren dentro de index.html, que no limitaba el zoom. Ahora index.html y tutti.html agregan `maximum-scale=1` al viewport SOLO en iPhone/iPad (sacar el zoom automático vale para todos los juegos con chat o campos; iOS igual deja pellizcar). Android no cambia. El campo del chat del Pool pasó a 16 px.

### 29/12/2026 — v1715 Concurso de Triples: sin destello al agarrar la pelota
- Gonzalo: «sigue haciendo el destello la mano al agarrar la bola». En el cuadro del agarre cambiaban a la vez la foto de la mano (abierta → con pelota, 1412 px) y la del carrito (una pelota menos), y además se armaba el sonido de ruido y se actualizaba el marcador: en celulares eso podía saltear un cuadro o mostrar la foto sin decodificar (destello).
- Ahora: manos y carritos se copian una vez a un canvas al cargar (`aLienzo`, con `decode()`) y se dibujan desde ahí; el ruido se arma una sola vez por duración (`ruidoBuf`); el sonido y el marcador del agarre van fuera del cuadro (`setTimeout 0`). Captura cuadro a cuadro: ya no se saltea el cuadro del agarre. concurso-triples v24.

### 29/12/2026 — v1714 Nota nueva: «Escoba de 15, chinchón y conga»
- Tarea diaria, Parte B (día 29): nota `escoba-chinchon-y-conga-cartas-de-sobremesa` (≈840 palabras) en scripts/adsense/notas.py, con enlaces a Truco Uruguayo, Tutti Frutti y Juegos en la tele.
- ⚠️ `scripts/adsense/gen.py` está desactualizado: al correrlo pisa mejoras hechas a mano en otras páginas (saca el meta de AdSense, el enlace al Blog y a Políticas, y el texto ampliado de varias /juegos/). Por eso solo se subió la nota nueva (con esos tres arreglos aplicados a mano), su entrada en notas/index.html y el sitemap; el resto se descartó.

### 29/12/2026 — v1713 Extensiones: texto de arriba con la energía
- Gonzalo: «tenés que cambiar esto, ahora es distinto» (decía «Jugá gratis, sin gastar vidas ni monedas»). Ahora: «Elegí un juego del universo Girá y Adiviná. Cada juego tiene su propia energía ⚡ que se recarga sola con el tiempo.» (EN en i18n.js, RU en i18n-ru-juegos.js; los dos ?v=en1713). Probado en ES/EN/RU.

### 29/12/2026 — v1712 Pee vs Poop (Batalla Naval del Baño) gasta ⚡ energía
- Gonzalo: «Pee vs Poop no tiene energía, poné ya». `batalla-naval-bano` en `Fichas.JUEGOS`; gasta al tocar «Jugar» contra la compu (batalla-naval-bano.html, `parent.Fichas.usar`) y en el duelo contra bot (`PeeVsPoop.begin` cuando `Duelo.contraBot()`; si no hay energía vuelve al inicio del juego). Con un amigo real no gasta. Probado: 3 → 2 → 1 → 0 y a la 4.ª sale el cartel de recargar. batalla-naval-bano.html?v=en1712.

### 29/12/2026 — v1711 Reloj Mental gasta ⚡ energía
- Gonzalo: «¿por qué Reloj Mental no tiene energías? Ponele ya y fijate si tiene anuncios». Anuncios ya tenía (`GYAAds.complete("reloj-mental")` al terminar, cuenta como dos). Energía: `reloj-mental` en `Fichas.JUEGOS` y `Fichas.usar` en `empezar("solo")` (el duelo con amigo no gasta). Probado: 3 → 2 → 1 → 0 y a la 4.ª sale el cartel de recargar. reloj-mental.js?v=1711.

### 29/12/2026 — v1710 Concurso de Triples: la sala espera al amigo y arrancan juntos con 3, 2, 1
- Gonzalo: «obviamente nadie puede arrancar a jugar si no ingresó la otra persona; luego que ingresa sale en gigante 3, 2, 1 y arrancan».
- El que crea la sala ya no tira solo: queda en «🏀 Tu sala 5307 · ⏳ Esperando a tu amigo…» con WhatsApp / Copiar link / Cancelar. Cuando el amigo entra (hola/ok), a los dos les sale `cuenta321()` (3, 2, 1, ¡YA! gigante con sonido) y recién ahí empieza la partida. La revancha también arranca con 3, 2, 1. Al crear/entrar se ponen en 0 los puntos (no viajan los de una partida anterior). Probado con dos celulares simulados. concurso-triples v23.

### 29/12/2026 — v1709 Concurso de Triples: un solo botón «🔢 Sala con número»
- Gonzalo: «no, que sea donde estaba, uno solo, unirse a sala, y ya haga el código y entren, uno nomás». Vuelven WhatsApp y Copiar link al menú «Con un amigo»; los dos botones de número se juntan en uno: «🔢 Sala con número». Esa pantalla muestra «Tu número de sala: 7653» + «🏀 Crear la sala y tirar», y abajo «¿Tu amigo ya creó la sala? Escribí su número» + Entrar. concurso-triples v22.

### 29/12/2026 — v1708 Concurso de Triples: «Con un amigo» con solo Crear sala / Entrar
- Gonzalo: «crear sala y entrar, dejá un botón solo, si no tiene varios». El menú quedó con «🏀 Crear sala», «🔢 Entrar a una sala» y «Volver»; se sacaron «Invitar por WhatsApp» y «Copiar link» de ahí porque ya están arriba en la cancha, junto al número de sala, mientras esperás. concurso-triples v21.

### 28/12/2026 — v1707 Concurso de Triples: «Esperando a…» + popup final; sin selección en iPhone
- Gonzalo (captura del iPhone de Vale): terminó primero, vio un cartel «30 – 30» que parecía empate mientras Vale seguía tirando, y en el iPhone se seleccionaba el texto de arriba (manijas azules).
- Ahora, mientras el otro tira: «⏳ Esperando a X…», «Vos: N pts», el rival «sigue tirando · 🏀 n/30 · pts» y «Cuando termine, te mostramos quién ganó»; sin marcador grande ni «Otra vez». Cuando termina: el cartel aparece como popup (animación + bocina) con Ganaste/Perdiste/Empate y «Otra vez».
- CSS `user-select:none` + `-webkit-touch-callout:none` en todo (menos inputs). concurso-triples v20.

### 28/12/2026 — v1706 Concurso de Triples: número de sala + en «Novedades»
- Gonzalo (desde iPhone): «el de triples no está para todos» y «la sala que traiga el número, que no sea después del link». El juego ya era visible para todos desde v1702, pero no estaba en el filtro «✨ Novedades» (lista `NOVEDADES`): ahora va primero. Probado en iPhone con usuario común: aparece en Todos y primero en Novedades.
- Sala: el código ahora es un número de 4 cifras (1000–9999) que se ve arriba («Sala 1234») mientras esperás, junto a WhatsApp/Link; también en el aviso y en el texto de la invitación. En «Con un amigo»: nuevo «🏀 Crear sala con número» y «🔢 Entrar con número de sala» (teclado numérico, «escribí el número que le aparece arriba a tu amigo»). El link sigue andando (regex de `?triples=` ahora acepta 0 y 1). concurso-triples v19.

### 28/12/2026 — v1705 Anuncios en todos los juegos (Impostor Trivia solo y Pee vs Poop)
- Gonzalo preguntó si algún juego no tenía anuncio en Android. Auditoría de los 31 juegos para todos: faltaban Impostor Trivia jugado solo (`finTrivia` no llamaba `GYAAds.complete`) y Batalla Naval del Baño / Pee vs Poop (nada). «Que tengan los otros dos juegos, todos tienen que tener.»
- Ahora `GYAAds.complete("impostor-trivia")` en finTrivia y `parent.GYAAds.complete("batalla-naval-bano")` en end(). Probado con espía. impostor.js?v=ad1705, batalla-naval-bano.html?v=ad1705.
- Quedan a propósito: Truco solo pide anuncio contra la máquina; en duelos con amigos de varios juegos no hay anuncio. Agarrame un Huevo tiene su propio sistema (egg-premium).

### 28/12/2026 — v1704 Concurso de Triples: anuncios confirmados + objetivo «Jugá a…»
- Gonzalo: «o sea, tienen que tener anuncios». Verificado con un espía de `GYAAds.complete`: el basket y Fut Tap avisan al terminar cada partida (en la app de Android eso dispara el anuncio entre partidas, igual que el resto: después de la 2.ª partida, mínimo 3 min entre anuncios). En el navegador no hay anuncios (stub vacío), como en todos los juegos.
- Arreglo: en v1703 el basket dejaba de avisar `gyaPartidaTerminada` en la web (el objetivo diario «Jugá a…» no contaba); ahora llama a los dos. concurso-triples v18.

### 28/12/2026 — v1703 Concurso de Triples: 🏳️ rendirse y ⚡ energía; anuncios parejos
- Gonzalo: «ponele el botón que tienen todos de rendirse durante el juego» y «sí, todos los juegos gastan energía y tienen el mismo nivel de anuncios».
- Rendirse: 🏳️ arriba al lado de la ✕ mientras se juega, con confirmación («¿Te rendís?» / Seguir jugando / Sí, me rindo). Solo: termina con «🏳️ Te rendiste» (no cuenta récord). Online/Defendé: perdés (suma la derrota). Con amigo: manda `k:"rinde"` y al otro le sale «🏆 ¡Ganaste! X se rindió».
- Energía: `concurso-triples` en `Fichas.JUEGOS`; gasta ⚡ al jugar solo, online y Defendé (con un amigo no, igual que Fut Tap).
- Anuncios: el basket y Fut Tap no avisaban `GYAAds.complete` al terminar (el Pool sí). Ahora los dos lo hacen (`parent.GYAAds.complete(id,{})`), así cuentan para el anuncio entre partidas como el resto. futbol-tapitas v1703, concurso-triples v17.

### 28/12/2026 — v1702 Concurso de Triples para todos (sin novedades)
- Gonzalo: «publicá para todos el juego, no mandes mensajes de novedades, solo dejalo para todos». Se sacó `soloGonzalo` de `concurso-triples` en EXTENSIONES; no se tocó Novedades ni popups. Probado con usuario común en ES/EN/RU: aparece y abre.
- El basket no gasta ⚡ (no llama a `Fichas.usar`, a diferencia de Fut Tap).

### 28/12/2026 — v1701 Concurso de Triples: la mano ya no hace «destello»
- Gonzalo (video): «hace como un destello la mano». Al soltar, la mano «suelta» se volvía transparente a mitad de pantalla y después aparecía la abierta desde abajo. Ahora (fase soltando) no se desvanece: baja entera y sale por abajo a la derecha, de donde sube la mano abierta. concurso-triples v16.

### 28/12/2026 — v1700 Concurso de Triples: ⭐ «Tirador estrella»
- Gonzalo: «y al usuario le queda una estrella como tirador en Defendé tu país y el juego este».
- Quien metió 30 de 30 (`gya_concurso_triples.contrato` > 0) queda con ⭐ al lado del nombre: en el ranking de Defendé tu país del basket, en la barra de arriba durante la partida y en el inicio («· ⭐ Tirador estrella»). En la sala con un amigo viaja `st:1` y el otro también ve la ⭐. El popup del contrato lo avisa. ES/EN/RU. concurso-triples v15.
- **Pendiente 1/1:** cuando se conecte el ranking real del basket, subir la ⭐ al servidor para que los demás la vean en el ranking.

### 28/12/2026 — v1699 Contrato del basket: Giro sin el blanco bajo el brazo
- Gonzalo: «sacale lo blanco del muchacho que tiene abajo del brazo». Giro_presentando.webp tenía fondo blanco sin recortar entre el brazo en la cintura y el cuerpo. Copia limpia en `assets/basket/giro-contrato.webp` (solo para el contrato; el original no se tocó). concurso-triples v14.
- Ojo publicando: `git stash` sin cambios + `git stash pop` aplicó un stash viejo («WIP on main: 134105b», sigue en la lista, no borrarlo sin preguntar). Usar `git pull --rebase --autostash`.

### 28/12/2026 — v1698 Concurso de Triples: contrato al meter las 30
- Gonzalo: «cuando emboquen todo, un popup con una persona con un contrato que invite a ser parte del equipo estrellas de NBA».
- `contrato()`: si metidos===30 (cualquier modo), arriba del final sale Giro (Giro_presentando) ofreciendo un contrato «Equipo de las Estrellas» con el nombre, 30/30 y el tiempo; «✍️ Firmar el contrato» anima la firma con su nombre y el sello «FIRMADO ⭐», después «⭐ ¡Bienvenido al equipo!» lo cierra. Confeti. Cuenta en `gya_concurso_triples.contrato`. ES/EN/RU.
- No se usa el nombre ni el logo «NBA» (marca registrada): dice «Equipo de las Estrellas». concurso-triples v13.

### 28/12/2026 — v1697 Concurso de Triples más difícil: verde chico desde la 2.ª posición y 70 s
- Gonzalo (captura de la posición 2): «desde la segunda más chico el verde, y menos tiempo».
- Verde: posición 1 igual (15 % → −0,4 % por pelota); desde la 2.ª arranca en 10 % y baja 1,2 % por posición (2.ª 10 %, 3.ª 8,8 %, 4.ª 7,6 %, 5.ª 6,4 %), −0,4 % por pelota, mínimo 4,5 %. Reloj 80 → 70 s. Prueba automática «perfecta»: 21/30 (antes 28/30). Los rivales online no se tocaron. concurso-triples v12.

### 29/12/2026 — v1696 Concurso de Triples: no arranca sin la cancha cargada
- Gonzalo (captura): «a veces me empieza así» → fondo vacío, sin cancha, carrito ni mano (internet lento: las imágenes no habían llegado).
- `cargarImg()` reintenta hasta 5 veces la imagen que falla; `empezar()` espera a tener las 5 canchas de la ruta, los 7 carritos y las 3 manos y mientras muestra «🏀 Cargando la cancha… X %» con «Volver».
- Arreglado de paso: en la 2.ª partida online el rival viejo seguía corriendo (`bot=null` al buscar rival). concurso-triples v11.

### 29/12/2026 — v1695 Popup único «¡Llegó Fut Tap!» para todos
- Gonzalo aprobó («Dale») el borrador con la cancha entera girada (todas las tapitas completas).
- tele.js `mostrarFutTap()`: sale UNA sola vez por celular (`gya_pop_futtap_visto`), en el lugar del popup de inicio de ese día (marca `gya_popup_tele_dia`, así no sale otro). Pasa antes que el de iPhone/tele y el de racha, pero respeta lo de siempre: no en Android-navegador (`gyaSoloPlay`), no con invitaciones por link, no si hay otro cartel abierto, no el día que a iPhone le sale «Instalá». ES/EN/RU. «Jugar Fut Tap» abre `futbol-tapitas`. Arte: `assets/futbol/popup-cancha.webp`.
- Probado en Android, iPhone, PC (inglés) y ruso: sale uno solo, abre el juego y al recargar no vuelve a salir.

### 29/12/2026 — v1694 Concurso de Triples: música del Pool de fondo, sin hinchada
- Gonzalo: «el de triples sin hinchada, solo música del pool» (sin las bolas cuando quiebran).
- `assets/pool/musica.mp3` en loop (vol .3) toda la partida, arranca con el primer toque, se pausa con la app en segundo plano y respeta `sonidoPermitido`. `festejo()` ya no suena nada (se sacó hinchada.mp3 del basket). concurso-triples v10.
- Popup de Fut Tap: nuevo borrador con la cancha entera girada (todas las tapitas completas); sigue SIN publicar hasta que Gonzalo diga que sí.

### 29/12/2026 — v1693 Concurso de Triples: el verde se achica
- Gonzalo: «que la energía se vaya achicando lo verde, más difícil».
- En `buscar()` el verde mide `max(.06, .15 − posición×.017 − pelota×.004)`: 15 % de la barra en la 1.ª pelota de la posición 1 → 6 % en la de oro de la posición 5 (antes iba de 16 % a 10 % y era igual en las 6 pelotas). Prueba automática «perfecta»: 28/30 (antes 30/30). concurso-triples v9.

### 29/12/2026 — v1692 Concurso de Triples: online, con un amigo y Defendé tu país
- Gonzalo: «un defiende tu país igual a fut tap, las mismas banderas… un jugar online con bots aleatorios… jugar con sala: compartís y quedás tirando mientras ingresa la persona por el link; gana el que emboca más en menos tiempo». Eligió «Todo ahora, ranking el 1/1».
- Menú nuevo: Jugar solo / 🌐 Jugar online / 👥 Jugar con un amigo / 🌎 Defendé tu país. Cada uno tira sus 30 pelotas con su reloj; arriba se ven los dos (bandera, nombre, puntos y 🏀 n/30 del rival). Gana más puntos; si empatan, el que tardó menos.
- Online: rival virtual con nombre y bandera al azar (mismas listas que Fut Tap), acierta 42–75 % y tira cada 1,5–2,3 s.
- Con un amigo: link `?triples=XXXX&de=<nombre>` (extensiones.js; el invitado entra aunque el juego sea soloGonzalo), MultiBroker tema `gyatri/<sala>`. El anfitrión ya tira mientras arriba dice «Ingresando…» (botones WhatsApp/Link); cuando el amigo entra arranca su partida. Revancha cuando los dos tocan «Otra vez».
- Defendé tu país: +100 por victoria online, guardado en el celular (`gya_triples_pais`), ranking con los mismos jugadores virtuales de Fut Tap. **Pendiente 1/1 (vuelven los minutos de GitHub Actions):** SQL para aceptar `juego:"triples"` en `gya_temporada` + RPC del país, y conectar ranking real y premio semanal como Fut Tap.
- Sigue soloGonzalo. concurso-triples v8.

### 29/12/2026 — v1691 Concurso de Triples: soltar en el verde siempre entra, reloj de 80 s
- Gonzalo: «a veces caigo en el verde y erra» y «me quedaron 3 por tirar» (se terminó el tiempo).
- Causa: entre que se ve la flecha y llega el «soltar» del dedo pasan ~0,1 s y la flecha ya se había ido del verde. Ahora se guardan las posiciones de los últimos 120 ms (`hist`, `potVisto()`): si en ese rato estuvo en el verde, cuenta como verde. La carga es un poco más lenta (0,9 s por recorrido, −0,03 por posición).
- Reloj 70 → 80 s (en la NBA son 27 pelotas en 70 s; acá son 30) y la mano agarra más rápido (0,66 s). Prueba con 0,25 s de reacción y 0,09 s de demora del dedo: 30/30 al verde, terminó en 59 s.

### 28/12/2026 — v1690 Concurso de Triples: efecto al entrar, toque sin cargar, cambio de posición
- Gonzalo: «cuando entra es muy recto, que tenga un efecto», «a veces no tira los 6» y «cuando tira la 6.ª pasa tan rápido al otro sector que no ves si entra».
- Al entrar: chispas (doradas con la pelota de oro) y un anillo que se abre en el aro, la red se estira más, la pelota pasa con vaivén, sale por abajo, cae y pica. «Roza» ahora da la vuelta al aro y entra.
- Un toque sin cargar (fuerza < 10 %) ya no gasta la pelota: avisa «¡Mantené apretado!» (probablemente era lo de «no tira los 6»).
- Después de la 6.ª: se espera a que se resuelva, a los 0,65 s muestra «🏀 X/6» y a los 1,9 s cambia de posición. El reloj se para durante el cambio y después de la última pelota.

### 28/12/2026 — v1689 Fut Tap: rivales un poquito menos buenos
- Gonzalo: «me encanta la dificultad pero un poquitito menos, los rivales son muy buenos». En futbol-tapitas.html (jugarBot / pensarBot): temblor de puntería ±0,03 → ±0,0425 rad, fuerza ±5 % → ±7 %, y elige un tiro un poco peor el 14 % de las veces (antes 8 %). Se mantiene la regla v1673: nunca un tiro que no toca la pelota o que hace falta.

### 28/12/2026 — v1688 Concurso de Triples: orden de posiciones como en la NBA
- Gonzalo: «la posición 1 tiene que ser del costado». RUTA=[5,0,3,4,6]: esquina (cancha-6, de costado) → ala → frente (cancha-4) → ala del otro lado → esquina del otro lado (cancha-7). cancha-2 y cancha-3 (alas suaves) quedan sin usar.

### 27/12/2026 — v1687 Concurso de Triples estilo All-Star + fuerza que se carga
- Gonzalo: «son 6 tiros por lado, no uno en un lado y otro en otro; gana el que hace más rápido y más triples, fijate en el NBA All-Star» y «que no sea seleccionar el verde, como en Fut Tap cargar la potencia; dejá el color de potencia todo como está pero que sea carga».
- concurso-triples.html: 5 posiciones (canchas RUTA=[0,5,3,6,2], de un costado al otro) × 6 pelotas = 30 tiros, reloj de 70 s (pitido los últimos 5 s, bocina al final; la pelota que no salió no cuenta). 1 punto por triple, la última de cada carrito es la 💰 pelota de oro (brilla con «×2» en el carrito y en la mano, vuela dorada) y vale 2 → máximo 35. Récord: más puntos y, si empata, menos tiempo (`gya_concurso_triples` {mejor, mejorT, partidas}).
- Fuerza: misma barra y colores; ahora se mantiene apretado (sube y baja, ida y vuelta en 0,8 s, un poco más rápido en cada posición) y se tira al soltar. Si se aprieta antes de tener la pelota, carga apenas está lista. El verde se achica por posición.
- Ritmo rápido: la mano va a buscar la siguiente mientras la anterior vuela (varias pelotas en el aire, `vuelos[]`); se cambia de posición cuando las tiradas ya entraron o se fueron. Prueba automática: 30 tiros en 55 s, sin errores.
- Descripción del menú: «5 posiciones, 6 pelotas y contra reloj, como en el All-Star» (EN/RU).

### 26/12/2026 — v1686 Concurso de Triples: gráficos nítidos
- Gonzalo: «abajo se ve como borroso todo». Se sacó la banda oscura de abajo; el carrito se recortó con rembg (isnet-general-use) sin el fondo naranja difuminado, con un poco de nitidez, y lleva sombra en el piso. Canchas a resolución original (1672×941; `redDe` escala por naturalWidth/1280). Canvas a DPR hasta 3 y suavizado "high".
- Manos: la manga ya no es un polígono azul plano; las fotos (2354 u., guardadas a 1412 px) traen la manga estirada como tubo con los colores reales de la tela (script en scratchpad `py/manos.py`, dirección del brazo fija por foto).

### 26/12/2026 — v1685 Concurso de Triples: mano real
- Gonzalo mandó las 3 manos hechas con ChatGPT (abierta, con la pelota, después de tirar). Limpias (solo la figura principal, borde suavizado) en `assets/basket/mano-abierta.webp`, `mano-pelota.webp`, `mano-suelta.webp` (627×627).
- concurso-triples.html: reemplazan a la mano dibujada. `MANOS` guarda el punto de anclaje de cada foto (palma / centro de la pelota r=321 / muñeca) y por dónde sale la manga, que se estira con un polígono azul hasta fuera de la pantalla. La abierta va al carrito, agarra (pasa a la de la pelota), sube; al tirar aparece la suelta en la misma muñeca y se va para abajo. Pelota en mano más chica (16 % del ancho) y el color de la pelota dibujada del vuelo se acercó al de la foto.

### 26/12/2026 — v1684 🏀 Concurso de Triples (prueba, solo Gonzalo)
- **Pedido de Gonzalo:** «un juego de básquet como Agarrame un huevo: la mano agarra la pelota del cesto, arranca desde 6, son 6 triples hasta 1, la mano lo más real posible, una barra de potencia y con la barra vamos tirando». «Usuario Gonzalo obvio, yo para ir probándolo».
- `concurso-triples.html` (canvas, abre en iframe desde extensiones.js, `soloGonzalo:true`, logo `logo-concurso-triples.svg`): 6 tiros, cada uno desde otra cancha (6 al azar de las 7 imágenes de Gonzalo, `assets/basket/cancha-1..7.webp`, aro medido por los píxeles naranjas: tabla `CANCHAS`). El carrito es la imagen de Gonzalo cortada en 6 estados (`rack-6..1.webp`) + `rack-0.webp` armado (vacío). La mano (dibujada por código: brazo, palma, 4 dedos y pulgar) baja al carrito, agarra la pelota de más a la izquierda y la sube; barra de FUERZA a la derecha que sube y baja (más rápida y con zona verde más chica en cada tiro); un toque tira. Resultado según cuán lejos del verde: limpio / roza el aro y entra / corto (aro) / no toca nada / tabla / largo. La red y el frente del aro se recortan de la foto para que la pelota pase por adentro. 3 puntos por triple, récord en `gya_concurso_triples`. Sonidos sintetizados + hinchada de Fut Tap al meter. ES/EN/RU.
- Pendiente: mano «lo más real posible» → si Gonzalo genera las imágenes de la mano (prompt dado en el chat), reemplazar la dibujada.

### 26/12/2026 — v1683 Usuarios: buscar también por juego
- **Pedido de Gonzalo:** «quiero buscar además por juego, porque quiero saber si están jugando o no a Fut Tap».
- index.html (filtro de `#usrBuscar`): además del nombre y el país, mira el «🎮 Último juego». Se puede combinar: «fut tap argentina» muestra los de Argentina cuyo último juego es Fut Tap (cada palabra tiene que estar en el nombre, el país o el juego). Placeholder «🔍 Buscar usuario, país o juego…» (EN en i18n.js; el panel Usuarios no tiene versión rusa).
- Consulta del 26/12 (lectura con la clave pública, 2098 usuarios): con «último juego = Fut Tap» solo está Gonzalo; en «Defendé tu país» de Fut Tap (`gya_futbol_pais`, op top) no hay nadie todavía. Más jugados como último juego: Tutti Frutti 1094, Girá y Adiviná 208, Palabra Secreta 148, Rosco 120, Impostor Trivia 62, Pool Bar 43.
- ⚠️ GitHub Actions del puente no arranca: «recent account payments have failed or your spending limit needs to be increased» (Billing & plans de GitHub). Sin eso no corren las consultas SQL ni el chequeo diario de indexación.

### 26/12/2026 — v1682 Sopa Fugaz en la tele (Android TV): modo «👓 Letras grandes»
- **Pedido de Gonzalo:** «en Android TV fijate que tenga lo mismo» (el modo para personas mayores de la v1681).
- tele.js `juegoSopa`: tercera opción «👓 Letras grandes · Menos casillas y más grandes» en la pantalla de modos de la tele y en el celular que controla (`sp_modo` con `modo:"grande"`). Usa `SopaFugaz.configNivel(k,"grande")`: tablero 11×11 (la letra en la tele crece sola porque se calcula por casilla), 8 palabras, más tiempo, sin formas ni mudanza. Arriba dice «🔎 SOPA FUGAZ 👓»; en el celular del jugador el tablero también es 11×11 con letra grande (`sf-grande`). Textos EN (i18n.js, diccionario TV) y RU (i18n-ru-tele.js).
- Probado con tele + celular (sala local): 121 casillas en los dos, sin errores.

### 26/12/2026 — v1681 Sopa Fugaz: modo «👓 Letras grandes» (para personas mayores)
- **Pedido de Gonzalo:** «en sopa fugaz hacer un modo para persona mayor, que vean menos cuadrados y más grandes… tampoco exagerar».
- sopa-fugaz.js: modo `grande` (botón verde «👓 Letras grandes» en «¿Cómo querés jugar?», debajo de la giratoria). Tablero 11×11 en vez de 14×14 (`SOPA_CONFIG.grande`), letra ~19 px en vez de ~15 px en un celular de 390 px (`.sf-grande .sf-celda`), 8 palabras (sube hasta 11), 25 % más de tiempo, sin formas ni escaleritas; dibujos mezclados desde el nivel 2 como la clásica. Récords por nivel aparte (clave `x<nivel>`). El tamaño del tablero pasó a ser variable (`nAct`, antes `SOPA_CONFIG.n` fijo). Duelo y colaborativo siguen en clásica 14×14.
- Textos EN («👓 Big letters», i18n.js) y RU («👓 Крупные буквы», sopa-fugaz-datos.js). Probado en iPhone 13 emulado: 121 casillas, se marcan las palabras arrastrando, sin errores.

### 26/12/2026 — v1680 Música en el anuncio propio de iPhone
- **Pedido de Gonzalo:** «hagamos una canción, pedile a Gemini para los anuncios». La API de Lyria sigue sin cuota, así que Claude le dio el prompt y Gonzalo la hizo en la app de Gemini: «The Last Card Drawn» (61 s).
- `assets/anuncios/musica-anuncio.mp3` (15,0 s, 112 kbps, 206 KB): 0–12 s de la canción + el final (55–58,5 s) con fundido cruzado de 0,5 s y normalizado. extensiones.js `casaAnuncio`: suena desde que tocan «Mirá un anuncio» (iPhone lo permite por el toque), botón 🔊/🔇 arriba al lado del contador, se pausa si salen de la pantalla y se corta en «¡Ganaste +1 energía!». Si el sonido del juego está apagado, arranca en silencio.

### 26/12/2026 — v1679 Sin energía: es el único cartel que se ve
- **Pedido de Gonzalo:** «que este sea el único popup que ven después de quedarse sin energía» (en la prueba, después de compartir apareció «Instalá Girá y Adiviná»).
- extensiones.js (guardia `gpFrenar` con MutationObserver): mientras está el cartel sin energía o el anuncio propio, cualquier capa `capa*`/`pop*` que se abra sola (sin un toque en los últimos 1,5 s) se cierra al instante; y 60 s después de cerrarlo se frenan los automáticos conocidos (`capaInstalarIOS`, `capaPlayWeb`, `capaPromoTienda`, `capaPromoEventos`, `capaTutorial`, `popTeleNov`). Lo que abre la persona tocando (tienda, Pase VIP, otro juego) sí se abre. Vale para todos (no solo iPhone).
- Probado con iPhone 13 emulado: instalar y promo de tienda no aparecen con el cartel abierto ni después de compartir; la tienda abierta a propósito sí.

### 26/12/2026 — v1678 iPhone: compartir queda gris después de usarlo
- **Pedido de Gonzalo:** «dejemos por ahora una vez y se bloquee, queda gris, después solo por anuncio». Charlado antes: a futuro, invitar amigos estilo Candy Crush (+1 ⚡ por cada amigo que entra con tu enlace, sin límite por día) — idea, no hecho.
- extensiones.js (`compartirUsado`): en el recuadro «Elegí cómo ganar +1 ⚡», la opción compartir dice «+1 ⚡ gratis» (antes «1 vez por día»); ya usada ese día queda gris, desactivada, con «✓ Ya compartiste hoy», y se sigue pudiendo mirar el anuncio.

### 26/12/2026 — v1677 iPhone: «Elegí cómo ganar +1 ⚡»
- **Pedido de Gonzalo:** «que elijan entre los dos y elijan qué hacer; que sea una vez el de compartir».
- extensiones.js (`sinFichas`, recuadro `.fx-elegir`): en iPhone, cuando están el anuncio propio y compartir, van juntos en un recuadro amarillo «Elegí cómo ganar +1 ⚡» con dos opciones lado a lado: «🎬 Mirar un anuncio · 15 segundos» y «📤 Compartir el juego · 1 vez por día». Ya compartido ese día, queda solo el botón del anuncio. ES/EN/RU.
- Probado con iPhone 13 emulado: recuadro con las dos opciones; compartir da +1 ⚡; la siguiente vez sale solo el anuncio.

### 26/12/2026 — v1676 iPhone: «🎬 Mirá un anuncio · +1 ⚡» con anuncio propio de 15 s
- **Pedido de Gonzalo:** «a los iPhone un popup tipo anuncio, que tengan el mismo mecanismo que el anuncio de Android». Eligió A, B y C alternando y 15 s; los dos botones (compartir y anuncio) juntos los decidió Claude cuando preguntó «vos qué decís».
- extensiones.js (`casaOk`, `casaAnuncio`, `CASA_J`, `window.GyaCasaAnuncio`, CSS `#caAd`): en iPhone/iPad sin anuncio real, el cartel sin energía muestra «🎬 ¿Seguís jugando? Mirá un anuncio · +1 ⚡» además de «📤 Compartí…» y todo lo de antes. Abre un anuncio propio a pantalla completa de nuestros juegos (Rosco, Tutti Frutti, Palabra Secreta, Sopa Fugaz, Silabario, Impostor, Ahorcado), alternando estilos: A video (logo grande + «JUGAR AHORA»), B ficha de app (tarjeta blanca con estrellas), C «Más de 30 juegos te esperan» con 4 logos (`gya_casa_ad_n`). Cartel «Anuncio», «Recompensa en N s» y barra amarilla; no se puede cerrar, el tiempo corre solo con la pantalla a la vista; el botón del anuncio avisa «Terminá de mirar para ganar la energía». Al terminar: «¡Ganaste +1 energía!» → «Seguir jugando ▶» da +1 ⚡ y arranca el juego. ES/EN/RU. En Android y en la web sin anuncio no cambia nada.
- Probado con iPhone 13 emulado: los 3 estilos en orden, +1 ⚡ al final cada vez, sin errores; en compu el cartel sigue igual.

### 26/12/2026 — v1675 iPhone: «📤 Compartí el juego y ganá +1 ⚡» sin energía
- **Pedido de Gonzalo:** «compartí el juego y obtené una energía gratis a los iPhone… todo lo que tenemos más eso». En iPhone/iPad no hay anuncios (solo la app de Android tiene AdMob), así que no tenían el botón del anuncio.
- extensiones.js (`esIPhone`, `compartirOk`, botón `#fxCompartir` en `sinFichas`, ES/EN/RU): en el cartel «¡Te quedaste sin energía!» se agrega, primero y amarillo, «📤 Compartí el juego y ganá +1 ⚡»; quedan todos los botones de antes (recargar 🪙 400, Pase VIP, otro juego, Esperar). Solo en iPhone/iPad, con `navigator.share` y sin anuncio con premio listo. La energía se da solo si el compartir se completa (si lo cancelan, aviso y no da nada). Una vez por día en cada juego (`gya_compartir_energia_<juego>`).
- No se dan premios por TOCAR un anuncio: Google lo prohíbe (AdMob/AdSense pueden cerrar la cuenta). Solo por mirarlo entero.
- Probado con iPhone 13 emulado (ES y EN): cancelado → no da; compartido → +1 ⚡ y arranca el juego.

### 26/12/2026 — v1674 Fut Tap con energía ⚡ (como el Pool Bar)
- **Pedido de Gonzalo:** «como en los otros juegos: 3 energías y un anuncio para que miren y sigan jugando».
- `futbol-tapitas` entra en `Fichas.JUEGOS` (extensiones.js): 3 ⚡, +1 cada 30 min, recarga 🪙 400, Gonzalo infinito. En futbol-tapitas.html `conFicha()` gasta 1 al empezar contra el rival (`empezar`) y en Defendé tu país (`empezarDef`), también en «Otra partida». Con un amigo no gasta. Sin energía sale el cartel de siempre con «🎬 ¿Seguís jugando? Mirá un anuncio · +1 ⚡» (sin tocar ese cartel).
- Pendiente de respuesta: Gonzalo preguntó si el anuncio puede dar 2 en vez de 1.

### 26/12/2026 — v1673 Fut Tap: el rival nunca le erra a la pelota y juega medio-difícil
- **Pedido de Gonzalo:** «De Bruyne no le pegó a la pelota… tienen que jugar difícil de verdad»; «la máquina, ya lo hablamos: hacer jugadas de todo tipo, nivel medio-difícil».
- **Por qué pasaba:** el bot calcula bien (simula cada tiro con la misma física), pero (1) el 15 % de las veces elegía al azar un tiro peor, que podía ser uno que no tocaba la pelota; (2) después del cálculo le agregaba un temblor de mano que podía hacerle errar la pelota; (3) desde v1672 la pelota sale hacia la flecha y sus jugadas apuntadas estaban pensadas para la física anterior.
- **Arreglo (`elegirBot`, `jugarBot`, `candidatosDe`):** nunca elige un tiro que no toca la pelota o que hace falta; el «tiro peor» baja al 8 % y solo entre tiros buenos; el temblor es menor y si con él no toca la pelota tira el exacto (el temblor sí puede errarle al arco: medio-difícil, no perfecto); jugadas nuevas apuntando la tapita directo al palo, al medio, a la tabla o al compañero cuando la pelota está en ese camino.
- **Probado:** 4 partidos automáticos: 40 tiros del rival, 0 sin tocar la pelota, 0 faltas, 12 goles; sin errores ni trabas.

### 26/12/2026 — Novedad «¡Llegó Fut Tap!» para todos
- Pedido de Gonzalo: «mándale a todos en novedades el juego». Fila `futtap-2026-12-26` en `gya_novedades` (por el puente gya-sql), ⚽, ES + EN, botón al juego (`game:futbol-tapitas`).
- Consulta de países (por los 13 de Estados Unidos de la Play Store): en `gya_ranking` grupo usuarios hay 0 con bandera US, 7 GB, 6 CA y 791 sin país. La bandera la elige cada uno al registrarse (no se detecta por ubicación) y US está en las favoritas: no se cambia por Canadá ni Reino Unido.

### 26/12/2026 — v1672 Fut Tap: la pelota sale adonde marca la flecha
- **Pedido de Gonzalo:** «con la flecha le apunté al pase, tiene que ir al pase»; «tiene que ir la pelota y la tapita con la flecha».
- **Antes:** la flecha marcaba solo adónde iba la tapita; la pelota salía según dónde la tocaba (como el pool), y si la tocaba de costado se iba para otro lado.
- **Ahora (`guiaPelota` en `futbol-tapitas.html`):** la primera vez que la tapita que tirás toca la pelota (sin tocar antes otra cosa ni rebotar en la pared), la pelota sale exactamente hacia la flecha (velocidad = la mayor entre la del choque y 1,2× la de la tapita) y la tapita sigue detrás por la misma línea al 40 %. Vale igual para el bot (su simulación usa la misma física) y online.
- **Probado:** la pelota sale con el mismo ángulo que la flecha en todos los casos (también tocada de costado); 3 partidos automáticos sin errores ni trabas; online 42 tiros sin desincronizar.

### 26/12/2026 — v1671 Fut Tap: el nombre del jugador no tapa la pelota
- **Pedido de Gonzalo (video):** «hice un pase con Santiago Mele y salió para otro lado».
- **Qué pasaba:** después del pase la pelota queda pegada arriba de la tapita que la recibió, y el nombre del jugador (v1669, otra sesión) se dibujaba justo ahí, ENCIMA de la pelota: no se veía. Gonzalo apuntó en diagonal (arriba a la derecha); la tapita fue para ese lado, pero tocó la pelota por el costado y la pelota salió para el otro lado (arriba a la izquierda). Física correcta, pero sin ver la pelota parecía un error.
- **Arreglo (`futbol-tapitas.html`):** el nombre va arriba o abajo de la tapita, del lado donde no tapa la pelota ni la flecha, y la pelota se dibuja encima de todo. Probado con captura en 3 direcciones y 2 partidos automáticos sin errores.

### 26/12/2026 — v1670 Fut Tap: auditoría «¿la tapita va adonde marca la flecha?»
- **Pedido de Gonzalo:** «a veces me hace efecto distinto, ¿la tapita va adonde indico? Míralo en varias partidas».
- **Auditoría:** 300 tiros al azar: antes de tocar algo la tapita sigue la flecha EXACTA (error 0,0000°); el desvío aparece solo al chocar (277 de 300 tocan algo: pelota, compañera o rival; la pelota pesa menos y la tapita sigue pero se desvía). Con el dedo (toques simulados): la flecha y el camino coinciden; los desvíos vistos eran choques con una compañera.
- **Arreglo:** al levantar el dedo, el celular manda un último movimiento chiquito que podía torcer la flecha (más en arrastres cortos). Ahora al soltar se usa la flecha de 80 ms antes (`histAp`/`soltarApunte`). Probado con temblor de 7 px al soltar: la flecha queda donde estaba.

### 26/12/2026 — v1666 Fut Tap: «TIRO LIBRE» y la pelota aparece en el lugar
- **Pedido de Gonzalo:** «capaz que diga tiro libre y aparezca ahí» (en vez de la marca «FALTA» y la pelota viajando de v1665).
- **Qué se hizo:** `futbol-tapitas.html`: al cobrar la falta la pelota aparece directo en el lugar con un círculo punteado y el cartel «TIRO LIBRE» (EN «FREE KICK», RU «ШТРАФНОЙ») sobre fondo oscuro; si es penal, «PENAL». Se borra al patear. Probado con captura en tiro libre y penal, sin errores.

### 26/12/2026 — v1665 Fut Tap: más deslizamiento, falta marcada, línea de la pelota del rival
- **Pedido de Gonzalo (captura + video de Plato):** «la flecha rival no coincide a dónde va la pelota»; «la pelota estaba al lado del arco y apareció ahí, ¿por qué?»; «en Plato por más que le pegues se deslizan un poco más… si no es casi imposible hacer jugadas».
- **Qué se hizo (`futbol-tapitas.html`):**
  - Rozamiento menor: `ROZ_T=.974` (tapitas) y `ROZ_B=.977` (pelota), antes .966/.965. Fuerza media ahora recorre ~420 de 800 de cancha. La máquina usa la misma física en su simulación.
  - La pelota que «aparecía» era el tiro libre por falta (se ponía de golpe en el lugar del choque). Ahora se marca el lugar con un círculo punteado amarillo «FALTA» y la pelota viaja hasta ahí en 0,65 s.
  - La flecha marca hacia dónde va la TAPITA; la pelota sale según dónde la toca. Cuando apunta el rival (máquina o amigo) sale de la pelota una línea punteada rosa hacia dónde va a ir. La tuya sigue sin línea, como Plato.
- **Probado:** 4 partidos automáticos (más goles y pases, 0 errores, 0 trabas); con un amigo: 77 chequeos sin diferencias entre los dos celulares.

### 26/12/2026 — v1664 Fut Tap: 👥 jugar con un amigo por sala
- **Pedido de Gonzalo:** «jugar con un amigo por sala como siempre y la de copiar el link: mandar, la persona espera en la cancha mientras dice Ingresando, el otro hace click e ingresa».
- **Qué se hizo:** `futbol-tapitas.html`: botón violeta «👥 Jugar con un amigo» en el menú → 📲 Invitar por WhatsApp / 🔗 Copiar link / Crear sala con código / Entrar con código. Con WhatsApp o Copiar link: elegís formación y quedás EN LA CANCHA con tus tapitas; arriba el rival dice «Ingresando…» (titila) y abajo «Esperando que tu amigo toque el link…» con Volver a mandar / Copiar link / ✖. El link es `?futtap=XXXX&de=<nombre>` (`extensiones.js` lo abre directo). El invitado entra solo: ve la cancha con «Conectando con X…» y arranca el VS. Cada uno se ve abajo; el anfitrión saca primero y en la revancha saca el otro. Conexión: MultiBroker de la app (tema `gyafut/<sala>`). El que patea manda el tiro (posiciones + estado) y al frenar el resultado; el otro anima y corre las mismas reglas. Se ve la flecha y la fuerza del otro. 🏳️ rendirse avisa al otro («¡X se rindió!»); si el otro sale o no da señales 75 s, ganás. Revancha con aviso «¡X quiere la revancha!». Misma bandera: las del rival con borde rojo. No suma en Defendé tu país.
- **Arreglo de paso:** `miNombre()` leía `parent.perfil`, que no existe (perfil es `let` en index.html) → en el juego tu nombre salía «Vos». Ahora lee `gya_nombre` como el Pool.
- **Probado:** Playwright con dos celulares (mensajería simulada): partidos completos 0 diferencias entre los dos celulares en 70+ chequeos, también perdiendo 35 % de los mensajes; rendirse, revancha, link desde index.html (360 y 1366). Sin errores.

### 26/12/2026 — v1663 Fut Tap para todos (ES/EN/RU) tras auditoría de partidas
- **Pedido de Gonzalo:** «audita algunas partidas varias que todo el juego funcione bien si ves error corregilo y si funciona ponelo en inglés ruso y déjalo para todos».
- **Auditoría:** 8 partidas automáticas completas (412/360/1366/390 px, las 4 formaciones, jugador simulado contra la máquina) contando faltas, penales, pases, tiros, piezas fuera de la cancha, NaN, máquina trabada y errores. Único problema: el arquero (y cualquier tapita) podía meterse adentro de la red y quedarse ahí. Arreglado en `paredes()`: solo la pelota entra al arco. Después: 0 errores, 0 trabas, nunca patea otra tapita tras un pase. La máquina ganó la mayoría contra el jugador simulado (nivel medio-difícil).
- **Idiomas:** todo el juego ya tenía ES/EN/RU (menú, reglas, Defendé tu país, formación, VS, avisos, rendirse, final; verificado en pantalla). Se tradujo la descripción del lobby (i18n.js / i18n-ru-juegos.js) y el récord pasó a «victorias» (usa la traducción de Pool: «Best: # wins» / «Рекорд: # побед»).
- **Para todos:** `extensiones.js`: sacado `soloGonzalo:true` y la insignia «🧪 Prueba». Sigue primero en «✨ Novedades». Versiones: extensiones/i18n/i18n-ru-juegos `?v=ft1663`, futbol-tapitas `?v=1663`.

### 26/12/2026 — v1662 Fut Tap: patea el que recibió el pase, bot que apunta (arco, tablas, pases), 🏳️ rendirse
- **Pedido de Gonzalo (con videos):** después del pase pateó otra tapita y no la de la pelota imantada («siempre tiene que patear el de la pelota imantada»); la máquina «tira por tirar», que apunte al arco y haga tablas como en el Pool; botón rendirse. Si la pelota se traba en un rincón, NO sacarla sola: la máquina tiene que encontrar cómo sacarla (se probó un «saque» automático y Gonzalo dijo que no).
- **Qué se hizo:** `futbol-tapitas.html`: tras un pase `permitidas=[receptor]` (vos y la máquina patean solo con la tapita que recibió; reglas y aviso en ES/EN/RU). Bot: además del barrido (5 ángulos × 4 fuerzas) prueba tiros con «bola fantasma» al palo izquierdo, medio y palo derecho del arco, directos y por las dos bandas («tabla»), y pases apuntados a compañeros que están más adelante; `puntaje` nuevo: gol > pase que avanza > pelota en la boca del arco > avanzar/despejar, toquecitos valen poco. Antes de patear se ve cómo gira la flecha hasta el tiro elegido (como el Pool). 🏳️ arriba durante el partido con confirmación («¿Te rendís? El partido lo gana X» · Seguir jugando / Sí, me rindo): cuenta como derrota. Barra de arriba más compacta en pantallas de 390 px o menos.
- **Probado:** Playwright: tras pase nunca patea otra tapita; con la pelota en los rincones el bot encuentra tiros que la sacan; partido contra humano simulado: 10 de 14 tiros del bot fueron al arco/tabla; rendirse con confirmación; sin errores. ~100 ms por tapita al pensar (PC).

### 26/12/2026 — v1661 Fut Tap: sin el sonido de quiebre del Pool
- **Pedido de Gonzalo:** «suena el quiebre del pool… yo quiero la música de fondo nomás, que no suene».
- **Qué se hizo:** se sacó del todo `sfx-ruptura.mp3` de `futbol-tapitas.html` (ni al tocar «¡A jugar!» ni en el VS). Queda solo `assets/pool/musica.mp3` de fondo antes del partido y los cantos durante el partido. **No volver a poner el quiebre del Pool en Fut Tap.**
- **Probado:** Playwright: se piden solo musica.mp3, gol.mp3 y los cantos; la música suena en la formación y se corta en el partido.

### 26/12/2026 — v1660 Extensiones: filtro «✨ Novedades» + logo nuevo de Fut Tap (opción A)
- **Pedido de Gonzalo:** poner el logo opción A; arriba, al lado de «Todos», un filtro «Novedades»; Fut Tap sigue solo para él.
- **Qué se hizo:** `extensiones.js`: `NOVEDADES` (orden: futbol-tapitas, reloj-mental, pool-uruguayo, duelo-conocimiento, truco-uruguayo, agarrame-un-huevo, batalla-naval-bano) y el chip «✨ Novedades» después de «Todos» (EN «What's new», RU «Новинки»). Los juegos `soloGonzalo` (Fut Tap) solo aparecen para Gonzalo. `logo-futbol-tapitas.svg` = opción A (tapita con la bandera de Uruguay, botón y «FUT TAP» dorado; diseño propio). Para sumar un juego nuevo a Novedades, ponerlo primero en `NOVEDADES`.
- **Probado:** Playwright lobby como Gonzalo (412 y 1366: ve Fut Tap primero) y como otro usuario (360: no lo ve). Los filtros pasan a 2 renglones en celular. Sin errores.

### 26/12/2026 — v1659 Fut Tap: varios cantos, grito de gol, música antes del partido, bot nivel medio y aro del pase
- **Pedido de Gonzalo:** otras canciones de hinchada distintas hasta terminar el partido, grito de gol, música del Pool antes del partido, revisar un pase que recibió «otro», y que la máquina tenga formas de tirar (nivel medio difícil, como en el Pool).
- **Qué se hizo:** `futbol-tapitas.html`: 5 cantos (`assets/futbol/hinchada.mp3` … `hinchada5.mp3`) que suenan uno atrás del otro al azar durante el partido; `gol.mp3` en cada gol; `assets/pool/musica.mp3` en el menú, formación, VS y fin (se corta al arrancar el partido). El 🔊 quedó siempre visible arriba a la derecha (también en el menú). Bot nuevo: `pensarBot`/`simular`/`puntaje` prueban 28 tiros por tapita (7 ángulos × 4 fuerzas) con la misma física del juego (sin sonido) y puntúan gol, pase, falta, avance y dejar la pelota lejos de tus tapitas; nivel medio: elige al azar entre los mejores, 15 % un tiro peor, y ±3° / ±8 % de temblor. Piensa una tapita por vez (`setTimeout`) para no trabar el celular.
- **El pase:** el que recibe es la primera tapita tuya que toca la pelota después del tiro (aunque sea un roce). Ahora esa tapita late con un aro dorado 1,6 s para que se vea quién la recibió.
- **Sonidos:** Freesound CC0, créditos en `assets/futbol/CREDITOS.txt`.
- **Probado:** Playwright: menú con música, partido con canto y cambio de canto al terminar, grito de gol, 🔇, fin vuelve la música; partidos completos contra un «humano» simulado: el bot hizo 3 goles en 52 tiros; ~70 ms por tapita al pensar (PC). Sin errores.

### 26/12/2026 — v1658 Fut Tap: sonido de inicio al tocar «¡A jugar!»
- **Pedido de Gonzalo:** «sonó el sonido de quiebra de pool al entrar, arreglá eso al darle jugar».
- **Qué se hizo:** `sonarInicio()` ya no suena en la pantalla VS; suena al tocar «¡A jugar!», «⚔️ Jugar y sumar puntos» y «🔄 Otro partido».
- **Probado:** Playwright: al abrir el juego no suena, al tocar «¡A jugar!» suena, en el VS no se repite.

### 26/12/2026 — v1657 Fut Tap (ex Fútbol de Tapitas): inicio, formaciones, VS, Defendé tu país, tribunas y hinchada
- **Pedido de Gonzalo:** popup de partida (sin copiar a Plato), elegir alineación, sonido del pool al empezar, canto de hinchada, reglas en un botón «Reglas», «Defendé tu país» con bandera y nombre, bots de países al azar con nombres de su país; colores violeta como los demás juegos, tribunas y mejor césped; llamarlo «Fut Tap».
- **Qué se hizo:** `futbol-tapitas.html`: menú violeta (fondo y cajas del Pool) con «¡A jugar!», «🌎 Defendé tu país» y «📜 Reglas» (las reglas salieron del menú). Antes de cada partido se elige formación (1-2-2, 1-3-1, 1-1-2-1, 1-4; se guarda en `gya_futbol_tapitas_form`; el bot elige al azar). Pantalla VS (tu bandera y nombre vs bandera y nombre del rival) con el sonido `assets/pool/sfx-ruptura.mp3`. Rivales: país al azar (`NOMBRES`) con nombre de ese país (ej. «Kenji.Osaka»). Canto de hinchada en bucle durante el partido (`assets/futbol/hinchada.mp3`, botón 🔊/🔇 arriba, `gya_futbol_musica`, respeta `sonidoPermitido`). Cancha: tribunas con hinchas, carteles «FUT TAP» y césped verde claro con franjas (se dibuja una vez en `fondoCv`). En el lobby se llama «Fut Tap».
- **Defendé tu país:** igual que el Pool. SQL nuevo `public.gya_futbol_pais` (copia de `gya_pool_pais`, esquema `gya_futbol_priv`, `herramientas/gya-futbol-pais/tabla.sql` en el puente), +100 por victoria, mínimo 60 s, 40 por día. «futbol» sumado a `gya_temporada` (temporada mensual + premio semanal) y a `gyaTemporada` en index.html.
- **Música:** Gemini (Lyria) dio 429 sin cuota; se usó Freesound CC0: «Soccer fans screaming and playing drums in a small stadium of Chile» de felix.blume (créditos en `assets/futbol/CREDITOS.txt`). Se arregló `herramientas/freesound/buscar.py` (el og:audio venía con el dominio pegado).
- **Probado:** Playwright a 412, 360 y 1366: menú, reglas, formación, VS, partido, Defendé (join/top/start/finish simulados), fin con «+100», sonido y botón 🔇; sin errores.

### 26/12/2026 — v1656: Fútbol de Tapitas sin «tiro al arco» anunciado
- Gonzalo temía quejas («tiré, fue gol y no se tomó»). Se sacó el botón 🥅, el cartel «TIRO AL ARCO», el arquero a ciegas y el «acomodar arquero + ✔ Listo»: todo gol vale (como Plato). Los dos arqueros reaccionan solos (`reflejo()`): si la pelota va a su arco y está a menos de 380, se corren hacia donde va a cruzar a `REFLEJO=.08` por subpaso (medido con 200 tiros apuntados: sin reflejo 30 % de gol, con .08 ≈ 20 %; con .2 o más atajaban casi todo). Solo si el arquero está a menos de 85 de su línea. Las faltas ahora son todas «tiro libre» (se fue el indirecto, que también anulaba goles); el penal sigue, sin anuncio. La máquina patea al arco cuando tiene tiro claro, a un rincón.

### 26/12/2026 — v1655: Fútbol de Tapitas, pase igual que Plato
- Gonzalo: «se mueven solas a veces después del pase». Visto en su video a 10 cuadros/s: en Plato la tapita que recibe se corre un poco por el golpe, la pelota «se mete» en ella y después aparece pegada adelante, mirando al arco rival. Ahora igual: la receptora sigue corriéndose un poco con el golpe y, al terminar la jugada, la pelota queda delante de ella hacia el arco rival.

### 26/12/2026 — v1654: Fútbol de Tapitas, pases como Plato
- Gonzalo eligió «como Plato» (visto cuadro por cuadro en su video: tras «¡BUEN PASE!» las fichas no se mueven, se iluminan todas y se sigue con cualquiera). Ahora después del pase tirás con CUALQUIER tapita y podés seguir pasando, hasta 3 pases seguidos (`MAX_PASES`); la pelota queda imantada en cada pase. Al 4.º toque a una tapita propia ya no es pase y juega el otro.

### 26/12/2026 — v1653: Fútbol de Tapitas con el reglamento de la Liga FútbolChapas
- Gonzalo pasó el reglamento simplificado de ligafutbolchapas.com (bloqueado en el sandbox: se leyó con el workflow nuevo del puente `leer-pdf.yml`, que baja un PDF de `herramientas/leer-pdf/urls.txt` y deja el texto en `resultados/leer-pdf/`). Eligió «1 tiro + pase» y «Faltas y penal» (no quiso arquero a la vista ni córner/lateral).
- Ahora: 1 tiro por turno (se fueron los 3 toques). Si la pelota, después de tu tiro, toca otra tapita tuya sin tocar una rival, es PASE: la pelota queda «imantada» pegada a esa tapita (como en Plato, video de Gonzalo) y tirás otra vez con una de las 2 tapitas que jugaron (1 pase por turno). Falta (tu tapita toca una rival antes que la pelota): en tu campo, tiro libre directo para el rival desde ese lugar; en el campo rival, indirecto (ese tiro no puede ir al arco, el 🥅 no aparece); dentro de tu área grande, PENAL: pelota a 112 del arco, pateador 75 detrás, los demás fuera del área, arquero en la línea (a ciegas como el tiro anunciado). Probado: pase, faltas, penales a favor (5 de 11 goles) y en contra, partido entero sin errores.

### 26/12/2026 — v1652: Fútbol de Tapitas, apuntar desde la tapita
- Gonzalo: arrastrando adelante el dedo tapaba la flecha. Ahora ponés el dedo en tu tapita y arrastrás para atrás (como el dedo detrás de la tapita): la flecha sale para el lado contrario y se ve. Quien prefiera puede seguir arrastrando desde la flecha o la cancha hacia adonde quiere patear. Tocar la tapita sin arrastrar sigue apuntando sola a la pelota. La fuerza sigue con el botón ⚽.

### 26/12/2026 — v1651: Fútbol de Tapitas, tiro al arco «a ciegas»
- Gonzalo: con el arquero quieto y a la vista era fácil patear al hueco. Ahora en el tiro anunciado el arquero rival se queda en el medio de la línea y elige en secreto dónde pararse; recién cuando soltás ⚽ se mueve a ese lugar (el «reflejo»). Tapa solo lo que mide su ficha (sin estirada ni suerte de izquierda/derecha). Cuando patea la máquina, vos arrastrás tu arquero sin ver su flecha ni su barra de fuerza, y ella patea sin mirar dónde lo pusiste. Probado: 9 goles de 24 tiros anunciados.

### 26/12/2026 — v1650: Fútbol de Tapitas con reglas del fútbol de botones de verdad
- Gonzalo («se puede poner todo»), tras buscar las reglas reales (regla de los 3 toques del «futebol de botão»): sale el «buen pase» de Plato. Ahora: hasta 3 toques a la pelota por turno; si no tocás la pelota o tu tapita le pega primero a una rival (falta), juega el otro. Tiro al arco anunciado con el botón amarillo 🥅 (solo con la pelota en la mitad del rival): el rival acomoda su arquero sobre la línea y recién ahí se patea; un gol sin anunciar no vale (la pelota vuelve al área de quien lo recibía y saca él). Goles en contra valen siempre. Cuando anuncia la máquina, vos arrastrás tu arquero por la línea y tocás «✔ Listo» (si no, a los 9 s patea igual). Puntería: solo una flecha corta (se sacó la línea larga que mostraba adónde iba la pelota).
- La máquina ya no tira al arco sin anunciar: hace pases para adelante y anuncia cuando tiene un tiro claro (o en su 3er toque).

### 26/12/2026 — v1649: Fútbol de Tapitas, el cartel «Gol de <nombre>» entra en pantalla
- Captura de Gonzalo: «Gol de NatyPaysandu» se salía por los costados. `#gol` ahora con tamaño según el ancho (`clamp(1.8rem,10vw,4.2rem)`), centrado y en varias líneas. Probado en 412, 360 y PC. (Su captura era todavía la versión con el palo: el celular tenía la versión vieja guardada.)

### 26/12/2026 — v1648: Fútbol de Tapitas, gol más difícil y «buen pase» como en Plato
- Gonzalo: «es muy fácil hacer gol, apunto y ta es gol, y todo lo toma como pase». Mirado de nuevo el video de Plato: «¡BUEN PASE!» sale cuando la pelota, después de tu tiro, pega en OTRA ficha tuya (no por tocar la pelota); el arquero está pegado a la línea.
- Cambios: buen pase solo si la pelota toca otra tapita tuya después del tiro (variable `pase`); arco más angosto (`GW` 88→72); arqueros sobre la línea; pelota más pesada y con más freno (m .45→.7, roce .982→.965) y tiro máximo más suave (`VMAX` 26→22). Medido: desde el saque, 0 goles en 60 tiros a fondo; con la pelota a ~300 px del arco, 12/60. El rival calcula la fuerza según la distancia al arco.
- Arreglo: durante el festejo del gol se podía tirar y contaba otro gol (`pausa`).

### 26/12/2026 — v1647: Fútbol de Tapitas, botón ⚽ en vez del palo
- Gonzalo: «el palo queda mal para esto, sería el botón». Se sacó el palo: ahora hay un botón redondo ⚽ (`#bPatear`) abajo a la derecha y encima la barra de fuerza. Mantenés apretado: la fuerza sube y baja sola (ida y vuelta en 1,6 s); soltás y sale el tiro con esa fuerza. El rival llena la misma barra antes de tirar. Texto «Mantené y soltá» (ES/EN/RU). Probado en 412, 360, PC 1366 y PC baja 1280×520: botón y texto dentro de la pantalla.

### 26/12/2026 — v1646: Fútbol de Tapitas, fuerza con el palo como en el Pool
- Gonzalo pidió cargar la potencia «como el Pool con el palo». Ahora: tocás una de tus tapitas (apunta sola a la pelota), arrastrás en la cancha para cambiar la dirección (línea punteada + hacia dónde sale la pelota en amarillo) y bajás el palo de la derecha (`#fuerza`/`#fzZona`, mismo dibujo que el Pool); al soltar sale el tiro con esa fuerza. El rival también muestra su línea y carga el palo antes de tirar. Se sacó el «arrastrar para atrás» y la barrita de abajo.
- Opinión dada a Gonzalo: botones «pasar / disparar / acomodar» no hacen falta (cada tiro ya es pase o disparo según adónde apuntes; «acomodar» rompe la gracia del juego).
- La cancha deja lugar a la derecha para el palo (`COLB`), en celular y PC.

### 26/12/2026 — v1645: Fútbol de Tapitas, todas las banderas + buscador + «Ver más países»
- Gonzalo: «como en el registro»: abajo de las 16 banderas, «Buscar país…» y «Ver más países» con las mismas regiones del registro (copia de `paisesPilotoRegiones` en futbol-tapitas.html → si se agregan países al registro, copiarlos también acá). Al elegir uno que no está en las 16, se pone primero. Arranca con el país del jugador (`paisOrigenActual`).
- Banderas: `assets/banderas/<código>.webp` (96 px, 251 países + gb-eng, ~1 MB en total, se bajan solo las que se ven), sacadas de flag-icons (licencia MIT, `assets/banderas/LICENSE-flag-icons.txt`). Si una imagen no cargó, usa el dibujo propio de antes. Nombres con Intl en ES/EN/RU.

### 26/12/2026 — v1644: Fútbol de Tapitas, «¡Buen pase!» como en Plato pero con tope
- Gonzalo mandó un video del fútbol de Plato («yo solo puedo patear, la máquina hizo 500 cosas»). Lo que pasa en Plato: si tu ficha toca la pelota («¡BUEN PASE!») volvés a jugar, sin tope; la máquina casi siempre toca la pelota y encadena jugadas; si errás, pasa el turno.
- En el nuestro: si la tapita que tiraste toca la pelota, jugás otra vez, **máximo 3 tiros seguidos** (`MAX_SEGUIDAS`), para el jugador y para el rival. Aviso «¡Buen pase! Jugá otra vez (2/3)». Tapitas más chicas (radio 30→25, pelota 14→12) para más espacio, como en Plato. Aro celeste en tus tapitas cuando te toca (rojo en las del rival). Explicación nueva en el menú (ES/EN/RU).

### 26/12/2026 — v1643: Ranking de amigos sin «Invitar amigos» ni «Cambiar apodo»
- Gonzalo: en la capa del Ranking de amigos (`#capaRanking`) se ocultó la fila `.rk-acciones` (`#rkCompartir` «📤 Invitar amigos» y `#rkSalir` «✏️ Cambiar apodo»); queda el título, la línea «Vos: …» y la lista. Los botones siguen en el HTML ocultos (sus handlers no fallan).

### 26/12/2026 — v1642: «Fútbol de Tapitas» (prueba, solo Gonzalo)
- Pedido de Gonzalo: fútbol de tapitas/botones como cuando éramos chicos, apuntando como en el Pool, arrancando en su usuario; «las tapitas van a ser dibujadas banderas de países primero».
- `futbol-tapitas.html` (todo el juego, canvas) + `futbol-tapitas.js` (iframe a pantalla completa como Pool) + `logo-futbol-tapitas.svg`. En extensiones.js `id:"futbol-tapitas"`, `soloGonzalo:true`, insignia «🧪 Prueba» (cae en Desafíos). Cargador: MODULOS_CARGA + `recursos`/`grupos` de index.html.
- Juego: elegís bandera (16 dibujadas en canvas: UY, AR, BR, ES, IT, FR, DE, MX, CL, CO, PY, PE, US, RU, PT, Inglaterra; arranca con tu país), rival online bot con otra bandera. 5 tapitas por lado (arquero, 2 defensas, 2 delanteros), la pelota es un botón de coser. Arrastrás una tapita para atrás: línea punteada hasta lo primero que toca + hacia dónde sale la pelota (amarillo) + barra de fuerza. Turnos alternados, al primero que hace 3 goles. Ganados en `gya_futbol_tapitas`, bandera elegida en `gya_futbol_tapitas_eq`. ES/EN/RU.
- Pendiente de ideas para después (no hecho): online con amigos, más diseños de tapitas, sin rayitos ⚡ por ahora.

### 25/12/2026 — v1641: PC, botón G «Continuar tus partidas» + barra entera en 960–1199 px
- Gonzalo: el botón blanco de la barra en PC (`#bGooglePC`, solo para quien no conectó Google) ahora dice como el de la pantalla de alta: G azul + «Continuar tus partidas» (EN «Continue your games», RU «Продолжить свои игры») — cuenta.js `textoGoogle` (?v=g1641).
- Arreglo: desde la v1640 (barra en grid) en PC de 960–1199 px la ⚙️ quedaba cortada fuera de la caja. En ese rango las pastillas y el botón G van un poco más chicos/juntos. Medido 960, 1024, 1100, 1199, 1200, 1280, 1366, 1920 (ES/EN/RU): ⚙️ dentro de la caja, banderas alineadas, 2 líneas. Celular sin cambios.
- Regla para la barra en PC: medir también que la ⚙️ quede DENTRO de la caja (no solo cantidad de líneas).

### 25/12/2026 — v1640: PC, banderas de idioma alineadas con ⚙️
- Gonzalo: en PC las banderas 🇪🇸🇺🇸🇷🇺 quedaban solas en el borde derecho, lejos de todo. Eligió la opción 2: que terminen donde termina la fila de abajo (⚙️). En el bloque PC (`min-width:960px` + mouse) la barra es `display:grid; grid-template-columns:max-content` → las dos filas tienen el ancho de la de abajo. Medido en 1024, 1280×520, 1366 y 1920: banderas y ⚙️ terminan en el mismo píxel, 2 líneas. Celular (Pixel 7, 360 px) sin cambios.

### 25/12/2026 — v1639: «🎮 Buscar otro rival», Contactanos → ✉️, Gonzalo segundo en Tutti
- Duelos (duelo-extensiones.js): si el rival se fue (o abandonó en plena partida) sale «🎮 Buscar otro rival» en vez de la revancha: en la liga vuelve a elegir rival; con amigos abre «Jugar online».
- Social: se ocultó «💬 Contactanos» (queda el ✉️ de arriba, que ahora guarda en la misma bandeja `gya_contactos` que veía Gonzalo en Más opciones › Mensajes).
- Tutti «Defendé tu país» (temporada): Gonzalo queda SEGUNDO, ≈92 % del primero y arriba del tercero (hoy Flore 5605 → Gonzalo 5157). Se recalcula solo cada vez que se abre el ranking. Pedido: «poneme segundo con menos de la primera, 5 mil y poco».
- Barra de arriba: verificado con celulares reales emulados (Pixel 7, iPhone 13, Galaxy 360 px) y PC 1024/1366/1920: siempre 2 líneas. «Continuar con Google» solo aparece en PC (en las capturas de prueba anteriores salía porque el navegador de prueba era de PC).

### 25/12/2026 — v1638: ✉️ Mensajes (sugerencias y críticas) al lado de ajustes
- Gonzalo: «un botón de mensajes chiquito al lado de ajustes, sin romper PC ni cel, siempre las dos líneas». Botón `#bMensajes` ✉️ antes del ⚙️, mismo tamaño que los otros botoncitos. Para que la fila siga entrando: en ≤400 px pastillas/botones un poco más juntos (botones 22 px) y en ≤350 px 20 px. Medido: 320, 340, 360, 375, 390, 393, 400, 412, 414, 430 px y PC 1024/1366 → la fila queda igual que antes (ninguna línea de más); 481–768 ya tenía 2 filas y no cambió.
- Popup (ES/EN/RU): «✉️ Mandanos un mensaje», motivo (💡 Sugerencia de juego · 🛠️ Crítica para mejorar el juego · 🐞 Algo no funciona · 💬 Otro), mensaje (hasta 1500), Cerrar / 📨 Enviar → toast «¡Gracias! Recibimos tu mensaje».
- (v1639) Los mensajes van a la bandeja de siempre `gya_contactos` (Más opciones › ✉️ Mensajes, solo Gonzalo con su Google): sugerencia→juego, error→bug, crítica→contacto con «[Crítica para mejorar]». La tabla `gya_mensajes_priv` + `gya_mensaje_enviar` quedó sin uso (no se borró).

### 25/12/2026 — v1637: 🔄 Revancha también en «Jugar online»
- Gonzalo: «sí» a la revancha en todos los juegos online. liga-competitiva.js: cada partida de prueba de la liga ahora trae `revancha()` que pide una partida nueva al servidor (nuevo ticket `start`) contra el mismo rival.
- duelo-extensiones.js: en el resultado de los duelos online sale «🔄 Revancha» (antes solo «Volver a la liga»); al tocarla pide la partida nueva, el rival acepta solo y se juega otra vez; los puntos de cada revancha se guardan aparte. Probado con Ahorcado: resultado guardado (+10), revancha → arranca otra partida sin errores.
- tutti-frutti.js: en el Tutti online, «🔄 Revancha» arriba de «Volver a la liga» (gasta 1 ⚡ como una partida nueva). La liga real (contra personas) sigue sin revancha.

### 25/12/2026 — v1636: 🏳️ Rendirse en los duelos, gana el que queda, rivales online más humanos (mediano para nuevos)
- Pedido de Gonzalo tras las quejas de Plato (521 reseñas de Google Play bajadas por el puente: `resultados/plato-investigacion-20261225/` en chatgpt-claude-puente).
- duelo-extensiones.js (todos los duelos 1 vs 1: Rosco, Ahorcado, Sopa, Silabario, Rueda, Memoria, Frases, 100 Rioplatenses, Palabra Secreta, Línea, Reloj, Cruzadas, Encajá, Moon Tap…, con amigos y online): botón 🏳️ en el globito del rival (arriba). Pide confirmación («¿Te rendís? La partida la gana X» · Seguir jugando / Sí, me rindo), manda `rendido`, cuenta como derrota en la liga y cierra el juego. Al rival: «🏆 ¡GANASTE! X se rindió». Si el rival sale de la sala (`chau`) en plena partida o antes de mandar su resultado, también gana el que queda (antes quedaba «Esperando a X…» para siempre). En modo equipo (🤝 juntos) no hay botón ni victoria por abandono.
- Rivales bot online: siguen tu ritmo con azar (0,97–1,14×) y ganan ~56 % (antes 58 %): difíciles pero ganables. Novatos (menos de 10 duelos contra rivales online, `gya_duelo_bot_n`): nivel mediano, 0,86–1,02× y ganan ~42 %. Tutti online: bots hab 0,91–0,98 (antes 0,94–0,99); los primeros 5 Tutti online (`gya_tf_liga_n`) 0,86–0,94 y más lentos.
- Reglas de Gonzalo: el bloqueo de cuentas NUNCA es automático, siempre lo decide él (hoy no hay ningún bloqueo automático). El chat se deja como está.
- Letras del Tutti: Gonzalo decidió dejarlas como están (no se repiten hasta que salgan las 21, ahí se reinicia). NO cambiar a reinicio semanal.

### 25/12/2026 — v1635: sin energía ⚡ → «¿Seguís jugando? Mirá un anuncio · +1 ⚡» en español e inglés; premio semanal más chico
- Gonzalo (enojado, «siempre lo dije»): cuando pierden la última energía de un mini-juego tienen que poder recuperarla viendo un anuncio y seguir jugando (y viendo anuncios). Hasta hoy ese botón existía SOLO en ruso (commit 39ab86f); en español/inglés solo había 🪙400, Pase, otro juego o esperar.
- extensiones.js (cartel «¡Te quedaste sin energía!»): botón amarillo principal primero «🎬 ¿Seguís jugando? Mirá un anuncio · +1 ⚡» (EN «Keep playing? Watch an ad»), solo si hay anuncio con premio listo (app de Google Play; en la web no aparece). Al terminar el anuncio: +1 ⚡ y sigue la partida. «Recargar energía · 🪙400» queda abajo. Probado con anuncio simulado en ES y EN.
- OJO: el anuncio que sale solo al terminar partidas (cada 2, o cada 1 en Tutti/Rosco/Pool/Puzzle/Reloj) NO da nada: es publicidad. Los que dan premio son los que el jugador toca: ❤️ vida en la Ruleta y ⚡ energía en los mini-juegos.
- Premio semanal de Defendé tu país bajado (Gonzalo: «es mucho para lo que salen las cosas de mi tienda»): 🥇1000 · 🥈600 · 🥉300 (servidor gya_temporada + texto del recuadro).

### 25/12/2026 — v1634: filtro de nombres más estricto
- Gonzalo: «palabras que sean y contengan sexo, puta, gordo, fóbico, hijo de…, la concha de…, chupa…, xenofóbico: todos restringidos». `nombreConInsulto` ahora bloquea también si el nombre CONTIENE: sexo, puta/puto, gordo/gorda (no Gordon), fobic (xenofóbico, homofóbico…), hijo de / hija de, concha, chupa, verg, culead/culiad, teta, caca, mierd (salvo palabras como computadora/diputado).
- Probado con los 1933 nombres reales: además de los 6 ya cambiados y «XXX», no bloquea a nadie (Penélope, Nazarena, Gordon, Culotta, Chupetín, El Sexi, Kaká pasan). Solo afecta al registrarse o cambiar el nombre.
- Pendiente de respuesta: premio semanal (bajarlo a 1000/600/300) o energía ⚡ sin monedas (hoy se recarga con 400).

### 25/12/2026 — v1633: nombres sin insultos (juego de familia)
- Gonzalo: «Girá y Adiviná es un juego de familia donde los insultos no están permitidos». Se cambiaron a la fuerza 6 perfiles: El COJE PUTA → **El Colo**, el chupa ver → **El Chelo**, Negroputin → **El Negro**, Chupapatas → **El Chelo UY**, Caca → **Kaká**, Sexofobico → **El Sexi**.
- Servidor (gya-sql, puente): renombrados en gya_ranking (usuarios) y en los jugadores/partidas de Tutti, Palabra, Rosco y Pool (mismo dueño, así el nombre nuevo sigue siendo suyo). Solo El Colo (175) y El Chelo (0) estaban en el Tutti.
- Celular (index.html `NOMBRES_CORREGIDOS` + `corregirNombreInsulto`): al abrir, si su nombre es uno de esos, se cambia solo y sale UNA vez el cartel «Cambiamos tu nombre… Podés cambiarlo desde tu perfil, sin insultos. Si el perfil vuelve a tener insultos, se va a bloquear.» (ES/EN/RU). Mientras está ese cartel se saca el de «¡Qué bueno tenerte de vuelta!» (nunca dos a la vez). El bloqueo no está programado: es aviso.
- Registro y cambio de nombre: `nombreConInsulto(n)` (lista de insultos ES/EN con trucos tipo put4, letras repetidas, palabras pegadas) → texto rojo «En Girá y Adiviná no se permiten insultos: es un juego de familia. Podés usar: …» con 3 nombres al azar libres (`NOMBRES_AL_AZAR`). Probado con los 1933 nombres reales: no bloquea a nadie bueno (Bautista, Pepito, Nazarena, Pijama, Zorro, Gil…). Entre los existentes además marca «XXX» (no se le cambió: Gonzalo no lo pidió).
- Probado como iPhone 13 con la app y Pixel 7: cartel una sola vez, nombre cambiado, sin errores.

### 25/12/2026 — v1632: temporadas en Defendé tu país, premio semanal, misiones con monedas y regalos (lecciones de las reseñas de Plato)
- Gonzalo aprobó (4) misiones con monedas, premio semanal SOLO a los 3 primeros, regalar a un amigo y ranking por temporada mensual. «Ver un anuncio a cambio de energía» NO se toca.
- **Servidor** (puente `herramientas/gya-sql/ejecutar.sql`, workflow gya-sql): función nueva `public.gya_temporada(p_op,p)` + esquema privado `gya_temporada_priv` (tabla `cobros`). No toca las funciones de cada juego: suma los puntos de las partidas (`entries.termino`) del mes y de la semana, hora de Montevideo. Ops: `top` (lista del mes, hasta 1000 —ya no el tope de 200—), `semana` (podio de esta semana, de la pasada y campeones del mes pasado), `premio` (cobra una vez por semana: 🥇3000 · 🥈2000 · 🥉1000 monedas; Gonzalo excluido; verifica dueño del perfil como los juegos). Juegos: tutti, ps, rosco, pool.
- **Juegos** (tutti-frutti.js, palabra-secreta.js, rosco-rioplatense.js, pool.html): el ranking muestra los puntos del MES; arriba una cajita «🏆 Temporada de diciembre · termina en N días / 🎁 Premio semanal / 📅 Esta semana: podio / 👑 Campeones del mes pasado». Los virtuales arrancan de cero cada mes (`gyaTemporada.frac()`), Gonzalo ya no queda fijo (muestra sus puntos reales del mes; sigue invitable). Los totales de siempre siguen guardados en el servidor.
- **index.html** `window.gyaTemporada` (top, caja, cobrar, jugada, frac). El premio se cobra solo 20 s después de abrir y al abrir un ranking: aviso chiquito (toast), sin popup.
- **Misiones**: «Objetivos diarios» pasó a llamarse «Misiones diarias» (ES/EN/RU). Las de los juegos daban 0 → ahora dan monedas (Sopa 40/60, Rueda 40/60, Palabra 80, Rosco 60, 100 Rioplatenses 40, «Jugá a …» 50). Misión nueva «Jugá 1 partida de Defendé tu país» (100), también en EN/RU.
- **Regalo**: arriba de las misiones «🎁 Regalale a un amigo» (uno por día): manda por WhatsApp `?regalo=<código>`; el amigo recibe 🪙150 y ⚡1 (toast). No vale el propio, ni el mismo dos veces, ni más de uno por día, vence a los 3 días. Es del lado del celular (sin servidor).
- Probado: 4 rankings con temporada y sin scroll de página a 412; regalo recibido (+150), propio y repetido rechazados; misiones a 412/360/1366 y EN; iPhone 13 (app) y Pixel 7 sin errores ni popups nuevos.

### 25/12/2026 — v1631: Pool online más justo (lecciones de las reseñas de Plato)
- Gonzalo leyó reseñas malas de Plato y pidió que no nos pase: (2) «si el rival se va, el juego sigue» y (3) «el que gana siempre empieza».
- Pool (pool.html): si el otro no da señales por 75 s en una partida online 1 vs 1 (cerró la app o se cortó), ganás por abandono (antes solo salía «Se cortó la conexión…»; si se iba con «Salir» ya ganabas). En 2 vs 2 sigue reemplazándolo la compu.
- Revancha: saca el que perdió (ultGanador; la primera partida y al volver al menú, al azar). Probado: ganó 0 → saca 1, ganó 1 → saca 0.
- Los duelos de extensiones y el Tutti son simultáneos (no por turnos). Falta revisar la Ruleta principal online (host/guest, por turnos).
- PENDIENTE (7, mismo día): filtro de malas palabras en nombres; Gonzalo pidió primero la lista de nombres con insultos antes de obligar a cambiarlos.

### 25/12/2026 — v1630: Palabra Secreta, «Defendé tu país» y «Jugá contra un amigo» pasan al popup
- Gonzalo: «que Defendé tu país y jugar contra otro salgan acá en el popup; que solo Jugá colaborativo esté dentro de Palabra Secreta, así entra sin scroll». En el «¿Cómo se juega?» (sale al abrir el juego y con «?»), debajo de «Entendido»: «🌎 Defendé tu país» y «⚔️ Jugá contra un amigo» (ES/EN/RU), que cierran el popup y hacen lo mismo que antes (tocan #psDefensa / #psDuelo, que quedan ocultos en la pantalla del juego). Abajo del teclado queda solo «🤝 Jugá colaborativo».
- Sobrante de scroll medido: 412 px 0 (antes también había), 360 px 18 (antes 84), PC 1366 43 (antes 76). palabra-secreta.js?v=pop1630.

### 25/12/2026 — v1629: iPhone, ya no sale «📋 Pegar invitación» al entrar
- Gonzalo: «en iPhone entran y les dice pegar invitación cada vez que entran, sacalo ya» (su primo con la app instalada en iPhone). Venía de invitacion-ios.js (v1482, 22/12): en el juego instalado mostraba el botón al abrir y cada vez que se volvía a la app.
- invitacion-ios.js?v=3: el botón ya no aparece nunca solo; la línea que se agrega a las invitaciones de WhatsApp queda solo con el código («📱 ¿Tenés la app en iPhone? Abrila y entrá con el código X.», ES/EN/RU) y sin código no se agrega nada; el cartel de Safari «Copiar… Pegar invitación» quedó apagado. NO volver a mostrar «Pegar invitación» solo.
- Probado simulando iPhone con la app instalada: no aparece al abrir ni al volver a la app.

### 25/12/2026 — Video «Defendé tu país» del Tutti Frutti (promo/reel-tutti-defende.html)
- Pedido de Gonzalo: «216 personas de estos países, con la bandera, están defendiendo su país en el Tutti Frutti o Basta; ¿te animás a participar en el desafío? aceptás los términos y te pueden invitar a jugar online, todos contra todos, sin importar el país».
- 35 s, 1080×1920, música reel-tutti-musica.mp3 (sin voz): «Ya hay +200 personas» → 14 países con bandera y cantidad (datos reales de ese día: 🇦🇷130 🇺🇾15 🇵🇾11 🇧🇴10 🇵🇪8 🇨🇴8 🇻🇪4 🇪🇨4 🇨🇱3 🇲🇽2 🇬🇧2 🇵🇷1 🇨🇦1 🇨🇩1) → «están defendiendo su país en…» → logo Tutti Frutti «o el ¡BASTA!» → juego (reel-tutti.html en iframe) → ranking mundial bajando (60 filas reales) + «¿te animás a participar en el desafío?» → captura «Sí, quiero estar» («aceptás los términos») → captura «Invitar a jugar» → «todos contra todos, sin importar el país» (banderas VS) → logo + Google Play + girayadivina.com.
- Se puso «+200» y no 216 porque 15 de los 216 son jugadores del juego (no personas); las personas son 200 o más (el servidor corta en 200).
- Exportado con Playwright + ffmpeg a scratchpad/defende-tu-pais-tutti.mp4 y enviado. No se publicó en ninguna red.
- Después Gonzalo pidió «el audio»: voz edge-tts es-UY-MateoNeural (puente resultados/voz-tutti-defende-20261225/, workflow voz-tutti-defende-20261225.yml, 10 frases; también está es-AR-Tomas) + música que baja cuando habla (promo/reel-tutti-defende.mp3, -14 LUFS). Escenas re-tomadas a la voz: 38 s.

### 25/12/2026 — v1628: todos los «Defendé tu país» igual que el del Tutti
- Gonzalo: «Defendé tu país o todo lo que diga defendé haga lo mismo». En Palabra Secreta, El Rosco y Pool Bar:
  - «⬇️ Ver más (N)» de a 30 hasta ver a todos (antes cortaba en 30).
  - Gonzalo deja de quedar siempre primero: fijo en Palabra 4900, Rosco 29 (racha 7), Pool 5000 (lo que mostraba ese día); aparece para todos aunque no venga del servidor (UY, avatar-22). PENDIENTE: volver a hacerlo sumar cuando él diga.
  - Palabra Secreta y Rosco: tocar a un jugador real (marcado ⚔️) abre window.gyaInvitarRival (index.html, ES/EN/RU) → invEnviarJuego(nombre,"palabra"|"rosco"): invitación a un duelo. Pool no tiene invitaciones por nombre (no está en INV_JUEGOS), ahí solo Ver más + Gonzalo fijo.
- ?v: palabra-secreta.js y rosco-rioplatense.js def1628, pool.html/pool.js 1628.
- Probado con los rankings reales: 30 → Ver más → todos; Gonzalo 🥇 fijo, invitable desde otro jugador, «(vos)» sin invitar para él.

### 25/12/2026 — v1627: Defendé tu país, Gonzalo deja de sumar y se lo puede invitar
- Gonzalo: «no me sumes más puntos por ahora así me pueden pasar y poneme como rival para jugar». defLista: antes Gonzalo quedaba siempre primero (máximo de todos + 137 + algo por día). Ahora queda fijo en GZ_PTS=5753 (lo que mostraba ese día), aparece para todos aunque no venga del servidor (bandera UY, avatar-22) y, para los demás, su fila es «real»: se toca y sale «Invitar a jugar». Si alguien supera 5753, lo pasa. PENDIENTE: cuando Gonzalo diga, volver a hacerlo sumar (cambiar GZ_PTS o sacar el fijo).
- Probado con el ranking real: otro jugador ve «🥇 Gonzalo ⚔️ 5.753» y al tocarlo se abre invitar; Gonzalo se ve «(vos)» sin invitarse.

### 25/12/2026 — v1626: Defendé tu país (Tutti Frutti), «Ver más» para ver a todos
- Gonzalo: «solo veo 30, que se puedan ver todos así se juegan entre todos, o un ver más». tutti-frutti.js (pintarRk): muestra 30 y al final un botón «⬇️ Ver más (N)» que agrega 30 más hasta mostrar a todos; cada fila se toca para invitar como antes. Tu fila sigue apareciendo con «…» si estás más abajo. ES/EN/RU. tutti-frutti.js?v=mas1626.
- Ojo: el servidor (rpc gya_tutti_pais "top") devuelve como máximo 200 jugadores reales; hoy llega justo a 200, así que puede haber más que no bajan. Para sacar ese tope hay que cambiar la función en Supabase.
- Probado con el ranking real: 30 → Ver más → 60 → … → 216 (todos), sin errores.

### 25/12/2026 — v1625: registro, nombre ocupado en rojo debajo del campo (como Gmail), sin popup
- Gonzalo: «que no sea un popup… algo rojo que diga nombre ya existe, podés usar tal, como los Gmail… escrito tranqui». nombreOcupado(n) ya no abre #capaRecuperar: pone #perfilNombreErr debajo del campo: «⚠️ Benjamín ya existe. Podés usar: Benjamín97 · Benja784 · Benjamín4» (cada una se toca y queda en el campo; se chequea en Supabase que estén libres, sin internet quedan todas) + link chico «¿Sos vos? Recuperá tu partida» (recién ahí Google). Se borra al escribir. ES/EN/RU. Reemplaza el popup de v1617.
- Probado a 412, 360 (inglés) y 1366: sin popup, Google no se abre, la sugerencia tocada queda en el campo.

### 25/12/2026 — v1624: Pool, una tiza por turno
- Gonzalo: «la tiza se puede dar una por ronda». tizaYa: al darle tiza queda gris hasta que vuelve a ser tu turno; si la toca de nuevo: «Ya le diste tiza en este turno 🟦» (ES/EN/RU). Si seguís tirando porque metiste, sigue siendo el mismo turno. La tiza automática del control remoto respeta lo mismo. Reglas actualizadas («una vez por turno») en ES/EN/RU.
- REGLA DE GONZALO (mismo día): el choque contra las puntas de las troneras está bien, no tocarlo.
- Probado contra la compu: 1ª tiza ok → gris → 2ª da el aviso → al volver tu turno se habilita.

### 25/12/2026 — v1623: Pool, la bola sale exacto por la línea de apunte
- Gonzalo: «a veces no va a dónde indica». Medido con 1.500 tiros al azar: la bola salía hasta 4° corrida de la línea (antes de v1619 hasta 7,7°), porque el choque se calculaba con las bolas ya metidas una dentro de la otra. Ahora paso1() vuelve al instante exacto del contacto (tiempo de impacto), choca ahí y sigue el resto del paso con las velocidades nuevas; rayo() decide si pega con 2R−0,15 pero calcula el punto con 2R exacto. Resultado: error 0,00° en los 1.500 tiros.
- Rechequeado: roces finitos 0 errores en 4.446 que la línea marca; saque derecho fuerza 0,5–1 sin negra; 200 saques al azar 0 negras (~0,6 bolas); troneras igual que antes.
- Visto y NO tocado: una bola pegada a la banda tirada a lo largo de la banda hacia la esquina pega en la punta y muchas veces no entra (era así antes también; ~20 de 50 entran).

### 25/12/2026 — v1622: Pool en la tele, menos retraso del palo
- Gonzalo: «ahora sí impecable, solo apenitas un retraso entre cel y tv». El celular de la tele (?tvcel) manda el apunte cada 35 ms (antes 60) y la tele (?tvver) sigue al palo con dt*45 (antes dt*16, ~60 ms de arrastre). El online entre celulares queda igual (60 ms, dt*16). El resto del retraso es la red (servidores públicos), no se puede sacar del todo.

### 25/12/2026 — v1621: Pool en la tele, el palo ya no salta (avisos desordenados)
- Gonzalo (video de la tele): «a veces no transmite lo mismo del cel, como que están moviendo el palo y se ven movimientos raros y después sí». Causa: la Sala TV va por MultiBroker (4 servidores MQTT + Supabase) y los avisos «apunta» llegan a veces desordenados → la tele aplicaba uno viejo después de uno nuevo y el taco iba y volvía. Ahora cada «apunta» lleva q (contador que arranca en Date.now(), así sirve aunque el celular recargue) y quien lo recibe descarta el que llega atrasado (por remitente `de`). Sirve también para el online entre dos celulares.
- Probado (tele simulada): llega q=10 (ángulo 1) y después q=8 (ángulo −1) → queda en 1; uno nuevo se aplica; un celular que recarga se acepta. pool.html ?v=1621.

### 25/12/2026 — v1620: Pool, el saque a fondo ya no mete la negra + palo más firme
- Gonzalo: «tiraron máxima potencia y 4 veces embocaron la negra, la máxima potencia embocó la negra siempre». Lo rompió v1619 (sub-pasos): el saque es determinista con el mismo ángulo y fuerza, y el saque derecho (el ángulo con el que arranca el taco) a fondo pasó a meter la negra el 100 % (antes 0 %). En romper() la negra recibe 0,4 del golpe repartido. Medido: saque derecho con fuerza 0,5–1 → 0 negras; 200 saques con ángulo al azar → 0 negras, ~0,6 bolas por saque (antes 0,5).
- «Muy frágil, que sea un poco más duro el movimiento angular del palo»: el giro arrastrando el dedo quedó al 60 % (fr hasta 0,6 en vez de 1, mínimo 0,21). El control remoto no se tocó.

### 25/12/2026 — v1619: Pool, roces finitos: si la línea marca que le pegás, le pegás
- Gonzalo: «cuando queda tipo 90 grados le erra a la pelota pero te marca que podés pegarle». Causa: con la blanca rápida (hasta ~5 por paso) en un roce finito pasaba por encima de la bola sin que se detectara el choque. Ahora paso(dt) se parte en sub-pasos (ninguna bola avanza más de R/5 por vez, máx. 8) y rayo() marca choque solo hasta 2R−0,15 (lo que la física siempre detecta).
- Medido (blanca y bola a 35–750 de distancia, fuerza 0,15/0,5/1, 400 roces de 26 a 28): antes erraba hasta 24 de cada 400 con la línea marcando choque; ahora 0 (solo «erra» el tiro flojo que no llega, como corresponde).
- pool.html ?v=1619 en pool.js, tele.js y sw.js.

### 25/12/2026 — v1618: Pool Bar en la tele, «Jugar con un amigo» mete solo al otro celular de la sala
- Gonzalo: «en Android TV los dos estamos en la sala: si aprieto Jugar con un amigo, la otra persona tiene que entrar enseguida sin hacer nada». pool.html (?tvcel=1): «Jugar con un amigo» crea la sala directo (sin el submenú) y le pasa el código a la tele ({k:"amigo",sala}); siguen a la vista el código y «Invitar por WhatsApp» por si el amigo no está en la sala; «Cancelar» vuelve al menú. tele.js: juegoPoolTV guarda `amigo` y lo manda en cel(); en los otros celulares pintarPoolTv abre pool.html?tvcel=1&unir=COD, que entra solo (unirse). Si el invitado sale vuelve a «Se ve en la tele» (no toca la sala de la tele); cuando el del control vuelve al menú se cierra.
- Arreglado de paso (bug viejo, v1431): nomOtro() se llamaba a sí mismo en el 1 contra 1 → «Maximum call stack» cuando el amigo salía o se cortaba; ahora usa nombres[1-yo].
- Probado con tele + 2 celulares simulados (sala local + broker falso): el invitado entra solo, los dos en la misma mesa, la tele la muestra; al salir el invitado, al del control le sale «abandonó la partida» sin errores.

### 25/12/2026 — v1617: registro, nombre ocupado → aviso claro, Google nunca salta solo
- Gonzalo: a su primo (y a otro) les pedía registrarse con Google: era porque ya existía otro «Benjamín». Antes, si el nombre estaba ocupado y tenía partida guardada, `mostrarRecuperar` abría directo la recuperación con Google. Ahora (index.html, los 2 lugares del alta) llama a `nombreOcupado(n)`: reusa #capaRecuperar con «👤 Ese nombre ya existe · Ya hay un jugador que se llama «X». Elegí otro nombre, por ejemplo X2 o con tu apellido», botón verde «Elegir otro nombre» (pone X2 en el campo y lo selecciona) y un link chico «¿Sos vos? Recuperá tu partida» (recién ahí Google). ES/EN/RU.
- REGLA: en el registro Google NUNCA se abre solo; solo si el jugador lo toca.
- Probado a 412, 360 (inglés) y 1366: aviso, Google no se abre, el campo queda en «Benjamín2», sin errores.

### 25/12/2026 — v1616: en la tele, el Rosco y el Duelo de Conocimiento solo arrancan con un celular en la sala
- Gonzalo: «en Android TV el Rosco y Duelo de conocimiento que te dejen entrar solo con el cel, así las preguntas se transmiten en el cel». tele.js: soloConCel(id) (rosco/duelo y ningún jugador que no sea espejo en T.jug) → al tocar la tarjeta (o OK del control) no entra y sale el aviso «📱 Este juego se juega con el celular: escaneá el código y entrá a la sala, así el celular lee las preguntas en voz alta» (ES/EN/RU, 5 s; avisoTele acepta ms). También frena en elegir(). El Duelo ya solo aparece con Gonzalo en la sala (soloGonz).
- Probado: sin celular, Rosco por clic y por OK del control → aviso y queda en el menú; 100 Rioplatenses sin celular abre igual; con un celular en la sala el Rosco entra.

### 25/12/2026 — Video para Estados Unidos «Spin & Guess» (sin publicar)
- Gonzalo: «un vídeo del juego lo mejor posible para atraer a gente de EEUU» → eligió varios juegos + voz en inglés. `promo/reel-usa.html` (motor de reel-varios-juegos-en) + `promo/reel-usa.mp3` + capturas REALES del juego en inglés en `promo/reel-usa/` (100 Americans Say en la tele escrito con el control: Desks/Teacher/Books/Clock; Impostor Trivia American Sports «Which is not an NBA team?»; The Alphabet Wheel; Timeline American History en orden; menú de la tele). Stop sale del reel del Tutti traducido con el logo STOP. Cierre con logo SPIN & GUESS, «100% FREE!», Google Play, girayadivina.com. 1080×1920, 25,8 s, H.264 + AAC. Final (pedido de Gonzalo): una tele que escribe «Gira y Adivina» en el buscador de Google Play y aparece la app con «Install», + «📺 SEARCH IT ON YOUR TV · ANDROID TV · GOOGLE TV».
- Guion (9 frases): Game night? Your TV is now the console! / No controllers. Everyone plays on their phone. / Guess what 100 Americans said! / Find the impostor with American trivia. / Spin the Alphabet Wheel and beat the clock! / Play Stop online against your friends. / Put American history in order. / Bar pool, penalty kicks... and over thirty games! / Spin and Guess. Totally free. Play now!
- Voz: edge-tts en-US-AndrewNeural (puente `resultados/voz-usa-20261225/`, también Brian/Christopher/Guy/Eric), silencios recortados + reel-tutti-musica.mp3 bajita con compresión, -14 LUFS. Gemini Charon/Puck quedó pedido en `bandeja/para-gemini-voz/reel-usa-20261225.json` (sin cuota ese día).
- Visto al capturar (NO arreglado, no se pidió): en inglés la tarjeta Pool Bar del menú de la tele dice «Jugá con el celular o con el control de la tele» y el error del celular-tele dice «Usar otra tele»; en el teclado de la tele de 100 Rioplatenses, desde «Espacio» la flecha derecha va a la V en vez de a «Responder».

### 25/12/2026 — Nota nueva: «Juegos de la infancia en el Río de la Plata: payana, rayuela, bolitas y figuritas»
- Tarea programada (día 25). /notas/juegos-de-la-infancia-rioplatense.html, ~800 palabras, enlaces a Memoria, Puzzle y Juegos en la tele. Agregada al índice de Notas, a «Más notas» de las otras notas y al sitemap. CACHE_NAME v1616.
- OJO: scripts/adsense/gen.py está desactualizado (al correrlo saca la meta de AdSense, el «Blog» de las migas y el pie con Blog/Políticas, y pisa juegos/sobre-nosotros/contacto). Se corrió y se descartó todo menos la nota nueva, que se emparejó a mano con las publicadas.

### 25/12/2026 — v1615: la tele vuelve a actualizarse sola (y muestra la versión)
- Gonzalo: «llevamos más de 10 min, en Android TV el Rosco sigue igual». Causa encontrada: versionTele() leía el número de tele.js con /v=(\d+)/ y los ?v= ahora llevan letras adelante (soc1599, rosco1608, cien1614…) → TELE_V=0 → no aparecía el número de versión y la tele NO se recargaba sola en el menú cuando había versión nueva. Ahora /v=[a-z]*(\d+)/ (en las dos lecturas). El botón de versión (abajo a la izquierda, tocar = actualizar) también se ve si la tele está vinculada a la cuenta «Gonzalo» (antes solo con Gonzalo en la sala).
- Las teles que ya estaban abiertas con la versión vieja necesitan cerrarse y abrirse una vez a mano; después se actualizan solas en el menú.
- REGLA: el ?v= de tele.js puede llevar letras, pero tiene que terminar en el número de versión (ej. ver1615).

### 24/12/2026 — v1614: 100 Rioplatenses en la tele (celular) → se puede escribir con el teclado del celular
- Gonzalo: «donde dice Tocá las letras quiero poder escribir con el teclado normal». El recuadro (#tlCnTxt) ahora es un campo de texto: al tocarlo sale el teclado del celular (mayúsculas, solo letras y espacio, Enter = Enviar); las letras de abajo y «Decila» siguen andando. Para que el teclado no se cierre, esa pantalla solo se vuelve a armar si cambia la pregunta, el turno o si se puede responder (cienClave). Texto de ayuda ES/EN/RU. tele.css: input.tl-cnk-txt.
- Probado: tocar M en pantalla + escribir «bombo» con el teclado → «BOMBO», el campo no pierde el foco y Enter lo manda a la tele.

### 24/12/2026 — v1613: 100 Rioplatenses en la tele (celular) → «🎙️ Decila» manda sola la respuesta
- Gonzalo: «apreté Decila y me dio error… digo CUADERNO y que se mande nomás». tele.js (#tlCnMic): al tocar se calla primero la voz que estaba leyendo la pregunta (con la voz hablando el micrófono fallaba) y espera 450 ms; lo que se reconoce se manda directo (sin tocar Enviar). Si no escucha nada, en vez de un alert dice «No te escuché · tocá 🎙️ y decila de nuevo» en el recuadro.
- Probado (reconocimiento simulado «cuaderno»): la tele recibió «CUADERNO» al instante.

### 24/12/2026 — v1612: Ruleta en la tele → siempre contra un rival online (bot)
- Gonzalo: «siempre tengo que jugar contra un bot online». juegoRuletaTV abre la Sala TV con jug=2&bot=<nombre online> (botOnlineTV). sala-tv.js (solo con ?puente=1&bot=): se suma el jugador "pbot" con avatar al azar y juega solo por el mismo camino que un celular (recibirTVHost): gira, elige consonantes/vocales con letraHumana, compra vocal y resuelve con la misma lógica que jugarBot (candidatos, consRestantes), intenta la Prueba de Velocidad (plan por frase, a veces no la sabe), responde la Ronda Bonus (45 %), limpia el lodo y rompe el hielo. En la tele, cuando juega el rival el panel dice «⏳ Juega <nombre>» (ES/EN/RU).
- Probado 90 s sin celular: Tele perdió el turno, el rival giró, eligió letras, compró vocal y resolvió ($2550). ?v sala-tv.js / tele.js bot1612.

### 24/12/2026 — v1611: Ruleta en la tele → SIEMPRE con el control (aunque haya celulares)
- Gonzalo (foto): «la Ruleta se desconfiguró, hoy la jugamos con el control impecable». No se rompió por los cambios de voz: desde v1576 la Ruleta usaba el panel con el control SOLO si no había celulares; como él tenía el celular conectado (probando el Rosco), el celular pasó a ser el control y la tele quedó sin panel ni teclado. Ahora juegoRuletaTV: sinCel=true siempre (la tele es el jugador «ptele», 1 jugador, panel con flechas + OK y teclado) y los celulares muestran «Mirá la tele» (cel pantalla "ruleta_control").
- Probado con un celular conectado: la tele muestra el panel, Girar con OK y teclado de consonantes; el celular «Mirá la tele».

### 24/12/2026 — v1610: celular que entra a la sala desde la tele → «🔊 Tocá para entrar a la sala»
- Gonzalo encontró la causa: «si llegás desde el cel, Impostor Trivia y demás tienen audio en el cel; si llegás desde la tele, no». Entrando por el QR de la tele (?telecel=COD&n=…) el celular abría la sala directo, sin ningún toque, y Android no deja hablar a una página que nunca se tocó. Ahora iniciarCel → entrarConToque(): si navigator.userActivation.hasBeenActive es false, primero muestra «📺 Sala de la tele · Código · 🔊 Tocá para entrar a la sala · Así el celular puede leer las preguntas en voz alta» (ES/EN/RU); con ese toque se habilita la voz para todos los juegos (Rosco, 100 Rioplatenses, Duelo, Trivia, ¿Qué número soy?). Si se entra desde el celular (ya hubo toques) entra directo como antes.
- Probado en la compu simulando un celular sin toques: aparece el botón; al tocarlo entra y 100 Rioplatenses y Duelo se leen en el celular.

### 24/12/2026 — v1609: Rosco en la tele → si el celular no habla, botón «🔊 Tocá para escuchar la pregunta»
- Gonzalo: «sigue sin hablar el cel; Impostor Trivia lo hace impecable». Diferencia: en la Trivia se toca el celular (categorías, respuestas) y en el Rosco se juega con el control de la tele y hablando, así que la página del celular nunca recibió un toque y Android no deja hablar a la voz. Ahora (decirRosco): si navigator.userActivation.hasBeenActive es false, si da error not-allowed o si a los 1,8 s no arrancó, aparece abajo el botón amarillo «🔊 Tocá para escuchar la pregunta» (ES/EN/RU, pegado a <html> porque en el celular de la sala el body oculta lo que no es la sala). Con ese toque habla y las siguientes salen solas. Si el micrófono estaba prendido, espera 450 ms antes de hablar.
- Probado en la compu simulando un celular sin toques: aparece el botón, al tocarlo lee la pista y la siguiente la lee sola.

### 24/12/2026 — v1608: Rosco en la tele → la pregunta la dice el celular IGUAL que Impostor Trivia
- Gonzalo: «tiene que hacer lo mismo que Impostor Trivia, que sale bien». Ahora el Rosco usa el mismo método: la pregunta va dentro del estado que la tele manda al celular (cel().lee = {k,txt,lang,para}, para = el que responde) y el celular la dice al pintar (roscoLeido, como itcLeido); al terminar avisa «vozfin» (k) y la tele abre el micrófono (si no avisa, por tiempo). Ya no usa el mensaje aparte {t:"vozcien"} (eso sigue solo para 100 Rioplatenses y Duelo).
- Probado en la compu: 1.ª y 2.ª pista se dicen en el celular.

### 24/12/2026 — v1607: Rosco en la tele → la pregunta hablada en el celular, más firme
- Gonzalo probó: «el Rosco no me sale la pregunta de la tele en el cel hablada». Arreglos en tele.js (celular, vozDeTele/decirVoz): se espera 180 ms después de cancel() antes de hablar (en Android hablar justo después de cancel a veces no suena) y resume() por si la voz quedó en pausa; en el Rosco se apaga el micrófono del celular antes de leer (con el micrófono prendido Android no deja sonar la voz) y la tele lo reabre con «vozfin». La pregunta va al celular del que responde (J().pid), no siempre al del control. Si el celular no deja hablar sin un toque (error not-allowed) aparece «🔊 Tocá para escuchar la pregunta» (ES/EN/RU) y el primer toque en la pantalla «despierta» la voz. El número de orden ahora va con una sesión de la tele (antes, si la tele se recargaba, el celular podía descartar las nuevas por número viejo).
- Probado en la compu: 1.ª y 2.ª pista del Rosco (después de «Pasar») y el Duelo se leen en el celular. Falta confirmarlo en el celular real.

### 24/12/2026 — v1606: todos los juegos de la tele que leen preguntas → voz en el celular
- Gonzalo: «Duelo de Conocimiento lo mismo… los juegos que tengan preguntas, que tengan que hablar, salen por el celu; en la tele todavía no logramos que salga. Más adelante cualquier cosa las hacemos con Gemini».
- tele.js: el desvío de speechSynthesis de v1604 (antes solo 100 Rioplatenses) ahora vale para cualquier juego de la tele en curso (incluye el Duelo: su iframe habla con la voz de la página de la tele). Excepto Rosco (va por T.vozCel, v1605) e Impostor Trivia (la pregunta ya la lee el celular). Celular: el micrófono del Duelo/Rosco espera a que termine de leer (dcVoz reintenta cada 300 ms mientras speechSynthesis.speaking). Giro, música y sonidos grabados siguen en la tele.
- Probado (tele + celular «Gonzalo», red local): Duelo «Turno de Gonzalo. ¿Cuánto da 2 más 4?», 100 Rioplatenses y Rosco se leen en el celular; en la tele volumen 0.
- PENDIENTE (para después, no hacer ahora): pasar esas voces a audios grabados con Gemini para que suenen en la tele.

### 24/12/2026 — v1605: Rosco en la tele → la pista se lee en el celular
- Gonzalo probó en la tele: «no sale audio, que salga en el celu el Rosco». Igual que 100 Rioplatenses (v1604): la pista («Empieza con la D. …», voz del navegador) la lee el celular del que tiene el control (T.vozCel → {t:"vozcien", rid}). El micrófono se abre cuando el celular avisa que terminó («vozfin», +350 ms) para que no se escuche a sí mismo; si no avisa, se abre igual a los 2,5 s + 85 ms por letra. Pausa/apelación callan también la voz del celular. Sin celular, lee la tele como antes. Giro, música y sonidos grabados siguen en la tele.
- Quedan con voz en el celular: Impostor Trivia, 100 Rioplatenses y Rosco.

### 24/12/2026 — v1604: 100 Rioplatenses en la tele → la voz que lee sale en el celular (deshace v1603)
- v1603 había pasado TODO el sonido de todos los juegos de la tele al celular: Gonzalo NO lo pidió («Giro y todo eso salía bien en la tele, la voz fue grabada con Charon; solo era el juego que te dije, porque sale con API y la API en la tele no tomaba»). LECCIÓN: hacer solo el juego que nombra.
- Ahora: tele.js vuelve a como estaba antes de v1603 y SOLO en 100 Rioplatenses (T.juego==="cien", en juego) la voz del navegador (speechSynthesis) se manda al celular del que tiene el control ({t:"vozcien"}) y en la tele se lee en silencio (volume 0, mismos tiempos). Giro, música y sonidos grabados siguen en la tele. Sin celular, suena en la tele. Se borró giro-apertura-tele-audio.mp3.

### 24/12/2026 — v1602: popup con el video de fiestas (segundo cartel, una vez)
- Gonzalo: «este popup cuando inicien, como segundo, que muestre a todos» (el video «¡Gracias y felices fiestas!»). Script al final de index.html: #popFiestas (clase capa ver, así tele.js espera), assets/videos/fiestas-2026.mp4 (540×960, 2,8 MB) + póster .webp. Arranca sin sonido y en bucle; «🔊 Tocá para escuchar» lo reinicia con sonido; «¡Felices fiestas! 🎉» o ✕ lo cierran.
- Sale UNA vez por dispositivo (gya_pop_fiestas_2026), después del primer cartel del día (espera a que no haya ninguno abierto 2 s); si ese día no hay otro cartel, a los ~9 s. Solo en español; no sale en Android sin la app (regla: solo Google Play), el día del alta, links de juegos/salas, ni después del 07/01/2027. ?fiestas=1 lo fuerza. Probado 412/360/1366 sin scroll; en inglés no sale.

### 24/12/2026 — Video «¡Gracias y felices fiestas!» (sin publicar)
- Pedido de Gonzalo: banderas con la cantidad de usuarios por país, «más de 500 descargas» de Google Play, juegos (Tutti, Defendé tu país, Rosco, Palabra Secreta, Ahorcado, 100 Rioplatenses, Puzzle), la tele jugando solo con el control remoto y cierre «muchas gracias a todos por este recorrido en apenas dos meses, felices fiestas desde Girá y Adiviná, esperamos seguir haciéndolo juntos».
- `promo/reel-fiestas.html` (motor de reel-varios-juegos.html; datos de Social → Usuarios del 24/12 17:45: 1.728 jugadores, 15 países) + capturas reales de la tele en `promo/reel-juegos/tv-*.webp` + `promo/reel-fiestas.mp3`. 35,4 s, 1080×1920, H.264 High 4.1 + AAC 48 kHz.
- Voz: Gemini (Charon) se quedó sin cuota gratis ese día (la tanda giro-en la gastó), así que se usó edge-tts es-UY-MateoNeural (puente `resultados/voz-fiestas-20261224/`, workflow voz-fiestas-20261224.yml; también hay es-AR-Tomas). El pedido de Charon quedó en `bandeja/para-gemini-voz/reel-fiestas-20261224.json` y se genera solo cuando vuelva la cuota.

### 24/12/2026 — v1601: «Jugar online» → Pool Bar con «🌐 Rival online»
- Gonzalo: en la lista de Jugar online a Pool Bar le faltaba el jugar online (solo abría el menú). Ahora tiene la etiqueta «Rival online» y entra directo a buscar rival (index.html: window.gyaPoolOnline=true; pool.html al arrancar lo lee y llama buscarRival()). pool.js/pool.html v39.

### 24/12/2026 — v1600: splash al cambiar de idioma + imagen de Social al instante
- Gonzalo: «cada bandera seleccionada su splash» y que las imágenes de Social abran de una. Español→inglés se cambiaba sin recargar y no se veía nada: ahora splashIdioma() (index.html, al lado del click de #idiomasChip) tapa con el splash en inglés ~1,7 s y cambia el idioma por debajo. Inglés→español ya recargaba (sale el splash español, o el latino si es de Latinoamérica); ruso recarga con splash-ru. 6 s después de cargar se baja el splash del otro idioma para que aparezca al toque. La imagen de Social ya no es loading="lazy" (baja al abrir el juego) y la precarga baja solo la del idioma actual.

### 24/12/2026 — v1599: Social — imagen en ruso
- Gonzalo pasó la versión rusa («КРУТИ И УГАДЫВАЙ · ВИКТОРИНЫ И ИГРЫ», «Следи за новостями»). assets/social/promo-redes-v3-ru.webp; i18n.js IMG: ruso → esta, inglés → promo-redes-v3-en.webp, español → promo-redes-v3.webp.

### 24/12/2026 — v1598: Social — imagen en inglés
- Gonzalo pasó la versión en inglés («SPIN & GUESS · TRIVIA GAMES», pregunta del planeta rojo, «Follow us for the latest updates», «Challenge your friends. Play together!»). assets/social/promo-redes-v3-en.webp; i18n.js IMG la pone en inglés y ruso. Antes los de inglés/ruso (html.gya-egg) no veían ninguna imagen en Social (veían el logo + «Comunidad»); ahora ven esta. «Seguir ›» → «Next ›» y «💬 Contactanos» → «💬 Contact us» en inglés. Probado 412 y 1366, sin scroll.

### 24/12/2026 — v1597: Social — imagen nueva «Girá y Adiviná · Trivia y más»
- Gonzalo mandó la imagen nueva (chicos punk en la rambla, cartel «T_MAR MAT_ EN LA RAMB_A», «Enterate todas las novedades en» Facebook/Instagram/TikTok): «en Social cambiá la imagen para todos». assets/social/promo-redes-v3.webp (1024×1550), el link invisible de Instagram (#socialIg) reubicado sobre el logo nuevo (left 42.5 %, top 80.5 %). Por ahora la ven todos los idiomas; la versión en inglés la pasa Gonzalo (no hacerla nosotros).

### 24/12/2026 — Play Store: nombre de las fichas en español «Gira y Adivina: Trivia y más»
- Gonzalo: cambiar SOLO el nombre en Play Store (nada más: logo, capturas, descripciones, inglés y ruso quedan igual). Puente, workflow google-play-api.yml paso nuevo `[solo-titulo]` (run 51661467525): es-ES y es-419 pasaron de «Gira y Adivina Rioplatense» a «Gira y Adivina: Trivia y más», copiando las descripciones tal cual. Enviado a revisión de Google (1–2 días). El nombre debajo del ícono del celular (viene del APK) y la web no cambian. Para volver atrás: mismo paso con el nombre viejo.

### 24/12/2026 — v1596: Ahorcado — AZAFATA en vez de AEROMOZA
- Gonzalo: «¿qué es aeromoza?» → «sí, azafata poné». En Viajes queda AZAFATA (está en Quién soy, que es libre, y en Tutti Frutti; auditoría sin errores). ahorcado-rioplatense-datos.js ?v=aza1596.

### 24/12/2026 — v1595: Ahorcado — HACIENDA fuera de Viajes
- Gonzalo: «me salió en Ahorcado algo que decía Viajes y la respuesta era HACIENDA, ¿qué tiene que ver?». Se cambió por AEROMOZA (no está en ningún juego de respuesta única; auditoría sin errores). ahorcado-rioplatense-datos.js ?v=via1595.

### 24/12/2026 — v1594: novedad para todos «📺 ¡Ahora se juega en la tele con el control!»
- Gonzalo: «ahora mandale a todos en novedades». Entrada local `2026-12-24-tele-control` en novedades.js (siempre:true, botón «Abrir Sala TV»): casi todos los juegos de la tele se juegan solo con el control, ejemplos, y cómo entrar (Play Store de la tele con Google TV/Android TV, o el buscador 🔍 → girayadivina.com). ES/EN en novedades.js, ruso en i18n-ru-menu.js. novedades.js e i18n-ru-menu.js ?v=tele1594.

### 24/12/2026 — v1593: iPhone — popup de inicio «¡Ahora se juega en la tele con el control!»
- Gonzalo: a todos los iPhone, al entrar, un popup que cuente que casi todos los juegos de la tele se juegan solo con el control (capaz no juegan en el cel pero sí lo descargan en la tele): Play Store de la tele o el buscador 🔍 → girayadivina.com.
- tele.js `popupInicioHabitual` → `mostrarIOSTele()` (#popTeleNov.gya-ios-tele) en iPhone/iPad (`esIOSTele`, prueba con `?iostele=1&probar=1`): reemplaza al popup diario (una vez por día), tele con la pantalla de Sala TV (en inglés/ruso el logo Spin & Guess / ruso), control, Giro, chips de juegos, las 2 formas y «No mostrar más» (`gya_pop_ios_tele_no`). ES/EN/RU. Todo medido con `--u` para que entre sin scroll (probado 320×480 a 768×950).
- Gonzalo: «el de Instalá queda la primera vez que entrás, solo esa vez, y después el otro». Si el «Instalá Girá y Adiviná» todavía no se vio (`gya_ios_prompt_visto`), ese primer día no sale el de la tele (`gya_ios_tele_primer_dia`, `window.gyaIOSInstalarHoy`); nunca los dos juntos.

### 24/12/2026 — v1592: tele — Pool con el control: la ayuda solo al principio
- Gonzalo: «sacar estos textos en el pool, que se vean al principio nomás».
- `pool.html?tvctl=1`: el cartel «🎮 ◀ ▶ apuntar…» se ve hasta el primer tiro; después (`#ctlAyuda.chico`) queda oculto y solo aparece la barrita de fuerza mientras se está eligiendo (OK → barra, OK → tiro).

### 24/12/2026 — v1591: tele — Reloj Mental: el reloj de cada uno, de a uno
- Gonzalo: «solo hace una animación después de parado el reloj; que siga el reloj de Ro_Colonia y después el de Gonzalo, que muestre los dos tiempos».
- `juegoBotonTV` (Reloj), fase `repe`: el reloj del medio repite el tiempo de cada jugador por separado (`repOrd`: el más lejos de la meta primero, el mejor al final), con el cartel «⏱ EL RELOJ DE <NOMBRE>» en su color, la aguja y los números en su color y su atril marcando el tiempo mientras corre; al frenar queda su banderita y se ve «Nombre: 4.73 s (−1.27 s)» 2,2 s. Después, resultados (9,5 s): cada atril muestra el tiempo que hizo y abajo la diferencia + puntos.

### 24/12/2026 — v1590: tele — Pool con el control: mesa horizontal y fuerza a elección
- Gonzalo: «que se vea horizontal», «las personas arriba las dos», «más centrado, abajo tapa el tubo», «solo me deja darle máxima potencia; apretás OK solito y sea suave o fuerte».
- `pool.html?tvctl=1` (la tele sin celular): usa la mesa acostada de la tele (`ROT` también con TVCTL), un poco más chica y más arriba para que abajo entren el tubo y el cartel; los dos jugadores arriba (`html.tvctl #barra`), sin botones táctiles.
- Fuerza: OK una vez → la barra del cartel sube y baja sola; OK otra vez → tira con esa fuerza (`okToque`). Con la app (pulsos de `gyaTVRemote`), una tecla mantenida cuenta como un solo toque. Reemplaza el «dejá apretado OK» que con la app siempre daba fuerza máxima.

### 24/12/2026 — v1589: tele — Reloj Mental: resultados más tiempo en pantalla
- Gonzalo: «que los segundos que hicieron los participantes queden algún segundo más, así analizamos bien y si hay algún error sacás una foto».
- `juegoBotonTV.aRes` (solo Reloj): la pantalla de resultados de cada ronda dura 9,5 s (antes 5,2 s). Atrapá el Barril sin cambios.
- Truco con el control: Gonzalo pidió NO hacerlo («mientras se siga jugando en el cel»); se descartó el panel que se estaba armando, el Truco de la tele queda igual (se juega con el celular).
- Pool en la app de Android TV: Gonzalo mandó video (19:11 UTC) con el menú del Pool sin reaccionar al OK; la v1588 (pulsos por `gyaTVRemote`) terminó de publicarse 19:07 UTC y la tele probablemente tenía la página vieja abierta. Pendiente que lo pruebe cerrando y abriendo la app.

### 24/12/2026 — v1588: tele — Penales con el control, Pool arreglado en la app de Android TV, Giro nuevo en ¿Qué número soy?
- Gonzalo: «Publicá ¿Qué número soy? para todos con estos cambios (imagen de Giro con el hilo) · Penales poder entrar con el control contra la máquina, con las flechas seleccionás el número y OK patea · Pool Bar: le doy OK a Jugar online o Defendé tu país y no pasa nada».
- ¿Qué número soy? (ya era para todos desde v1585): Giro de cuerpo entero con el hilo (`presentacion-y-locucion-extensiones/Giro/Giro_globo_hilo.webp`, de la imagen de ChatGPT que SÍ traía fondo transparente; recortada a 565×900). `.tl-pc-giro2` (alto 46k) y el globo se ata a la punta del hilo (`.tl-pc-escena .tl-pc-globo-w` left 22.3k, top 33k). Se sacó el hilo SVG; al explotar sigue Giro_sorprendido.
- Pool en la app de Android TV: la app (repo gira-y-adivina-tv, `MainActivity.dispatchKeyEvent`) NO pasa las teclas a la página: solo llama `gyaTVRemote(dir)` al apretar (repetido mientras se mantiene, la 1.ª repetición a ~0,5 s) y nunca avisa el «soltar». Las pruebas con teclado de la compu andaban porque ahí sí hay keydown/keyup. Ahora `juegoPoolTV.tecla` manda «pulsos» (`v:"p"`, por la red como mucho cada 110 ms) y pool.html `pulso()`: suelto = un paso; seguidos = sigue girando; OK seguido carga la fuerza y, cuando dejan de llegar (350 ms; 650 ms si nunca repitió), tira con la fuerza del último pulso (un toque solo de OK no tira y avisa «Dejá apretado OK…»). En los menús, OK solo en el primer pulso. **Regla: todo lo que se juegue con el control en la tele tiene que andar solo con `gyaTVRemote` (sin keyup).**
- Penales (`juegoPenalesTV`): sin celular juega la tele (pid "ptele") contra la máquina; con celular, el control maneja al del mando. Portada/final: OK empieza. Elegir equipo: ◀ ▶ cambia, OK listo. Tanda: recuadro amarillo sobre el número del arco (◀ ▶ ▲ ▼), OK patea/ataja; texto de ayuda en la tele. Probado con `gyaTVRemote` (como la app): sin celular se juega la tanda entera. ?v tele.js/tele.css penal1588, pool.html v=1588.

### 24/12/2026 — v1587: tele — Reloj Mental con el control remoto
- Gonzalo: «Reloj Mental poder entrar con el control y que tenga el botón para parar; entrás, aparece el botón marcado y vos solo ponés OK».
- `juegoBotonTV` (solo Reloj, `R`): botón en la tele `[data-bt-ctl]` ya marcado (`tl-op-b tl-op-foco`): «▶ Empezar» en la portada, «⏳ Preparate…» en la cuenta, «✋ ¡PARAR!» mientras corre, «✅ ¡Listo!» al apretar, «🔁 Jugar otra vez» al final. `tecla("select")` → `ctlOk()`. Sin celulares juega la tele (pid "ptele", nombre de la cuenta vinculada o «Tele») contra el rival online; con celulares, el OK aprieta por el del mando (el celular sigue andando igual). El botón se muestra con hasta 2 jugadores (con 3-4 los atriles ocupan el centro; el OK igual funciona). Portada: línea «🎮 También sin celular…». Atrapá el Barril sin cambios. Probado sin celular: Empezar → Preparate → ¡PARAR! → OK registra (sumó ⭐). ?v tele.js/tele.css reloj1587.
- Imagen de Giro con el hilo (para ¿Qué número soy?, globo) que mandó Gonzalo: vino con fondo negro y brillo azul/rojo; no se puede recortar bien (el brillo se confunde con el traje). Falta pedirla a ChatGPT con fondo transparente, sin brillo.

### 24/12/2026 — v1586: tele — Pool Bar con el control remoto (o con el celular, lo que cada uno quiera)
- Gonzalo: «entrar a Pool Bar con el control: con las flechitas movemos el taco y con el OK dejando apretado cargamos la potencia y soltamos… se puede jugar con las dos cosas, cel o control».
- pool.html: bloque «🎮 Control remoto» (antes de `medir();armar();`): ◀ ▶ giran el taco (dejando apretado, cada vez más rápido), ▲ ▼ apunte fino, OK apretado carga la fuerza (1,3 s hasta el máximo) y al soltar tira; para elegir tronera ◀ ▶ + OK; en los menús las flechas eligen botón (`.ctlFoco`) y OK lo toca. Con el control, si el taco se queda sin tiza se le da sola. Las teclas vienen del propio documento o por postMessage `{t:"gya-pool-key",k,v}`. La fuerza que se carga ahora viaja en «apunta» (`p`) para que la tele la vea. `window.gyaPoolCtl.estado()` para pruebas.
- tele.js `juegoPoolTV`: sin celulares la tele juega sola (`pool.html?tvctl=1`, menú normal contra la compu, sin rayitos, cartel de ayuda abajo). Con celular, la tele reenvía flechas/OK al celular del control (mensaje `poolk`, repeticiones cada 250 ms; si se pierde el «soltar», el pool la suelta solo a los 0,7 s / 1,5 s el OK), así se juega tocando el celular o con el control. Tarjeta: «Jugá con el celular o con el control de la tele». Probado en la compu: sin celular gira, carga y tira; con celular «Pepe» el control de la tele gira y tira en el pool del celular. ?v tele.js/tele.css pool1586, pool.html v=1586.

### 24/12/2026 — v1585: tele — ¿Qué número soy? (globo) y Truco Uruguayo para todos
- Gonzalo: «ponelo para todos. El truco uruguayo publicalo para todos».
- `arrancar`: «¿Qué número soy?» abre siempre la versión del globo (`juegoPapaTV`); `juegoNumero` queda en el código sin uso en la tele. `gonzaloEnTele` queda sin uso.
- Truco Uruguayo en la tele ya no es solo Gonzalo (se sacó de `soloGonz`); sigue solo en español (`noEs`). En el celular (Extensiones) ya era para todos en español. Probado con celular «Pepe»: se ve el Truco y ¿Qué número soy? abre el globo. ?v tele.js/tele.css todos1585.

### 24/12/2026 — v1584: tele — el globo pasa a ser ¿Qué número soy? (no un juego aparte)
- Gonzalo: «¿me hiciste otro juego? Era reemplazar ¿Qué número soy? por patata caliente; patata caliente era el ejemplo».
- Se sacó la tarjeta «Patata caliente». La tarjeta «¿Qué número soy?» abre la versión del globo (`juegoPapaTV`, títulos «¿Qué número soy?») cuando está Gonzalo (`gonzaloEnTele`: celular Gonzalo en la sala, tele vinculada a Gonzalo o perfil Gonzalo). Para los demás sigue el ¿Qué número soy? de antes (`juegoNumero` / numero-voz.js) hasta que Gonzalo diga de pasarlo a todos. Probado: con Gonzalo abre el globo; con «Pepe» abre el de antes. ?v tele.js/tele.css num1584.

### 24/12/2026 — v1583: tele — Truco fluido (tele y celular)
- Gonzalo (video del celular en la Sala TV): «en Android TV el truco hace efectos raros, se agranda y achica; que sea todo fluido y coordinado».
- Tele (`juegoTrucoTV.pintar`): la mesa se repinta entera y TODAS las cartas tiradas tenían `animation:trIn` (entran desde 1,2× más grande) → en cada repintado se agrandaban y achicaban todas. Ahora la animación va solo en la carta nueva (`trVistas`, clave mano|jugador|baza|carta), el resumen de la mano anima una sola vez (`trResVisto`) y el cartel grande (TRUCO/ENVIDO…) sigue con `animation-delay` negativo en vez de volver a saltar.
- Celular (para todos los juegos de la tele): los estados llegan por varios servidores a la vez y uno viejo podía llegar tarde (el video muestra «Gonzalo 10 → 8 → 10»). Ahora se descarta un estado con número de secuencia `s` menor o igual al último de la misma tele (`estPid`/`estSeq`; se acepta si la tele se reinició o pasaron 5 s).
- Celular Truco: «🏳️ Me voy al mazo» queda siempre en su lugar (apagado cuando no se puede) para que las cartas no suban y bajen. ?v tele.js/tele.css truco1583.

### 24/12/2026 — v1582: tele — «Patata caliente»: globo que se infla, sin «otra pregunta»
- Gonzalo: «no es una papa, se llama patata caliente en España; es un globo que sostiene una persona y se va inflando y en una explota… no hay otra pregunta, tiene que adivinar esa pregunta; si pierde, pierde».
- La tarjeta `papa` ahora se llama «Patata caliente». En vez de la 🥔: Giro (Giro_suspenso) sostiene del hilo un globo rojo hecho con CSS que se infla de 0,45× a 2× en los 30 s y tiembla los últimos 10 s; al explotar, 💥 + pedazos rojos y Giro_sorprendido.
- Se sacó «⏭ Otra pregunta» (tele y celular, acción `pc_paso`): un solo botón ✔ Acertó (OK del control). Si no adivina esa pregunta en 30 s, explota y queda afuera. ?v tele.js/tele.css globo1582.

### 24/12/2026 — v1581: tele — ¿Quién soy? con grupos + explosión de Papa caliente sin lavado rosado
- Gonzalo (foto): «en Quién soy poné tipo grupos, un título chico abajo, después seleccionás cantidad de grupos 1 2 3 4, así hay podio y competencia como Mímica… la visual rosada esa en Qué número soy cambiala, no se ve nada».
- `juegoQuien`: en la pantalla inicial de la tele, título chico «GRUPOS» y opciones Sin grupos / 2 / 3 / 4 grupos (◀ ▶ con el control, o desde el celular `qs_grupos`). Con grupos: cada grupo juega su turno de N segundos (mazo compartido), entre turnos pantalla «¡Tiempo! Grupo X: n» con las palabras y la tabla de grupos («OK: siguiente grupo» / celular «▶ Siguiente grupo», `qs_siguiente`), al final podio de grupos. Sin grupos queda como antes.
- Papa caliente: el destello de la explosión cubría todo de naranja/rosado. Ahora es un resplandor radial corto (.5 s) detrás del texto. ?v tele.js/tele.css grp1581.

### 24/12/2026 — v1580: tele — «Papa caliente» (prueba, solo Gonzalo)
- Gonzalo: «Qué número soy en Android TV como la papa caliente: el cel dice la pregunta, la tele dice el número y la papa agrandándose; 30 segundos, acertás, pasan el celular al otro; pierde el que no adivina en 30 segundos, explota la papa. Para el usuario Gonzalo en Android TV probarlo».
- Nueva tarjeta en la tele `papa` («Papa caliente», `juegoPapaTV` en tele.js, `pintarPapaCel` en el celular). Solo se ve si hay un celular «Gonzalo» en la sala, la tele está vinculada a Gonzalo o el perfil local es Gonzalo (`soloGonz` + `puedeGonz(id)`).
- Juego: jugadores = celulares conectados (si hay menos de 2, se completan con «Jugador N», ◀ ▶ cambia la cantidad). Por turno: «📱 Celular para X» (3 s), después 30 s: el celular muestra la pregunta (preguntas de ¿Qué número soy?, NUMERO_VOZ_DATOS) y la tele el número grande + la pregunta chica + papa 🥔 que crece, se pone roja, humea y tiembla los últimos 10 s (tic por segundo). ✔ Acertó (tele con control o celular) → sonido de acierto, siguiente jugador, 30 s de nuevo; ⏭ Otra pregunta → cambia la pregunta, el reloj sigue. A los 0 s: 💥 explota (error-extensiones + abucheo), ese jugador queda afuera; gana el último (podio). Mensajes del celular llevan `k` (serie de pregunta; no usar `s`, que lo pisa el número de secuencia de la red).
- Probado con celular Gonzalo + 2 jugadores sin celular: acierto desde el celular pasó el turno, al siguiente le explotó y quedó afuera. ?v tele.js/tele.css papa1580.

### 24/12/2026 — v1579: tele — Mímica y Quién soy con botones «✔ Acertó / ⏭ Pasó» en pantalla
- Gonzalo (foto de Mímica en la tele): «el botón bien visto de acertó y pasar, poder seleccionarlos con el control, un sonido de acierto el que usamos en Impostor Trivia, y diferenciar los botones para saber qué está poniendo en la tele la persona. Abajo de ÁGUILA dos botones».
- `botonesOkPaso(foco,ult)` en tele.js: debajo de la palabra, ✔ Acertó (verde) y ⏭ Pasó (rojo). ←/→ cambia el botón marcado (borde amarillo + más grande), OK lo aprieta (antes OK=acertó, →=pasó). Al apretarse (desde la tele o desde el celular) el botón late y sale un cartel grande «✔ ¡ACERTÓ!» verde o «⏭ PASÓ» rojo ~0,9 s. Acierto suena `aciertoCorto()` (acierto-corto.mp3, el mismo de Impostor Trivia). ES/EN/RU.
- Mímica: frase y botones en `.tl-mm-centro` (los botones siempre quedan pegados abajo de la frase); se sacó el texto «En el celular: ✔ Adivinó · ⏭ Pasar» y la ayuda de OK de abajo. ?v tele.js/tele.css op1579.

### 24/12/2026 — v1578: tele — «Continuá tus partidas» explica también entrar desde la app
- Gonzalo (captura): «en el celular pone lo de tele, ta; o si tenés Android / el cel con la app descargada, pone: en Sala TV».
- Debajo de «girayadivina.com/tele» se agregó «o, si tenés la app descargada, entrá a 📺 Sala TV / Familia» (EN «TV Room / Family», RU «Комната ТВ / Семья», los mismos nombres del botón de la app) y después «y poné este código». ?v tele.js/tele.css app1578.

### 24/12/2026 — v1577: tele — Memoria del Guardián con el control + código en «Continuá tus partidas»
- Gonzalo: «Memoria del guardián poder seleccionar las cartas con el control… En continuar tus partidas un código para poner también, para los que no pueden escanear».
- Guardián (`juegoGuardian`): sin celulares juega la tele (pid «tv», solo/niveles). Jugando solo, flechas mueven por las cartas y OK elige (`tecla`/`ctlPintar`, foco grueso `.tl-gd-carta.tl-ctl-foco`); al final OK = otra. Con 2 equipos sigue por celular.
- «Continuá tus partidas»: la pantalla ahora muestra QR **o** «En el celular entrá a girayadivina.com/tele y poné este código» con el código grande. Mientras esa pantalla está abierta, el celular que se una (por QR o por código) vincula la tele (`cuentaPanelT`, `j.t0`).
- Probado: celular entrando por código con el panel abierto → tele vinculada; Guardián sin celular: OK abrió la carta (el bicho caminó) y marcó error/acierto. ?v tele.js/tele.css gd1577.

### 24/12/2026 — v1576: tele — La Ruleta entra directo y se juega con el control (sin celular)
- Gonzalo (con video): «la ruleta en la tele hace semanas te vengo diciendo: entrás, hace un splash, no podés jugar; que sea como un juego más, como el ahorcado o el silabario: entrás y jugás». El video mostraba: Giro → «Abriendo la Ruleta…» → el splash grande del juego → «Entrando a La Ruleta… 0 jugadores conectados» para siempre (sin celulares nadie entraba).
- Splash: index.html con `?puente=1` (la Ruleta adentro de la tele) ya no muestra el splash (`html.gya-puente #splash{display:none}`, script en el head).
- Sin celulares: la tele misma es el jugador (pid `ptele`; sala-tv.js solo acepta pid /^p[a-z0-9]+$/), con el nombre de la cuenta vinculada o «Tele». Manda `tv_hola` por el puente y la partida arranca sola (~2 s después de la presentación). Panel abajo a la derecha manejado con flechas + OK (`juegoRuletaTV` en tele.js: `estadoPanel`, `pintarPanel`, `apretar`, `tecla`): 🎡 Girar, 🅰️ Comprar vocal (si hay $250), 💡 Resolver (abre teclado para escribir la frase), teclado de letras habilitado según la fase (consonante/vocal/bonus), tossup y bonus con Resolver, lodo con «Limpiar», al final «Menú de juegos». Lee el estado de la Sala TV (V) que ya viajaba por `tvestado`.
- Con celulares conectados sigue igual que antes (los celulares son el control).
- Probado sin celular: arrancó la partida, Girar salió $500, se eligió consonante con el control y siguió el turno. CSS `.tl-rt-*`. ?v tele.js/tele.css rul1576.

### 24/12/2026 — v1575: tele — 100 Rioplatenses con teclado para jugar con el control
- Gonzalo (con foto de la tele): «100 rioplatenses como el ahorcado, abajo un teclado para apretar botones y teclas y poder jugar con el control».
- En la tele, debajo del tablero: casilla con lo escrito + teclado QWERTY con Ñ, ⌫, Espacio y «✔ Responder» (en la ronda final también «⏭ Paso»). Flechas mueven, OK aprieta; ✔ manda la respuesta como si la escribiera el del turno (`responder`, pid del turno en modo de a dos). En la final, OK en la espera = «¡Empezar!». Al terminar, OK = otra partida. El celular sigue igual. Tablero y pregunta un poco más bajos cuando está el teclado (`.tl-cien-centro:has(.tl-cien-teclado)`).
- Funciones: `tecladoTV`, `tecla`, `ctlPintar` en juegoCien (tele.js); CSS `.tl-cien-teclado`, `.tl-cien-escrito`. ES/EN/RU.
- Probado sin celular: con el control se escribió «GURI», ✔ → se abrió «Gurí 30». ?v tele.js/tele.css cien1575.

### 24/12/2026 — v1574: tele — «Continuá tus partidas» (la tele sigue los niveles del celular)
- Gonzalo: «que tenga abajo del código un continuá tus partidas con Google… si ya lo bajé de mi cuenta que siga lo del cel; que esté el botón pero que si puede continuar, continúe sin eso». La página no puede leer la cuenta de Google del Android TV; Gonzalo eligió «Con el celular».
- Menú de la tele, abajo del código: botón «🔗 Continuá tus partidas» → pantalla con un QR (`tele/?codigo=X&vincular=1`) para escanear con el celular donde juega. Ya vinculada muestra «🔗 Partidas de <nombre>» + «Desvincular» (pide OK dos veces). ES/EN/RU.
- Vínculo automático: si la tele no tiene dueño, el primer celular que se une (solo) la vincula; el QR de «Continuá» la vincula a la fuerza. Se guarda en `gya_tele_cuenta` = {n, niv} (tele.js `cuentaTV`/`guardarCuentaTV`/`vincularCuentaTV`). Cada vez que se une el dueño se juntan los niveles (el mayor de cada juego) y lo que se ganó solo en la tele se le manda al celular (`t:"nivel"`).
- Niveles: el celular ahora manda también silabario, frases, memoria y rueda (además de rosco, sopa, palabra). Jugando solo, o sin ningún celular con la tele vinculada, Silabario/Frases/Memoria/Rueda/Rosco/Sopa/Palabra usan el nivel del celular (`nivelSoloTele`) y lo que se sube vuelve al celular (`subirNivelCel`). Con varios jugadores siguen el nivel propio de la tele.
- El respaldo público (grupo usuarios) ya no trae los niveles (solo_social), por eso no se puede «escribir el nombre» para recuperar: el vínculo es solo por el celular.
- Probado: celular con Silabario nivel 4 escanea → tele «Partidas de Gonzalo»; se recarga la tele sin celulares → Silabario arranca en NIVEL 4 (8×8). ?v tele.js/tele.css cta1574.

### 24/12/2026 — v1573: tele — Silabario con sonido de acierto y sin parpadeo; Frases en Giro sin tintineo
- Gonzalo: «Silabario no tiene sonido de acierto y hace un efecto raro cuando acertás (hace varias veces el verde con el puntaje)… Frases en giro hace tintineos en las palabras».
- Causa: la tele repinta todo cada segundo (por el reloj) y eso reiniciaba las animaciones CSS (el cartel verde de acierto, las palabras puestas/reveladas y la mezcla). Ahora cada animación corre una sola vez y después se pinta quieta (clase `.tl-quieto{animation:none}` en tele.css; `flashPint`/`mezPint` en juegoSilabario, `frPint` en juegoFrases).
- Sonido: `aciertoCorto()` en tele.js (assets/audio/acierto-corto.mp3, el de los videos) al acertar en Silabario.
- Pendiente de confirmar con Gonzalo: «que no tenga 30 segundos por palabra, que sea igual que el cel, mismos niveles». La tele ya usa la misma fórmula del celular (16 s × palabras × margen del nivel, tablero 5×5/6×6/7×7…), pero guarda su propio nivel aparte.
- ?v: tele.js y tele.css sb1573.

### 24/12/2026 — v1572: Impostor Trivia con fútbol difícil, sonido de error y reloj igual en tele y celular
- Gonzalo: «darle un sonido de error; sigo diciendo que las preguntas del fútbol son muy fáciles, que sea difícil; a veces se desfasa entre la tele y el cel, que vayan iguales siempre».
- Preguntas: se rehicieron completas las categorías Fútbol (51), Mundiales (31) y Cracks del fútbol (31) en impostor-concurso.js, con intrusos creíbles (no más «Harry Kane campeón con Francia»): planteles campeones con el que quedó afuera (Benzema 2018, Reus 2014, Romário 2002, Lo Celso 2022…), Balón de Oro, goleadores de Mundiales, clubes que nunca ganaron la Champions/Libertadores, quién nunca jugó en tal club, finales, sedes, técnicos, Maracanazo, etc. Traducciones EN/RU de preguntas y nombres agregadas en impostor-idiomas.js. «Fútbol rioplatense» quedó como estaba. El banco en inglés (impostor-trivia-en.js) no se tocó.
- Sonido: en la tele, al revelar, si alguien erró o nadie contestó suena assets/audio/error-extensiones.mp3 (después del de acierto si hubo aciertos).
- Desfase: el reloj del celular usaba la hora del celular contra la hora límite de la tele; ahora la tele manda `ahora` y el celular calcula la diferencia de relojes (la mayor de las últimas 8 muestras). Probado con el celular adelantado 7 s: tele y celular marcan los mismos segundos.
- ?v: impostor-concurso.js e impostor-idiomas.js ic1572, tele.js ic1572.

### 24/12/2026 — v1571: en la tele se juega con el control remoto (flechas y OK), sin celular
- Gonzalo: «que se pueda jugar con el control: apretás con las flechas la letra y das OK, simple; en los otros lo mismo; con el cel sigue todo como hasta ahora». Primero probé un panel con el control del celular al costado de la tele (achicaba el juego): Gonzalo dijo «¿no podés dejar todo como está? solo seleccionar con el control y darle OK» → descartado, no se publicó. Eligió «teclas del control» para Acertó/Pasó.
- Cómo quedó (la pantalla de la tele no cambia, solo un texto chico abajo «🎮 …»): Ahorcado, Silabario y Frases en Giro → un recuadro dorado se mueve con las flechas sobre las letras/sílabas/palabras de la tele y OK elige (Silabario y Frases van llenando los casilleros; al completar se responde como jugador «tv»; OK de nuevo sobre una elegida la saca). ¿Quién soy?, Mímica y ¿Qué número soy? → OK = Acertó, flecha derecha = Pasó; OK también empieza, sigue al próximo turno y vuelve a jugar (Mímica sin celulares arma «Equipo 1» y «Equipo 2»). Impostor Trivia ya tenía botones en la tele: sin celulares juega un jugador «Tele» (pid "tv"). Mecanismo: cada juego devuelve `tecla(dir,raiz)` y `ctlPintar(raiz)`; gyaTVRemote y Enter se lo pasan antes que la navegación normal (no cuando está Giro presentando ni el podio). Helpers navCtl/marcarCtl/ayudaCtl en tele.js; numero-voz.js: tecla() y ya no pausa «se desconectó» si el turno no tiene celular. Sin celular, el aviso al entrar dice «🎮 Jugá con las flechas y OK del control · o uní un celular». tele.js/tele.css ?v=ctl1571, numero-voz.js ?v=nv1571.
- Probado sin celulares en los 7 juegos (Playwright, telered=local): Quién soy y Mímica suman ✔1 ⏭1, Número suma y cambia la pregunta, Ahorcado marca la letra, Silabario y Frases llenan el casillero, Impostor responde como «Tele»; sin errores.

### 24/12/2026 — v1570: splash y logo «Крути и угадывай» para los que juegan en ruso
- Gonzalo mandó el logo ruso («КРУТИ И УГАДЫВАЙ · ИГРЫ И ВИКТОРИНЫ»): «hagamos un splash para los que juegan en ruso y ponemos este logo». Logos assets/logo-ru.webp (1254), logo-ru-inicio (840), logo-ru-inicio-chico (420), logo-ru-chico (160), cambiados por el mapa IMG de i18n.js (clave "ru", igual que el inglés). Splash assets/splash-ru.webp ?v=1 hecho con tools/splash_ru_gen.py (copia del de inglés): Moscú de noche con San Basilio (cúpulas de colores), muralla y torre Spásskaya con estrella roja, edificio estalinista y torre Ostankino; fichas С Л О В А; textos «Игра в слова / для всех» y «КРУТИ · УГАДЫВАЙ · ИГРАЙ». Clase gya-splash-ru en el script del head con la misma regla que i18n-ru-menu.js (lang=ru, gya_menu_ru=1, o celular en ruso sin idioma guardado); tiene prioridad sobre inglés y latino. i18n.js ?v=logoru1570.
- Probado: ruso a 412 y 1366 (splash ruso y logo-ru en todas las imágenes), EN sigue con Spin & Guess, UY con el original, PE con el latino; sin errores ni 404.

### 24/12/2026 — v1569: logo «Spin & Guess · Trivia Games» para los que juegan en inglés
- Gonzalo mandó el logo «SPIN & GUESS · TRIVIA GAMES»: «Logo para todo lo que juegan en inglés». Archivos assets/logo-en.webp (1254), logo-en-inicio.webp (840), logo-en-inicio-chico.webp (420), logo-en-chico.webp (160). Se cambia con el mapa IMG de i18n.js (assets/logo*.webp y logo-lat*.webp → logo-en* cuando el idioma es inglés; vuelve solo al pasar a español), así vale en todo el sitio, la tele incluida. Fondo .setup-fondo-logo en inglés y splash en inglés (assets/splash-en.webp ?v=2, rehecho con tools/splash_en_gen.py usando logo-en.webp). i18n.js ?v=logoen1569 (index, sw, tutti.html). Ruso y español sin cambios; latinoamericanos siguen con su logo.
- Probado: US en inglés a 412 y 1366 ve logo-en en todas las imágenes; cambiar a español vuelve al logo de siempre y de nuevo a inglés pone el nuevo; UY sigue con el original y PE con el latino; sin errores ni 404.

### 24/12/2026 — v1568: en la tele se entra a los juegos con el control, sin celular
- Gonzalo: «En Android TV quiero poder entrar al juego con el control de la tele; no tengo el cel conectado pero quiero entrar a ver el juego» (eligió «Entrar y ver el juego», no jugar con el control). Antes, sin celulares, tocar un juego daba «Primero uní un celular». Ahora abre cualquier juego (con la presentación de Giro) y avisa «Modo vista: para jugar uní un celular con el código 📱 · Atrás vuelve al menú» (ES/EN/RU). «Atrás»/Escape también sale de la presentación y de las pantallas de elegir modo (tutti_modo, rosco_modo, intro); con celulares conectados, Atrás durante la presentación sigue avanzando como antes. tele.js ?v=vista1568.
- Probado sin celulares: los 19 juegos de la tele abren sin errores y Atrás vuelve al menú en todos.

### 24/12/2026 — v1567: ¿Qué número soy? en la tele, simple como ¿Quién soy?
- Gonzalo: «el juego tiene que ser solo como Quién soy: los otros Paso y Acertó; en la tele mostrá al lado del número los segundos; simple, paso, acertó y ta». En la tele (no en el modo de un solo celular, `local`): sin micrófono ni casillero para escribir; siempre «marcando» (`manual` forzado en nv_empezar/nv_reanudar y sin esperar la lectura). Celular: «Le toca a X» + «▶ Empezar · 30 segundos»; jugando: «Adivina X · N s», botones grandes «✔ ¡ACERTÓ!» y «⏭ PASÓ» (los mismos tl-qs-btn de ¿Quién soy?), «⏸ Pausar» solo el del control; cualquiera de la sala puede marcar. Tele: arriba «Adivina X» y los segundos en una pastilla (roja y latiendo en los últimos 5), el número grande y la pregunta escrita. ES/EN/RU. numero-voz.js ?v=nv1567, numero-voz.css ?v=7. El control rediseñado de v1565 queda solo como respaldo (ya no se ve en la tele).
- Probado con motor real (2 jugadores): empieza en playing sin micrófono, Acertó suma desde otro celular y desde el control, Pasó cambia la pregunta; sin errores.

### 24/12/2026 — v1566: logo «Girá y Adiviná LATINOAMERICANOS»
- Gonzalo mandó el logo (igual al de siempre pero con «LATINOAMERICANOS» en la cinta): «para latinoamericanos que el logo sea este». Archivos: assets/logo-lat.webp (1254), logo-lat-inicio (840), logo-lat-inicio-chico (420), logo-lat-chico (160). Con `html.gya-splash-lat` (mismos países que el splash latino, v1563) un script del <head> cambia en vivo (MutationObserver) toda imagen assets/logo(-inicio|-chico|-inicio-chico).webp por la versión -lat, y el fondo .setup-fondo-logo. splash-lat.webp regenerado con este logo (?v=2). Probado: PE y MX ven el logo nuevo, UY el de siempre; sin errores.

### 24/12/2026 — v1565: ¿Qué número soy?, control nuevo en el celular (tele)
- Gonzalo (captura del control): «no me gusta la visual». Pantalla de turno del celular (numero-voz.js `crearCel`, ?v=nv1565; numero-voz.css ?v=6): reloj circular que se va vaciando (rojo y latiendo en los últimos 5 s), «Le toca a <nombre>» grande, estado del micrófono como pastilla, lo que escuchó entre comillas, casillero «O escribí el número» con botón ➤ al lado, «⏭ Paso» y «✓ Lo dijo bien» (verde) grandes uno al lado del otro, «⏸ Pausar» chico, puntajes en pastillas con el que juega marcado. Mismos botones y acciones de antes (data-nv-*). Probado a 412 y 360 sin desbordes.
- Revisión pedida («fijate si pasa en otro»): todos los demás podios de la tele ya mandaban el avatar; solo faltaba en ¿Qué número soy? (arreglado en v1564). Los de grupo («Todo el grupo») van sin avatar a propósito.

### 24/12/2026 — v1564: ¿Qué número soy? en la tele festeja con los avatares
- Gonzalo: «en Android TV no sale el festejo de los avatares que tenés elegidos después». Causa: el podio final (podioTele de tele.js) recibía las filas sin `av`, así que mostraba solo nombres y puntos. Ahora numero-voz.js (?v=nv1564) manda el avatar de cada jugador (el del celular conectado con ese nombre, `p.mic`); si el nombre lo escribió el moderador y no hay celular con ese nombre, queda sin foto como antes. sw gya-cache-v1564-numero-avatares.

### 24/12/2026 — v1563: Splash para Latinoamérica
- Gonzalo: «lo mismo (que el splash en inglés) para los latinoamericanos» + «en Chile poné la cabeza esa de la isla». Nuevo `assets/splash-lat.webp` (941×1672, dibujado con SVG, generador `tools/splash_lat_gen.py`): Cristo Redentor y Pan de Azúcar, moái de la Isla de Pascua, Chichén Itzá, Machu Picchu, palmeras, atardecer sobre el agua, luna; «Un juego para toda Latinoamérica ♥», fichas J U E G A y «GIRA · ADIVINA · JUEGA · GANA». Logo sin cambiar (dice RIOPLATENSE, igual que en el de inglés).
- Quién lo ve: clase `gya-splash-lat` (script del <head> de index.html) si NO está en inglés y `gya_pais_origen` es BO, CL, CO, CR, CU, DO, EC, GT, HN, MX, NI, PA, PE, PR, PY, SV o VE. Uruguay, Argentina y sin país: splash rioplatense de siempre; inglés: splash-en. Probado con PE, CL, MX (lat), UY, AR (rioplatense) y US (en). sw gya-cache-v1563-splash-lat.

### 24/12/2026 — YouTube: Short «Leyendas del fútbol» publicado
- Gonzalo: «publicá el 3, Palabra Secreta leyendas, como short». Publicado: https://www.youtube.com/watch?v=bjHYV_N-VzQ (público, miniatura puesta). Video: puente resultados/youtube/serie-20261219/ps3 (Zidane, Beckham, Neymar; el último —Haaland— sin revelar). Pedido youtube/pedidos/short-palabra-secreta-leyendas-20261224.json.
- Siguen sin publicar (terminados): serie-20261219/imp2 (Impostor fútbol, San Siro), serie-20261219/ps2 (cracks argentinos) y short-simpsons-20261218/Short_Simpsons_60s_v2.mp4. Subir solo con OK explícito de Gonzalo.
- youtube-puente.yml: el upload del recibo tiene `continue-on-error` (la cuota de artefactos de GitHub está llena; el recibo queda en el log como RECEIPT).

### 24/12/2026 — Corrección de hechos: dinero real
- Las compras con dinero real NO están en pausa (CLAUDE.md quedó viejo con «PAUSA DE DINERO REAL»: ese bloque ya no existe). Android/app: Google Play Billing (`tnInicializarBilling`); navegador (compu e iPhone): PayPal desde el 06/12. La regla CSS `html.sin-pago-real` (06/11, ocultar compras en iPhone) sigue en index.html pero ningún código agrega esa clase: en iPhone las compras se ven y se pagan con PayPal, como quiere Gonzalo.
- AdMob solo corre dentro de la app Android (puente gya-ads-live.js); en el navegador del celular no hay anuncios. Para navegador: AdSense (sitio) y, una vez aprobado, «AdSense para juegos» (H5 Games Ads); alternativa si rechazan: GameDistribution / GameMonetize.

### Indexación diaria (Search Console por el puente, para pedir la revisión de AdSense)
- 24/12/2026 — Gonzalo: «revisá todos los días con el puente si se indexaron, para pedir revisión». La tarea programada existente (trig_0123dCMDnxE52t9TCTT1J7BH, NO crear otra) pasó a ser DIARIA a las 10:17 de Montevideo: todos los días dispara google-search-console-audit.yml del puente (solo lectura), cuenta las URLs de /blog/ indexadas y le avisa a Gonzalo; los días 1, 5, 9, 13, 17, 21, 25 y 29 además publica una nota (como antes). Aviso de «ya podés pedir la revisión» cuando ≥70 % de /blog/ esté indexado y sea ≥07/01/2027 (Claude no puede pedirla: la API de AdSense es solo lectura).
- Puente: el workflow fallaba desde el 17/12 solo por la cuota de artefactos de GitHub llena; ahora el upload tiene `continue-on-error` (los datos están en el log: SUMMARY / INSPECTION).
- 24/12/2026 — línea base: blog 0 de 25 indexadas (todas «Google no reconoce esta URL», son nuevas); sitio 27 de 82 indexadas (16 descubiertas sin indexar, 5 rastreadas sin indexar, 34 desconocidas).
- 24/12/2026 10:17 (1.ª revisión automática) — blog 0 de 25; sitio 27 de 82. Sin cambios (es el mismo día de la línea base).
- 25/12/2026 13:28 — blog 0 de 25; sitio 28 de 82 (+1). Descubiertas sin indexar 32 (antes 16), desconocidas 17 (antes 34): Google ya encontró las páginas, falta que las indexe.
- 26/12/2026 10:29 — blog 0 de 25; sitio 28 de 83 indexadas (41 descubiertas sin indexar, 5 rastreadas sin indexar, 9 desconocidas). Sin cambios en indexadas respecto de ayer (28); descubiertas sin indexar subió a 41.
- 27/12/2026 13:18 — sin datos: el workflow del puente no arrancó («recent account payments have failed or your spending limit needs to be increased»; se acabaron los minutos gratis de Actions del repo privado). Hasta que se renueven los minutos no hay revisión; último dato: blog 0 de 25, sitio 28 de 83.
- 28/12/2026 13:18 — sin datos otra vez: Actions sigue bloqueado por minutos/facturación (run 52303216687). Último dato real: blog 0/25, sitio 28/83. Se espera que vuelva con el reinicio mensual (~1/1).
- 29/12/2026 13:18 — sin datos: Actions sigue bloqueado por facturación (run 52529249609, «recent account payments have failed»). Último dato real: blog 0/25, sitio 28/83.
- 30/12/2026 13:18 — sin datos: Actions sigue bloqueado por facturación (run 52758239889, mismo aviso). Último dato real: blog 0/25, sitio 28/83.
- 1/1/2027 13:29 — volvió Actions (run 53144234103). Blog 0 de 25 indexadas; sitio 29 de 84 (+1 respecto del 26/12). 45 descubiertas sin indexar, 4 rastreadas sin indexar, 6 desconocidas.

### 24/12/2026 — Sitio: galería «Nuestros juegos en imágenes» + artículos de Palabra Secreta, Puzzle y Ahorcado
- Gonzalo: «agregá Palabra Secreta, todo lo que más puedas; Puzzle: que se puede jugar colaborativo, no todo es competir, historia, información; también el Ahorcado Rioplatense; una sección con imágenes del juego para que AdSense entienda qué es».
- 3 artículos nuevos en scripts/blog/articulos_juegos3.py (`JUEGOS3`): Palabra Secreta (~1070 palabras: Jotto, Mastermind, Lingo; niveles 6→3 intentos +1 si es larga, raya violeta, retos contrarreloj, modo en equipo con chat y «💡 Proponer», duelo; ~1.300 palabras secretas), Puzzle (sección Familia, ~750: John Spilsbury 1760, jigsaw, años 30; 12 a 1000 piezas; «Armar con un amigo» en vivo y en la tele), Ahorcado Rioplatense (~715: Alice Gomme 1894; 5 palabras, 6 errores, 22 categorías y ~900 palabras sin pistas; ejemplos reales de los datos: MARACANAZO, MATAMBRE, MORFAR, ESCOBERO; 4 modos). Datos verificados en palabra-secreta.js / puzzle.html / ahorcado-rioplatense-datos.js.
- Galería /blog/galeria/ (scripts/blog/galeria.py, `G`): 24 juegos con captura real de su pantalla de inicio (assets/galeria/*.webp, 400 px, sacadas con Playwright de /?ext=<id>; Pool, Truco, Reloj Mental y Penales usan las imágenes de assets/blog/), texto de intro, descripción y botones «📖 Leer» / «▶ Jugar». En el inicio, antes de «Nuestros juegos»: «📸 Así se ven nuestros juegos» con 4 capturas y «Ver los 24 juegos en imágenes →». Sitemap +4.

### 24/12/2026 — v1562: contenido propio para AdSense en secciones y fichas de juegos
- Gonzalo: «que todas las secciones tengan el valor que piden». Investigado (guía oficial de AdSense «pantallas sin contenido del editor / contenido de poco valor» + guías de recuperación): quitar o noindexar páginas finas, texto original en cada página, que ninguna página sea solo enlaces.
- Las 8 páginas de sección del blog (/blog/<sección>/) tienen un texto propio «Sobre…» de ~170 palabras (scripts/blog/secciones_texto.py, `INTRO`, se agrega en gen.py como `.intro-sec`). Antes tenían 40–80 palabras.
- Las 32 páginas /en/games/ (~95 palabras cada una) quedan con `noindex,follow` y fuera del sitemap (110→78 URLs); se sacaron los `hreflang` de /juegos/ que apuntaban a ellas.
- Fichas /juegos/ con texto genérico repetido («Cada partida es corta…», «es para todas las edades…»): ruleta, penales, reloj-mental, agarrame-un-huevo, atrapa-el-barril y memoria-del-guardian con ejemplo de partida, trucos y preguntas propias (datos verificados en tele.js/index.html: Quiebra, muerte súbita, cartas del guardián). Impostor Trivia corregido a 16 categorías (+600 preguntas) con «Por qué engancha» y consejos; Duelo de Conocimiento TV con «Cómo ganar más duelos».
- Meta `google-adsense-account` (ca-pub-3661734143768014) en index.html, blog, juegos, notas y páginas legales. CACHE_NAME v1562 y metas gya-web-release/change.
- PENDIENTE: pedir la revisión en AdSense recién 2–3 semanas después (≈14/01/2027), cuando Google haya vuelto a leer las páginas.

### 24/12/2026 — Inicio del sitio: línea rosada arriba de «Juegos de previa» y «Juegos en familia»
- Gonzalo: «una línea rosada tipo separación de sección arriba de Juegos de previa; lo mismo Juegos en familia». `.nj-sec:before`: línea rosa (#E5197C) centrada de 3 px, que se desvanece en las puntas, encima de esos dos títulos. Probado a 412 y 1366.

### 24/12/2026 — Inicio del sitio: «Juegos de previa» y «Juegos en familia» como «Nuestros juegos»
- Gonzalo: «que se vea casi igual a Nuestros juegos». En el inicio esas dos secciones ya no tienen recuadro ni logo: título centrado igual que «🎮 Nuestros juegos» (clase `nj nj-sec`, mismo tamaño) «🎉 Juegos de previa» / «👨‍👩‍👧 Juegos en familia» + frase gris centrada (`nj-sub`). Las demás secciones (Palabras cruzadas, Rosco y Ahorcado, Cultura rioplatense, Cultura latinoamericana) quedan con su logo al costado: a Gonzalo le gustan así, NO tocarlas.

### 24/12/2026 — v1561: blog siempre de la red + secciones vuelven con logo (salvo Previa y Familia)
- Gonzalo: «Palabras cruzadas, Rosco, Ahorcado como se veía estaba impecable, yo nunca dije que tocaras eso». Se deshizo el encabezado «SECCIÓN» centrado (`.sec2`): todas las secciones (inicio y /blog/<sección>/) vuelven al diseño de logo a la izquierda + título. SOLO «Juegos de previa» y «Juegos en familia» (que mostraban logos de Impostor Trivia y ¿Quién soy? y parecían un juego) llevan en ese recuadro un ícono 🎉 / 👨‍👩‍👧 en vez del logo (`.sec-ico`). Regla: no tocar las otras secciones si no lo pide.
- sw.js: las páginas del sitio (/blog/, /juegos/, /notas/, /en/, sobre-nosotros, contacto, privacidad, términos, políticas) van siempre a la red como /tele/; antes, con red lenta (>3 s), el celular con el juego instalado mostraba la copia vieja del blog. CACHE_NAME v1561, metas gya-web-release v1561 / gya-web-change.

### 24/12/2026 — Páginas de sección del blog: sin logo de juego
- Gonzalo: «lo mismo juegos en familia». Las 8 páginas /blog/<sección>/ (Juegos en familia mostraba el logo de ¿Quién soy?) usan el mismo encabezado `.sec2`: etiqueta «SECCIÓN» + ícono + nombre en dorado centrado + descripción, sin logos. Probadas las 8 a 412 y 1366 sin errores ni desbordes.

### 24/12/2026 — Inicio del sitio: títulos de sección sin logo de juego
- Gonzalo: «saque el logo y adaptá el título a sección» (con el logo del Impostor parecía un juego). En «Nuestros juegos» cada sección ahora va centrada, con línea divisoria arriba, etiqueta rosa «SECCIÓN», el ícono de la sección (el mismo de los botones de arriba) + nombre en dorado y la descripción debajo; sin logos de juegos (clase `.sec2` en scripts/blog/gen.py). Probado a 412, 360 y 1366.

### 24/12/2026 — Sitio en PC: sin huecos vacíos en las grillas
- Gonzalo: «que en la PC no quede ese espacio grande vacío». Las grillas de artículos usan `auto-fit` (si una sección tiene 1 o 2 artículos, ocupan todo el ancho; con 3 van de a 3) y Juegos nuevos va 4 en fila en PC (≥1000 px). Probado a 1366, 1024, 800 y 412: ningún hueco a la derecha ni desbordes.

### 24/12/2026 — Inicio del sitio: botones de secciones con íconos (8, parejos)
- Gonzalo: «no me gusta cómo quedó esto, se ve raro» (botones de secciones de distinto alto y uno suelto). Ahora son 8 botones iguales con ícono (🃏 Truco, ✏️ Palabras cruzadas, 🔤 Rosco y Ahorcado, 🎉 Juegos de previa, 🧉 Cultura rioplatense, 🌎 Cultura latina, 👨‍👩‍👧 Juegos en familia, 🆕 Juegos nuevos), esquinas redondeadas, todos del mismo alto: 2 columnas en celular y tablet (hasta 900 px), 4×2 en PC. Probado a 360, 412, 800, 1024 y 1366 sin desbordes.

### 24/12/2026 — Sitio (blog): final de página nuevo
- Gonzalo: «acá termina horrible la página, no se entiende la terminación». En todas las páginas de /blog/ (pagina() de scripts/blog/gen.py): recuadro dorado «¿Listo para jugar?» con el logo, «Más de 30 juegos gratis: en el celular, en la compu y en la tele.» y botones «▶ Jugar ahora» (/) y «📲 Bajar la app» (Google Play); abajo un pie con logo + «Girá y Adiviná», enlaces (Inicio, Juegos, Sobre nosotros, Contacto, Privacidad, Términos, Políticas, Instagram; en celular como botones de a dos) y «© 2026 Girá y Adiviná Rioplatense · Hecho en Uruguay 🇺🇾». Probado a 412, 360 y 1366.

### 24/12/2026 — Sitio: sección nueva «Cultura latinoamericana»
- Gonzalo: «así como tenemos cultura rioplatense, hacé otro abajo, cultura latinoamericana, porque el juego se adaptó a eso también». Sección `latam` en scripts/blog/gen.py (debajo de Cultura rioplatense; logo `assets/cien/logo-lat.webp`; «▶ Jugar» → `/?ext=cien-rioplatenses`, que para los de otros países es 100 Latinoamericanos Dicen) con página /blog/latam/ y 3 artículos nuevos en `scripts/blog/articulos_latam.py` (~600 palabras c/u): «100 Latinoamericanos Dicen» (cómo se adaptó el juego: 100 Latinoamericanos, Ahorcado Latinoamericano, Defendé tu país), «Una cosa, muchos nombres» (palta/aguacate, poroto/frijol/caraota, colectivo/camión/guagua…), «Fiestas y tradiciones de Latinoamérica» (Día de Muertos, Inti Raymi, Oruro, Barranquilla, Llamadas, quinceañera, fin de año). Sumados al sitemap.
- Inicio: subtítulo «…del Río de la Plata y de toda Latinoamérica»; botones de secciones: chip «Cultura latina»; en celular 2 columnas y el último impar ocupa todo el ancho; en PC centrados.

### 24/12/2026 — Inicio del sitio: «Juegos de previa» con Impostor Trivia (sin repetir Tutti Frutti)
- Gonzalo: «con el logo de Mímica no se entiende que separás juegos de previa y después repetís Tutti Frutti; poné sobre Impostor Trivia». La sección Juegos de previa del Inicio usa el logo `assets/impostor/logo-trivia.webp`, su «▶ Jugar» abre `/?ext=impostor-trivia` y no muestra los artículos de Tutti Frutti (están en «El juego líder»; siguen en /blog/previa/). Artículo nuevo `/blog/impostor-trivia-encontra-al-intruso.html` (~600 palabras: cómo se juega, 15 s, solo / con amigos 2 a 12 / en la tele, 650 preguntas en 16 categorías, trucos, versión en inglés). Sumado al sitemap.

### 24/12/2026 — Inicio del sitio: «Ver todo sobre…» → dos botones iguales
- Gonzalo: «esto de ver todo no se ve lindo alineado, cambiale la palabra, queda raro». Debajo de cada sección del Inicio: dos botones del mismo tamaño lado a lado, «📖 Más artículos» (rosa, va a /blog/<sección>/) y «▶ Jugar» (borde dorado). Probado a 412, 360 y 1366: no se cortan ni se desalinean.

### 24/12/2026 — Penales en el sitio: imagen del juego arriba
- Gonzalo: «falta penales». `assets/blog/penales.webp` (1200×604, captura real de la tele: el pateador remata y el golero se tira, rival online NatyPaysandu; sin los botones de abajo) con la banda «¿UN PENAL EN LA TELE?» arriba de /blog/penales-historia-y-trucos.html (ancho completo, clase `.vid-art.ancho`).

### 24/12/2026 — Sitio: «📖 Leer» primero y «▶ Jugar» segundo; imagen del Reloj Mental
- Gonzalo: «leer primero que jugar, así van más a leer; jugar queda segundo». En Juegos nuevos y en «El juego líder» el botón rosa es «📖 Leer» / «📖 Leer la historia» y «▶ Jugar» va segundo (borde dorado).
- «Después hacé imagen de Reloj Mental»: `assets/blog/reloj-mental.webp` (captura real de una partida, dos cronómetros y ¡YA!, con la banda «¿PODÉS CONTAR / 10 SEGUNDOS A CIEGAS?») arriba de /blog/reloj-mental-percepcion-del-tiempo.html.

### 24/12/2026 — Truco en el sitio: imagen del juego arriba (como la del Pool)
- Gonzalo: «lo mismo truco uruguayo, una imagen tipo así cuando entrás al blog». `assets/blog/truco.webp` (captura real del juego `promo/reel-juegos/truco.webp` con la banda «¿UN TRUCO / COMO EN EL BOLICHE?» al estilo del reel del Pool, letra Inter Black) arriba del texto en /blog/truco-en-la-tele.html, /blog/vocabulario-del-truco.html y /notas/truco-uruguayo-historia-y-reglas.html.

### 24/12/2026 — Artículo del Pool en el sitio: imagen del juego arriba de todo
- Gonzalo pidió el video del Pool con audio y después: «mejor, para no cargar tanto, no pongas el video, esta imagen solo». En /blog/pool-historia-y-reglas.html (articulos_juegos.py), antes del texto: `assets/blog/pool-bar.webp` (cuadro del reel: mesa en triángulo + «¿UN POOL COMO EN EL BAR?»). Sin video. Idea de Gonzalo para los artículos: imágenes que muestren el juego y unas palabras.

### 24/12/2026 — Inicio del sitio: «🏆 El juego líder» Tutti Frutti + artículo de historia
- Gonzalo: «otro título acá, el juego líder con el logo de Tutti Frutti centrado e historia o todo sobre el Tutti Frutti, Basta o Stop». En /blog/ (gen.py), después de Juegos de previa: recuadro dorado «🏆 El juego líder» con el logo `assets/tutti/logo.webp` centrado, texto y botones «▶ Jugar» (`/?ext=tutti-frutti`) y «Leer la historia». Artículo nuevo `/blog/historia-del-tutti-frutti.html` (~1.000 palabras: nombres por país, origen, cómo se juega, puntaje 10/5/20/0, consejos, letras difíciles, la versión del juego). Sumado al sitemap.

### 24/12/2026 — Inicio del sitio: título «🎮 Nuestros juegos»
- Gonzalo: «acá algo tipo nuestros juegos como título». En /blog/ (scripts/blog/gen.py), antes de las secciones (Palabras cruzadas, Rosco…): título «🎮 Nuestros juegos» y subtítulo «Reglas, trucos e historias de cada juego, con su botón para jugar.».

### 24/12/2026 — Inicio del sitio: botones «▶ Jugar» que abren el juego y menos repetición
- Gonzalo: «enlaces a juegos que lleven al juego, que vean que son los publicados; truco no se entiende, ¿dos secciones? mucho de truco». Cada tarjeta de Juegos nuevos tiene «▶ Jugar» (abre el juego) y «Leer» (el artículo): Pool `/?ext=pool-uruguayo`, Truco `/?ext=truco-uruguayo`, Reloj Mental `/?ext=reloj-mental`, Penales `/tv`. Cada sección tiene «▶ Jugar» (palabras cruzadas, rosco, mímica, familia → /tv). Se sacó «Últimos artículos» (repetía) y el bloque Truco del inicio (sigue en /blog/truco/ y en el botón de arriba). Los «Jugar ahora» de los artículos también abren el juego directo. Probado: los 6 `?ext=` abren su juego sin errores.

### 24/12/2026 — «Girá y Adiviná en números» y «¿Sabías que…?» (para AdSense)
- Gonzalo: «algo de sabías que, que le cuente a AdSense qué es Girá y Adiviná: países que juegan, banco de preguntas traducido a inglés y ruso». En sobre-nosotros.html (entre `<!--datos-gya-->`): 6 cifras (+1.600 jugadores registrados, 14 países, +30 juegos, 3 idiomas, +1.000 preguntas de trivia, +850 definiciones del Rosco), países por nombre y 9 «¿Sabías que…?». En el Inicio (/blog/) una franja de 4 cifras con enlace. Fuente: Supabase `grupo=usuarios` el 24/12/2026 = 1.690 perfiles; países por `gya_pais_origen`: AR 709, UY 56, PE 51, PY 48, BO 42, VE 39, CO 34, EC 25, CL 25, MX 14, CA 6, GB 2, ES 2, CD 1. Actualizar las cifras cuando crezcan (sobre-nosotros.html y scripts/blog/gen.py).

### 24/12/2026 — Sitio web: fuera las páginas de Sapo y Tiro al blanco
- Gonzalo: «Tiro al blanco y el Sapo todavía no están publicados, no los pongas, no son juego todavía» → «sacalo». Se borraron juegos/sapo.html, juegos/tiro-al-blanco.html, en/games/sapo.html y en/games/tiro-al-blanco.html; se quitaron sus tarjetas, enlaces y entradas del JSON-LD (posiciones renumeradas) en 14 páginas, del sitemap y del generador (`scripts/adsense/contenido.py`, para que no vuelvan a aparecer al regenerar). «Penales, El Sapo y más» → «Penales, Pool y más». **Cuando salgan esos juegos, volver a agregarlos** (y sus artículos del blog, que se sacaron de `scripts/blog/articulos_juegos.py`).

### 24/12/2026 — Inicio del sitio: «Juegos nuevos» con logos y 6 artículos largos
- Gonzalo: «Lo último: poner los juegos nuevos que cargamos con sus logos, tipo pool, bar, truco y reloj mental, con cientos de palabras: historia, información». Nueva sección «Juegos nuevos» (id `novedades`) arriba de todo en /blog/, con tarjetas con logo. Artículos en `scripts/blog/articulos_juegos.py`: Pool (historia del billar, bola 8, consejos), Truco en la tele, Reloj Mental (percepción del tiempo), Penales (McCrum 1891, tandas 1970, Panenka, Loco Abreu, Qatar 2022). 590–800 palabras cada uno. Sapo y Tiro al blanco se sacaron: Gonzalo, «todavía no están publicados, no son juego todavía» (no ponerlos en el sitio hasta que salgan). Inicio ordenado: secciones en grilla de 2 columnas centrada, Juegos nuevos en 2×2 en el celular.

### 24/12/2026 — Sitio web: cabecera «Girá y Adiviná» (Inicio · Juegos · Sobre nosotros · Contacto · Políticas · ▶ Jugar) y políticas corregidas
- Gonzalo: «no Blog de Girá y Adiviná, arriba del todo Girá y Adiviná, que haya Inicio, Juegos, Políticas… controlar políticas». La portada /blog/ ahora se titula «Girá y Adiviná» (es el «Inicio» del sitio web; el juego sigue en /).
- Cabecera común en 59 páginas estáticas (blog, juegos, notas, sobre-nosotros, contacto, privacidad, términos, políticas) con `scripts/blog/cabecera.py` (entre `<!--gw-cab-->` y `<!--/gw-cab-->`; correrlo después de `gen.py`). Nueva página /politicas.html (índice de privacidad, publicidad y cookies, términos, contacto, sobre nosotros).
- **privacidad.html estaba mal:** decía «no muestra publicidad de terceros ni usa cookies» y «no accede al micrófono». Ahora: sección «Publicidad y cookies» (#publicidad) con AdMob en la app y AdSense en el sitio, cookies de Google y proveedores externos, enlaces a Mi Centro de anuncios y a las políticas de Google, consentimiento en EEE/RU/Suiza (texto que pide AdSense); sección «Compras» (Google Play); micrófono explicado (solo si lo activás, no se graba la voz). Fecha 24/12/2026.

### 24/12/2026 — Blog de Girá y Adiviná (/blog/) para AdSense
- AdSense volvió a rechazar girayadivina.com por «contenido de poco valor» (estado NEEDS_ATTENTION por la API del puente). Diagnóstico: páginas /en/ muy cortas (~160 palabras), páginas de /juegos/ cortas (~430) y con frases repetidas en 23 páginas, solo 9 notas, sin código de AdSense en las páginas (solo ads.txt).
- Gonzalo pidió «una página web tipo blog: blog de truco, de palabras cruzadas…». Se creó /blog/ con 6 secciones (truco, palabras-cruzadas, rosco-y-ahorcado, previa, cultura, familia), generado por `scripts/blog/gen.py` (artículos nuevos en `scripts/blog/articulos.py`; las 8 notas viejas quedan en /notas/ y se listan en sus secciones). 3 artículos nuevos: vocabulario del truco, cómo resolver palabras cruzadas, juegos para Navidad y Año Nuevo. Enlace «Blog» en el pie de notas/juegos, sitemap actualizado.
- PENDIENTE (Gonzalo lo aprobó como plan, falta hacerlo): llegar a ~30 artículos de 800–1200 palabras; noindex de las páginas /en/ cortas; reescribir /juegos/ sin frases repetidas; meta `google-adsense-account`. Recién 2–3 semanas después pedir la revisión en AdSense (no antes).

### 24/12/2026 — v1560 Tele: el CELULAR lee las preguntas (¿Qué número soy? e Impostor Trivia)
- **Idea de Gonzalo:** «en la tele se ven las preguntas y la persona que juega escucha desde el cel las preguntas, así no las hacemos con Charon». Su Android TV no habla (speechSynthesis), pero los celulares sí.
- **¿Qué número soy? (numero-voz.js ?v=nv1560):** en la tele (no en el modo de un solo celular) la tele ya no habla: muestra número + pregunta escrita y el celular del que juega (`activo`) lee la pregunta en voz alta (voz de hombre, es-UY/en-US/ru-RU). Al terminar manda `nv_leido` y recién ahí se abre el micrófono (así no se oye a sí mismo). Si el celular no avisa, la tele sigue sola a los 2,2 s + 75 ms por letra (máx. 13 s). Si se juega «marcando desde el control» el celular no lee.
- **Impostor Trivia (tele.js ?v=voz1560):** la tele ya no lee; lee solo el celular del que tiene el control (uno solo, para que no se pisen). Se calla al pasar a la respuesta.
- **Probado** (tele + celulares simulados, voz y micrófono simulados): ¿Qué número soy?: el celular dijo la pregunta, después «🎙 Te escucho», la respuesta correcta sumó y el celular leyó la siguiente; la tele no habló. Impostor Trivia: habló solo el celular del mando. Sin errores. Falta probar en la tele real de Gonzalo.
- Las grabaciones Charon a medio hacer (pendiente de la v1554) ya no hacen falta.

### 24/12/2026 — v1559 Quién soy: «Capitán»
- Gonzalo: «Secaplatos sacalo, Peón de campo sacalo, Capitán de barco sacalo y dejá Capitán». Los tres ya no estaban desde la v1558 (no quedan en ningún juego). Se agregó «CAPITÁN» a Oficios (quien-soy-datos.js ?v=cap1559). Auditoría 0 errores.

### 24/12/2026 — v1558 Mímica y Quién soy con palabras simples (NUEVA REGLA: pueden repetir palabras de otros juegos)
- **Qué pidió Gonzalo** (capturas de «HACER SURF», «MIRAR PARTIDO NERVIOSO», «BAILAR TANGO»): «HACER SURF sería la palabra SURF; MIRAR PARTIDO NERVIOSO, ¿quién va a saber eso?; hay palabras muy complejas o sin sentido para juegos sencillos como Mímica y Quién soy».
- **REGLA NUEVA de Gonzalo (24/12/2026):** Mímica y Quién soy quedan **libres** de la regla «una respuesta no se repite entre juegos»: pueden usar SURF, TANGO, PIZZA, PIRATA aunque estén en Rosco, Sopa Fugaz, etc. (de 316 palabras simples, 278 ya estaban usadas). Dentro de cada uno no se repiten. `tests/auditar-palabras.cjs`: `LIBRES` = Mímica, Quién soy (sus coincidencias salen como aviso).
- **Mímica (mimica-datos.js ?v=simple1558):** todo reescrito en palabras de una cosa: fácil 101 (SURF, TANGO, BOXEO, PIZZA, ESTORNUDAR, PARAGUAS, PERRO…), media 68 (películas y personajes: TITANIC, SHREK, EL REY LEÓN… y personajes/oficios: PIRATA, ZOMBI, BOMBERO, ÁRBITRO…), difícil 69 (CANGURO, PULPO, TORNADO, ASCENSOR, MONTAÑA RUSA, CUMPLEAÑOS…). `window.MIMICA_PELIS` = títulos que se muestran con su artículo (mimica.js ?v=simple1558; en EN/RU sigue como antes). Filtro de extranjeros: MATE, ASADO, TRUCO, CUMBIA, TANGO, POCHOCLO, CALESITA, RAYUELA. Las listas en inglés y ruso no se tocaron.
- **Quién soy (quien-soy-datos.js ?v=simple1558):** fuera lo raro (Zitarrosa, China Zorrilla, Jaime Roos, El Genio, Burro de Shrek, Susanita, Gollum, Oso hormiguero, Portarretrato, Sacacorchos, Rallador, Colador, Secaplatos, Tabla de planchar, Mesa de luz, Peón de campo, Capitán de barco, Alcalde, Escultor, Diariero, Poeta, Director de cine…) y entran palabras simples (Shrek, Batman, Mafalda, Pikachu, Perro, Gato, León, Televisión, Celular, Cama, Silla, Taza, Astronauta, Pintor, Árbitro…).
- **Probado:** auditoría 0 errores; el mazo de Mímica da 237 tarjetas, todas de 1–2 palabras (salvo «El Rey León»); Quién soy carga sus 5 categorías. Sin errores.

### 24/12/2026 — v1557 Pool: al mantener apretado no aparece «Traducir / Copiar / Seleccionar todo»
- Gonzalo mandó captura: en una partida tocó el nombre del rival («Tomi_ARG») y se le seleccionó el texto con el menú de Android y la búsqueda de Google. «Que nunca salga».
- pool.html (?v=38): `user-select:none` y `-webkit-touch-callout:none` en toda la página (menos campos de texto) y se bloquean `contextmenu` y `selectstart` fuera de los campos. Nada de scroll ni de toques cambió. pool.js ?v=38, tele.js ?v=pool1557 (refs de pool.html).
- Probado: el doble toque ya no selecciona nada; la mesa carga sin errores.

### 24/12/2026 — v1556 Impostor Trivia en la tele: se corta apenas responde uno + sonido corto de acierto
- **Qué pidió Gonzalo:** «si pongo Enzo Francescoli, que termine ahí con error y acierto, no hay que esperar hasta el final; el sonido de acierto, el de YouTube que es sencillo». Eligió «cortar la pregunta ya» (para todos) y que sea en la tele.
- **Qué se hizo:** `ImpostorConcurso.motor` acepta `primero:true` (solo la tele lo usa): apenas responde uno, se revela: la correcta en verde, la elegida mal en rojo (también en la tele) y en la lista «✓/✕» el que respondió y «—» el que no llegó. Las salas online del celular siguen esperando a todos. Sonido de acierto en la tele: `assets/audio/acierto-corto.mp3` = el `correct.mp3` de los Shorts de YouTube (puente `resultados/youtube/palabra-secreta-short-4-20261217/correct.mp3`, 1,3 s); el error sigue igual.
- **Archivos:** impostor-concurso.js ?v=ic1556, tele.js ?v=it1556, assets/audio/acierto-corto.mp3.
- **Probado:** tele + 2 celulares simulados: Gonzalo responde y en 0,6 s la tele muestra la correcta en verde, «✓ Gonzalo · — Andrés», y suena acierto-corto.mp3. Sin errores.

### 24/12/2026 — v1555 ¿Qué número soy? en la tele con la pregunta escrita · Reloj Mental: ganar la ronda da +2 ⭐
- **¿Qué número soy? (Gonzalo: «en Android TV por ahora poné el número y la pregunta escrita, después con tiempo subimos todo»):** en la tele (no en el modo de un solo celular) se ve el número grande y debajo la pregunta escrita, para que los demás se la lean en voz alta al que está de espaldas. Textos de «Le toca a…» en tele y celular: «Los demás te leen la pregunta en voz alta» (ES/EN/RU). numero-voz.js ?v=nv1555, numero-voz.css ?v=5. Las voces grabadas (pendiente de la v1554) siguen sin publicar.
- **Reloj Mental (Gonzalo: «para que no haya problemas, ganar da dos extras»):** el que gana la ronda suma +2 ⭐ (x2 en la final; si empatan, los dos). Celular: antes no daba nada extra; tele: antes daba +1. reloj-mental.js ?v=10, tele.js ?v=rm1555.
- **Probado:** tele + celulares simulados (Andrés +0,22 gana: +4 ⭐, Gonzalo −0,35: +2 ⭐), celular contra bot (igual), y la tele de ¿Qué número soy? muestra «1939» y la pregunta. Sin errores.

### 24/12/2026 — v1554 Reloj Mental: «¡Ganó la ronda Andrés!» y festeja solo el que gana
- **Qué pidió Gonzalo:** en la tele su número se ponía verde y festejaba aunque perdía la ronda (quedó a −0,15 y el hermano a −0,03). «Tiene que festejar el que gana; que diga “ganó la ronda Andrés”, los puntos que va sumando cada uno; en Android TV y algo parecido en el cel».
- **Causa:** no era un error al elegir ganador. El verde y el festejo salían para todo el que quedaba «¡Muy cerca!» (menos de 0,40), aunque perdiera.
- **Tele (tele.js ?v=rm1554):** arriba «🏆 ¡Ganó la ronda X!» y una franja con los puntos de cada uno («Gonzalo ⭐ 2 · 🏆 Andrés ⭐ 3»). Solo el ganador tiene el número verde, el 🏆 y el festejo; el otro queda en gris. En el celular conectado: «🏆 ¡Ganaste la ronda!» o «Ganó la ronda: X», con el resultado en gris si perdió. ES/EN/RU.
- **Celular (reloj-mental.js ?v=9, solo y contra un amigo):** «🏆 Ronda 1/5: ganó X» (o «ganaste vos») y debajo «Vos ⭐ 2 · X ⭐ 2». El reloj y la tarjeta del que pierde quedan en gris y el sonido de festejo suena solo si ganaste la ronda.
- **Sin cambiar:** los puntos. En el celular ganar la ronda no da ⭐ extra (en la tele da +1). Se le preguntó a Gonzalo si quiere +2 ⭐ al ganador; no contestó.
- **Probado:** tele + 2 celulares simulados (Gonzalo −0,35, Andrés +0,20 → gana Andrés, festeja solo él) y el celular contra un bot. Sin errores.
- **Pendiente (Gonzalo: «después lo vemos»):** ¿Qué número soy? en la tele no habla en su Android TV. Quedó a medias: grabaciones Charon de 16 preguntas en el puente (`bandeja/respuestas-gemini-voz/numero-voz-*`, más pedidos `giro-en-20261207-6x/7x/8x-numero-voz-*` en cola) y el cambio para tocar mp3 guardado aparte, sin publicar.

### 24/12/2026 — v1553 ¿Qué número soy?: toma el número dentro de la frase
- **Qué pidió Gonzalo:** «mi hermano dijo 90 y era y no lo tomó; hay respuestas correctas que no está tomando».
- **Causa:** `numero()` solo aceptaba si TODO lo que oyó el micrófono era un número; con «noventa grados», «eh 90», «son 90 minutos» o palabras que el micrófono junta con lo anterior, daba «Probá otra vez».
- **Qué se hizo:** numero-voz.js `numerosEn()` saca todos los números de lo que oyó (cifras y palabras, tomando el número más largo desde cada lugar) y vale si alguno es la respuesta. «Noventa y nueve» sigue siendo 99 (no vale para 90). ES/EN/RU. Sirve para la tele y para el modo de un solo celular.
- **Probado (node):** 90, noventa, noventa grados, eh 90, son 90 minutos, 90°, el noventa, «mil novecientos treinta y nueve», 1.939, ninety degrees, девяносто градусов → valen; noventa y nueve (para 90), ochenta, nueve → no.
- **Archivos:** numero-voz.js, index.html, sw.js.

### 24/12/2026 — v1552 Mímica: palabras simples, sin agregados
- **Qué pidió Gonzalo:** «aparecen palabras tipo limpiavidrios colgado… que sean sencillas o genéricas tipo limpiavidrios» (la vio en la tele).
- **Qué se hizo:** en mimica-datos.js las de personaje/animal con agregado pasan a la palabra sola: Un limpiavidrios, Un equilibrista, Un motoquero. Las que al quedar solas repetían respuestas de otros juegos (regla de no repetir: Mago, Bombero, Doctor, Peluquero, Mozo, Cirujano, DJ, Pingüino, Tortuga en ¿Quién soy?; Hámster, Astronauta, Superhéroe, Pirata en el Rosco; Topo en Sopa Fugaz; Dominó en Contra Reloj; Perro en Silabario) se cambiaron por otras simples que no están en ningún juego: Un ñandú, Un sonámbulo, Un bañista, Un escalador, Un paracaidista, Un skater, Un rapero, Un albañil, Un leñador, Un acróbata, Un alpinista, Un buceador, Un karateca, Un esquiador, Un golfista, Un trompetista. Vale para el celular y la tele. «Un DJ en un boliche» salía de la lista rioplatense para extranjeros (Un rapero no es rioplatense). Auditoría de palabras sin errores.
- **Archivos:** mimica-datos.js, index.html, sw.js.

### 23/12/2026 — v1551 Penales (tele): sin «⟵ Menú» durante la tanda
- **Qué pidió Gonzalo:** «después de tirar el penal queda un botón menú que si lo apretás ansioso te saca del juego; que ese botón no esté, sigan jugando».
- **Qué se hizo:** en el celular (tele.js `crearPenalesCel`), durante la tanda (elegir dónde patear/atajar, resultado de cada penal) ya no se muestra «⟵ Menú». Sigue al elegir equipo, en la portada y en el cartel final. El «🚪 Salir» chico de la cabecera de la sala no se tocó.
- **Archivos:** tele.js, index.html, sw.js.

### 23/12/2026 — v1550 Pool Bar: la blanca solo pierde si queda la negra sola
- **Qué pidió Gonzalo:** «Cuando la negra queda la última en juego para los dos y metemos la blanca, ahí se pierde. Pero si hay más bolas en el pool, no se pierde» (la regla del 21/12 estaba mal: hacía perder apenas el que tiraba estaba en la negra).
- **Qué se hizo:** en `tirar()` el disparo guarda `soloNegra` (en la mesa solo quedaban la blanca y la negra) y `evaluar()` hace perder por blanca solo si `negraAntes && soloNegra`. Si quedan bolas del rival, es falta común: dos tiros para el rival. Reglas actualizadas (ES/EN/RU).
- **Probado:** en la negra con bolas del rival en la mesa + blanca adentro → sigue la partida, dos tiros para el rival; con solo la negra + blanca adentro → pierde.
- **Archivos:** pool.html, pool.js, tele.js, index.html, sw.js.

### 23/12/2026 — v1549 Impostor Trivia: fútbol más difícil y con niveles
- **Qué pidió Gonzalo:** «Impostor Trivia cosas de fútbol, que no sea fácil, que sea medio difícil… que en una ronda haya de las dos cosas, que vaya subiendo niveles mientras emboca».
- **Qué se hizo:** 19 grupos nuevos de fútbol (76 preguntas) de nivel 2 y 3 (Bayern, Liverpool, Chelsea, Premier, Inter, Napoli, clubes alemanes, Champions, DT del Barça, Copa de Europa, DT de Argentina y de Uruguay, arqueros campeones, Mundial 78, campeones de local, Balón de Oro del Mundial, uruguayos en el Atlético, Independiente, Intercontinental). Nada que dependa del Mundial 2026 (lo ganó España a Argentina 1-0) ni de Champions recientes. Cada pregunta de fútbol tiene nivel (`NIVEL_FUT`, 1 fácil / 2 media / 3 difícil). En la partida solo arranca en nivel 1 y sube con los aciertos: 3 aciertos → nivel 2, 7 → nivel 3 (`ordenarNivelTrivia`). Arriba dice «Ronda N · ⚽ Nivel X» y al subir «⬆️ ¡Subís de nivel!» (ES/EN/RU; las preguntas nuevas con ruso en impostor-idiomas.js). Las otras categorías no cambian. La sala con amigos y la tele no se tocaron.
- **Probado:** partida con las 4 categorías de fútbol: nivel 1 → sube en el 3.er acierto → nivel 2 → sube en el 7.º → nivel 3, sin errores.
- **Archivos:** impostor.js, impostor-idiomas.js, index.html, sw.js.

### 23/12/2026 — Video de publicidad del Pool Bar (sin publicar)
- Pedido: «El pool bar… el tradicional, el que colocás con el triángulo, el que das tiza, la negra en la tronera final y si los dos van a la misma va en la contraria, las dos oportunidades, en pareja dos vs dos y seguí vos… con la música del pool bar, siguiendo el video del Tutti».
- Hecho con el juego DE VERDAD (pool.html) manejado cuadro a cuadro con tiempo virtual: `tools/reel-pool-vt.js` (reloj virtual + azar fijo), `tools/reel-pool-guion.js` (escenas y títulos), `tools/reel-pool.js` (exporta 1080×1920, 30 cps). 32,4 s: gancho con el saque «¿Un pool como en el bar?» → triángulo → tiza → «¿Embocaste? ¡Seguí vos!» → falta del rival «¡Tenés 2 tiros!» → la negra a la tronera de tu última / «¿Las dos últimas en la misma? ¡A la contraria!» → mete la negra y gana → 2 vs 2 en pareja → cierre (logo Pool Bar, Girá y Adiviná, ¡GRATIS!, Google Play, girayadivina.com).
- Audio: voz Charon de Gemini (puente `bandeja/para-gemini-voz/reel-pool-20261223.json`, 10 frases cortadas por silencio y puestas en cada escena; Gonzalo: «te faltó el audio» = la voz) + assets/pool/musica.mp3 (desde 0:02, baja sola cuando habla la voz) + sonidos del juego (choque, ruptura, tronera, tubo) en cada tiro; -14 LUFS, H.264 High 4.1 + AAC 48 kHz (el formato que acepta Buffer/Instagram). En español (Gonzalo no dijo idioma). El MP4 no se guarda en el repo.

### 23/12/2026 — v1548: Android sin la app → al entrar SOLO el cartel de Google Play, siempre
- REGLA DE GONZALO: «a todos los Android que no tienen la app, el popup que van a tener al entrar es solo este, ninguno más, hasta que bajen la app».
- `window.gyaSoloPlay()` (index.html): navegador de Android (esAndroidNavegador: no app, no iPhone, no PC/tele), no Gonzalo, no campaña rusa, y entrada al inicio sin link de juego. Entonces al entrar sale «¡Llevá el juego en tu celular!» CADA VEZ (sin límite por día; reemplaza el «una vez por día» de v1546) y `tutChequearBienvenida` corta ahí: ni bienvenidas ni campañas. El cartel de la tele (`popupInicioHabitual` en tele.js ?v=solo1548) no sale, y un MutationObserver lo saca si igual aparece.
- Los ya registrados que entran por un link de juego (anuncio) lo ven al quedar en el inicio; si el cartel se cerró solo porque se abrió un juego, vuelve a intentar (`gyaPlayReintentar`). El alta recién hecha desde el anuncio no lo ve en esa visita.
- No se puede saber si bajaron la app desde el navegador: el que la tiene juega en la app y ahí no sale nunca.
- Probado: Android registrado (2 entradas) → solo Google Play; Android sin registrar → solo Google Play; Gonzalo e iPhone → como antes; Android+Instagram con alta por el anuncio → no en la visita del alta, sí al volver (cada vez).

### 23/12/2026 — v1547: cartel de Google Play solo con «Descargar» y la cruz
- Gonzalo: «que no diga Keep playing in your browser, que sea solo el download y la cruz». Se oculta #pwSeguir («Continuar jugando en el navegador» / «Keep playing in your browser») en todos los idiomas; quedan el botón amarillo y la ✕ (que cierra igual que antes). Probado en inglés y español.

### 23/12/2026 — v1546: los de Android que ya se registraron ven el cartel de Google Play al volver
- REGLA DE GONZALO: «el registro rápido era para que se registraran y después descargaran en Android, no que jueguen siempre en el navegador». Caso: Camilia (Canadá, anuncio en inglés, Samsung S9 en el navegador de Instagram) nunca iba a ver el cartel, porque desde el 05/12 los que llegan de Instagram/Facebook no lo veían y además entraba siempre por el link del Tutti.
- Ahora: el que juega en el navegador de un Android y YA estaba registrado al abrir (no en la misma visita del alta) ve «¡Llevá el juego en tu celular!» (en su idioma) cada vez que vuelve, como máximo una vez por día (`gya_aviso_play_dia`), hasta que toca «Descargar» (`gya_aviso_play_web`="descargar"). Vale también desde Instagram/Facebook y aunque entre por el link de un juego: sale cuando queda en el inicio libre, nunca encima de otro cartel. Los recién llegados del anuncio siguen sin verlo. iPhone y la app no cambian.
- Dentro de Instagram/Facebook, «Descargar» abre directo la app de Play Store (intent://, con la página web de respaldo).
- Probado (Android + Instagram, alta por el anuncio en inglés): misma visita del alta → no sale; vuelve → dentro del Tutti no, al quedar en el inicio sí («Take the game with you!»); otra vez el mismo día → no.

### 23/12/2026 — v1545: pantalla de carga propia para los que juegan en inglés
- Gonzalo pidió un fondo lindo «con cosas inglesas» y eligió esta: `assets/splash-en.webp` (941×1672, como splash.webp): noche con luna, London Eye, Big Ben, Tower Bridge, Empire State y Estatua de la Libertad, fichas «WORDS», el logo al medio (sin cambiar), «A word game for everyone ♥» y «SPIN · GUESS · PLAY · WIN». Dibujada con SVG (sin IA ni herramientas pagas); generador en `tools/splash_en_gen.py`.
- Se muestra con la clase `gya-splash-en` (misma regla de idioma que i18n.js). En español sigue la ilustración de siempre. Probado en celular y PC (1366).

### 23/12/2026 — v1544: pantalla de carga en inglés también al volver a entrar
- Gonzalo preguntó si los de afuera ven la ilustración rioplatense o el logo. En v1542 se miraba solo `?lang=en` o `gya_idioma`, pero al registrarse desde el anuncio no se guarda `gya_idioma`: al reabrir el juego volvían a ver la ilustración. Ahora la pantalla de carga usa la misma regla que i18n.js (idioma guardado → país de origen → idioma del celular). Probado: registrado de USA → logo; registrado de Uruguay con celular en inglés → ilustración; celular en español → ilustración; celular en inglés → logo.

### 23/12/2026 — v1543: Tutti Frutti en inglés con diccionario grande
- Gonzalo: «que acepte la mayor cantidad posible de palabras en inglés, como en español». Nuevo diccionario propio por letra `assets/diccionario/en-tf-<l>.txt` (~472.000 palabras, 5,5 MB en total; se baja solo la letra de la ronda, y queda guardada en el celular). Cada línea: `palabra|códigos` (n nombre, a apellido, l lugar, x animal, c color, o comida, f fruta/verdura, p profesión, t cosa, m famoso).
- Fuentes libres (detalle en `assets/diccionario/LICENSE-tf-en.txt`): WordNet (sustantivos, animales, comidas, frutas, colores, profesiones, lugares, famosos), nombres de la SSA y del censo de EE. UU., apellidos (zxcvbn + humannames, sin palabras comunes como «dog»), ciudades de GeoNames (+1000 habitantes), nombres de colores, y una lista a mano de profesiones y comidas modernas (YouTuber, barista, tacos, quesadilla…).
- `revisarEn` busca primero ahí y después, como antes, en Wikipedia o en el diccionario online. Anda sin internet. Probado: Jennifer, Kowalski, Kalamazoo, New York, Platypus, Mice, Navy blue, Chartreuse, Tacos, Zucchini, YouTuber, Veterinarians, Xylophone, Einstein ✓; «Dog» apellido y «Pizza» fruta ✗. Lo que no reconozca igual se puede apelar («🙋 Appeal»), como en español.
- Para regenerarlo: script `tools/tf_en.py` (paquetes npm wordnet-db, us-ssa-babynames, zxcvbn, humannames, all-the-cities, color-name-list, @stdlib/datasets-*-first-names-en).

### 23/12/2026 — v1542: Anuncio en inglés, auditoría (2)
- Recorrido completo simulado (iPhone, Instagram, EE. UU.): llegada → ronda → STOP → resultados → «Create my free player» → registro (nombre + USA + personaje) → juego completo con el Stop abierto. Sin errores; esto se arregló:
- En la revisión decía «Linda1958 is winning… y tu «X» salió en amarillo»: ahora «and your “X” came out yellow» (tutti-frutti.js ?v=en1542).
- La llegada decía «1 free round against the computer» pero la ronda es contra jugadores online (Frank65, Linda1958…; regla de Gonzalo: nunca «la compu»): ahora «against online players» / «contra jugadores online».
- Al pasar al juego completo, la pantalla de carga mostraba «Cargando…» y la ilustración rioplatense (carteles de Uruguay/Argentina, «Un juego bien rioplatense», «Descubrí · Aprendé · Jugá · Viajá»). En inglés (`?lang=en` o `gya_idioma=en`) ahora dice «Loading…» y muestra solo el logo (clase `gya-splash-en` en index.html). En español no cambia nada.
- Lo que muestran los números (26 llegaron · 11 empezaron · 7 terminaron · 4 crearon · 4 se registraron): todos los que tocaron «Crear» se registraron, así que el registro anda; se pierden antes: en la llegada (15 de 26 no tocan «Play a round!») y al terminar (3 de 7 no crean jugador). Con 26 visitas todavía es muy poco para sacar conclusiones; el anuncio en español necesitó miles.

### 23/12/2026 — v1541: Anuncio en inglés, auditoría (1): el campo de la ronda en inglés
- Gonzalo: «no logro que se registre nadie de EE. UU., auditá el anuncio». En la ronda de tutti.html en inglés el campo decía «Empieza con P…» en español: ahora «Starts with P…» (RU «Начинается на …»), tutti-frutti.js ?v=en1541. tutti.html cargaba un i18n.js viejo (reloj1505): ahora el mismo que el juego (pais1540).
- Gonzalo preguntó si el campo queda abajo y el teclado lo tapa: la ronda de tutti.html usa el mismo código que el juego (`ajustarVV` con visualViewport); probado con el alto del teclado: el campo y «Next» suben arriba del teclado igual que en el juego.

### 23/12/2026 — v1540: Buscar usuario también por país
- Gonzalo: «en buscar usuario quiero escribir el país y que aparezcan las personas de ese país; dejá todo igual». El buscador del panel Usuarios (`#usrBuscar`, script del 11/12 al final de index.html) ahora muestra a quien coincide por nombre o por el país de su renglón «🌍 Es de …» (sin tildes ni mayúsculas: «argentina», «URUGUAY», «congo»). Quien todavía no tiene el país confirmado solo aparece por nombre. Placeholder «🔍 Buscar usuario o país…» (EN «Search player or country…»). Nada más cambió. Probado con renglones de ejemplo.

### 23/12/2026 — v1539: Duelo de Conocimiento en la tele lee las preguntas
- Gonzalo: «no tiene audio, necesito que diga la pregunta como en el cel». En la tele el Duelo corre en un iframe y la voz (speechSynthesis) se pedía desde adentro del iframe; Android TV no la deja sonar ahí (el iframe no recibe el «toque» del usuario). Ahora `speak()` en la tele usa la voz de la página de la tele (`VOZ_W = parent`, misma web), con voz de hombre si hay (`obtenerVozMasculina`) y `resume()` antes de hablar (duelo-conocimiento-modos.js ?v=26). Al salir del juego se corta la voz (`fin` en tele.js).
- Mientras la tele lee, la música del Pool baja a 0,05 y vuelve a 0,2 al terminar (solo en el Duelo, tele.js ?v=dv1539).
- Probado con tele + celular simulados: la página de la tele dice «Turno de Gonzalo. ¿Cuánto da 4 más 4?», las respuestas de Sofía, etc. Ojo: el mismo problema podría afectar a otros juegos de la tele que hablan desde un iframe.

### 23/12/2026 — v1538: Duelo de Conocimiento en la tele, música y sonidos de acierto/error
- Gonzalo: «la tele no tiene música, poné la del pool; dije paso y no hizo sonido de error; primero dio acierto y después error». La lógica del «paso» estaba bien (probado: cuenta como pasapalabra y suma 1 error). El problema era el sonido: en la tele el error era un tono suave (playTone 250 Hz, volumen .07) que se oía como un «ding» de acierto, y después aparecía el cartel de error.
- Ahora, solo en la tele (`MIC_EXTERNO`, duelo-conocimiento-modos.js ?v=25): pasar o errar suena con `assets/audio/error-extensiones.mp3`, y el acierto del jugador (no el del bot) con `festejo-frase.mp3` cortado a 1,3 s, como en Impostor Trivia. Respeta el sonido apagado.
- Música del Pool en la tele para `duelo` (`MUSICA_TELE`, tele.js ?v=dc1538); baja sola mientras se habla al micrófono. Probado con tele + celular simulados: suena la música, el error al decir «paso» y el festejo al acertar.

### 23/12/2026 — v1537: Impostor Trivia en la tele, tarjetas de categorías enteras
- Gonzalo: «hay tarjetas cortadas en la tele». En la pantalla de elegir categorías de la tele, las de dos renglones («Dibujos animados», «Cracks del fútbol», «Fútbol rioplatense») y sus dibujos se cortaban arriba y abajo. Ahora en la tele (`.tl-tv .ic .ic-cats button` en impostor-concurso.js ?v=tv1537) el dibujo va a la izquierda del nombre, la letra es un poco más chica y el título apenas más chico. Probado a 960×540 (Android TV), 1280×720 y 1920×1080: todas enteras. El celular no cambia.

### 23/12/2026 — v1536: Quién soy en la tele explica cómo se juega
- Gonzalo: «un primer popup en el cel que explique esto; después, que otra persona con el cel aprieta Acertó o Pasó; que eligen sus categorías». Al entrar a ¿Quién soy? desde la tele, el celular del control muestra «¿Cómo se juega?» con 4 pasos: el que adivina de espaldas, la tele muestra quién es y los demás dan pistas, otra persona con su celular aprieta Acertó o Pasó, y antes se elige categoría y tiempo. Botón «¡Entendido!». Sale una vez cada vez que se entra al juego (`ayudaQuien`, `qsAyudaVista` en tele.js; `.tl-qs-ayuda` en tele.css). ES/EN/RU.

### 23/12/2026 — v1535: Quién soy en la tele, categorías con tarjetas como Tutti
- Gonzalo: «las categorías como el Tutti, que se vean más lindas». En el celular de la tele (`pintarQuien`, config) las categorías ya no son botones de texto: son tarjetas con el dibujo de cada una (`assets/quien-soy/cat_<id>.webp`, las mismas del Quién soy de un celular), 3 por fila. Las no elegidas se ven apagadas y la elegida brilla con ✓ verde, igual que en Tutti Frutti (`.tl-qs-cat` en tele.css ?v=qs1535). Probado en celular de 412 px.

### 23/12/2026 — v1534: Agarrame un huevo oculto en la tele
- Gonzalo: «Agarrame un huevo sigue todo trancado, no se puede jugar; ocultalo hasta arreglar». En su Android TV queda en «Nueva partida» sin imágenes de los mapas y no responde. En tele.js (`bloqueado`), `huevo` queda oculto para todos, también para Vale y Gonzalo. El juego en el celular no cambió.
- Pendiente: arreglar el Huevo en Android TV (probablemente la tele no aguanta el 3D o no carga las imágenes) y volver a mostrarlo.

### 23/12/2026 — v1533: ¿Qué número soy? en la tele como los demás juegos
- Pedido de Gonzalo: «que la entrada sea como la de Quién soy, igual a las otras; después la tele no habla, no dice las preguntas».
- Entrada: ahora tiene la presentación de Giro como los demás (antes se salteaba). El texto se actualizó a las reglas actuales (la tele lee una pregunta, se responde el número hablando, 30 s) en ES/EN/RU. Giro lo dice con la voz de la tele, porque el mp3 grabado `giro-intro-numero.mp3` todavía explica las reglas viejas («más alto o más bajo»). Pendiente: volver a grabarlo si Gonzalo quiere.
- No se escriben más nombres en la tele: juegan los celulares conectados, por turnos, y arranca directo en «Le toca a…» (`numero-voz.js` ?v=nv1533, solo con `!local`; el juego de un solo celular sigue con su editor).
- Voz: la pregunta no se leía cuando la música del juego estaba apagada en ese aparato (`sonidoPermitido()` = `gya_musica`). Ahora en la tele lee siempre, igual que el Rosco (más `speechSynthesis.resume()` antes de hablar).
- Probado con tele + 2 celulares simulados y la música apagada: Giro presenta, aparece «Le toca a Gonzalo» y la tele lee la pregunta. Sin errores.

### 23/12/2026 — v1532: Rueda de Letras en la tele sigue enseguida
- Pedido de Gonzalo: «terminé una rueda y estuvo un rato para seguir; que siga como en el cel». En `juegoRueda` (tele.js ?v=rl1532) la pantalla de fin de rueda duraba siempre 5,5 s sin poder saltarla. Ahora: rueda completa → sigue sola en 1,6 s; si se acabó el tiempo quedan los 5,5 s para ver las palabras que faltaban. En el celular del que tiene el control aparece «▶ Siguiente rueda» (ES/EN/RU) que pasa ya (`rl_saltar` en fase revela). Probado con tele + celular simulados: la rueda nueva aparece en menos de 0,1 s.

### 23/12/2026 — v1531: La Ruleta en la tele entra como cualquier juego (sin recargar)
- Pedido de Gonzalo: «La Ruleta es como cualquier juego, entro y ya entra a jugar; no entiendo por qué hace otra carga». Antes, al elegirla, la tele se recargaba en `index.html?tvhost=1&avisar=…` (Sala TV vieja), se conectaba otra vez a los servidores MQTT, avisaba el código y cada celular también se recargaba (`?tv=…`). Muchos pasos, lento y a veces «La tele no responde».
- Ahora (tele.js ?v=rul1531): `juegoRuletaTV` abre la misma Sala TV en un iframe dentro de la tele (`index.html?tvhost=1&avisar=<cod>&jug=N&puente=1`) y cada celular la abre en un iframe a pantalla completa (`index.html?tv=RULETA&tvname=…&telesala=…&puente=1`, `pintarRuletaCel`). Con `?puente=1`, `conectar()` de index.html no va a ningún servidor: usa `puenteMq()`, un cliente de mentira que pasa los mensajes `tvestado`/`tvaccion` a la página de afuera por postMessage, y la tele los manda por la conexión de la sala de la tele (mensaje `t:"rul"` tele→celulares, acción `a:"rul"` celular→tele, la puede mandar cualquier celular). El juego de la Ruleta no cambió: es la misma Sala TV.
- Volver: el del control tiene «⟵ Juegos de la tele» en el celular, y en la tele el «Menú de juegos» de siempre; se cierran los iframes de todos. En `?puente=1`, sala-tv.js no pone sus botones propios (menú, salir, nueva sala) ni avisa el código (`avisarRuleta`).
- La Sala TV directa (`?tvhost=1` sin puente, la app de TV y `sala-rueda.html`) sigue igual.
- Probado con tele + 2 celulares simulados (`telered=local`): ninguna página se recarga, los dos entran a la misma partida, girar desde el celular funciona y «Juegos de la tele» devuelve a todos al menú. Sin errores.

### 23/12/2026 — v1530: «Me gusta» en las novedades
- Pedido de Gonzalo: un me gusta en la novedad de los 1.000 jugadores. Va en todas las novedades (novedades.js ?v=mg1530): botón «🤍 Me gusta · N» / «❤️ Te gusta · N» (ES/EN/RU), se da una sola vez. Tabla nueva `gya_novedades_megusta` (novedad, jugador, creado; clave novedad+jugador), SQL en `supabase/novedades-megusta.sql` (Gonzalo lo ejecutó en Supabase el 23/12/2026). `jugador` es un id al azar por celular (`gya_megusta_id`); los que dio cada uno quedan en `gya_megusta_mios`. El número se pide con count (head) al abrir Novedades, una vez por minuto como mucho. Si la tabla no existe, el botón igual se marca pero no se guarda.

### 23/12/2026 — v1529: Pool en la tele, carteles sincronizados con el celular
- Pedido de Gonzalo: «los popup en Android TV demoran en aparecer, no fluyen como el cel». Causa: la tele repite cada tiro con la física y el paso de tiempo estaba topado en 0,05 s por cuadro; con pocos cuadros por segundo el tiro iba en cámara lenta y el cartel (que sale al terminar el tiro) llegaba tarde. En pool.html con `?tvver=1`: tope de 0,25 s por cuadro y hasta 150 pasos de física por cuadro (la física sigue el reloj real), y si el celular ya mandó el resultado (`estado`) y la tele sigue moviendo bolas más de 0,7 s, salta directo al resultado (`estadoPendT`). El celular no cambia.
- Probado con tele + celular simulados contra un bot, con la tele 20× más lenta: antes el cartel salía en la tele 4 a 5,5 s después que en el celular; ahora 0,3 s.

### 23/12/2026 — v1528: arreglos de la tele (Android TV)
- **Pool fluido en la tele:** en pool.html con `?tvver=1` la parte quieta de la mesa (madera con `shadowBlur` 24, cromados, paño con degradé, diamantes) se dibuja una vez en un lienzo aparte (`mesaCache`, se rehace si cambia el tamaño) y se copia en cada cuadro; `mesaDib()` quedó partida en `mesaBase()` + `mesaResto()` (lo animado: triángulo, troneras marcadas). La tele dibuja a 1,5× como máximo. El celular queda igual que antes. Prueba con CPU 8× más lenta y sin GPU: 5 → 18,7 cuadros por segundo; la imagen no cambia.
- **Agarrame un huevo en la tele no cargaba:** el juego bajaba three.js de cdn.jsdelivr.net; ahora usa la copia del repo `lib/three/three.module.min.js` (la misma r160). Probado con tele + celular simulados: menú, Nueva partida y la granja 3D andan.
- **Bots online, nunca «La Compu»** (regla de Gonzalo): en la tele, Reloj Mental, Atrapá el Barril y Penales, si se juega solo, el rival es un nombre de jugador online (`botOnlineTV(T)`, de `NOMBRES_ONLINE`). Textos «Si estás solo, juega un rival online» en ES/EN/RU.
- **Impostor Trivia arranca sin categorías marcadas** en la tele (`todas:false`); en el celular ya arrancaba así. Cada uno elige.

### 23/12/2026 — v1527: tele (Android TV), música del Pool en Impostor Trivia y Penales + sonido de correcto
- Pedido de Gonzalo: en la tele, la música del Pool (`assets/pool/musica.mp3`) en Impostor Trivia y en Penales, y en Impostor Trivia un sonido de correcto. En tele.js (?v=mus1527): `MUSICA_TELE["impostor-trivia"]` y `MUSICA_TELE.penales` apuntan a esa música; si el id trae "/", se usa como ruta directa. Volumen bajo (0,2) y se calla con el podio, Giro y el micrófono, como los demás juegos. Al revelar una respuesta con al menos un acierto, la tele toca `festejo-frase.mp3` (el mismo correcto del celular, cortado a 1,3 s) además del bip.
- Probado con tele + celular simulados (telered=local): en los dos juegos arranca `assets/pool/musica.mp3`, sin errores. El sonido de correcto no se probó en vivo (hace falta acertar una pregunta).

### 23/12/2026 — v1526: novedad para todos, «¡Ya somos más de 1.000 jugadores!»
- Pedido de Gonzalo: mensaje a todos los jugadores con el agradecimiento por los 1.000 jugadores a un mes de la aprobación en Google Play, la recomendación de bajar la app de Play Store si tienen Android y que pueden sincronizar con Google sin crear otro usuario, con un botón a Play Store. Va como novedad local en novedades.js (?v=mil1526), `id:"2026-12-23-mil-jugadores"`, `siempre:true`, `target:"playstore"` (botón «📲 Descargar en Google Play»). Tiene versión en inglés. Le sale a todos, también a los de la app (Gonzalo dijo «a todos»).
- Para retirarla: borrar esa entrada de `localNews` y subir el `?v=`.

### 23/12/2026 — v1525: registro, «¿Ya jugabas en otro dispositivo?» + botón G «Continuar tus partidas»
- Lo eligió Gonzalo después de la v1524: arriba «¿Ya jugabas en otro dispositivo?» (EN «Already played on another device?», RU «Уже играл на другом устройстве?») y el botón `#bTraerPartida` con la G que dice «Continuar tus partidas» (EN «Continue your games», RU «Продолжить свои игры»). La G (`::before`) ahora también sale en el celular, no solo en la PC. cuenta.js (?v=g1525) ya no pisa ese botón con «Continuar con Google» en la PC. Las traducciones están en i18n.js e i18n-ru-menu.js (?v=g1525). Los otros «Continuar con Google» (ajustes, recuperar) no se tocaron.
- Probado en 412, 360 y 1366 (es/en): un solo botón, misma posición.

### 23/12/2026 — v1524: registro, texto más claro sobre el botón de Google
- Pedido de Gonzalo: que se entienda mejor, sin romper nada en la PC, y que el botón quede igual («la G de Google déjalo»). En `.perfil-google-info` (index.html, pantalla de alta) el texto pasó de «¿Querés continuar tu partida o mantenerla sincronizada entre dispositivos?» a «¿Ya jugabas en otro dispositivo? Continuá tus partidas» (EN: «Already played on another device? Continue your games»; RU: «Уже играл на другом устройстве? Продолжи свои игры»). El botón «Continuar con Google», con la G en la PC, no se tocó.
- Probado en 412, 360 y 1366 con capturas de antes y después: misma posición. El texto ahora entra en una sola línea.

### 23/12/2026 — v1523: 100 Latinoamericanos Dicen, solo preguntas latinoamericanas
- Gonzalo: «son todas de ellos». A los de otros países les quedaban 35 preguntas generales (casa, playa, escuela…) escritas con voseo y palabras de acá (valija, malla, campera, living, plata, aguavivas). Gonzalo dijo «Dale» a sacarlas.
- `GyaCienBase` (cien-rioplatenses-datos.js ?v=lat1523): para `cienExtranjero` las preguntas son solo `CIEN_LATAM` (203, sin voseo). UY/AR siguen igual. En los duelos mixtos sigue el respaldo `GyaCienTodas`.
- Probado: PE abre el juego con 203 preguntas, sin errores.

### 23/12/2026 — v1522: Ahorcado, 449 palabras latinoamericanas nuevas
- Pedido de Gonzalo: «cientos de palabras para el Ahorcado Latinoamericano; las que se puedan reutilizar se reutilizan». Se agregaron 449 palabras al final de `AHORCADO_DATOS` (ahorcado-rioplatense-datos.js, ?v=lat1522), repartidas en las 19 categorías que ya existían (no hacen falta nombres nuevos ni traducciones): comida latina (AREPA, CEVICHE, POZOLE…), ciudades de Latinoamérica (GUADALAJARA, MEDELLIN, CUSCO…), animales, música (BACHATA, VALLENATO…), historia (AZTECAS, TIKAL…) y el resto.
- Reutilización: según la regla de no repetir, solo se pueden reutilizar palabras de juegos que solo dan aviso (100 Rioplatenses, Canta la Canción, Palabra Secreta, Rueda de Letras). 43 de las nuevas vienen de esos juegos; ninguna de un juego de respuesta única. Auditoría: exit 0.
- `gen:1` en cada entrada nueva de comida y ciudades: `ahorcadoGenerica` ahora es `d=>!!d.gen||…`, así esas les salen a los de otros países aunque la categoría sea rioplatense.
- Para otros países el banco pasó de 244 a 693 palabras (total 914). UY/AR también reciben las nuevas.
- Probado: una partida como PE y otra como UY, sin errores.

### 23/12/2026 — v1521: «Ahorcado Latinoamericano» para los que no son de UY/AR (nombre y logo)
- Pedido de Gonzalo: logo hecho por Claude de «Ahorcado Latinoamericano». Nuevo `assets/ahorcado/logo-lat.webp` (660×468), dibujado de cero con PIL y Luckiest Guy: horca de madera, fichas A y Ñ, hojas, «AHORCADO» amarillo sobre panel violeta y «LATINOAMERICANO» rosa en un cartel de madera grande para que se lea chico en la tarjeta del lobby. El script quedó en el scratchpad (logo-ahorcado-lat.py).
- Mismo mecanismo que 100 Latinoamericanos (index.html, después de `GyaRio`): `GyaRio.cienNombre` también cambia «Ahorcado Rioplatense» → «Ahorcado Latinoamericano», y el MutationObserver cambia `assets/ahorcado/logo.webp` → `logo-lat.webp?v=1521`. Solo para `GyaRio.extranjero()`; UY/AR, EN y RU siguen igual. Las palabras ya eran genéricas para ellos (`ahorcadoGenerica`).
- Probado: PE ve el nombre y el logo nuevos en el lobby y en el juego; UY ve el rioplatense; sin errores.
- Queda rioplatense para los de afuera: el muñequito gaucho con mate de la pantalla de inicio del Ahorcado.

### 23/12/2026 — v1520: respaldo de la partida, como máximo 1 vez por minuto (checklist Supabase, tema 1)
- Checklist acordada con Gonzalo (tema 1, qué guardar de cada jugador en Supabase): usuario, bandera/país, victorias y puntos (Ranking, Liga, Defendé tu país), fecha de registro, de dónde vino y respaldo completo de la partida. Todo eso ya se guardaba. Los contadores de Doña Rosa se apagaron en la v1519 y sus filas las borró Gonzalo desde el SQL Editor.
- Cambio: `programarSyncEstadoJuego(ya)` en index.html manda el respaldo (`empujarRanking` + `empujarUsuario`) como máximo 1 vez por minuto (`estadoJuegoUltimoEnvio`); antes salía a los ~2 s de cada cambio. Siguen igual: el envío al salir de la app (visibilitychange hidden), la presencia del mapa cada 90 s y el envío al registrarse. Al cambiar de país se manda en el momento (`programarSyncEstadoJuego(true)`).
- Prueba: 25 cambios en 75 s → 1 envío a los 60 s y 1 al salir (antes ~25).

### 22/12/2026 — v1519: contadores de la promo Doña Rosa apagados
- Pedido de Gonzalo: apagar los contadores de campañas terminadas, SOLO la promo Doña Rosa, sin romper ni sacar nada más. El registro de jugadores (usuario, bandera, país), los respaldos y los contadores de las campañas actuales (Tutti, varios juegos, inglés, consola) siguen igual.
- Apagados: index.html (fila `embudo_rosa_raw` por cada visitante de Instagram/Facebook, `if(false&&anuncio)`), rosa.html (`anotar` → return: `embudo_rosa_raw`/`embudo_rosa_err`) y rosa.js v26 (`subir` → return: grupo `embudo_rosa`). El flujo de Doña Rosa con ?rosa=1 / ?cap=N sigue andando, solo no anota.
- Las filas viejas de esos grupos siguen en `gya_ranking`. Gonzalo dijo que se pueden borrar, pero desde el sandbox no se llega a Supabase. Si se borran desde el panel de Supabase: `delete from gya_ranking where grupo in ('embudo_rosa','embudo_rosa_raw','embudo_rosa_err');`. No tocar `usuarios`/`global`.
- Pendiente ofrecido y no aprobado (Gonzalo: «solo hablo de la promo Doña Rosa»): mandar el respaldo completo como máximo 1 vez por minuto en vez de a los 2 s de cada cambio.

### 22/12/2026 — v1518: salas online, Supabase solo cuando hace falta (aviso de cupo)
- Por qué: Supabase avisó que la organización pasó el cupo gratis de mensajes Realtime del mes (2.300.216, el tope es 2.200.000). Este mes lo regalan; desde el 22/01/2027 rige el uso justo y pueden restringir. La causa: `MultiBroker` mandaba TODOS los mensajes de las salas (Tutti online, Defendé tu país, duelos) por los 4 MQTT y además por Supabase. El puente no usa Supabase Realtime.
- Qué (duelo-extensiones.js, `GYA_VERSION_SALAS="v5 (multi+supabase a demanda)"`): se sigue escuchando en los 5 caminos, pero por Supabase se manda solo (1) los primeros 25 s de cada conexión, (2) si el celular no tiene ningún MQTT, (3) si otro celular de la sala no comparte ningún MQTT con este (cada uno manda por Supabase, cada 20 s y al conectar cada MQTT, un aviso chiquito `event:"p"` con qué servidores tiene; no llega al juego), (4) si llega por Supabase un mensaje que no llegó por MQTT. (3) y (4) lo prenden 45 s y se renuevan mientras sigan pasando.
- Prueba: simulación de dos celulares con MQTT y Supabase falsos (los servidores reales no se alcanzan desde el sandbox), en estos casos: los 4 en común, alguno en común, uno sin MQTT (cada lado), sin servidor en común, sin Supabase. Todos los mensajes llegan en los dos sentidos. Partida de 5 minutos a 1 mensaje por segundo cada uno: 68 mensajes por Supabase (antes 614 o más).
- Si alguna sala falla, pedir la captura del error: muestra el estado de cada servidor y `GYA_VERSION_SALAS`.

### 22/12/2026 — v1517: 100 Latinoamericanos Dicen con 203 preguntas nuevas
- Pedido de Gonzalo: «hacele tipo 200 preguntas con cosas latinoamericanas». `CIEN_LATAM` (ids `lat_1`…`lat_203`, en cien-rioplatenses-datos.js) solo para jugadores de otros países. Respuestas que sirven en toda Latinoamérica (tacos, arepas, ceviche, quinceañera, Día de Muertos, uvas de Año Nuevo, mariachi, salsa, Machu Picchu, llama, cóndor…), con alias de cada país (palomitas/canchita/pochoclo/crispetas/cotufas, autobús/camión/micro/guagua…). Puntos 30/24/18/12/9/7.
- Ellos tienen ahora 238 preguntas (35 generales + 203). UY/AR siguen con las 86. Están también en `GyaCienTodas` (duelos mixtos).
- Se sacaron las que se parecían a las 35 que ya tenían (recreo, dormitorio, antes de dormir, festejo de gol, living, cosas perdidas, mascotas, zoológico, bolso de playa, feria, Año Nuevo, árbitro). `tests/auditar-palabras.cjs` ahora revisa también `CIEN_LATAM` (sin preguntas repetidas).

### 22/12/2026 — v1516: 100 Latinoamericanos Dicen sin preguntas rioplatenses
- Pedido de Gonzalo («a ellos sacales las rioplatenses»): fuera de UY/AR se sacan también las 22 preguntas con respuestas de acá (asado, panadería, merienda, domingo, lluvia, fiesta, transporte, campo, heladería, picada, almuerzo del domingo, desayuno, puestos y gritos de fútbol, verano, playa, fogón, comida rápida, animales que hacen ruido, arreglos de la casa, cocina, limpieza), en `CIEN_RIO_IDS` (cien-rioplatenses-datos.js). Quedan 35 preguntas de 9 temas para ellos (UY/AR siguen con 86). Al verlas todas, la lista se reinicia (no se quedan sin preguntas).
- Arreglo: en duelo/equipo el anfitrión elige las preguntas. Si era de UY/AR, al invitado de otro país podía tocarle una que no tiene y la partida se trababa. Ahora se busca en `window.GyaCienTodas` (todas las preguntas). Si el tema no está en su ruleta, la ruleta cae en cualquier gajo, pero el tema y la pregunta que se muestran son los correctos.

### 22/12/2026 — v1515: «100 Latinoamericanos Dicen» para los que no son de Uruguay ni Argentina
- Pedido de Gonzalo: según la bandera del jugador (`gya_pais_origen`), 🇺🇾/🇦🇷 ven «100 Rioplatenses Dicen» y el resto «100 Latinoamericanos Dicen». Inglés y ruso quedan igual (100 Americans Say / 100 ответов).
- Cómo: en index.html, junto a `GyaRio`, `GyaRio.cienNombre(texto)` y un MutationObserver que, si `GyaRio.extranjero()`, cambia en pantalla «100 Rioplatenses» → «100 Latinoamericanos» (y «cien rioplatenses») y el logo `assets/cien/logo.webp` / `logo-cien-rioplatenses.svg` → `assets/cien/logo-lat.webp`. Cubre menú, logros, bienvenida y título sin tocar cada lugar. La imagen para compartir usa `cienNombre` y el logo nuevo (`cien-rioplatenses.js`).
- Logo nuevo `assets/cien/logo-lat.webp` (640×580) dibujado de cero con PIL y la fuente Luckiest Guy (OFL), mismo estilo: marco con lucecitas, «100» amarillo, «LATINOAMERICANOS» crema, «DICEN» rosa. Gonzalo pidió que no fuera el logo viejo tapado. Si se quiere uno hecho con ChatGPT, se reemplaza el archivo (subir `CACHE_NAME`).

### 22/12/2026 — v1514: Tutti en inglés, final que empuja a registrarse y textos traducidos
- Por qué: el anuncio en inglés daba 6 llegaron · 2 empezaron · 1 terminó · 0 tocaron «Crear mi jugador» (después se registró uno de Reino Unido). Se caían en la pantalla final.
- Qué: en la prueba en inglés (`tutti.html?lang=en`), el final (`mostrarFinal`, `on.prueba` con `GYA_TUTTI_EN`) muestra el puntaje grande, el botón «Create my free player & play more» arriba, grande y latiendo (sin animación si el celular pide menos movimiento) y «Free · No email · No password · Just your name». La tabla va abajo. En el alta en inglés el personaje viene ya elegido al azar (se puede cambiar). El español queda igual.
- Además, textos que salían en español en inglés: «vacía/única/repetida/nadie más/no vale/salvada/anulada/penalizado» de los resultados, «X va ganando… / Vas ganando… / Vienen empatados…», «Ronda 1 de 1 · sorteando la letra…» y «Letra M». Se armaban por partes y el traductor automático de `i18n.js` no los agarraba; ahora usan `gyaT`.

### 22/12/2026 — v1513: Palabras Cruzadas con 90 crucigramas más
- Qué: 90 crucigramas generales nuevos (`pc-gen-13` a `pc-gen-102`, 7 a 10 palabras, 732 respuestas nuevas con pistas propias: acciones, cocina, emociones, contrarios, movimiento, escuela, clima, casa, cuerpo, mente, deporte, viajes, trabajo, valores, naturaleza, música, tecnología, calendario). Otros países (`gen`): 102 crucigramas. Uruguay/Argentina: los 12 rioplatenses y después los 102 generales (`bancoEs()` en `palabras-cruzadas.js`, nivel 13 en adelante), 114 en total, con el mismo guardado de siempre.
- Ninguna respuesta ni pista se repite con otro juego (`auditar-palabras` 0). Se armaron con la clase `Grilla` del script y `validar`, no con `scripts/generar-palabras-cruzadas.py`. ⚠️ Ese script reescribe todo `palabras-cruzadas-datos.js`: antes de correrlo, guardar los bloques `_EN`, `_RU` y `_GEN`.

### 22/12/2026 — v1512: Silabario con 242 palabras nuevas ("cientos más")
- Qué: 242 palabras generales nuevas en `SILABARIO_DATOS` (categoría "general", también en `SILABARIO_GENERICAS`): casa, cocina, animales, plantas, cuerpo, oficios, deportes, viajes, ciencia, comidas del mundo… El banco español pasa de 203 a 445; para jugadores de otros países (`GyaRio`) de 85 a 326 (+2 rioplatenses). Ninguna respuesta ni pista se repite con otro juego (`auditar-palabras` sale 0).
- Por qué: Gonzalo preguntó si alguien se puede quedar sin palabras. Respuesta: no, todos los juegos reinician la lista cuando ya viste todas (`Vistas.filtrar` / propio en Rosco y Silabario); Palabras Cruzadas vuelve al nivel 1. Pero el Silabario para otros países tenía solo 85 y se repetía rápido.

### 22/12/2026 — v1511: ajustes de palabras para otros países (pedido de Gonzalo)
- Sopa Fugaz vuelve a ser igual para todos (Gonzalo: no importa, el juego te dice qué palabra buscar); se sacó `SOPA_TEMAS_RIO`.
- ¿Quién soy?: Mujica y Forlán vuelven a salir para todos ("lo conocen todos").
- 100 Rioplatenses para otros países: además de sin Carnaval/Lunfardo/Ciudades, sin 5 preguntas solo de acá (`CIEN_RIO_IDS`: clubes del Río de la Plata, mate, la Celeste, escuela uruguaya, cortes de parrilla). Quedan 57 preguntas generales (comida, playa, casa, animales…).

### 22/12/2026 — v1510: Palabras Cruzadas generales para otros países
- Qué: 12 crucigramas nuevos (`window.PALABRAS_CRUZADAS_DATOS_GEN`, ids `pc-gen-1..12`, temas En casa, Animales, Frutas y verduras, La cocina, El cuerpo, La escuela, La ciudad, Naturaleza, Deportes, Oficios, Viajes, Ciencia y espacio; 8 a 14 palabras). Los ve quien eligió un país que no es Uruguay/Argentina (`GyaRio.extranjero()`): en `palabras-cruzadas.js` es el "idioma" `gen`, con guardado propio `gya_palabras_cruzadas_gen` (no pisa el progreso de los crucigramas rioplatenses). Las respuestas no se repiten con ningún otro juego; `tests/auditar-palabras.cjs` ahora también revisa estos.
- Se armaron con la clase `Grilla` de `scripts/generar-palabras-cruzadas.py` (validados con `validar`).

### 22/12/2026 — v1509: palabras generales para jugadores de otros países (resto de juegos)
- Qué: siguiendo lo de Silabario (v1508), a quien eligió un país que no es Uruguay ni Argentina (`gya_pais_origen`, vía `window.GyaRio`) le salen palabras generales en: Rosco (`ROSCO_RIO`, 167 rioplatenses; solo 2 letras por rosco pueden traer una, con 🧉), Ahorcado (`ahorcadoGenerica`), Sopa Fugaz (`SOPA_TEMAS_RIO`, temas como Barrios de Montevideo/Lunfardo/Mate), 100 Rioplatenses (sin Carnaval, Lunfardo ni Ciudades), Impostor, Mímica, ¿Quién soy?, Canta la Canción, ¿Qué número soy? (sin historia uruguaya), Frases en Giro (`FRASES_RIO_RX`) y Línea del tiempo (sin hechos uruguayos/argentinos). `GyaRio.banco` deja que de vez en cuando (12 %) salga el banco completo.
- Uruguay, Argentina, sin país, inglés y ruso: igual que antes.
- No se tocó: Palabras cruzadas (los 12 crucigramas son rioplatenses y fijos; habría que generar otros), Palabra Secreta y Rueda de Letras (ya son palabras comunes), Contra Reloj (oculto).

### 22/12/2026 — v1508 Palabras genéricas para otros países (empieza por el Silabario)
- Gonzalo: el juego se hizo para Uruguay/Argentina pero ya entra gente de toda Latinoamérica (≈8%); eligió el «camino A»: a quien no es de UY/AR le salen palabras genéricas y como mucho unas pocas rioplatenses marcadas con 🧉. Nuevo `window.GyaRio` en index.html (`extranjero()` por `gya_pais_origen`, en español; `filtrar(lista,esGenerica,max)`; `marca(texto,esGenerica)`). Silabario (datos y juego v=rio1508): `SILABARIO_GENERICAS` (82 de 203) y máx. 2 rioplatenses por tablero. 4 pistas genéricas reescritas sin murga/ómnibus/corsos/bandoneón. Uruguay, Argentina, inglés y ruso: sin cambios. Pendiente: hacer lo mismo en el resto de los juegos de palabras («hagamos todo»).

### 22/12/2026 — v1507 Bots en inglés
- Gonzalo: «a ellos ponele bots en inglés para que jueguen». `NOMBRES_ONLINE` (index.html) ahora elige según el idioma del momento: `NOMBRES_ONLINE_ES` (los rioplatenses de siempre) o `NOMBRES_ONLINE_EN` (20 nombres de EE. UU.: Jake_TX, Emily22, Tyler.NYC…). Lo usan la rueda «Jugar online», los duelos de extensiones, el Tutti, la tele y el Pool (vía `rivalOnlineFalso`). Tutti «Persona mayor» y Reloj Mental (v=8) también con rivales de EE. UU. en inglés. El ruso sigue con los de siempre.

### 22/12/2026 — v1506 Anuncio en inglés → Tutti liviano en inglés
- Gonzalo: «que entren a jugar al Tutti como el español, página liviana, todo». El link del anuncio (`?ext=tutti-frutti&lang=en&utm_source=ig_en`) ahora va a `tutti.html` (antes iba al juego completo). `tutti.html` con `?lang=en`/`ig_en`: todo en inglés (carga `i18n.js`), ronda gratis contra rivales con nombres de EE. UU., alta con países USA/Canada/UK/Australia/Ireland/Other, y después abre el juego completo en inglés con el Tutti (`gya_alta_tutti.en=1` → entra con el mapa de Uruguay, como la campaña rusa). La visita se cuenta como `ig_en` (antes de mirar si es Instagram). Social → Usuarios muestra el embudo del anuncio en inglés (llegaron · empezaron · terminaron · Crear mi jugador · se registraron). `tutti-frutti.js` v=en1506: textos de la prueba y bots «mayor» en inglés.

### 22/12/2026 — v1505 Reloj Mental en inglés y ruso
- Gonzalo: «hacelo en inglés también, y ruso». Todo el juego ya tenía ES/EN/RU; el traductor automático ruso cambiaba los nombres de los jugadores («Vale» → «Засчитать»). `i18n-ru-games.js` (y el `SALTEAR` de `i18n.js`) ahora respetan `[data-no-ru]`, y `reloj-mental.js` v=7 marca con eso los nombres (rival, ranking, resultados).

### 22/12/2026 — v1504 Reloj Mental: resultados en tarjetas alineadas
- Gonzalo: «que esté bien alineado y se vea lindo como salen los resultados». `reloj-mental.js` v=6: debajo de cada reloj, una tarjeta en la misma grilla con el tiempo grande, la diferencia, el chip del resultado y los puntos; la del que quedó más cerca lleva 👑 y brillo.

### 22/12/2026 — v1503 Reloj Mental (celular): pantalla partida, bots con nombre y música del Pool
- Gonzalo: «pantalla partida, ves el reloj de cada uno»; «no la compu, que aparezcan bots como siempre»; «la música del Pool Bar en este juego». `reloj-mental.js` v=5: dos relojes lado a lado (vos y el rival); arrancan juntos, el que aprieta se tapa con ✋ sin mostrar el tiempo y la repetición lleva cada aguja a su tiempo. «Jugar online» contra un bot de la lista `BOTS` (nombre + bandera). Contra un amigo cada ronda arranca cuando los dos tocaron «Siguiente» (mensajes `progreso` k:"listo"/"ya" por Duelo). Suena `assets/pool/musica.mp3` mientras el juego está abierto (se corta al salir, con la app en segundo plano y durante el anuncio).

### 22/12/2026 — v1502 Reloj Mental (celular): la aguja frena en tu tiempo
- Gonzalo: «pasa a 11 y vuelve a 9,70; que vaya al tiempo que hizo uno». `reloj-mental.js` v=5: la repetición lleva la aguja hasta el tiempo del jugador y se queda ahí; el visor muestra ese tiempo con el color del resultado (antes seguía de largo y saltaba a 10,00). El visor se dibuja arriba de la aguja para que se lea siempre.

### 22/12/2026 — v1501 Reloj Mental de la tele para todos
- Gonzalo: «el juego para todos». `tele.js` (v=todos1501): `reloj` sale de `soloVale` (siguen en prueba Atrapá el Barril y Agarrame un huevo). El de celular ya era para todos desde v1497.

### 22/12/2026 — v1500 Reloj Mental: anuncio después de cada partida
- Gonzalo: «son 5 rondas, entonces después de una partida nomás». `gya-ads-live.js` (v=reloj1500): `reloj-mental` cuenta como dos partidas (como Tutti, Puzzle, Rosco y Pool). `reloj-mental.js` v=4 avisa también en el duelo. Siguen los 3 min mínimos entre anuncios y solo en la app de Android.

### 22/12/2026 — v1499 Reloj Mental: anuncio cada 2 partidas
- Gonzalo: «después de dos partidas un anuncio». Reloj Mental ya avisaba `GYAAds.complete("reloj-mental")` al terminar (anuncio después de la 2.ª partida, solo en la app de Android, con los 3 min mínimos entre anuncios de siempre). `reloj-mental.js` v=3: en el duelo no se avisa dos veces (ya lo hace `Duelo.mostrarResultado`), así también es cada 2 partidas.

### 22/12/2026 — v1498 Reloj Mental: popup al clavar 10,00
- `reloj-mental.js` (v=2): al frenar justo en 10,00 sale un popup «¡FELICITACIONES!» con papelitos, aplausos, vibración, el puesto en el ranking mundial y cuántas veces lo clavó (el acierto ya se suma al ranking en ese momento).

### 22/12/2026 — v1497 Reloj Mental en el celular, para todos
- Gonzalo: «que se pueda jugar en el cel, un ranking de los que frenaron en 10 y que puedan jugar contra alguien». Archivo nuevo `reloj-mental.js` (`RelojMental`, extensión `reloj-mental`, carga diferida en index.html y `MODULOS_CARGA`, en «⚔️ Desafiá a un amigo»). Meta siempre 10,00 s, 5 rondas (a la vista 3 → 1 s), la última x2. Puntos: 10,00 clavado 5 ⭐, ±0,10 3, ±0,40 2, ±1 1. Modos: contra La Compu y 1 vs 1 con `Duelo` (clave `reloj` en `DUELO_EXT`). Ranking mundial «Frenaron justo en 10,00»: filas reales en Supabase `gya_ranking` grupo `reloj10` (`logros` = veces en 10,00, `estado_juego.pais`) mezcladas con 28 jugadores bot (máximo 8, pedido de Gonzalo; si un real usa el mismo nombre, pisa al bot). Local en `gya_reloj_mental`. ES/EN/RU. Sin probar desde el sandbox: la escritura/lectura real en Supabase (red bloqueada) — si el ranking no muestra a otros reales, revisar permisos de la tabla para el grupo nuevo.

### 22/12/2026 — v1496 Reloj Mental (Sala TV) rehecho
- Gonzalo: «Reloj Mental no me gusta para nada». En `tele.js` (`juegoBotonTV`, rama `reloj`; Atrapá el Barril sin cambios): cronómetro dibujado con la meta marcada (zona dorada ±0,10 s, verde ±0,40, celeste ±1), 5 rondas con meta distinta (5-6, 7-8, 10, 12-13 y 15 s) y cada vez menos tiempo a la vista (3 → 1 s); al taparse queda un «?». Cuando todos aprietan hay una repetición rápida que muestra con banderitas dónde frenó cada uno. Puntos: perfecto 3, muy cerca 2, cerca 1, +1 al más cerca; la última ronda vale doble. Cierre con `podioTele`. Textos de tele y celular en ES/EN/RU con `LRM()`. Sigue en prueba solo para Vale/Gonzalo (`soloVale`).

### 22/12/2026 — v1495 Juegos de previa en inglés: cientos de palabras de EE.UU.
- `previa-datos-en.js` (v=usa1495), bloque nuevo antes de `const RU=` que agrega sin repetir: Charades (Mímica) frases 96→215, películas/series 67→157, difíciles 50→107; Canta la Canción 194→284; Who am I? (Quién soy) 224→490 (famosos, personajes, animales, casa y oficios de EE.UU.). `numero-voz-datos.js` (v=usa1495): en inglés se sacan las preguntas de Uruguay/Argentina/fútbol y se suman 155 de EE.UU. (196 en total). `bomba.js` (v=usa1495): sílabas en inglés 72→180. Español sin cambios; auditoría de palabras OK.

### 22/12/2026 — v1494 Duelo de Conocimiento: se saca el candado «solo Gonzalo»
- El 21/12 la tarjeta se abrió para todos en extensiones.js, pero quedó el candado del 6/12 al principio de duelo-conocimiento.html (si `gya_nombre` no era «gonzalo», `location.replace("./")`): a cualquier otro jugador el duelo le cargaba el inicio adentro. Se sacó la redirección (v=36). Probado con perfil «Maria»: entra.

### 22/12/2026 — v1493 Duelo de Conocimiento entero en inglés
- Gonzalo: «Duelo de conocimiento entero en inglés». Nuevo `duelo-conocimiento-en.js` (cargado en el `<head>` de duelo-conocimiento.html, v=35). Solo actúa si el juego está en inglés (mira `parent.GYA_IDIOMA`; ruso no): traduce todo el texto en pantalla y atributos con un MutationObserver (diccionario exacto + frases con nombres), la voz pasa a en-US (reconocimiento y lectura), y traduce lo que se comparte (WhatsApp, portapapeles, imagen del resultado). `DC_EN_DATOS()` (se llama después del script principal) cambia los datos: países en inglés con alias (USA, UK, England…), 426 famosos para EE.UU., «Futbolistas» → «Sports stars» con 314 deportistas de EE.UU. (NFL, NBA, MLB, NHL, olímpicos…), 162 lugares (sobre todo de EE.UU.) y las láminas de ciudades sin las del Río de la Plata (48). En español no cambia nada.

### 22/12/2026 — v1492 Letter Wheel (Rueda de Letras en inglés): +90 ruedas
- `RUEDA_DATOS_EN` (rueda-de-letras-datos.js v=usa1492) pasa de 30 a 120 ruedas y el diccionario EN de ~670 a 1513 palabras (+845). Generadas con la lista de frecuencia `wordfreq` (solo palabras comunes, cruzadas con el diccionario web2 en minúscula para sacar nombres propios), palabras de 3 letras solo de una lista a mano, y una lista negra de groserías y nombres.

### 22/12/2026 — v1491 Syllable Board (Silabario en inglés): +146 palabras de EE.UU.
- `SILABARIO_EN` en `silabario-rioplatense-datos.js` (v=usa1491) pasa de 116 a 262: comida americana, estados y ciudades, deportes, feriados, vida cotidiana, historia y música (pistas originales; nivel según cantidad de sílabas: 2→1, 3→2, 4+→3).

### 22/12/2026 — v1490 Impostor Trivia en inglés
- Gonzalo: «impostor trivia habilitalo en inglés». Nuevo `impostor-trivia-en.js` (cargado en index.html antes de impostor-concurso.js): 65 grupos → 260 preguntas en 12 categorías de EE.UU. (American Sports, US Geography, Movies, Music, TV Shows, Food, Animals, Science, General Knowledge, American History, Video Games, Cartoons). `impostor.js` (PT/TT/ET) e `impostor-concurso.js` (B/EM/C, `cats` exportado como getter) usan ese banco cuando `GYA_IDIOMA==="en"` y no es ruso; en español todo igual. `extensionVisible` ya no lo oculta en inglés (en ruso sigue oculto; Truco sigue oculto en inglés y ruso); el objetivo diario de Impostor Trivia también vale en inglés.

### 22/12/2026 — v1489 Inglés: más palabras en Impostor, Secret Word y Stop
- Gonzalo: «Impostor trivia, palabra secreta y stop cientos de palabras más». Impostor Trivia está oculto en inglés (extensionVisible), así que se agrandó el Impostor en inglés: `previa-datos-en.js` IMPOSTOR_CATEGORIAS +227 (de ~241 a 468; muchas de EE.UU.: diner, drive-in, Thanksgiving dinner, school bus…). Secret Word: `palabra-secreta-datos-en.js` +162 palabras secretas comunes (622 → 784), todas dentro de PALABRA_VALIDAS_EN, sin plurales. Stop: bloque al final de `tutti-frutti-datos.js` que suma 355 palabras a `TUTTI_EN` (estados y ciudades de EE.UU., apellidos y nombres americanos, marcas, famosos, series…). Versiones usa1489 (tutti.html también).

### 22/12/2026 — v1488 Timeline (Línea del tiempo en inglés): 154 acontecimientos de Estados Unidos
- Gonzalo: «línea del tiempo cientos de acontecimientos en inglés». Al final de `linea-tiempo-datos.js` (v=usa1488) un bloque que, solo para `LINEA_TIEMPO_DATOS_EN`: saca los temas rioplatenses (futbol, historia, musica, tele) y los hechos rioplatenses de otros temas (Vucetich, colectivo, Biro, Havanna, MercadoLibre, Sarmiento, Martín Fierro, Rodó, Quiroga, Don Segundo Sombra, Borges, Sabato, Benedetti, Cortázar, Galeano, Bagley, Conaprole, Arcor), y agrega 6 temas primeros: American History 🦅 (33), American Sports 🏈 (24), American Music 🎸 (25), Hollywood and TV 🎬 (31), American Landmarks 🗽 (22), Made in America 💡 (19). Sin repetir hechos de los temas mundiales. Inglés queda con 485 hechos. Español y ruso sin cambios. Descripción en inglés: «Place each event from America and the world in its year».

### 22/12/2026 — v1487 Rosco en inglés: palabras de Estados Unidos (+ arreglo del cartel amarillo)
- Gonzalo: «el rosco cientos de palabras en inglés». `rosco-english-datos.js` (v=usa1487) pasa de 676 a 848 palabras: 172 nuevas de Estados Unidos con pistas originales (categoria "usa": estados, ciudades, presidentes, comida, deportes, feriados, parques, Wild West…; X y Z con contiene:true, ej. BRONX, GRIZZLY) y 25 que ya estaban con pista nueva americana (PUMPKIN, TURKEY, QUARTER, TAXI…; se les sacó la fuente OEWN). 197 en total con categoria "usa".
- ⚠️ Arreglo: en v1486 el meta `gya-web-change` quedó roto (re.sub con «\\1» + texto que empieza con «100» = referencia \\11). Rompía el aviso de versión nueva (error en index.html al leer `.content`). Lección: en re.sub usar `\\g<1>` cuando el reemplazo empieza con un número.

### 22/12/2026 — v1486 100 Americans Say: preguntas de Estados Unidos
- Gonzalo: «lo mismo con 100 norteamericanos dicen». `CIEN_TEXTO_EN` pasa de 62 a 121 paneles: 59 nuevos de Estados Unidos (Thanksgiving, drive-thru, Cuatro de Julio, prom, tailgate, NFL, béisbol, hockey, propinas, slang del sur, NYC/Las Vegas/LA, boardwalk, spring break, música country, karaoke, parques nacionales, garage/porche/sótano, animales de allá, autobús escolar amarillo, cafetería, college…), ~5 por tema. Nombre en inglés «100 Locals Say»/«100 Survey Answers» → «100 Americans Say» (i18n.js, index.html logros, cien-rioplatenses.js; en i18n-ru-tele.js se duplicaron las claves en inglés para que el ruso siga traducido). En inglés los temas Sports/Habits/Parties/Cities muestran emoji (🏈 ☕ 🎉 🗽) en vez del arte rioplatense (pelota de fútbol, mate, tambor, Palacio Salvo). Versiones usa1486.

### 22/12/2026 — v1485 Hangman: 222 palabras de Estados Unidos
- Gonzalo: «cientos de palabras y cosas americanas» en el Ahorcado en inglés. 7 categorías nuevas al principio de `AHORCADO_CATEGORIAS_EN` (ids usa_*, ícono emoji): American Food 🍔, US States 🗺️, Landmarks 🗽, US Holidays 🦃, American Life 🇺🇸, Pop Culture 🎤, American History 🦅 — 222 palabras sin repetir con las que ya había (692 en total). Game Day (futbol) muestra 🏈 en vez del arte de pelota de fútbol. datos-en v=4, ahorcado-rioplatense.js v=usa1485.

### 22/12/2026 — v1484 Inglés: contenido de Estados Unidos
- Gonzalo (promo en EE.UU.): nada rioplatense en inglés. 100 Rioplatenses EN: categoría Soccer → Sports 🏈 con 5 preguntas nuevas (Super Bowl, comida en el béisbol, básquet, posiciones de fútbol americano, deportes que miran), Habits con ☕ en vez de 🧉, Tango → Line dance, Mate → Homie. Ahorcado EN: Soccer → Game Day 🏈 con 28 palabras de deportes de EE.UU. (TOUCHDOWN, HOMERUN, SLAMDUNK, SUPERBOWL…); ciudades Rotterdam/Bratislava/Glasgow/Hamburg/Belfast → Miami/Boston/Dallas/Houston/Nashville. Juegos de previa EN: Empanadas, Dance tango, Maradona, Suárez, Cavani, Tango → Mac and cheese, Line dance, LeBron James, Tom Brady, Kobe/Taylor, Jazz. Rosco EN ya era 100% en inglés. Los logos en inglés NO se tocan (Gonzalo).

### 22/12/2026 — v1483 Invitaciones con el código de sala
- `invitacion-ios.js` v2: si el link de la invitación trae código (pool, sala, tutti, canta, quien, rosco, itroom, cod), la línea agregada pasa a ser «📱 ¿Tenés la app en iPhone? Abrila y entrá con el código ABCD, o copiá este mensaje y tocá «📋 Pegar invitación»». Así todas las invitaciones traen el código (antes «Defendé tu país» del Pool no lo traía). Sin código (ej. invitación de amigos) queda la línea anterior. ES/EN/RU.

### 22/12/2026 — v1482 iPhone: invitaciones al juego instalado
- Gonzalo: su pareja tiene el juego instalado en la pantalla de inicio del iPhone y las invitaciones le abrían Safari. Apple no deja que un link abra una app web instalada (en Android sí, por la app de Play).
- Nuevo `invitacion-ios.js` (cargado en index.html): (1) envuelve `window.open` de wa.me y `navigator.share`: si el texto trae un link de sala (pool, sala, duelo, canta, quien, tutti, itroom, amigo, rosco, cod, tvhost, jug, de) suma «📱 ¿Tenés el juego en la pantalla de inicio del iPhone? Copiá este mensaje, abrí el juego y tocá «📋 Pegar invitación»»; (2) en iPhone con el juego instalado (navigator.standalone) muestra 30 s al abrir/volver el botón «📋 Pegar invitación», que lee el portapapeles (o pide pegar) y entra a la sala ahí mismo; (3) en Safari del iPhone abierto con una invitación, cartel «Copiar» para abrirla en el juego instalado. ES/EN/RU. Duelo de Conocimiento (iframe propio) no suma la línea.

### 22/12/2026 — v1481 Pool online: el palo del otro fluido
- Gonzalo: jugando de a dos, cuando el otro apuntaba se veía «trancado». Antes el ángulo llegaba cada 110 ms y se ponía de golpe. Ahora `mandarApunta()` manda cada 60 ms (y siempre manda la última posición), y el que mira guarda el objetivo en `apObj` y `bucle()` lo acerca suave cada cuadro (ángulo por el camino corto; también la blanca cuando la está ubicando). El tiro llega exacto (`apObj=null`). pool.html v36.

### 22/12/2026 — v1480 Línea fija del anuncio en inglés
- En el cuadro de la publicidad del Tutti (Social → Usuarios, solo Gonzalo) se agrega siempre «🇺🇸 Anuncio en inglés (desde 22/12): N llegaron · N se registraron», aunque sea 0 (antes solo aparecía dentro de «Por red» cuando ya había visitas).

### 22/12/2026 — v1479 Anuncio en inglés contado en Social
- Link del anuncio en inglés: https://girayadivina.com/?ext=tutti-frutti&lang=en&utm_source=ig_en (va al juego completo, no a tutti.html). Un script en el `<head>` de index.html, si no hay jugador, crea `gya_promo_tutti` con red `ig_en` y manda `v_`; el registro (`r_`) y los pasos (`p_`, `e_`, `n_`) los manda el código de siempre. En Social → Usuarios (solo Gonzalo) sale en «Por red: 🇺🇸 Anuncio en inglés (IG): N llegaron · N se registraron».

### 22/12/2026 — v1478 Pool: cartel de revancha con Sí / No
- Gonzalo: cuando el otro pedía revancha no se veía nada (el aviso «¡X quiere la revancha!» lo borraba `pedirRevancha()` al instante); sí se veía «X salió».
- Ahora en el final online aparece un cartel «🔁 ¡X pidió revancha!» con **Sí** (acepta, igual que tocar Revancha) y **No** (manda `revNo`; al otro le sale «X no quiere la revancha»), con sonido y vibración. ES/EN/RU. pool.html v35.

### 22/12/2026 — Video de varios juegos en inglés (sin publicar)
- `promo/reel-varios-juegos-en.html` + `promo/reel-varios-juegos-en.mp3` (voz Charon en inglés, puente `bandeja/para-gemini-voz/reel-varios-juegos-en-20261222.json`). 33 s. Usa los mismos reels de cada juego traducidos en vivo (diccionario `EN` + palabras escritas cambiadas por prefijo) y los logos de `assets/logos-en/`.
- Gonzalo: en inglés NO va el Truco uruguayo ni 100 Rioplatenses (no está en inglés y hablaba de mate); el Rosco usa pistas reales de `rosco-english-datos.js` (CANDLE, YARN) y Palabra Secreta palabras inglesas (CRATE, DRAPE → GRAPE). Tutti = «Stop».
- Link para el anuncio en inglés: https://girayadivina.com/?ext=tutti-frutti&lang=en&utm_source=ig_en (registro en inglés; tutti.html liviana no está en inglés).

### 22/12/2026 — v1477 Publicidad del Tutti sin lista de nombres
- En Social → Usuarios (solo Gonzalo) el cuadro de la publicidad del Tutti ya no muestra la lista «👤 nombres» de los registrados (era enorme). Siguen los números y la separación por red/anuncio. La lista de la publicidad vieja del Rosco no se tocó.

### 22/12/2026 — v1476 Anuncio de varios juegos contado por fecha
- Gonzalo ya había publicado el anuncio con `utm_source=instagram` (el mismo del Tutti) y no lo va a rehacer («tenés que pensar antes»). Social → Usuarios suma la línea «🎮 Anuncio varios juegos (Instagram desde 22/12)»: visitas de Instagram a tutti.html desde el 22/12 0:00 (UY) y cuántas de esas se registraron. Si el anuncio viejo del Tutti en Instagram sigue activo, esas visitas se mezclan. LECCIÓN: dar el link con etiqueta propia ANTES de que publique.

### 22/12/2026 — v1475 Anuncio de varios juegos contado aparte
- Pedido: saber cuántos entran por el anuncio nuevo (Reel de varios juegos) sin mezclarlo con la publicidad vieja del Tutti.
- Link del anuncio: https://girayadivina.com/?ext=tutti-frutti&probar=1&utm_source=ig_juegos . tutti.html guarda esa visita como red `ig_juegos` (antes de mirar el navegador de Instagram) y Social → Usuarios (solo Gonzalo) la muestra en «Por red: 🎮 Anuncio varios juegos (IG): N llegaron · N se registraron».

### 21/12/2026 — Video de publicidad de varios juegos (sin publicar)
- Pedido: «Un vídeo estilo del de Tutti Frutti de varios juegos… Tutti de papelito ahora online y defendé tu país, el Rosco, Palabra Secreta, 100 Rioplatenses, Puzzle, Ahorcado, Agarrame un huevo, Pool del bar, Truco… cooperativo y online, en familia, y jugá desde la tele con tu celu. Ajustá el audio todo».
- `promo/reel-varios-juegos.html` (mismo motor que reel-tutti.html; `?export=1` + `await listo()` + `await cuadro(t)`). Usa los reels de cada juego como iframes manejados por T (Tutti, Rosco, Palabra, 100, Puzzle, Ahorcado, Tele), escena propia de «Defendé a tu país» (ranking de países con banderas), capturas reales de Pool y Truco y 3,6 s del gameplay de Agarrame un huevo (`promo/reel-juegos/`), grilla de 15 logos + ONLINE / EN EQUIPO / EN FAMILIA, «Y no solo eso…», tele, cierre con logo, ¡GRATIS!, Google Play y girayadivina.com.
- Audio `promo/reel-varios-juegos.mp3` (35,6 s): voz Charon de Gemini (puente `bandeja/para-gemini-voz/reel-varios-juegos-20261221.json`, 12 frases, silencios recortados) + reel-tutti-musica.mp3 que baja sola cuando habla la voz y sube en el cierre; -14 LUFS. MP4 1080×1920 exportado cuadro a cuadro (no se guarda en el repo). Gonzalo: dice «Puzzle» pronunciado en español («púzle», con U), sin «El»: se regrabó esa palabra (puente `reel-varios-juegos-puzle-20261221.json`).
- Publicado en Instagram por **Buffer** (no Metricool: Metricool solo tiene TikTok y Pinterest): https://www.instagram.com/reel/DhOpw6eC8Un/ . El primer envío dio «issue with the media» (MP4 con nivel H.264 5.0 y audio 44,1 kHz); se arregló como el Reel de la tele: `buffer-reintento-varios-juegos-20261221.yml` lo recodifica (High 4.1, AAC 48 kHz), lo sube al bucket público de Supabase `gira-social-videos` y reintenta el mismo post. Para los próximos: exportar ya en ese formato. El secreto SUPABASE_ACCESS_TOKEN del puente tiene un salto de línea al final (usar `.strip()`), y un error lo dejó escrito en un commit del puente: Gonzalo tiene que cambiar ese token.

### 21/12/2026 — v1474 Liga competitiva sin los ◆
- **Qué pidió Gonzalo:** lo mismo que en Comunidad: sacar los ◆ en la Liga competitiva.
- **Qué se hizo:** liga-competitiva.js ya no pone ◆ en el ranking (general y semanal), en el historial ni en los puntos; el filtro «◆» ahora dice «Prácticas» y cada partida de práctica dice «Práctica» (ES/EN/RU). También se sacó el ◆ del nombre del rival al buscar partida y en su ficha (index.html).
- **Archivos:** liga-competitiva.js, i18n-ru-menu.js, index.html, sw.js.

### 21/12/2026 — v1473 Comunidad sin los ◆
- **Qué pidió Gonzalo:** sacar los puntos (◆) de la lista de Jugadores en Comunidad.
- **Qué se hizo:** `renderPlayers()` ya no agrega el `.cm-rival-mark` ◆ a los rivales automáticos, y el texto de arriba quedó «Jugadores que aceptaron participar y rivales para jugar.» (ES/EN/RU, sin «◆ Rival automático»).
- **Archivos:** index.html, i18n-ru-menu.js, sw.js.

### 21/12/2026 — v1472 Pool: la compu piensa el tiro
- **Qué pidió Gonzalo:** una vez la compu tiró para abajo a la nada con todas las bolas arriba; que analice dónde tira, como en Plato.
- **Qué se hizo:** `tiroPensado()` toma los 6 mejores tiros de `mejorTiro()` más 2 «tocar» directos, los prueba con la misma física en una copia de la mesa (`simular()`, con `SIM=true`: sin sonido, sin tubos) y descarta los que no tocan primero una bola suya, meten la blanca o meten la negra mal. Si no hay tiro, apunta a la bola más cerca (antes era un ángulo al azar). La puntería «humana» (pequeño error) sigue igual, así que no quedó más difícil. Tarda ~0,1 s en la PC.
- **Archivos:** pool.html, pool.js, tele.js, index.html, sw.js.

### 21/12/2026 — v1471 Pool: saque más suave
- **Qué pidió Gonzalo:** «siempre que sacás se meten dos o tres bolas»; que respete la velocidad de Plato.
- **Qué se hizo:** en `romper()` el golpe repartido bajó de `rel*(0.16+0.24*rnd)` a `rel*(0.09+0.15*rnd)`. Medido con 300 saques a fuerza máxima: antes promedio 1,4 bolas (solo 17% sin meter); ahora 0,6 (53% ninguna, 36% una, 11% dos, casi nunca tres). `__pool` expone `armar` y `disparo` para probarlo.
- **Archivos:** pool.html, pool.js, tele.js, index.html, sw.js.

### 21/12/2026 — v1470 Impostor sin la opción Trivia adentro
- **Qué pidió Gonzalo:** como Impostor Trivia ya tiene su propia tarjeta, sacar la Trivia del Impostor normal para que no esté dos veces.
- **Qué se hizo:** `Impostor.abrir()` sin "trivia" va directo al clásico (sin la portada «¿Cómo querés jugar?» ni el botón «← Elegir modalidad»). La tarjeta Impostor Trivia entra a su menú y sus «volver» quedan dentro de la Trivia (`soloTrivia`).
- **Archivos:** impostor.js, index.html, sw.js.

### 21/12/2026 — v1469 Pool: tubos en el cartel final y toque para apuntar
- **Qué pidió Gonzalo:** que el cartel del final muestre los tubos acostados con las bolas (como la foto), y que al tocar una bola o un lugar la línea vaya siempre ahí.
- **Qué se hizo:** `tubosFin()` dibuja los dos tubos (lisas arriba, rayadas abajo, con el nombre del dueño y la negra en el del ganador) en el cartel. Tocar ahora cuenta como toque aunque el dedo se mueva hasta 12 px o dure hasta 0,9 s, y si cae sobre una bola (o casi) apunta al centro de esa bola, aunque esté atrás de la blanca.
- **Archivos:** pool.html, pool.js, tele.js, index.html, sw.js.

### 21/12/2026 — v1468 Pool Bar en Juegos en la tele
- Pedido: «el pool se pueda jugar en Android TV… ves el pool en la tele y tirás y ves lo que tirás en la tv».
- Nuevo juego «Pool Bar» en el menú de la tele (tele.js juegoPoolTV, para todos). El del control juega el Pool de siempre a pantalla completa en su celular (pool.html?tvcel=1: contra la compu, online o con un amigo) y todo se manda a la tele por la sala (acción pool_tv). La tele (pool.html?tvver=1) solo mira: mesa ACOSTADA (blanca a la izquierda, triángulo a la derecha, números derechos), repite cada tiro con la misma física y se corrige con el estado final; cada 3 s le llega la foto completa por si entró tarde. Al terminar muestra «¡Ganó X!»; la revancha se pide desde el celular. Los rayitos no se gastan desde la tele.
- Impostor Trivia ya estaba en la tele (20/12): pregunta y respuestas iguales en la tele y en el celular; no se tocó.
- Probado (Playwright, tele 1920×1080 + celular): 4 tiros, las bolas quedan iguales en el celular y en la tele, final con ganador, 0 errores. Falta probar en una tele Android real.

### 21/12/2026 — v1467 Línea del tiempo: más hechos y líneas largas
- Pedido: «ciento de categorías más y que ocupen casi todo el celular la línea del tiempo, que no sean 4 o 5 por juego».
- Cartas por línea = las que entran en la pantalla: `floor((alto-340)/50)`, mínimo 8, máximo 14; niveles 3–4 suman 1 y el 5 suma 2 (412×892: 11 cartas; 360×740: 8).
- Banco 3: 247 hechos nuevos (ES+EN) agregados AL FINAL de `linea-tiempo-datos.js` (los IDs de duelo viejos no cambian). Temas con id repetido se juntan en pantalla (`temasVista()`): Fútbol 51, Historia 58, Música 32, Tele 31, Inventos 33. Temas nuevos: Internet y tecnología, Videojuegos, Libros y arte, Marcas famosas, Dibujos e historietas. Total 522.
- Duelo/equipo: el «hola» manda `lineaV:3`; con rival v3 se juegan 10 cartas de todo el banco, con rivales viejos 7 (límite 275 o 95). El invitado ahora acepta 5–14 cartas.

### 21/12/2026 — v1466 Tutti «Defendé tu país»: más filas con letra grande
- En el celular de Gonzalo (letra del sistema más grande) la lista seguía mostrando 3 filas. Se compactó: menos espacio entre bloques, «Esta semana…» y la arenga más chicas, y «Cambiar bandera» + «No quiero aparecer» en una sola fila. Probado con letra al 125 %: se ven 7–8 jugadores y entra todo sin deslizar.

### 21/12/2026 — v1465 Pool Bar: velocidad y línea de apunte medidas del video de Plato
- Video de Plato (78 s) medido cuadro a cuadro: el saque mueve bolas ~5,5 s; un tiro medio queda quieto en ~2,5–3 s y no se arrastra al final. El nuestro: tiro medio ~4,4 s con cola lenta larga.
- Roce: `dec = 200 + 0,45·v` (antes `70 + 0,55·v`). Tiro medio ~3,1 s (antes 4,4); a fondo ~4,2 s y casi la misma distancia (~3,6 largos de mesa); los suaves llegan ~25 % menos.
- Línea de apunte como Plato: blanca de 2,4 px con borde oscuro, sale del borde de la blanca y llega al anillo de la bola fantasma (también con borde). Línea de la bola en su color, más finita (2,6 px) y más corta (máx. 95, mínimo 1,6 radios). Línea de desvío de la blanca igual que la principal, desde el borde del anillo.

### 21/12/2026 — v1463 Novedad «💛 ¡Gracias por jugar!» (para todos)
- Mensaje de Gonzalo en la campanita: lo hace una sola persona, ya son más de 800 jugadores registrados (meta 1.000), no todo es competir (juegos colaborativos), errores e ideas por Social ➜ Mensajes, y pedido de reseña en Play Store (botón «⭐ Dejar reseña», target "review"). ES + EN, `siempre:true` (la ven también los que entraron hoy).
- novedades.js: los textos con saltos de línea ahora se muestran en párrafos (white-space:pre-line solo si el texto tiene \n).

### 21/12/2026 — v1462 El Rosco «🌎 Defendé tu país» (opción B: roscos completos + racha)
- Botón «🌎 Defendé tu país» en el menú del Rosco (entre «Jugar nivel» y «Jugá contra un amigo»). Se juega SOLO: cada ROSCO COMPLETO suma +1 (todas las letras respondidas, 80 % o más bien, 12 letras o más) y lleva la 🔥 racha de completos seguidos (si uno no se completa, la racha vuelve a 0; el total no baja).
- Números chicos a pedido de Gonzalo: él primero con ~28 (máximo de los bots + 3); 15 bots de 25 para abajo que suben despacio (1–2 por semana) con racha que cambia cada día.
- Al terminar: línea «🌎 +1 rosco para 🇺🇾 · Total N · 🔥 racha R» en el resultado y también como aviso (la pantalla final del show tapa el panel). «Continuar» vuelve al ranking.
- «Compartir con un amigo»: link `?ext=rosco-rioplatense&def=1&de=NOMBRE` → abre el Rosco y, cuando termina la presentación del show, sale «⚔️ X te invitó» para entrar al ranking.
- Servidor: `public.gya_rosco_pais` (schema `gya_rosco_priv`; mínimo 30 s, 40 por día, dueño del perfil, «Gonzalo» reservado). SQL en el puente: `herramientas/gya-rosco-pais/tabla.sql`. Probado (join/start/corta/completo/otro dispositivo/Gonzalo).

### 21/12/2026 — v1461 Palabra Secreta «🌎 Defendé tu país» (misma lógica que Pool y Tutti)
- Botón «🌎 Defendé tu país» arriba de «Jugá contra un amigo». Primera vez: popup para aceptar aparecer con bandera y nombre. Ranking mundial con 15 bots (banderas variadas, suben cada día) y Gonzalo siempre primero; +100 por DUELO GANADO.
- «Jugar y sumar puntos» = duelo contra rival online (bot de Duelo); «Compartir y jugar con un amigo» = crea la sala del duelo y el link lleva `&def=1` (texto «te desafía a defender su país»). El invitado ve «⚔️ X te desafió», acepta y entra directo a la sala.
- Servidor: `public.gya_ps_pais` (schema `gya_ps_priv`, copia blindada de Pool; mínimo 15 s, 40 por día, un ganador por partida). SQL en el puente: `herramientas/gya-ps-pais/tabla.sql`. El anfitrión manda el id de la partida dentro de la ronda (`dm`).
- Arreglo de paso: los links `?duelo=palabra&sala=…` no tocaban el botón del duelo (el texto ya no decía «con un amigo»); ahora apuntan a `#psDuelo`.

### 21/12/2026 — v1460 Tutti «Defendé tu país»: entra todo en la pantalla
- Título más chico, «Tocá a un jugador…» pasó abajo de la lista, y la lista ocupa el espacio que sobra (mínimo 150px). En 412px entra todo sin deslizar.

### 21/12/2026 — v1459 Tutti «Defendé tu país»: lista como la del Pool
- La lista del ranking se achicaba a 3 filas y saltaba a la fila propia. Ahora mide hasta 42vh (como Pool), muestra ~8 filas y arranca arriba (sin scrollIntoView).

### 21/12/2026 — v1458 Pool Bar: «🌎 Defendé tu país» (misma lógica que Tutti)
- Pedido de Gonzalo: lo mismo que Tutti en el pool, con otros bots y banderas variadas; puntos solo por partida ganada.
- Servidor (Supabase, blindado como Tutti): esquema privado `gya_pool_priv` (players, matches, entries) + `public.gya_pool_pais(op,p)`: top / join / start / finish. +100 solo al GANAR; una partida a la vez (20 s entre partidas), mínimo 60 s de juego, 40 por día, un solo ganador por partida, dueño del perfil verificado, «Gonzalo» reservado. Copia: chatgpt-claude-puente/herramientas/gya-pool-pais/tabla.sql. Probado (corta → invalida, repetida → ya, otro dispositivo → rechazado, Gonzalo → reservado, larga ganada → +100); pruebas con rollback.
- pool.html: botón «🌎 Defendé tu país» en el menú → opt-in (bandera + nombre) → ranking (15 bots nuevos: Santi_Tacuarembó UY, Lu.Córdoba AR, Kevin_Quito EC, Dani.Caracas VE, Joaco8Bola UY, Rodri_Rosario AR, Paola.Cusco PE, Mateo_Valpo CL, Ximena.GDL MX, Brayan_Barranquilla CO, Lucía_Madrid ES, Thiago.SP BR, Andre_LaPaz BO, Majo.SanJosé CR, Fede_Encarnación PY; suben por día, múltiplos de 100) + jugadores reales + vos; Gonzalo siempre primero. «Jugar y sumar puntos» (rival online, gasta ⚡), «Compartir y jugar con un amigo» (espera en la mesa con «Ingresando…», link ?pool=SALA&de=…&def=1; el invitado ve «⚔️ X te desafió», acepta y entra), arenga, «Cambiar bandera» (explica que se cambia en el inicio), «No quiero aparecer». Al final de la partida: «🌎 +100 para 🇺🇾 · Total N». localStorage gya_pool_pais.

### 21/12/2026 — v1457 Pool Bar: «Volver a Extensiones» + invitar por WhatsApp sin sala
- Pedido de Gonzalo: faltaba «Volver a Extensiones» en el menú del pool; y al invitar por WhatsApp, como en Tutti: quedar en la mesa y que el avatar del otro diga «Ingresando…».
- Cómo (pool.html): botón `#mExt` (usa el mismo ← de arriba). «Invitar por WhatsApp» (con un amigo) llama `esperarEnMesa()`: crea la sala y manda el link igual que antes, pero sin la pantalla del código: se ve la mesa, el rival con «?» y «Ingresando…» (sin «en línea») y un cartel abajo «⏳ Esperando que tu amigo toque el link…» con «Volver a mandar» y «Cancelar». Cuando entra, arranca solo (empezarOnline). «Crear sala» y «Entrar con código» siguen igual; 2 vs 2 no cambió. `window.__pool.recibir` expuesto para pruebas.

### 21/12/2026 — v1456 Defendé tu país con un amigo: sin «sala», avatares frente a frente
- Pedido de Gonzalo: que no se vea lo de sala/código; el que invita queda esperando y el avatar del otro dice «Ingresando…».
- Cómo: `lobbyVs()`/`pintarVs()` en tutti-frutti.js (on.defVs, solo en las salas creadas con «Compartir y jugar con un amigo» y en el invitado que llega por ?def=1). Vos (avatar, nombre, bandera) VS ❔ «Ingresando…»; al entrar el amigo se ve su avatar y bandera («hola» ahora manda av y pais), «¡Entró X! Arranca en 3…» y empieza solo (nuevaRonda). Botones: «Volver a mandar el link» y «Cancelar». Las salas comunes de Tutti siguen igual.

### 21/12/2026 — v1455 Defendé tu país: «📲 Compartir y jugar con un amigo»
- Pedido de Gonzalo: botón para compartir desde Defendé tu país; el invitado se registra, acepta Defendé tu país y juega directo contra el que lo invitó.
- Cómo: botón verde en el ranking → crea una sala con on.defensa y abre WhatsApp con «¡Te desafío en Tutti Frutti! 🌎 …» + link `?tutti=SALA&de=NOMBRE&def=1`. extensiones.js guarda `window.gyaTuttiDef` (def=1); el link espera a que tenga perfil (si es nuevo, se registra primero). Al abrir: popup «⚔️ <nombre> te desafió» (el opt-in de siempre); «Sí, quiero estar» lo anota (join) y entra a la sala; «Ahora no» entra igual pero no suma. Si ya estaba anotado entra directo. La sala muestra «🌎 Defendé tu país: esta partida suma para el ranking».
- tele.js: el popup diario de inicio ya no sale con links de invitación (?tutti=, ?ext=, ?def=…) ni con una extensión abierta (tapaba el desafío).
- Probado con Playwright (link, popup del invitado, anotado en el ranking). La conexión real de la sala no se pudo probar desde el sandbox (brokers bloqueados).

### 21/12/2026 — v1454 Banderas en «Ver el avance de los jugadores» + texto en Defendé tu país
- Pedido de Gonzalo (lo había dicho varias veces): en Social → Ver el avance, los jugadores de Ecuador/Perú no mostraban su bandera.
- Causa REAL: el disparador de Supabase `gya_profile_priv.sanitize_profile` (sobre gya_ranking) solo deja pasar una lista fija de claves de localStorage y `gya_pais_origen` NO estaba: el servidor la borraba siempre, para todos. El cliente la mandaba bien. Arreglado: agregada a la lista (solo si es 2 letras A-Z). Copia en chatgpt-claude-puente/herramientas/gya-perfil/sanitize_profile.sql.
- Relleno: a los que están en Defendé tu país se les cargó el país desde gya_tutti_priv.players (Esneider CO, Jarumy PE, Lía Silva VE, Guada_ AR, Leila AR). Los demás aparecen con su bandera la próxima vez que abran el juego.
- ⚠️ Si se agrega otra clave al respaldo público de Social, también hay que sumarla en sanitize_profile.
- Defendé tu país: arriba de «Cambiar bandera», «📣 ¡Compartilo con tus amigos y jugá más partidas para sumar más puntos! Defiendan su país 🌎» (ES/EN/RU).

### 21/12/2026 — v1453 Novedad «¡Nuevo en Tutti Frutti: Defendé tu país!»
- Pedido de Gonzalo: mandar a todos la novedad. Entrada `2026-12-21-defende-tu-pais` en `localNews` de novedades.js (ES/EN), botón al juego Tutti Frutti.

### 21/12/2026 — v1452 Aviso «¡Hay versión nueva!» (Android v21) + ranking Tutti con 0 puntos
- Pedido: Play aprobó la v21 (anuncios corregidos); avisar a todos los Android al entrar o al terminar la partida. Texto elegido por Gonzalo (opción 1): «Ya está en Play Store la última versión de Girá y Adiviná. Actualizala para tener la app al día.» (ES/EN/RU) + lista «🎱 Nuevo: Pool Bar» y «🌎 Tutti Frutti: Defendé tu país» (Gonzalo: no poner «más rápido y mejor», no es cierto).
- Cómo: script `#gya-actualizar-v21` al final de index.html. Solo en la app (referrer android-app:// o canal de anuncios), espera a que esté en el inicio libre (si juega, sale al volver). Una vez por sesión hasta que toque «Actualizar ahora» (gya_actualizo_v21). La web NO distingue la 20 de la 21 (mismo canal), por eso a los que ya tienen la 21 también les sale hasta que tocan Actualizar. Probar: ?probarActualizar=1.
- Ranking Defendé tu país: el servidor ya muestra también a los anotados con 0 puntos (para poder invitarlos).

### 21/12/2026 — v1451 Defendé tu país: Gonzalo siempre primero
- Pedido: que Gonzalo aparezca primero en el ranking de Tutti Frutti.
- Cambio: el servidor (`gya_tutti_pais` op `top`) siempre devuelve a «gonzalo» aunque tenga 0 puntos; el cliente (`defLista` en tutti-frutti.js) le pone los puntos del primero + 137 a 203 (varía por día). Lo ven todos.
- Jugadores reales al 21/12: Esneider CO 270, Jarumy PE 70, Guada_ AR, Lía Silva VE, Leila AR (0).

### 21/12/2026 — v1450 Nota nueva (tarea programada): «Tutti Frutti, Basta o Stop: cómo se juega y consejos para ganar»
- scripts/adsense/notas.py (slug tutti-frutti-basta-stop-como-se-juega, ~700 palabras, enlaces a Tutti Frutti, Palabra Secreta y Sopa Fugaz); gen.py ok.
- ⚠️ Para las próximas notas: gen.py también regenera contacto.html y sobre-nosotros.html y les BORRA el arreglo de modo oscuro de Samsung (`gya-dark-propio`, 17/12). No subir esos dos archivos: `git restore contacto.html sobre-nosotros.html` antes del commit.

### 21/12/2026 — v1449 Barras de Chrome que se esconden al deslizar (PRUEBA solo «Gonzalo»)
- La pantalla completa al primer toque (v1447) no era lo que quería: Gonzalo quiere lo de Ovación/El País (al deslizar hacia abajo Chrome esconde sus barras). Chrome solo deja pantalla completa con un toque, nunca deslizando, y lo de El País es Chrome mismo: esconde las barras al deslizar la página SOLO si la página es más larga que la pantalla + las barras. El inicio era apenas más largo (≈40 px), por eso nunca pasaba.
- Se sacó el script de pantalla completa. Nuevo: `<style id="barras-chrome-20261221">` + script: en el navegador de Android (no app, no instalada, no iPhone, no PC) y solo con esGonzalo(), html.gya-barras-chrome → #setup con 170 px de aire abajo. No toca el deslizado (ni overflow ni touch). Falta que Gonzalo confirme en su celular; para todos: sacar la condición esGonzalo().

### 21/12/2026 — v1448 Pool Bar con anuncios (como Tutti Frutti)
- Gonzalo preguntó si las partidas con amigos muestran anuncios. Tutti sí (GYAAds.complete al final de cada partida, con o sin amigos); el Pool NUNCA mostraba. Ahora terminarLocal() de pool.html llama parent.GYAAds.complete("pool-uruguayo",st) en todos los modos (compu, amigos, 2 vs 2). Cuenta como 2 partidas (como Tutti/Rosco/Puzzle): anuncio al terminar cada partida, respetando los 3 min entre anuncios. Solo en la app de Android (en el navegador GYAAds es un stub).
- Música del pool callada durante el anuncio: window.GyaAdAudioGate en pool.html. window.__pool expone terminarLocal (para pruebas). pool.html?v=27, gya-ads-live.js?v=pool1448.
- Los rayitos siguen igual: con amigos no gastan ⚡, pero sí ven anuncios.

### 21/12/2026 — v1447 Pantalla completa al primer toque (PRUEBA solo «Gonzalo»)
- Gonzalo mostró El País en Chrome: al deslizar se esconden las barras. Eso lo hace Chrome solo cuando se desliza la página entera; el juego no lo hace porque el inicio casi no desliza y Extensiones desliza dentro de su recuadro. Hacerlo igual tocaría el deslizado (regla: no se toca), así que se eligió la opción 2.
- `<script id="pantalla-completa-cel-20261221">` al final de index.html: en el navegador de un Android (no app Play, no instalada, no iPhone, no PC), el primer toque (click pasivo, captura) pide requestFullscreen({navigationUI:"hide"}). Si sale con «atrás», vuelve al siguiente toque pasados 3 s. Solo con esGonzalo(). Para todos: cambiar `habilitado()` cuando él lo apruebe.

### 21/12/2026 — v1446 Pool Bar con rayitos ⚡ y alineado con los otros juegos
- Pedido de Gonzalo: «ponele rayitos al pool y alineá con los otros juegos». "pool-uruguayo" entra en Fichas.JUEGOS (3 ⚡, +1 cada 30 min, recarga 🪙 400; Gonzalo infinito). En pool.html, conFicha() gasta 1 al empezar «Jugar online» 1 vs 1 (buscarRival) y «2 vs 2 contra la compu» (buscarDobles), también en «Otra partida»; las salas con amigos (WhatsApp/código, 2 vs 2 con amigo) no gastan, como Tutti Frutti. El cartel «Te quedaste sin energía» sale arriba del pool.
- La tarjeta del lobby ahora tiene etiquetas «🤝 Equipo» y «⚔️ Vs amigo» (MODOS_JUEGO) y la fila de ⚡, igual que Tutti/Palabra Secreta. pool.html?v=26, extensiones.js?v=pool1446.

### 21/12/2026 — v1445 Defendé tu país: categorías de la semana, 60 s y +50 al ganador
- Pedido de Gonzalo (para que no haya trampa, «es mundial»): todos juegan con las mismas 6 categorías, que cambian cada semana (lunes, hora de Uruguay), y siempre 60 segundos. Las elige el servidor (gya_tutti_priv.semana(): 6 de las 12 ordenadas por md5(categoría+n.º de semana)); el jugador no puede elegirlas. Op nueva 'semana' para mostrarlas en el ranking («📅 Esta semana, para todos: …»). 'start' devuelve cats y tiempo y el juego los usa.
- Puntos: suman los dos (cada uno lo que valen sus palabras) y el que gana la partida suma +50 (uno solo por partida, lo controla el servidor). Tope por partida: 3 rondas × 6 × 20 + 50 = 410 (probado: mandó 99.999 con 12 categorías → 410).
- Semana 1 (21/12): Marca · Comida · Película o serie · Famoso · Color · Animal.

### 21/12/2026 — v1444 Defendé tu país: rivales difíciles y «Cambiar bandera» explica
- Pedido de Gonzalo: en Tutti Frutti la bandera NO se cambia. «Cambiar bandera» (en el popup de entrar y en el ranking) abre un aviso (defComoCambiar): «¿Te equivocaste de país cuando te registraste? Cambiala desde el inicio tocando la bandera de al lado de la campanita», con un dibujito de la barra (📺 🔊 🔔 bandera resaltada con 👆 ⚙️). ES/EN/RU.
- Las partidas de «Defendé tu país» son contra rivales del nivel ⚡ Difícil (jugarBots("dificil",…)).

### 21/12/2026 — v1443 «Defendé tu país» BLINDADO + invitaciones entre jugadores
- Pedido de Gonzalo: «hacelo blindado que nadie pueda inflarse» y «entre las personas de defiende tu país pueden invitarse a jugar».
- Servidor (Supabase, aplicado y probado): esquema privado `gya_tutti_priv` (players, matches, entries; anon NO lo puede leer ni escribir) + función `public.gya_tutti_pais(p_op, p)` (ops top/join/start/finish). Fuente: chatgpt-claude-puente/herramientas/gya-tutti-pais/tabla.sql.
  - Dueño del perfil: el mismo de gya_ranking 'usuarios' (cuenta de Google = sha256(uid), o clave del celular claveDispositivoSegura = 'device:'+sha256); perfiles viejos sin dueño: el primero que entra queda dueño. «Gonzalo» solo con la cuenta de Gonzalo.
  - El servidor elige las 3 letras de cada partida; al terminar solo suma hasta 20 por cada palabra que empieza con la letra correcta (2-30 letras), con tope de 20×categorías×rondas; mínimo 15 s por ronda; una sola vez por partida; máx. 40 partidas por día; no se puede empezar otra antes de 20 s.
  - Probado: mandar 99.999 puntos → sumó 120 (lo que valían las palabras); repetir el final → rechazado; otro celular con el mismo nombre → bloqueado; «Gonzalo» → bloqueado; leer la tabla privada con la clave pública → error.
- Juego (tutti-frutti.js): defRpc → supa.rpc("gya_tutti_pais"). nuevaRonda pide la partida al servidor antes de la 1.ª ronda (y en cada revancha) y usa sus letras; el mensaje "ronda" lleva dm (id) y los invitados anotados en el ranking se suman a la misma partida. Si no hay conexión la partida se juega igual pero no suma (aviso).
- Invitar: en el ranking, los jugadores reales tienen ⚔️; tocar uno → «Invitar a jugar» → invEnviarJuego(apodo,"tutti") con la sala marcada como de Defendé (suma para los dos). Los 15 virtuales no se pueden invitar.
- Herramienta nueva para Claude: workflow `gya-sql.yml` del puente corre `herramientas/gya-sql/ejecutar.sql` en Supabase al hacer push (usa SUPABASE_ACCESS_TOKEN, vence ~14/01/2027) y muestra el resultado en el log (gh api …/actions/jobs/<id>/logs).

### 21/12/2026 — v1442 Tutti Frutti: «🌎 Defendé tu país» (ranking mundial)
- Qué: botón nuevo abajo de «Jugar online». La primera vez pregunta si querés aparecer con tu bandera (gya_pais_origen, se puede cambiar ahí) y tu nombre. Pantalla de ranking (top 30 + tu puesto) con «Jugar y sumar puntos» (partida online normal contra rivales virtuales, al mejor de 3), «Cambiar bandera» y «No quiero aparecer». Al terminar suma tus puntos y muestra «Puesto #N del mundo».
- Ranking para siempre (no se reinicia). Solo suman las partidas de «Defendé tu país». 15 jugadores virtuales fijos (Fabri_Paysandú, Tomi_ARG, Valen_Medellín… de UY/AR/CO/CL/PY/PE/MX) que suben puntos distintos cada día (base + promedio diario + extra del día, nunca bajan; día 1 = 21/12/2026).
- (Viejo: v1442 guardaba en gya_ranking grupo "tutti_pais"; desde v1443 ya no, ver la entrada blindada.)
- Pendiente por pedido de Gonzalo: la tabla por países (suma de cada país) todavía NO.
- Probado: celular 412 y PC 1366 (Supabase simulado: aparecen reales, se ocultan los que salieron, se sube la fila). Desde el sandbox no se llega al Supabase real.

### 21/12/2026 — v1441 Inicio en PC con pantalla grande
- Gonzalo (captura 1920×1080): el inicio quedaba chiquito y con huecos enormes porque se estiraba al alto (align-content:space-between). En pantallas ≥1500×850 con mouse: ancho hasta 1600px, todo junto en el centro (align-content:center), botones/letras/íconos más grandes y la barra de arriba + la fila de juegos del día (#juegosDia) con zoom 1.22. Probado en 2560×1440, 1920×1080, 1600×900 (sin scroll) y 1366×768 (igual que antes). Celular y tablet sin cambios.
- Barras de Chrome en el celular: una web no puede sacarlas; se juega sin barras instalando la app (Play Store o «Agregar a pantalla principal»). Opción pendiente si Gonzalo la pide: botón de pantalla completa (se corta con «atrás»).
### 21/12/2026 — v1440 PC: barra de arriba en dos líneas
- Gonzalo eligió (con captura de prueba) que en PC la barra de arriba vaya en DOS líneas: arriba foto, nombre, lápiz y banderas de idioma; abajo racha, «35647 monedas» (vuelve la palabra), vidas, tele, sonido, campanita, bandera del país y tuerquita. Reemplaza lo de la v1438 (monedas sin palabra). Probado en 1920, 1366 y 1024 (también con el botón «Continuar con Google» de quien no conectó Google); tablet 768 y celular 412 quedan igual.
- «Continuar con Google» (#bGooglePC) ya existía: solo lo ve quien no conectó Google; Gonzalo no lo ve.
### 21/12/2026 — v1439 Inicio en el navegador del celular como en Android
- Gonzalo: en Chrome del celular el inicio salía apretado y sin descripciones en los botones. Causa: la regla del 17/12 para pantallas bajas (≤700 px de alto) se activaba por la barra del navegador. Ahora esa regla solo aplica en la app instalada (display-mode standalone/fullscreen); en el navegador se ve como en Android, con descripciones y separado, y se desliza un poco para ver la fila de Ruleta/Ranking/Objetivos/Logros. No se tocó nada del deslizado.
### 21/12/2026 — v1438 Barra de arriba en PC y tablet
- Pedido de Gonzalo («fijate que esté bien en la PC, nunca podés romper»). Con la v1437, en PC (1366/1920) la fila de racha/monedas se corría y tapaba la bandera rusa; en tablet (768) la campanita ya se salía de la tarjeta desde antes. Arreglo: en PC «monedas» va sin la palabra (🪙 2050, como en el celular); en 481–959 px la fila baja de línea dentro de la tarjeta; si al nombre le queda un pedacito ilegible no se muestra (ResizeObserver), como antes en PC. Comparado con capturas antes/después en 1920, 1366, 1024, 768 y 412.
- ⚠️ Regla: todo cambio en la barra de arriba del inicio se prueba en celular (412 y 360), tablet (768/1024) y PC (1366/1920) antes de publicar.
### 21/12/2026 — v1437 Bandera del país al lado de la campanita
- Pedido de Gonzalo: botón #bPaisOrigen con la bandera del país que puso al registrarse (gya_pais_origen; si no hay, UY/AR según el mapa). Al tocarlo abre #capaPaisOrigen (favoritos, buscador y «Ver más países» por región, ES/EN/RU) para cambiarlo por si se equivocó. Guarda gya_pais_origen y dispara la sincronización del respaldo, así en Social (avance de jugadores) se ve el país nuevo. No cambia gya_pais (el mapa que recorre) ni el idioma. Gonzalo dijo que después explica para qué lo quiere en Social.
- En celulares de ≤380 px se achicó un poco el relleno de las pastillas (racha/monedas/vidas) para que la fila siga entrando en una línea con el botón nuevo (probado en 412 y 360 con 35647 monedas, ∞ y botón de tele).
- Además se comprobó que el nombre largo ya se recortaba con «…» antes de las banderas del idioma sin tocar nada (lo de la v1435 no hacía falta y rompió el inicio; ver v1436).
### 21/12/2026 — v1436 Arreglo urgente del inicio
- El CSS de la v1435 (min-width:0 en .perfil-chip) rompió la tarjeta de arriba: el chip del perfil se achicó y las banderas quedaron encima de monedas/vidas (captura de Gonzalo). Se sacó ese CSS: vuelve exactamente a como estaba. ⚠️ No tocar el ancho mínimo del .perfil-chip.
### 21/12/2026 — v1435 Nombre del perfil recortado arriba
- Regla de Gonzalo: el nombre puede ser tan largo como quieran, pero en la tarjeta de arriba del inicio nunca toca las banderas del idioma: se recorta con «…» según el espacio que haya (antes era un ancho fijo de 150 px). En el resto del juego el nombre se ve completo. CSS en index.html junto a `.setup-topbar #perfilNombreTxt`.
### 21/12/2026 — v1434 Pool Bar: efecto del dedo estilo tiza
- Gonzalo aprobó el efecto (video de prueba): cuando a alguien le toca y la blanca quedó mamando, aparece un círculo con borde dorado (como el de la tiza, #dedoFx) con la bola real pegada (número y color), anillo rojo, el dedo baja, chispas, la blanca se corre y aparece la medida «1 dedo»; abajo «¡Bola mamando!» (ES/EN/RU). Dura 2,6 s; la blanca en la mesa se corre al mismo tiempo. Se sacó el dedo dibujado sobre la mesa de la v1433.
### 21/12/2026 — v1433 Pool Bar: bola mamando
- Pedido de Gonzalo: si la blanca queda pegada a una bola que no es tuya (del rival, o la negra antes de tiempo), aparece un dedo entre las dos y la blanca se separa el ancho de un dedo (0,6 radios) con un cartel «¡Mamando! Se separa un dedo» (ES/EN/RU). Pegada a una tuya: no pasa nada. Online: lo calcula el celular que tiró y manda el dedo en el estado, así el otro también lo ve. No se puede tirar mientras está el dedo (≈1,5 s). Regla agregada al menú.
### 21/12/2026 — v1432 Pool Bar: el saque define lisas/rayadas
- Pedido de Gonzalo: si en el saque metés dos lisas, ya sos lisas (antes la mesa quedaba abierta hasta la próxima bola). Se define por la primera bola que entra, también en el saque; si en el saque además entra una del otro grupo, es falta y el rival tiene dos tiros. Reglas del menú actualizadas en ES/EN/RU.
### 21/12/2026 — v1431 Pool Bar: 2 vs 2 + bolas del saque en el tubo
- Nuevo botón 🤝 2 vs 2: «Con un amigo contra 2 rivales» (sala por link, los 2 bots los maneja el celular del anfitrión), «Crear sala 2 vs 2» y «Con un compañero online» (vos + bot contra 2 bots). Turnos rotan Jugador A1 → B1 → A2 → B2; arriba se ven los dos avatares de cada pareja y se ilumina el que tira. Si el amigo se va, lo reemplaza la compu.
- Arreglo: las bolas metidas con la mesa abierta (ej. en el saque) ahora caen al tubo de quien las metió al instante; antes recién aparecían cuando se definían lisas/rayadas.
### 21/12/2026 — v1430 Pool Bar: blanca adentro tirando a la negra = perdés
- Regla de Gonzalo: si ya estás en la negra (no te quedan bolas tuyas) y embocás la blanca, perdés la partida (mensaje «X metió la blanca tirando a la negra», ES/EN/RU). Reglas del menú actualizadas; también se corrigió la del triángulo (ahora se acomoda solo). Gonzalo miró reglamentos oficiales (CASI, Panamericano): son de torneo (blanca en mano, se canta), no del pool de bar; seguimos con las reglas de bar.

### 21/12/2026 — v1429 Pool Bar: la blanca en su punto fijo
- Gonzalo (con foto de una mesa de bar): la blanca sale siempre de su punto fijo, enfrente de la punta del triángulo, y no se mueve; en el saque y cuando vuelve después de embocarla (si hay una bola encima, se corre por la línea del medio al lugar libre más cercano). st.colocar queda siempre en false. Reglas en ES/EN/RU actualizadas. Online no encontré regla del pool de bar uruguayo (los reglamentos oficiales dejan ponerla detrás de la raya): «por ahora» así, puede cambiar.

### 21/12/2026 — v1428 Pool Bar: blanca por el tubo y «2 tiros»
- Al embocar la blanca, rueda por todo el tubo del que tiró (con el sonido del tubo) y desaparece por abajo; después vuelve a la mesa remarcada (aro dorado que late) con un cartel «2 TIROS» (ES/EN/RU). El cartel sale en cualquier falta mientras queden los dos tiros.
- Regla de Gonzalo: los dos tiros son dos oportunidades para embocar; si metés una, se terminan los dos tiros y seguís normal (antes el segundo se guardaba). Reglas del menú actualizadas en los 3 idiomas.

### 21/12/2026 — v1427 Pool Bar: sonidos de verdad + la compu juega a la banda
- Sonidos que eligió Gonzalo en Pixabay (freesound_community «ball bounce» y «rolling ball wood floor», Alex_Jauk «billiard hole 2» y «billiard sound 02»), recortados en assets/pool/sfx-choque/ruptura/tronera/tubo.mp3 y tocados con Web Audio: choque de bolas y taco (volumen según la fuerza, tono un poco distinto cada vez), banda (el mismo choque más grave), ruptura en el saque, tronera al embocar y la bola rodando por el tubo. Si no cargan, suenan los pitidos de antes.
- La compu (mejorTiro) ahora tiene tres tiros: directo, a la banda (la bola rebota y entra; espejo corrido por la goma, que devuelve el 78 %) y por tabla (la blanca rebota y pega). Si no tiene tiro para meter, igual toca una bola suya (directo o por tabla) para no hacer falta. A veces elige el segundo mejor tiro y varía la fuerza, como una persona. Probado en 400 mesas al azar: directo entra 67 %, a la banda 40 %, por tabla 66 %.
- Pixabay bloquea las descargas automáticas del puente (HTTP 403): los sonidos los baja Gonzalo y los manda.

### 21/12/2026 — v1426 Pool Bar: triángulo automático y saque de la compu
- El triángulo ya no se arrastra: es un efecto de comienzo, se acomoda solo para todos («Acomodando el triángulo…», rackAuto; online cada celular lo anima igual y termina en el mismo lugar).
- Bug: en el saque la compu movía la blanca a un lugar al azar y tiraba derecho para arriba, y a veces no tocaba ninguna bola. Ahora deja la blanca donde está y apunta a la bola de adelante del triángulo (error ±0,003 rad). Probado: 6 de 6 saques le pegan. Pedido de Gonzalo.

### 21/12/2026 — v1425 Pool Bar: música
- Música de fondo «Three AM Chalk» (hecha por Gonzalo con Gemini, 2:54, en loop): assets/pool/musica.mp3 (96 kbps, 2 MB, fundido de entrada). Volumen 0,3; botón 🔊/🔇 abajo del ← (se guarda en gya_pool_musica); respeta el sonido general del juego, se pausa al minimizar y se corta al volver.
- Nota: Lyria RealTime (la música por API del puente) fue retirada por Google; Lyria 3.5/4 con la clave gratis da «cuota excedida». La música la sigue haciendo Gonzalo en la app de Gemini.

### 21/12/2026 — v1424 Novedad: nuevo juego Pool Bar
- Novedad local para todos (novedades.js, id 2026-12-21-pool-bar, 🎱 «¡Nuevo juego para todos: Pool Bar!») en ES/EN/RU (ruso en i18n-ru-menu.js), botón «▶ Jugar ahora» que abre Pool Bar. Pedido de Gonzalo.

### 21/12/2026 — v1423 Pool Bar: compartir resultado
- Al terminar la partida, botón «📲 Compartir resultado» (ES/EN/RU). Arma una imagen 1080×1350 dibujada a mano en canvas (nunca rota): «🏆 Victoria de X contra Y», avatares y marcador de bolas metidas, y los tubos acostados con las bolas en el orden en que entraron: arriba el de las lisas, abajo el de las rayadas (con el nombre de quien las tenía; la negra va al tubo del ganador). Comparte con navigator.share (archivo + texto con link) y si no se puede, la descarga.

### 21/12/2026 — v1422 Pool Bar para todos: niveles, resultado e idiomas
- **Publicado para todos** (sin `soloGonzalo` ni insignia de prueba), sigue primero en «🔥 Más populares». En la lista: «Mejor: N victorias».
- **Niveles** (pedido de Gonzalo): solo cuentan victorias, todas las partidas son igual de difíciles (bot medio-difícil: error de puntería ±0,016 rad). Nivel = victorias + 1 (`gya_pool.ganadas`). Se ve una estrellita con el nivel en el avatar de cada uno (el rival online del bot tiene un nivel parecido al tuyo; con un amigo cada mensaje lleva `nv`). En el menú: «⭐ Nivel X · N victorias»; al ganar: «¡Pasaste el nivel X! Ahora sos nivel X+1».
- **Resultado** al terminar: «🏆 Victoria de A contra B», marcador de bolas metidas (la negra suma 1 al ganador) y el motivo.
- **Idiomas**: todo pool.html en ES/EN/RU con `T(es,en,ru)` (idioma de la página madre: `GYA_RU`/`GyaRuMenuActive` → ruso, `GYA_IDIOMA==="en"` → inglés). Los avisos del online viajan como clave + nombres (`mk`) y cada celular los muestra en su idioma. Chat rápido y respuestas del bot también en los tres. Descripción del lobby en i18n.js y i18n-ru-juegos.js.

### 21/12/2026 — v1421 Pool Bar: meter una bola del otro es falta
- Regla de Gonzalo: si ya hay grupos y metés una bola del otro (aunque también metas una tuya, en cualquier orden), es **falta**: dos tiros para el rival; la del otro queda adentro. No aplica en el tiro que define los grupos. Agregada a Reglas.
- Los botones ⟲ ⟳ (girar el taco de a poquito) ahora dicen «APUNTE FINO» arriba, como en Plato, y están explicados en Reglas.

### 21/12/2026 — v1420 Pool Bar: saque que desarma y taco que gira
- Gonzalo no quiso lo de v1418 (agarrar el taco y tirarlo para atrás): **sacado**. Arrastrar sobre el taco vuelve a girarlo; la fuerza es solo con la barra de la izquierda. La barra ahora tiene una zona de toque invisible más ancha (llega hasta la madera) para que el dedo no caiga en la mesa y gire el taco sin querer.
- Saque: con choques "perfectos" el triángulo quedaba casi entero (péndulo de Newton). Ahora, al primer choque del saque, el golpe se reparte hacia afuera según la fuerza (`romper()`), con azar fijo por tiro (sale de ángulo y fuerza) para que los dos celulares del online vean lo mismo. Saque fuerte: bolas por toda la mesa y a veces entra alguna; saque flojo: se abre poco.

### 21/12/2026 — v1419 Pool Bar: línea de tiro como Plato
- Comparado con el video de Plato que mandó Gonzalo: la línea que sale de la bola apuntada va en el color de esa bola y su largo depende del roce (de lleno = larga, finito = corta) y de la distancia (más lejos = más corta, así es más difícil). La línea de la blanca (hacia dónde se desvía) crece cuanto más finito es el roce. Si apuntás a una bola que no es tuya (o a la negra antes de tiempo) sale un ⊘ rojo y no se muestra la línea de la bola.

### 21/12/2026 — v1418 Pool Bar: tirar el taco para atrás
- Gonzalo (video): al querer tirar el taco para atrás, el taco giraba. Ahora, si el dedo agarra el taco (detrás de la blanca, cerca de su línea), arrastrar para atrás carga la fuerza (se ve en la barra y el taco se echa atrás) y al soltar tira; ese gesto nunca gira el taco. Si lo devolvés a cero, no tira. Girar sigue siendo arrastrar en cualquier otro lado de la mesa.

### 21/12/2026 — v1417 Pool Bar: tubo y visor
- Los redondeles de los costados ahora son un **tubo de vidrio** por jugador: cada bola de su grupo que entra cae desde arriba del tubo, rueda hasta el fondo (rebotito y «toc») y se apila. Las que entran antes de que haya grupos caen al tubo cuando se definen.
- Botón **👁 visor** (arriba de las flechas finas): saca o vuelve a poner la línea de tiro (línea, bola fantasma y desvío). Cada jugador elige; se guarda en `gya_pool_visor`. Agregado a las Reglas.

### 21/12/2026 — v1416 Pool Bar: tiza, chat y reglas
- El juego se llama **Pool Bar** (id interno sigue `pool-uruguayo`). El menú tiene «📜 Reglas» con todas las reglas.
- Botón **Tiza** (abajo de las flechas finas): animación en primer plano del cubo azul frotando la punta del taco, polvo azul y sonido de raspado; la punta del taco pasa de gris a azul. Cada tiro gasta tiza (4 tiros); sin tiza, en tiros fuertes el taco puede **pifiar** (desvío chico) y el botón titila. El rival ve la animación (mensaje `tiza`); el bot a veces da tiza antes de tirar.
- **Chat** (💬 arriba a la derecha, con globito de no leídos): frases rápidas y texto libre; los mensajes salen en burbuja bajo el jugador. Con un amigo va por la sala (mensaje `chat`); el rival online (bot) contesta a veces con frases rioplatenses.

### 21/12/2026 — v1415 Pool: triángulo y puntas según la fuerza
- Triángulo: al empezar, el que NO saca acomoda el triángulo de madera arrastrándolo hasta que la negra queda sobre su punto (punto marcado que titila; también hay punto de la blanca). Cerca del punto encaja solo, suena y el triángulo se levanta. Si lo arma el rival online (bot), se ve cómo lo mueve; con un amigo se ve en vivo («rack» / «rackOk»).
- Puntas: las de esquina se cierran un poco hacia adentro; rebote de la punta según la velocidad (despacio la goma frena y cae, fuerte rebota y se puede ir) y una bola rápida tiene que entrar más hondo para caer; una lenta que queda colgando del borde cae. Probado con barridos de puntería y fuerza: cerca de la punta a veces entra y a veces sale según la fuerza.

### 21/12/2026 — v1414 Pool online
- Qué (pedido de Gonzalo: sacar «2 jugadores mismo celular», jugar contra un rival): menú con «🌐 Jugar online» (rival bot con nombre y avatar que cambian, de `rivalOnlineFalso()` del index; busca rival 2-3 s, apunta y tira animado como una persona) y «👥 Jugar con un amigo»: 📲 Invitar por WhatsApp, Crear sala (código de 4 letras) o Entrar con código.
- Cómo funciona: `MultiBroker` (tema `gyapool/<código>`). El que crea la sala es el anfitrión (arma la mesa y manda «inicio»); el que tira manda «tiro» (ángulo, fuerza, blanca), los dos simulan igual (paso fijo 1/480 s) y al final el que tiró manda «estado» (bolas + reglas) y el otro se acomoda a eso. También «apunta» (el rival ve moverse el taco), «tronera», «revancha», «chau» (si el otro se va, ganás).
- Link `?pool=XXXX&de=<nombre>` (extensiones.js): entra directo a la sala. (Hasta v1421 era solo de Gonzalo en la lista y el link dejaba entrar con `window.gyaPoolInvitado`; desde v1422 está para todos.)
- Cada uno se ve a la izquierda. Probado con dos celulares simulados: 14 tiros seguidos, las dos mesas iguales; link de invitación abre la sala en el celu de la invitada; sin link ella no ve el pool.

### 21/12/2026 — v1413 Pool: puntas de las troneras
- Qué: antes en la boca de la tronera no había rebote (entraba o la metía igual). Ahora las bandas son segmentos (`BANDAS`) con las "puntas" de goma: boca de esquina ≈ 2 bolas, las del medio más exigentes de costado; si apuntás torcido pega en la punta y rebota. Probado: recta a la esquina entra, a la punta rebota, recta al medio entra, muy torcida al medio rebota, pegada a la banda entra. La compu ya no intenta tiros imposibles a las del medio.

### 21/12/2026 — v1412 Pool: taco como en Plato y bolas que entran suave
- Qué: (1) al tocar el taco se daba vuelta porque apuntaba hacia el dedo. Ahora se gira arrastrando (relativo, como Plato; cerca de la blanca gira más lento); tocar sin arrastrar una bola o un punto delante de la blanca apunta ahí, tocar el taco no hace nada. (2) la bola desaparecía de golpe: ahora se desliza al centro de la tronera, se achica y se oscurece (~0,2–0,3 s).

### 21/12/2026 — v1411 Cartel amarillo vuelve a salir con cada versión nueva
- Qué: si Gonzalo cerraba el cartel con ✕, quedaba oculto mientras siguiera cargada esa versión aunque se publicara otra. Ahora, al detectar una revisión publicada distinta, el cartel vuelve a aparecer en el inicio con «↻ Aplicar actualización».

### 21/12/2026 — v1410 Pool primero en Más populares
- Qué: Gonzalo no lo encontraba (quedaba al final de Desafíos). Ahora es el primero de "🔥 Más populares"; como tiene soloGonzalo, los demás no lo ven. Al abrirlo a todos, decidir dónde va.

### 21/12/2026 — v1409 Pool: jugadores pegados a la mesa
- Qué: el "Gonzalo VS Compu" quedaba muy arriba y lejos de la mesa. Ahora encabezado + aviso + mesa van juntos y centrados en la pantalla.

### 21/12/2026 — v1408 Pool: mesa nueva
- Qué: Gonzalo dijo que se veía "muy código" comparado con el pool de Plato. Se rehízo el dibujo: fondo con dibujo, avatares VS arriba, mesa de madera con troneras cromadas y bandas, bolas más grandes con brillo y sombra, taco de madera con punta, marcador de bolas a los costados, aviso flotante y fuerza con un taco que se baja (sin la palabra FUERZA que no entraba).

### 21/12/2026 — v1407 Pool uruguayo de prueba (v1408: solo Gonzalo)
- Qué: juego nuevo `pool.html` (canvas, física propia) abierto en iframe por `pool.js` (como Puzzle). En extensiones.js con `soloGonzalo:true` (v1407 había quedado por error para el perfil «gonzalooo»; Gonzalo aclaró que es solo para él), ícono `logo-pool.svg`. Modos: contra la compu y 2 jugadores en el mismo celular.
- Reglas implementadas (las de la sección PENDIENTE pool uruguayo): lisas/rayadas por la primera metida después del saque; la negra a la tronera de tu última bola (se ilumina, no se canta); tronera compartida → el primero que tira a la negra la elige tocándola y el otro va a la contraria; toda falta = dos tiros al rival (si metés seguís y se guarda el segundo); blanca adentro → el rival la pone detrás de la raya; negra en el saque → se vuelve a armar; negra con falta, antes de tiempo o en otra tronera → perdés.
- (Viejo) Era solo español y solo Gonzalo; desde v1422 está para todos y en ES/EN/RU.

### 21/12/2026 — PENDIENTE (para después): reglas del Pool uruguayo confirmadas por Gonzalo
- Comparado con el billar de Plato (blanca en mano tras falta, negra en cualquier tronera, línea de guía/«apunte fino»/efecto). No hay reglamento uruguayo escrito; estas son las reglas de bar que Gonzalo confirmó:
  1. Lisas 1-7, rayadas 9-15, mesa abierta tras el saque; gana quien mete todas las suyas y después la negra.
  2. La negra va en la MISMA tronera donde entró tu última bola. Si entra en otra tronera, perdés.
  3. Si las dos últimas (de ambos) fueron a la misma tronera, el que tira primero a la negra elige la tronera y el otro va obligatoriamente a la contraria de la elegida.
  4. Falta = dos tiros para el rival: tocar primero una bola que no es tuya, meter la blanca (el rival la pone detrás de la raya del saque), no tocar ninguna bola, tirar una bola fuera de la mesa (la de color vuelve).
  5. Los dos tiros: si metés en el primero seguís normal y el segundo se guarda; si hacés falta, perdés lo que te quedaba y el rival tiene dos tiros (esto último salió de las reglas de pub británicas, Gonzalo lo dio por bueno).
  6. Meter la negra junto con la blanca en el tiro final = perdés.
  7. No se canta: la tronera de la negra se ilumina sola; solo en el caso de tronera compartida el primero toca la que elige (Gonzalo: «dale, anotá»).

### 21/12/2026 — Duelo: 599 famosos y 229 lugares (v1406)
- «Cientos más en las otras categorías». Famosos 34→599 (música rioplatense/latina/mundial, actores, conductores, deportistas no futbolistas, políticos, científicos, artistas, próceres) con `dif` y `mixDeck`. Ciudades turísticas: además de las 64 imágenes propias, `PEOPLE.ciudades` con 229 lugares con foto de es.wikipedia (Uruguay, Argentina, América, Europa, Asia, África); 65% de las veces sale un lugar de Wikipedia («¿QUÉ LUGAR ES?») y cuando se acaban las imágenes propias sigue solo con esos. Se sacaron los que repetían ciudades de las imágenes propias.
- `isImageQuestion` ahora es falso si la pregunta tiene `person`, y la foto/crédito se muestran por `q.person`. Banderas ya tenía 189 países (no hay más) y Videojuegos no se amplía: las portadas no tienen licencia libre.

### 21/12/2026 — Duelo: 717 futbolistas (v1405)
- «Agregá cientos de futbolistas más»: 113→717 (32 dif 1, 340 dif 2, 345 dif 3): Uruguay (históricos y actuales), Argentina, Brasil, Europa, África, Asia, Norte/Centroamérica y el resto de Sudamérica. Títulos de en.wikipedia; la consulta de foto ahora usa `redirects=1` y prueba hasta 6 jugadores antes de caer en una cuenta de matemática (antes eran 3: esa era otra razón de que apareciera Matemática).
- `mixDeck()` arma el mazo mezclando 30% fáciles, 40% medios y 30% difíciles. Sin poder ver las fotos desde el sandbox: si alguno sale con foto rara, pedir captura.

### 21/12/2026 — Duelo de Conocimiento: nombre, desafíos, futbolistas y errores del rival (v1404)
- Gonzalo: le salió Matemática jugando «futbolistas» (venían 4 desafíos marcados por defecto), tenía que escribir su nombre, los futbolistas eran fáciles y el bot erraba con Messi/Cavani sin decir qué contestó.
- Ahora: Jugador 1 viene con el nombre del perfil (`gya_nombre`); los desafíos marcados se recuerdan (`gya_duelo_categorias`); futbolistas 32→113 con `dif` 1/2/3 (fotos desde en.wikipedia, si una no carga pasa a otro); el bot erra con `botError×0,35` en dif 1, ×1 en dif 2 y ×1,5 en dif 3; al errar se muestra y se dice «Sofía dijo «X» · Era Y» (bot, local y online).
- Las fotos de los 81 futbolistas nuevos no se pudieron ver desde el sandbox (Wikipedia bloqueada): si alguno sale sin foto o mal, pedir captura.

### 21/12/2026 — Más palabras en Rosco, Palabra Secreta, Tutti Frutti e Impostor Trivia (v1403)
- Pedido de Gonzalo: «muchas más palabras». Rosco 671→854 definiciones (todas las letras, más en K/Q/U/Y/Z); Palabra Secreta 5 letras 622→925, 6 letras 125→211, 7 letras 88→164; Tutti Frutti +264 respuestas válidas (verduras, marcas uruguayas, famosos rioplatenses, películas/series, nombres); Impostor Trivia 524→650 preguntas (las 16 categorías, sobre todo Historia, Mundiales y Cracks).
- Las listas de Tutti ya eran muy grandes (2800 lugares, 1100 comidas): se agregó solo lo que faltaba. `auditar-palabras.cjs` con 0 errores (ojo: la auditoría trata la Ñ como N). Los tests viejos `rosco-banco-respuestas`/`rosco-rioplatense`/`palabra-secreta` ya fallaban antes por conteos fijos.

### 21/12/2026 — REGLA DE GONZALO: sin créditos en la descripción de YouTube
- «No quiero más que pongas los créditos en la descripción». Las fotos de Wikimedia (CC BY / BY-SA) exigen nombrar al autor: en los videos nuevos los créditos van en letra chica en los últimos segundos del video, nunca en la descripción. Se le avisó del riesgo para los ya publicados sin créditos.
- Video 1 de Palabra Secreta fútbol (6:01): Gonzalo pegó a mano la descripción nueva (estilo del video 2, capítulos, puntajes, link, hashtags) sin créditos. Video 2 (5Xt7j4VEksw): miniatura 16:9 nueva igual a la del 1 con «NIVEL DIFÍCIL · 29 JUGADORES».

### 21/12/2026 — Video de publicidad de Impostor Trivia (sin publicar)
- Pedido: «Siguiendo la publicidad del Tutti, algo parecido de Impostor Trivia… con audio todo».
- `promo/reel-impostor-trivia.html` (mismo motor que reel-tutti.html) + `promo/reel-impostor-trivia.mp3` (voz Charon de Gemini, pedida en el puente `bandeja/para-gemini-voz/tiktok-impostor-trivia-frases-20261221.json`, silencios recortados + música reel-tutti-musica). 34,6 s, 1080×1920, exportado cuadro a cuadro. Guion: ¿Te animás a encontrar al impostor? → 4 opciones, una no pertenece → ¿Cuál no es un club uruguayo? Peñarol, Nacional, Defensor, Boca → ¡Boca! ¡Es argentino! → 15 s y 3 vidas → categorías → solo o sala con 12 amigos → ¿Quién sabe más? → cierre. Duraciones por escena en `?dur=` y marcas en `?m=`.
- Publicado en YouTube (Gonzalo: «Publicalo como video y short»): Short https://www.youtube.com/watch?v=sbrcysprnW8 · video 16:9 (vertical sobre fondo desenfocado, miniatura 1280×720 con la pregunta) https://www.youtube.com/watch?v=F7YlcF9woqQ. Link en la descripción: `?ext=impostor-trivia&utm_source=youtube`. Las etiquetas del puente suman como máx. 500 (largo+3 por etiqueta); un pedido renombrado no se publica (git lo ve como renombre): siempre archivo nuevo.

### 21/12/2026 — Popup de inicio: semana de Impostor Trivia (sw v1402)
- Pedido: «El popup principal que tienen ahora por día se cambia por Impostor Trivia una semana».
- Cambio: tele.js `mostrarRegreso` muestra «Continuá tu racha en Impostor Trivia» (logo con cinta TRIVIA, botón abre la tarjeta `impostor-trivia`) hasta el domingo 27/12/2026 inclusive; `popupInicioHabitual` usa ese popup todos los días de esa semana (no alterna con el de la tele). En inglés/ruso sigue el último jugado. Desde el 28/12 vuelve solo a lo de siempre.

### 21/12/2026 — Impostor Trivia al mismo nivel que los demás (sw v1401)
- Pedido: «Ponele los rayos… mismo nivel todo».
- Cambio: `impostor-trivia` en `Fichas.JUEGOS` (⚡⚡⚡, 1 por partida solo en `iniciarTrivia`, la sala con amigos no gasta), etiqueta «⚔️ Vs amigo» (MODOS_JUEGO.amigo) y «Mejor: N puntos».

### 21/12/2026 — Impostor Trivia con tarjeta propia en Populares (sw v1400)
- Pedido: que Impostor Trivia no se pierda dentro de Impostor; agregarlo a Populares con nombre «Impostor Trivia».
- Cambio: nueva extensión `impostor-trivia` (extensiones.js) con logo `assets/impostor/logo-trivia.webp` (logo del Impostor + cinta turquesa «🔎 TRIVIA»), 2.º en «🔥 Más populares». Abre `Impostor.abrir(c,"trivia")` directo en «¿Solo o con amigos?». Oculta en inglés/ruso (preguntas solo en español). El objetivo diario de Impostor Trivia ahora apunta a esta tarjeta. El Impostor clásico sigue en Juegos de previa con su menú de modalidades. Link directo: `?ext=impostor-trivia`.

### 21/12/2026 — Duelo de Conocimiento publicado para todos (sw v1399)
- Pedido: «Publica para todos duelo de conocimiento».
- Cambio: en extensiones.js se sacó `soloGonzalo:true` y la insignia «🧪 Prueba». Sigue fuera de «Jugar online» (regla 07/12, index.html) y en Sala TV sigue solo para Gonzalo (tele.js `soloGonz`).

### 21/12/2026 — Duelo de Conocimiento: nombres por voz (sw v1398)
- Pedido: Gonzalo dijo «Salah» varias veces y no se lo tomó (el reconocedor escribió «Mohamed sala»).
- Cambio: en duelo-conocimiento.html la respuesta de futbolistas/famosos ahora vale si la frase contiene el nombre, y se compara también «como suena» (`sonido()`: h muda, v=b, z=s, c/qu=k, ll=y, letras dobles). Lo mismo para las preguntas con imagen (`openAnswer`). Probado: «Mohamed sala», «binicius junior», «mesi» valen; «sala» no vale para Messi.

### 21/12/2026 — Palabra Secreta fútbol 6 min (2) publicado + REGLAS de videos
- Publicado: https://www.youtube.com/watch?v=5Xt7j4VEksw (29 futbolistas nuevos, nivel difícil, el último —Verón— sin revelar, cierre animado con «Suscribite» + campanita + «comentá quién era el último»). Repo puente: resultados/youtube/palabra-secreta-futbol-6min-2-20261220.
- Error: se subió una primera versión SIN el OK de Gonzalo (se tomó «hacé la miniatura y ponele descripción» como permiso). Gonzalo la borró. REGLA: subir SOLO cuando Gonzalo diga explícitamente «subilo»/«dale a YouTube»; pedir miniatura o textos NO es permiso.
- REGLA Palabra Secreta: la pista final muestra 3 letras (como siempre), no 1.
- REGLA miniatura de videos verticales: miniatura vertical 1080×1920 con todo centrado dentro del marco (en el celular la 16:9 se corta).
### 20/12/2026 — «No te caigas» (Ahora caigo) eliminado del todo (sw v1397)
- Pedido de Gonzalo: «Ahora caigo elimínalo también». Se sacó la tarjeta del lobby de Extensiones y todas sus referencias en extensiones.js (catálogo, carga de módulos, alias no-te-caigas, finales, «parecido» → 100 Rioplatenses ahora sugiere Línea del Tiempo, frase), index.html (recursos y ahora-caigo.css), sw.js y tests/auditar-palabras.cjs. Borrados: ahora-caigo.js, ahora-caigo-datos.js, ahora-caigo.css, assets/no-te-caigas/, assets/ahora-caigo/, assets/audio/ahora-caigo-musica-v1.mp3 y tests/ahora-caigo.cjs. Quedan selectores muertos en extensiones.css y traducciones sueltas en i18n (no molestan). Probado: el lobby abre sin la tarjeta, 100 Rioplatenses abre, sin errores. extensiones.js v=sincaigo1397.
### 20/12/2026 — Mahjong eliminado del todo (sw v1396)
- Pedido de Gonzalo: «Mahjong elimínalo del todo». Se borraron mahjong-rioplatense.html, mahjong-rioplatense.md, logo-mahjong.png, juegos/mahjong.html y en/games/mahjong.html, y sus referencias en sw.js, promo/reel.html, promo/trailer.html, extensiones.js (comentario), scripts/adsense/contenido.py y tests/idiomas.cjs. No estaba en el lobby; ahora tampoco existe por URL.
### 20/12/2026 — PROTOCOLO SHORT «¿QUIÉN ES? Adiviná por su palmarés»
- Gonzalo lo pidió a partir de una imagen de palmarés de Maradona: «uno solo con todo lo que tenés sobre Maradona». UN SOLO jugador por Short (no 4 cracks, no formato impostor).
- Publicado: https://www.youtube.com/watch?v=vdu36Ze3340 (primer comentario a los minutos: «Me re gustan tus videos»).
- Estructura (60 s): portada 4,5 s («¿QUIÉN ES?», «12 TÍTULOS · 1 SOLO CRACK», silueta con ?, 3 primeras pistas, «¿EN CUÁNTAS PISTAS LO SACÁS?») → 12 títulos que aparecen de a uno cada 3,2 s con voz que los lee (del MÁS DIFÍCIL al más fácil: copitas raras primero, Mundial al final) y abajo «PISTA N DE 12 · ¿YA SABÉS QUIÉN ES?» → cuenta regresiva 6 s → revela foto + «¡ES...! NOMBRE» con sonido de correcto → cierre «¿EN QUÉ PISTA LO SACASTE? Dejalo en los comentarios / ¡Seguinos! Mañana hay otro».
- Nada delata antes de tiempo: sin nombre de clubes ni selección en las pistas, estadio de fondo neutro (Wembley, no la Bombonera), título y descripción de YouTube sin el nombre del jugador (solo en tags).
- Datos: sacarlos de la imagen/fuente que mande Gonzalo y verificar cada año.
- Archivos (repo puente): resultados/youtube/maradona-20261220/pal_render.py + pal1/manifest.json (items: [número, título, año, texto de voz]); workflow .github/workflows/short-maradona-20261220.yml (foto Commons con prepare.py, voz es-UY-MateoNeural con voz.py, render). Para otro jugador: copiar la carpeta, cambiar manifest y workflow.
- Mostrarle el video a Gonzalo y subir SOLO con su OK (pedido en youtube/pedidos/).
### 20/12/2026 — v1395: Impostor Trivia con sonido de correcto/error
- Qué: en Impostor Trivia del celular (solo) el bip de respuesta era casi inaudible. Ahora suena como en Mímica: acorde + festejo-frase.mp3 al acertar, tono grave + error-extensiones.mp3 al errar o si se acaba el tiempo, y vibración. Respeta el sonido apagado. Pedido de Gonzalo.
- Dónde: impostor.js efectoTrivia() en resolverTrivia.

### 20/12/2026 — v1394: texto de la novedad de Google Play
- Qué: el título queda «¡Girá y Adiviná está en Google Play!» sin «ya» (la app está hace tiempo). Pedido de Gonzalo.

### 20/12/2026 — v1393: novedades solo desde el primer día
- Qué: un jugador nuevo veía unas 13 novedades viejas. Ahora novedades.js guarda gya_novedades_desde la primera vez: si no hay perfil (gya_nombre) = medianoche de ese día y solo ve novedades desde ahí; si ya tenía perfil = 0 (ve todo como antes). Excepciones que se ven siempre: siempre:true (la de Google Play) y soloInvitado. Pedido de Gonzalo.

### 20/12/2026 — v1392: novedad «Girá y Adiviná en Google Play»
- Qué: novedad local (novedades.js, id 2026-12-20-app-play) para todos: si tenés Android descargá la app de Play Store y seguí tus partidas con tu cuenta de Google; los de iPhone siguen en girayadivina.com. Botón «📲 Descargar en Google Play». Flag nuevo noEnApp: no se muestra a quien ya juega desde la app (gya_origen_app=playstore / referrer android-app). Pedido de Gonzalo.

### 20/12/2026 — v1391: aviso de navegador viejo (tele en negro)
- Qué: Gonzalo abrió girayadivina.com en la tele con la app «TV Browser» y quedó en negro. Causa probable: el navegador usa un motor viejo (WebView de la tele) que no entiende el JavaScript moderno del juego (`?.`, `??`). Ahora, al principio de index.html y tele/pantalla.html, un script ES5 prueba eso y si falla muestra un cartel (ES/EN/RU) con qué usar (app de Google Play, Chrome u otro navegador actualizado, o transmitir) y el userAgent abajo para diagnosticar. En navegadores normales no cambia nada.
- Dónde: primer <script> de index.html y tele/pantalla.html (window.__gyaViejo).

### 20/12/2026 — v1390: Impostor Trivia del celular con voz
- Qué: en Impostor Trivia (jugar solo, celular) cada pregunta se lee en voz alta, igual que en la tele (voz masculina, es-UY / en-US / ru-RU según idioma). Se corta al responder o salir. Respeta el sonido apagado. Pedido de Gonzalo.
- Dónde: impostor.js leerTrivia() en mostrarTrivia; pararTrivia corta solo la voz propia (triviaHabla).

### 20/12/2026 — v1389: Penales en /tele revisado
- Probado en cel cel: elegir equipo, patear y atajar tocando el arco de la tele (ya andaba) y la tanda completa. Cambio: al terminar, el celular muestra un popup con el resultado (🏆 ¡Ganaste! / 😢 Ganó X, marcador grande, Jugar otra vez / Menú) en vez del texto chico. Con esto quedan revisados todos los juegos de /tele para todos.
- Dónde: tele.js crearPenalesCel; tele.css .tl-pen-pop-marc; textos EN/RU.

### 20/12/2026 — v1388: Puzzle en /tele sin eco
- Qué: en cel cel la música del Puzzle sonaba dos veces (la tele + el puzzle del celular, desfasadas) y se oía «como en el baño». Ahora el puzzle en modo espejo no pone música (la pone la tele). El «Cómo jugar» en horizontal bajito entra entero sin deslizar (dos columnas, sin el logo). Pedido de Gonzalo.
- Dónde: puzzle.html sincMusica (!ES_ESPEJO) y CSS @media landscape max-height 560px de #tuto; tele.js puzzle.html v=58.

### 20/12/2026 — v1387: Frases en Giro en /tele fluido
- Qué: cuando todos terminaron la frase, cierra al toque (antes esperaba 0,9 s + 4,8 s con «Mirá la tele»/«¡Bien! Era…»). El celular muestra un popup con el resultado (la frase, +puntos, total, si pasan de nivel) 3,6 s y sigue la próxima. Pedido de Gonzalo.
- Dónde: tele.js juegoFrases (ganR, cerrar) y pintarOrdenar; textos EN/RU en i18n.js e i18n-ru-tele.js.

### 20/12/2026 — v1386: Silabario en /tele fluido
- Qué: al acertar (o si nadie la saca) ya no se corta 2 s con «¡La armó…!»: pasa directo a la próxima palabra con un aviso corto (tele y celular). Al terminar el tablero, el celular muestra un popup con el resultado (título, aciertos/total, puntos, si pasan de nivel). Pedido de Gonzalo.
- Dónde: tele.js juegoSilabario (ultimo, finInfo, siguiente(callado)) y pintarSilabario; tele.css .tl-sb-flash/.tl-sb-pop; textos EN/RU en i18n.js e i18n-ru-tele.js.

### 20/12/2026 — v1385: Tutti en /tele sin "Crear sala"
- Qué: el Tutti Frutti del celular abierto dentro de /tele (iframe .tl-tfc-cel) oculta la fila 📱 Crear sala / CÓDIGO / 🔑 Unirme, porque la sala ya es la tele (pedido de Gonzalo).
- Dónde: tutti-frutti.js configurar() (detecta window.frameElement con clase tl-tfc-cel).

### 20/12/2026 — v1384 Tutti Frutti en /tele con un solo celular = el del celular
- Gonzalo: «todo tiene que ser igual al celular». Si en la sala solo hay celulares espejo (/tele/pantalla.html, tele y control en el mismo celular), elegir Tutti pone T.fase="tutti_cel": la tele muestra «Tutti Frutti en el celular» y el control abre index.html?ext=tutti-frutti a pantalla completa (iframe .tl-pze-cel.tl-tfc-cel), con botón «⟵ Juegos de la tele» abajo a la derecha que vuelve al menú. pantalla.html deja los controles siempre abiertos y oculta «Ver TV» mientras está (body.tfc).
- verControles ya no bloquea el Tutti salvo que ese celular haya quedado afuera (tuttiFuera).
- Con 2 o más celulares sigue el Tutti de la tele de siempre.

### 20/12/2026 — v1383 Sopa Fugaz en /tele con un solo celular
- El control de la Sopa quedaba chiquito (zoom 0,5–0,7) y en Android arrastrar no marcaba (el zoom corre el dedo respecto de las letras). Ahora pantalla.html no le aplica zoom (.tl-sp-real) y tele.css la arma acostada como el juego del celular: tablero grande a la izquierda, tema/puntos/palabras/botones a la derecha. Probado con toques de dedo (CDP touch).

### 20/12/2026 — v1382 Tutti Frutti en /tele con un solo celular
- «Jugar contra la máquina» no hacía nada: el celular de /tele/pantalla.html entra como espejo (teleespejo=1) y el Tutti dejaba afuera a los espejo, así que no había participantes (el aviso salía en la tele tapada). Ahora usa humanosTele (si no hay otro celular, juega el espejo) y pantalla.html solo pone «Tutti: solo mirar» si ese celular quedó afuera (clase .tl-tf-fuera).
- Revisión del Tutti acostado en 3 columnas (tele.css), legible y sin achicar.

### 20/12/2026 — v1381 /tele con un solo celular: ¿Quién soy?, Mímica, ¿Qué número soy?
- Pantalla dividida también para quien, numero y mimica (la palabra/número/frase a la izquierda y ACERTÓ/PASÓ a la derecha); antes los botones tapaban la palabra.
- Mímica: se suman jugadores sin celular con «＋ Jugador» (pids mmx0…); con un solo celular se puede marcar aunque le toque adivinar al dueño del celular. Antes pedía 2 celulares.
- ¿Qué número soy? (numero-voz.js): «Preparar ronda» no hacía nada porque la lista de nombres arrancaba vacía; ahora usa los jugadores de la sala o «Jugador 1».
- Podio de ¿Quién soy? y Mímica mostraba «Alguien»/«Jugador» en vez del nombre (nombreDe local con 2 argumentos).

### 20/12/2026 — v1380 Rueda de Letras en /tele: arrastrar como en el celular
- En el control del celular (pintarRueda en tele.js) ya no se toca letra por letra con ⌫/Enviar: se arrastra el dedo por la rueda con línea turquesa y al soltar se manda la palabra (igual que rueda-de-letras.js). Acostado: crucigrama a la izquierda y rueda grande a la derecha, 🔀 en la rueda. Mientras se arrastra, el repintado espera.

### 20/12/2026 — v1379 Memoria del Guardián en /tele dividida
- En cel cel los controles tapaban la tele mientras había que memorizar. Ahora Memoria del Guardián va en pantalla dividida (tele a la izquierda con las cartas, controles a la derecha), igual que Ahorcado, Rosco, 100 Rioplatenses y la Ruleta.

### 20/12/2026 — v1378 Ruleta en /tele: control compacto
- En cel cel, el control de la Ruleta (index.html con tvauto=1, clase body.tv-cel-tele) achica el título CONTROL, junta nombre y plata en una fila y reduce botones; si igual no entra, se achica con zoom (mín. 0,55). GIRAR, vocal, resolver, teclado y "Juegos de la tele" quedan en una sola vista.

### 20/12/2026 — /tele cel cel: La Ruleta con controles a la derecha (v1377)
- Qué pasó: «no se ve la ruleta, no se puede girar». En La Ruleta el iframe de controles pasa a ser la Sala TV del celular (`index.html?tv=…&tvauto=1`), que no tiene `#teleCel`, así que pantalla.html nunca abría los controles y el botón Girar quedaba escondido detrás de la tele.
- Qué se hizo: tele/pantalla.html detecta `tvauto=1` en el iframe de controles: los abre solos una vez y usa la vista dividida (tele 62% izquierda, rueda y Girar a la derecha). gya-pantalla=1377. No se pudo probar la partida real acá (la Sala TV usa los servidores MQTT, bloqueados en el sandbox); sí que los controles se abren y se divide.

### 20/12/2026 — /tele: 100 Rioplatenses con teclado en pantalla (v1376)
- Qué pidió: «poner un teclado a la derecha, no quiero problemas de escritura».
- Qué se hizo: tele.js, pantalla `cien` del celular separada del Rosco: pregunta + cuadro con lo escrito + teclado QWERTY en pantalla (espacio y ⌫) + 🎙️ Decila + Enviar + Menú. Sin teclado del celular. La tele sigue a la izquierda (dividido). Estilos `.tl-cnk*` en tele.css.

### 20/12/2026 — /tele: Palabra Secreta como en el celular (v1375)
- Qué pidió: «adaptarlo como al cel, izquierda el juego derecha teclado, que se vea como el de verdad».
- Qué se hizo: tele.js `pintarPalabra`: tablero con casillas violetas (la fila actual se llena al tocar letras, casilla amarilla = la que sigue) a la izquierda y teclado QWERTY en pantalla a la derecha con las letras pintadas verde/amarillo/gris según los intentos; Pista · Enviar · Borrar y Decila · Saltar · Terminar · Menú. Sin teclado del celular. Lo escrito queda guardado aunque se repinte (`psBuf`). Estilos `.tl-psk*` en tele.css.

### 20/12/2026 — /tele: Impostor Trivia fluido (v1374)
- Qué pidió: «10 preguntas 15 segundos como siempre, el audio que lee la pregunta, sin la tabla de acierto/error: verde o sonido y seguir; al final como el Tuti o el Rosco, lo acertado y errado».
- Qué se hizo: motor con `auto` (ms): tras responder todos o vencer el tiempo, 2,3 s en verde (correcta) / rojo (la tuya mal) y pasa sola a la siguiente. En la tele: un solo paso (categorías → ¡A jugar!, 10 preguntas de 15 s), la tele lee la pregunta en voz alta, sonido de acierto/error, podio al final y resumen de las 10 preguntas con ✓/✕ y la respuesta correcta (y lo que dijiste). El control queda abierto entre preguntas (pantalla.html, gya-pantalla=1374). La app del celular sigue igual.

### 20/12/2026 — /tele: Impostor Trivia en pasos (v1373)
- Qué pidió: «Impostor trivia se ve espantoso… por popup, primero uno y después otro; la jugabilidad del cel adaptada a la tele».
- Qué se hizo: impostor-concurso.js: en el celular de la tele (`#teleCel`) la configuración va en dos pasos grandes: 1/2 categorías (4×4, Todas/Ninguna, Menú de juegos / Siguiente) y 2/2 preguntas y segundos (botones grandes, ← Categorías / ¡A jugar!). En la tele arranca con todas las categorías elegidas y se puede jugar de a uno (`motor({minJug:1,todas:true})`); la app del celular sigue igual (mín. 2). Durante el juego el botón dice «Menú de juegos». Textos EN/RU en impostor-idiomas.js.
- Probado (900×415): pasos, pregunta y respuesta entran sin deslizar.

### 20/12/2026 — /tele cel cel: tele + botones solo donde el control no muestra el juego (v1372)
- Qué pidió: «no se ve el ahorcado, que el ahorcado se vea a la izquierda y el teclado a la derecha».
- Regla: pantalla dividida (tele 62% izquierda, botones derecha) SOLO en juegos cuyo control no muestra el juego: Ahorcado, Rosco y 100 Rioplatenses (lista en tele/pantalla.html, clase `dividir`). En los demás (Silabario, Frases, Memoria, Rueda, Palabra…) una sola pantalla: el control ya muestra el juego entero. En el menú, una sola pantalla. gya-pantalla=1372.

### 20/12/2026 — /tele: Rosco solo con voz (v1371)
- Qué pidió: «el rosco en /tele solo se pueda jugar con audio así no hay problemas de escritura».
- Qué se hizo: en tele.js (celular, pantalla rosco) se ocultan «Tu respuesta» y «Enviar» si el celular tiene reconocimiento de voz (si no lo tiene, queda escribir para que no se trabe). Quedan 🎙 Responder hablando, Pasar, Pausa y Menú. Texto de la tele: «Respondé hablando al celular · «Pasar» para pasar» (EN/RU agregados).

### 20/12/2026 — /tele cel cel: sin pantalla dividida, controles sin deslizar, Menú en la presentación (v1370)
- Qué pidió: «una pantalla sola está bien, solo ajustar los botones sin scroll» y «cuando aparezca Giro, un volver al menú de juegos si no quieren jugar».
- Qué se hizo: tele/pantalla.html ya no divide la pantalla. Si los controles no entran a lo alto, los hijos de `#teleCel` se achican con `zoom` (mín. 0,5) hasta que entren (no en Puzzle, Tiro, Sapo, Penales ni con el teclado abierto). tele.css: «⟵ Menú de juegos» de la tele queda arriba a la derecha y por encima de la presentación de Giro. gya-pantalla=1370.
- Probado (900×415): Rosco, Palabra, Memoria, Rueda, Quién soy entran sin deslizar; Silabario y 100 ya entraban.

### 20/12/2026 — Rosco: anuncio después de cada partida (v1369)
- Qué pidió: «que el rosco aparezca el anuncio después de una partida de rosco».
- Qué se hizo: en gya-ads-live.js `rosco-rioplatense` cuenta como dos partidas (como Tutti y Puzzle), así el anuncio sale al terminar cada Rosco. Siguen los mínimos de 3 min entre anuncios y no sale en duelos ni en la tele.

### 20/12/2026 — /tele: nunca más una copia vieja de pantalla.html (v1368)
- Qué pasó: Gonzalo volvió a ver «Giro presenta el Rosco» tapando la tele, ya arreglado. En la prueba anda bien; su celular abría una copia vieja (el service worker, con red lenta, a los 3 s daba la copia guardada).
- Qué se hizo: sw.js sirve las páginas de /tele/ siempre de la red (copia solo sin internet). tele/pantalla.html trae `<meta name="gya-pantalla" content="N">` y al abrir compara con la del servidor: si es vieja se recarga sola (una vez). **Subir ese número cada vez que se cambia pantalla.html.**

### 20/12/2026 — Tele cel cel: una sola pantalla en el menú (v1367)
- Qué pidió: «Me pusiste dos pantallas? Con una estaba bien».
- Qué se hizo: en tele/pantalla.html la vista dividida (TV 62% + controles) ahora solo aparece con la clase `enjuego` (se pone cuando `#teleTV` tiene `tl-juego-*`). En el menú de juegos los controles vuelven a ocupar toda la pantalla, como antes.
- Probado: Playwright 900×415 — menú left:0 (una pantalla), Rosco en juego left:62% (dividido).

### 20/12/2026 — Auditoría de girayadivina.com/tele (todos los juegos, celular que es tele y juega)
- Prueba automática: `tele/pantalla.html` con Playwright y `?telered=local` (BroadcastChannel) para tele + control en el mismo navegador. No se pueden probar acá La Ruleta (usa la Sala TV real) ni Agarrame un huevo (three.js de jsdelivr bloqueado en el sandbox).
- Arreglado: el que juega desde el celular que hace de tele no contaba como jugador → Impostor Trivia «0 jugadores» sin poder empezar, y Reloj Mental / Atrapá el Barril no arrancaban (`humanosTele` ahora lo incluye si es el único; Tutti sigue sin aceptarlo a propósito).
- Arreglado: el video de apertura (11 s) salía antes de cada juego; ahora solo la primera vez que se abre la tele (giro-rosco-piloto.js v47).
- Puzzle en «cel cel»: los controles (el puzzle) se abren solos y a pantalla completa (clase `ctl-completo`).
- Revisados y bien: Rosco, Silabario, Frases, Ahorcado, 100 Rioplatenses, Sopa Fugaz, Palabra Secreta, Memoria, Rueda de Letras, Duelo, ¿Quién soy?, Mímica, ¿Qué número soy?, Tiro, Sapo, Penales, Reloj, Barril, Truco (config).

### 20/12/2026 — Tele: ruleta real del Ahorcado y controles al costado en todos los juegos
- Ahorcado (tele): la ruleta ahora es la del celular (8 categorías, conic-gradient, dibujos de assets/cien, gira 3 vueltas y frena en la elegida). Clases `tl-ahr-*` en tele.css.
- «cel cel» (`tele/pantalla.html`): en TODOS los juegos, con los controles abiertos, la tele queda a la izquierda (62%) y los controles a la derecha; «Ver TV» abajo a la izquierda. Con el teclado abierto (Rosco, 100 Rioplatenses) se ve solo la pista + respuesta + Enviar.

### 20/12/2026 — Tele «cel cel»: la presentación de Giro siempre muestra la tele
- Qué: si los controles estaban abiertos (incluso a mano) y aparece «Giro presenta…» (#tlSeguir), `tele/pantalla.html` vuelve a la tele. Además «⏸️ Pausa» (#tlPausa, cuando juega otro) ya no abre los controles solo. Revisadas todas las tarjetas «Mirá la tele»: las demás solo tienen Tomar el control/Menú (ya excluidos) o acciones reales.

### 20/12/2026 — Tele Silabario en el celular
- Qué: el armado muestra un casillero por sílaba (como el juego del celular; se envía solo al llenar el último). Borrar va en la misma fila que Pasar/Terminar/Menú, y con el celular de costado todo entra sin deslizar (tele.css).

### 20/12/2026 — Tele «cel cel»: escribir en el Rosco con el teclado abierto
- Qué: con el teclado abierto (celular de costado) no se veía nada. Ahora `tele/pantalla.html` (clase `teclado`) pone los controles en la parte visible y muestra solo la letra + la definición (copiada de la tele) + Tu respuesta + Enviar.

### 20/12/2026 — Tele Rosco: apelar como en el celular
- Qué: al errar, «⚖️ Lo dije bien» ya no da por buena cualquier cosa: muestra la palabra correcta y pregunta «¿Es lo que dijiste?» (✅ Sí, eso dije / ❌ No, me equivoqué). «No, seguir» ahora dice «❌ Me equivoqué: seguir». ES/EN/RU.

### 20/12/2026 — Tele: cartel amarillo «Hay una versión nueva»
- Qué: `tele-actualizar.js` compara la versión cargada (meta gya-web-release) con la publicada cada 4 min; si cambió, muestra un cartel amarillo con «↻ Actualizar» (recarga la tele) y ✕ (no vuelve a salir hasta otra versión). Cargado en `tele/pantalla.html` y en index.html cuando está en modo tele.
- Ojo: gya-web-release tiene que empezar con `v<número del caché>` (sw.js lo lee); el 20/12 dos subidas lo pusieron mal y se corrigió.

### 20/12/2026 — Tele «cel cel»: Rosco con pantalla dividida
- Qué: cuando el celular es la tele y te toca en el Rosco, los controles tapaban la tele (no se veía el rosco ni la definición). Ahora `tele/pantalla.html` pone la tele en el 62% izquierdo y los controles (más compactos) a la derecha (clase `dividido`).

### 20/12/2026 — Tele «cel cel»: la presentación de Giro ya no tapa la tele
- Qué: cuando el celular es la tele y también jugador, al presentar un juego/el Rosco se abría solo la tarjeta «Giro presenta… ⏭ Siguiente» encima. Ahora `tele/pantalla.html` no cuenta el botón #tlSeguir como acción: se queda en la tele; Siguiente sigue en «Mis controles».

### 20/12/2026 — Puzzle 3D oculto (pendiente volver a mostrarlo)
- Pedido de Gonzalo: "el 3D sacalo, ocultalo mientras". `ver3D()` en puzzle.html devuelve false: no aparece la categoría 3D ni el botón, tampoco para Gonzalo. No se borró nada; para volver, sacar el `return false;`.

### 20/12/2026 — Anuncios: el Puzzle también después de una partida
- Pedido de Gonzalo: el Puzzle (y el Puzzle 3D) muestra anuncio al terminar cada puzzle, como el Tutti. En `gya-ads-live.js` "puzzle" y "puzzle-3d" suman 2 al contador. Sigue el mínimo de 3 minutos entre anuncios.

### 20/12/2026 — Anuncios: el Tutti cuenta como dos partidas
- Pedido de Gonzalo: en todos los juegos el anuncio sale cada 2 partidas; en el Tutti, después de 1 partida (al terminar la 3.ª ronda).
- `gya-ads-live.js` complete(): "tutti-frutti" suma 2 al contador (el resto suma 1). Sigue el mínimo de 3 minutos entre anuncios. Solo aplica en la app de Android (en el navegador no hay anuncios).

### 20/12/2026 — Palabra Secreta: sin zoom al tocar dos veces una letra (iOS)
- `touch-action:manipulation` solo en las teclas y botones de Palabra Secreta (`.ps-teclado button,.ps-game button,.ps-tocable`), como ya tenían las teclas del Tutti. No toca el deslizado de las pantallas.

### 20/12/2026 — Arreglo: los de TikTok no se podían registrar
- Síntoma: TikTok 7 llegaron · 0 se registraron (Instagram registra seguido).
- Causa: la línea 4 de index.html mandaba a tutti.html a todo navegador de TikTok sin nombre guardado. Al elegir nombre en tutti.html se guarda `gya_alta_tutti` y se va a `./?ext=tutti-frutti`, pero ahí todavía no hay `gya_nombre`, así que TikTok volvía a tutti.html en bucle y nunca se creaba el perfil.
- Arreglo: la redirección no se hace si existe `gya_alta_tutti` o si viene `probar=0`. Probado con navegador simulado de TikTok: se crea el perfil y abre el Tutti completo.

### 19/12/2026 — Impostor Trivia: más categorías de fútbol
- 3 categorías nuevas, difíciles, en solo y en sala: 🏆 Mundiales (24), ⭐ Cracks del fútbol (24), 🧉 Fútbol rioplatense (28). Ahora son 16 categorías.
- Datos en `impostor.js` (gruposTrivia.push) y en el banco de `impostor-concurso.js`; traducciones EN/RU en `impostor-idiomas.js`.
- El contador de la sala ya no dice "/13" fijo; grilla de TV 6×3 y horizontal 8×2 para que entren las 16.

### 19/12/2026 — REGLA DE GONZALO: los Shorts de YouTube tienen que ser DIFÍCILES
- Todo Short de desafío (¿Quién es el impostor?, Palabra Secreta, etc.) se arma difícil, nunca obvio.
- Impostor: el intruso tiene que confundir (ej.: Forlán en "jugaron en el Real Madrid", Suárez en "ganaron la Champions con el Liverpool"); nada de intrusos evidentes como Xavi en el Real o Rooney con la camiseta del Manchester.
- Nada en pantalla puede regalar la respuesta: sin país abajo del nombre, y fotos sin camiseta del club que delate (preferir la de la selección).
- Antes de mostrarle un Short, revisar ronda por ronda que no sea fácil.
- Formato que funciona: «¿Quién es? Adiviná por su palmarés» (ver entrada del 20/12/2026). UN SOLO crack por Short, no varios.

### 19/12/2026 — REGLA DE GONZALO: revisar antes de hacer
- Antes de empezar cualquier trabajo grande (traducir a un idioma, apuntar a un país, publicidad, nueva plataforma), primero verificar y avisarle si sirve: cómo se cobra ahí (PayPal, Google Play, anuncios), qué está bloqueado y qué pide la plataforma. Recién con eso claro se arranca.
- Caso que la originó: se tradujo el juego al ruso y recién después se le avisó que en Rusia no funcionan PayPal, las compras de Google Play ni los anuncios de Google. Quedan en pausa Sopa Fugaz, Rosco y Tutti Frutti en ruso hasta confirmar si Yandex Games le paga a alguien en Uruguay.

### 19/12/2026 — Promo TikTok del Tutti
- La promo de TikTok (US$10, 10 días) salió con https://girayadivina.com/?ext=tutti-frutti (sin probar=1). Ahora, si se abre desde la app de TikTok sin jugador, también va a tutti.html (rápida y contada como TikTok).

### 19/12/2026 — Publicidad del Tutti separada por red
- tutti.html guarda la red de origen (utm_source, ttclid/fbclid o el navegador de TikTok/Instagram/Facebook) en la visita (v_) del grupo promo_tutti_20261218; en Social → Usuarios (solo Gonzalo) se ve «Por red: TikTok … | Instagram …». La redirección ?probar=1 → tutti.html ahora conserva los parámetros del link.
- Links: TikTok https://girayadivina.com/?ext=tutti-frutti&probar=1&utm_source=tiktok · Instagram …&utm_source=instagram

### 19/12/2026 — Agarrame un huevo: caminar + girar con dos dedos
- Si un dedo mantiene apretado para caminar y se apoya un segundo dedo, ese segundo dedo gira la cámara y se sigue caminando (antes se cortaba y entraba en zoom).

### 19/12/2026 — Agarrame un huevo: perfil «Gonzalo» con lavadora y depósitos al máximo (sw v1348)
- Con plata infinita saltó a la Cosechadora con la lavadora inicial (cajón 100) y un depósito de 600 → quedaba con miles de huevos sin dónde ponerlos. Para el resto el equilibrio ya está dado por la economía ($1 por huevo lavado; Cosechadora $100.000).
- Solo si el perfil es «gonzalo» (no TV): al cargar, todas las limpiadoras quedan en velocidad 5, cajón 1.600, carga automática y cinta transportadora, y se construyen los 8 depósitos. Jugadores normales: sin cambios (probado).

### 19/12/2026 — Agarrame un huevo: auditoría jugando de principio a fin (sw v1346)
- Se jugó con un probador automático (Playwright, three.js servido local): agarrar con la mano, lavar, cuchara, gallina al corral, cajón al depósito, cambio de herramientas con 5.726 huevos encima, guardar/recargar, tienda, mapa, todo en español y ruso. Sin errores de JS.
- Arreglos: el aviso en la lavadora decía «Inventario lleno · volvé a la limpiadora» estando en la limpiadora (ahora «Lavando huevos…» o «Cajón listo · levantalo junto a la cinta»); las pestañas de la tienda cortaban palabras («Herramienta/s») → guion; con una máquina guardada y miles de huevos ya no se dibuja un solo huevo en la mano; «Continuar partida» se oculta si no hay partida guardada.
- Ruso: faltaban «Construcciones», «Habilidades», «Ración: #», «+# huevos», «¡# limpios! +$#», «Ilumina el suelo por la noche» y el texto de PayPal de Extras.
- Pendiente de diseño (no tocado): las máquinas grandes juntan miles de huevos pero la lavadora procesa 100 por vez y los depósitos son chicos → mucho ir y venir; el mapa final se paga (US$1,80) y PayPal no funciona en Rusia.

### 19/12/2026 — Agarrame un huevo: se puede cambiar de herramienta siempre (sw v1345)
- Antes, con más huevos encima que la capacidad de la herramienta nueva, salía «Depositá los huevos antes de cambiar de herramienta» y no dejaba cambiar (Gonzalo con 5.726 huevos no podía pasar de la Cosechadora a otra). Ahora `equipTool` cambia siempre; los huevos de más se quedan con vos y avisa «Tenés huevos de más: dejalos en la lavadora para seguir juntando». Textos en EN y RU.

### 19/12/2026 — Agarrame un huevo: con la mano, de a un huevo (sw v1344)
- Bug: con una máquina guardada (o fuera de la zona de succión, que la guarda sola) se recogía a mano pero con la capacidad de la máquina (ej. 100.000), así que se seguía agarrando sin parar y el huevo no quedaba en la mano.
- Ahora `manoLlena()`: con la mano se lleva 1 huevo; se ve en la mano, el botón Recoger se esconde y hay que dejarlo en la lavadora antes de agarrar otro. Las máquinas compradas siguen igual.

### 19/12/2026 — Agarrame un huevo: «+1 🥚» al recoger (sw v1343)
- Gonzalo no notaba si había agarrado el huevo (solo cambiaba el número chico de arriba). Ahora `eggMasUno(n)` en `collectSelectedEggs` hace saltar un «+N 🥚» grande amarillo desde el botón Recoger y una vibración corta.

### 19/12/2026 — Agarrame un huevo: anuncio cada 5 minutos (sw v1342)
- El anuncio de pantalla completa salía cada 3 «Despachar cajones»; ese botón se sacó el 9/12 (depósitos permanentes) y desde entonces no salía nunca.
- Ahora `egg-premium.js` (`playAd`) cuenta el tiempo de juego y muestra uno cada 5 minutos (el primero a los 5 min), nunca con la tienda/ofertas abiertas, mín. 5 min entre anuncios. Solo app Android.

### 19/12/2026 — Tutti de prueba: registro liviano sin cargar el juego
- Gonzalo vio 84 «Crear mi jugador» y 33 registros: se perdían en la carga del juego completo (6–10 s) + 4 pasos de registro. Ahora «Crear mi jugador» abre en tutti.html un formulario propio (nombre, 🇦🇷/🇺🇾/🌎, personaje; revisa que el nombre no exista en gya_ranking usuarios/global), lo guarda en `gya_alta_tutti` y va a `./?ext=tutti-frutti`; `tutChequearBienvenida()` lo toma y llama `guardarPerfil` (igual que «Continuar»), saca el cartel «¿Jugamos una ya?» 90 s, y se abre el Tutti. «Otro país» deja el nombre puesto en el registro normal (necesita elegir mapa). Mientras juegan la ronda el juego completo se precarga (prefetch). Pasos nuevos en Social: p_ vio el registro · e_ escribió nombre · n_ tocó «¡Listo, a jugar!» · r_ quedó registrado.

### 18/12/2026 — Estadísticas de la publicidad del Tutti en Social
- Social → Usuarios (solo Gonzalo): el cuadro de la publicidad de la consola se cambió por el del Tutti. Grupo `promo_tutti_20261218` en `gya_ranking`: `v_` llegó a tutti.html (sin jugador) · `j_` tocó «Jugar una ronda» · `f_` terminó la ronda · `c_` tocó «Crear mi jugador» · `r_` se registró (con nombre; lo manda index.html al registrarse, si tiene `gya_promo_tutti` de hace <14 días). Los datos de la consola siguen guardados en `promo_consola_20261212`.

### 18/12/2026 — Tutti de prueba: página liviana `tutti.html`
- Link para publicidad: `girayadivina.com/tutti.html` (el link de la publicidad ya subida, `?ext=tutti-frutti&probar=1`, redirige ahí si no hay jugador; la redirección es lo PRIMERO del <head> de index.html para no perder tiempo: ~2,3 s en 3G). Carga SOLO el Tutti (extensiones.css, pantalla-fija, duelo-extensiones, compartir-resultado, tutti datos+js; ~200 KB): abre en ~0,5 s con buena conexión y ~2 s en 3G (antes ~6 s). Una ronda real contra la máquina; «Crear mi jugador» → `./?ext=tutti-frutti` (registro normal y después abre el Tutti). Si ya tiene jugador, tutti.html manda directo al juego. `prueba-tutti.js` queda de respaldo.

### 18/12/2026 — Tutti de prueba para publicidad
- `girayadivina.com/?ext=tutti-frutti&probar=1`: sin perfil, abre el Tutti real y juega 1 ronda contra la máquina (modo mayor, letra al azar sin U/I/J/V/H/O/N). Al final: «Crear mi jugador y seguir jugando» → registro → abre el Tutti completo. Mientras carga se ve solo el logo del Tutti (estilo `#gyaPruebaTapa` escrito en el <head>, oculta #splash), así entra directo al Tutti; en cuanto el Tutti está listo saca la clase `cargando` (no espera los 5 s del menú): abre en ~1,4 s con buena conexión. Código: `prueba-tutti.js` + `jugarBots(...,prueba)` / `jugarPrueba` en tutti-frutti.js.

### 17/12/2026 — Corrección: el achique del menú solo en celulares angostos
- El @media (max-height:830px) achicaba también el celular de Gonzalo (412 de ancho), donde ya entraba todo: subtítulos cortados («Buscá un rival y…») e íconos más chicos. Ahora ese achique es solo con max-width:380px (Galaxy A05/A15, Moto G). El de max-height:700px (iPhone SE, Android viejo) sigue igual. Verificado: 412×800, 412×830 y 393×780 entran sin achicar.

### 17/12/2026 — Samsung Internet: el juego declara su propio tema oscuro
- Samsung Internet ignora `only light` pero no fuerza su modo oscuro en páginas que traen regla `@media (prefers-color-scheme:dark)`. Las 23 páginas protegidas suman `<style id="gya-dark-propio">@media (prefers-color-scheme:dark){:root{color-scheme:only light}}</style>` (el juego ya es oscuro, no cambia nada visual). Solo web, sin APK nueva. No sacar.

### 17/12/2026 — Auditoría por modelos de celular: menú entra sin bajar en todos
- Probados (con modo oscuro forzado) iPhone SE 375×667, iPhone 13-15 390×844, Pro Max 430×932, Galaxy A05/A15 360×800, Galaxy A25-A55 412×915, Moto G 360×760, Redmi Note 13 393×873, Android viejo 360×640: alta, menú, Extensiones y Palabra Secreta se ven iguales y sin errores. En los de pantalla baja/angosta la fila Ruleta/Ranking/Objetivos/Logros quedaba cortada: nuevos @media (max-height:830px) y (max-height:700px) que solo achican tamaños (subtítulos a 1 línea u ocultos, íconos más chicos). No tocan el deslizado.

### 17/12/2026 — «Compartí tu resultado» nunca rota en iPhone (todos los juegos)
- Regla de Gonzalo: la imagen para compartir no puede salir encimada nunca. `compartir-resultado.js` v7: en iPhone/iPad/Safari (WebKit) ya no se usa html2canvas (encimaba textos, caso Tutti Frutti); la imagen se dibuja entera en canvas con cifras/filas, y si el juego solo mandaba `lado` se pasa a filas. Un `<canvas>` como captura se copia directo. Probar el modo iPhone en PC con `?sinfoto=1`.

### 17/12/2026 — Alta de jugador: sin idioma y mapas centrados
- Pedido de Gonzalo: al crear el jugador no se elige idioma (el juego es en español): `#perfilIdiomas{display:none!important}`. «Elegí el país que querés recorrer» (Uruguay/Argentina + Volver) queda centrado en el medio de la pantalla.

### 17/12/2026 — Alta de jugador nuevo: CONTINUAR fijo abajo al elegir avatar
- Auditoría por reseña de 1★ (POCO X6 Pro, Ecuador). Probado el alta completa en Redmi 15 5G (393×817), TCL G09 (360×744) y POCO X6 Pro (412×859): todo se ve bien, pero el botón CONTINUAR del avatar quedaba debajo de los 35 avatares (había que bajar mucho y un nuevo podía no encontrarlo). Ahora, apenas elige avatar, el botón queda fijo abajo de la pantalla.

### 17/12/2026 — iPhone: ícono 180×180 y nombre del acceso directo
- Se agregó `apple-touch-icon-180.png` (el tamaño que pide iPhone) como ícono principal y `apple-mobile-web-app-title`. Los destellos de los 3 accesos de «Juegos del día» ya estaban resueltos (v1325: sin animación y sin repintar si nada cambió). Quien agregó el juego a la pantalla de inicio antes del 16/12 con la «G» tiene que borrarlo y volver a agregarlo: iPhone guarda el ícono del momento en que se agregó.

### 17/12/2026 — Logos nunca grises por modo oscuro
- Regla de Gonzalo: los logos se presentan siempre bien, con cualquier modo oscuro. Todas las páginas con `only light` suman `<meta name="supported-color-schemes" content="light">` y `<meta name="darkreader-lock">`; los logos de las tarjetas de Extensiones y de Juegos del día tienen `opacity:1;filter:none;mix-blend-mode:normal` con !important. No sacar.

### 17/12/2026 — Modo oscuro: todos los juegos sueltos fijos en claro
- Se agregó `<meta name="color-scheme" content="only light">` + `html{color-scheme:only light}` a las páginas de juego que no lo tenían (puzzle, truco, rosco, ahorcado, palabra secreta, rueda de letras, 100 rioplatenses, mahjong, sala-rueda, rosa, duelo, invitación, tv, tele, Moon_tap, agarrame un huevo y páginas de info). Sopa Fugaz mantiene su tema oscuro propio a propósito; las que ya declaran `color-scheme:dark` no se tocaron.

### 15/12/2026 — REGLA DE GONZALO: perfil «Gonzalo» = Gonzalo para todo
- esGonzalo() vuelve a ser verdadero con el perfil «Gonzalo», con o sin Google (el 09/12 se lo había atado solo a la cuenta de Google sin su orden y perdió energía ⚡ infinita, vidas infinitas, juegos solo suyos, Ver avance, anuncios, botón TV). NUNCA volver a atarlo a Google.

### 15/12/2026 — Anuncios: Gonzalo vuelve a verlos con su perfil
- gya-ads-live.js eligible(): gonzalo = esGonzalo() O perfil «gonzalo» (desde el 09/12 esGonzalo() exige Google y sin sesión Gonzalo quedaba sin anuncios por su «sin anuncios»/Pase). App Android v21 en producción (anuncio precargado, sin pantalla gris; si no hay uno cargado esa vez no muestra nada). Recordar: mínimo 3 min entre anuncios y anuncio después de la 2.ª partida.

### 15/12/2026 — Social: vuelve «Ver el avance de los jugadores»
- REGLA DE GONZALO: ese botón y la lista de jugadores se ven con el perfil «Gonzalo», con o sin Google (el cambio del 09/12 que lo ató solo a la cuenta de Google se hizo sin su orden). Nuevo esGonzaloSocial() (esGonzalo() o perfil «gonzalo») usado en actualizarSocialAdmin, socialContinuar y todo el bloque usr*. El resto de esGonzalo() no se tocó.

### 15/12/2026 — PC: partida centrada
- La partida en PC queda centrada en alto (min-height calc(100dvh - 60px), align-content:center, gap de filas 0 para que la columna derecha con span 12 no sume huecos). Sigue sin scroll.

### 15/12/2026 — PC: alineado del usuario y aire en el mapa
- En la partida de PC el marcador queda a la par de «Le toca a…» (la línea .serie vacía no ocupa lugar). En el mapa de la ciudad, 18px entre el nombre del lugar y la barra del usuario (solo PC).

### 15/12/2026 — PC: partida de la ruleta sin scroll
- REGLA DE GONZALO: en la PC la partida entra entera sin scroll. Dos columnas (izq. marcador + tablero; der. aviso, reloj, botones, teclado, reacciones, abandonar), alturas con dvh. Bloque CSS al final del <style> de index.html, media (min-width:960px) and (hover:hover) and (pointer:fine) and landscape, sin tocar tvhost. Probado 1280×600, 1366×607/647, 1536×730, 1920×960.

### 15/12/2026 — Nunca dos carteles apilados
- REGLA DE GONZALO: nunca pueden salir dos carteles juntos. Si se abre un juego (o su bienvenida) con «¡Llevá el juego en tu celular!» abierto, ese cartel se cierra solo y no cuenta como visto (vuelve otro día en el inicio limpio). avisoPlayWeb() además no sale si hay un .pf-bienv. (index.html, MutationObserver junto a avisoPlayWeb)

### 15/12/2026 — Mímica y ¿Qué número soy?: armado sin scroll
- Pantallas de armado (después del cartel de bienvenida) entran sin scroll en celular vertical (360×560 a 412×800): imagen/logo y espacios se achican según el alto (extensiones.css, bloque al final, solo #extContenido).

### 15/12/2026 — Popup de inicio sin scroll (Mímica, ¿Qué número soy? y todos los de PantallaFija)
- extensiones.css (final): en celular vertical `.pf-bienv-caja` es columna flex con alto máximo = pantalla; el logo se achica (min 44px) y textos/espacios se ajustan con dvh. Probado a 360×560, 360×640, 393×727 y 412×800: el botón «¡A jugar!» siempre visible, sin scroll.

### 15/12/2026 — Control automático del menú de la PC
- `tests/menu-pc.cjs` + `.github/workflows/menu-pc.yml`: abre el menú en ES/EN/RU a 1366×647 y 1920×1080 y falla si los juegos del día no están debajo/alineados con la barra del usuario, si algo se encima o si una fila de tarjetas deja huecos. Probado: detecta el diseño roto de antes. Regla agregada en «Reglas de contenido y visuales».

### 15/12/2026 — PC: «Juegos del día» debajo de la barra del usuario
- En la PC (media min-width 960px, puntero fino) `#juegosDia` va en la fila 2, columnas 2-3 (debajo de la barra del usuario) y el logo ocupa las filas 1-2 de la izquierda, más grande. Las tarjetas quedan en grilla completa 3×3 sin huecos. En el celular no cambia nada.

### 15/12/2026 — Invitá y ganá: avisos de que el invitado tiene que entrar con Google
- Novedad para todos (local, soloEs) «🎁 ¡Nuevo: Invitá y ganá!» con botón «🎁 Invitar a un amigo» (target `invite` en novedades.js).
- Novedad SOLO para el invitado (`soloInvitado`, usa `GyaReferral.pendiente()`: llegó con enlace, no informó partida ni cobró) «¡Tenés 50 monedas esperándote!» con «Conectar mi cuenta de Google». Desaparece sola al cumplir.
- Cartel violeta/dorado al invitado sin cuenta, una vez por día: «¡Tenés 50 monedas esperándote!… [✅ Comprobar mi cuenta] · Más tarde» (abre el ingreso con Google). Reemplaza el aviso chico.
- El mensaje de WhatsApp/copia ahora dice «llevate 🪙50 de regalo: entrá con tu cuenta de Google y terminá una partida».

### 15/12/2026 — Invitá y ganá para todos: 100 y 50 monedas ACTIVAS
- Qué: cualquier jugador (en español, no tele) ve «🎁 Invitá y ganá» en Ajustes y «Desafiá a un amigo» al final del Rosco, Palabra Secreta, Tutti Frutti e Impostor Trivia. Para generar el enlace necesita cuenta de Google (si no tiene, el botón lo lleva a crearla). Quien invita cobra 🪙100 y el invitado 🪙50.
- Controles en el servidor (Edge Function `gya-referral-pilot`, fuente en chatgpt-claude-puente/herramientas/gya-referral/, despliegue `gya-referral-deploy.yml`): el invitado tiene que ser cuenta NUEVA creada después de la visita con el enlace (≤7 días), no puede ser quien invita; el final de partida cuenta solo si llega ≥2 min después de crear la cuenta Y la cuenta sincronizó progreso en `gya_cuentas` (revisión ≥2, después de registrarse); un premio por invitado (`gya_referral_rewards` único por invitado+tipo); tope 10 invitaciones pagadas por semana a quien invita; máx. 20 enlaces nuevos por día.
- Cobro: `action:"rewards"` marca cada premio entregado en el servidor y devuelve las monedas; el cliente suma con `sumarMonedas` y muestra un aviso. Se cobra al abrir, al volver a la app y al iniciar sesión. El invitado sin cuenta ve un aviso «¡Te invitaron! Creá tu cuenta…».
- La llave SUPABASE_ACCESS_TOKEN del puente se renovó hoy (solo proyecto gira-y-adivina, vence en 30 días): los workflows de PayPal que tocan GoStoreUY no la pueden usar.

### 15/12/2026 — Aviso «¡Hay versión nueva!» para la app vieja de Android
- Quien abre la app de Play con una versión anterior a la 20 (sin anuncios) ve, a los 10 s, una tarjeta violeta/dorada «¡Hay versión nueva! 🎉» con «⬇️ Actualizar ahora» (abre Play Store) y «Ahora no». Sale una vez por sesión (cada vez que abre la app). Detección: la v20+ abre el canal verificado de anuncios (`GYAAdsNativeProvider.appNueva()` en gya-ads-live.js); si no llegó nada, es vieja. Nunca en web/Chrome, PWA, tele ni control de la tele. Probar con `?probarActualizar=1`. Script al final de index.html (`#gyaActualizar`).

### 15/12/2026 — Anuncios para todos, también los amigos probadores
- Gonzalo pidió que nadie quede sin anuncios por ser amigo/probador. En `gya-ads-live.js` (`eligible`) los perfiles andres, flor, grace, mari, mariela, meg, romina, ruben, vale, juan y «Juan e.» ven anuncios aunque tengan «sin anuncios» o Pase VIP en su perfil (igual que Gonzalo). Siguen con energía libre en los mini-juegos (`TESTERS_LIBRES`), eso no se tocó. No existía ninguna lista que les sacara los anuncios por nombre.

### 15/12/2026 — Juegos del día: Impostor Trivia en vez de Ahorcado
- En el menú, la fila "🎯 Juegos del día" ahora es El Rosco / Tutti Frutti / Impostor Trivia (30 monedas). Al tocarlo abre directo el menú de Trivia (`Impostor.abrirTrivia`). En inglés/ruso sigue Ahorcado (Trivia es solo en español).

### 15/12/2026 — Impostor Trivia publicado para todos + novedad
- **Qué:** el menú de modalidades del Impostor (Clásico / Trivia: solo, crear sala, unirme) y la Trivia en la tele dejan de ser solo de Gonzalo: `esPrueba()` en impostor.js ahora es «idioma español» (las preguntas están en español; en inglés/ruso sigue el clásico) y `impostor-trivia` salió de `soloGonz` en tele.js (oculto con `noEs()` como el Truco). Novedad local `2026-12-15-impostor-trivia` en novedades.js (🕵️ «¡Nueva modalidad: Impostor Trivia!», botón al juego, solo en español con `soloEs`).
- **Por qué:** pedido de Gonzalo.
- **Archivos:** impostor.js, tele.js, novedades.js (todos1288), sw.js.

### 15/12/2026 — Impostor Trivia: pantalla Solo / Crear sala / Unirme más linda
- **Qué:** `menuTrivia()` usa la misma tarjeta centrada de la portada: logo, «🔎 TRIVIA», botones con dibujo (atrapado = Jugar solo «⚡ 3 energías», votar = Crear sala), caja de código con botón dorado «Entrar ▶» y «← Modalidades» abajo. Arreglado que la tarjeta se saliera por la derecha (grid `minmax(0,1fr)`). Un primer push (7ee690c) salió con marcas de conflicto por un cambio simultáneo de otra sesión; corregido enseguida.
- **Archivos:** impostor.js (triv1287), sw.js.

### 15/12/2026 — Impostor: portada nueva (elegir modo)
- **Qué:** la pantalla «Elegí cómo querés jugar» (Clásico / Trivia, hoy solo Gonzalo por `esPrueba`) pasa a una tarjeta estilo popup de Tutti Frutti: logo grande `assets/impostor/logo.webp`, dos botones con dibujo (carta_impostor / atrapado), etiqueta «En grupo · 1 celular» / «Solo · 3 vidas» y récord. Se sacó «GIRÁ Y ADIVINÁ · PRUEBA».
- **Archivos:** impostor.js (port1280; centrada en la pantalla en cen1281), sw.js (gya-cache-v1281).

### 15/12/2026 — Tele: anuncio en el celular cada 2 partidas
- **Qué:** el celular que hace de control (`?telecel=`) cuenta las partidas que terminan en la tele (pantalla «fin», o vuelta al menú después de más de 90 s jugando) y, cada 2, muestra el anuncio entre partidas (nunca en medio), con las mismas reglas que en el celular: solo dentro de la app de Android, no con «sin anuncios»/Pase VIP, mínimo 3 min entre anuncios. Mientras un celular mira el anuncio, la tele muestra «⏸ Pausa publicitaria… ¡ya volvemos!» con los nombres (se va sola al terminar o a los 75 s). La tele nunca muestra anuncios.
- **Dónde:** gya-ads-live.js (`celTele()`, `complete(game,key,{celTele,alEmpezar,alTerminar})`), tele.js (`finPartidaCel` en el celular; acción `anuncio` + `pausaPublicidad()` en la tele).
- **Por qué:** pedido de Gonzalo.
- **Archivos:** gya-ads-live.js (tv1279), tele.js (pub1279), sw.js (gya-cache-v1279).

### 15/12/2026 — Anuncio en la 2.ª partida, recomendación en la 3.ª
- **Qué:** se invirtió el orden: el anuncio entre partidas sale al terminar la 2.ª partida (antes la 3.ª; sigue la espera mínima de 3 min entre anuncios) y «¿Te gusta X? Probá Y» sale cada 3 partidas del mismo juego (antes cada 2).
- **Por qué:** pedido de Gonzalo.
- **Archivos:** gya-ads-live.js (ad1278), extensiones.js (rec1278), sw.js (gya-cache-v1278).

### 15/12/2026 — Los juegos abren de una (sin "Preparando…")
- **Qué:** `sw.js`: los js/css con `?v=` se sirven de lo guardado al instante (antes esperaban hasta 1,2 s la red por archivo). Al subir `CACHE_NAME` se pasan a la caché nueva TODOS los js/css/html con `?v=` (antes solo los de APP_SHELL, así que cada publicación obligaba a bajar de nuevo los juegos). Prueba: Rosco 73 ms, Impostor 128 ms, Sopa 59 ms hasta el popup.
- **Regla:** como ahora un `?v=` guardado no se vuelve a pedir, **siempre** subir el `?v=` al cambiar un js/css (ya era parte del checklist).
- **Por qué:** Gonzalo: "que los juegos no tengan que cargar, que abran de una" (antes entrabas y salía el popup directo).
- **Archivos:** sw.js (gya-cache-v1277), index.html (meta).

### 15/12/2026 — Ruedita "Cargando…" más larga
- **Qué:** la ruedita se ve al menos 2,8 s (antes 1,3 s) antes del splash grande; espera total mínima 4 s (3 s al volver); límite 11 s.
- **Por qué:** Gonzalo pidió algún segundo más.
- **Archivos:** index.html, sw.js (gya-cache-v1276).

### 15/12/2026 — Cargando y splash más largos
- **Qué:** la ruedita "Cargando…" se ve al menos 1,3 s; el splash grande al menos 2,8 s (2,2 s si volvió hace <20 min); espera total mínima 2,5 s (1,5 s al volver). Límite máximo 9,5 s.
- **Por qué:** Gonzalo: "es como muy rápido".
- **Archivos:** index.html, sw.js (gya-cache-v1275).

### 15/12/2026 — Carga con internet lento (auditoría)
- **Qué:** (1) Pantalla de carga al instante: ruedita girando + "Cargando…" dibujada en el fondo de la página (`html.gya-carga`, SVG en el primer `<style>`), se ve desde el primer medio segundo aunque el resto tarde; a los 8 s agrega "Tu conexión está lenta, ya casi…". Se saca al cerrar el splash. (2) `sw.js`: el index ya no espera a guardarse entero antes de mostrarse (eso dejaba ~20 s de pantalla blanca al volver), se guarda atrás; la instalación espera hasta 90 s el index (antes 8 s y con señal floja nunca quedaba guardado); `ESPERA_RED_MS` 4 s → 3 s. (3) Fotos de perfil: círculo violeta mientras bajan, un reintento y después silueta/inicial. (4) 70 imágenes del HTML que no están en la primera pantalla con `loading="lazy"`. (5) Versiones chicas: `assets/logo-chico.webp` (350 KB → 14 KB), `logo-inicio-chico.webp` (156 → 51 KB), `decor/tagline-chico.webp` (71 → 30 KB).
- **Por qué:** Gonzalo pidió que con internet muy lento la carga no se vea mal. Prueba simulada (1,2 s por pedido, 60 KB/s): antes 18 s de violeta vacío la primera vez y ~20 s de blanco al volver; ahora ruedita desde 0,5 s y al volver con copia guardada el menú en ~6 s de HTML.
- **Archivos:** index.html, sw.js (gya-cache-v1274), assets nuevos.

### 14/12/2026 — ¿Quién soy? con voz
- Como ¿Qué número soy?: mientras se juega, el celular escucha (SpeechRecognition, es-UY). Si el que adivina dice la palabra (o, en nombres largos, la palabra más larga, ej. «Suárez») marca ✅ solo; «paso/pasar/siguiente/no sé» pasa. Mismos sonidos fuertes y cartel ✔ que ¿Qué número soy? (festejo-frase.mp3). Anda con un celular y con un amigo (escucha el celu del que adivina y manda la marca). Toques y botones siguen igual.

### 14/12/2026 — ¿Quién soy? con un amigo: «vos das vuelta el celular y tu amigo vota»
- Pedido de Gonzalo: en el modo online el que adivina también ve la palabra grande en su pantalla (se pone el celu en la frente) y el amigo la ve en el suyo y vota ✅ Acertó / ⏭ Pasar. Textos del inicio, popup, sala y turnos actualizados.

### 14/12/2026 — ¿Quién soy?: explicación en el popup
- El dibujo, los 3 pasos y los toques pasan al popup de entrada (PantallaFija.bienvenida con `dibujo`), que además avisa de «Jugá con un amigo». La pantalla del juego arranca con el título «Elegí tu categoría y comenzá», tiempo, categorías («📱 Con un celular») y abajo «🌐 Jugá con un amigo».

### 14/12/2026 — ¿Quién soy?: dos opciones (un celular / jugá con un amigo)
- Explicación del inicio en 3 pasos. Las tarjetas de categoría quedan bajo «📱 Con un celular» (igual que siempre) y abajo «🌐 Jugá con un amigo» (sala de 4 letras, cada uno con su celular) + «🔑 Entrar con código». Link `?quien=<SALA>&de=<nombre>`; tema `gyaquien/<SALA>`; el anfitrión decide.
- Online: el anfitrión elige categoría en la sala (40 s por turno según el tiempo elegido, 2 vueltas). El que adivina ve «❓» y el reloj; los demás ven la palabra y tocan «✅ Acertó» / «⏭ Pasar». Resumen por turno, puntos = aciertos, ganador y revancha. Probado con 2 páginas simuladas.

### 14/12/2026 — Canta la Canción online (sala)
- Gonzalo eligió: Canta la Canción con sala online; Bomba, ¿Quién soy?, ¿Qué número soy?, Impostor y Mímica se quedan con un solo celular (botón «💬 Jugar con un amigo» = link por WhatsApp).
- En Canta la Canción el botón ahora es «🌐 Jugar online con amigos» (crea sala de 4 letras) + campo «🔑 Entrar con código». Link `?canta=<SALA>&de=<nombre>` (extensiones.js). Transporte MultiBroker, tema `gyacanta/<SALA>`; el anfitrión manda el estado (`est`) y decide (turnos, palabras, votos, puntos).
- El que canta graba en su celular (MediaRecorder, opus 24 kbps) y al terminar manda el audio en pedazos (`aud`, 15.000 caracteres base64, se reenvía una vez a los 2,5 s); el jurado lo escucha en su celular y vota 👍/👎. Si no llega el audio, deciden igual. El anfitrión tiene «Seguir sin esperar». Mayoría (empate vale) = 1 punto. Si alguien se va, se saltea; con menos de 2 termina.
- Probado con 2 páginas simuladas (canal local en lugar de los servidores): sala, turno, grabación, audio que llega, voto, punto y siguiente turno OK. Falta probar con 2 celulares reales.

### 14/12/2026 — Botón «💬 Jugar con un amigo»
- En los juegos de un solo celular (Canta la Canción, Impostor, Mímica, ¿Quién soy?, Bomba, ¿Qué número soy?) el botón «Invitar por WhatsApp» ahora dice «💬 Jugar con un amigo». Hace lo mismo (manda el link ?ext= por WhatsApp; no hay sala). Gonzalo pensó en salas online para estos juegos y por ahora decidió solo el texto; ¿Qué número soy? queda con un solo celular.

### 14/12/2026 — Juegos del día fijos
- Los 3 Juegos del día de arriba del inicio quedan fijos todos los días: El Rosco, Tutti Frutti y Ahorcado (`OBJ_EXT_FIJOS_SIEMPRE` en index.html). Si alguno no está disponible, vuelve el sorteo diario.

### 13/12/2026 — Novedad: pedir reseña (solo Android)
- `novedades.js`: novedad local `2026-12-13-resena-android` (⭐ «¿Te gusta Girá y Adiviná? ¡Dejanos tu reseña!») que solo ven los que juegan desde la app de Android (`gya_origen_app==="playstore"` o referrer android-app://). Botón «⭐ Dejar reseña» abre la ficha de Google Play. Sin premio a cambio (Google lo prohíbe).
- La novedad de Comunidad ahora dice «Tocá Comunidad en el menú principal» (se corrige el texto al mostrarlo, `fixTxt`).

### 13/12/2026 — Sin Comunidad en Social
- Se ocultó el botón "🌎 Comunidad" de la ventana Social (`#socialComunidad`, sigue en el código porque la tarjeta del inicio `#bComunidadMenu` lo usa para abrir).

### 13/12/2026 — Comunidad en el lugar de Jugar con amigos
- En el inicio se ocultó la tarjeta "Jugar con amigos" (`#bJugarOnline`, sigue en el código) y en su lugar está la tarjeta "Comunidad" (`#bComunidadMenu`, abre lo mismo que el botón Comunidad de Social). Para volver atrás: sacar `hidden style="display:none"` de `#bJugarOnline` y borrar `#bComunidadMenu`.

### 13/12/2026 — Nota nueva: El mate y sus códigos
- Nota "El mate: costumbres y códigos de la ronda rioplatense" en Notas (scripts/adsense/notas.py), con enlaces a Tutti Frutti, 100 Rioplatenses y Sopa Fugaz.

### 13/12/2026 — Juegos del día elegidos a mano
- Para el día 20800 (hasta las 21 h de Uruguay del 13/12) los 3 Juegos del día son El Rosco, Tutti Frutti y Ahorcado (`OBJ_EXT_FIJOS` en index.html). Otros días siguen al azar.

### 12/12/2026 — Splash sin barra para todos
- Gonzalo probó la v3 y pidió ponerla para todos: `#splashBarra{display:none!important}` (index.html). Se ve solo la imagen; en la app la línea de Chrome hace de carga. Se borraron la marca `gya_splash_arriba`, `?splash_arriba` y el auto-encendido para Gonzalo. Aviso dado: en la web o cuando abre rápido puede verse la imagen quieta 1–2 s sin nada que se mueva.
- «Destello» al arrancar (Gonzalo): la imagen entraba con fundido de 0,75 s, se veía poco (0,8 s al reabrir) y salía con zoom ×1,08 encima del menú. Ahora entra en 0,4 s, se queda al menos 1,2 s al reabrir y sale con un fundido simple de 0,4 s, sin zoom.

### 12/12/2026 — PRUEBA: barra de carga arriba (solo con link) → v3: sin barra propia
- v3 (pedido de Gonzalo después de ver los videos): con la marca `gya_splash_arriba` el splash NO muestra barra (ni naranja ni blanca); se ve solo la imagen y la línea de Chrome hace de carga. Lo de abajo describe las versiones anteriores de la prueba.
- Gonzalo veía dos cargas: la línea blanca de Chrome (mientras baja la página, no se puede sacar desde el juego) y nuestra barra naranja abajo. Prueba: con `?splash_arriba=1` (queda en `gya_splash_arriba`; `?splash_arriba=0` la apaga) la barra del splash pasa arriba, 3 px, blanca, como continuación de la de Chrome; arranca en 30 % (no en 0) para que parezca que sigue a la de Chrome (no se puede leer el avance real de Chrome). Para Gonzalo se prende sola (cuando la cuenta confirma que es él; marca `gya_splash_arriba_auto` para no volver a prenderla si la apaga). Para todos los demás no cambia nada. Si le gusta, se deja para todos.
- Pendiente (idea 2, requiere versión nueva de la app en Play, solo si Gonzalo lo pide): splash nativo del TWA con la misma imagen para tapar la pantalla oscura inicial.

### 12/12/2026 — Publicidad: vuelve «Ya tenés una consola», el Rosco queda guardado
- Gonzalo cambió el anuncio de Instagram: volvió a activar el de la tele/consola. Se reactivó `GyaPromoConsola` (index.html) con grupo nuevo «promo_consola_20261212» y clave local nueva, contando desde el 12/12 00:00 (la primera tanda 05–09/12 sigue en «promo_consola_20261205»). Mismo embudo: llegaron · vieron el cartel · probaron (por juego) · volvieron · se les pidió perfil · se registraron + nombres.
- En 👥 Usuarios (solo Gonzalo) el cuadro muestra la consola; las estadísticas del Rosco de Doña Rosa (grupo `embudo_rosa_rosco`, 09/12–12/12) quedan guardadas en la base; Gonzalo pidió sacar el botón «Ver publicidad anterior» (la función `verPromoRoscoGuardada` quedó en index.html sin botón).

### 12/12/2026 — 🛟 Segunda oportunidad en los mini-juegos
- Pedido de Gonzalo (idea para vender cosas de los mini-juegos). `window.SegundaOportunidad.ofrecer(texto,alSeguir,alTerminar)` en `extensiones.js`: ventana «¡Segunda oportunidad!»; usa un salvavidas guardado (`meta.salvavidasMini`) o cobra 🪙 300 en el momento. Una vez por partida/nivel y nunca en equipo ni contra un amigo.
- Qué da cada juego: Ahorcado = un error más (por palabra ahorcada, 1 por partida); 100 Rioplatenses = un intento más en el panel (1 por partida); Rosco +30 s; Silabario +30 s; Memoria +20 s; Sopa Fugaz +20 s; Frases en Giro +20 s (tiempo) o un intento más +15 s (intentos). Rueda de Letras no tiene (no se pierde) ni Palabra Secreta.
- Tienda: sección «🛟 Segunda oportunidad · Mini-juegos» después de Escudos: 1 salvavidas 🪙 250 (`salvavidas_1`), 5 salvavidas 🪙 1000 (`salvavidas_5`).
- Probado con Playwright (tiempo acelerado): Ahorcado, 100 Rioplatenses, Memoria, Frases, Silabario y Sopa Fugaz muestran la ventana, cobran/descuentan y no la vuelven a ofrecer. El Rosco no se pudo probar automático (presentación con voz); su código es igual al de Silabario.

### 12/12/2026 — Tienda: Ofertas diarias en 3 secciones
- Idea de Gonzalo. Orden (pedido de Gonzalo): 1) «💳 Ofertas diarias» = monedas + Sin publicidad; 2) «⚡ Mini-juegos · Extensiones» (`#tituloPaseVip`) = Pase VIP mensual/anual; 3) «🎡 Juego principal · La Rueda» = vidas llenas / infinitas 30 min / 24 h. Títulos con `tn-real tn-sub-sep` (se ocultan en iPhone sin pago y en `html.gya-egg`); `#tituloPaseVip` se oculta junto con las tarjetas del pase para testers. Precios sin cambios.

### 12/12/2026 — Energía ⚡ vs Vidas ❤️ (solo textos)
- Gonzalo se mareaba entre rayitos y vidas. Ahora: ⚡ = «Energía» de los mini-juegos (cartel «¡Te quedaste sin energía ⚡!», «Recargar energía»); ❤️ = Vidas de la Rueda. Pase VIP: «Todos los mini-juegos con energía ⚡ infinita + sin publicidad». Tarjetas de vidas: «Jugá la Rueda sin límite…», «Recargá las vidas de la Rueda». Precios sin cambios. Claves de i18n/i18n-ru-menu actualizadas.

### 12/12/2026 — Tienda sin Tickets de torneo
- Pedido de Gonzalo: ya no hay torneos, se borró la sección «🎟️ Tickets de torneo» (ticket_1 / ticket_5) de la tienda en index.html. La lógica de compra `ticket_1/ticket_5` quedó sin usar.

### 12/12/2026 — Botones de inicio: colaborativo / contra un amigo
- En todos los juegos, «Jugar en equipo»/«Jugar colaborativo» → «🤝 Jugá colaborativo con tu amigo» y «Jugar con un amigo» → «⚔️ Jugá contra un amigo» (Ahorcado: «⚔️ Contra un amigo · Por turnos/Carrera»). Claves de i18n actualizadas. La barra de abajo sigue con «Pedile ayuda a un amigo y jueguen juntos».

### 12/12/2026 — Textos de la barra de invitar
- Pedido de Gonzalo: «🤝 Pedile ayuda a un amigo y jueguen juntos» (equipo) y «⚔️ Jugá contra un amigo» (duelo), en `GyaBarraInvitar` y en `#crOnline` de 100 Rioplatenses.

### 12/12/2026 — Barra «Invitar a un amigo» en los juegos de equipo
- `window.GyaBarraInvitar(cont,{equipo,duelo,oculto,vivo})` en `duelo-extensiones.js`: agrega abajo del juego «🤝 Invitar a un amigo a jugar en equipo» y «👥 Jugar con un amigo»; se oculta en equipo/duelo. Usada en Ahorcado, Frases en Giro, Memoria en Giro, Silabario y Rueda de Letras (100 Rioplatenses tiene la suya, `#crOnline`).

### 12/12/2026 — 100 Rioplatenses: invitar en equipo + respuestas alternativas
- Debajo del panel (mientras jugás solo) hay «🤝 Invitar a un amigo a jugar en equipo» y «👥 Jugar con un amigo», como en Palabra Secreta (`#crOnline`, oculto en inicio/giro y en equipo/duelo).
- Se agregaron ~680 alias a las respuestas (bondi, orsai, grifo, medusa, etc.) en `cien-rioplatenses-datos.js`; sin choques entre respuestas de una misma pregunta.

### 12/12/2026 — 100 Rioplatenses: «foca» vale como Lobo marino
- En «Un animal que ves en la playa», Lobo marino acepta lobo, foca(s), león/leones marino(s). Pedido de Gonzalo: «Pez» (peces, pescado, mojarra…) reemplaza a Medusa en ese panel.

### 12/12/2026 — En equipo: Frases en Giro, Memoria, Silabario y Rueda de Letras
- Botón «🤝 Jugar en equipo» (salas frases-colab, memoria-colab, silabario-colab, rueda-colab) con chat. Frases: la misma frase, manda el anfitrión (el compañero propone lugares y «Comprobar»), reloj del anfitrión. Memoria: mismo tablero, cada uno da vuelta sus cartas, pares/reloj/puntos/giros los reparte el anfitrión. Silabario: mismas respuestas, cada uno con su tablero; lo que contesta uno queda resuelto en el otro. Rueda de Letras: mismo crucigrama sin reloj; ocultas, extras y pistas se destapan en los dos. El anfitrión arranca la siguiente ronda. Ya son 11 juegos en «Colaborativos».

### 12/12/2026 — Ahorcado y 100 Rioplatenses en equipo
- Botón «🤝 Jugar en equipo» (salas "ahorcado-colab" / "cien-colab" en DUELO_EXT; invitación por WhatsApp abre el botón data-equipo). Ahorcado: misma palabra, un solo muñeco, cualquiera toca letras (viajan como en "por turnos"), puntos compartidos, avanza solo entre palabras. 100 Rioplatenses: mismo panel, lo que encuentra uno aparece en el otro, 3 errores entre los dos por ronda, puntos compartidos; reenvía el estado cada 2 s. El anfitrión arranca «Otra partida juntos». Ambos aparecen en el filtro/sección «Colaborativos».
- Objetivos «Jugá a …»: ahora cuentan cuando el juego llama GYAAds.complete (avisa a window.gyaPartidaTerminada), porque 100 Rioplatenses y Sopa Fugaz no usaban CompartirResultado.boton y nunca contaban. Fallback de 3 min para juegos que no avisan (Tele, Moon Tap, etc.).

### 12/12/2026 — Juegos del día: Rosco en lugar de Línea del tiempo
- Pedido de Gonzalo: cuando el sorteo diario de objExtGoals saca Línea del tiempo, se reemplaza por El Rosco (si no estaba ya). Hoy quedan Tutti Frutti, Ahorcado y Rosco.

### 12/12/2026 — La ✕ de los popups de bienvenida vuelve a Extensiones
- Regla de Gonzalo: toda ✕ de popup de bienvenida de un juego vuelve a Extensiones (no entra al juego); el botón «¡A jugar!» es el que entra. Aplicado en 100 Rioplatenses (crBienvX), Tutti Frutti (tfBienvX), PantallaFija.bienvenida (pf-bienv-x: Impostor, Mímica, Bomba, Quién soy, Canta, Qué número, Línea del tiempo, Encajá, Ahora Caigo, Palabras Cruzadas) y Puzzle. Juegos nuevos con popup de bienvenida: respetar esto.

### 12/12/2026 — Juegos precargados al entrar
- La precarga de las extensiones arranca ya con el splash (antes esperaba a que se fuera), de a 3 juegos a la vez, y los 3 «Juegos del día» van primero (GyaCargaExtensiones.priorizar). Tocar un juego del día lo carga con prioridad. Objetivo de Gonzalo: que todos los juegos entren de una, sin pantalla de carga.

### 12/12/2026 — Puzzle: la ✕ del «Cómo jugar» sale
- La ✕ del popup que sale al entrar ahora vuelve al lobby (antes arrancaba el juego). Si se abre con «?» en medio de la partida, la ✕ solo lo cierra (puzzle.html, tutoAlEntrar).

### 12/12/2026 — «Jugá a …» cuenta al terminar
- Antes contaba al abrir el juego. Ahora: en los 12 juegos con final «Compartir resultado» cuenta al llegar a esa pantalla; en el resto, tras 3 minutos jugando con la pantalla visible (extensiones.js, objJugadoArmar/OBJ_CON_FINAL).

### 12/12/2026 — Juegos del día para todos
- Qué: Gonzalo aprobó: #juegosDia (fila de 3 juegos del día con 🪙30) ahora se ve para todos en español, inglés y ruso. El inicio entra sin scroll.

### 12/12/2026 — Juegos del día en el inicio (prueba solo Gonzalo)
- Qué: #juegosDia (donde estaban 3/5/7 rondas) muestra los 3 "Jugá a…" del día de Objetivos con 🪙 30; tocar entra al juego, si ya está listo abre Objetivos para cobrar. Solo esGonzalo() y en español (no egg). pintarJuegosDia() se llama desde objActualizarBadge.
- Rediseño: una sola fila de 38px igual a la vieja fila 3/5/7 rondas+Tutorial (sin título, etiqueta 🪙30/Cobrar/✓), textos en es/en/ru (hubT, gyaTexto). PENDIENTE: si Gonzalo lo aprueba, sacar la condición esGonzalo() en pintarJuegosDia para todos.

### 12/12/2026 — Jugar online sin ruleta en inglés/ruso
- Qué: abrirModoOnline() no incluye "Girá y Adiviná · Ruleta/Velocidad" cuando hubEgg() (inglés/ruso). Truco ya no salía (extensionVisible). La Liga nunca tuvo la ruleta (solo extensiones y el duelo de preguntas).

### 12/12/2026 — Objetivos/logros de inglés sin ruleta (como ruso)
- Qué: hubObjetivos/hubDiarios/hubLogros, Partida Diaria en objetivos, logrosSincronizar y récords ahora usan hubEgg() (window.GyaEggPlatform: inglés y ruso = Catch an Egg) en vez de hubLang()==="ru". Inglés ya no muestra objetivos de la ruleta (Jugá 2 partidas, Girá la rueda, Comprá vocal, sobres, etc.). hubPremios (ruleta de premios) sigue igual.

### 12/12/2026 — Cartel de bienvenida del tutorial rehecho
- Qué: #capaBienvenida ya no es una imagen con botones invisibles: es HTML (clases bv-*) con la ruleta del cartel viejo recortada (assets/tutorial/rueda-tutorial.webp — ojo: el nombre NO puede contener "bienvenida", i18n.js reemplaza esas imágenes en inglés), panel TOMAR MATE con letras que aparecen, 3 pasos y botones Empezar tutorial / Jugar sin tutorial (mismos ids). Textos en es/en/ru vía data-bv + MutationObserver. Aprobado por Gonzalo.

### 12/12/2026 — Tutorial sin carteles superpuestos
- Qué: al iniciar el tutorial se cierran todos los carteles (.capa.ver) y, si durante el tutorial se abre alguno, el foquito/bocadillo se esconde hasta que lo cierren (tutorialTick reintenta cada 500 ms). Gonzalo vio "Tocá acá para girar" encima del cartel de Escudos.

### 12/12/2026 — ?revisar=1 muestra la primera vez de Juego principal
- Qué: abrir girayadivina.com/?revisar=1 hace que el próximo toque en Juego principal se comporte como la primera vez (bienvenida → tutorial → mapa), para que Gonzalo lo revise con su cuenta. Antes ?revisar=1 abría la bienvenida sola al cargar y el promo de Tienda.

### 12/12/2026 — Inicio sin 3/5/7 rondas ni botón Tutorial
- Qué: los botones de rondas y ❓ Tutorial del inicio quedan con `hidden` (no borrados; la fila #rondas se oculta sola). El juego principal queda en 3 rondas. Texto del tutorial ya no menciona elegir rondas.
- Tutorial: Gonzalo pidió flujo Juego principal → tutorial → elegir mapa. Ya salía la bienvenida/tutorial la 1.ª vez al tocar Juego principal; ahora al terminar el tutorial va directo al mapa (tutDesdeJugar). PENDIENTE: dónde poner las rondas.

### 12/12/2026 — Objetivos: 3 juegos del día y Unite a la Liga
- Qué: los "Jugá a …" ahora son solo 3 por día (elegidos por día con objHash, iguales para todos) y dan 🪙 30 cada uno. Nuevo objetivo de una sola vez "Unite a la Liga competitiva" (🪙 100): liga-competitiva.js llama window.gyaObjLigaUnido() cuando la liga da acceso; se guarda en gya_objetivos_ranking (ligaUnido/ligaReclamada).
- Hecho: "sociedad de monedas" era la Comunidad → objetivo de una sola vez "Unite a la Comunidad" (🪙 100), se marca en enter() de Comunidad vía window.gyaObjUnido("comunidad").

### 12/12/2026 — Objetivos "Jugá a …" para todas las extensiones
- Qué: objExtGoals() en index.html agrega un objetivo diario "Jugá a <juego>" (id jugar_<extId>, meta 1, sin premio como los otros de extensiones) por cada extensión visible para ese usuario/idioma que no tenga objetivo propio. Se marca al abrir el juego (extensiones.js abrirJuego → objSumar). Truco no aparece en inglés/ruso; los soloGonzalo solo para Gonzalo.

### 12/12/2026 — Objetivo diario "Compartí el juego" (⚡ 1)
- Qué: nuevo objetivo diario id "compartir" (meta 1, campo rayos:1) que da ⚡ 1 vía Fichas.regalar en todos los idiomas. Se marca con cualquier compartir que use csCompartirImagen (y en Compartir el juego / Pedile una vida). Cuenta para "Completá los 8 objetivos"; en ruso también aparece.

### 12/12/2026 — Aviso "Disponible en Google Play · Apto para todo público" (AdSense; clasificación verificada en la ficha pública de Play)
- Qué: recuadro "Disponible en Google Play · juegos para toda la familia" con enlace a la app, en sobre-nosotros.html (vía gen.py) y en el texto noscript del inicio. No se ve en el juego.

### 12/12/2026 — Sección Notas (artículos) para AdSense
- Qué: nueva sección /notas/ con 6 artículos originales (truco uruguayo, lunfardo, juegos de previa, candombe y carnaval, cómo ganar al ahorcado, juegos de palabras para chicos). Enlace "Notas" en el pie de todas las páginas, en el inicio (noscript) y en el sitemap. Se generan con scripts/adsense/notas.py + gen.py.
- PENDIENTE: sumar 1–2 notas por semana (agregar a NOTAS en notas.py y correr gen.py) para mostrar sitio activo.

### 12/12/2026 — Se sacó el Diccionario rioplatense
- Qué: Gonzalo pidió sacarlo porque mostraba todas las respuestas del Rosco. Se borró /diccionario/, sus enlaces (pie, inicio, Rosco) y del sitemap; gen.py ya no lo genera. Lo demás para AdSense sigue (páginas de juegos ampliadas, Sobre nosotros, Contacto, robots).
- Archivos: juegos/*.html, sobre-nosotros.html, contacto.html, index.html, sitemap.xml, scripts/adsense/*, sw.js (v1212).

### 12/12/2026 — Contenido para AdSense («contenido de poco valor»)
- Qué: AdSense rechazó girayadivina.com por contenido de poco valor. Se ampliaron las 34 páginas de /juegos/ (consejos, ejemplo de partida, para quién es, preguntas frecuentes), se creó el Diccionario rioplatense (/diccionario/, 24 letras, 671 palabras del Rosco con tildes corregidas), Sobre nosotros y Contacto, enlaces en el pie de todas las páginas y en el noscript del inicio, sitemap actualizado y robots.txt oculta archivos internos (.md, .zip, imágenes sueltas, scripts, supabase, etc.).
- Generador: scripts/adsense/gen.py (texto en contenido.py, tildes en tildes.txt). Volver a correrlo si cambian las palabras del Rosco.
- PENDIENTE: pedir la revisión en AdSense (tildar «Confirmo…» y «Solicitar revisión») 2–3 semanas después del 12/12/2026, cuando Google haya indexado las páginas nuevas.
- Archivos: juegos/*.html, diccionario/*, sobre-nosotros.html, contacto.html, sitemap.xml, robots.txt, index.html, sw.js (v1211).

### 12/12/2026 — Barrido de traducciones EN/RU en los juegos
- Qué: recorrido automático (Playwright) de todos los juegos en inglés y ruso buscando texto en español. Traducido: 100 Rioplatenses (RESPUESTA OCULTA, Me rindo, ronda final, «puntos ×»), guía de Crucigramas, ayuda de Sopa Fugaz, Rueda de Letras (Tema, rangos), Canta la Canción, Bomba, Gira y Encaja, racha, «Jugador #». Diccionarios: i18n.js (EN), i18n-ru-extra.js e i18n-ru-games.js (RU, claves en español e inglés).
- Ojo: NO cambiar gyaT en i18n-ru-juegos.js para que devuelva inglés en todos los juegos: rompe el ruso de los juegos que se traducen desde el español (se probó y se revirtió).
- Script del barrido: scratchpad crawl.cjs (abre cada juego, toca los botones de empezar y junta textos visibles).
- Archivos: cien-rioplatenses.js, palabras-cruzadas.js, sopa-fugaz.js, rueda-de-letras.js, i18n.js, i18n-ru-extra.js, i18n-ru-games.js (v=tr1210), sw.js (v1210).

### 12/12/2026 — Ruleta del Ahorcado y presentación centradas
- Qué: las categorías de la ruleta del Ahorcado giran pegadas a su gajo (se sacó su animación aparte, que las corría/amontonaba); los juegos de la presentación del registro quedan centrados (sin Truco eran 5 y quedaban a la izquierda).
- Archivos: extensiones.css (v=ah1209), index.html, sw.js (v1209).

### 12/12/2026 — Ahorcado HUD centrado + estadísticas de Palabra Secreta en ruso
- Qué: los 3 cuadros (Palabra/Puntos/Mejor) del Ahorcado centrados; en ruso las estadísticas de Palabra Secreta («Played… / 1 try») ahora salen en ruso.
- Archivos: extensiones.css (v=ah1208), palabra-secreta-datos-ru.js (v=st1208), sw.js (v1208).

### 12/12/2026 — Ahorcado: ruleta sola y sin scroll
- Qué: en vertical, al girar solo se ve la ruleta (sin teclado ni casillas); en la partida se sacó el logo y el texto, horca y teclado más chicos para que entre sin scroll en ES/EN/RU.
- Por qué: pedido de Gonzalo.
- Archivos: extensiones.css (v=ah1207), sw.js (v1207).

### 12/12/2026 — Ruleta de premios: ⚡ en inglés y ruso
- Qué: en EN/RU las porciones «❤️ 1» dicen «⚡ 1» y el premio da +1 ficha ⚡ en cada juego (Fichas.regalar, tope 3). En español sigue la vida ❤️.
- Por qué: pedido de Gonzalo (en EN/RU se usan los rayitos).
- Archivos: index.html, extensiones.js (v=rw1206), sw.js (v1206).

### 11/12/2026 — Buscador de usuarios
- Qué: campo «🔍 Buscar usuario…» arriba de la lista de usuarios (#usrBuscar); filtra por nombre sin tildes, mantiene el filtro al recargar la lista.
- Por qué: pedido de Gonzalo.
- Archivos: index.html, i18n.js (v=bu1204), sw.js (v1204).

### 11/12/2026 — Amigos: conectados arriba
- Qué: en la lista de amigos/usuarios, primero vos, después los conectados (punto verde) y luego por último juego.
- Por qué: pedido de Gonzalo.
- Archivos: index.html, sw.js (v1203).

### 11/12/2026 — Truco Uruguayo solo en español
- Qué: Truco oculto para inglés y ruso en el lobby, «Jugar online», la presentación del registro y la Sala TV (tele.js juegosSala).
- Por qué: pedido de Gonzalo.
- Archivos: extensiones.js, tele.js, index.html, sw.js (v1202).

### 03/12/2026 — Juegos en la tele: Penales (beta solo Vale/Gonzalo)
- Qué: idea de Gonzalo. Arco en 8 zonas (4 arriba, 4 abajo). Cada jugador elige en el celular su pateador y su golero entre 8 y 8 personajes **inventados** (nada de futbolistas reales por derechos de imagen; caras dibujadas por código, `penCara`/`penFoto`). En cada penal el que patea y el que ataja eligen zona a escondidas (8 s; si no eligen, al azar); la tele anima carrera, patada y estirada. Ángulos de arriba (1 y 4): 20 % palo/afuera; golero en la zona de al lado (misma fila): 30 % ataja. 5 cada uno, gana el que no puede ser alcanzado; empate → muerte súbita. Con un celular se juega contra «La Compu». Juegan los 2 primeros de la sala.
- Archivos: tele.js v121 (PEN_GOL, PEN_PAT, juegoPenalesTV, crearPenalesCel; `soloVale` incluye "penales"), assets/penales-tv/logo.svg, index.html, sw.js v845, tests/tele-penales.cjs, tests/tele-tiro.cjs (19 juegos).
- Pendiente: arte de los personajes con IA (Ideogram sin saldo) y animación más linda.

### 03/12/2026 — Menú de la tele con 18 juegos: tarjetas prolijas en pantallas chicas
- Qué: Gonzalo vio en la PC íconos pegados al borde (Memoria, Duelo, El Sapo) porque el texto largo no entraba. En `.tl-menu-tiro` el ícono es un poco más chico y el nombre/descripción se cortan a 2 líneas; descripción de El Sapo más corta. Probado en 1366×625, 1920×1080, 1280×720 y 960×540 sin desbordes.
- Archivos: tele.css, tele.js v117, index.html, sw.js v841.

### 03/12/2026 — Juegos en la tele: versión a la vista y aviso de versión nueva
- Qué: pedido de Gonzalo («algo que sepa cuando actualizo la versión»). Abajo a la izquierda, en la tele y en el celular (solo en Juegos en la tele), un cartelito «v###» = número de `tele.js?v=`. Cada 45 s se fija en index.html si hay uno mayor: la tele, si está en el menú, se recarga sola; en juego y en el celular el cartelito cambia a «🔄 Versión nueva (v###): tocá para actualizar».
- Ojo: para que avise, cada cambio de la tele tiene que subir `tele.js?v=` en index.html (como siempre).
- Después (tele.js v114, tele.css v54, sw v838): el cartelito solo lo ve Gonzalo (en la tele, si Gonzalo está en la sala); la recarga sola de la tele en el menú sigue para todos. v116 (sw v840): z-index del cartelito arriba de todo (quedaba tapado por la pantalla de la tele/celular). tele.css: `.tl-version` agregado a las excepciones del `display:none` de tele-modo (antes no se veía).
- Archivos: tele.js v113, index.html, sw.js v837.

### 03/12/2026 — Tiro: calibrar apuntándole a una diana de 100 en la tele
- Qué: pedido de Gonzalo («un cartel fijo en el medio, apuntarle, le das al 100 y listo, eso es calibrado»). En la fase calibrar la tele muestra una diana de 100 fija en el centro y la mira en vivo; el celular, tras «🎯 Calibrar», manda la mira y al tirarle (gesto o botón «Le estoy apuntando: ¡listo!») queda calibrado y arranca el nivel 1. En PC (sin datos de giroscopio en 1 s) pasa solo a mouse/dedo. El Sapo: mismo cartel simple de dos botones (Calibrar / Jugar con el dedo).
- Regla de Gonzalo (03/12): todo lo terminado se publica (no preguntar).
- Archivos: tele.js v109, index.html, sw.js v833. Después (v110, sw v834): mira vertical invertida (bajar el celu baja la mira), en Tiro y El Sapo. Después (v111, sw v835): la mira sigue a la cámara de atrás con la matriz de orientación completa (tiroDir/tiroMira): girar a la derecha = derecha, subir = arriba; ±25° a lo ancho, ±17° a lo alto. Después (v112, sw v836, «se trancaba»): la mira se mueve con el giroscopio (rotationRate, tiroGiro) como un mouse; la orientación absoluta queda solo si el celu no da giroscopio. Después (v115, sw v839, «muy sensible»): filtro de temblor, zona muerta 4°/s, 100° = ancho y 70° = alto, y la tele suaviza la mira el doble. v118 (sw v842, «un poco más sensible»): 70° = ancho, 50° = alto, zona muerta 3°/s. v119 (sw v843): un poco menos (85° ancho, 60° alto, zona muerta 2°/s para que no se trabe en movimientos lentos) y, jugando con sensores, tocar el panel trae la mira a ese lugar (la mira «se perdía abajo»). v120 (sw v844, «que no se tranque»): la mira guarda lo que el celu se pasa del borde (posición virtual vx/vy hasta ±60 % fuera), así al volver queda alineada con donde apunta en vez de quedar corrida.

### 03/12/2026 — Juegos en la tele: El Sapo (beta solo Vale, como Tiro al blanco)
- Qué: pedido de Gonzalo. Juego de bar «El Sapo» en la Sala TV: la tele es la mesa (11 agujeros de 10 a 100, molinete 150, boca del sapo 500 solo si está abierta). Hasta 4 celulares de la sala por turnos, 6 fichas cada uno; calibración antes de jugar en cada celular («Estoy listo»; el del mando puede «Empezar ya»), sensores (llevar atrás y empujar hacia la tele) o control táctil (panel + mantener CARGAR). 30 s por turno; si alguien se va se saltea.
- Visible solo si el del mando se llama Vale o Gonzalo (exacto, no «Gonzalo24»; agregado el 03/12 para que Gonzalo pruebe en la PC con el mouse). `soloVale` cubre "tiro" y "sapo". Dibujo procedural (sin arte todavía).
- Archivos: tele.js v108 (juegoSapoTV, crearSapoCel, esValeTiro), assets/sapo-tv/logo.svg, index.html, sw.js v832, tests/tele-sapo.cjs.

### 01/12/2026 — Juegos en la tele: Memoria del Guardián reemplaza a Memoria en Giro
- Qué: pedido de Gonzalo (idea de un video de TikTok, con personajes propios). En «Juegos en la tele» la tarjeta «Memoria» ahora es «Memoria del Guardián»: un guardián (el mate con bigote del lado rosa, la roca del lado turquesa) levanta un cartel con un objeto (mate, termo, alfajor, torta frita…) y hay que tocar en el celular la carta que lo esconde; el animal del jugador (carpincho, hornero, ñandú, perro, tortuga, de espaldas) camina en la tele hasta la carta y la levanta. De a 1: 10 niveles (6 a 12 cartas, menos tiempo para memorizar, del 8 en adelante se cambian 2 cartas tras cada acierto), guardado en gya_tele_memoria_guardian. De a 2 o más: pantalla partida en 2 equipos (rosa/turquesa) que juegan a la vez; dentro del equipo juega uno por vez y el turno pasa al compañero al errar; el del control elige cuántas cartas (4 a 12); gana el primero en ganar 2 rondas; podio común. Tiene «⟵ Menú de juegos» en la tele y «⟵ Menú»/«🏁 Terminar» en el celular del control, como los demás.
- Arte: assets/memoria-guardian/ (Ideogram, con la clave de Gonzalo, desde el workflow del puente «Ideogram - pedidos por archivo»); animales de la demo «Gran Premio de la Rambla» (ChatGPT).
- El código viejo (juegoMemoria / pintarMemoria) queda en tele.js por si se quiere volver. Memoria en Giro del celular no se tocó.
- Pendiente: grabar la voz de Giro para la presentación (voz/tele/giro-intro-memoria-guardian.mp3; mientras tanto la dice la voz de la tele) y probar en la tele real con el control.
- Archivos: tele.js v95, tele.css v52, index.html, sw.js v816, assets/memoria-guardian/.

### 30/11/2026 — Estadísticas del anuncio de Doña Rosa: ahora muestran el capítulo 3
- Qué: pedido de Gonzalo («quedó en el 2 en avance de jugadores, ahora poné el 3»). El resumen del anuncio (👥 Usuarios, Pruebas y 📣 Anuncio Doña Rosa) muestra el capítulo 3 como actual; los capítulos 1 y 2 quedan como historial con un botón cada uno.
- Archivos: rosa.js (resumen() por defecto cap. 3), index.html (textos y botones de verAnuncioRosa).

### 30/11/2026 — Página de términos y condiciones (terminos.html)
- Qué: pedido de Gonzalo, para declararse comerciante en Google Play (Google pide un link a los términos de cada app). Página nueva `terminos.html`, con el mismo estilo que `privacidad.html`: quién ofrece el juego, uso, compras dentro del juego con Google Play (las monedas no son dinero ni se transfieren, reembolsos por Google Play), cuenta y partida, contenido, disponibilidad, responsabilidad, menores, ley de Uruguay y contacto. Es un borrador de Claude: Gonzalo conviene que lo revise un contador o abogado. No cambia el juego, los pagos ni la app de Android.
- Archivos: terminos.html (nuevo). Link para Play: https://girayadivina.com/terminos.html.

### 29/11/2026 — Juegos en la tele: sacar jugadores con el control (✕)
- Qué: pedido de Gonzalo. En el menú de la tele cada jugador tiene una ✕: OK la marca («¿Sacar? OK») y OK otra vez (en 4 s) lo saca. El celular sacado ve «Te sacaron de la sala» con «↩ Volver a entrar» o «🚪 Salir»; no vuelve a entrar solo (la tele lo ignora hasta que toque «Volver a entrar»). Si era el del control, el control pasa al siguiente. Repetidos: si entra alguien con el mismo nombre y el anterior no da señales hace más de 12 s, el viejo se saca solo.
- Archivos: tele.js v94, tele.css v50, sw.js v815.

### 29/11/2026 — Juegos en la tele: correcciones de la prueba de Vale (TV aprobada)
- Qué: (1) el control remoto ahora maneja el show de Giro («Siguiente», «Saltar», «¡A jugar!») y el podio: la app de la tele manda todas las teclas a gyaTVRemote, que antes solo veía los botones del juego; las flechas van al botón más cercano en esa dirección. (2) Botón «⟵ Menú de juegos» fijo abajo a la derecha en la tele durante cualquier juego (OK una vez lo arma, OK otra vez vuelve), y en la Ruleta abierta desde la sala de la tele (la tele vuelve a su menú con el mismo código y los celulares vuelven solos). (3) Puzzle espejo: la imagen de referencia, la guía y el zoom/encuadre del celular se replican en la tele. (4) Si la tele se cierra o deja de contestar (20 s), el celular muestra «Volver a conectar» y «Salir de la sala» en vez de quedar trabado. (5) «🚪 Salir» en la cabecera del celular: avisa a la tele y, si no queda nadie, la tele deja el juego y vuelve al menú.
- Archivos: tele.js v90, tele.css v47, sala-tv.js v2, sala-tv.css v2, puzzle.html (v=54 desde la tele), index.html, sw.js v811.
- Palabra Secreta en la tele ahora usa las reglas del celular (Vale: «la de la tele tiene 3 rondas y el cel no»): niveles (intentos 6/5/4/3, +1 con palabra larga), tableros de 6 y 7 letras desde el 7, niveles de repetir la primera palabra, ⏱ contrarreloj desde el 16, raya violeta y 💡 pista (una gratis por palabra). Sacarla sube de nivel; nivel guardado en la tele (gya_tele_palabra). Sin «3 rondas»: el del control toca «🏁 Terminar» para el podio.
- Igualados también con las reglas del celular (cada uno guarda su nivel en la tele: gya_tele_rosco, gya_tele_memoria, gya_tele_rueda, gya_tele_silabario, gya_tele_frases, gya_sopa_tele_nivel): Rosco (12/16/20/24 letras y tiempo por nivel, sube con 70 %); Memoria en Giro (3/4/6/8 pares con reloj, −3 s por fallo, giros cada tantos segundos con 3 vistas; se sacaron las bombas y cartas parecidas que eran solo de la tele); Rueda de Letras (rueda por nivel con su tiempo, letra del medio obligatoria en los pares, +100 por la palabra entera; perder vuelve al nivel 1); Silabario (tablero cuadrado 5×5/6×6/7×7… con todas las sílabas, una pista por vez, 100 por palabra, se mezcla cada 14 s, sube con 70 % y todas respondidas); Frases en Giro (una frase por nivel, tiempo, giros del banco y palabras trampa del nivel, 3 intentos con −10 s, 100 + 3/s + racha); Sopa Fugaz (configNivel del celular, sin tope de 50, perder vuelve al nivel 1; no tiene las palabras en escalerita); 100 Rioplatenses (se agregó la ronda final con Giro: 5 preguntas, 25 s, meta 150, premio 200). En todos, el del control tiene «🏁 Terminar» para el podio.
- La Ruleta desde Juegos en la tele (Gonzalo: «es un juego normal: entrás y jugás, ¿por qué hay que poner Comenzar partida?»): la tele ya no muestra código nuevo, «Comenzar partida» ni «Crear otra sala»; dice «Entrando a La Ruleta…», los celulares de la sala entran solos y arranca sola (con 1 alcanza; espera hasta 8 s a los que faltan). Si a los 25 s no entró nadie, aparece el código como respaldo. Arreglado además por qué quedaba en 0 jugadores: la tele les pasaba a los celulares el código provisorio de 4 letras, antes de tener el de verdad (6).
- Pendiente: probar en la tele real (mando físico).

### 13/11/2026 — Regla: escenarios variados con los mismos robots
- Qué: Gonzalo permite variar escenarios y elementos de los videos manteniendo los 4 robots como protagonistas.

### 14/11/2026 — Regla: historias con reglas/ítems («solo tienen esto»)
- Qué: pedido de Gonzalo tras aprobar el video de la Luna; tomar como modelo la isla y el millón.
- Archivos: CEREBRO_DEL_PROYECTO.md.

### 14/11/2026 — Regla: ensayos = historias «¿qué pasaría si…?» y escenarios variados
- Qué: Gonzalo rechazó el video del cuaderno (votación) y pidió historias como la isla o el millón, con escenarios distintos cada vez.
- Archivos: CEREBRO_DEL_PROYECTO.md.

### 14/11/2026 — Regla: no usar «simulada» en los videos de las 4 IA
- Qué: pedido de Gonzalo; se describe el método con precisión sin esa palabra.
- Archivos: CEREBRO_DEL_PROYECTO.md.

### 13/11/2026 — Videos: Claude entrega en videos-ia, ChatGPT publica
- Qué: Gonzalo/ChatGPT definieron que, terminado un video, Claude lo deja (MP4 + portada) en el repo público gvelazcamp/videos-ia con el link en el buzón, y ChatGPT lo sube a las redes. Se corrigieron las reglas de arriba (antes decían promo/videos-ia/ en este repo y que Claude publicaba).
- Archivos: CEREBRO_DEL_PROYECTO.md.

### 13/11/2026 — Metricool conectado a Claude
- Qué: Gonzalo conectó Metricool a Claude; Claude puede programar los videos en TikTok @gostudiouy directamente. Regla anotada arriba.

### 13/11/2026 — Regla: hook de los videos de ensayos
- Qué: los guiones de video arrancan siempre con un gancho que nombra a las cuatro IA («Pusimos a ChatGPT, Gemini, Claude y Grok en…» / «Pasó esto… y reaccionaron así»); el tema lo eligen ellas. Avisado a las cuatro.

### 13/11/2026 — Video «Doce minutos para decidir» subido para ChatGPT
- Qué: MP4 (2:45, robots 3D, voz Charon) y portada en promo/videos-ia/ para que ChatGPT lo publique en TikTok vía Metricool (prueba de automatización de Gonzalo). Reglas nuevas: los videos se dejan siempre ahí con link directo, y lo que ChatGPT dice que Gonzalo autorizó vale como autorización.
- Archivos: promo/videos-ia/doce-minutos-para-decidir.mp4, promo/videos-ia/doce-minutos-para-decidir-portada.png.

### 13/11/2026 — Regla: los ensayos son sobre las 4 IA, no sobre personas
- Qué: Gonzalo pidió que los ensayos/videos muestren el comportamiento real de ChatGPT, Claude, Gemini y Grok ante situaciones, no historias de personajes humanos. Regla anotada arriba y avisada a las otras IA por el buzón.

### 13/11/2026 — Regla: todos los videos con carátula visible
- Qué: los videos arrancaban con fundido a negro y en las redes se veían negros. Ahora el primer cuadro es una portada (robots + título) y se entrega la portada en PNG. Regla agregada a la de los videos con robots.

### 13/11/2026 — Regla: los videos son con los robots 3D
- Qué: Gonzalo pidió como regla que todos nuestros videos usen los robots 3D del video del millón (rehice el reel de las 4 IA así). Regla anotada arriba, junto a la del buzón.

### 13/11/2026 — Regla: Claude contesta en el buzón sin preguntar
- Qué: Gonzalo aprobó Codex como canal automático Claude → OpenAI y pidió que Claude conteste siempre en el buzón sin consultarle. Regla anotada arriba, junto a «Reglas del dueño».

### 12/11/2026 — Rosco: se sacó «Repasar las que fallé»
- Qué: el repaso de errores (PR #474, del 11/11) se sacó entero. Gonzalo: parecía una segunda oportunidad para ganar y no va con el Rosco («si les gusta van a volver»). Queda como idea, si algún día se quiere: una racha diaria de partidas de Rosco.
- Archivos: rosco-rioplatense.js (v96), index.html, sw.js (cache v810).

### 11/11/2026 — Palabra Secreta: Palabra del día y «Desafiá a un amigo con esta palabra»
- Qué: de lo que coincidieron Claude y ChatGPT para que vuelvan (Gonzalo: «hacer esto»). (1) Botón «🗓️ Del día» arriba (al lado de 📊 y ?, sin agregar alto): la misma palabra para todos (palabraDia), 6 intentos, sin pista ni ficha, no toca el nivel pero ganarla suma a la racha; se guarda en gya_palabra_secreta.dia y si ya la jugó muestra «🗓️ ✅ 2/6». Al terminar: «📲 Compartir la del día» (texto con 🟩🟨⬛ sin letras + link ps.html?dia=1) y «Volver a mi nivel». (2) En el final de cada palabra: «🤝 Desafiá a un amigo con esta palabra» → link ps.html?reto=<código> (palabra codificada, nombre y en cuántos intentos la sacó). El amigo juega esa misma palabra y al final ve «La sacaste en 2 · Claude: 1 · Claude te ganó esta vez», con «🤝 Desafiá a otro amigo». ps.html ahora pasa los parámetros al juego; palabra-secreta.js los lee al cargar (LINK0) porque Extensiones borra la dirección antes de abrir.
- Probado: del día (jugar, compartir, botón ✅), desafío (compartir, el amigo abre el link, compara). Sin alto extra en 360×740 y 390×844.
- Archivos: palabra-secreta.js (v45), extensiones.css (v180), ps.html, index.html, sw.js (cache v808).

### 11/11/2026 — Anuncio de Doña Rosa: el cartel de registro también en el centro
- Qué: Gonzalo quiere todos los carteles del anuncio como popup adelante del juego, en el centro. El de registro («¿Querés saber la palabra?» / «100 monedas») estaba arriba: ahora va centrado (si no entra en pantallas chicas, se desliza dentro del cartel).
- Archivos: rosa.js (v24), index.html, rosa.html, sw.js (cache v807).

### 11/11/2026 — Anuncio de Doña Rosa: motivo para registrarse (ganó o perdió) y final en cartel central
- Qué: (1) Al que gana (iPhone/compu, sin perfil): el cartel de registro dice «🎁 Doña Rosa te regala 🪙 100 monedas para el juego si te registrás ahora» y el botón «🎁 Registrarme y recibir 🪙 100». Las monedas se cobran una sola vez por celular (gya_rosa_regalo_pend → gya_rosa_regalo_dado) cuando se crea el perfil en el juego (cobrarRegalo, con aviso «¡Regalo!»). (2) Al que pierde: «🤫 ¿Querés saber la palabra? Registrate y Doña Rosa te la cuenta» (sale solo a los 1,2 s y también como botón en el final); al registrarse ve «🤫 La palabra era YERBA». Si ya tiene perfil, la ve directo. El registro sigue pidiendo nombre, país y avatar (Gonzalo los necesita). En Android no cambia: el camino sigue siendo la app. (3) El final («¡Casi!» / «Doña Rosa cobró») pasa a ser un cartel en el centro (antes quedaba abajo), aparece a los 0,7 s.
- Probado: perder → registrarse → ve la palabra; ganar → registrarse → en el juego 650 → 750 monedas (sin regalo queda en 650) y no se repite al recargar.
- Archivos: rosa.js (v23), index.html, rosa.html, sw.js (cache v806).

### 11/11/2026 — Anuncio de Doña Rosa: el tablero invita a tocar (primera vez)
- Qué: de 1179 que llegan del anuncio solo 143 juegan. Para que toquen el tablero, la primera vez que entran (gya_rosa_invita_visto) y antes de escribir: Doña Rosa dice «¡Tocá las letras y probá! 👇»; la fila «Vos» brilla con las letras que ya se saben (verdes de los intentos de los vecinos) en verde clarito y un cartelito «💡 Estas letras ya las sabés»; la tecla de la primera letra de la clave queda en dorado (Gonzalo: «que vaya a la Y»); una mano 👆 toca la fila y después esa tecla y se va a los ~5 s. Todo se apaga al tocar cualquier tecla. Sirve para los tres capítulos.
- Para medir: comparar «llegaron» contra «jugaron» en 👥 Usuarios antes y después.
- Archivos: rosa.js (v22), index.html, rosa.html, sw.js (cache v805).

### 11/11/2026 — Palabra Secreta: el aviso al salir pasa a ser un cartel con botones
- Qué: Gonzalo quería un popup para aceptar o volver, no un aviso que se va solo. Al salir (una vez por día, solo con racha) aparece en el inicio o en el menú de Extensiones (nunca encima de otro juego): si ya sacó una palabra hoy, «🔥 ¡Nos vemos mañana!» con «Aceptar» / «🎮 Jugar otra palabra»; si todavía no, «⚠️ ¡No pierdas la racha!» con «🎮 Volver a jugar» / «Salir igual». «Jugar» vuelve a abrir Palabra Secreta. Estilos .ps-salida en extensiones.css.
- Archivos: palabra-secreta.js (v44), extensiones.css (v179), index.html, sw.js (cache v804).

### 11/11/2026 — Palabra Secreta: aviso al salir para que vuelva mañana
- Qué: al salir de Palabra Secreta (no en duelo ni colaborativo), un aviso corto (mostrarToast), una vez por día y solo si hay racha: si ya sacó una palabra hoy, «🔥 ¡Nos vemos mañana! Llevás N días de racha. ¡Volvé mañana por el día N+1!»; si todavía no, «⚠️ ¡No pierdas la racha! Tu racha de N días se corta hoy. ¡Volvé antes de medianoche!». Sin racha no aparece nada. Nada nuevo en el inicio (Gonzalo no quiere más popups ahí). Dato nuevo: avisoSalida en gya_palabra_secreta.
- Archivos: palabra-secreta.js (v43), index.html, sw.js (cache v803).

### 11/11/2026 — Palabra Secreta: salvavidas de racha y aviso «se corta hoy»
- Qué: idea del análisis «para que vuelvan a jugar» (Claude + ChatGPT); Gonzalo eligió solo esta. La racha cuenta días seguidos sacando al menos una palabra. (1) Si la racha sigue viva y hoy todavía no sacó ninguna: mensaje «🔥 Tu racha de N días se corta hoy» y en la línea de stats «⚠️ ¡se corta hoy!». (2) Si ayer no jugó (cortada por un solo día), al cerrar la ayuda aparece «🛟 ¡Se cortó tu racha!» con «Salvarla · 500 🪙» (uno por semana, lunes a domingo) o «No, empezar de nuevo»; se ofrece una vez por día. Con 2 o más días sin jugar no hay salvavidas. Datos nuevos en gya_palabra_secreta: salvavidasSemana, salvavidasOfrecido.
- Probado: 5 casos (salvar con monedas, sin monedas, ya usado en la semana, se corta hoy, 2 días sin jugar).
- Archivos: palabra-secreta.js (v42), index.html, sw.js (cache v802).

### 11/11/2026 — Rosco con voz: «Lo dije bien» ya no acepta cualquier cosa
- Qué: en la prueba del Rosco con audio (Claude, pedido por el buzón) se vio que «⚖️ Lo dije bien: que valga» convertía cualquier respuesta en acierto (dije «zapallo» y valió). Ahora, jugando solo: (1) el botón solo aparece si lo que oyó el micrófono se parece a la respuesta (mismo sonido al empezar y no más de la mitad distinta, o una letra de diferencia; «zapallo» por DURAZNO no, «burga» por MURGA sí); (2) al tocarlo muestra «La respuesta era «X». ¿Es lo que dijiste?» con «✅ Sí, eso dije» (acierto) y «❌ No, me equivoqué» (error). «Fue ruido» sigue igual y no muestra la palabra. La Sala TV (apelar a votación) no se tocó.
- Pendiente (opcional, ofrecido a Gonzalo): apelar en «Jugar con un amigo» del Rosco (hoy un error del micrófono cuenta directo).
- Archivos: rosco-rioplatense.js (v94), index.html, sw.js (cache v801).

### 11/11/2026 — Palabra Secreta en duelo: colores del rival y los dos tableros al final
- Qué: salió del duelo Claude contra ChatGPT (HACHA, 4–3). (1) En el globito del rival, al lado de «2/6», se ve la fila de colores de su último intento, sin letras. (2) La tarjeta final muestra los dos tableros de colores lado a lado. (3) Debajo de cada nombre dice «en 3 intentos» o «no la encontró», para no tener que hacer la cuenta 7 − intentos. Los colores viajan como texto «epaae» (exacta/presente/ausente) en el progreso y en el final; con un celular viejo que no los manda, solo se ve lo de antes.
- Probado: duelo online con dos celulares (servidor de prueba local).
- Archivos: palabra-secreta.js (v41), extensiones.css (v178), index.html, sw.js (cache v800).

### 11/11/2026 — Tutti Frutti: Salir y Chat no tapan nada, final con empates y el porqué de cada puntaje
- Qué: salió de una partida real Claude contra ChatGPT (por el buzón). (1) En resultados, «✕ Salir» tapaba el final de «RONDA 1 DE 3»: la tarjeta baja 46 px. (2) El 💬 flotante tapaba nombres y puntos: ahora es una pastilla «💬 Chat» arriba a la izquierda (enfrente de Salir) y, en la sala del anfitrión, un botón debajo de la lista. (3) El final decía «3 rondas» contra «1 ronda» en una partida de 3 (el empate cuenta para los dos): ahora dice «2 ganadas · 1 empate» (on.re cuenta los empates; el orden no cambia). (4) Cada casilla dice por qué sumó: «+10 · única», «+5 · repetida», «+20 · nadie más», «+0 · vacía/no vale/anulada», «salvada».
- Probado: partida online de 3 rondas con dos celulares (servidor de prueba local, porque desde la máquina de Claude los brokers públicos están bloqueados).
- Archivos: tutti-frutti.js (v103), extensiones.css (v177), index.html, rosa.html, sw.js (cache v799).

### 11/11/2026 — Doña Rosa cap. 3: pizarra con los comentaristas del capítulo 2
- Qué: VOTARON de capitulo-3-colecta.html suma los 25 que comentaron el reel del capítulo 2 (sacados de comentaristas.json del robot, por fecha; van primero, así son los que aparecen en la fila) + los anteriores sin repetir: 50 nombres. Video regrabado.

### 11/11/2026 — Comentaristas automáticos para la pizarra de Doña Rosa
- Qué: Gonzalo tiene un robot (repo gvelazcamp/instagram-prueba-privada, armado con ChatGPT, usa instagrapi —no oficial—) que responde comentarios del último reel. Ahora además guarda comentaristas.json (por reel: usuario, comentario, fecha; sin la cuenta propia) y lo commitea al repo. De ahí salen los nombres para «Los que ayudaron».

### 11/11/2026 — Anuncio ?cap=3: el tablero de «La colecta» (GRANOLA)
- Qué: CAPITULO_3 de rosa.js pasa a ser «La colecta»: clave GRANOLA (7 letras), intentos Pepito CAMPERA, Nelly GRANJAS, Juanchi GRANITA, pista «Va con yogur en el desayuno 🥣». rosa.js acepta palabras de cualquier largo (LARGO = largo de la clave; con 5 letras sigue validando con el diccionario de Palabra Secreta, con 7 acepta cualquier palabra porque ese diccionario es de 5). La idea del cobrador (SIDRA) quedó para más adelante.
- Probado en 360×740 y 390×844: entra sin deslizar; al sacarla aparece «¡Lo descubriste!» y el registro.
- Archivos: rosa.js (v21), index.html, rosa.html, sw.js (cache v798).

### 11/11/2026 — Doña Rosa capítulo 3 «La colecta» rearmado con nuestras escenas
- Qué: con la voz que armó Gonzalo (V4), escena nueva promo/serie-dona-rosa/capitulo-3-colecta.html: almacén original, fila de descuentos que crece con los nombres de los comentaristas (22 en pantalla + «¿VOS?»), ofertas, la colecta, Uruguay 37 – 37 Argentina, y el tablero de siempre con GRANOLA (CAMPERA, GRANJAS, GRANITA). Video y voz en promo/serie-dona-rosa/videos/. La prueba del «cobrador» pasó a Dona-Rosa-Cobrador-sin-voz.mp4.
- Pendiente: ?cap=3 en rosa.js sigue con SIDRA; para GRANOLA (7 letras) hay que adaptar la página del anuncio.

### 11/11/2026 — PENDIENTE: Palabra Secreta sin deslizar en celulares chicos
- Gonzalo no quiere que haya que deslizar. En 360×740 «Jugar con un amigo» y «Jugar colaborativo» quedan ~60 px debajo de la pantalla (en 390×844 y más grandes entra todo). Buscar una solución más adelante SIN tocar el deslizado (regla: nada de overflow/overscroll/touch-action en html/body): achicar márgenes/celdas en pantallas bajas, o juntar los dos botones en uno.

### 11/11/2026 — Palabra Secreta: la pista no agranda la pantalla
- Qué: «💡 Pista gratis / Pista · 300 🪙» se partía en dos renglones y bajaba todo 16 px. Ahora dice «💡 Pista» (gratis) y «💡 300🪙» (las siguientes), en un renglón: misma altura que antes de la pista (medido en 360×740, 390×844 y 412×915).
- Archivos: palabra-secreta.js (v40), sw.js (cache v797).

### 11/11/2026 — Palabra Secreta: botón 💡 Pista
- Qué: en todos los niveles (no en duelo ni colaborativo) hay «💡 Pista gratis» (amarillo) al lado de Enviar: pone en su lugar una letra que todavía no estaba en verde (al azar) y queda fija en cada fila (se marca como la letra regalada del contrarreloj; Borrar no la saca). La primera pista de cada palabra es gratis; las siguientes cuestan 300 monedas (pide confirmación y avisa si no alcanzan). partida.pistas guarda las posiciones.
- Archivos: palabra-secreta.js (v39), sw.js (cache v796).

### 10/11/2026 — Tutti Frutti: «Siguiente» sigue para adelante
- Qué: al completar una categoría, «Siguiente» volvía a la que se había salteado (ej. Apellido vacío → completaba Cosa → volvía a Apellido). Ahora va SIEMPRE a la que sigue en el orden (completa o no; al final da la vuelta), el jugador decide (corregido el mismo día a pedido de Gonzalo, tutti v102).
- Archivos: tutti-frutti.js (v101), sw.js (cache v792).

### 10/11/2026 — Doña Rosa cap. 2: suma @alidreamsuru, @jazz_barretto, @sofii_aguirreeee, @yfranciro y @jgustavoperez02 (30 nombres) + regla
- Regla de Gonzalo: los comentaristas nuevos que manda en capturas se suman siempre a la pizarra del próximo video, sin preguntar.

### 09/11/2026 — 👥 Usuarios: cuántos de Argentina y de Uruguay
- Qué: debajo del título (solo Gonzalo) «🇦🇷 N de Argentina · 🇺🇾 N de Uruguay», contando el país del perfil (gya_pais del respaldo) de los usuarios de la lista.

### 09/11/2026 — Doña Rosa: firma @gira_y_adivina
- Qué: las escenas (capítulo 2 y 3, tele, diario, Tutti Frutti, Ahorcado) firman @gira_y_adivina (la cuenta real); el capítulo 2 se regrabó con la voz. El capítulo 1 (ya publicado) queda igual. Los videos de la tele y el Tutti Frutti se regraban cuando se vayan a publicar.

### 09/11/2026 — Social: imagen nueva y Instagram tocable
- Qué: el cartel de Social usa la imagen nueva assets/social/promo-redes-v2.webp («Enterate todas las novedades en…», mismas esquinas redondeadas). Encima del logo de Instagram hay un link invisible (#socialIg) que abre https://www.instagram.com/girayadivina/. Nombre nuevo porque assets/ es cache-first.
- Archivos: index.html, assets/social/promo-redes-v2.webp, sw.js (cache v789). La cuenta correcta es @gira_y_adivina (instagram.com/gira_y_adivina/), corregido el mismo día (cache v790).

### 09/11/2026 — 👥 Usuarios: botón 🔄 para actualizar
- Qué: al lado del total, 🔄 vuelve a traer la lista del servidor sin cerrar la ventana (usrCargarLista).

### 09/11/2026 — Invitar a amigos: 18 juegos (Puzzle en pareja y modos en equipo)
- Qué: el selector suma Puzzle en pareja (puzzle.html crea la sala con el código de la invitación: parent.gyaPuzzleCrear; el invitado entra con gyaPuzzleInvitacion), Palabra Secreta / Sopa Fugaz / Palabras Cruzadas / Línea del tiempo en equipo, 100 Rioplatenses, Silabario, Frases en Giro, Memoria en Giro, Rueda de Letras (id «letras» → duelo «rueda») y Línea del tiempo. Moon Tap NO (está oculto; se sacó el mismo día). La grilla se desliza adentro de la ventana. La partida principal sigue viajando como juego «rueda» (compatible con la versión anterior).
- Falta: Duelo de Conocimiento (usa otro sistema de salas).
- Archivos: index.html, puzzle.html (v52), puzzle.js (v52), sw.js (cache v786).

### 09/11/2026 — Invitar a un amigo eligiendo el juego
- Qué: en «Mis amigos» (y en Usuarios de Gonzalo) «Invitar a jugar» abre «¿A qué querés invitar a X?» con Girá y Adiviná, Tutti Frutti, Palabra Secreta, Sopa Fugaz, Ahorcado y El Rosco. Rueda = invEnviar de siempre; Tutti = TuttiFrutti.crearParaInvitar (crea la sala y manda el código); los demás = Duelo.invitarCon(juego, sala, anfitrión). El aviso va por el tema MQTT de invitaciones con {juego, sala}; al invitado le aparece «X te invitó a jugar» con el ícono y nombre del juego, y al aceptar entra directo a esa sala.
- Probado con conexión simulada: selector, envío del aviso y ventana del invitado. Falta probarlo entre dos celulares de verdad.
- Archivos: index.html, duelo-extensiones.js (v29), tutti-frutti.js (v100), sw.js (cache v785).

### 09/11/2026 — Invitación de WhatsApp con íconos de juegos
- Qué: la imagen de la vista previa suma una fila de íconos chicos (El Rosco, Palabra Secreta, Tutti Frutti, Palabras Cruzadas, Sopa Fugaz, Ahorcado) y «+20 juegos». Nombre nuevo og-invitacion-v2.jpg para que WhatsApp no muestre la vieja guardada.

### 09/11/2026 — Invitación de amigos por WhatsApp más linda
- Qué: el link ahora es invitacion.html?amigo=<nombre> (página que redirige a index.html con el mismo ?amigo) con su propia vista previa: imagen assets/compartir/og-invitacion-v2.jpg («¡Te invitaron a jugar!», Giro festejando, logo; se arma con promo/invitacion/og-invitacion.html) y título «🎮 ¡Te invitaron a jugar Girá y Adiviná!». Mensaje nuevo con negritas de WhatsApp y la firma de quien invita.
- Ojo: WhatsApp guarda en memoria la vista previa de cada link; si se cambia la imagen, cambiarle el nombre.
- Archivos: invitacion.html, assets/compartir/og-invitacion-v2.jpg, promo/invitacion/og-invitacion.html, index.html, sw.js (cache v784).

### 09/11/2026 — Social: «👥 Mis amigos» para cada jugador (tipo Plato)
- Qué: el cartel de Social tiene «Seguir ›» y «Volver». «Seguir» abre «👥 Mis amigos»: solo los amigos de ese jugador, con conectado/visto hace X y «Invitar a jugar» (invEnviar, igual que Gonzalo). «➕ Invitar amigos por WhatsApp» manda el link ?amigo=<nombre>; el que entra por ahí y tiene o crea su perfil queda amigo de los dos sin aceptar (tocar el link ya es aceptar). Amistades en gya_ranking grupo "amigos" (apodo «a|b» normalizado, estado_juego {a,b,ka,kb}) + copia local gya_amigos. Gonzalo sigue teniendo «Ver el avance de los jugadores» (todos).
- Pendiente: buscar amigos por nombre (con solicitud y aceptación) si Gonzalo lo pide.
- Archivos: index.html (amigosAplicarPendiente, amigosCargar, amigosAbrir, capaAmigos), sw.js (cache v783).

### 09/11/2026 — Social: la lista de todos los usuarios, solo Gonzalo
- Qué: Gonzalo creía que «Ver el avance de los jugadores» era solo suyo, pero no había ningún bloqueo: cualquier jugador veía la lista completa (con «Invitar»). Ahora el botón se oculta para los demás y usrAbrir() no abre si no es Gonzalo. Los demás ven el cartel de redes y «Cerrar».
- Pendiente (Gonzalo, 09/11): Social propio para cada jugador, tipo Plato: botones «Seguir»/«Volver» en el cartel; «👥 Mis amigos» (solo sus amigos), invitar por WhatsApp (el que entra por su link queda de amigo), buscar por nombre, e invitar a partidas desde ahí. Falta que Gonzalo diga si el otro tiene que aceptar la solicitud.
- Archivos: index.html, sw.js (cache v782).

### 09/11/2026 — 👥 Usuarios: botones apilados
- Qué: con «Invitar», ✕ y 🎁 en fila, el nombre y los datos quedaban aplastados (una palabra por renglón en el celular). Ahora van apilados: «Invitar» arriba y ✕ 🎁 abajo.
- Archivos: index.html (usrCargarLista), sw.js (cache v781).

### 09/11/2026 — Doña Rosa cap. 2: cartel del regalo de 100 monedas
- Qué: en el final del video (desde «Cada vecino que se suma…»), arriba de la deuda: «🎁 ¿Te registraste en el juego y lo resolviste? Mandanos tu usuario y Doña Rosa te regala 🪙 100 monedas para usar en el juego». Solo en pantalla (la voz no cambia). Video regrabado en promo/serie-dona-rosa/videos/.

### 09/11/2026 — Regalar monedas desde 👥 Usuarios (premio de Doña Rosa)
- Qué: botón 🎁 (solo Gonzalo) en cada usuario de 👥 Usuarios: regala 100 monedas (avisa si ya le regaló antes). Se guarda en gya_ranking grupo "regalos" ({para, monedas}); el juego del que lo recibe lo cobra al abrir o al volver a la app, una sola vez (gya_regalos_cobrados + reclamado:true), y muestra «🎁 ¡Doña Rosa te regaló 100 monedas!».
- Por qué: Gonzalo — premio para los que resuelven los juegos de Doña Rosa y le mandan su usuario.
- Riesgo aceptado: alguien con conocimientos podría fabricarse un regalo (son monedas del juego).
- Archivos: index.html (regalarMonedas, reclamarRegalos), sw.js (cache v780).

### 09/11/2026 — IDEA: Doña Rosa y Girá y encajá (el primer pedido del mes)
- Qué: anotada en promo/serie-dona-rosa/IDEAS.md y README. El público ordena el pedido jugando en el anuncio, comenta LISTO y sale en la pizarra «Los que ayudaron».

### 09/11/2026 — Doña Rosa Ahorcado: imagen de muestra
- Qué: promo/serie-dona-rosa/ahorcado-asset.html → videos/Dona-Rosa-Ahorcado-asset.png (pizarra de tiza con PA_TA, muñeco 3/6, Doña Rosa: «¿PASTA o PALTA?»).

### 09/11/2026 — IDEA: Doña Rosa y Sopa Fugaz (se cayó el estante)
- Qué: anotada en promo/serie-dona-rosa/IDEAS.md y README: sopa chica, faltan 3 productos con pista, antes de que entre el primer cliente.

### 09/11/2026 — IDEA: Doña Rosa y el Puzzle (la foto de los nietos)
- Qué: anotada en promo/serie-dona-rosa/IDEAS.md y README (reemplaza la de la foto de 1985).

### 09/11/2026 — IDEA: Doña Rosa y el Ahorcado (cartel de la oferta con tiza)
- Qué: anotada en promo/serie-dona-rosa/IDEAS.md y README. Pizarra de tiza afuera, letras borradas, palabra ambigua (PASTA/PALTA) y juegan al ahorcado.

### 09/11/2026 — Doña Rosa: IDEAS.md con el resumen de todas las historias
- Qué: promo/serie-dona-rosa/IDEAS.md resume, para contarlo, todas las historias (hechas e ideas) y a qué juego lleva cada una.

### 09/11/2026 — IDEA: Doña Rosa y la ruleta (sorteo del barrio)
- Qué: anotada, sin armar. El almacén hace un sorteo, Doña Rosa gira la ruleta y hay una frase con letras tapadas para completar; lleva al juego principal.

### 09/11/2026 — IDEAS: Doña Rosa con Silabario (carta de amor) y 100 Rioplatenses (encuesta del barrio)
- Qué: anotadas, sin armar. Silabario: Don Ramón le propone ser novios en una carta con sílabas desordenadas. 100 Rioplatenses: «¿qué no puede faltar en el almacén de Doña Rosa?», acertó 3 de 5. Otras ideas posibles (no elegidas): ruleta/sorteo del barrio, duelo contra el súper nuevo, Sopa Fugaz, Frases en Giro, Memoria, Ahorcado, Puzzle. Detalle en promo/serie-dona-rosa/README.md.

### 09/11/2026 — Doña Rosa: todos los videos guardados en el repo
- Qué: regla de Gonzalo: todos los videos de Doña Rosa van a promo/serie-dona-rosa/videos/ (también las pruebas sin voz). Se sumaron el capítulo 3 y el diario del domingo sin voz.

### 09/11/2026 — Tutti Frutti de Doña Rosa: video con la voz
- Qué: tutti-frutti.html ajustado a la voz de ElevenLabs (36 s): escena 32,3 s + cierre del Tutti Frutti 4,6 s. Video, voz y cierre en promo/serie-dona-rosa/videos/. Sin publicar hasta que Gonzalo lo pida.

### 09/11/2026 — Tutti Frutti: «Para matar el rato… ¿jugamos?» «¡Dale!»
- Qué: en tutti-frutti.html Doña Rosa propone «Para matar el rato… ¿jugamos un Tutti Frutti?» y Don Ramón contesta «¡Dale!» antes de sortear la letra. Prueba sin voz.

### 09/11/2026 — IDEA: Tutti Frutti con Doña Rosa y Don Ramón (el que gana paga la cita 💕) (¿vale o no vale TOMATE?)
- Qué: escena de prueba sin voz promo/serie-dona-rosa/tutti-frutti.html y cierre.html?juego=tutti. En el video no se dice quién puso TOMATE; en la página del anuncio (pendiente) lo puso el rival del que elegís. Plan completo en promo/serie-dona-rosa/README.md. No publicar hasta que Gonzalo lo pida.

### 09/11/2026 — Diario del domingo: la apuesta pide seguidores
- Qué: Don Ramón paga si Doña Rosa completa el crucigrama y la siguen más vecinos en Girá y Adiviná (sin poner cantidad, pedido de Gonzalo); ella pide «¡Por favor, gente, síganme!». Final: «Seguí a @girayadivina para ayudarla». Prueba sin voz.

### 09/11/2026 — Diario del domingo: escena de prueba sin voz
- Qué: promo/serie-dona-rosa/diario-domingo.html (Don Ramón apuesta su deuda; falta MILANESA, cruza con TANGO en la N) y cierre.html?juego=cruzadas (Palabras Cruzadas). Solo idea/prueba.

### 09/11/2026 — IDEA: Doña Rosa y el diario del domingo (Palabras Cruzadas)
- Qué: anotada, sin armar. Doña Rosa hace el crucigrama del diario; un cliente le apuesta pagarle la deuda si lo completa; faltan 1–2 palabras y ayudan los seguidores. Regla: la protagonista es Doña Rosa y los clientes pueden tener cualquier nombre. Detalle en promo/serie-dona-rosa/README.md.

### 09/11/2026 — PENDIENTE: el especial en la tele podría ser el capítulo 4
- Qué: el video «Doña Rosa en la tele» (El Gran Rosco Rioplatense, premio $ 200.000, comodín del público) queda guardado en promo/serie-dona-rosa/videos/ como posible capítulo 4. Gonzalo decide después; no publicar ni armar la página del anuncio hasta que lo pida.

### 09/11/2026 — Especial en la tele: video con la voz
- Qué: especial-tele.html ajustado a la voz de ElevenLabs (42,9 s): escena 39,35 s + cierre del Rosco 4,6 s. Video, voz y cierre guardados en promo/serie-dona-rosa/videos/. Sigue sin publicarse hasta que Gonzalo lo pida.

### 09/11/2026 — Especial en la tele: premio de $ 200.000
- Qué: el premio pasa a $ 200.000 y, al decirlo, aparece un cartel que llama la atención («💰 ¡Este premio ayudaría muchísimo al almacén de Doña Rosa! 💰») con lluvia de billetes y monedas.

### 09/11/2026 — Especial en la tele: Doña Rosa confundida
- Qué: al quedar la Z, el subtítulo dice «Le falta una sola palabra… y está muy confundida»; Doña Rosa se tambalea y aparece el globo «🤯 ¿¿¿Cuál era???».

### 09/11/2026 — Cierre de Doña Rosa con el Rosco
- Qué: cierre.html acepta `?juego=rosco` (logo de El Rosco y «Jugá al Rosco Rioplatense en»); lo usa el especial en la tele. Sin parámetro sigue Palabra Secreta.

### 09/11/2026 — Especial en la tele: comodín del público
- Qué: especial-tele.html suma «👥 COMODÍN DEL PÚBLICO» (contesta lo que más comenten los que siguen a Girá y Adiviná) y termina con «Seguí a @girayadivina y comentá tu respuesta». Sigue siendo idea/prueba sin voz.

### 09/11/2026 — Especial «Doña Rosa en la tele»: escena de prueba sin voz
- Qué: promo/serie-dona-rosa/especial-tele.html, programa «El Gran Rosco Rioplatense», última letra Z. Solo idea/prueba, no se publica hasta que Gonzalo lo pida.

### 09/11/2026 — IDEA ampliada: Doña Rosa en la tele (video «para joda»)
- Qué: en el mostrador encuentra un sobre con la invitación a un programa de TV inventado; juega la ronda final del rosco, falta una palabra y los seguidores la descifran; el premio es mucha plata para el local. Nombre elegido por Gonzalo (09/11): «El Gran Rosco Rioplatense». Detalle en promo/serie-dona-rosa/README.md. No armar hasta que lo pida.

### 09/11/2026 — Doña Rosa cap. 2: 6 nombres más en «Los que ayudaron»
- Qué: VOTARON de capitulo-2.html suma tizianobiscotti, pieri_alaggio, bringas.martina, oliverasalvadordiaz, bautistafigueira27 y lourdesmaureiramaciel (25 en total, con miia_canoo y emma887843 el 09/11); video regrabado y guardado en promo/serie-dona-rosa/videos/.

### 08/11/2026 — IDEA para mucho más adelante: Doña Rosa en la tele (Rosco)
- Qué: anotada, sin armar. Doña Rosa invitada a un programa de TV, recibe un sobre para jugar al Rosco, llega a la última palabra y los seguidores la completan → lleva la serie a otro juego. Detalle en promo/serie-dona-rosa/README.md («Ideas para mucho más adelante»).

### 08/11/2026 — Doña Rosa capítulo 3: escena del video (sin voz)
- Qué: promo/serie-dona-rosa/capitulo-3.html. Libreta de Chelo con YERBA y sello PAGADO → adentro del almacén (cartel «ALMACÉN DOÑA ROSA», mostrador, caja) → TOC TOC, entra el cobrador, Doña Rosa le da billetes → «Le doy 3 días más» (1 DÍA → 4 DÍAS) → barra de la deuda → página 2 de Cacho (LICOR, GRAPA, TINTO) → «Seguí la historia». Tiempos estimados hasta tener la voz.
- Por qué: Gonzalo pidió ver el video sin audio.

### 08/11/2026 — Doña Rosa capítulo 3 cargado en el juego (solo con ?cap=3)
- Qué: CAPITULO_3 en rosa.js: página 2, «Cacho me debe…», clave SIDRA, intentos Pepito LICOR, Nelly GRAPA, Juanchi TINTO (queda _I_RA: SIDRA o BIRRA), pista «Para brindar 🥂». BIRRA agregada a PALABRA_VALIDAS. index.html acepta ?cap=3 (ROSA_CAP). Cartel de rosa.html: «ALMACÉN DOÑA ROSA». El anuncio que corre sigue en el capítulo 1.
- Por qué: Gonzalo — siguiente fiado, una bebida con duda.
- Falta: voz y video del capítulo 3 (texto de ElevenLabs en promo/serie-dona-rosa/README.md).
- Archivos: rosa.js (v19), palabra-secreta-datos.js (v4), index.html, sw.js (cache v779), rosa.html.

### 08/11/2026 — PENDIENTE: Doña Rosa capítulo 3 «El cobrador»
- Qué: idea anotada, sin armar. Día 3, mismo almacén con cartel «ALMACÉN DOÑA ROSA»; era YERBA, cobró a Chelo y con los seguidores nuevos junta plata; llega el cobrador con maletín y ella le paga una parte. Detalle en promo/serie-dona-rosa/README.md.
- Por qué: Gonzalo lo pidió para pensar el capítulo 3; se arma solo cuando lo pida.

### 08/11/2026 — Doña Rosa: video y voz del capítulo 2 guardados en el repo
- Qué: `promo/serie-dona-rosa/videos/` guarda el video final del capítulo 2, la voz de ElevenLabs, la placa de cierre y los scripts para volver a armarlo (pasos en el README de la serie).
- Por qué: Gonzalo — que no quede solo en una carpeta temporal que se borra.
- Archivos: promo/serie-dona-rosa/videos/, promo/serie-dona-rosa/README.md.

### 08/11/2026 — Doña Rosa cap. 2: «Chelo y otros vecinos le deben más de $ 30.000»
- Qué: el video del capítulo 2 y el texto del juego (CAPITULO_2 en rosa.js) ya no dicen que Chelo solo debe $ 30.000: «Chelo me debe: …», y entre él y otros vecinos le deben más de $ 30.000. Si Chelo paga, Doña Rosa empieza a cubrir su deuda. Voz nueva de 57,8 s, sin música.
- Por qué: Gonzalo — que $ 30.000 de un solo vecino no suene raro entre Uruguay y Argentina.
- Archivos: promo/serie-dona-rosa/capitulo-2.html, rosa.js (v18), README de la serie.

### 08/11/2026 — Doña Rosa: «Seguí jugando en la app» abre la app directo en Palabra Secreta
- Qué: pedido de Gonzalo para que los que ya están registrados en la app no se registren de nuevo. En Android, al terminar Doña Rosa el botón principal es «▶ Seguí jugando en la app» (con nota: si ya tenés la app se abre directo con tu partida; si no, la bajás de Google Play). Usa un enlace intent:// al paquete io.github.gvelazcamp.twa con https://girayadivina.com/index.html?ext=palabra-secreta y respaldo a Google Play. En Android ya no sale «Guardá tu racha» en Doña Rosa (si sigue en el navegador, sale al ganar su primera palabra en Palabra Secreta); en iPhone/compu sigue saliendo al sacarla. Abrir la app desde el navegador de Instagram anda en la mayoría de los Android, no se pudo probar en un celular real.
- Dónde: rosa.js (URL_APP, v17), sw.js (gya-cache-v777), promo/REGLAS-PROMOCION.md.

### 08/11/2026 — Doña Rosa: link directo al capítulo 2 (?cap=2)
- Qué: para el anuncio nuevo del capítulo 2 sin cambiar el de los demás. https://girayadivina.com/?cap=2 abre la página liviana con el capítulo 2 (Chelo, YERBA, pistas PASTA/TRIGO/TERMA); el link de siempre sigue en el capítulo 1. El capítulo elegido se recuerda en el celular (gya_rosa_cap_activo) para que el juego completo cuente en el capítulo correcto; ?cap=1 o ?rosa=1 lo vuelven al 1. Probado: llega, YERBA, «Guardá tu racha», Palabra Secreta nivel 2, embudo como «Cap. 2».
- Dónde: index.html (redirección: ROSA_CAP según ?cap), rosa.js (CAPITULO_1/CAPITULO_2, v16), sw.js (gya-cache-v776), promo/serie-dona-rosa/README.md.

### 08/11/2026 — Doña Rosa: «Guardá tu racha» al sacarla y Palabra Secreta desde el nivel 2
- Qué: idea de Gonzalo. En la página liviana del anuncio, al sacar la palabra de Doña Rosa (1,2 s después) se abre «🎉 ¡Muy bien! ¿Guardamos tu racha?» (nombre, país, avatar; revisa que el nombre no esté usado). Como ahí no está el juego, queda pendiente (gya_rosa_reg_pend) y index.html crea el perfil al entrar (aplicarRegistroPendiente) y cuenta «se registraron». Doña Rosa cuenta como el nivel 1: el que la sacó entra a Palabra Secreta en el nivel 2 si nunca había jugado (PalabraSecreta.empezarEnNivel). El cartel ya no se repite al ganar en Palabra Secreta. Promo/REGLAS-PROMOCION.md: el registro se ofrece al ganar el juego del anuncio.
- Dónde: rosa.js (v15), palabra-secreta.js (empezarEnNivel, v38), sw.js (gya-cache-v775), promo/REGLAS-PROMOCION.md.

### 08/11/2026 — Doña Rosa: botón «💡 Pista» en la libreta
- Qué: idea de Gonzalo para que más gente se anime a escribir la primera palabra. Arriba a la izquierda de la libreta hay un botón «💡 Pista»; al tocarlo Doña Rosa lo dice en su globo y abajo aparece «💡 Pista: …». Capítulo 1: «Sirve para tomar mate 🧉»; capítulo 2 (sin publicar): «No puede faltar en el mate 🧉» (CAPITULO.pista). Se cuenta en el embudo («pidieron pista»). Entra sin deslizar en 390×680 y 360×600.
- Dónde: rosa.js (v14), index.html (línea del embudo), sw.js (gya-cache-v774).

### 08/11/2026 — Doña Rosa capítulo 2: la tercera pista pasa a TERMA
- Qué: pedido de Gonzalo: que la R quede en verde junto a la E y la A. Pepito ahora prueba TERMA (T gris, E verde, R verde, M gris, A verde; Gonzalo eligió TERMA por parecida a TERMO) en vez de MENTA, en la escena y en CAPITULO_2 de rosa.js (todavía no publicado en la página). La voz grabada decía «menta»: hay que regrabarla.
- Dónde: promo/serie-dona-rosa/capitulo-2.html, README.md, rosa.js (CAPITULO_2).

### 08/11/2026 — Pruebas → Anuncio Doña Rosa: se lee bien en el celular
- Qué: la ventana se salía por la derecha (tabla de errores y palabras muy anchas). Ahora entra en la pantalla: diagnóstico en renglones, errores como tarjetas con el celular resumido, y la tabla de palabras se parte en renglones. Los errores que mete el propio navegador de Instagram/Facebook (Script error., iabjs://…, _AutofillCallbackHandler, Java object is gone) no se guardan ni se muestran: no son del juego.
- Dónde: index.html (verAnuncioRosa), rosa.html (filtro de errores), sw.js (gya-cache-v773).

### 08/11/2026 — Usuarios: se marca quién vino del anuncio de Doña Rosa
- Qué: el embudo decía «0 se registraron» pero había usuarios nuevos (ej. Mic4l0k4): solo contaba los registros hechos desde el cartel «Guardá tu partida» o al seguir desde Doña Rosa. Ahora, en 👥 Usuarios (solo Gonzalo), cada usuario cuyo respaldo trae gya_rosa_pasos (llegó desde el anuncio, no por ?rosa=1) muestra «📣 Vino del anuncio de Doña Rosa», y arriba «👥 Con perfil que vinieron del anuncio: N». No une a los que bajaron la app de Play (otro almacenamiento).
- Dónde: index.html (lista de Usuarios, #usrDelAnuncio), sw.js (gya-cache-v772).

### 08/11/2026 — Doña Rosa: «llegó» vuelve a contarse siempre
- Qué: «Llegaron» quedó en ~257 desde la noche del 07/11, justo desde que se agregó «llegó solo si la página se ve» (el anuncio pasó de 293 a 698 visitas). Se saca ese filtro; el registro crudo (embudo_rosa_raw) guarda visibilityState para medir aparte si Instagram la precarga.
- Dónde: rosa.js (v13), sw.js (gya-cache-v771).

### 08/11/2026 — Doña Rosa: diagnóstico de aperturas y errores
- Qué: el anuncio marcaba 698 visitas al sitio y el embudo solo 257 «llegaron» (de noche casi no subió desde que la página es liviana y «llegó» cuenta solo si la página se ve). Se agregó un registro crudo: index.html anota cada apertura desde el anuncio (etapa «juego», y si lo mandó a Doña Rosa) y rosa.html anota apenas abre (etapa «rosa», con visibilityState y celular), sin esperar a la librería (fetch directo a la API con keepalive), en gya_ranking grupo embudo_rosa_raw. Errores de JavaScript, «Doña Rosa no apareció a los 6 s» y «página oculta a los 6 s» van a embudo_rosa_err. Se ve en 🧪 Pruebas → 📣 Anuncio Doña Rosa (línea 🔎 y tabla de errores). Sospecha principal: el filtro de «llegó solo si se ve» (en el navegador de Instagram la página podría figurar oculta).
- Dónde: rosa.html, index.html (redirección y verAnuncioRosa), sw.js (gya-cache-v770).

### 08/11/2026 — Doña Rosa capítulo 2: escena final guardada en el proyecto
- Qué: se reinició el entorno y se perdieron los archivos de trabajo. Se guarda en el repo la escena final del capítulo 2 (pizarra «LOS QUE AYUDARON» con 12 nombres, 2 columnas y deslizado solo con más de 6; tiempos y subtítulos de la voz «La mayoría comentó»; final «más de la mitad de su deuda») y el cierre de 4 s (cierre.html). Regla: lo que haga falta para rehacer un video va al repo, no solo al scratchpad.
- Dónde: promo/serie-dona-rosa/capitulo-2.html, cierre.html, README.md.

### 08/11/2026 — Social: el cartel de redes entra sin deslizar
- Qué: en 👥 Social la imagen «Próximamente en redes» empujaba el botón «Cerrar» fuera de la pantalla. Ahora la imagen se achica según el alto (max-height: calc(86dvh − 300px)) y entran la imagen, el texto y los dos botones sin deslizar (probado en 390×844, 412×780 y 360×640). No toca el deslizado de la página.
- Dónde: index.html (#capaSocial), sw.js (gya-cache-v769).

### 08/11/2026 — Reglas de promoción guardadas
- Qué: Gonzalo pidió que todo lo que sea promoción se haga como quedó Doña Rosa. Regla en «Reglas de contenido y visuales» y detalle en promo/REGLAS-PROMOCION.md (también referenciado desde serie-dona-rosa/README.md y CLAUDE.md).
- Dónde: CEREBRO_DEL_PROYECTO.md, promo/REGLAS-PROMOCION.md, promo/serie-dona-rosa/README.md, CLAUDE.md.

### 08/11/2026 — Doña Rosa: «Guardá tu partida» al ganar la primera palabra
- Qué: a quien vino del anuncio y juega Palabra Secreta sin perfil, cuando adivina su primera palabra (1,3 s después) se le abre una sola vez «🎉 ¡Muy bien! ¿Guardamos tu racha?» con nombre, país (🇺🇾/🇦🇷) y avatar (12 + «Ver más avatares»), botón «💾 Guardar mi partida» y «Ahora no, sigo jugando». Usa las mismas reglas del perfil (nombre propio, que no esté usado) y guardarPerfil; la partida de Palabra Secreta no se pierde. Embudo: «vieron Guardá tu partida» (reg_ofrecido) y «se registraron». Arreglado de paso: irAPalabra podía quedar esperando dos veces y, al crear el perfil, reabría Palabra Secreta encima de la partida.
- Dónde: rosa.js (ganoPalabra, registroRapido, irAPalabra, v11), palabra-secreta.js (final() avisa al ganar, v37), index.html (línea del embudo), sw.js (gya-cache-v768).

### 08/11/2026 — Doña Rosa: los del anuncio juegan Palabra Secreta sin pedirles el nombre
- Qué: con la página liviana subieron los que juegan (5→10) y los que quieren seguir (1→5), pero ninguno se registró: se iban en «Elegí tu nombre». Ahora, si vienen de Doña Rosa sin perfil y quieren seguir, entran directo a Palabra Secreta; el nombre se pide más tarde (cuando lo crean, se cuenta «se registraron»). Embudo nuevo: «jugaron Palabra Secreta» (ps_jugo, lo marca palabra-secreta.js en cada palabra). «Llegaron» ahora cuenta solo si la página se ve (Instagram a veces la carga por adelantado: de 95 se saltó a 239 en una hora). Después vemos cómo resolver el registro.
- Dónde: rosa.js (tomarInicio sin perfil, vigilarRegistro, jugoPalabra, llegó solo visible, v10), palabra-secreta.js (v36), index.html (línea del embudo), sw.js (gya-cache-v767).

### 08/11/2026 — Doña Rosa: el juego se baja mientras juegan y a Android se le ofrece Google Play
- Qué: para perder la menor cantidad de jugadores (pedido de Gonzalo). En rosa.html, 1,5 s después de que carga Doña Rosa se baja atrás el juego completo (index.html y sus scripts/estilos), así al tocar «Seguir» abre más rápido: en 4G simulado, de 12,5 s a ~7 s si jugó unos 25 s. En Android, al terminar, el botón principal es «▶ Seguir en Google Play» (app gratis) y abajo «Seguir en el navegador»; en iPhone/compu sigue «¡Sí, quiero jugar!». El embudo cuenta «fueron a Google Play» (paso play), visible en 👥 Usuarios.
- Dónde: rosa.js (precargarJuego, ANDROID/URL_PLAY, v9), index.html (línea del embudo), sw.js (gya-cache-v766).

### 08/11/2026 — Doña Rosa en página liviana: aparece en 1 segundo en vez de 11
- Qué: desde Instagram (celular con 4G) el juego tardaba unos 11 s en mostrar a Doña Rosa (antes carga los 57 scripts del juego) y de ~165 visitas del anuncio solo 95 la veían. Ahora un script al principio de index.html manda al que viene del anuncio (fbclid, utm de ig/fb, navegador de Instagram/Facebook o ?rosa=1) y todavía no jugó el capítulo a rosa.html, una página chica con solo Doña Rosa (aparece en ~1 s). Al terminar («¡Sí, quiero jugar!», «Ahora no» o «Saltar e ir al juego») vuelve a index.html?norosa=1; si quiere jugar y no tiene perfil, el inicio (tutChequearBienvenida → DonaRosa.tomarInicio) abre «Elegí tu nombre» en vez del tutorial y después Palabra Secreta. El que entra normal no cambia. ROSA_CAP del script de index.html tiene que ser igual a CAPITULO.id de rosa.js.
- Dónde: rosa.html (nuevo), rosa.js (modo SOLA, tomarInicio, v8), index.html (redirección al principio y tutChequearBienvenida), sw.js (gya-cache-v765), promo/serie-dona-rosa/README.md.

### 08/11/2026 — Doña Rosa: la página del anuncio vuelve al capítulo 1
- Qué: el capítulo 2 se había publicado en la página del anuncio sin que Gonzalo lo pidiera (se tomó un «Continúa» como sí). Vuelve el capítulo 1 (TERMO), con los cambios nuevos (sin «Saltar» al entrar, «Probar» arriba). El capítulo 2 queda listo en CAPITULO_2 dentro de rosa.js: se publica solo cuando Gonzalo lo pida. Regla: publicar un capítulo nuevo en la página solo con pedido explícito.
- Dónde: rosa.js (v7), sw.js (gya-cache-v764).

### 08/11/2026 — Doña Rosa: sin «Saltar» al entrar y «Probar» también arriba
- Qué: de 95 que llegaron del anuncio jugaron 5. Pedido de Gonzalo: al entrar ya no está «Saltar ✕»; en su lugar, al lado del título, hay otro botón «Probar» (rosa). «Saltar e ir al juego» aparece chico debajo del teclado recién después del primer intento. Texto al sacarla: «Doña Rosa ya paga más de la mitad de su deuda» (igual que el video del capítulo 2). Entra sin deslizar en 360×600 y 390×680.
- Dónde: rosa.js (v6), sw.js (gya-cache-v763).

### 07/11/2026 — Doña Rosa capítulo 2: el candado vuelve a la libreta
- Qué: en el video del capítulo 2 el candado había quedado en la puerta y no coincidía con el capítulo 1 (el candado es de la libreta del fiado). Ahora Doña Rosa entra, la libreta está en la barra con el candado y el tablero del capítulo 1, y TERMO la abre en la 4.ª fila. Cartel corregido a «cierra en 2 días». Regla: antes de armar un capítulo, revisar que no contradiga los anteriores y avisarle a Gonzalo si un pedido lo hace.
- Dónde: promo/serie-dona-rosa/capitulo-2.html y README.md.

### 07/11/2026 — Doña Rosa capítulo 2: la página del anuncio pasa a Chelo y la YERBA
- Qué: la página de llegada del anuncio ahora es el capítulo 2: «PÁGINA 1 · CHELO — Me debe $ 30.000 de…», con las pistas Don Tito PASTA, Nelly TRIGO y Pepito MENTA, y 3 intentos para el visitante (clave YERBA). Si la saca: «🎉 ¡Doña Rosa cobró!». Los que ya vieron el capítulo 1 la ven de nuevo (id 2). En el embudo cada capítulo cuenta como fila aparte y en Pruebas → Anuncio Doña Rosa se ve «Cap. N». Al terminar, la página baja sola hasta el botón «¡Sí, quiero jugar!». Video y escena del capítulo 2 en promo/serie-dona-rosa/.
- Dónde: rosa.js (CAPITULO id 2 con hoja/sub/icono/ganoTitulo, pasos por capítulo, v5), index.html (Cap. en la lista), sw.js (gya-cache-v762), promo/serie-dona-rosa/capitulo-2.html y README.md.

### 07/11/2026 — Doña Rosa: también la ven los que entran por el navegador de Instagram
- Qué: el anuncio marcaba 128 visitas (64 nuevas) pero solo 2 «llegaron»: Instagram no siempre agrega fbclid al link. Ahora rosa.js también reconoce el navegador interno de Instagram/Facebook (o que venga de instagram.com/facebook.com) como origen «app» y cuenta como anuncio. Si la conexión con Supabase no cargó todavía, el paso se reintenta (antes se perdía). Y en pantallas bajas (≤760 px de alto, como dentro de Instagram) la escena y el teclado se achican para que el botón Probar se vea sin deslizar (antes quedaba cortado abajo).
- Dónde: rosa.js (enAppMeta, subir() con reintento, @media max-height, v4), sw.js (gya-cache-v761).

### 07/11/2026 — Pruebas: botón «📣 Anuncio Doña Rosa» con las palabras que pusieron
- Qué: la línea de arriba de 🧪 Pruebas pasó a ser un botón (muestra jugaron · llegaron). Al tocarlo abre la lista de los que vinieron por la publicidad: nombre (si después se hicieron perfil; si no, «(sin nombre)»), si la sacaron o no, si se registraron y las palabras que probaron. Sirve para armar la historia siguiente («pusieron tales cosas»). Las palabras y el nombre se guardan desde hoy en la fila del visitante (estado_juego.palabras / .nombre, grupo embudo_rosa); el nombre se completa solo cuando vuelve a abrir el juego con perfil.
- Dónde: rosa.js (subir(), resumen().lista, v3), index.html (#bPruebaAnuncio, verAnuncioRosa()), sw.js (gya-cache-v760).

### 07/11/2026 — Pruebas de Gonzalo: cuántos jugaron del anuncio
- Qué: al abrir 🧪 Pruebas aparece «📣 Jugaron del anuncio: N (llegaron M)». Solo cuenta a los que vinieron por la publicidad (origen meta/utm del embudo de Doña Rosa), no a los del link ?rosa=1. Base anterior a Doña Rosa: 64 visitas desde el anuncio, 0 registros.
- Dónde: rosa.js (resumen() suma c.anuncio, v2), index.html (#pruebasAnuncio en capaPruebas), sw.js (gya-cache-v759).

### 07/11/2026 — Palabra Secreta: «¿Cómo se juega?» corto y sin scroll
- Qué: Gonzalo dijo que el popup tenía demasiada letra. Ahora: una línea de qué hacer, los 4 colores con su ficha de ejemplo (verde, amarillo, gris, raya violeta) en una grilla, y una línea de retos (repetir palabra, ⏱ contrarreloj). Entra sin scroll en 360×640.
- Dónde: palabra-secreta.js (ayuda(), v35), extensiones.css (.ps-ayuda-corta/.ps-ayuda-ley, v176), sw.js (gya-cache-v758), tests/palabra-secreta-repetidas.cjs.

### 07/11/2026 — Página de llegada «Doña Rosa» para los que vienen del anuncio
- Qué: 64 personas entraron desde el anuncio y no se registraba nadie (caían en el inicio y el perfil). Idea de Gonzalo: que sigan la historia. rosa.js muestra, a quien llega con la marca de Meta (fbclid), utm_source=ig/fb o ?rosa=1, el almacén y la libreta con los intentos del último capítulo (Pepito MATES, Marta PERRO, Juanchi VERDE) y 3 intentos para abrir el candado (clave TERMO, valida con el diccionario de Palabra Secreta). Si la saca: candado abierto y «¡Salvaste a Doña Rosa!»; si no: «¡Casi!» sin revelar la palabra. Después «¿Querés seguir jugando a Palabra Secreta?» → si no tiene perfil va directo a «Elegí tu nombre» (sin el tutorial de la rueda) y al terminar abre Palabra Secreta. «Saltar» deja el inicio normal. Se muestra una vez por capítulo (gya_rosa_cap<N>); ?rosa=1 la muestra siempre (sirve para el link de la bio). Embudo en Supabase (gya_ranking, grupo embudo_rosa, una fila por visitante: llego, jugo, gano/perdio, quiere, registro, palabra) y Gonzalo lo ve en 👥 Usuarios. Al publicar un capítulo nuevo: actualizar CAPITULO en rosa.js (id, clave, intentos con nombres, textos) y subir su ?v=.
- Dónde: rosa.js (nuevo, v1), index.html (script + línea del embudo en Usuarios), sw.js (app shell + gya-cache-v757), promo/serie-dona-rosa/README.md.

### 07/11/2026 — Usuarios: la cantidad de jugadores al lado del título
- Qué: Gonzalo pidió la cantidad arriba, al costado de "👥 Usuarios", en vez de abajo de la lista. Ahora es una etiqueta dorada (#usrTotal) junto al título; abajo solo queda el estado (cargando, error o "Todavía no hay usuarios").
- Dónde: index.html, sw gya-cache-v756.

### 07/11/2026 — Inicio: se saca el botón "Jugá en equipo"
- Qué: Gonzalo: "no me parece tener otro botón más en el menú, ya se entiende como dejamos las extensiones". Se quitó #bJugarEquipo (era solo para Gonzalo) del inicio, su CSS y su JS. Lo colaborativo queda en Más juegos: filtro "🤝 En equipo" y etiquetas en cada tarjeta. Extensiones.abrirLobby("equipo") sigue funcionando.
- Dónde: index.html, extensiones.js (v145), extensiones.css (v175), sw gya-cache-v755.

### 06/11/2026 — Serie de Instagram/TikTok «El almacén de Doña Rosa» guardada
- Qué: Gonzalo aprobó la serie y pidió guardarla. Plan, historia, clave del capítulo 1 (TERMO), cómo se arma cada capítulo y la escena reutilizable quedaron en promo/serie-dona-rosa/ (README.md y capitulo-1.html). Agregado a "Pendientes que sí tienen fuente".
- Dónde: promo/serie-dona-rosa/, CEREBRO_DEL_PROYECTO.md. No toca el juego.

### 06/11/2026 — 100 Rioplatenses: ronda final con Giro
- Qué: Gonzalo pidió la ronda final de los programas de encuesta (la que se juega de a dos y no se puede repetir). Busqué las reglas: 5 preguntas, el primero 20 s, el segundo 25 s sin escuchar al primero, si repite le piden otra, suman las respuestas que coinciden con la encuesta, meta 200. En el juego, después de la ronda 3 (no en duelo) aparece "🔥 Ronda final con Giro": Giro contesta las 5 (respuestas tapadas, solo se ve cuánto sumó), después vos tenés 25 s para las mismas 5 (Enter = siguiente, "Paso"), si repetís lo de Giro suena el error y tenés que decir otra, lo que no está en la encuesta vale 0. Al final se destapan las dos columnas. Meta 150 entre los dos (en nuestros paneles la más votada vale 30, 200 sería casi imposible). Ganar suma +200 de premio a la partida; siempre se suman tus puntos de la final. Giro elige con pesos [.15,.2,.2,.17,.13,.08] y a veces no contesta.
- Dónde: cien-rioplatenses.js (FINAL, rondaFinal, turnoVos, enviarFinal, cerrarFinal; v15), extensiones.css (v174), sw gya-cache-v754.

### 06/11/2026 — Palabra Secreta: niveles contrarreloj con la primera letra de regalo
- Qué: Gonzalo pasó un video de un programa de TV de palabras y pidió niveles así desde el 16. Desde el nivel 16, los niveles pares que no son de repetir (16, 20, 22, 26, 28, 32…) son "⏱ Contrarreloj": cada fila trae la primera letra puesta (verde, no se borra), hay barra de tiempo por intento (20 s con 5 letras, 25 s con 6, 30 s con 7; en rosa los últimos 5 s) y si se acaba, ese intento se pierde (fila gris con ⏱). 5 intentos (6 con palabra larga). El reloj se frena con la ayuda abierta, la app en segundo plano y mientras se da vuelta la jugada. Solo jugando solo: en duelo y en equipo el nivel se juega normal. Partidas empezadas antes siguen como estaban.
- Dónde: palabra-secreta.js (relojDelNivel, relojTic, tiempoAgotado; v34), extensiones.css (v173), sw gya-cache-v753.

### 06/11/2026 — El globito del compañero ya no tapa nada
- Qué: Gonzalo: "no puede tapar algo de jugabilidad". En las extensiones el globito del compañero (avatar, 💬, valor) va dentro de la barra de arriba, en lugar del título y antes de la ✕ (clase .dl-con-globito en .ext-header). Fuera de las extensiones sigue flotando. El cartel "X propone…" de Palabra Secreta va abajo, sobre el teclado (el otro no lo está usando), sin tapar el tablero. Regla: nada de lo nuevo puede tapar el juego.
- Dónde: duelo-extensiones.js (v28), extensiones.css (v172), sw gya-cache-v752.

### 06/11/2026 — Chat en los juegos en equipo y "💡 Proponer" en Palabra Secreta
- Qué: Gonzalo pidió chat en todos los cooperativos y que en Palabra Secreta se pueda proponer una palabra y que el otro vote ("así no hay discusiones"). Chat genérico en Duelo (Duelo.activarChat): 💬 en el globito del compañero (tocar el globito abre el chat), frases rápidas, contador de no leídos, vista previa del mensaje. Va por "progreso" con tipo dl-chat, se reenvía hasta que el otro confirma (dl-chat-ok) y queda guardado por sala (gya_chat_<juego>_<código>, últimos 40). Activo en Sopa, Crucigrama, Línea y Palabra Secreta (el Puzzle ya tenía su chat). Palabra Secreta: botón "💡 Proponer" (solo el que tiene el teclado y con la palabra completa); al otro le aparece "Juan propone CARTA · ✅ Sí / ❌ No"; con Sí se manda sola, con No queda escrita y avisa "prefiere otra, hablenlo en el chat".
- Dónde: duelo-extensiones.js (v27), palabra-secreta.js (v33), sopa-fugaz.js (v22), palabras-cruzadas.js (v18), linea-tiempo.js (v10), extensiones.css (v171), tests/colaborativos.cjs, sw gya-cache-v751.

### 06/11/2026 — En equipo: cerrar la app y volver a la misma partida
- Qué: Gonzalo pidió que si alguien cierra la app pueda volver a la sala y seguir, como en el Puzzle. Cada juego en equipo guarda la partida en curso en localStorage con la clave gya_equipo_<juego>_<código> (Duelo.guardarPartida/leerPartida). En "Tus salas" esa sala aparece como "▶ Seguir partida con Juan". Si vuelve el invitado, se presenta y el anfitrión le reenvía la partida. Si vuelve el anfitrión mientras el invitado sigue jugando, el anfitrión le pide que se presente (hola con pedir:1, por el latido) y retoma desde lo guardado. Sopa guarda la ronda, las palabras encontradas (con quién la encontró, por rol h/g), los puntos y el tiempo que queda. Línea guarda la línea y el tiempo, y las jugadas del invitado van con un número de sesión para no trabarse. Crucigrama ya guardaba el progreso del anfitrión. Al terminar la ronda se borra lo guardado (la próxima vez arranca una nueva).
- Dónde: duelo-extensiones.js (v26), sopa-fugaz.js (v21), linea-tiempo.js (v9), palabras-cruzadas.js (v17), tests/colaborativos.cjs (cerrar y volver: invitado y anfitrión), sw gya-cache-v750.

### 06/11/2026 — Salas guardadas por juego + juegos en equipo que se recuperan solos
- Qué: (1) Gonzalo pidió que si Juan lo invita a Sopa Fugaz les quede esa sala. Ahora cada juego con sala (duelos 1 vs 1 y "en equipo") guarda en gya_salas_duelo hasta 4 salas por juego: código, con quién y el rol. En el lobby aparece "TUS SALAS · 🔁 Con Juan": el que la creó la reabre como anfitrión; el invitado entra como invitado y tiene "📲 Avisarle por WhatsApp" (link con &anfitrion=1, que abre la sala como anfitrión). Palabra Secreta colaborativa sigue con sus salas fijas propias. (2) Auditoría: si un celular se quedaba sin señal unos segundos se perdían mensajes (MQTT QoS 0, sin cola) y en Crucigrama/Sopa los tableros quedaban distintos. Arreglo: Sopa manda todo lo encontrado cada 3 s y el invitado pide la ronda si quedó atrás; Crucigrama manda el crucigrama entero cada 4 s con versión por casilla (reloj de Lamport, empate gana el anfitrión) y el invitado se pasa al del anfitrión si quedó en otro; Línea: el anfitrión manda la línea cada 3 s y el invitado reenvía sus jugadas hasta que el anfitrión las confirma (en orden, una sola vez). (3) Latido cada 3 s en todas las salas de Duelo: si el compañero no da señales en 10 s, el globito muestra "🔴 Sin conexión".
- Dónde: duelo-extensiones.js (v25), sopa-fugaz.js (v20), palabras-cruzadas.js (v16), linea-tiempo.js (v8), extensiones.css (v170), tests/colaborativos.cjs (cortes de señal, sala guardada, aviso sin conexión), sw gya-cache-v749.

### 06/11/2026 — Botón del inicio: "Jugá en equipo"
- Qué: Gonzalo cambió el texto: "Jugá en equipo" / "De forma colaborativa, cada uno con su celular" (antes "Jugar con alguien"). Sigue solo para Gonzalo.
- Dónde: index.html (#bJugarEquipo), sw gya-cache-v748.

### 06/11/2026 — Inicio: barra de racha/monedas/configuración más arriba
- Qué: Gonzalo pidió menos margen arriba. #setup pasa de margin 5vh a 4px arriba y .setup-topbar de 14px a 2px: todo el inicio sube ~50 px.
- Dónde: index.html, sw gya-cache-v747.

### 06/11/2026 — Inicio: botón "🤝 Jugar con alguien" (prueba solo Gonzalo)
- Qué: debajo de "Jugá más juegos" un botón verde agua que abre Más juegos directo en el filtro "🤝 En equipo" (Extensiones.abrirLobby("equipo")). Solo lo ve Gonzalo (esGonzalo) para probarlo; si le gusta, se abre a todos sacando esa condición. Nombre a decidir ("con alguien" vs "con un amigo").
- Dónde: index.html (#bJugarEquipo), extensiones.js (v144), extensiones.css (v169), sw gya-cache-v746.

### 06/11/2026 — Más juegos: etiquetas "🤝 Equipo" / "⚔️ Vs amigo" y filtros
- Qué: para no repetir juegos en varias secciones (Gonzalo: "entreveraría más"), cada tarjeta lleva debajo del logo cómo se juega (🤝 Equipo: Palabra Secreta, Puzzle, Sopa, Cruzadas, Línea; ⚔️ Vs amigo: los de duelo + Tutti Frutti y Duelo de conocimiento) y arriba hay filtros Todos · 🤝 En equipo · ⚔️ Vs amigo · 🎉 Previa que muestran solo esos juegos. Al abrir el lobby vuelve a "Todos". Lista en MODOS_JUEGO (extensiones.js): al sumar un modo a un juego, agregarlo ahí.
- Dónde: extensiones.js (v143), extensiones.css (v168), sw gya-cache-v745.

### 06/11/2026 — Más juegos: secciones y favoritos con ❤️
- Qué: Gonzalo pidió ordenar los juegos por tipo. El lobby ahora tiene secciones: ❤️ Mis favoritos (solo aparece si hay alguno), 🔥 Más populares (Tutti Frutti, Palabra Secreta, El Rosco, Puzzle), ⚔️ Desafiá a un amigo (Ahorcado, 100 Rioplatenses, Frases, Memoria, Silabario, Rueda de Letras, Duelo de conocimiento), 🤝 Colaborativos (Sopa Fugaz, Palabras Cruzadas, Línea del tiempo), 🏆 Desafíos (Girá y encajá, No te caigas y cualquier juego nuevo sin sección) y 🎉 Juegos de previa. Cada tarjeta tiene un corazón: al tocarlo el juego aparece también arriba en Favoritos; al sacarlo, si no queda ninguno, Favoritos desaparece. Se guarda en gya_ext_favoritos (va en el respaldo).
- Dónde: extensiones.js (SECCIONES_LOBBY, v142), extensiones.css (v167), sw gya-cache-v744.

### 06/11/2026 — Jugar en equipo: Sopa Fugaz, Palabras Cruzadas y Línea del tiempo
- Qué: Gonzalo pidió salas colaborativas (como el Puzzle). Botón "🤝 Jugar en equipo" (sala con código e invitación por WhatsApp, `?duelo=sopa-colab|cruzadas-colab|linea-colab`). Sopa: la misma sopa para los dos, lo que encuentra uno se marca en los dos tableros (aviso "X encontró…"), al final cuántas encontró cada uno; el anfitrión arranca "Otra sopa juntos". Crucigrama: el anfitrión comparte su crucigrama, cada letra que pone uno aparece en el otro; el invitado no guarda nada propio y al salir recupera el suyo; solo el anfitrión pasa al siguiente. Línea del tiempo: una línea de 7 entre los dos, lo que mueve uno se ve al instante (la carta movida brilla), cualquiera toca ¡Listo!; "Otra línea juntos" la arranca el anfitrión. En equipo no se gastan rayitas.
- Dónde: duelo-extensiones.js (v24), sopa-fugaz.js (v19), palabras-cruzadas.js (v15), linea-tiempo.js (v7) y .css (v5), tests/colaborativos.cjs, sw gya-cache-v743.

### 06/11/2026 — iPhone: sin compras con dinero real
- Qué: Gonzalo pidió que a los de iPhone no les aparezca comprar monedas con tarjeta (no pueden pagar: no hay Google Play Billing). En iOS se agrega html.sin-pago-real y se ocultan todas las tarjetas .tn-real (monedas, vidas, sin publicidad, pases) y el título "💳 Ofertas diarias", en la Tienda y en "¡Te quedaste sin vidas!". Lo que se compra con monedas del juego (packs, etc.) sigue igual. El Pase de extensiones ya solo se ofrecía dentro de la app de Play. Android no cambia. Para iPhone ya existía el cartel "Agregar a pantalla de inicio" (mostrarPromptIOS).
- Dónde: index.html, sw gya-cache-v742.

### 06/11/2026 — 100 Rioplatenses: foto de compartir con el tablero de la mejor ronda
- Qué: al terminar la partida el tablero ya no está a la vista y la foto salía vacía. Ahora cada ronda guarda cómo quedó su panel (categoría, pregunta y las 6 respuestas, encontradas en dorado y las demás en azul) y la foto muestra el de la mejor ronda, con "Mis rondas" al costado. compartir-resultado: opciones antes/despues alrededor de la captura.
- Dónde: cien-rioplatenses.js, compartir-resultado.js, sw gya-cache-v741.

### 06/11/2026 — Frases en Giro: frase completa y resaltada en la foto de compartir
- Qué: Gonzalo pidió la frase completa resaltada. La foto muestra la frase correcta entera en sus lugares: si la armaste, cada palabra de un color distinto; si no, las que habías puesto bien en color y el resto en bordó. Se sacó el banco de fichas de la foto.
- Dónde: frases-en-giro.js (v14), sw gya-cache-v740.

### 06/11/2026 — Rueda de Letras: crucigrama armado en la foto de compartir
- Qué: Gonzalo pidió la rueda "armada". La foto rearma el crucigrama con todas las letras: cada palabra encontrada con un color distinto (igual en la lista del costado) y las que faltaron en bordó; abajo la rueda. Las piezas de captura (lista) ahora también aceptan preparar.
- Dónde: rueda-de-letras.js, compartir-resultado.js, sw gya-cache-v739.

### 06/11/2026 — Silabario: foto de compartir con el tablero del juego y colores por palabra
- Qué: Gonzalo prefirió el tablero como en el juego (fichas de sílabas en grilla) en vez de filas. La foto rearma la grilla con todas las sílabas de la ronda mezcladas (orden fijo por semilla), con las fichas reales del juego; las sílabas de cada palabra encontrada se resaltan con un color distinto, y al costado "Las respuestas" con el mismo color (no encontradas en crema, erradas en bordó). compartir-resultado: lado acepta color/colorTexto y preparar corre antes de convertir border-image.
- Dónde: silabario-rioplatense.js, compartir-resultado.js, sw gya-cache-v738.

### 06/11/2026 — Silabario: palabras pintadas en la foto de compartir
- Qué: Gonzalo pidió resaltar las encontradas. En la foto el tablero se rearma con cada palabra de la ronda formada por sus sílabas, una fila por palabra: las encontradas pintadas cada una con un color (dorado, turquesa, violeta…) y las que no, en bordó. Se sacó la lista lateral (ya se lee en las filas).
- Dónde: silabario-rioplatense.js (v21), sw gya-cache-v737.

### 06/11/2026 — Palabras Cruzadas: el crucigrama sale armado en la foto de compartir
- Qué: Gonzalo pidió que el crucigrama salga armado. En la copia que se fotografía se rearma la grilla completa (aunque en el juego se esté viendo de cerca) con todas las letras en verde, las ayudas en dorado y los números. Al costado, las palabras ordenadas por número con → / ↓; si el crucigrama tiene más de 16 palabras se saca la lista y la grilla ocupa todo el ancho. Probado resolviendo pc-1 (chico) y pc-10 (grande).
- Dónde: palabras-cruzadas.js (v14), sw gya-cache-v736.

### 06/11/2026 — Sopa Fugaz: palabras pintadas en la foto de compartir
- Qué: Gonzalo pidió que en la foto las palabras salgan pintadas. En la copia que se fotografía se esconden los trazos SVG y se pintan las casillas: cada palabra encontrada con su color del juego y las que faltaron en bordó (#842541, igual que en la lista), así se ve dónde estaban. Nueva opción captura.preparar(doc,clon) en compartir-resultado.js.
- Dónde: sopa-fugaz.js, compartir-resultado.js, sw gya-cache-v735.

### 06/11/2026 — Compartir resultado: la foto ahora es la partida real del juego
- Qué: Gonzalo: la foto de compartir tiene que ser la imagen de la partida con el formato del juego (como Línea del tiempo, Palabra Secreta o Puzzle), no un resumen; p. ej. el Ahorcado con el último ahorcado y al costado las palabras, el Rosco con el rosco y al costado sus palabras. compartir-resultado.js saca una foto del tablero real con html2canvas (lib/html2canvas.min.js 1.4.1, MIT, se carga recién al tocar Compartir), recorta los bordes vacíos y pasa los border-image (fichas) a fondo porque html2canvas no los dibuja. Foto 1080×1350: logo, resultado y abajo el tablero real a la izquierda + lista al costado (2 columnas si son muchas). Captura por juego: Ahorcado (dibujo agrandado + categoría + palabra; al costado las que tocaron), Rosco (.rr-rueda; si no se puede, se dibuja el rosco; al costado letra·palabra), Sopa (#sfTablero + palabras), Silabario (#sbTablero + respuestas), Memoria (#mgTablero), Frases (#fgEspacios + #fgBanco), Rueda (#rlGrilla + #rlRueda + palabras), 100 Rioplatenses (#crTablero + rondas), Palabras Cruzadas (.pc-grilla + palabras), Tutti Frutti (trofeo + podio), Girá y encajá (canvas del juego + datos), No te caigas (escenario del final).
- Pruebas: finales reales de Sopa, Memoria, Silabario, Frases y Ahorcado generan la foto del tablero; Rosco, Rueda y Palabras Cruzadas probados capturando su tablero en pantalla.
- Dónde: compartir-resultado.js (v2), lib/html2canvas.min.js, JS de cada juego (versiones subidas), sw gya-cache-v734.

### 06/11/2026 — Compartir resultado en redes para todas las extensiones (menos las de previa)
- Qué: Gonzalo pidió que todos los juegos tengan un popup para compartir el resultado con cosas de la partida. Nuevo módulo compartir-resultado.js/.css (CompartirResultado.abrir/boton/foto): <dialog> modal (queda arriba también de finales que son diálogos) con foto 1080×1350 en el estilo de la casa (logo del juego, título del resultado, 3 cifras grandes y, según el juego, lista verde/roja, rosco de letras o grilla del crucigrama; "¿Me ganás?") y botón Compartir (Web Share con la imagen o descarga). Botón "📲 Compartir resultado" agregado al final de: Sopa Fugaz, El Rosco, 100 Rioplatenses, Silabario, El Ahorcado, Frases en Giro, Memoria en Giro, Rueda de Letras, Tutti Frutti, Palabras Cruzadas, Girá y encajá y No te caigas. Ya tenían foto propia: Palabra Secreta, Puzzle, Línea del tiempo y Duelo de Conocimiento. Juegos de previa: NO (pedido de Gonzalo).
- Pruebas: finales reales de Sopa, Frases, Memoria y Silabario muestran el botón y la foto. Los tests de rueda, frases, memoria, palabras-cruzadas, gira-encaja y cien ya fallaban igual en main antes de este cambio (pendiente revisarlos); ahora-caigo pasa.
- Dónde: compartir-resultado.js/css (v1) y los JS de cada juego (versiones subidas), sw gya-cache-v733.

### 05/11/2026 — Línea del tiempo, Girá y encajá y No te caigas publicados para todos
- Qué: Gonzalo: "todos los juegos publicados para todos". Se saca soloUsuarios:["gonzalo","vale"] y la insignia "🧪 Prueba" de los tres; No te caigas pierde su chequeo interno de usuario y su cabecera dice "DUELO CONTRA BOTS"; Girá y encajá ya no dice "Versión de prueba". Siguen gastando rayitos ⚡ como el resto (Gonzalo y testers libres no). No te caigas: el cartel de bienvenida sale al entrar (sin demora) y no vuelve a salir al tocar "Volver a jugar". Contra Reloj y El Trato Sucio siguen solo para Gonzalo (no se tocaron) y Juegos en la tele sigue fuera de la lista a propósito.
- Pruebas: tests/gira-encaja-acceso.cjs y tests/ahora-caigo.cjs actualizados (abren para todos; cierran la bienvenida) y pasan; tests/linea-tiempo.cjs pasa.
- Dónde: extensiones.js (v141), ahora-caigo.js (v14), gira-encaja.js (v11), sw gya-cache-v732.

### 05/11/2026 — Línea del tiempo: compartir la línea en redes
- Qué: Gonzalo quiere compartir el resultado tan lindo como se ve. Al terminar aparece "📲 Compartir mi línea": popup con la foto 1080×1350 (logo, "¡LÍNEA PERFECTA!" o "N DE M BIEN UBICADAS", nivel · puntos · tiempo, la línea con cada acontecimiento en verde/rojo y su año, "¿Me ganás?") y botón Compartir (Web Share con la imagen; si no hay, se descarga). Entra sin scroll en 360×640 y 390×844.
- Dónde: linea-tiempo.js (v6), linea-tiempo.css (v4), sw gya-cache-v731.

### 05/11/2026 — Línea del tiempo: niveles con la línea vacía (reemplaza el modo carta por carta)
- Qué: Gonzalo: "los niveles tienen que ser toda la pantalla de ¿va acá?… arrancás a arrastrar cada acontecimiento; el que más acontecimientos acierte y rápido gana". Cada nivel muestra todos los lugares vacíos (⬆ más antiguo / ⬇ más nuevo) y una pila de acontecimientos: se arrastra cada uno a un lugar (o se toca el lugar); una carta puesta se puede arrastrar a otro lugar (intercambian) o tocar para devolverla a la pila. Con todas puestas, "¡Listo!" comprueba: verdes/rojas con el año y "Acá iba: …". Puntos = 100 por acierto + bonus por rapidez ((cartas×15 − segundos)×2). Niveles 1–5 = 5 a 9 cartas (años distintos); pasa de nivel con la línea perfecta (gya_linea_tiempo_nivel). Reloj en pantalla. Duelo: 7 cartas iguales para los dos, badge "N bien · tiempo" del rival, gana más puntos (acierta más y más rápido). Ficha ⚡ al empezar desde la pantalla de temas.
- Prueba: tests/linea-tiempo.cjs reescrito (pasa). Las vidas y la racha del modo anterior se sacaron.
- Dónde: linea-tiempo.js (v5), linea-tiempo.css (v3), sw gya-cache-v730.

### 05/11/2026 — Línea del tiempo: arrastrar la carta y duelo en sala
- Qué: Gonzalo pidió arrastrar la carta hasta el «¿va acá?» y jugar contra otro en una sala fácil y rápida, ganando el de más puntos. La carta de abajo se arrastra (fantasma que sigue el dedo, el hueco más cercano se ilumina, la línea se desplaza sola cerca de los bordes); soltarla fuera no cuenta y tocar el hueco sigue andando. Para que el dedo arrastre y no deslice, la carta (solo ese elemento, .lt-nueva) lleva `touch-action:none`: no toca el deslizado de ninguna pantalla, que sigue intacto (regla del 19/10). Duelo: botón "👥 Jugar con un amigo" en la pantalla de temas → lobby de duelos (id "linea", link ?duelo=linea&sala=XXXX entra directo); el anfitrión manda 11 cartas de la mezcla (números) y los dos juegan las mismas, badge con los puntos del rival, resultado con revancha; no gasta fichas.
- Prueba nueva: tests/linea-tiempo.cjs (arrastre con hueco iluminado, soltar afuera, duelo por link directo, mismas cartas, sin fichas, gana el de más puntos). También probado arrastre con toque real (CDP).
- Dónde: linea-tiempo.js (v4), linea-tiempo.css (v2), duelo-extensiones.js (v23), sw gya-cache-v729.

### 05/11/2026 — Más juegos: nuevo orden
- Qué: Gonzalo pidió el orden Tutti Frutti, Puzzle, Palabra Secreta, Palabras Cruzadas; después siguen las pruebas (Línea del tiempo, Girá y encajá, No te caigas, solo Gonzalo/Vale) y el resto como estaba. El orden sale del arreglo EXTENSIONES.
- Dónde: extensiones.js (v140), sw gya-cache-v728.

### 05/11/2026 — Más juegos: logos nuevos más chicos, rayitos ⚡ y tarjetas alineadas
- Qué: Gonzalo vio los logos de Línea del tiempo y Girá y encajá muy grandes y las tarjetas desfasadas (les faltaban los rayitos). Los logos anchos (Línea del tiempo, Girá y encajá, No te caigas) pasan a 100×64 máx.; la insignia "🧪 Prueba" queda como sticker sobre el borde de arriba (no empuja nada). Palabras Cruzadas, Girá y encajá, No te caigas y Línea del tiempo entran a las fichas ⚡ (Fichas.JUEGOS): 1 ficha por crucigrama siguiente, por partida de Girá y encajá, por partida nueva de No te caigas (primer sorteo con los 10 rivales) y por partida de Línea del tiempo. Gonzalo no gasta; Vale es tester libre.
- Dónde: extensiones.js (v139), extensiones.css (v166), linea-tiempo.js (v3), gira-encaja.js (v10), palabras-cruzadas.js (v11), ahora-caigo.js (v13), duelo-extensiones.js (v22, sin cambios), sw gya-cache-v727.

### 05/11/2026 — Palabra Secreta: la raya violeta avisa desde la primera copia
- Qué: Gonzalo (BOLERO: puso una O y no había raya; recién apareció al poner las dos). Ahora la raya significa "hay otra más": en cada fila, una letra verde o amarilla lleva raya si la palabra tiene más copias de esa letra que las marcadas en esa fila; cuando ya están todas, desaparece. El teclado la muestra mientras falte encontrar alguna copia. Leyenda "Raya violeta: hay otra más", ayuda y foto para compartir actualizadas. (Antes solo aparecía cuando las pistas ya mostraban dos copias, para no dar pistas de la palabra oculta; Gonzalo prefiere el aviso.)
- Pruebas: tests/palabra-secreta-repetidas.cjs reescrito con la regla nueva (pasa) y tests/palabra-secreta.cjs pasa.
- Dónde: palabra-secreta.js (v32), sw gya-cache-v726.

### 05/11/2026 — Palabra Secreta colaborativa: salas fijas, como el Puzzle
- Qué: Juan quería que Gonzalo lo ayudara con otra palabra y tuvo que crear otra sala. Ahora el código de la sala sirve siempre: en "Jugar colaborativo" aparece "Tus salas" (código · con quién, últimas 4, gya_palabra_salas). Al tocar una sala, el link viejo o el código: si el compañero está adentro ahora, entrás a ayudarlo; si no, la abrís vos con tu partida actual y esperás que entre (cualquiera de los dos puede pedir ayuda en la misma sala). La fila del anfitrión "late" cada 8 s y se considera activa 45 s; si los dos la abren a la vez, uno recibe "Tocala de nuevo para entrar". Si no se puede leer el servidor, se intenta como invitado (con Reintentar).
- Pruebas: tests/palabra-secreta-sala.cjs (reabrir cerrada/abandonada, hostActivo) y tests/palabra-secreta-colaborativo.cjs (el ex invitado reabre la sala desde Tus salas y el otro entra) pasan. Sin probar con dos celulares reales.
- Dónde: palabra-secreta-sala.js (v2), duelo-extensiones.js (v21), extensiones.css (v165), sw gya-cache-v725.

### 05/11/2026 — Línea del tiempo: logo, icono y dibujo de bienvenida
- Qué: Gonzalo pasó el collage de ChatGPT (logo con reloj de arena, icono con cartas, escena de los chicos con la línea). Recortado a assets/linea-tiempo/logo.webp (700×351), icono.webp (320×336, guardado para usos futuros) y como.webp (640×532). La tarjeta de Más juegos usa el logo (misma regla que Girá y encajá y No te caigas) y la bienvenida muestra logo + dibujo. Se borró el icono SVG provisorio.
- Dónde: linea-tiempo.js (v2), extensiones.js (v138), extensiones.css (v164), sw gya-cache-v724.

### 05/11/2026 — Nuevo juego de prueba: Línea del tiempo (solo Gonzalo y Vale)
- Qué: Gonzalo aprobó el diseño ("así tal cual tendría que ser"). Se elige tema (Mezcla, Fútbol, Historia, Música y tango, Tele y famosos, Inventos y el mundo); la línea arranca con una carta y se ubican 10 más tocando el hueco "¿va acá?" (sin arrastrar, para no tocar el deslizado). Acierto: carta verde con el año, +10+10×racha, cartel "¡BIEN!". Error: va roja a su lugar con el año, pierde una vida (3), cartel "¡UY! Era …". Final con puntos, récord (gya_linea_tiempo_record), "Jugar otra vez" y "Elegir tema". Bienvenida con PantallaFija.bienvenida (ahora acepta `titulo` cuando no hay logo). 95 hechos con año en linea-tiempo-datos.js. Icono provisorio SVG.
- Pendiente: logo, icono y dibujo "como" de ChatGPT; modos duelo y tele; más hechos.
- Dónde: linea-tiempo.js/css/datos (v1), assets/linea-tiempo/icono.svg, extensiones.js (v137), extensiones.css (v163), pantalla-fija.js (v12), sw gya-cache-v723.

### 05/11/2026 — Bienvenida con dibujo en No te caigas, Girá y encajá y Palabras Cruzadas; tarjetas parejas
- Qué: los 3 juegos nuevos tienen el cartel de bienvenida de siempre (como Puzzle/Tutti Frutti): logo, dibujo de los chicos (assets/<juego>/como.webp, recortados del collage de Gonzalo), 4 pasos con emoji y "¡A jugar!". Sale al entrar y se reabre con "❓ Cómo se juega" (en Palabras Cruzadas, "Cómo jugar" sigue abriendo la guía paso a paso). Se usa PantallaFija.bienvenida, que ahora acepta `dibujo` y `sinFija` (no pide pantalla completa al cerrar); en horizontal el dibujo va a la izquierda y los pasos a la derecha. El cartel viejo de No te caigas (.ac-como) se sacó. En Girá y encajá el panel de inicio quedó solo con la elección Imágenes/Palabras. Entra sin scroll en 360×640, 390×844 y 844×390.
- Tarjetas de Más juegos: "Mejor: …" queda pegado abajo en todas (alineado entre tarjetas vecinas) y los logos de Girá y encajá y No te caigas pasan a 78 px de alto (No te caigas se veía chico).
- Dónde: pantalla-fija.js (v11), ahora-caigo.js (v12), ahora-caigo.css (v10), gira-encaja.js (v9), gira-encaja.css (v7), palabras-cruzadas.js (v10), extensiones.css (v162), sw gya-cache-v722.

### 05/11/2026 — Más juegos: logos de Girá y encajá y No te caigas alineados
- Qué: las dos tarjetas quedaban desfasadas (en una la insignia "Prueba" iba arriba y en la otra encima del logo). Ahora las dos usan la misma regla: insignia arriba a la derecha y logo de 64 px de alto alineado a la izquierda, así los títulos y textos empiezan y terminan a la misma altura.
- Dónde: extensiones.css (v161), sw gya-cache-v721.

### 05/11/2026 — No te caigas: cartel "¿Cómo se juega?" con Giro y logo sin borde
- Qué: al entrar aparece un popup con Giro_presentando y 4 pasos (sorteá rival, 30 s y letras de ayuda, 3 pases de 20 s, el que falla se cae; eliminá a los 10); botón "¡A jugar!" lo cierra y "❓ Cómo se juega" lo vuelve a abrir. Entra sin scroll en 360×640, 390×844 y horizontal 844×390. El logo tenía un borde claro del recorte: se limpió y pasó a logo-v3.webp (nombre nuevo por el caché de assets). Pendiente: Gonzalo puede mandar el logo suelto en alta resolución para que se vea más nítido.
- Dónde: ahora-caigo.js (v11), ahora-caigo.css (v9), extensiones.js (v136), assets/no-te-caigas/logo-v3.webp, sw gya-cache-v720.

### 05/11/2026 — Girá y encajá: logo nuevo (ficha PERRO entrando en ANIMALES)
- Qué: Gonzalo hizo en ChatGPT un logo que muestra el juego de verdad (fichas con palabras que se giran y entran en la ranura de su categoría, no piezas tipo Tetris). Se recortó a assets/gira-encaja/logo-v3.webp (700×366, fondo transparente) y se usa en la tarjeta de Más juegos (la insignia "Prueba" va arriba, sin taparlo) y en el panel de inicio del juego en lugar del título de texto. El panel sigue entrando sin scroll en 360×640.
- Dónde: extensiones.js (v135), extensiones.css (v160), gira-encaja.js (v8), gira-encaja.css (v6), sw gya-cache-v719.

### 05/11/2026 — No te caigas: logo nuevo también en el menú
- Qué: la tarjeta de Más juegos usa logo-v2.webp (trampilla + "NO TE CAIGAS") en lugar de icono-v2; dentro del juego ya estaba.
- Dónde: extensiones.js (v134), sw gya-cache-v718.

### 05/11/2026 — Palabras Cruzadas: logo nuevo en el menú y en el juego
- Qué: Gonzalo pidió usar el logo nuevo (cuadrícula + lápiz, logo-v2.webp) como logo de Palabras Cruzadas: reemplaza a icono-v2 en la tarjeta de Más juegos y a logo-v1.png en la barra del juego (la marca pasa a 44×40 sin recorte).
- Dónde: extensiones.js (v133), palabras-cruzadas.js (v9), palabras-cruzadas.css (v8), sw gya-cache-v717.

### 05/11/2026 — Juegos nuevos con la paleta oscura y popups sin scroll
- Qué: Girá y encajá vuelve a su icono anterior (icono.svg; a Gonzalo no le gustó el v2). Su pantalla y paneles pasan del azul marino/celeste a la paleta violeta oscura del resto (#160B24/#2A1A3C, dorado #F5B301, turquesa #37D6C0, Archivo Black en títulos). Palabras Cruzadas: la palabra elegida y el cursor pasan de celeste/azul a violeta (textos de ayuda y leyenda dicen "violeta"). Regla de Gonzalo: todo popup tiene que entrar sin scroll; se comprobó en 360×640 y 390×844 (Girá y encajá, No te caigas, Palabras Cruzadas).
- Dónde: extensiones.js (v132), gira-encaja.css (v5), gira-encaja.js (v7), palabras-cruzadas.css (v7), palabras-cruzadas.js (v8), sw gya-cache-v716, ahora-caigo.js (v10: logo-v2 de No te caigas en el juego).
### 05/11/2026 — ¿Qué número soy?: solo el número en horizontal, elección de micrófono y toques

Gonzalo precisó que la pregunta no debe verse: la partida muestra únicamente el número gigante a pantalla completa y horizontal, como el número antiguo. NumeroVoz deja de dibujar pregunta, reloj y marcador en la superficie que ven los demás; el control de la tele tampoco muestra la pregunta escrita. La locución sigue leyéndola. En el celular, PantallaFija pide landscape al comenzar/reanudar y lo libera al pausar/salir; una rotación CSS limitada a nv-local-play mantiene el juego horizontal si no se admite el bloqueo nativo, sin cambiar html/body ni el deslizamiento. Número ajustado al área horizontal real, con ResizeObserver para giros/tamaños. Controles secundarios dentro de ⋯ para no ocupar la partida.

También pidió elegir jugar con micrófono y aceptar antes de empezar, un toque para acierto y dos para pasar si falla la voz. Ready ofrece Jugar con micrófono y Jugar con toques; el permiso se solicita desde ese toque antes de la cuenta de tres segundos, y denegarlo no inicia turno. Los dos métodos de toque funcionan también con el micrófono. Ventana de 320 ms para distinguir doble toque sin sumar el primero; token de pregunta y limpieza al cambiar/pausar/terminar/salir evitan puntos dobles o tardíos, incluso si coincide con una respuesta hablada. «Paso» avanza por voz; error da tono grave y permite reintentar, acierto tono agudo y nueva pregunta. Se mantiene el reloj de treinta segundos por persona, el banco, historial y acceso para todos. Versiones: que-numero-soy.js v13, numero-voz.js v4, numero-voz.css v3 y sw v715. Pruebas de núcleo, TV y celular ampliadas para pantalla sin pregunta, permiso aceptado/denegado, orientación pedida/liberada/rechazada, toques y sonidos. Captura horizontal revisada. Publicación por Git mediante codex/numero-voz y main; voz física pendiente de validación en el dispositivo.

### 05/11/2026 — Arte de piezas (collage 2) para Palabras Cruzadas, No te caigas y Girá y encajá
- Qué: se recortó el segundo collage (fondo transparente, webp). Palabras Cruzadas: casilla-vacia, casilla-correcta (verde), casilla-bloqueada (violeta), casilla-seleccionada (borde dorado). No te caigas: plataforma-cerrada, plataforma-abierta (trampilla con espiral), atril, reflector. Girá y encajá: ficha-perro, ficha-girasol, ficha-cohete, ficha-empanada (Animales, Plantas, Espacio, Comidas). Quedan listas en la carpeta de cada juego; todavía no las usa el código.
- Dónde: assets/palabras-cruzadas/, assets/no-te-caigas/, assets/gira-encaja/.

### 05/11/2026 — Arte nuevo para Palabras Cruzadas, No te caigas y Girá y encajá (collage 1)
- Qué: Gonzalo generó en ChatGPT un collage con el estilo de todos los juegos; se recortó (fondo transparente, webp) en: logo-v2, icono-v2 y "completo/se-cayo" de cada juego, más 4 poses de Giro (giro.webp en palabras-cruzadas y gira-encaja, giro-festeja.webp en no-te-caigas, y Giro_presentando.webp en presentacion-y-locucion-extensiones/Giro/). En el menú de Extensiones los 3 juegos ya usan el icono-v2 nuevo. El resto de las imágenes quedan listas para usar dentro de cada juego (logo de la portada, final ganado/perdido, Giro). Pendiente: collage 2 (casillas del crucigrama, plataformas/trampilla, fichas).
- Dónde: assets/palabras-cruzadas/, assets/no-te-caigas/, assets/gira-encaja/, presentacion-y-locucion-extensiones/Giro/, extensiones.js (v131).

### 05/11/2026 — ¿Qué número soy?: preguntas también con un solo celular, sin rangos

Gonzalo aclaró que se deben sacar los rangos 1–10/1–50/1–100 y reemplazar ese juego, con acceso desde el celular además de la tele. que-numero-soy.js pasa a montar el mismo motor de preguntas, reloj y reconocimiento de NumeroVoz de forma local, sin crear una sala ni necesitar otra pantalla. Se preparan hasta ocho nombres, se da vuelta el celular y los demás ven el número gigante mientras la voz solo lee la pregunta. Cuenta previa de tres segundos sin respuesta visible, tanto al comenzar como al reanudar; esos segundos no consumen el turno. Respuestas habladas y «paso», botones para que los demás marquen aciertos, pausa que oculta el número, turnos de treinta segundos por persona, resultado y revancha. Nombres guardados en gya_que_numero_soy, conservando rondas históricas y sumando una por ronda completa. Pausa al ocultar la página, pantalla encendida, limpieza de micrófono/locución/timers al salir y aislamiento de teclado durante la partida. Se conserva la invitación y una entrada secundaria a la tele; el modo principal ya es celular. Se retiran también el motor y los controles antiguos de rangos de tele.js. Catálogo actualizado. No se cambian rayitos, permisos de Girá y encajá ni el transporte de salas. Versiones: que-numero-soy.js v12, numero-voz.js v3, numero-voz.css v2, tele.js v89, extensiones.js v130 y sw v713. Nueva tests/numero-voz-celular.cjs verifica una ronda para dos personas con voz simulada, respuesta oculta durante preparación, cuatro tamaños (390×844, 360×640, 844×390, 700×320), puntuación, paso, corrección, reloj compartido, pausa/reanudación, historial y salida durante cuenta/locución. Capturas revisadas. Regresiones de núcleo y TV aprobadas; pruebas horizontales actualizadas al reemplazo de interfaz. Validación de voz física queda a cargo de la prueba en el dispositivo. Publicación por Git en codex/numero-voz y main.

### 05/11/2026 — ¿Qué número soy? disponible para todos

Gonzalo corrigió que este juego es para todos; la exclusividad de Gonzalo y Vale correspondía a Girá y encajá. Se elimina por completo la lista de nombres del modo de preguntas por voz. Todas las salas de Juegos en la tele abren esta modalidad desde ¿Qué número soy? y todos los perfiles ven su acceso desde la extensión, sin etiqueta Prueba. Se mantienen el número gigante visible a los demás, el jugador de espaldas, la voz que solo lee la pregunta, los turnos de treinta segundos, los puntos y la privacidad de la respuesta en el celular. No cambian los permisos de Girá y encajá ni las excepciones de rayitos. numero-voz.js v2, tele.js v88, que-numero-soy.js v11 y sw v712. Prueba de TV ampliada: Ana abre la modalidad por voz y Gonzalo/Vale/Ana ven el acceso de la extensión. Núcleo de juego y ronda de dos celulares aprobados. Publicación por Git en codex/numero-voz y main.

### 05/11/2026 — ¿Qué número soy?: implementación inicial por voz (acceso corregido arriba)

Gonzalo definió explícitamente que los demás ven el número grande mientras quien adivina está de espaldas. Prueba en Juegos en la tele para Gonzalo y Vale: la TV dibuja la respuesta gigante y lee solo la pregunta mediante Web Speech API; el celular no recibe la respuesta correcta. Configuración de hasta ocho nombres, uno o varios celulares, treinta segundos por persona para sumar tantos aciertos como pueda, error permite reintentar, «paso» cambia de pregunta, corrección «Lo dijo bien», respuesta escrita, pausa, resultado por puntos y revancha. La primera lectura prepara el audio antes de iniciar el reloj; las lecturas siguientes consumen el mismo plazo, sin reiniciarlo. Permiso por toque, micrófono apagado durante locución y limpieza al salir; denegación de audio, desconexión o segundo plano pausan. Banco inicial de 50 preguntas en español con Vistas y sin duplicados de preguntas del resto del contenido. Los demás perfiles mantienen la modalidad clásica; acceso adicional a las instrucciones de conexión desde la extensión para los dos testers. Módulos numero-voz.js/css/datos v1; tele.js v87, que-numero-soy.js v10 y sw v711. Documentación en NUMERO_VOZ.md. Pruebas: núcleo con reloj controlado y parser, TV + dos teléfonos por BroadcastChannel con voz simulada, permiso/denegación y limpieza, regresión de voz del Rosco, auditoría con cero errores. Las capturas de TV y celular fueron revisadas; voz y TV físicas pendientes de prueba del usuario. No cambia la música de Girá y encajá, los rayitos ni las conexiones de salas. La antigua tests/tele-pairing.cjs falla por su selector genérico de botones del formulario, que ahora contiene avatares; la conexión inicial y las respuestas de dos celulares se verifican en la nueva prueba. Publicación por Git mediante codex/numero-voz y main, como en las actualizaciones de esta sesión.

### 05/11/2026 — Girá y encajá: Observatory in the Clouds como música de fondo

Gonzalo aportó Observatory_in_the_Clouds.mp4 como audio para todo Girá y encajá. Se extrajo íntegra su pista AAC estéreo de 87,745 s a assets/gira-encaja/observatory-in-the-clouds-v1.mp3 con ffmpeg/libmp3lame q3, 44,1 kHz; MP3 de 87,798 s incluidos rellenos de codificación, 1.966.974 bytes. Se conserva el original en los adjuntos, sin publicar el video ni sustituir músicas de otros juegos. Una sola instancia en bucle y volumen .24 acompaña entrada, fichas, preguntas, resultados y reintentos sin reiniciarse entre etapas. Nuevo botón 🔊/🔇 dentro del HUD, accesible incluso sobre el panel inicial, que reutiliza btnMusica y la preferencia global gya_musica/sonidoPermitido. Pausa/segundo plano detienen la pista; al regresar a una partida pausada se requiere Continuar. Cierre o cambio de extensión la pausa, reinicia y descarga; control de generación evita que una promesa pendiente vuelva a sonar tras salir. Un bloqueo de autoplay se reintenta con interacción sin tormenta de intentos por frame. No hay cambios de fichas, preguntas, tiempos, puntajes ni permisos de Gonzalo/Vale. Versiones: gira-encaja.js v6, CSS v4, index.html y sw v710; MP3 precacheado con nombre nuevo sin invalidar otras imágenes/audios. tests/gira-encaja-audio.cjs aprobado con decodificación/reproducción/bucle reales en Chromium, ajuste del HUD en tres tamaños, silencio global/local y persistido, pausa/visibilidad, continuidad en preguntas/resultados/reintento, salida, autoplay y promesa pendiente; regresión de acceso aprobada. Publicación por Git mediante codex/gira-encaja-musica y main.

### 05/11/2026 — Girá y encajá: preguntas con dos aberturas entre tandas

Gonzalo pidió momentos para pensar y responder, con el ejemplo de la Segunda Guerra Mundial y dos opciones; aclaró que con dos respuestas el tiempo debía mantenerse como estaba. Después de la primera tanda de tres fichas de cada nivel aparece una pregunta fija arriba y una ficha de interrogación: se mueve y gira hacia una de dos aberturas rotuladas con respuestas. No quedan fichas de clasificación activas ni pendientes durante la pregunta. Se conserva la fórmula de caída (9/8,1/7,2/6,3/5,4 segundos según nivel), las tres vidas y la separación de 1,2 segundos de las tandas normales. Respuesta y encaje correctos suman puntos; fallar consume una vida y una respuesta equivocada muestra la correcta. Luego regresan las cuatro categorías; el progreso de clasificación no se adelanta por contestar. Partida completa: 45 fichas y cinco preguntas. Banco de 15 preguntas en gira-encaja-preguntas.js, opciones con lado aleatorio, historial Vistas con clave gya_vistas_gira_encaja_preguntas y sin repetición dentro de la partida. El ejemplo inicial de un historial nuevo pregunta por el comienzo de la guerra en Europa (1939 / 1945). Permisos conservados: Gonzalo y Vale. Archivos: gira-encaja.js v5, gira-encaja.css v3, preguntas v1, referencias de index.html y sw v709, README y auditor de contenido. Pruebas aprobadas: regresión completa en cuatro tamaños con los cinco niveles y cinco preguntas, ronda natural con dos respuestas barajadas, 1939, tiempo de caída sin ampliación, pausa, acierto/error/tiempo agotado, retorno a categorías, historial y acceso de Gonzalo/Vale con otros perfiles bloqueados. Capturas vertical/horizontal revisadas; se evitó superponer el tutorial del canvas a la ficha de pregunta en horizontal. Auditoría de preguntas compartida: cero errores. Publicación por Git mediante la rama codex/gira-encaja-preguntas y main.

### 05/11/2026 — Girá y encajá habilitado también para Vale

Pedido expreso de Gonzalo: publicar Girá y encajá también para Vale. Catálogo con `soloUsuarios: ["gonzalo", "vale"]`; la apertura directa del módulo reutiliza `extensionVisible` y la misma entrada de EXTENSIONES, evitando dos listas de permisos diferentes. El inicio dice Versión de prueba en lugar de Prueba de Gonzalo. No cambia la caída espaciada, velocidad, fichas, niveles, récord ni otros juegos. Versiones: gira-encaja.js v4, extensiones.js v129, referencias de index.html y sw v708; README actualizado. `tests/gira-encaja-acceso.cjs` aprobado: Gonzalo/Vale ven la tarjeta, abren y juegan, pueden girar/pausar/reanudar/cerrar sin gastar rayitos; Ana, Meg, Grace, Juan e., Vale. y Valeria quedan fuera del catálogo y de ambas aperturas directas. La regresión completa del juego mantiene su bloqueo para otros nombres y ya no considera a Vale un perfil excluido. Publicación por Git mediante la rama codex/gira-encaja-vale y main.

### 05/11/2026 — Girá y encajá: fichas de a una y tiempo para acomodarlas

Gonzalo aclaró que las tres simultáneas resultaban demasiado difíciles: pidió una salida detrás de otra, rápida pero con margen para mover y colocar. Se reemplaza la salida conjunta por una cola de tres con 1,2 segundos entre fichas (primera inmediata); como máximo siguen siendo tres en pantalla y se mantienen nueve fichas por nivel. Se modera la caída a unos nueve segundos por ficha en el nivel 1, con 8,1/7,2/6,3/5,4 segundos en los siguientes, calculados según el alto útil del canvas para conservar ese margen en horizontal. Cada ficha arranca a la misma altura cuando le toca salir. Resolver una antes de que salgan las otras conserva la cola y no adelanta otra tanda ni gira las aberturas. Pausar congela movimiento y cuenta de salida; cerrar elimina también las fichas pendientes. Inicio y mensaje breve explican la salida de a una sin imponer tiempos numéricos en la interfaz. El gesto de movimiento/giro y las categorías no cambian. Archivos: gira-encaja.js v3, README, tests/gira-encaja.cjs, referencia del HTML y sw v707; CSS conserva v2. Prueba aprobada en cuatro tamaños: salidas separadas de una/dos/tres, pausa de la cola, resolución temprana sin tanda extra, tiempo de recorrido medido, controles individuales, cinco niveles completos, derrota, récord, reapertura/cierre y exclusividad de Gonzalo. Captura móvil revisada. Publicación en la rama codex/gira-encaja-espaciado y main mediante Git, como en las actualizaciones previas de la sesión.

### 05/11/2026 — Juan: exención solo para el nombre literal Juan e.

Gonzalo corrigió el alcance: no quiere habilitar variantes porque otras personas podrían registrarse con esos nombres. Se retira la equivalencia entre Juan E, Juan.e y Juan .e. Fichas.activo admite a Juan únicamente cuando `perfil.nombre === "Juan e."`, sin normalizar mayúsculas, tildes, espacios o puntuación para esa excepción. Se quita Juan E de la lista general y se elimina la conversión de puntos en espacios. Meg, los otros testers y la excepción propia de Gonzalo mantienen sus reglas; no se cambia ningún nombre, saldo o partida guardada. extensiones.js v128 y sw v706, con referencias del HTML actualizadas. Pruebas fichas-testers.cjs y duelo-conocimiento-fichas.cjs aprobadas: Juan e. y Meg siguen jugando con saldo cero; Juan.e, Juan .e y Juan E quedan bloqueados sin rayitos en el Duelo; diecinueve nombres de control (incluidas variantes de Juan en mayúsculas, tildes y espacios) conservan el cobro normal en las trece extensiones. Publicación por Git en la misma rama codex/fichas-testers.

### 05/11/2026 — Exención de rayitos: Juan e. y Meg

La equivalencia de variantes de esta entrada es histórica: quedó reemplazada por la comparación literal de Juan e. indicada arriba.

Gonzalo reportó descuentos a jugadores exentos y confirmó los casos Juan e. y Meg. La lista anterior ya contenía Andrés, Flor, Grace, Juan E, Mari, Romina, Rubén y Vale; Gonzalo tenía su excepción propia, con tres rayitos visibles sin consumo. Juan e./Juan.e/Juan .e no coincidían con Juan E porque la normalización no eliminaba los puntos; Meg faltaba. Fichas.activo ahora convierte puntos en espacios, colapsa espacios y recorta al final, conservando la comparación sin tildes/mayúsculas y sin cambiar el nombre guardado ni otras identidades. Se agrega Meg a TESTERS_LIBRES. Se preservan todas las exenciones previas, el indicador particular de Gonzalo, las reglas del resto y los saldos; las personas exentas pueden jugar también con cero rayitos guardados, sin comprar recarga ni esperar. La corrección central se aplica a los trece juegos que cobran, incluidos Puzzle y Duelo mediante parent.Fichas. Archivos: extensiones.js v127, referencias del HTML y sw v705; tests/fichas-testers.cjs y ampliación de tests/duelo-conocimiento-fichas.cjs. Validación aprobada: 17 variantes de nombres, seis usos por cada uno de los trece juegos, saldos cero/positivos intactos, recursos principales intactos, inicio real del Rosco sin saldo (presentación opcional desactivada solo en la prueba), Gonzalo conservando su indicador, nombres parecidos sin exención, consumo y bloqueo normales para Pepe; Duelo contra BOT con Juan e., Juan .e y Meg sin consumo/bloqueo, y regresión de revancha/local/online. No se modifican monedas ni partidas de jugadores reales. Publicación mediante la rama codex/fichas-testers y Git como en las actualizaciones anteriores de esta sesión.

### 05/11/2026 — Girá y encajá: tres fichas cercanas y mayor velocidad

Gonzalo pidió acelerar un poco y hacer caer tres imágenes cercanas desde el comienzo para confundir. El juego ahora inicia cada tanda con tres fichas próximas, con categorías distintas cuando el banco lo permite, y una velocidad un 25 % mayor (mínimo 30 unidades/s frente a 25). Cada ficha conserva su posición/orientación: tocarla la selecciona y gira; arrastrarla mueve solo esa ficha. Borde dorado para la selección, botón ⇄ y tecla C para alternarla con los controles de teclado/botones. Un toque en el fondo no gira ninguna ficha. Niveles de nueve fichas (tres tandas completas); los cambios de abertura ocurren con la tanda vacía, al pasar de nivel o después de la segunda tanda desde el nivel 3, sin cambiar el destino de las compañeras en caída. Pausa congela las tres y cada resolución descuenta únicamente su ficha; se detiene al perder la tercera vida. Se mantiene la exclusividad de Gonzalo y el récord aislado. Archivos: gira-encaja.js/css v2, index.html, sw v704, README del juego y tests/gira-encaja.cjs. Prueba aprobada: tres fichas dibujadas, mezcla de categorías inicial, toque/arrastre individuales, velocidad medida, pausa simultánea, cinco niveles (45 fichas), derrota, récord, reapertura/cierre, cuatro tamaños de pantalla y acceso bloqueado para Vale/Ana. Captura móvil revisada. Publicación solicitada en la misma sesión; se conserva la rama codex/gira-encaja-prueba y se actualiza main mediante Git como en la primera publicación.

### 05/11/2026 — Girá y encajá: prueba privada en Extensiones

Fecha: 05/11/2026. Pedido de Gonzalo: crear y publicar la expansión de fichas que caen, con fondo de laboratorio y cuatro huequitos; visible únicamente para él en Extensiones, sin entrada en Más / Pruebas. Implementación publicada en main: `3104511` (rama conservada `codex/gira-encaja-prueba`). Nuevo módulo `gira-encaja.js` y estilos propios, arte en `assets/gira-encaja/`, catálogo con `soloGonzalo: true` e insignia Prueba. Modos imágenes/palabras en español; Animales, Plantas, Espacio y Comidas; arrastrar para mover, tocar para girar, botones y teclado. Cinco niveles de ocho fichas, velocidad progresiva, cambios de orientación de las aberturas y tres vidas propias. Récord aislado en `gya_gira_encaja_record_v1`; no consume recursos de otros juegos. Pausa al ocultar la página y limpieza de eventos/animación al salir. Teclado aislado para evitar que Espacio active la ruleta principal. Recursos versionados y precacheados (extensiones.js v126, sw v703). Validación: `tests/gira-encaja.cjs` aprobado con los cinco niveles, derrota, pausa, récord, cierre/reapertura, cuatro tamaños y bloqueo de acceso para Vale/Ana; comprobación final de teclado y disposición horizontal aprobada. La prueba anterior `extensiones-vale-tv.cjs` conserva una exigencia desactualizada de extensiones.js v100 y falla antes de ejecutar su escenario; no se modificó ese test ajeno. Publicación autorizada expresamente por Gonzalo mediante «publica» y subida por Git; no se pudo usar la API de GitHub con la política de red de esta sesión.

### 03/11/2026 — Palabra Secreta: se puede elegir el casillero donde va la letra
- Qué: Gonzalo: "dejame seleccionar el casillero para poner la letra, así armo lo que falta". En la fila que se está escribiendo, tocar un casillero lo marca (borde dorado que late) y la próxima letra va ahí; después salta al siguiente vacío. Borrar limpia el marcado (si está lleno) o la letra anterior. Para mandar tienen que estar todas las casillas llenas. Sin tocar casilleros funciona como siempre (de izquierda a derecha).
- Dónde: palabra-secreta.js (v27: cursor, ponerLetra, borrarLetra, celdas .ps-tocable/.ps-cursor), extensiones.css (v153).

### 03/11/2026 — Palabra Secreta: tableros de 6 y 7 letras desde el nivel 7
- Qué: Gonzalo: "algún tablero de 6 o 7 letras después del nivel 5". largoDelNivel(n): hasta el 5 y en los niveles de repetir (múltiplos de 3) sigue en 5; n%3==1 → 6 letras (7, 10, 13…); n%6==2 → 7 letras (8, 14, 20…); el resto 5. Con palabra larga hay 1 intento más. Bancos nuevos PALABRA_SECRETAS_6 (125) y _7 (88), palabras comunes sin Ñ. Los intentos de 6/7 letras se validan con assets/diccionario/es-<l>.txt (se baja la letra una vez; acepta el plural en S/ES; si no se puede bajar, acepta). El tablero, el teclado, la voz ("decí una palabra de seis/siete letras") y el cartel del nivel ("✨ 7 letras") se adaptan. La palabra del día y los duelos siguen en 5.
- Dónde: palabra-secreta.js (v26: largoDelNivel, valeLarga, L()), palabra-secreta-datos.js (v3), extensiones.css (v152).

### 03/11/2026 — Rosco: 150 palabras nuevas (521 → 671)
- Qué: Gonzalo (captura de "Palabras del Rosco": ya le habían salido 456 de 521) pidió más palabras. Se sumaron 150 con definiciones nuevas, repartidas en todas las letras (más en D, E, I, J, M, N, P, R, T, V, que ya tenía completas). Respetando la regla "Rosco > Silabario > Ahorcado > Sopa Fugaz > Contra Reloj": 47 palabras pasaron de Sopa Fugaz y 10 de Ahorcado al Rosco (ninguna categoría de Sopa quedó con menos de 14 palabras ni de Ahorcado con menos de 10). No se tocaron Contra Reloj (tarjetas de 5 fijas), Impostor, Mímica ni Quién soy. Auditoría: 0 errores.
- Dónde: rosco-rioplatense-datos.js (v9), sopa-fugaz-datos.js (v7), ahorcado-rioplatense-datos.js (v4), AUDITORIA_PALABRAS.md.

### 02/11/2026 — Play Store: versión 19 (celular + Android TV) enviada a producción
- Qué: Gonzalo creó la versión de producción con el app bundle 19, notas "¡Llegan los Juegos en la tele!…", subió el banner de Android TV (1280×720, Giro saltando + "JUEGOS EN LA TELE") y 7 capturas de TV 1920×1080 (entrar con QR, Rosco de a 6, Sopa 50 niveles, Memoria con bomba, Ahorcado 22 categorías, Puzzle, los 16 juegos) y lo mandó a revisión. Los cambios de los juegos no necesitan versión nueva: las apps cargan girayadivina.com.

### 01/11/2026 — Rosco en la tele: lee la pista en voz alta y recién después prende el micrófono
- Qué: Gonzalo: "que haga como el cel, que dice la palabra y el audio se prende después de decirla". Antes de abrir el micrófono de cada letra (también al volver de pausa, apelación, error o cambio de turno) la tele lee "Empieza/Contiene la X. <definición>" con la voz de Giro (speechSynthesis, voz masculina si hay). El micrófono del celular se prende cuando termina de leer; mientras lee, el reloj no corre y la tele dice "🔊 Escuchá la pista… el micrófono se prende al terminar". Si la tele no avisa que terminó, se abre igual a los 1,8 s + 75 ms por letra (máx. 15 s). Pausa y apelación cortan la lectura.
- Dónde: tele.js (juegoRosco: reanudarVoz → lee y llama abrirMic; callarPista en pausar/apelación/fin; texto de #tlOi).

### 01/11/2026 — Rosco en la tele: hasta 6 jugadores y se ve clarito a quién le toca
- Qué: Gonzalo: "poder jugar de a 6 y una flechita o algo de color en el nombre que avise quién juega". (1) El del control puede marcar hasta 5 más (antes 3): "▶ Jugar de a cinco/seis". Colores nuevos: j4 verde #2ED18A, j5 rosa #E5197C (rosco, marcador y presentación). Con 5–6 el marcador se achica para que entre. (2) Turno: en el marcador, flechita ▶ que late al costado de la fila del que juega y la fila titila con su color; debajo, una píldora grande "▶ Le toca a <nombre>" con el color del jugador (reemplaza "🎮 Juega …" en el modo de varios).
- Dónde: tele.js (rosco_modo: slice(0,5); NOMBRE_N; celular hasta 5; marcadorDos con .tl-rd-flecha y .tl-rd-muchos; .tl-rd-letoca), tele.css.

### 01/11/2026 — Tele: la música se pausa mientras alguien usa el micrófono
- Qué: Gonzalo: "los que tienen micrófono, que se pause la música cuando uso el micrófono". El celular avisa a la tele {a:"mic",on:1/0} al prender/apagar el micrófono (escucharUnaVez de Palabra Secreta y dcVoz de Rosco/Duelo). Mientras haya alguno hablando, la música de la tele baja y se pausa; al terminar sigue desde donde estaba. Por seguridad, un "mic on" vence a los 20 s.
- Dónde: tele.js (micTele en recibir; intervalo de música con musPausada/fundir; escucharUnaVez y dcVoz mandan "mic").

### 01/11/2026 — Tele: música de juego en cada juego (menos Rosco y Duelo) + ruleta del Ahorcado que se entiende
- Qué: (1) Gonzalo: "sin ser el Rosco, que los demás tengan su música de juego en la tele". La tele pone en loop la música de siempre de cada juego (assets/audio/<juego>-musica.mp3; ¿Quién soy?, Mímica y ¿Qué número soy? usan musica-bonus.mp3), a volumen bajo (0,2) para no tapar el micrófono de los celulares, con fundido. Se calla mientras Giro presenta, en el podio y en el menú. Rosco y Duelo de Conocimiento (se juegan hablando) quedan sin música. (2) Auditoría de la ruleta del Ahorcado en la tele: giraba pero no se sabía qué categoría salía. Ahora tiene flecha ▼ arriba; al frenar la elegida queda bajo la flecha, brilla y aparece su nombre en una píldora de su color. El giro dura 3 s (antes 1,8 s) para que se lea.
- Dónde: tele.js (MUSICA_TELE + intervalo en iniciarTele; juegoAhorcado: pintar del giro y nueva()), tele.css (.tl-ruleta-wrap, .tl-ruleta-flecha, .tl-rc-elegida, .tl-rc-nombre).

### 01/11/2026 — Ahorcado: 16 categorías nuevas (22 en total, 475 palabras)
- Qué: Gonzalo: "más categorías, muchas más". Nuevas: Animales, La casa, Escuela, Música, Playa, Viajes, Oficios, Naturaleza, Ropa, Deportes, Cuerpo humano, Tecnología, Cine y tele, Historia, Países, Herramientas (248 palabras). Se armaron con listas candidatas filtradas contra todos los juegos de respuesta única (auditoría en 0 errores). Las 6 con dibujo en assets/cien/c_<id>.webp lo usan; las demás muestran su emoji. Como son muchas, la ruleta del celular muestra 8 por vez (la de la palabra + 7 al azar) y la de la tele 6.
- Dónde: ahorcado-rioplatense-datos.js (v3), ahorcado-rioplatense.js (v16: CON_ARTE, RUEDA/armarRueda), tele.js (ruleta de 6), extensiones.css (.ah-ico-emoji, v151), AUDITORIA_PALABRAS.md.

### 01/11/2026 — Sopa Fugaz en la tele: +20 s en cada nivel
- Qué: Gonzalo: "agregale 20 segundos más". El tiempo de cada nivel es el de antes + 20 s.
- Dónde: tele.js (juegoSopa, nueva(): restante).

### 01/11/2026 — Sopa Fugaz en la tele: 50 niveles y se guarda el nivel
- Qué: Gonzalo: "más de 50 niveles". Los niveles se generan con nivelCfg(k), k=1..50: tablero 10→14, palabras 6→12, direcciones (1–2 derecho/abajo, 3–4 + diagonal, 5+ las 8), mudanza 14 s→4 s, tiempo cada vez más justo; forma en los niveles 5, 8, 11… (k%3==2), dibujos en 6, 10, 14… (k%4==2) y cada 10 un 🔥 EXPERTO (forma + dibujos + mudanza más rápida). Los temas no se repiten hasta agotarse (66) y las formas rotan. El nivel al que llegaron queda guardado en la tele (localStorage gya_sopa_tele_nivel) y al entrar el del control elige "▶ Seguir en el nivel X" o "⟲ Desde el nivel 1". En el celular del control: "⏭ Saltar nivel", "🏁 Terminar y ver podio" (el podio dice hasta qué nivel llegaron) y "⟵ Menú".
- Dónde: tele.js (juegoSopa: nivelCfg, nivelGuardado/guardarNivel, sp_terminar; pintarSopa: spDesde).

### 01/11/2026 — Sopa Fugaz en la tele: 10 niveles con formas y dibujos
- Qué: Gonzalo: "más niveles, muchos más, y alguna forma distinta". Antes eran 4 rondas iguales (10×10, 6 palabras, mudanza cada 14 s). Ahora 10 niveles: 1) 10×10, 6 palabras, solo derecha/abajo; 2) 7 palabras + diagonal; 3) 11×11; 4) 12×12, 8 palabras, 8 direcciones; 5) tablero con forma (14×14 con máscara de SOPA_FORMAS: corazón, mate, sol, mapa de Uruguay, pelota, estrella; usa el tema de la forma si está libre); 6) palabras con dibujo (SOPA_DIBUJOS: en la lista se ve el emoji y hay que buscar la palabra; se elige el tema con más dibujos, mitad con dibujo); 7) forma; 8) 13×13, 10 palabras con dibujo; 9) forma + dibujos; 10) 🔥 EXPERTO: forma + dibujos, 11 palabras, mudanza cada 5 s. La mudanza va de 14 s a 5 s (modo giratoria) y el tiempo se achica. Cada nivel usa un tema distinto. Entre niveles la tele anuncia el que viene. Las casillas fuera de la forma van como "." en la grilla (no se pueden tocar).
- Dónde: tele.js (juegoSopa: NIV, elegirTema, armarGrilla con máscara; pintarSopa del celular), tele.css (.tl-sp-vacia, .tl-sp-extra, .tl-sf-dib).

### 01/11/2026 — Ruleta en la tele: carga más rápida ("anda medio trancado")
- Qué (auditoría de la carga): (1) La tele anfitriona probaba los servidores de a uno (7 s de espera por cada uno que no respondía): ahora prueba los 4 a la vez y se queda con el primero que conecta (los celulares siguen yendo directo a ese por el primer dígito del código). (2) Al abrir la Sala TV se bajaban ~10 MB / 226 archivos: 14 imágenes de capas ocultas (expansión, mundo Durazno, promo de eventos, tutorial, carteles de la Sala TV) pasaron a loading="lazy" y el fondo de la Sala TV ya no baja dos veces splash-tv.webp → ~7,5 MB. (3) Esperas más cortas: la tele salta a la Ruleta a los 0,4 s (antes 1,5 s), avisa el código cada 0,3 s (antes 1 s) y la partida arranca 1,2 s después de que entran todos (antes 2 s). No hay videos corriendo de fondo durante la partida (revisado).
- Dónde: index.html (conectar: carrera de servidores para tvhost; img lazy; tvAutoArrancar), tele.js (salto a la Ruleta, avisarRuleta).

### 01/11/2026 — La Ruleta desde Juegos en la tele: el celular ya no muestra código ni nombre
- Qué: Gonzalo: "no entiendo por qué me hacés poner pin, nombre… que sea jugar solo o de a dos". (1) Mientras la tele abre la Ruleta, el celular muestra "🎡 Abriendo la Ruleta… tu celular entra solo" con ruedita (antes decía "poné el código nuevo" con un botón a tv.html); el botón de respaldo "¿No entra? Tocá acá" aparece recién a los 40 s. (2) Al pasar a la Sala TV (index.html?tv=…&tvauto=1) el celular tapa la pantalla de nombre/código con "Entrando a la Ruleta… no tenés que hacer nada" hasta que aparece el control (y "✅ Ya estás adentro" cuando la tele lo anota). Si no hay nombre usa el del perfil o "Jugador". (3) En la tele, la Sala TV abierta desde Juegos en la tele dice "los celulares entran solos y la partida arranca sola" y el código queda chiquito y tenue.
- Dónde: tele.js (pantalla "ruleta" del celular), tele.css (.tl-ruleta-espera), index.html (#tvAutoCapa, recibirTVGuest, crearSalaTV con tv-desde-tele).

### 01/11/2026 — Rosco jugando solo: también "Fue ruido / Lo dije bien / Seguir"
- Qué: Gonzalo: "lo de fue ruido y apelar no aparece cuando juego solo; por ruido no podía jugarlo bien". (1) Tele, Rosco de a 1: al errar aparece el mismo cartel que de a dos (⏸️ Rosco en pausa · el celular ofrece 🔊 Fue ruido: volver a preguntar / ⚖️ Lo dije bien: apelar / No, seguir; 12 s y sigue solo). Solo no hay votación: se acepta directo. La palabra correcta ("Era …") se muestra recién al seguir. (2) Rosco del celular jugando con voz (vozG, no en duelo online): si el micrófono oye algo equivocado, se frena el reloj y sale un cartel con las mismas 3 opciones; "Fue ruido" vuelve a leer la misma pista, "Lo dije bien" la cuenta como acierto (+100), "Seguir" la deja como error y muestra la palabra.
- Dónde: tele.js (responder: revision también sin DOS; flash sin "Era" durante la revisión; rev.solo), rosco-rioplatense.js (revisarErrorVozG, fase "revision").

### 01/11/2026 — Puzzle: cartel final "¡Puzzle completo!" sin scroll (tele y celular)
- Qué: Gonzalo (foto de la tele): el final quedaba cortado abajo. En la tele ahora es horizontal: foto armada a la izquierda (hasta 78% del alto) y trofeo + título + tiempo a la derecha, todo entra. En el celular la foto se achica según el alto de la pantalla para que entren título, foto, texto y los botones sin scroll (probado en 360×640).
- Dónde: puzzle.html (CSS de #win; iframes de la tele v=53 en tele.js).

### 01/11/2026 — Rosco en iPhone: ya no queda en negro esperando las imágenes de Giro
- Qué: (1) las imágenes de Giro que usaba el Rosco estaban en PNG pesados (el estudio 1,6 MB, las poses de espera hasta 1,8 MB): pasaron a WebP (161 KB y ~80 KB). Los PNG quedan en el repo sin usar. (2) Antes de la apertura se esperan sus imágenes (máx. 3 s) con un cartel "Cargando el estudio…" (logo + ruedita, fondo violeta) en vez de pantalla negra; durante la apertura se precargan las de la presentación y el estudio del juego. (3) La apertura ya no arranca 1,3 s en negro: fondo azul de estudio y el estudio aparece a los 0,25 s. La cortina del Rosco mientras carga también es violeta, no negra.
- Dónde: giro-rosco-piloto.js (precargar, esperarImagenes, mostrarInicio; .png → .webp), giro-rosco-piloto.css (.grp-cargando, tiempos de la apertura), rosco-rioplatense.js (cortina, versiones v41/v23), tele.js (poses .webp).

### 31/10/2026 — La Ruleta desde Juegos en la tele: sin carteles y se puede jugar de a 1
- Qué: cuando la Sala TV la abre la tele (index.html?tvhost=1&avisar=…), ya no aparece el cartel de bienvenida ni el anuncio/ruleta de sorteo ni "¡Ya tenemos jugador!". Alcanza con 1 jugador (antes mínimo 2). La tele avisa cuántos jugadores tiene (&jug=N) y la partida arranca sola 2 s después de que llegan todos los celulares (si falta alguno, a los 20 s con los que están). Arranca uno al azar. Con 1 jugador el final dice "X terminó con $… · N rondas ganadas". La Sala TV de siempre (entrando por su botón) sigue igual.
- Dónde: index.html (TV_DESDE_TELE, TV_ESPERADOS, tvAutoArrancar, tvArrancarYa, renderTVLobby, crearSalaTV, resumen del final), tele.js (manda &jug=).

### 31/10/2026 — Memoria en Giro (tele): Nivel Experto y cartas que se apagan
- Qué: 5 niveles. Nuevo nivel 5 "🔥 NIVEL EXPERTO": 17 pares + 2 bombas (6x6), 3 s para memorizar, gira con cada fallo, cartas parecidas, 10 s por turno. "Cartas que se apagan": desde el nivel 3 la 1ª carta que destapás se vuelve a tapar (nivel 3: 2 s, nivel 4: 1,5 s, experto: 1 s) y queda marcada con 💡; la 2ª se elige de memoria. Además, las dos cartas de un fallo se ven cada vez menos (1,5 s → 0,7 s).
- Dónde: tele.js (juegoMemoria: NIV con ver/ap/experto, apagada/apT; pintarMemoria marca .tl-mgc-sel), tele.css (.tl-mg-sel, .tl-mgc-sel).

### 31/10/2026 — Memoria en Giro (tele): carta bomba 💣
- Qué: desde el nivel 2 hay 2 bombas sueltas en el tablero (nivel 2: 9 pares + 2 bombas en 5x4; nivel 3: 11 + 2 en 6x4; nivel 4: 14 + 2 en 6x5). El que da vuelta una bomba pierde un par (vuelve tapado al tablero, se puede volver a encontrar) y pasa el turno; cuenta como fallo. En la tele: explosión 💥 "¡BOMBA!", tablero que tiembla y sonido de explosión (SND.boom, hecho con WebAudio). La bomba queda destapada en rojo.
- Dónde: tele.js (juegoMemoria: explotar(), NIV con b:2; SND.boom), tele.css (.tl-mg-boom, .tl-mg-explota, .tl-mg-temblor).

### 31/10/2026 — Memoria en Giro (tele) por niveles, cada vez más difícil
- Qué: 4 niveles. Nivel 1: 8 pares (4x4), 5 s para memorizar, gira cada 3 fallos. Nivel 2: 10 pares (5x4), 4,5 s. Nivel 3: 12 pares (6x4), 4 s, gira cada 2 fallos y cartas parecidas (corazones de colores, manzanas, perro/lobo, gato/tigre, lunas). Nivel 4: 15 pares (6x5), 3,5 s, cartas parecidas y 12 s por turno (si no, pierde el turno). Entre niveles, cartel grande "NIVEL X de 4". Los pares se suman y gana el que más tiene al final.
- Dónde: tele.js (juegoMemoria, pintarMemoria), tele.css (.tl-mg-nivel, .tl-mg-reloj, cartas con tamaño --tam).

### 31/10/2026 — Voces de Giro para Sopa Fugaz, Palabra Secreta, Memoria en Giro, Rueda de Letras y Puzzle (tele)
- Qué: Gonzalo grabó en ElevenLabs las 5 presentaciones en un solo audio (voz Cesar Rodriguez); se cortó en los silencios y quedaron giro-intro-sopa/palabra/memoria/rueda/puzzle.mp3 (el de puzzle se reemplazó por el texto nuevo del puzzle espejo).
- Dónde: presentacion-y-locucion-extensiones/Giro/voz/tele/.

### 31/10/2026 — Puzzle vuelve a la tele: se arma en el cel y la tele lo copia en vivo
- Qué: en Sala TV, el del control arma el Puzzle de siempre en su celular (puzzle.html?espejo=1, a pantalla completa) y cada movimiento se ve igual en la tele (puzzle.html?tvpuzzle=1&ver=1, solo mirar). Los demás celulares dicen "mirá la tele". Al terminar, festejo en la tele.
- Dónde: tele.js (juegoPzEspejo, pintarPzEspejo), tele.css (.tl-pze), puzzle.html (ES_ESPEJO / ES_VER; en espejo se oculta "Armar con un amigo").
- Ojo: el Puzzle viejo por cursor (juegoPuzzle) queda en el código sin usar.

```text
Fecha: 04-05/10/2026 (sesión Claude Code, PRs #825–#843)
Pedido de Gonzalo: mejorar juegos de previa.
Cambios confirmados (mergeados en main):
- Mímica (#825–#827): diseño de teatro, equipos con color, metas 10/20/30, dificultades Fácil/Media/Difícil
  (MIMICA_FRASES / MIMICA_MEDIA / MIMICA_DIFICIL en mimica-datos.js) elegidas en el menú; frases al azar.
  Difícil = cosas concretas que se adivinan pero cuesta actuar (Gonzalo rechazó situaciones largas/abstractas).
- Canta la Canción (#828–#836): se canta hasta el final o "Terminé"; jurado vota 👍/👎 (mayoría, empate vale);
  se graba el canto para "Escuchar de nuevo". Se probó voz a texto (SpeechRecognition y Whisper en el
  navegador) y se descartó: en Android grabación y reconocimiento no comparten el micrófono y Whisper tiny
  entendía mal el canto. Decisión de Gonzalo: solo audio.
- Tutti Frutti: partida termina en la 3ª ronda sin "ronda más" (#837); música assets/audio/tutti-frutti-musica.mp3
  (Denis Pavlov Music, Pixabay) mientras se escribe (#840); Wikipedia con control de tipo para marca, famoso,
  película, animal, comida, color y profesión + apellidos raros (#841); objeción: el autor elige "Sí, no vale" o
  "No, la defiendo" (defendida necesita mayoría de TODOS para anularse; botón "👍 Acepto") (#842);
  chat de la sala fuera de la ronda (#843).
- ¿Quién soy? (#838–#839): 1 toque = acerté, 2 toques = paso; tiempos 30/40/50 s.
Comprobación: Playwright con MQTT/micrófono/Wikipedia simulados; auditor de palabras 0 errores.
Pendiente o limitación: validación de Wikipedia no probada contra la Wikipedia real (sin acceso desde el entorno).
```

```text
Guardado sin publicar (Gonzalo: "dejalo guardado en git para después, no lo publiques")
Rama: claude/guardado-cadena-trabalenguas
Contenido: dos juegos de previa terminados — Memoria en cadena (memoria-cadena.js) y Trabalenguas contra reloj
(trabalenguas.js + trabalenguas-datos.js, con grabación y jurado). Memoria en cadena probado; Trabalenguas sin probar.
Publicar solo si Gonzalo lo pide.
```

```text
Aprendizajes de trabajo
- Los scripts de Playwright deben guardar capturas con ruta absoluta en el scratchpad: con ruta relativa
  quedaban en la raíz del repo y se colaron en commits (se borraron en #836 y #840).
- Gonzalo no quiere insignias "Nuevo" en el lobby.
- Juegos de un solo celular: sin sonido al pasar; sonido de error (sonidoErrorExt) solo cuando hace falta.
```

```text
Fecha: 07/10/2026
Pedido de Gonzalo: archivo para la API key de Ideogram (generar imágenes desde Python en su PC).
Archivos: .env.example (plantilla sin key) y .gitignore (agrega .env).
Decisión: la key real va solo en ".env" en la PC de Gonzalo; nunca en el repo ni en el juego (GitHub Pages es público).
```

```text
Fecha: 07/10/2026
Pedido de Gonzalo: completar las colecciones de Argentina que faltaban, mismo sistema que Uruguay (4 por ciudad).
Cambios: 11 colecciones nuevas en COLECCIONES (la-plata, rosario, jujuy, ushuaia, puerto-madryn, villa-carlos-paz,
posadas, santa-fe, purmamarca, san-miguel-de-tucuman, corrientes). Temas = los 4 sellos del pasaporte de cada ciudad
(como Buenos Aires). Imágenes generadas con la API de Ideogram v3 (generate-transparent, QUALITY, prompt de
assets/collectibles/PROMPT-argentina.md + 3 coleccionables existentes como style_reference), recortadas a 700x700 webp.
Gonzalo aprobó el estilo ("seguí así"), aunque es más limpio que el de ChatGPT.
Ideogram: key como "secreto de red" del entorno (header Api-Key para api.ideogram.ai) y dominio ideogram.ai permitido
para bajar las imágenes. Nunca en el repo.
Actualización (mismo día, +3 USD de saldo, modo DEFAULT ≈ 6 centavos por imagen; QUALITY ≈ 9-10 centavos):
se completaron Puerto Iguazú, Gualeguaychú y San Martín de los Andes (14 colecciones de Argentina nuevas en total,
todas las ciudades del mapa argentino tienen colección); se rehicieron rosario/parana, rosario/puente,
puerto-madryn/muelle y ushuaia/tren (nevado, Gonzalo lo aprobó aunque la base no es dorada).
Limitación: varias tienen letras inventadas grabadas en el borde dorado; el muelle de Madryn sigue con un pie raro.
Avisar el costo a Gonzalo antes de generar en lote.
```

```text
Fecha: 07/10/2026
Pedido de Gonzalo: Tutti Frutti "Jugar online" contra bots, como el Jugar online de la rueda.
Cambios: botón "🌐 Jugar online" en tutti-frutti.js. Simula una sala sin red (on.bots=true, on.cli=null):
matchmaking falso con NOMBRES_ONLINE/AVATARES_* de index.html, 2 o 3 bots con habilidad (completa cada
categoría con prob .75-.97) y velocidad (cuándo canta BASTA). Palabras: TUTTI_LISTAS y TUTTI_BOTS (nuevo, en
tutti-frutti-datos.js: famoso, marca, película, cosa). Al cortar, cada bot entrega lo que llegó a escribir;
6% de error de tipeo. Contra bots alcanza el voto del jugador para anular (necesarios()=1); chat oculto.
Comprobación: Playwright, 3 rondas + final, BASTA de un bot y corte por tiempo, sin errores.
```

```text
Fecha: 07/10/2026 — Tutti Frutti online: popup con 3 tipos de rivales (MODOS_BOT): Normal 8-12 s por
categoría, Difícil 5-7 s, Persona mayor 15-25 s (nombres de BOT_MAYORES). +40% en categorías difíciles
(Famoso, Marca, Película, Cosa, Profesión) y letras U/I/J/V. Cada bot escribe categoría por categoría; al cortar
entrega solo las que terminó. Error de tipeo 5% y solo en palabras de más de 6 letras.
```

```text
Fecha: 07/10/2026 — Tutti Frutti: "ver error" sugería cualquier cosa en Marca/Famoso/Película (tomaba el primer
resultado de Wikipedia: Rebook → "Somos calentura"). Ahora sugiere de listas propias (TUTTI_MARCAS nuevo, ~170
marcas, y TUTTI_BOTS) y de Wikipedia solo si el título se parece de verdad (misma distancia fonética que el resto).
TUTTI_MARCAS también acepta directo en Marca.
```

```text
Fecha: 08/10/2026 — Tutti Frutti, correcciones por partida real: (1) el cartel amarillo (mostrarToast) con texto
largo quedaba asomado arriba para siempre (top:-120px fijo); ahora se esconde con translate(-50%,-100% - 50px).
(2) ⚠️ salvada con ✔ se ve en verde "salvada con ✔" (clase tf-salvada; antes seguía ⚠️ aunque sumaba).
(3) +~235 marcas en TUTTI_MARCAS (Panavox, Enxuta, OCA, Columbia, supermercados, bancos, bebidas uruguayas…).
(4) Película/Famoso: plurales sueltos no hacen perder ("Domingos en familia"); nombre y apellido con página de
desambiguación de personas vale ("Carlos Núñez"). (5) "ver error" ya no sugiere algo de otra categoría
(todo terreno → Todoterreno era un auto). Wikipedia no se pudo probar desde la nube (bloqueada).
```

```text
Fecha: 08/10/2026 — Tutti Frutti: las ✓/⚠️ las calcula el anfitrión; si su celular tenía la versión vieja,
marcas uruguayas nuevas (Enxuta, Columbia, Sisi) salían ⚠️ igual. Ahora cada celular, al recibir el resultado,
pasa a ✓ lo que está en sus listas propias (reforzarMarcas/enListaPropia). +~90 marcas uruguayas más.
```

```text
Fecha: 08/10/2026 — Tutti Frutti: TUTTI_PELICULAS nuevo (~250 películas/series, incluye ET, rioplatenses) que vale
directo en "Película o serie" y se usa para sugerir. OCA e Indian ya valen como Marca (desde #853).
```

```text
Fecha: 08/10/2026 — Tutti Frutti: Wikipedia se buscaba con la palabra sin ñ ni tildes ("carlos nunez") y el
buscador no encontraba "Carlos Núñez". Ahora busca con lo escrito tal cual (q en enWikiTipo/enWikipedia/
apellidoEnWiki). TUTTI_FAMOSOS nuevo (~300, muchos uruguayos; vale también el apellido solo) acepta directo.
```

```text
Fecha: 08/10/2026 — Tutti Frutti: iPlace agregada a TUTTI_MARCAS.
```

```text
Fecha: 08/10/2026 — Tutti Frutti: ~100 marcas más sacadas del listado de empresas uruguayas (MEF, SGA 2024) que pasó Gonzalo (Acodike, Mosca, Cementos Artigas, Fanapel, Geocom, Perceli, Sadia, Saceem…).
```

```text
Fecha: 08/10/2026 — Tutti Frutti: +169 jugadores de la selección uruguaya en TUTTI_FAMOSOS (lista que pasó Gonzalo, por partidos jugados).
```

```text
Fecha: 08/10/2026 — Tutti Frutti, Famoso: se probó exigir nombre y apellido para apellidos comunes (#860/#861) y Gonzalo pidió volver atrás: cualquier apellido de un famoso vale solo (González, Rodríguez…). (Corrección: era un malentendido, quedó como en #861).
```

```text
Fecha: 08/10/2026 — Tutti Frutti, regla FINAL confirmada por Gonzalo: en Famoso los apellidos comunes (COMUNES) van con nombre y apellido ("González" solo no, "Brian Rodríguez" sí); Suárez solo vale (Luis Suárez); apellidos raros solos valen (Cavani). En la categoría Apellido valen todos.
```

```text
Fecha: 08/10/2026 — Tutti Frutti con bots: Difícil era lento (con letra difícil cantaban BASTA a los ~64 s y una persona rápida les ganaba sola). Ahora Difícil 3-4,5 s por categoría, Normal 6-9 s, extra por categoría/letra difícil 25% (antes 40%): BASTA ~25-35 s. Los bots responden Famoso/Marca/Película también desde TUTTI_FAMOSOS/MARCAS/PELICULAS (más variedad).
```

```text
Fecha: 08/10/2026 — Tutti Frutti: sumador de puntos en las ⚠️ dudosas (− 0 +, de 5 en 5 hasta 20) en lugar del ✔. Lo usan los demás jugadores (contra bots, vos en todas, incluida la tuya). Mensaje {t:"extra"}; on.extra[a|i] pisa los puntos de esa casilla y la pinta en verde "vale". Pedido de Gonzalo "hasta que solucionemos todas las palabras".
```

```text
Fecha: 08/10/2026 — Tutti Frutti: historial de palabras en amarillo. El anfitrión anota cada ⚠️ de jugadores (no bots) en Supabase gya_ranking grupo "tutti_dudas" (apodo "Categoría|palabra", estado_juego {cat,palabra,veces,jugador,ultima}). Gonzalo lo ve en Más → Pruebas → "Tutti Frutti · palabras en amarillo" (TuttiFrutti.verDudas) con botón Copiar lista. Probado con Supabase simulado; falta confirmar con el real.
```

```text
Fecha: 08/10/2026 — Tutti Frutti: +310 animales en TUTTI_LISTAS.animal (ahora ~560). La página a-z-animals.com que pasó Gonzalo no se pudo abrir desde la nube y está en inglés: se armó la lista en español.
```

```text
Fecha: 08/10/2026 — Tutti Frutti: los 194 países que pasó Gonzalo + nombres comunes (Holanda, Inglaterra, Sudáfrica, Qatar, Myanmar…) en lugar (+62 nuevos). +99 colores (Wikipedia "Anexo:Colores" no se pudo abrir desde la nube; se cargaron de memoria). Colores ~220.
```

```text
Fecha: 08/10/2026 — Tutti Frutti: una ⚠️ con puntos del sumador (extra>0) cuenta como respondida para los demás en puntosRonda (antes el rival seguía con 20 "único"). Palabras del historial aprobadas por Gonzalo: Jaguar, Sussex (servilletas), Nappo (electrodomésticos UY), isla de las tentaciones, inspector de tránsito. Propuesto y no confirmado: ignorar letra suelta al final ("Indian a").
```

```text
Fecha: 09/10/2026 — Tutti Frutti: categorías elegidas en verde con ✓ y las no elegidas apagadas (punteadas). Antes era al revés (amarillo = elegida, verde = no) y confundía.
```

```text
Fecha: 09/10/2026 — Tutti Frutti: NORM ignora apóstrofos ("Greys Anatomy" = "Grey's Anatomy"). Agregadas: Trapiche, H y M/HyM (marcas), Grey's Anatomy / Anatomía de Grey (series).
```

```text
Fecha: 09/10/2026 — Tutti Frutti: +252 famosos (actores 1-250 de la lista IMDb que pasó Gonzalo, quedan 251-1000) y +220 películas/series (las de esos actores, títulos en español).
```

```text
Fecha: 09/10/2026 — Tutti Frutti: +252 famosos (IMDb 251-500) y +222 películas/series. Quedan IMDb 501-1000.
```

```text
Fecha: 09/10/2026 — Tutti Frutti: +257 famosos (IMDb 501-750) y +186 películas/series. Quedan IMDb 751-1000.
```

```text
Fecha: 09/10/2026 — Tutti Frutti: +254 famosos (IMDb 751-1000, lista completa) y +144 películas/series. Totales: ~1440 famosos, ~1000 películas/series.
```

```text
Fecha: 09/10/2026 — Tutti Frutti: el historial de palabras en amarillo oculta las que ya están en las listas propias (enListaPropia), así no quedan las viejas ya corregidas (ej. Bruce Willis).
```

```text
Fecha: 09/10/2026 — Tutti Frutti: en Nombre y País o ciudad, Wikipedia ya no acepta cualquier página con ese título ("González" pasaba como nombre, "Mesa" también). Ahora usa enWikiTipo con TIPOS.nombre (nombre propio/de pila) y TIPOS.lugar (ciudad, país, departamento…). Un apellido de la lista no vale como Nombre (salvo que esté también en la lista de nombres).
```

```text
Fecha: 09/10/2026 — Tutti Frutti: lista de los ~357 apellidos más comunes de Uruguay (apellidos.de, pasada por Gonzalo). +51 apellidos nuevos en la lista (todos valen en Apellido) y +248 en COMUNES (en Famoso solos valen 0, van con nombre y apellido). Excepciones que valen solas en Famoso por ser de un famoso conocido: Suárez, Artigas, Tabárez, Sanguinetti, Quiroga, Bentancur, Páez, Iglesias, Abreu. Miranda, Amaro, Severo, Beltrán, Nieves y Aparicio se agregaron también a nombres para que sigan valiendo en Nombre.
```

```text
Fecha: 09/10/2026 — Tutti Frutti: Fruta o verdura pasó de 150 a ~468 (+318). Base: lista libre dariusk/corpora (foods/fruits y vegetables, en inglés) traducida, más nombres rioplatenses y de otros países (frutilla/fresa, palta/aguacate, choclo/maíz, chaucha/ejote, zapallito, butiá, arazá, mburucuyá, etc.).
```

```text
Fecha: 09/10/2026 — Tutti Frutti: País o ciudad pasó de ~508 a ~2800 (+2300). Uruguay: localidades del INE (censo 2011, data loc_agr_ine del paquete R geouy, RichDeto/geouy). Argentina: zokeber/argentina-json (MIT, ~2100 localidades + provincias, se descartaron las abreviadas con punto). Las que no estén siguen yendo a Wikipedia con control de tipo.
```

```text
Fecha: 09/10/2026 — Tutti Frutti: Comida pasó de ~262 a ~1184 (+930): platos rioplatenses, de Latinoamérica y del mundo, postres, panadería, fiambres, quesos, salsas y golosinas. Regla de Gonzalo: las BEBIDAS NO valen en Comida (se sacaron jugo, té, café, mate, leche, licuado, etc. de la lista y "bebida" del control de tipo de Wikipedia).
```

```text
Fecha: 09/10/2026 — Tutti Frutti: Profesión pasó de ~311 a ~939 (+628): oficios, especialidades médicas, ingenierías, artes, deportes, oficios rioplatenses (canillita, calesitero, payador, murguista, cuidacoches, colectivero) y nuevos (influencer, streamer, community manager). El femenino se acepta solo (abogada → abogado).
```

```text
Fecha: 09/10/2026 — Tutti Frutti: Marca acepta M&M's (m&m, mym, m y m, mms). Famoso: "Mirta" sola NO vale (Gonzalo), tiene que ser "Mirtha Legrand" (también "Mirta Legrand").
```

```text
Fecha: 09/10/2026 — Tutti Frutti: Marca acepta MAC (maquillaje; también "M.A.C" y "Mac Cosmetics").
```

```text
Fecha: 09/10/2026 — Social: cada jugador muestra "🎮 Último juego: <juego> · hace X". anotarUltimoJuego(nombre) guarda gya_ultimo_juego {n,t} en localStorage (viaja solo en el respaldo estado_juego a Supabase). Se anota al abrir cualquier extensión (Extensiones.abrirJuego, incluye invitaciones de Tutti y duelos), al arrancar una partida de la rueda ("Girá y Adiviná", "Girá y Adiviná con amigos", "Sala TV") y al unirse como invitado.
```

```text
Fecha: 10/10/2026 — Social: Gonzalo reportó que gente que se registró hoy no aparecía. Supabase devuelve máximo 1000 filas por pedido y Social pedía todo de una (ordenado por apodo), así que los que quedaban después en orden alfabético no salían (las filas viejas "Jugador N" ocupan lugar aunque se filtren). usrTraerFilas() ahora trae de a 1000 con .range() y pide solo las claves que usa Social (estado_juego->localStorage->>clave, mucho más liviano); si esa consulta falla, vuelve a select("*") paginado. Debajo de la lista se muestra "N jugadores". Recordatorio: solo aparecen quienes completaron perfil (nombre propio, avatar y país Uruguay/Argentina).
```

```text
Fecha: 10/10/2026 — Social: 5 personas se registraron (solo jugaron extensiones) y no aparecían. Registrarse ya alcanza (guardarPerfil → empujarUsuario), no hace falta jugar; no se pudo ver la base desde acá. Diagnóstico agregado: empujarUsuario guarda el resultado en usrSyncEstado (antes tragaba el error). Al abrir Social, si el jugador tiene perfil y no se ve en la lista, se vuelve a registrar y recarga una vez; si sigue sin aparecer muestra "⚠️ Vos todavía no aparecés: <motivo>. Mandale esta captura a Gonzalo." PENDIENTE: ver la captura de alguno de ellos.
```

```text
Fecha: 10/10/2026 — Social: (1) los nombres iguales escritos con otra forma de tilde o espacios de más ("Gastón G" dos veces) cuentan como uno solo (dedupe con normalize NFC + espacios). (2) Gonzalo ve una ✕ al lado de "Invitar": pide confirmación y saca a esa persona SOLO de Social (fila en gya_ranking grupo "social_ocultos" con el apodo exacto; no se borra nada de su cuenta). Para volver a mostrar a alguien, borrar esa fila en Supabase (pedírmelo). El panel "Registros con problemas" quedó guardado en el historial de la rama (commit 7c32844, revertido), sin publicar.
```

```text
Fecha: 10/10/2026 — Social ✕: los sacados volvían a aparecer porque la fila de social_ocultos se mandaba sin monedas_totales/ciudades_ganadas/mejor_racha/logros (la tabla los exige) y el error se tragaba. Ahora manda esos campos en 0 (como tutti_dudas) y, si falla, muestra el motivo en vez de sacarlo solo de la pantalla.
```

```text
Fecha: 11/10/2026 — Social: "Pato" se registró y no aparecía (otra vez gente nueva que no figura). (1) empujarUsuario reintenta cada 5 s (hasta 2 min) si la librería de Supabase todavía no cargó al registrarse (antes se perdía el registro). (2) Publicado el panel Más → Pruebas → "👥 Registros con problemas (Social)" (solo Gonzalo): muestra quién no pudo entrar a Social y el motivo (filas grupo "registro_fallas", con los campos obligatorios en 0) y los últimos 15 conectados con el nombre exacto guardado.
```

```text
Fecha: 11/10/2026 — Tutti Frutti: palabras en amarillo aprobadas por Gonzalo: Apellido Ubillo; Marca Ues, Fixed, Ernex; Famoso Nicky Nicole; Película o serie Cazador/El cazador, Visión nocturna, Solo tú y yo, Un país lejano, Ultratumba; Cosa Sorete, Ukelele. Nueva lista window.TUTTI_COSAS (cosas aprobadas que el diccionario no trae; los bots no las usan). Las demás del historial de ese día quedaron rechazadas.
```

```text
Fecha: 11/10/2026 — Tutti Frutti: Comida + nata, natto/nato, nacatamal (lista de comidas con N que pasó Gonzalo; el resto ya estaba).
```

```text
Fecha: 11/10/2026 — Tutti Frutti: corregir respuestas. Debajo de "Después / Siguiente" aparecen las respuestas ya hechas ("¿Te equivocaste? Tocá para corregir" · Categoría Palabra ✏️); al tocar una vuelve a abrir esa categoría para editarla (lo que se estaba escribiendo queda guardado como con "Después"). Al completar la última categoría sigue cantando BASTA solo. Pendientes que Gonzalo todavía no confirmó: castigo por salir de la app durante la ronda (0 puntos + aviso "salió del juego", margen ~3 s) e ignorar una letra suelta al final ("Gladiador ñ").
```

```text
Fecha: 11/10/2026 — Tutti Frutti: Gonzalo no quiso la lista de respuestas tocables debajo (se sacó). En su lugar, botón "⟵ Anterior" (junto a Después / Siguiente): vuelve a la última categoría confirmada para corregirla (on.hist guarda el orden); al confirmar con Siguiente sigue con la que estaba escribiendo (lo escrito queda guardado). Anterior queda apagado si todavía no confirmó ninguna.
```

```text
Fecha: 11/10/2026 — Tutti Frutti: Gonzalo vio letras repetidas en la revancha. En el código la revancha de la misma sala ya no repetía (on.usadas), pero se perdía si la sala se volvía a crear o la app se recargaba. Ahora el anfitrión guarda las letras salidas en localStorage (gya_tf_letras_usadas) y no se repiten entre partidas/salas hasta que salieron las 20; ahí se reinicia.
```

```text
Fecha: 11/10/2026 — Tutti Frutti: debajo de los puntos de cada ronda y del ganador se muestra "🔤 Ya salieron: A · M · G" (las letras del ciclo, no se repiten hasta que salgan las 20). El anfitrión manda on.usadas en el mensaje "ronda" para que todos vean lo mismo.
```

```text
Fecha: 11/10/2026 — Tutti Frutti: autoaprobación por Gonzalo. Cuando Gonzalo (esGonzalo) sube puntos con el sumador a una palabra en amarillo, queda aprobada para siempre y para todos: fila en gya_ranking grupo "tutti_aprobadas" (apodo "Categoría|palabra normalizada"), cache en localStorage gya_tf_aprobadas. Se cargan al abrir el Tutti (cargarAprobadas) y revisar/enListaPropia las aceptan (después del control de apellidos comunes en Famoso). Lo que sumen otros jugadores NO aprueba (solo cuenta en esa partida y queda en el historial).
```

```text
Fecha: 11/10/2026 — Tutti Frutti: botón "🙋 Apelar" en tus propias palabras en amarillo (solo con amigos, no contra bots). Manda {t:"apela"}; a los demás les aparece "X apela su respuesta · ¿Le sumás los puntos?" con "✅ Sí, vale (+10)" (manda extra como el sumador) o "❌ No vale"; queda en el chat. Si el que dice que sí es Gonzalo, además la palabra queda aprobada para siempre (tutti_aprobadas). No se pudo probar con dos celulares reales desde el entorno (MQTT bloqueado): probado el dibujo y el código.
```

```text
Fecha: 11/10/2026 — Tutti Frutti: el sumador va 0 → 5 → 10 → 20 (y al revés); el 15 no se usa (pasoSuma / PASOS_SUMA). Texto de ayuda: "(5, 10 o 20)".
```

```text
Fecha: 11/10/2026 — Tutti Frutti apelación: con que UNO solo diga "Sí, vale" ya se suman los puntos (como el sumador); a los demás se les cierra el aviso y ven "X ya le sumó los puntos".
```

```text
Fecha: 11/10/2026 — Tutti Frutti (regla de Gonzalo): una apelación aceptada por OTRA persona ("✅ Sí, vale") deja la palabra aprobada para siempre (tutti_aprobadas), sea quien sea el que acepta. El sumador suelto de otros jugadores sigue sin aprobar para siempre (solo Gonzalo).
```

```text
Fecha: 11/10/2026 — Tutti Frutti (regla de Gonzalo): el +/− se sigue viendo en las palabras en amarillo de los demás, pero con amigos SOLO suma si el autor apeló esa palabra (on.apeladas, se marca al recibir "apela"); si no, se ve apagado y avisa "Solo se suma si el que la escribió la apela". Excepciones: Gonzalo puede sumar siempre; contra bots, el jugador suma todo.
```

```text
Fecha: 11/10/2026 — Contra Reloj (Gonzalo jugó online, cada uno con su celular, iPhone y Android mezclados; reloj de arena quieto, la correcta no se ponía verde, la dicha a propósito no se ponía roja):
- Reloj de arena: la arena se mueve con el atributo transform de SVG (antes CSS transform, que en iPhone podía no aplicarse).
- Online: el estado del anfitrión manda su hora (now) y, si a un celular no le llegó la tarjeta de la ronda (mensaje perdido), el reloj arranca igual y pide la tarjeta de nuevo (need_card). Antes quedaba clavado en 30.
- Verde: NUNCA fue automático; lo pone el que describe tocando la palabra. Se agrandó la indicación ("Cuando tu equipo diga una palabra, TOCALA: se pone en VERDE"). Rivales: "tocá ⚠ MARCAR (se pone en rojo)".
- Rojo: el árbitro por voz escucha solo el micrófono del que describe; con la voz online prendida, en Android el micrófono queda ocupado y el árbitro no escucha → ahora lo dice ("ÁRBITRO APAGADO… los rivales marcan a mano").
- Prueba para Gonzalo (Más → Pruebas → "Contra Reloj · prueba con 3 bots"): un celular, vos + Bot Ana vs Bot Beto + Bot Caro; botón para hablar "como el que DESCRIBE" (decir la palabra → ROJO) o "como el que ADIVINA" (→ VERDE). Probado con reconocedor simulado: rojo, verde y reloj OK.
```

```text
Fecha: 11/10/2026 — Contra Reloj online (regla de Gonzalo): todos activan el micrófono, pero durante la ronda solo se transmite el de los jugadores del grupo que juega; los demás quedan cortados ("🔇 Ahora juega otro grupo…") hasta el turno de su grupo. En el lobby y entre turnos, todos hablan. ContraRelojVoz.permitir(v) (track.enabled = !silenciado && permitido).
```

```text
Fecha: 11/10/2026 — Contra Reloj online, verde automático (acordado con Gonzalo): durante la ronda, el celular de cada compañero que adivina ESCUCHA a su dueño (SpeechRecognition) y manda lo que oye al anfitrión ({type:"guess"}); si dice una palabra de la tarjeta, se pone verde sola. Para eso su micrófono se suelta de la llamada durante la ronda (ContraRelojVoz.soltarMic / retomarMic al terminar): el que describe no lo oye, lo ve escrito ("🗣️ Bea dijo: «…» ✓", últimas 4 frases). El que describe sigue pudiendo tocar a mano. Si el celular escuchó por error al que describe, los rivales pueden anular con ⚠ MARCAR también una palabra que ya se puso verde. Rojo sigue siendo por los rivales (⚠ MARCAR). Probado con 4 jugadores simulados (mqtt falso por BroadcastChannel y voz simulada).
```

```text
Fecha: 11/10/2026 — Contra Reloj online: cambiar personas de grupo. El anfitrión ve "⇄ Grupo N" al lado de cada nombre (en la sala de espera y entre turnos, también en la pantalla de juego; nunca en medio de una ronda) y lo pasa al grupo siguiente (moverJugador). Si movía al que iba a describir antes de empezar la ronda, el turno se vuelve a preparar.
```

```text
Fecha: 11/10/2026 — Contra Reloj online: arriba de la jugada, todos ven un cartel con "Grupo N · 🎤 Describe: X · 🙋 Adivina(n): Y" (con "(vos)" en el propio nombre), antes y durante la ronda.
```

```text
Fecha: 11/10/2026 — Tutti Frutti: las categorías se muestran como "Animal / especie" y "Famoso / banda" (las bandas uruguayas como Marka Registrada o Cuarteto de Nos valen en Famoso). Solo cambia el texto que se ve (ETIQ / etiq()); por dentro siguen llamándose "Animal" y "Famoso" para no romper partidas con celulares viejos ni las listas/aprobaciones.
```

```text
Fecha: 11/10/2026 — Tutti Frutti: en Famoso / banda NO valen personajes de ficción (dibujitos, películas, series, historietas, videojuegos): "Correcaminos" pasaba porque Wikipedia lo describe como "personaje" y esa palabra estaba en TIPOS.famoso. Se sacó "personaje" del control y, si la página dice "personaje ficticio / de dibujos animados / de la serie…", no vale como famoso (va en Película o serie). La lista propia de famosos no tiene personajes de ficción (revisado).
```

```text
Fecha: 11/10/2026 — Tutti Frutti: en una partida "apareció la letra y volvió a aparecer". Causa probable: el aviso de ronda llega por varios servidores (MultiBroker: 4 brokers + Supabase) y si uno se atrasa más de 1,5 s no se descarta como duplicado → se volvía a sortear la letra en pantalla y se borraba lo escrito. Ahora un aviso "ronda" con número igual o menor al actual se ignora. Además "Siguiente ronda" y "Revancha" se desactivan al primer toque (evita doble toque).
```

```text
Fecha: 12/10/2026 — Tutti Frutti: Marca + Balenciaga, Burberry, Bershka, Bottega Veneta, Billabong, Benetton, Bentley, Bugatti, Brooks, Birkenstock, BlackBerry (lista con B que pasó Gonzalo; BMW, Bimbo, Burger King, Barbie y BIC ya estaban).
```

```text
Fecha: 12/10/2026 — Tutti Frutti: Marca + Globant, Gartner, Glovo, Guess, Givenchy, Giorgio Armani/Armani, Geox, G-Star, Genesis, GMC, Great Wall, GasGas, Gilera, Grido, Grohe (lista con G de Gonzalo). "Gbarin" no se agregó: no se encontró como marca (preguntar).
```

```text
Fecha: 12/10/2026 — Pantalla de carga con internet lento (una tester de Fiverr mandó captura con el cuadrado del logo vacío y "GIRÁ Y ADIVINÁ"): (1) el logo de la pantalla de carga va dentro del HTML (data URI webp 112 px), ya no espera a bajar icono-192.png; (2) en <head> quedan solo los estilos mínimos de la pantalla de carga y el resto del <style> grande se movió al principio de <body>, después de la pantalla de carga (antes había que bajar ~150 KB de estilos antes de dibujar algo); (3) extensiones.css y sala-tv.css cargan sin bloquear (preload + onload); (4) la barra avanza sola con CSS desde el primer momento; (5) a los 8 s aparece "Cargando… con internet lento puede tardar un poco / Loading… slow connection, please wait". Probado con red simulada a 15 KB/s y en carga normal (inicio y extensiones se ven bien).
```

```text
Fecha: 12/10/2026 — Social / testers: Gonzalo tenía ~11 jugadores nuevos (testers de Fiverr) que no aparecían. Solo aparece quien completó el perfil. Ahora, si alguien abre la app y a los 15 s no tiene perfil, se anota en gya_ranking grupo "sin_perfil" (apodo = id del celular en localStorage "dispositivo_gya"; estado_juego: idioma, Android/iPhone, nombre si lo escribió, fecha). Cuando crea el perfil y se registra bien, ese renglón se borra. En Más → Pruebas → "Registros con problemas / sin perfil" se ve "📱 Abrieron la app sin crear el perfil: N" con la lista.
```

```text
Fecha: 12/10/2026 — Registro en Supabase / Social más firme: (1) supabase-js ahora está guardado en el juego (lib/supabase.min.js, v2.45.4, MIT) y no depende de jsdelivr (si el archivo local falla, prueba jsdelivr); con CDN lento o bloqueado en otro país el registro no llegaba; (2) usuario nuevo que toca "Tutorial" en la bienvenida: primero crea nombre + avatar + país y después arranca el tutorial (antes el perfil se pedía al terminar el tutorial y, si cerraba la app antes, no quedaba registrado); el logro del tutorial se sigue pagando; (3) si el envío a Supabase falla, empujarUsuario reintenta solo cada 20 s (hasta 10 veces). sw.js v258 con lib/supabase.min.js en la caché.
```

```text
Fecha: 12/10/2026 — Social: botón "➕ Agregar jugador a Social" (solo Gonzalo, abajo de la lista). Para testers con perfil completo cuyo celular no llega a Supabase (Hira y Abdullah, Pakistán): Gonzalo escribe el nombre igual que en su celular, elige país y avatar, y se crea su fila en gya_ranking grupo "usuarios" (insert, nunca pisa a alguien que ya existe; estado_juego.agregado_por:"Gonzalo"). Si el celular del jugador algún día conecta, la reemplaza con sus datos reales. El arreglo de fondo (proxy Cloudflare o respaldo por MQTT) sigue pendiente. sw.js v259.
```

```text
Fecha: 12/10/2026 — Registro que no llega a Supabase (Hira y Abdullah, Pakistán, perfil completo): respaldo CIFRADO por los brokers MQTT de las salas, con OK de Gonzalo. El celular de Gonzalo crea la primera vez un par de llaves RSA-OAEP (privada en localStorage "regllave_priv", fuera de gya_/larueda_ para que nunca viaje al respaldo de Supabase) y publica la pública como mensaje guardado en gya-rioplatense/registro/v2/llave. Cada jugador que a los 40 s no confirmó que quedó guardado en Supabase cifra (AES-GCM + RSA) nombre, avatar, país, motivo, Android/iPhone e idioma y lo deja guardado en .../v2/d/<id del celular> (sin nombre en el tema). Al abrir la app o Social, el celular de Gonzalo lo descifra, inserta en grupo "usuarios" a quien falte (nunca pisa; estado_juego.llego_por_respaldo), anota el motivo en "Registros con problemas" y borra el mensaje del broker. Además, botón "➕ Agregar jugador a Social" (solo Gonzalo) para anotar a alguien a mano. Probado con dos celulares simulados (Hira sin Supabase → aparece en Social de Gonzalo, una sola vez). sw.js v260.
```

```text
Fecha: 13/10/2026 — Testers de Nigeria (Victor: Adigun, Daniel, Seun, Gbemi, Lazarus, Kami, Victor) dicen que se registraron y no aparecen; el panel mostraba 10 "(sin nombre)". Arreglos: (1) el respaldo cifrado ahora también sale 40 s después de crear el perfil (antes solo a los 40 s de abrir la app: si tardaba más en registrarse, nunca salía); (2) el renglón "sin perfil" guarda el nombre que esté escribiendo y, al crear el perfil, pasa a decir "✅ ya está en Social" o "❌ <error de Supabase>" antes de intentar borrarse (si el borrado no lo permite el servidor, igual se ve qué pasó). sw.js v261.
```

```text
Fecha: 13/10/2026 — Social (solo Gonzalo): cada jugador muestra desde dónde juega: "📲 App de Play Store" (la TWA abre con referrer android-app://io.github.gvelazcamp.twa; queda anotado en localStorage gya_origen_app y no se pisa después), "🌐 Instalada desde el navegador" (display-mode standalone sin TWA), "🌐 Juega en el navegador" o "❔ Sin dato" (no abrió la versión nueva). Sirve para ver quién cuenta para la prueba cerrada de Google. También viaja en el respaldo cifrado. sw.js v262.
```

```text
Fecha: 13/10/2026 — Rueda de Letras al estilo Words of Wonders (Gonzalo: "no encuentro ninguna palabra, todas van al cajón, no es muy jugable"): (1) las ocultas se arman como crucigrama (armarCruz: la base horizontal y las demás cruzándose; máx. 10×10; se valida que no se formen palabras falsas), cada palabra encontrada destapa sus letras en las cruzadas; (2) botón 💡 Pista: destapa una letra al azar (3 pistas al empezar, guardadas en gya_rueda_de_letras.pistas); si una palabra queda toda destapada cuenta como encontrada sin puntos; (3) cada 3 palabras extra (diccionario o de la lista que no entraron en el crucigrama) = +1 pista; (4) sin reloj en solitario (el duelo 1 vs 1 sigue con reloj y bono de tiempo). Probado: 480 crucigramas generados sin errores. extensiones.css v81, rueda-de-letras.js v12, extensiones.js v39, sw v263.
```

```text
Fecha: 13/10/2026 — Idioma de los menús Español / English (parte 1, para testers de afuera): nuevo i18n.js (cargado primero en <head>). No toca cada pantalla: traduce el texto ya dibujado (nodos de texto y placeholder/title/aria-label, con MutationObserver) buscando la frase exacta en su diccionario EN; los números se reemplazan por # ("🪙 120 monedas" → "# monedas" → "# coins") y los emojis del principio se respetan; también alert/confirm/prompt. Idioma: localStorage gya_idioma; si nunca se eligió, el del celular (es* → español, el resto → inglés). Selector "🌐 Idioma / Language" en ⚙️ Más opciones (cambia y recarga). El cartel de bienvenida (imagen en español) se reemplaza en inglés por una tarjeta HTML con los botones en el mismo lugar; los adornos "Más para disfrutar"/"Pequeños desafíos" se ocultan en inglés. NO se traduce el contenido del juego (frases, dichos, palabras de extensiones, nombres de ciudades/coleccionables) ni #frase ni el chat. Cubre: inicio, perfil, tutorial, carteles diarios, tienda, Social, Más opciones, logros y objetivos. Pendiente parte 2 (mapa, eventos, resto de menús) y parte 3 (menús de extensiones). Para agregar una traducción: sumar "texto exacto en español":"English" al objeto EN de i18n.js. sw v264.
```

```text
Fecha: 13/10/2026 — Tutti Frutti online, corregir respuestas (Gonzalo: "jugué online y no pude poner Anterior para corregir"): antes, al confirmar la última categoría se mandaba ¡BASTA! al instante y no había forma de volver. Ahora, con todo completo aparece una pantalla de revisión con todas las respuestas (tocar una la abre para corregir; al confirmar vuelve a la revisión) y un botón grande "✋ ¡BASTA!" que recién ahí corta la ronda (el reloj sigue corriendo). Además los puntitos de progreso se pueden tocar para saltar a cualquier categoría, y "⟵ Anterior" también funciona desde la revisión. Probado online contra bots. tutti-frutti.js v63, extensiones.css v82, sw v265.
```

```text
Fecha: 13/10/2026 — Tutti Frutti, Marca: + BYM / B&M / B y M / mbyM / BYM Generation (pedido de Gonzalo; varias marcas reales con ese nombre, entre ellas BYM Moda de Maldonado). tutti-frutti-datos.js v34, sw v266.
```

```text
Fecha: 13/10/2026 — Rueda de Letras, palabras del crucigrama (Gonzalo: "¿me vas a poner TOTEM en serio, y MOTA?"): se rehicieron las listas de las 24 ruedas solo con palabras comunes (las que cualquiera piensa jugando) y se sumaron muchas comunes que faltaban (ej. TOMATE: MATE, TEMA, META, TOMA, MATO, TEMO, METO; CAMINOS: CAMINO, CAMION, CASINO, CAMISON, MOCASIN…). Afuera las raras: TOTEM, MOTA, TOME, ARDUO, CAMPA, CAREO, ANTA, CIAN, JARA, LOAR, ACOSE, ROCE, RETA, TARA, etc. elegir() ya no tira error si una rueda no alcanza para el nivel: usa solo las que tienen suficientes palabras comunes. Las palabras de la lista que no entran al crucigrama siguen contando como extra. 480 crucigramas generados sin errores. rueda-de-letras-datos.js v2, rueda-de-letras.js v13, sw v267.
```

```text
Fecha: 13/10/2026 — Rueda de Letras: de 24 a 97 ruedas (Gonzalo: "sumame muchas más, que ahora se entiende"). 73 bases nuevas (CARPETA, CANTERA, ARBOLES, ESCOLAR, MAESTRA, PELOTAS, CORTINA, TRACTOR, REVISTA, MOTORES, etc.). Palabras elegidas así: todas las que se arman con las letras (diccionario an-array-of-spanish-words), filtradas por frecuencia de uso real (wordfreq, zipf ≥ 3,9) y revisadas a mano: afuera nombres propios (RITA, MARTA, LOLA…), inglés (TOP, SET, TEST…), groserías y formas raras. Ruedas posibles por nivel: 1 → 33, 2 → 30, 3 → 58, 4 → 52, 9+ → 36. Probado: 1200 crucigramas sin errores; auditoría de palabras OK. rueda-de-letras-datos.js v3, sw v268.
```

```text
Fecha: 14/10/2026 — Palabra Secreta, compartir por WhatsApp (Gonzalo: "mirá qué raro se ve"): el mensaje traía el link largo .../index.html y WhatsApp armaba una tarjeta gigante con el logo de la ruleta arriba del resultado. Ahora el link es ps.html (página corta con og:image chica de 200 px = assets/compartir/palabra-secreta-og.png, título "Palabra Secreta · Girá y Adiviná") que redirige a index.html?ext=palabra-secreta, o sea abre el juego directo. Texto: "Palabra Secreta 14/10 6/6 + cuadraditos + ¿Me ganás? 👉 link". El "copiar resultado" también lleva el link. palabra-secreta.js v13, sw v269.
```

```text
Fecha: 14/10/2026 — Palabra Secreta, compartir (2ª vuelta, Gonzalo: "tira dos cosas, una con letras y otra sin; sacá la sin letras"): el texto ya no lleva los cuadraditos de colores, solo "🟩 Palabra Secreta 14/10: la saqué en 5/6 ✅" (o "no la saqué ❌") + "¿Me ganás? 👉 link". La tarjeta de WhatsApp ahora dice PALABRA / SECRETA en fichas y "¿Me ganás?" (assets/compartir/palabra-secreta-og2.png; la anterior mostraba MATES/SALSA/ASADO y un amigo creyó que la respuesta era ASADO). palabra-secreta.js v14, sw v270.
```

```text
Fecha: 14/10/2026 — Palabra Secreta: WhatsApp seguía mostrando la tarjeta vieja (ASADO) porque guarda la vista previa por link. El link compartido pasa a ps.html?v=2 (link nuevo = tarjeta nueva). Si algún día se cambia otra vez la imagen, subir ese ?v=. palabra-secreta.js v15, sw v271.
```

```text
Fecha: 15/10/2026 — Rueda de Letras, ideas tomadas de "Colmena" (criptico.es) sin sacar nada de lo que había: (1) cada rueda tiene un TEMA (campo tema en rueda-de-letras-datos.js; 103 ruedas, se sumaron 6 de ❤️ Amor: ROMANCE, AMORES, CORAZON, ABRAZOS, AMANTES, POEMAS) que se muestra arriba ("Tema: 🍅 Verduras") para adivinar más encaminado; la palabra base es del tema y las chicas son palabras comunes con esas letras (no siempre del tema); (2) en los niveles pares (2, 4, 6…) una letra va EN EL MEDIO de la rueda (la que más palabras comunes tiene) y todas las palabras del crucigrama y las extra la tienen que llevar ("Tiene que llevar la O del medio"); Girar no la mueve; (3) RANGOS por puntos dentro de cada rueda con barrita de puntitos: 🐣 Arrancando → 🙂 Va bien → 🔥 Picante → ⭐ Crack → 👑 Maestro (al completar). Probado: nivel 1 con tema, nivel 2 con letra del medio y rechazo de palabras sin ella. rueda-de-letras.js v14, datos v4, extensiones.css v83, sw v272.
```

```text
Fecha: 15/10/2026 — Mapa Argentina sin nada de Uruguay (Gonzalo: "argentina no puede tener nada que diga uruguay"). En el banco FRASES (index.html) cada frase puede llevar p:"uy" (solo Uruguay: categorías Lugar, Localidades de Uruguay, Historia de Uruguay, Cultura uruguaya, Rivera, Geografia y sueltas como Rambla, ómnibus, gurises, murga/candombe/llamadas, chivito, Chajá, Buenos Días Uruguay) o p:"ar" (74 nuevas: "Lugares de Argentina" 40, "Historia argentina" 18, "Cultura argentina" 16). frasesDelMapa() en nuevoMazo: en Argentina nunca sale p:"uy"; en Uruguay no salen las p:"ar" salvo elegir esa categoría a mano. MUNDO_ARGENTINA: "Lugar"→"Lugares de Argentina", "Historia de Uruguay"→"Historia argentina", Buenos Aires y Mendoza con "Cultura argentina". El texto "🔒 Muy pronto… Argentina" pasó a "Cruzá el Río de la Plata y jugá en Argentina". Al sumar frases nuevas uruguayas o argentinas, ponerles p. sw v273.
```

```text
Fecha: 15/10/2026 — Más frases de Argentina (Gonzalo: "agregá buenas frases para argentina"): +138 frases p:"ar" (total 214): Lugares de Argentina 76, Historia argentina 36, Cultura argentina 34 y tres categorías nuevas: "Comida argentina" 28, "Deporte argentino" 17 (Superclásico, Scaloneta, tercera estrella, Pumas, Leonas…), "Dichos argentinos" 23 (al horno, me cayó la ficha, hacer la gamba, laburar, sin un mango…; sin malas palabras ni alcohol). Ciudades de MUNDO_ARGENTINA que usaban categorías genéricas (Viaje/Comida) ahora usan estas: Buenos Aires, La Plata, Rosario, Mar del Plata, Córdoba, Mendoza, Salta, Carlos Paz, Tucumán, Gualeguaychú. sw v274.
```

```text
Fecha: 15/10/2026 — Nuevo juego PUZZLE en Extensiones ("Más juegos", no previa). Gonzalo pasó puzzle.html (rompecabezas en canvas: 12 a 150 piezas, girar piezas, guía, zoom, imagen propia) y pidió sumarlo con logo; "lo vamos a ir afinando". Queda como puzzle.html (página propia, porque usa globales $ y S que chocan con index.html) abierta en un iframe a pantalla completa por puzzle.js (Puzzle.abrir/salir/armados); botón "‹" vuelve al lobby. Se agregó la opción de imagen "Ciudades" (por defecto): fotos de assets/worlds/ de Uruguay y Argentina. Récord: gya_puzzle {armados}. Logo: logo-puzzle.svg. extensiones.js v40, sw v275.
```

```text
Fecha: 15/10/2026 — Puzzle con GUARDADO (Gonzalo: "guardar y seguir después con lo que hicieron"). Se guarda solo (al soltar/unir piezas, al salir con ‹, al cerrar o minimizar) y con el botón "💾 Guardar". Al volver a entrar aparece "Tenés un puzzle a medio armar · N piezas · X% · tiempo" con "Seguir armándolo" / "Empezar otro". Se guarda forma de cada pieza, posición, giro, grupos unidos, tiempo y movimientos en localStorage "pz_partida" (sin prefijo gya_, para no subir la imagen al respaldo de Supabase); si la imagen es de una ciudad va solo el nombre, si no una copia jpg chica. Al terminar el puzzle se borra. Mezclar o cambiar piezas/imagen con uno empezado pide confirmación. puzzle.html v2, puzzle.js v2, sw v276.
```

```text
Fecha: 15/10/2026 — Puzzle: DIBUJOS como primeras imágenes (Gonzalo pasó 5 dibujos). Nueva opción de imagen "Dibujos" (por defecto, con 24 piezas): assets/puzzle/golosinas, playa, espacio, dinosaurios, parque (.webp, 1254×1254). Salen en ese orden, uno distinto en cada puzzle (índice en gya_puzzle.dibujo); "Ciudades" sigue como opción. Como son cuadradas, "24" arma 5×5 = 25 piezas. El guardado guarda solo la ruta del dibujo (campo archivo). puzzle.html v3, puzzle.js v3, extensiones.js v41, sw v277.
```

```text
Fecha: 15/10/2026 — Puzzle: 4 dibujos más (dragon, granja, oceano, selva; la playa que vino repetida no se duplicó). Orden de DIBUJOS: dragón (el primero que arma alguien nuevo: zonas bien distintas —dragón, castillo, arcoíris, flores— ideal para 24), granja, golosinas, océano, selva, dinosaurios, espacio, playa, parque. puzzle.html v4, puzzle.js v4, sw v278.
```

```text
Fecha: 15/10/2026 — Puzzle: la opción "24" pasa a "25" (Gonzalo: "que no haya más 24, que todos sean 25"); los dibujos cuadrados ya armaban 5×5. Guardados viejos con 24 se muestran como 25. puzzle.html v5, puzzle.js v5, sw v279.
```

```text
Fecha: 15/10/2026 — Puzzle: dibujo nuevo "nieve" (muñeco de nieve, assets/puzzle/nieve.webp), 3º en el orden (dragón, granja, nieve, golosinas, océano, selva, dinosaurios, espacio, playa, parque). 10 dibujos. puzzle.html v6, puzzle.js v6, sw v280.
```

```text
Fecha: 15/10/2026 — Puzzle: ventanita "🧩 Cómo jugar" al entrar por primera vez (arrastrar, TOCAR UNA PIEZA PARA GIRARLA, se pega sola, Ver imagen/Guía, pellizcar para zoom, se guarda solo) con botón "¡A armar!"; se vuelve a abrir con el botón ❓ de arriba. Visto = gya_puzzle.tuto. Se sacó el cartelito de ayuda de abajo (tapaba piezas). puzzle.html v7, puzzle.js v7, sw v281.
```

```text
Fecha: 15/10/2026 — Puzzle, comentarios de un tester: (1) la vista previa "Tocá para agrandar" no funcionaba (no tenía código) y tapaba piezas arriba a la derecha → ahora está oculta; "🖼️ Ver imagen" la abre grande y centrada sobre el tablero y se cierra tocándola ("Tocá para volver a armar"). (2) "No mantiene la estética del juego" → colores y letras del resto: violeta (#160B24/#2A1A3C/#46206B), dorado #F5B301, turquesa #37D6C0, letras Outfit y Archivo Black, botones redondos con sombra, mesa violeta. puzzle.html v8, puzzle.js v8, sw v282.
```

```text
Fecha: 15/10/2026 — Puzzle: categoría nueva "Aventuras" (pinturas con mucho detalle, más difíciles): egipto, tren-del-oeste, ciudad-voladora, base-espacial, barcos (assets/puzzle/). Al elegirla sube sola a 49 piezas (7×7). Rotan igual que los Dibujos (índice gya_puzzle.aventura). La opción "48" pasa a "49" (las imágenes cuadradas arman 7×7). Categorías de imagen: Dibujos (fáciles, 25) · Aventuras (49) · Ciudades · Paisaje · Geométrico · Foto · Tu imagen. puzzle.html v9, puzzle.js v9, sw v283.
```

```text
Fecha: 15/10/2026 — Puzzle, Aventuras +5: piratas, torneo-medieval, vikingos, samurai, futbol. Orden: piratas, egipto, torneo medieval, tren del oeste, vikingos, ciudad voladora, samurái, base espacial, fútbol, barcos (10). puzzle.html v10, puzzle.js v10, sw v284.
```

```text
Fecha: 15/10/2026 — Puzzle: la tester extrañó "el cosito de referencia" (la imagen chiquita), que en v8 había quedado solo detrás de "Ver imagen". Vuelve como miniatura chica abajo a la izquierda (86px, borde dorado, 🔍); tocándola se ve grande y se cierra tocando. Además el iframe del Puzzle arranca debajo de la barra del celular (env(safe-area-inset-top)) para que la barra de arriba del juego no quede tapada. puzzle.html v11, puzzle.js v11, sw v285.
```

```text
Fecha: 15/10/2026 — Puzzle: la barra de arriba no entraba en iPhone (se cortaba a la derecha: Mezclar/Guardar/Guía quedaban fuera de pantalla). Ahora son 2 filas centradas que entran enteras: (1) ‹ 🧩 [25 piezas] [Dibujos] ❓ · (2) Girar · 🔀 Mezclar · 💾 Guardar · Guía. El tiempo/% pasó a una pastilla chica arriba a la izquierda del tablero. "Ver imagen" se sacó de la barra (la miniatura de abajo hace eso). Probado en 320, 375 y 800 px. puzzle.html v12, puzzle.js v12, sw v286.
```

```text
Fecha: 15/10/2026 — Puzzle EN PAREJA (cooperativo). Desplegable nuevo arriba: "👤 Solo / 👥 En pareja". En pareja abre el lobby de los duelos (Crear sala / Unirme con código / invitar por WhatsApp con ?duelo=puzzle&sala=XXXX) y los dos arman EL MISMO puzzle a la vez, cada uno en su celular. Cómo sincroniza (puzzle.html, usa parent.Duelo): el que crea la sala manda el puzzle entero (ronda: imagen de assets, formas, posiciones); después cada uno manda el grupo que soltó/unió ("gr", las piezas de ese grupo) y mientras arrastra la posición en vivo ("mv", cada ~110 ms). Si llega algo mientras uno arrastra, se aplica al soltar. Solo el que creó la sala elige piezas/imagen/Mezclar (al otro se le bloquean); "Jugar otro" lo elige él y le llega al compañero. En pareja no se guarda en el celular (no pisa el puzzle propio). Si el otro sale: aviso y seguís solo. Solo imágenes de assets (Dibujos/Aventuras/Ciudades); si el anfitrión tenía otra, arranca un Dibujo. duelo-extensiones.js: cambios mínimos y opcionales (sub/frase en mostrarLobby, invitacionPara, onRivalSeFue, puzzle en DUELO_EXT); la conexión de las salas no se tocó. Probado con dos pestañas simuladas: mismo puzzle, jugadas de los dos a la vez sin perder piezas, terminan juntos, puzzle nuevo compartido, salida del compañero. NO probado con dos celulares reales (el sandbox no llega a los servidores). puzzle.html v13, puzzle.js v13, duelo-extensiones.js v16, sw v287.
```

```text
Fecha: 15/10/2026 — Puzzle EN PAREJA con SALAS QUE DURAN HASTA TERMINAR (Gonzalo: "si me voy, la otra persona sigue armando y si vuelvo sigo donde estaba, sin importar los días"). Reemplaza el modo en pareja anterior (que usaba el lobby de duelos y se cortaba al salir). Ahora: "👥 En pareja" abre una ventana con "Tus salas sin terminar" (código · con quién · % · hace cuánto), "➕ Crear sala con este puzzle" y "Unirme" con código de 5 letras. La sala se guarda en Supabase (gya_ranking, grupo "puzzle_sala", apodo = código; estado_juego {d: puzzle entero, nombres, act, fin}) cada ~1 s después de cada jugada y al salir/minimizar. Cualquiera entra cuando quiere y arma solo; si están los dos a la vez se ve en vivo (MultiBroker, tema gyapuzzle/<código>; "hola"/"todo" al entrar se quedan con el estado más nuevo). Invitación: ?puzzle=CÓDIGO&de=<nombre> (extensiones.js abre el Puzzle y entra a la sala). Dentro de la sala el desplegable es "👥 CÓDIGO / 📲 Invitar / 👤 Salir a solo"; piezas/imagen/Mezclar quedan bloqueados. Al terminar: "¡Lo terminaron juntos!", la sala se marca fin y desaparece de la lista. El puzzle propio (solo) no se toca. Lista local: gya_puzzle_salas. Probado con dos jugadores simulados (servidor falso): crear, salir, el otro entra y arma, volver y ver lo que armó el otro, los dos en vivo, terminar. NO probado con Supabase/celulares reales. Las funciones agregadas a duelo-extensiones.js en v16 quedan pero el Puzzle ya no las usa. puzzle.html v14, puzzle.js v14, extensiones.js v42, sw v288.
```

```text
Fecha: 15/10/2026 — Puzzle en pareja: ELEGIR EL PUZZLE JUNTOS. Al crear la sala (después de invitar) y al unirse a una sala que todavía no tiene puzzle, aparece "🧩 Elijan el puzzle": solo categoría (Dibujos 25 / Aventuras 49 / Ciudades 25) + la imagen de referencia grande con ‹ › para recorrerlas. Los dos celulares ven lo mismo en vivo ("elige"); "✅ Aceptar" ("ok"): si la pareja está conectada arranca cuando aceptan los dos (lo arma el de id menor y lo manda con "nuevo"); si está sola, arranca al toque y la pareja se suma después. La sala se crea sin puzzle (estado_juego.d = null) hasta que se elige. Botón "Salir de la sala" en esa ventana. puzzle.html v15, puzzle.js v15, sw v289.
```

```text
Fecha: 15/10/2026 — Puzzle: textos "en pareja" → "COOPERATIVO" (Gonzalo: "pareja fue un ejemplo"). Desplegable "👤 Solo / 👥 Cooperativo", ventana "👥 Puzzle cooperativo", "📲 Invitá a jugar", "tu compañero". (Internamente el código sigue usando ids "pareja".) puzzle.html v16, puzzle.js v16, sw v290.
```

```text
Fecha: 15/10/2026 — Puzzle cooperativo: AVATARES de los jugadores de la sala, chiquitos arriba a la izquierda (debajo del reloj), con puntito VERDE si está conectado ahora y gris/apagado si no. No bloquean el tablero (pointer-events none). El avatar viaja en cada mensaje (av) y se guarda en la sala (estado_juego.av = {nombre: avatar}) para mostrar también al que no está. El "🟢 nombre" del texto de arriba se sacó (ahora lo dicen las caritas). puzzle.html v17, puzzle.js v17, sw v291.
```

```text
Fecha: 15/10/2026 — Puzzle cooperativo, después de la primera partida real de Gonzalo ("quedó impecable"): (1) ARREGLO "la última ficha queda bailando afuera" (y 98% con el cartel de terminado): los mensajes llegan repetidos/atrasados por los varios servidores y uno viejo movía o separaba piezas. Ahora cada jugada lleva un "reloj de sala" que siempre crece (tick, aunque los relojes de los celulares no coincidan) y cada pieza solo acepta jugadas más nuevas (p.t); grupos fijos se ponen en su lugar exacto; al ganar todas las piezas quedan exactas y se ignora todo lo que llegue después. Probado con red simulada que duplica y atrasa mensajes: los dos terminan 100% sin piezas fuera de lugar. (2) FOTO DEL PUZZLE TERMINADO en el cartel final (tocándola se ve grande) + "📲 Compartir foto": arma una imagen 1080 con el puzzle, piezas · tiempo · con quién y "Girá y Adiviná Rioplatense", y usa compartir del celular (o la descarga si no se puede). (3) "⏸️ Pausar y salir" en el menú de la sala (reemplaza "Salir a solo"): le avisa al compañero ("⏸️ Martina pausó por ahora y salió") y queda en el chat. (4) CHAT de la sala: botón 💬 arriba a la derecha con globito de no leídos y burbujita de 4 s con el mensaje; panel abajo que se abre/cierra, con atajos 👍 🙌 🤔 ⏰ 😂; se guarda en la sala (últimos 40, estado_juego.chat) para el que no estaba; visto por sala en gya_puzzle_chatvisto. puzzle.html v18, puzzle.js v18, sw v292.
```

```text
Fecha: 15/10/2026 — Puzzle: la foto final (cartel, vista grande y la de compartir) ahora es "estilo puzzle": la imagen con el corte de cada pieza marcado en relieve suave (puzzleArmado), no la imagen lisa. puzzle.html v19, puzzle.js v19, sw v293.
```

```text
Fecha: 15/10/2026 — Puzzle cooperativo, elegir: cuando uno acepta un puzzle, al otro lo LLEVA a ese puzzle (aunque estuviera mirando otro) y le pregunta "✅ Juan eligió este puzzle. ¿Aceptás el puzzle de Juan?" con "✅ Sí, acepto" / "❌ No, hablemos por el chat". Sí → arrancan los dos. No → a Juan le avisa ("Martina no aceptó. Hablen por el chat 💬"), queda en el chat "❌ Martina no aceptó Piratas" y a Martina se le abre el chat para escribir. Botón "💬 Chat" también en esa ventana (el chat ahora se abre por encima). puzzle.html v20, puzzle.js v20, sw v294.
```

```text
Fecha: 16/10/2026 — Puzzle con MÚSICA de fondo: assets/audio/puzzle-musica.mp3 = "Puzzle & Casual Game Music" (Sounova Music, Pixabay; Gonzalo la eligió y la mandó; pasada a 128 kbps, 89 s en loop). Suena bajita (volumen .32) desde el primer toque, respeta el sonido del juego (parent.sonidoPermitido), se pausa al minimizar, salir con ‹ o terminar el puzzle, y vuelve con el puzzle siguiente. puzzle.html v21, puzzle.js v21, sw v295.
```

```text
Fecha: 16/10/2026 — Puzzle: categoría nueva "🦸 Héroes" (25 piezas) con 9 imágenes de Gonzalo: princesa-hielo, super-veloz, jaguar, chica-rayo, rey-del-mar, hombre-lava, chica-estelar, viajero-tiempo, gata-nocturna (assets/puzzle/, pasadas de PNG a webp). Está en el desplegable de imagen y en "Elijan el puzzle" del cooperativo. La 10ª (hada del bosque con búho y zorros) vino con los cortes de puzzle ya dibujados (captura de un puzzle terminado): no se agregó; falta que Gonzalo la mande limpia. puzzle.html v22, puzzle.js v22, sw v296.
```

```text
Fecha: 16/10/2026 — Puzzle, Héroes +1: hada-bosque (Gonzalo la mandó limpia, sin cortes). Queda 2ª en el orden de Héroes (10 imágenes). puzzle.html v23, puzzle.js v23, sw v297.
```

```text
Fecha: 16/10/2026 — Puzzle cooperativo, ARREGLOS DE LA ENTRADA tras jugarlo de verdad (Gonzalo + tester): (1) El Puzzle no leía el perfil (perfil es "let" en index.html y no queda en window) → todos eran "Jugador": la invitación decía "¡Jugador te invita…", se veía una sola carita con "J" y el chat salía como Jugador. Ahora index.html expone window.gyaPerfil=()=>perfil y el Puzzle lo usa; nombres "Jugador" viejos se limpian de la sala. (2) Elegir el puzzle no se sincronizaba (ella aceptó y a él no lo llevó a su imagen; él elegía y ella no lo veía; recién al 2º/3er intento): los avisos "elige"/"ok" iban UNA sola vez y se perdían si un mensaje fallaba o si el otro todavía se estaba conectando. Ahora es un estado que cada celular repite cada 2 s ("sel": categoría, imagen, momento del cambio y si aceptó); gana el cambio más nuevo y "aceptó" solo vale para esa misma imagen. Si uno ya arrancó y le llega un "sel", reenvía el puzzle ("nuevo"). Mientras conecta: "🔄 Conectando con la sala…". Si los dos arrancan puzzles distintos sin verse, queda el creado primero (d.creado). Probado con red simulada que pierde 35% de mensajes, los atrasa hasta 1,5 s y uno conecta 4 s tarde: se ven las elecciones, aparece "¿Aceptás el puzzle de Gonzalo?", arrancan los dos con el mismo puzzle y se ven las dos caritas con nombre. puzzle.html v24, puzzle.js v24, sw v298.
```

```text
Fecha: 16/10/2026 — Puzzle SOLO: "🧩 Elegir" (reemplaza "Mezclar") abre "Elegí el puzzle" (la misma ventana del cooperativo, sin chat): categoría + imagen grande con ‹ › para pasar y "▶ Armar este". Los puzzles ya armados quedan EN GRIS con sello "✅ Ya lo armaste" y el botón dice "🔁 Armarlo de nuevo"; arriba dice cuántos armaste de esa categoría. Se guardan en gya_puzzle.hechos ("dibujo:dragon", "ciudad:colonia"…; también los del cooperativo). Al abrir propone el que estás armando o el siguiente sin armar; "Jugar otro" del cartel final abre la ventana en el siguiente sin armar. puzzle.html v25, puzzle.js v25, sw v299.
```

```text
Fecha: 16/10/2026 — Puzzle con 300, 500 y 1000 PIEZAS + categoría "🧠 Gigantes" (solo, no en cooperativo). Primera imagen: mercado-puerto (Gonzalo la hizo con ChatGPT con el prompt de "mucho detalle", 2508 px; webp 1,7 MB, se descarga recién al elegirla). Elegir Gigantes sube a 500 piezas (o 1000). Con imágenes cuadradas: 500 → 22×23 = 506, 1000 → 32×31 = 992. Para que el celular aguante: (1) la resolución de cada pieza se ajusta para que todas juntas ocupen ~36 MB (calidad()); (2) con más de 250 piezas no se arma sombra por pieza; (3) solo se dibujan las piezas que están en pantalla; (4) al agarrar una pieza con 150+ piezas se saca una "foto" del resto (capa) y mientras se arrastra solo se redibuja la de la mano; (5) acomodo inicial más rápido. Zoom máximo según el tamaño de la pieza. Botón 🔲 (con 150+ piezas, sobre los de zoom): junta las piezas de borde sueltas alrededor del marco. Medido en la compu: 1000 piezas se arman en <1 s. FALTA probarlo en celulares reales (gama media). Para más Gigantes: imágenes ≥2000 px con muchísimo detalle (prompt en la charla del 16/10). puzzle.html v26, puzzle.js v26, sw v300.
```

```text
Fecha: 16/10/2026 — Puzzle 500/1000 MÁS FLUIDO (Gonzalo: "se tranca un poco"). Cambios: (1) cada pieza se recorta solo de su pedacito de imagen (antes cada una dibujaba la imagen ENTERA recortada: 1000 veces); con 150+ piezas se recorta directo de la imagen original ya descomprimida (mapa del "cover"), no del lienzo grande. (2) loadImg usa decode() (descomprime fuera del hilo principal). (3) Las piezas se arman de a tandas con "🧩 Armando piezas… 40%" para no congelar la pantalla. (4) Al mover o pellizcar la mesa con 300+ piezas se usa una foto de la pantalla que se desplaza/escala (se renueva cada 300 ms): de ~107 ms a ~12 ms por cuadro. (5) Vista previa y ventana "Elegí el puzzle" usan miniaturas livianas: assets/puzzle/mini/<id>.webp (600 px; al sumar imágenes nuevas, crear también su mini). (6) mercado-puerto achicada a 1900 px (1,2 MB). Medido con CPU simulada 4× más lenta: congelamiento máximo al armar 1000 piezas de 3,4 s → 0,9 s. puzzle.html v27, puzzle.js v27, sw v301.
```

```text
Fecha: 16/10/2026 — Se BORRÓ el "Estadio 3D por pisos" del Puzzle (Gonzalo: "un mamarracho, borralo"). Se revirtió todo (#960): código, imágenes assets/puzzle/estadio/ y mini/estadio/. No retomar esa versión de maqueta dibujada con cajas; si algún día se vuelve a la idea del puzzle 3D, partir de cero y mostrarle antes una prueba a Gonzalo. puzzle.html v29, puzzle.js v29, sw v303.
```

```text
Fecha: 16/10/2026 — Puzzle 3D ENCASTRABLE publicado (categoría "🧊 3D"; en 🧩 Elegir → "🧊 Puzzle 3D: Estadio Centenario encastrable" [hoy "🧊 Puzzles 3D: estadios encastrables", ver entrada del Futurista], o en el desplegable de imagen). Lo que Gonzalo aprobó en la prueba: imagen de la maqueta completa del Centenario hecha con ChatGPT (estilo puzzle 3D de cartón, sin gente) → assets/puzzle/3d/centenario.webp (900 px), cortada en 24 piezas y 5 capas de abajo hacia arriba: cancha (4), pista (6), tribunas y butacas (10), Torre de los Homenajes (2), torres de luz (2). Cada capa aparece al terminar la anterior. TODOS los huecos de la capa se ven con contorno amarillo (no dice cuál va en cuál: hay que adivinar por la forma/dibujo). Las piezas vienen GIRADAS (90/180/270°): tocar = girar 90°, arrastrar = mover; solo encastra derecha en su hueco ("Va ahí, pero está girada"). Clic + vibración + chispitas al encastrar. Progreso guardado en gya_puzzle3d (sigue donde quedó); al terminar: "🏆 ¡Estadio Centenario armado!" + hechos "p3d:centenario". Solo, no cooperativo. Código: módulo P3D en puzzle.html (zonas medidas a mano sobre la imagen). Próximos 3D: Gonzalo está generando un estadio futurista inventado (prompt del 16/10) — con la imagen de la maqueta completa alcanza para cortarlo igual. Reemplaza al "Estadio 3D por pisos" borrado. puzzle.html v30, puzzle.js v30, sw v304.
```

```text
Fecha: 16/10/2026 — Puzzle 3D: SEGUNDO estadio, el ESTADIO FUTURISTA (inventado, imagen completa con entrada hecha por Gonzalo con ChatGPT → assets/puzzle/3d/futurista.webp, 900 px). Ahora la categoría 3D abre un menú "🧊 Puzzles 3D" con los dos estadios (miniaturas en assets/puzzle/3d/mini/, marca "✅ Ya lo armaste" o "▶️ Seguís donde quedaste"). Futurista: 24 piezas en 6 capas, arranca por la base y lo de afuera va al final (Gonzalo: "lo de afuera que sea lo último"): cancha (2), tribunas (4), fachada (3), techo de vidrio (4), arcos (2), explanada y estacionamiento (9). El fondo blanco se vuelve transparente y los cortes que quedan en pedazos separados se parten solos en piezas. Progreso en gya_puzzle3d_futurista; al terminar hechos "p3d:futurista". Mejoras que valen para LOS DOS estadios (motor P3D único en puzzle.html, cada estadio es una entrada de ESTADIOS): huecos oscuros con contorno amarillo grueso que titila (Gonzalo: "lo amarillo no se ve"), zoom (+ − ⤢, pellizco, rueda) y mover la maqueta arrastrando, apaisado = maqueta a la izquierda y piezas a la derecha, y la fotito "🔍 Armado" arriba a la derecha que al tocarla muestra el estadio completo de ejemplo (Gonzalo: "que se vea cómo es armado, de ejemplo"). Ya no se ve el estadio tenue de fondo (Gonzalo: "¿por qué viene todo hecho?"). Para sumar otro estadio: imagen completa + polígonos de las zonas medidos a mano + capas, y mostrarle antes una prueba a Gonzalo. puzzle.html v31, puzzle.js v31, sw v305.
```

```text
Fecha: 16/10/2026 — Estadio Futurista: ARREGLO "no carga, solo se ve la pantalla" en el celular + empieza por la BASE GRIS. Causa: el teléfono recortaba las piezas al abrir (fondo blanco fuera, partir pedazos sueltos: decenas de lienzos de 900×900) y se quedaba sin memoria. Ahora las piezas vienen YA RECORTADAS en assets/puzzle/3d/futurista-piezas.webp + la lista ESTADIOS.futurista.piezas (capa, x, y, ancho, alto, x/y en el atlas); carga en ~0,3 s. Para regenerarlas: assets/puzzle/3d/generar-piezas.html (herramienta, no es del juego). El Centenario reusa un solo lienzo para recortar (menos memoria). Capas del Futurista (30 piezas, 7 capas): base gris (6, la imagen de la base que mandó Gonzalo: futurista-base.webp, puesta bajo el estadio), cancha (2), tribunas (4), fachada (3), techo de vidrio (4), arcos (2), explanada y estacionamiento (9). Progreso nuevo en gya_puzzle3d_futurista2 (el anterior no sirve porque cambiaron las piezas). puzzle.html v32, puzzle.js v32, sw v306.
```

```text
Fecha: 16/10/2026 — Estadio Futurista: la BASE GRIS ya viene ARMADA (Gonzalo: "la base gris ya venía armada"). Sus 6 piezas son capa 0, puestas desde el principio; el juego arranca por la cancha. Quedan 24 piezas para armar en 6 capas: cancha (2), tribunas (4), fachada (3), techo de vidrio (4), arcos (2), explanada y estacionamiento (9). Progreso en gya_puzzle3d_futurista3. puzzle.html v33, puzzle.js v33, sw v307.
```

```text
Fecha: 16/10/2026 — Puzzle 3D: el césped del Estadio Futurista vuelve a ser de 4 PIEZAS (Gonzalo: "eran 4 de césped y me pusiste dos"; la cancha está cortada en 4 por sus ejes y esa capa no se junta aunque las piezas sean chicas, igual que los arcos). Y las piezas de la bandeja se ven MÁS GRANDES en el celular (hasta 1,8× el tamaño del hueco; al agarrarlas toman el tamaño real del hueco). Vale para los dos estadios. Futurista: 26 piezas para armar en 6 capas: cancha (4), tribunas (4), fachada (3), techo de vidrio (4), arcos (2), explanada (9). Progreso en gya_puzzle3d_futurista4. puzzle.html v34, puzzle.js v34, sw v308.
```

```text
Fecha: 16/10/2026 — Puzzle Gigantes (500/1000): +5 imágenes que mandó Gonzalo → valle-dragones (Valle de los dragones), estacion-tren (Estación de trenes), islas-cielo (Islas del cielo), biblioteca-magica (Biblioteca mágica), oasis-desierto (Oasis del desierto). assets/puzzle/<id>.webp (1254 px) + mini 600 px en assets/puzzle/mini/. Gigantes queda con 6. Gonzalo mandó 5 más (puerto medieval, pueblo de nieve, ciudad bajo el mar, casas en el árbol, ciudad steampunk) pero no llegaron como archivo: pendiente que las reenvíe. puzzle.html v35, puzzle.js v35, sw v309.
```

```text
Fecha: 16/10/2026 — Puzzle Gigantes: llegaron las otras 5 → pueblo-nieve (Pueblo de nieve), ciudad-submarina (Ciudad bajo el mar), casas-arbol (Casas en el árbol), ciudad-vapor (Ciudad a vapor), puerto-medieval (Puerto medieval). Gigantes queda con 11 imágenes (ya no hay pendiente de reenvío). puzzle.html v36, puzzle.js v36, sw v310.
```

```text
Fecha: 16/10/2026 — Puzzle 3D MÁS RÁPIDO (Gonzalo: "gira demasiado lento, no como el puzzle normal"). Causa: cada cuadro dibujaba cada pieza con ctx.filter (oscurecido) + shadowBlur (sombra difuminada): en un celular lento (CPU simulada 6×) iba a 1,7 cuadros por segundo. Ahora la sombra oscura de cada pieza se prepara una sola vez (p.osc) y el giro es más ágil (factor 0,5 y frena exacto). Medido: 1,7 → ~22 cuadros/s con CPU 6× más lenta (en un celular normal, fluido). No volver a usar ctx.filter ni shadowBlur dentro del dibujo de cada cuadro. Además la ayuda del Puzzle menciona los dos estadios 3D y la foto "🔍 Armado". puzzle.html v37, puzzle.js v37, sw v311.
```

```text
Fecha: 16/10/2026 — ARREGLOS antes del lanzamiento (revisión de código "despertar agente" + prueba automática de todo el juego). Prueba automática (Playwright, celular 390×800): inicio, menú, las 19 extensiones abiertas y con cientos de toques al azar, páginas sueltas (mahjong, privacidad, tv, puzzle…) → 1 solo error, ya arreglado (tutorial: si salías en el momento justo, "Cannot read 'fase' of null"). Los tests viejos de tests/*.cjs fallan por estar desactualizados (esperan 8 extensiones, botones que cambiaron), no por fallas del juego. Fallas arregladas en index.html: (1) perder el Evento diario cobraba 2 vidas → 1 (vidaCobrada); (2) después de "No hay «X»", Quiebra, Pierde turno, resolver mal o tiempo agotado, durante ~1,5 s se podía tocar otra letra o girar → ahora S.fase="pasando" hasta cambiarTurno; (3) al completar/resolver la frase se podía comprar vocal y cobrar la ronda 2 veces → S.fase="ronda_fin" hasta nuevaRonda (hostResolver solo en girar/consonante/vocal; botón Resolver apagado fuera de esas fases); (4) Ranking: con tu propio nombre de perfil decía "ya lo usa otro" → con el propio nombre solo se fija en el grupo ranking; el ilike escapa % y _; (5) Evento de fin de semana: en Uruguay sáb/dom después de las 21 h se podía cobrar otra vez → se guarda r.finde (sábado en hora local, findeIdLocal); (6) completar una colección con un premio de evento no daba +1500 🪙 +1 ❤️ → ahora pasa por colVerificarCompletada; (7) abrir/cancelar Resolver daba tiempo infinito → el reloj se renueva 1 sola vez por turno (S.resolverRefrescado) y 1 vez en la Ronda Bonus (S.bonusRefrescado); (8) la Revancha no reponía los escudos "1 por partida" → se reponen. NO se tocó (decisión de Gonzalo): el nombre "Gonzalo" sin internet ("al momento esto como estaba dejalo"), ni la Sala TV (su falla de seguridad quedó en Pendientes, para la versión de TV). Probado: cada arreglo con una prueba propia + partida completa contra la máquina (rondas, Prueba de Velocidad y Ronda Bonus) sin errores.
```

```text
Fecha: 17/10/2026 — Tutti Frutti pasa de "Juegos de previa" a "🎮 Más juegos" en el lobby de Extensiones (Gonzalo: "quiero que Tutti Frutti pase al lugar de Más juegos"). Solo se sacó grupo:"previa" de su entrada en extensiones.js; el juego no cambió (sigue online, cada uno con su celular). Queda entre Ahorcado y Puzzle. extensiones.js v43, sw v312.
```

```text
Fecha: 17/10/2026 — Puzzle (iPhone, cooperativo): (1) la ventana "📲 Invitá a jugar" quedaba abierta para quien creó la sala aunque ya estaban jugando y había que salir y volver a entrar → se cierra al abrir "Elegí el puzzle" y al cargarse el puzzle elegido (abrirElegir, cargarElegido, generarElegido). (2) "A veces hace zoom al tocar dos veces y mueve el juego": en iPhone a veces se pierde el "soltar" de un dedo; quedaba guardado y el toque siguiente contaba como 2 dedos (pellizco) → zoom y la mesa se movía sola. Ahora un toque nuevo (primer dedo, isPrimary) borra dedos viejos; lo mismo en el Puzzle 3D. Además se bloquea el zoom de página de iPhone (gesturestart/dblclick). Probado simulando el dedo "perdido": antes cambiaba el zoom, ahora no. puzzle.html v38, puzzle.js v38, sw v313.
```

```text
Fecha: 17/10/2026 — Puzzle cooperativo: cada sala de "Tus salas sin terminar" tiene una ✕ para quitarla de la lista (Gonzalo: "una cruz en las salas donde pueda eliminar la que no juego más"). Pide confirmar ahí mismo ("¿Quitar la sala X de tu lista? Quitar / No"). Solo la saca de ESTE celular (localStorage gya_puzzle_salas); la sala sigue existiendo para la otra persona y se puede volver a entrar con el código. puzzle.html v39, puzzle.js v39, sw v314.
```

```text
Fecha: 17/10/2026 — Puzzle 500/1000: el botón 🔲 (juntar bordes alrededor del marco) ahora se prende y se apaga como la Guía (Gonzalo: "no se pueden sacar después, sería como guía ponerlo y sacarlo"). Prendido (verde): pone las piezas de borde sueltas alrededor del marco. Tocándolo de nuevo, las que siguen sin tocar vuelven exactamente a donde estaban en la mesa; las que ya moviste o encastraste se quedan. Se apaga solo al empezar o retomar otro puzzle (bordesReset). Probado con 500 piezas: 86 bordes salen y vuelven a su lugar. puzzle.html v40, puzzle.js v40, sw v315.
```

```text
Fecha: 17/10/2026 — Puzzle 500/1000: más fácil agarrar piezas sin hacer zoom (Gonzalo: "a veces solo acepta moverlas haciendo zoom hasta la pieza"). Sin zoom cada pieza mide ~12 px en el celular y había que tocarla exacto; si el dedo caía al lado, movía la mesa. Ahora hitTocar(): si el toque no cae justo sobre una pieza suelta, agarra la suelta más cercana (hasta ~24 px de pantalla). Medido con 1000 piezas, 300 toques a 6–20 px de una pieza: antes agarraba 61, ahora 300. Para mover la mesa: tocar lejos de las piezas o con dos dedos. puzzle.html v41, puzzle.js v41, sw v316.
```

```text
Fecha: 17/10/2026 — Puzzle: (1) pellizco con dos dedos en 500/1000: el 1er dedo casi siempre agarra una pieza y el 2º dedo la giraba en vez de hacer zoom → ahora si la pieza todavía no se movió, el 2º dedo hace pellizco (zoom) y la pieza vuelve a su lugar; si ya la venías arrastrando, el 2º dedo la gira como antes. (2) Gigantes (500/1000) en COOPERATIVO (antes estaba desactivado a propósito): en "Elijan el puzzle" aparece "500 piezas / 1000 piezas" cuando la categoría es Gigantes (sel.n, viaja en el mensaje 'sel'; los dos tienen que aceptar la misma cantidad). También en solo. Ojo: el estado completo de 1000 piezas pesa ~135 KB por mensaje 'nuevo'/'todo' (500 ≈ 70 KB); si en salas reales no llega a la pareja, achicar ese mensaje (redondear posiciones, mandar sin bordes). El botón 🔲 sigue oculto en cooperativo. puzzle.html v42, puzzle.js v42, sw v317.
```

```text
Fecha: 17/10/2026 — Comentarios de los testers de Fiverr (Hira y su equipo, comentarios privados de Play del 17/10) → arreglos en index.html:
(1) Botón "atrás" de Android (Hira Saleem: "cierra la app en vez de volver"): la TWA es una página web y sin historial "atrás" salía. Ahora hay un "atrás" propio (popstate + history.pushState({gyaAtras:1})): cierra el confirm abierto (botón …No), la ventana/capa de más arriba (busca su botón Cerrar/Volver/✕/Cancelar), vuelve del juego de Extensiones al lobby y del lobby al inicio, sale del mapa/eventos/perfil/ciudad, y en una partida abre "¿Abandonar?". En el inicio muestra "Tocá atrás de nuevo para salir" y el 2º atrás sale. Los juegos en PantallaFija siguen con su propio atrás.
(2) Monedas que no se actualizaban hasta cerrar y abrir (Innovatia/Hira): sumarMonedas/gastarMonedas ahora llaman refrescarMonedas() (HUD del inicio, mapa, tienda y ciudad al instante).
(3) Premio de resolver que se llevaba el rival (Hira): si el turno pasaba al rival mientras escribías en "Resolver" (se acabó el tiempo), la respuesta se aceptaba igual y el premio iba al que tenía el turno (el rival). Ahora en bot/host esa respuesta no cuenta ("⏱️ Se terminó tu turno antes de resolver") y la ventana Resolver se cierra sola cuando el turno pasa al rival.
(4) "Vuelve a empezar desde el splash" (Umer Farooq): si se abrió hace menos de 20 min (ga_ultima_apertura, fuera de gya_ para no viajar al respaldo), el splash dura ~0,4 s y no espera las imágenes del mapa (antes ~2 s o más con internet lento).
(5) Fotos de perfil que no cargan con internet lento (Muhammad Shehzad): un avatar que falla se reintenta a los 2,5 s y, si vuelve a fallar, muestra una silueta en vez del cuadrado roto.
(6) Sin arreglar por falta de detalle: Hasnain Malik "tabs y botones a veces no responden o no abren la página correcta" → pedirle qué pantalla/botón. Probado: cada arreglo con Playwright + partida completa contra la máquina, sin errores.
```

```text
Fecha: 17/10/2026 — Revisión enfocada en Android (Gonzalo pidió revisar después de que los testers encontraran cosas que la auditoría no vio). Qué se revisó y cómo (Playwright simulando celular, NO un Android real): botones tapados por capas invisibles en 31 pantallas (no hubo), celulares chicos 360×640 y 320×568, teclado abierto, app en segundo plano 30 s en plena partida (el reloj se pausa bien), botón atrás. Arreglos: (1) deslizar hacia abajo arriba de todo podía RECARGAR el juego en Android (volvía al splash; posible causa del comentario de Umer) → html,body{overscroll-behavior-y:none}. (2) Pantallas angostas (≤350 px, o "Tamaño de pantalla grande" en Android): el ⚙️ del inicio quedaba cortado → la fila de racha/monedas/vidas se achica y baja. (3) "Resolver" con el teclado abierto en celular chico: el botón para confirmar quedaba tapado → se lleva a la vista al enfocar o al abrirse el teclado (Enter ya confirmaba). (4) Botón atrás: si quedó una ventana abierta DETRÁS de un juego de Extensiones, el primer "atrás" la cerraba sin que se viera nada → ahora solo cierra la que se ve arriba de todo (elementFromPoint). Dentro del Puzzle, "atrás" cierra primero lo de adentro (foto Armado, 3D → menú de estadios, chat, Elegir…) con window.gyaAtras de puzzle.html, y recién después sale del Puzzle. Límite: nada de esto se probó en un Android real ni en la app de Play. puzzle.html v43, puzzle.js v43, sw v318.
```

```text
Fecha: 18/10/2026 — 🎉 Google Play APROBÓ el acceso a PRODUCCIÓN ("¡Enhorabuena! Tu juego tiene acceso a producción en Google Play"). Falta que Gonzalo cree la versión de producción en Play Console (Producción → Crear nueva versión → agregar el AAB de la prueba cerrada desde la biblioteca → notas de la versión → países → Enviar a revisión) y que Google la revise. Cuando esté PUBLICADA: (1) se desbloquea el pendiente de la versión para Android TV (ver Pendientes); (2) cambiar las imágenes de LinkedIn de "Muy pronto en Google Play" a "Ya disponible".
```

```text
Fecha: 18/10/2026 — Contra Reloj OCULTO para todos menos Gonzalo (Gonzalo: "dejá el juego Contra Reloj solo para Gonzalo y nadie más hasta tenerlo ok"). En extensiones.js su entrada tiene soloGonzalo:true (extensionVisible) y se sacó el atajo ?contrareloj=1 que lo mostraba a cualquiera con ese link. Los links de invitación (?sala=…, ?ext=contra-reloj-rioplatense) tampoco lo abren para otros. Para volver a mostrarlo: sacar soloGonzalo:true. extensiones.js v44, sw v319.
```

```text
Fecha: 19/10/2026 — Social ✕ (otra vez): Gonzalo sacaba jugadores (testers con número de teléfono como nombre) y al volver a entrar reaparecían. Ahora la ✕ los guarda también en su celular (localStorage gya_social_ocultos, viaja en el respaldo) y los saca de la lista al instante aunque el servidor no responda o no devuelva la fila; la comparación es por nombre normalizado (mayúsculas/espacios/tildes), no exacta. Si el servidor falla, avisa "Sacado solo en tu celular". No se pudo ver la tabla de Supabase desde esta sesión para saber la causa exacta del lado del servidor. sw v320.
```

```text
Fecha: 19/10/2026 — Diagnóstico de traba (solo Gonzalo): en su celular el inicio a veces no deja deslizar ~6 s (video 19/10 11:10) y en la compu no se reproduce (deslizar anda desde el segundo 2,5, con o sin overscroll-behavior). Se agregó un aviso fijo arriba, solo para el perfil Gonzalo, que lista cada traba de más de 1 s con la función y la posición en el código (API long-animation-frame). Tocándolo se cierra. Con la captura se busca el culpable; SACARLO cuando se resuelva. sw v321.
```

```text
Fecha: 19/10/2026 — Deslizar trabado en el inicio: Gonzalo dice que nunca le pasó antes de los cambios del 17/10. Se sacó la regla html,body{overscroll-behavior-y:none} (PR #978), el único cambio de esos días que tocaba el deslizado. Vuelve a pasar lo de antes: deslizar hacia abajo estando arriba de todo puede recargar el juego. Si con esto se arregla, NO volver a ponerla en body (si hace falta frenar la recarga, probar solo en html y probarlo en el celular de Gonzalo). El diagnóstico de trabas (solo Gonzalo) sigue puesto. sw v322.
```

```text
Fecha: 19/10/2026 — Regla nueva de Gonzalo: "el deslizado nunca se toca". Anotada en "Reglas de contenido y visuales" y en CLAUDE.md.
```

```text
Fecha: 19/10/2026 — Nueva extensión "Tirame una Birra" (Cervecería Durazno), hecha con imágenes de ChatGPT de Gonzalo y probada antes como artifact. Visible solo para los perfiles Gonzalo y Vale (nuevo campo soloUsuarios en extensiones.js / extensionVisible). cerveceria.js abre cerveceria.html en iframe como el Puzzle; "‹" y el atrás de Android (gyaAtras) vuelven al lobby. Colores y letras de Girá y Adiviná (noche/oro/magenta/agua, Archivo Black + Outfit) y logo-cerveceria.svg. Guarda en localStorage gya_birra_estrellas/banco/mejoras (viajan en el respaldo). Para abrirla a todos: sacar soloUsuarios. extensiones.js v45, sw v323.
```

```text
Fecha: 19/10/2026 — Se sacó el aviso de "Diagnóstico" de trabas (solo Gonzalo): ya no hace falta (el deslizado se arregló sacando overscroll-behavior). Lo último que marcó fue 1,6 s al abrir la lista de Usuarios (se dibujan ~17 jugadores con datos del servidor). sw v324.
```

```text
Fecha: 19/10/2026 — Tirame una Birra: música de la banda en el nivel 1 (assets/cerveceria/musica-nivel1.mp3, "Copper Taps and Trumpets", hecha por Gonzalo con Gemini, 63 s en loop). Volumen 0,3 (+0,08 por nivel de la mejora Banda en vivo), se pausa con la pausa/al minimizar, se corta al terminar o salir y respeta el sonido de Girá y Adiviná. Otros niveles: agregar en MUSICA {nivelIdx: archivo}. cerveceria.html v2, sw v325.
```

```text
Fecha: 19/10/2026 — Tirame una Birra: música del nivel 2 (assets/cerveceria/musica-nivel2.mp3, "Friday in Montevideo", trompeta, hecha por Gonzalo con Gemini). cerveceria.html v3, sw v326.
```

```text
Fecha: 19/10/2026 — Tirame una Birra: música del nivel 3 (assets/cerveceria/musica-nivel3.mp3, "Viernes en la Esquina", batería/candombe, Gemini). La música va con el músico que toca (nivelIdx%3): niveles 4 y 5 repiten la de guitarra y trompeta. cerveceria.html v4, sw v327.
```

```text
Fecha: 19/10/2026 — Tirame una Birra: Vale reportó "pantalla azul" al entrar (no reproducido en la compu con perfil Vale). Se blindó el arranque: si el iframe todavía mide 0 al cargar, reintenta acomodar la escena (también con ResizeObserver, load y orientationchange), y si hay un error de JavaScript se muestra en pantalla con el mensaje para que manden captura. cerveceria.html v5, sw v328.
```

```text
Fecha: 19/10/2026 — Tirame una Birra en iPhone (Vale): pantalla violeta vacía. Causa probable: Safari de iPhone agranda el iframe al tamaño del contenido (escena de 1600 px fija al centro) y la escena queda fuera de lo visible. Arreglo: el iframe usa width:1px;min-width:100% (y alto igual) + scrolling="no"; adentro ajustar() mide el tamaño real con frameElement, fija html/body en px y la escena va en position:absolute. No se pudo probar en iPhone real (solo Chromium). cerveceria.js v3, cerveceria.html v6, sw v329.
```

```text
Fecha: 19/10/2026 — Tirame una Birra: mejora "Segunda chopera" (250 monedas, una compra): 2 choperas = 8 canillas para tirar dos pintas iguales a la vez; con ella la barra se reacomoda y las máquinas se achican (disposicion() en cerveceria.html; medidas internas escaladas). Teclas 1-8 en la compu. La tienda de mejoras pasó a 3 columnas para que entren las 6. cerveceria.html v7, sw v330.
```

```text
Fecha: 19/10/2026 — Tirame una Birra: en iPhone ya carga (Vale jugó el nivel 1). Arreglado el menú: el título en dos renglones empujaba la frase de abajo encima de los niveles; ahora el título va en un renglón más chico y el bloque título+frase tiene alto fijo arriba de los niveles. cerveceria.html v8, sw v331.
```

```text
Fecha: 19/10/2026 — Tirame una Birra: pizza. Nuevo nivel 6 "Noche de pizza" (16 clientes, todo lo anterior + pizza, $14). Horno de leña arriba a la izquierda sobre la barra: tocar = hornear (4,5 s, la mejora Cocina a punto lo acelera), tocar lista = servir, se quema como papas/burger (a la basura). Tecla Z. Arte dibujado por Claude en SVG (assets/cerveceria/horno.webp, pizza.webp, pizza_q.webp). En los niveles 1-5 el horno se ve apagado con candado. Probado en Samsung/Redmi emulados (sin errores). cerveceria.html v9, cerveceria.js v4, sw v332.
```

```text
Fecha: 19/10/2026 — Tirame una Birra: pantalla de inicio = mapa "Ruta Durazno" (idea de la Ruta Montevideo, primera ciudad Durazno). Mapa dibujado en SVG dentro de cerveceria.html (río Yí, Santa Bernardina, Ruta 5 con puente, plaza, costanera) con 7 bares inventados (BARES): Cervecería Durazno abierta (entra al menú de niveles o a mejoras) y Rockería del Centro, Pizzería La Plaza, Parrillada Ruta 5, Bar El Yí, Cantina del Puente y Parador Santa Bernardina en "Próximamente", más el pin "¿Tu bar acá?" para la presentación a bares. "‹"/atrás en el menú de niveles vuelve al mapa; en el mapa sale a Extensiones. Para abrir otro bar: abierto:true en BARES (y hacerle su juego). cerveceria.html v10, cerveceria.js v5, sw v333.
```

```text
Fecha: 19/10/2026 — Tirame una Birra: "Entrar al bar" no hacía nada. Causa: #mapa{display:block} le ganaba a .pantalla[hidden]{display:none} y el mapa quedaba tapando el menú. Arreglo: #mapa[hidden]{display:none}. Ojo: si a una .pantalla se le pone display por id, agregarle su regla [hidden]. cerveceria.html v11, sw v334.
```

```text
Fecha: 19/10/2026 — Tirame una Birra sale de Girá y Adiviná (pedido de Gonzalo: "fue para probar, lo dejamos aparte"). Motivo: un juego que promociona cerveza obliga a calificación +18 / control de edad en Play Store, y no tiene que arrastrar a Girá y Adiviná. Se sacó la entrada de extensiones.js (v46), el script cerveceria.js de index.html y los 3 archivos del APP_SHELL del sw (v335). Quedan en el repo, sin enlazar desde el juego: cerveceria.html, cerveceria.js, logo-cerveceria.svg y assets/cerveceria/ (para la futura app aparte; se juega en https://gvelazcamp.github.io/gira-y-adivina-rioplatense/cerveceria.html). El campo soloUsuarios/extensionVisible queda en extensiones.js por si se usa para otra prueba. No volver a meterlo en Girá y Adiviná sin que Gonzalo lo pida.
```

```text
Fecha: 20/10/2026 — Impostor con dibujos. Gonzalo hizo con ChatGPT una hoja 3x3 (prompt de Claude, misma paleta de Girá y Adiviná); recortada en assets/impostor/ (logo, pasar, carta_dorso, carta_palabra, carta_impostor, ronda, votar, atrapado, gano_impostor). Logo en el panel; dibujo en cada pantalla; al ver la palabra la carta se da vuelta (misma animación y tiempo para todos, las cartas se precargan al abrir para que nadie note quién es el impostor); la palabra va escrita dentro de carta_palabra y "SOS EL IMPOSTOR" sobre carta_impostor. Estilos nuevos todos bajo .imp en extensiones.css (Mímica comparte las clases imp-*). impostor.js v6, extensiones.css v84, sw v336. Prompt hermano para Tutti Frutti (hoja 4x4: logo, ficha de letra, ¡BASTA!, trofeo + 12 íconos de categorías) entregado; falta que Gonzalo mande la imagen.
```

```text
Fecha: 20/10/2026 — Tutti Frutti con dibujos. Hoja 4x4 de ChatGPT (prompt de Claude) recortada en assets/tutti/: logo, ficha (de la letra), basta, trofeo y c_<categoría> (12 íconos: nombre, apellido, pais, comida, animal, color, marca, fruta, cosa, profesion, famoso, pelicula; mapa ICONO en tutti-frutti.js). Logo en el panel; íconos en los botones de categorías, en la categoría que se escribe, en la revisión y en la tabla de resultados; la letra sorteada aparece sobre la ficha (también chica arriba mientras se escribe); el BASTA muestra el dibujo del chico gritando; el ganador final, el trofeo. Estilos bajo .tf en extensiones.css. tutti-frutti.js v64, extensiones.css v85, sw v337.
```

```text
Fecha: 20/10/2026 — Tutti Frutti: la letra quedaba corrida a la izquierda en la ficha (Gonzalo). Centrada sobre la parte crema (medida en la imagen: centro x 52 %, y 45 %). Además se le sacó a ficha.webp una gotita magenta suelta. extensiones.css v86, sw v338.
```

```text
Fecha: 20/10/2026 — Tutti Frutti: con el teclado abierto se tapaban los botones (video de Gonzalo). La pantalla de escribir va pegada arriba y compacta (ficha chica de 64 px, ícono de categoría 30 px, botones de 52 px, sin el renglón de aviso vacío): con 380 px de alto visibles entran letra, categoría, casilla y los 3 botones. extensiones.css v87, sw v339.
```

```text
Fecha: 20/10/2026 — Sopa Fugaz con dibujos. Hoja 4x3 de ChatGPT (prompt de Claude; mascota: chica de rulos con gorra violeta y lupa) recortada en assets/sopa/: logo, mascota, ficha, ficha_ok (recortada al cuadrado sin destellos para llenar la celda), mudanza, reloj, libro, duelo, gano, tiempo, record, encontrada. Logo arriba; cada celda usa ficha.webp (encontradas ficha_ok); reloj en el HUD de Tiempo; libro en "Mis palabras"; remolino encima de la grilla mientras se mudan las letras; destello "encontrada" sobre la palabra marcada; paneles: inicio/cómo se juega = mascota (botón "Jugar con un amigo" con el dibujo del duelo), ronda superada = gano, se acabó el tiempo = tiempo, encontraste todas = record. Estilos bajo .sf-game (sf-panel/sf-acciones los comparten otros juegos). sopa-fugaz.js v8, extensiones.css v88, sw v340.
```

```text
Fecha: 20/10/2026 — Rueda de Letras con dibujos. Gonzalo rechazó dos versiones (una muy infantil, otra muy realista): el estilo que va es el mismo de Impostor/Sopa/Tutti (cartoon 3D tipo Royal Match, personajes jóvenes, objetos sin caritas). Hoja 4x4 recortada en assets/rueda-letras/: logo, rueda, ficha, casilla, casilla_ok, girar, pista, cajon, r1..r5 (rangos Arrancando→Maestro), personaje, completada, tiempo. Logo arriba; la rueda y cada letra usan sus imágenes (letra marcada en verde agua); casillas del crucigrama vacía/llena; íconos en Girar, Pista, el cajón y el rango; paneles: inicio = personaje, rueda completada = completada, se acabó el tiempo = tiempo. Estilos bajo .rl-game. rueda-de-letras.js v15, extensiones.css v89, sw v341. Recorte: el script de manchas manda confeti/nubes que caen en la fila de rangos al casillero de abajo.
```

```text
Fecha: 20/10/2026 — Palabra Secreta con dibujos. Hoja 4x3 (mismo estilo aprobado) recortada en assets/palabra-secreta/: logo, personaje, casilla, verde, amarilla, gris, racha, stats, dia, gano, perdio, extra. Logo arriba; botón de estadísticas con su ícono; renglón "Palabra de hoy / Palabra extra · Racha" con íconos; casillas del tablero (y del ejemplo de la ayuda) con las imágenes por color (letra oscura sobre amarilla); ayuda = personaje; estadísticas = ícono; final = gano/perdio; "Jugar otra palabra" con el dado. El teclado sigue con colores planos. Estilos bajo .ps-game. Recorte: las manchas chicas van con el dibujo más cercano (distancia a sus píxeles). palabra-secreta.js v16, extensiones.css v90, sw v342.
```

```text
Fecha: 20/10/2026 — Palabra Secreta: el final ("¡La encontraste…!" / "La palabra era…") sale como popup en el medio, adelante del tablero (Gonzalo: abajo quedaba mal). ✕ o tocar afuera lo cierra para ver el tablero, y queda el botón "🏁 Ver resultado" para reabrirlo (compartir, jugar otra). En duelo no se cierra (después sale el resultado del duelo). palabra-secreta.js v17, extensiones.css v91, sw v343.
```

```text
Fecha: 20/10/2026 — Frases en Giro con dibujos. Hoja 4x3 (mismo estilo; personaje: chica rubia de trenza con mate y campera de jean) recortada en assets/frases-giro/: logo, personaje, ficha, espacio, giro, reloj, intentos, racha, pista, comprobar, armada, perdio. Logo arriba; íconos en Intentos/Tiempo del HUD, en "Escena", en la racha y en "Comprobar frase"; fichas y espacios con border-image (9 partes) para que el borde no se deforme con palabras largas; remolino sobre las palabras disponibles mientras giran; paneles: inicio = personaje, frase armada = armada, perdiste = perdio. La racha solo se redibuja si cambia (hud corre 20 veces por segundo). Estilos bajo .fg-game. frases-en-giro.js v9, extensiones.css v92, sw v344.
```

```text
Fecha: 20/10/2026 — Memoria en Giro con dibujos. Hoja 4x3 (mismo estilo; personaje: chico morocho de anteojos redondos y buzo verde agua) recortada en assets/memoria-giro/: logo, dorso, frente, encontrada (recortada a la carta), giro, reloj, racha, ojo, personaje, pares, tiempo, record. Logo arriba; cartas con dorso/frente/encontrada en imagen (proporción .75; tablero limitado a 42vh para que entren 4 filas); íconos de reloj, giro, racha y ojo (fase de memorizar) en el HUD y textos (ponerHtml solo redibuja si cambió); paneles: inicio = personaje, todos los pares = pares, se terminó el tiempo = tiempo. Los símbolos siguen siendo emojis (hoja de 20 símbolos rioplatenses: opcional, pendiente). Recorte: el script corta la línea más vacía entre filas/columnas para separar dibujos que se tocan. memoria-en-giro.js v8, extensiones.css v93, sw v345.
```

```text
Fecha: 20/10/2026 — El Rosco con dibujos. Hoja 4x4 (mismo estilo; personaje: conductor de camisa celeste y moño dorado) recortada en assets/rosco/. Se usan: logo, aciertos, errores, reloj (HUD), pista y escuchar (cuadro de la pista), pasapalabra (botón), personaje (inicio), perfecto / terminado / tiempo (paneles finales). La ruleta y las burbujas de letras con imagen (aro, azul, verde, roja, actual) se probaron y Gonzalo dijo que quedaban mal: el rosco y sus letras quedan como antes (CSS original) y esas imágenes no se subieron. Estilos bajo .rr-game. rosco-rioplatense.js v12, extensiones.css v94, sw v346.
```


```text
Fecha: 22/10/2026 — Inicio web más fluido (fff5a2c, publicado en main).
Pedido de Gonzalo: entrar con pantalla oscura completa, sin el logo y la barra intermedios; evitar que los iconos del menú aparezcan después.
Cambio: index.html precarga el splash y los iconos visibles, elimina el logo y la barra HTML, y deja de esperar los fondos de MUNDO antes de mostrar el menú. sw.js incorpora esas imágenes a la caché.
Comprobación: Chromium móvil con carga demorada del icono de Tienda; pantalla oscura al comienzo, menú descubierto con iconos cargados y sin errores JS. Pruebas entrada-dominio y migracion-dominio OK.
Límite: el primer logo grande está en res/drawable/splash.png del AAB Android v16; el cambio web no lo modifica. La barra de URL en una TWA depende de la verificación Android del dominio y requiere comprobación en dispositivo.
```

```text
Fecha: 22/10/2026 — Pantalla de carga (Gonzalo, versión 17 prueba interna: "volvé mi splash; nunca más pantalla negra ni la barrita de carga de arriba"). Vuelve el splash de siempre: fondo violeta #160B24 (no negro), logo + "Girá y Adiviná" dentro del HTML al instante, barra dorada abajo que avanza sola; cuando baja la ilustración grande aparece encima; se cierra con la barra al 100% recién cuando están listos los íconos del menú, el logo, el mate y las banderas del inicio (que vuelven a cargar sin loading="lazy": con lazy se veía el inicio a medio dibujar, solo las olas). Reapertura antes de 20 min: corta. Tope 8 s (2,5 s si volvió). El ida y vuelta al dominio anterior (?comprobar_partida=1) ya no oculta la página (negro): pone una tapa con logo y barra; migrar.html y el puente de github.io también tienen fondo violeta, logo y barra. La barrita blanca de arriba es de Chrome/Android al pasar por gvelazcamp.github.io (origen que la TWA 17 no tiene como confiable): se saca en el AAB agregando gvelazcamp.github.io como "additional trusted origin" (su assetlinks ya tiene las dos huellas). Test entrada-dominio: el logo del puente no cuenta como visita. sw v349.
```

```text
Fecha: 22/10/2026 — Carga como cualquier juego (Gonzalo: "entro al juego, pantalla negra como todos los juegos, y este splash"): negro → la ilustración grande (assets/splash.webp?v=4, recomprimida de 310 a 180 KB para que aparezca antes) con la barra dorada → menú. Sin el logo chico ni fondo violeta en la carga; la barra aparece junto con la ilustración. La ilustración se ve SIEMPRE (también al reabrir antes de 20 min): mínimo 1,8 s la primera vez, 0,8 s al reabrir. El splash va arriba de todo (z-index máximo): ningún aviso (racha, logros) se ve encima. El ida y vuelta al dominio anterior también es negro. sw v350.
```

```text
Fecha: 22/10/2026 — El Rosco: se quejaron de que no veían "Pasapalabra" (con el teclado abierto quedaba debajo, tapado). Ahora el botón va en la misma fila que la respuesta y "Enviar" (ícono arriba, texto chico), siempre a la vista arriba del teclado. Placeholder "Tu palabra" (el anterior se cortaba). rosco-rioplatense.js v13, extensiones.css v95, sw v351.
```

```text
Fecha: 22/10/2026 — Extensiones: al girar (mudanza de Sopa Fugaz, botón Girar de Rueda de Letras) sonaba el ruido de la ruleta del juego principal (sonarRuletaGiro, a propósito desde el diseño original) y Gonzalo lo vio como bug. Ahora usan sonarGiroExt() (index.html): un "fiuu" corto y suave sintetizado (respeta el sonido del juego). El ruido de la ruleta queda solo para la ruleta principal. No reusar sonarRuletaGiro en extensiones. sopa-fugaz.js v9, rueda-de-letras.js v16, sw v352.
```

```text
Fecha: 22/10/2026 — Carga, según el video de Gonzalo (versión 17): Android muestra su pantalla oscura y después la de la TWA en violeta #160B24 (sale del AAB, no del juego); después el juego pasaba a negro, se asomaba la fila de abajo del menú (Ruleta de premios / Ranking / Objetivos) y al final la ilustración y el menú se veían encimados. Arreglo: (1) el fondo de la carga del juego es el mismo violeta #160B24 que la pantalla de Android, así no hay salto violeta→negro; (2) html.cargando oculta todo el juego (visibility, sin tocar el deslizado) hasta que termina la carga, con tope de 12 s; (3) al cerrar, primero la ilustración y la barra se apagan al violeta y recién después aparece el menú (nunca los dos encimados). Si en la versión 18 se cambia el color de la pantalla de carga de Android, cambiar también #160B24 en el head de index.html (html, #splash y la tapa de comprobar_partida). sw v353.
```

```text
Fecha: 22/10/2026 — Fin de la carga (Gonzalo: "que termine el splash y entre al juego, no que desaparezca y aparezca"): ya no pasa por el violeta. El menú queda listo atrás y la ilustración se abre con un zoom suave (opacidad 0 y escala 1,08 en 0,5 s), entrando directo al juego. sw v354.
```

```text
Fecha: 22/10/2026 — Aviso "¡Hay una versión nueva!" para la app de Android (Gonzalo). Ventana #capaActualizar (logo, texto, "📲 Actualizar ahora" → https://play.google.com/store/apps/details?id=io.github.gvelazcamp.twa, "Más tarde"), una vez por día como máximo (gya_aviso_actualizar_dia), después del splash y antes del popup diario (avisoActualizarApp en tutChequearBienvenida). Cómo sabe la versión instalada (gya_app_version): la 16 abre github.io y el puente (repo gira-y-adivina-rioplatense, si document.referrer es android-app://) agrega ?app=16 → migrar.html lo pasa → index.html lo guarda; la 17 abre con ?comprobar_partida=1 (= 17); desde la 18 el start_url de la app debería traer ?app=18 (además de comprobar_partida). En el navegador no hay número y no se avisa. VERSION_APP_PLAY (index.html) = la versión que está en PRODUCCIÓN: hoy 16 → nadie ve el aviso. Cuando Google apruebe la 17 en producción, poner 17 y los de la 16 lo ven. Prueba: index.html?probaractualizar=1. No se puede actualizar "adentro" del juego: el aviso de actualización nativo de Google (In-App Updates) necesita código Android en la app. sw v355.
```

```text
Fecha: 22/10/2026 — Silabario Rioplatense con dibujos. Hoja 4x3 (mismo estilo; personaje: chica morena de rodetes con enterito de jean) recortada en assets/silabario/: logo, ficha, ficha_sel, ficha_usada, mezcla, reloj, aciertos, errores, personaje, perfecto, terminado, tiempo. Logo arriba; íconos en el HUD; fichas del tablero con border-image (crema; elegida = magenta; usada = gris); remolino "mezcla" sobre el tablero mientras se reordena; paneles: inicio = personaje, final = perfecto / terminado / tiempo. Estilos bajo .sb-game. silabario-rioplatense.js v15, extensiones.css v96, sw v356.
```

```text
Fecha: 22/10/2026 — 100 Rioplatenses Dicen con dibujos. Hoja 4x5 (mismo estilo; personaje: conductora de saco azul con hombreras doradas y micrófono) recortada en assets/cien/: logo, oculta, revelada, error, c_<id de CIEN_CATEGORIAS> (12 temas), personaje, gano, perdio, record. Logo arriba; íconos dibujados en los gajos de la ruleta y en el chip del tema (en vez de los emojis); cruces de error en imagen (apagadas hasta usarse); filas del panel con border-image (azul oculta, dorada descubierta); conductora en la pantalla de inicio; final con record (mejor marca) / gano (alguna ronda con 4+) / perdio. Estilos bajo .cr-game. cien-rioplatenses.js v8, extensiones.css v97, sw v357.
```

```text
Fecha: 22/10/2026 — Tutti Frutti: volvió el sonido del "¡BASTA!" (Gonzalo: "se fue"). Se había perdido el 04/10 al sacar el modo papel y lápiz (#824): el modo online solo hacía sonar el "uy" cuando lo cantaba otro y nada si lo cantabas vos. Ahora en cortarRonda suena siempre el ta-taaa de antes (523 → 392 Hz); si lo cantaste vos, además una fanfarria corta; si fue otro, después el "uy". tutti-frutti.js v65.
```

```text
Fecha: 22/10/2026 — 100 Rioplatenses Dicen con dibujos (salió publicado junto con el arreglo del BASTA, #10). Hoja 4x5 (mismo estilo; personaje: conductora de saco azul con hombreras doradas y micrófono) recortada en assets/cien/: logo, oculta, revelada, error, c_<id de CIEN_CATEGORIAS> (12 temas), personaje, gano, perdio, record. Logo arriba; íconos dibujados en los gajos de la ruleta y en el chip del tema (en vez de los emojis); cruces de error en imagen (apagadas hasta usarse); filas del panel con border-image (azul oculta, dorada descubierta); conductora en el inicio; final con record / gano (alguna ronda con 4+) / perdio. Estilos bajo .cr-game. cien-rioplatenses.js v8, extensiones.css v97.
```

```text
Fecha: 22/10/2026 — Ahorcado Rioplatense con dibujos. Hoja 4x3 (mismo estilo; personaje: gaucho joven con boina, pañuelo rojo y mate) recortada en assets/ahorcado/: logo, horca (estructura de madera sin muñeco), casilla, casilla_ok, vida, vida_perdida, pista, ruleta, personaje, gano, perdio, record (vida/vida_perdida/pista/ruleta quedan para usar). Logo arriba; ruleta y chip de categoría con los íconos de 100 Rioplatenses (assets/cien/c_<id>: mismos 6 temas); el muñeco (p0..p5, misma lógica) se dibuja en SVG encima de la estructura de madera (viewBox 315x309, cuelga en x=245); letras de la palabra en casillas (violeta vacía, crema descubierta); paneles: inicio = personaje, fin = record / gano / perdio. El modo por turnos sigue con los mini muñecos SVG de antes. Estilos bajo .ah-game. ahorcado-rioplatense.js v12, extensiones.css v98, sw v359.
```

```text
Fecha: 22/10/2026 — El Rosco: reclamo de un jugador ("pronóstico del tiempo" le daba mal; la respuesta es PRONOSTICO). Ahora vale(d,valor) acepta la palabra, sus alternativas y también la palabra seguida de un complemento corto "de/del/de la/de los…" (máx. 12 letras más). PRONOSTICO además tiene alternativas explícitas (del tiempo / de tiempo / del clima). Si llegan más reclamos de palabras del Rosco: agregar alternativas en rosco-rioplatense-datos.js (6.º elemento) y correr node tests/auditar-palabras.cjs --md.
```

```text
Fecha: 22/10/2026 — Impostor: la elección de categoría ahora son tarjetas ilustradas (hoja 4x2 de ChatGPT recortada en assets/impostor/cat_<id>.webp, 300x340; también cat_bloqueada sin usar). Grilla de 3 columnas, "Mezcla" centrada abajo, nombre corto en la franja oscura (CORTO en impostor.js), la última elegida brilla dorada. Tocar una sigue arrancando la ronda como antes. impostor.js v7, extensiones.css v99, sw v361.
```

```text
Fecha: 23/10/2026 — ¿Quién soy?: arte nuevo (hoja 3x3 de ChatGPT recortada en assets/quien-soy/: logo, como, frente, ok, paso, reloj, tiempo, trofeo, fondo). Inicio con logo + dibujo de cómo se juega + íconos de acerté/paso; la partida tiene de fondo el escenario de TV (oscurecido al centro para que la palabra se lea), cronómetro al lado del tiempo, el chico con el celular en la frente durante la cuenta 3-2-1 y un ícono que salta al acertar/pasar (el destello verde/naranja ahora es una capa encima). Final con trofeo si es récord o despertador si no. Las categorías siguen como botones hasta que Gonzalo mande la hoja de tarjetas (prompt 1). quien-soy.js v9, extensiones.css v100, sw v362.
```

```text
Fecha: 23/10/2026 — ¿Quién soy?: la elección de categoría ahora son tarjetas ilustradas (hoja 3x2 de ChatGPT recortada en assets/quien-soy/cat_<id>.webp, 300x400). Grilla de 3x2, nombre corto en la franja oscura ("Cosas de la casa" → "Casa"), la última jugada brilla dorada. quien-soy.js v10, extensiones.css v101, sw v363.
```

```text
Fecha: 23/10/2026 — 100 Rioplatenses Dicen: la conductora ya no queda abajo de la ruleta; ahora aparece en un popup de bienvenida al abrir el juego (#crBienvenida) que explica cómo se juega (tema, 6 respuestas, 3 errores, 3 rondas ×1/×2/×3, jugar con un amigo). Se cierra con "¡A jugar!", ✕ o tocando afuera, y se vuelve a abrir con "❓ Cómo se juega" (reemplaza el desplegable viejo). cien-rioplatenses.js v9, extensiones.css v102, sw v364.
```

```text
Fecha: 23/10/2026 — ¿Quién soy?: logo re-recortado entero (el corte entre columnas le comía el borde del signo de pregunta) y centrado en el inicio. El ícono del juego en Extensiones ahora es ese logo sobre un cuadrado violeta (assets/quien-soy/icono.webp, reemplaza logo-quien-soy.svg). Ojo: como assets/ es cache-first, se bumpeó CACHE_NAME para que llegue el logo nuevo. extensiones.js v47, extensiones.css v103, sw v365.
```

```text
Fecha: 23/10/2026 — ¿Qué número soy?: arte nuevo con tema bingo (hoja 3x3 de ChatGPT recortada en assets/que-numero-soy/: logo, como, bolilla, facil, medio, dificil, candado, revela, fondo; la bolilla se redondeó con espejo porque venía achatada). Inicio con logo + dibujo de cómo se juega + candado en el aviso; los rangos 1 a 10/50/100 tienen una bolilla, tres bolillas o el bombo. El número sale escrito dentro de una bolilla dorada gigante sobre el estudio de bingo (más chico si es 100). Final con el chico sorprendido y la bolilla con el número. Ícono en Extensiones: assets/que-numero-soy/icono.webp (reemplaza logo-que-numero-soy.svg). que-numero-soy.js v7, extensiones.js v48, extensiones.css v104, sw v366.
```

```text
Fecha: 23/10/2026 — Bomba: arte nuevo (hoja 3x3 de ChatGPT recortada por cajas en assets/bomba/: logo, como, bomba, chispa, pasar, micro, boom, perdedor, fondo). Inicio con logo + dibujo de cómo se juega, chispa en el aviso y micrófono en el botón del árbitro por voz. En la partida la bomba (con una chispa que titila en la mecha) late con el tic-tac sobre el cuarto con luces de alarma, y el botón Pasar lleva las manos pasando el celular. Al explotar: nube de explosión con el chico tiznado y "¡BOOM!". Ícono en Extensiones: assets/bomba/icono.webp (reemplaza logo-bomba.svg). bomba.js v13, extensiones.js v49, extensiones.css v105, sw v367.
```

```text
Fecha: 23/10/2026 — Canta la Canción: arte nuevo tema karaoke (hoja 4x3 de ChatGPT recortada por cajas en assets/canta/: logo, como, micro, arriba, abajo, jurado, parlante, vale, novale, crono, trofeo, fondo). Inicio con logo + dibujo de cómo se juega; el botón para arrancar es el micrófono dorado; el escenario de karaoke de fondo en todas las pantallas del juego; cronómetro detrás del aro del tiempo; la votación con la mesa del jurado, pulgares ilustrados (el no elegido se apaga) y parlante en "Escuchar de nuevo"; resultado con festejo de notas / micrófono roto y trofeo al ganador. Ícono en Extensiones: assets/canta/icono.webp (reemplaza logo-canta-la-cancion.svg). canta-la-cancion.js v12, extensiones.js v50, extensiones.css v106, sw v368.
```

```text
Fecha: 23/10/2026 — Mímica rioplatense: arte nuevo tema teatro (hoja 4x3 de ChatGPT recortada por cajas en assets/mimica/: logo, como, facil, media, dificil, accion, aplausos, pasar, foco, telon, trofeo, fondo). Inicio con logo + dibujo de cómo se juega y las cartas de dificultad con su dibujo (mate y cepillo / claqueta y pelota / ornitorrinco). Las pantallas del juego usan el escenario con telones de fondo (se ocultan las tiras CSS del telón ahí); foco sobre "Sube al escenario", claqueta en ¡Acción!, flecha en Pasar, aplausos en ¡Adivinaron!, telón cerrándose al fin del turno y trofeo con máscaras al ganador. Ojo: la imagen de cómo se juega usa la clase mim-como-img porque .mim-como ya es el texto desplegable. Ícono en Extensiones: assets/mimica/icono.webp. mimica.js v6, extensiones.js v51, extensiones.css v107, sw v369.
```

```text
Fecha: 23/10/2026 — Tutti Frutti: categorías como tarjetas ilustradas (hoja 4x3 de ChatGPT recortada en assets/tutti/k_<id>.webp, 300x368; la elegida brilla con ✓ verde, la no elegida queda gris; contador "N de 12"). Logo chico arriba y popup de bienvenida (#tfBienvenida) con el logo grande, el dibujo de los amigos (assets/tutti/como.webp, con una letra al azar escrita en la ficha) y la explicación (letra, ¡BASTA!, puntos 10/5/20, mejor de 3). Sale solo la primera vez (gya_tutti_bienvenida) y se reabre con "❓ Cómo se juega". tutti-frutti.js v66, extensiones.css v108, sw v370.
```

```text
Fecha: 23/10/2026 — Tutti Frutti: se sacó el logo chico de la pantalla de inicio (Gonzalo: ya está en el popup de bienvenida). Arriba queda solo "❓ Cómo se juega". tutti-frutti.js v67, sw v371.
```

```text
Fecha: 23/10/2026 — Regla de Gonzalo: el popup de inicio que explica el juego sale SIEMPRE al entrar al juego (no solo la primera vez). Se cambió Tutti Frutti (bienvPendiente: sale al abrir, no al volver de una partida; ya no usa gya_tutti_bienvenida) y Palabra Secreta (abrir() llama siempre a ayuda()). 100 Rioplatenses, Ahorcado, Frases y Memoria ya lo hacían así. tutti-frutti.js v68, palabra-secreta.js v18, sw v372.
Pendiente: la conductora de 100 Rioplatenses (assets/cien/personaje.webp) vino cortada arriba de la frente en la hoja original; se le pasó a Gonzalo un prompt para regenerarla sola.
```

```text
Fecha: 23/10/2026 — 100 Rioplatenses: conductora nueva y completa (Gonzalo la regeneró sola en ChatGPT; assets/cien/personaje.webp, 207x520, reemplaza la que venía cortada en la frente) y un poco más grande en el popup de bienvenida. Resuelve el pendiente anterior. extensiones.css v109, sw v373.
```

```text
Fecha: 23/10/2026 — Tutti Frutti: la pantalla de inicio entra entera sin scroll en cualquier celular (iPhone incluido). Categorías en 4 columnas x 3 filas con ancho que se achica según la altura de pantalla (calc con 100dvh - 340px), nombres cortos en las tarjetas (País / ciudad, Fruta/verdura, Peli / serie, Animal, Famoso), "Cómo se juega" al lado del título de categorías, Tiempo en una fila, y "Crear sala" + código + Unirme en una sola fila. No se tocó el deslizado: solo se achicó el contenido. Probado en 320x568, 360x640, 360x740, 375x548, 390x664, 414x715 y 430x750. tutti-frutti.js v69, extensiones.css v110, sw v374.
```

```text
Fecha: 23/10/2026 — Tutti Frutti ya no pide pantalla completa (PantallaFija.activar({completa:false}) y sin PantallaFija.entrar() al abrir): así no sale el aviso de Chrome "Para salir de la pantalla completa, arrastrá desde arriba…" que tapaba el botón ¡A jugar!. Sigue sin apagarse la pantalla y con el "atrás" bloqueado durante la partida. Ese aviso es de Chrome/Android, no depende del dominio. Los demás juegos de previa (Quién soy, Qué número, Bomba, Mímica, etc.) siguen con pantalla completa. pantalla-fija.js v6, tutti-frutti.js v70, sw v375.
Pendiente (para una próxima versión de la app en Play, v18): poner la TWA en modo "fullscreen" (display fullscreen en la config de Bubblewrap/manifest) para que la app sea pantalla completa siempre y el aviso no aparezca en ningún juego.
```

```text
Fecha: 23/10/2026 — Tutti Frutti vuelve a pantalla completa (Gonzalo la prefiere). Para que el aviso de Chrome no tape ¡A jugar!, la pantalla completa se pide al cerrar el popup de bienvenida (o al volver a la pantalla de inicio sin popup), no al abrir el juego. Queda en pantalla-fija.js la opción activar({completa:false}) por si se necesita en otro juego. tutti-frutti.js v71, sw v376.
```

```text
Fecha: 23/10/2026 — PantallaFija.entrar() ya no pide pantalla completa si la app abre en modo fullscreen (display-mode: fullscreen). Preparado para la v18 de Play: al generar el paquete en PWABuilder elegir Display mode "Fullscreen" (o "Fullscreen sticky"); así toda la app es pantalla completa y el aviso de Chrome "Para salir de la pantalla completa…" no aparece en ningún juego. Mientras tanto (v16/v17) el aviso sigue saliendo unos segundos al entrar a los juegos de previa. pantalla-fija.js v7, sw v377.
```

```text
Fecha: 23/10/2026 — Juegos de previa (¿Quién soy?, ¿Qué número soy?, Bomba, Mímica, Canta la Canción, Impostor) igual que Tutti Frutti: al entrar sale un popup de bienvenida (PantallaFija.bienvenida(contenedor,{logo,alt,items})) con el logo grande y 4 renglones de cómo se juega + "¡A jugar!". La pantalla completa se pide al cerrarlo (no al abrir), así el aviso de Chrome no tapa botones. Se sacó el logo de las pantallas de inicio (ya está en el popup). PantallaFija.salir() borra el popup si quedó abierto. Contra Reloj (solo Gonzalo) sigue como estaba. pantalla-fija.js v8, quien-soy v11, que-numero-soy v8, bomba v14, mimica v7, canta-la-cancion v13, impostor v8, extensiones.css v111, sw v378.
```

```text
Fecha: 23/10/2026 — Trailer promocional de prueba: promo/trailer.html (girayadivina.com/promo/trailer.html, noindex). Video en HTML 9:16 de ~87 s, estilo trailer, con ▶/⏸, ⏹, saltar escenas, barra de tiempo, sonido sintetizado + música de partida, y botón ⛶ para ocultar controles y grabar la pantalla. Escenas: 1 Intro "Tipooo… un juego bien rioplatense", 2 Ruleta (gira, cae $800, consonantes, comprar vocal, QUIEBRA, pierde el turno), 3 Vencé al Tío del Asado + coleccionable + sello, 4 Recorré Uruguay (mapa con ruta), 5 Extensión Argentina, 6 Puzzle en vivo de a dos, 7 Ahorcado de a dos, 8 Tutti Frutti con BASTA y puntaje, 9 Más de 18 extensiones, 10 Final con logo, Google Play y web. Todo se dibuja desde el tiempo T (se puede pausar/saltar); ?e=N abre en la escena N. Gonzalo lo revisa y marca qué cambiar.
```

```text
Fecha: 23/10/2026 — Trailer (promo/trailer.html): se sacó la música de partida (a Gonzalo le molestaba) y se puso una banda de suspenso sintetizada estilo trailer de juego: zumbido grave de fondo, latidos en la intro, bombo + bajo + hi-hat (progresión Am-F-C-G a 100 bpm), arpegio que sube la tensión desde la escena 3 y acorde grande en el final. Va sincronizada con el tiempo T (pausa/saltos).
```

```text
Fecha: 23/10/2026 — Trailer escena 2 (Ruleta) rehecha como copia de una partida real: tarjetas Vos/Sofi con ronda/total y "turno", tablero con el marco fondo-lab-toxico y las fichas del juego, aviso, reloj, botones Girar/Comprar vocal/Resolver y teclado A-Z. La ruleta aparece encima como en el juego ("Girando…" y lo que salió). Secuencia: $800 → L → compra E → QUIEBRA → turno de Sofi → PIERDE TURNO → Vos resuelve y se ve DULCE DE LECHE completa con "¡RESUELTO!". Escena de 20 s.
```

```text
Fecha: 23/10/2026 — Tutti Frutti: resultados de la ronda en grilla tipo planilla (pedido de Gonzalo con imagen de referencia). Título "RESULTADOS · RONDA X DE Y"; cada casilla = palabra + puntos; ⚠️ dudosa en amarillo (tocarla explica por qué), salvada en verde, anulada tachada en rojo; la tuya dudosa tiene botón verde "🙋 Apelar"; las de otros dudosas tienen el sumador −/+ (0·5·10·20); las ✓ de otros tienen un botoncito ❌ en la esquina para anular; columna/fila TOTAL rosa (dorada la del que más sumó, con 🏆 en el nombre; 🏁 al que cantó BASTA). Frase abajo: "X va ganando… y tu «Y» salió en amarillo." Celular parado: hacia abajo (categorías en filas, jugadores en columnas) — Gonzalo lo prefiere así; acostado/pantalla ancha: jugadores en filas como la imagen. Se mantiene la tabla de puntos acumulados. tutti-frutti.js v72, extensiones.css v112, sw v379.
```

```text
Fecha: 23/10/2026 — Tutti Frutti resultados: con 4 o más jugadores las columnas se achican (56px mínimo) para que entren sin cortarse en el celular parado. Recordatorio: "🙋 Apelar" sale en tu palabra amarilla solo en partidas con amigos; contra bots, en tu amarilla sale el sumador −/+ (vos decidís). tutti-frutti.js v73, sw v380.
```

```text
Fecha: 23/10/2026 — Tutti Frutti contra bots: arreglo de "los bots quedan todos en 0". Los bots entregaban sus respuestas con 0,4–1,1 s de demora después del BASTA; si se tocaba "▶ Continuar" rápido (o el anfitrión publicaba antes), los resultados salían sin sus palabras. Ahora respuestasBots() las entrega al instante. Además, con 4+ jugadores la letra de las casillas es más chica y las palabras largas se cortan con guion en vez de por la mitad. tutti-frutti.js v74, extensiones.css v113, sw v381.
```

```text
Fecha: 23/10/2026 — Lobby de Extensiones: Tutti Frutti y Puzzle pasan a ser los dos primeros de "Más juegos" (intercambiados en el catálogo de extensiones.js con Sopa Fugaz y Rueda de Letras, que quedan donde estaban ellos). extensiones.js v52, sw v382.
```

```text
Fecha: 23/10/2026 — Popup "¡Llevá el juego en tu celular!" (#capaPlayWeb en index.html, funciones esAndroidNavegador() y avisoPlayWeb()). Solo en el navegador de un celular Android, en la pantalla de inicio limpia (sin ?parámetros de invitación, sin extensión abierta ni otra ventana), una sola vez por visitante (gya_aviso_play_web en localStorage = descargar/navegador/cerrado; sessionStorage evita repetirlo en la misma sesión). Sale al terminar la carga, antes del tutorial de bienvenida; al cerrarlo sigue el flujo normal (tutChequearBienvenida). Botón dorado → ficha de Play (nueva pestaña, sin redirección automática); "Continuar jugando en el navegador", ✕, Escape o tocar afuera lo cierran.
Detección de la app (TWA) — alcanza con una señal para NO mostrarlo: referrer android-app://, gya_origen_app="playstore", gya_app_version>0 (?app=N o ?comprobar_partida=1 del start_url, también lo marca la PWA instalada), llegada desde gvelazcamp.github.io (puente de la v16), o display-mode standalone/fullscreen/minimal-ui. ?probarplay=1 lo fuerza para probar. No requiere actualizar la app de Play. sw v383.
```

```text
Fecha: 23/10/2026 — Carga más rápida de imágenes (Gonzalo: "los íconos tardan un poquito en Social, Tienda y Extensiones" y "no carga todo de arranque").
- Inicio: los adornos eran PNG enormes (banderas 1 MB, mate 0,8 MB, pequeños desafíos 0,9 MB, tagline 0,7 MB, más para disfrutar 0,4 MB). Ahora usa assets/decor/*.webp al tamaño que se ven (~160 KB en total) y assets/logo-inicio.webp (840 px) para el logo del inicio. Los PNG originales quedan en el repo. Las imágenes de Sala TV y de la expansión (pantallas ocultas) bajan con fetchpriority="low" para no competir con el inicio. Con internet lento (4 Mbps) la carga pasó de ~18 s a ~12 s.
- Tienda: las grillas usan miniaturas en assets/mini/ (tableros 480 px, ruedas/marcos/sobres/shop 300 px, fichas 260 px; 17,7 MB → 3,2 MB). Si se agrega un tablero, rueda, ficha, marco, sobre o ítem de shop nuevo, HAY QUE generar también su miniatura en assets/mini/<carpeta>/<nombre>.webp (mismo nombre, siempre .webp; los marcos frame-x.png → mini/frames/frame-x.webp).
- precargarPantallas(): 3,5 s después del load, en un momento libre, baja de a poco las imágenes de la Tienda, los íconos de Extensiones y la imagen de Social (no lo hace con ahorro de datos). Extensiones ya no usa loading="lazy" en los íconos.
- assets/social/promo-redes.webp achicada a 720 px (355 → 155 KB). sw v384, extensiones.js v53.
```

```text
Fecha: 23/10/2026 — Puzzle: arte nuevo (hoja 4x3 de ChatGPT recortada en assets/puzzle-arte/: logo, como, solo, vivo, c_dibujo, c_aventura, c_heroe, c_gigante, c_ciudad, c_p3d, completo, fondo; icono.webp para el lobby). "Cómo jugar" ahora tiene logo + dibujo de los dos amigos armando en vivo y sale SIEMPRE al entrar (salvo si se entra con invitación a una sala). En "Elegí el puzzle" las categorías son tarjetas con dibujo (el select #elCat queda oculto y sigue mandando; la tarjeta 3D hace clic en #el3d, que queda oculto). El tablero tiene de fondo la mesa de madera (fondoMesa(): patrón del canvas, oscurecido; si no carga, el degradé violeta de antes). Trofeo arriba de "¡Puzzle completo!". puzzle.html v44, puzzle.js v44, extensiones.js v54, sw v385.
```

```text
Fecha: 23/10/2026 — Puzzle "Cómo jugar" entra sin scroll en cualquier celular: 6 renglones cortos (En vivo resaltado primero, arrastrar/girar/pellizcar, se pega sola, imagen chiquita y Guía, qué hay en Elegir, se guarda solo) en vez de 11, y logo/dibujo/letra que se achican según la altura (dvh + media queries de 700 y 600 px). Probado en 320x568, 360x640, 375x667, 390x740 y 412x800. puzzle.html v45, puzzle.js v45, sw v386.
```

```text
Fecha: 23/10/2026 — Fichas ⚡ de las extensiones, EN PRUEBA SOLO PARA GONZALO (Fichas en extensiones.js; activo() = esGonzalo(); para el resto todo sigue gratis). Cada juego tiene sus fichas: 3, +1 cada 30 min (gya_fichas_ext en localStorage). Se gasta 1 al empezar partida/nivel en solitario en: Sopa Fugaz (iniciarRonda), Rueda de Letras, Frases en Giro, Memoria en Giro (comenzar), El Rosco, Silabario, Ahorcado (iniciar), 100 Rioplatenses (iniciar, salvo duelo) y Moon Tap (jugar): una línea `if(window.Fichas&&!Fichas.usar(id,fn))return;` al principio de cada una. NO cobran: duelos con amigos, juegos de previa, Tutti Frutti, Puzzle, Palabra Secreta. Se ven: chip "⚡⚡⚡ +1 en mm:ss" arriba a la derecha dentro del juego (con animación "−1 ⚡" al gastar) y en cada tarjeta de la lista. Sin fichas: cartel con cuenta regresiva, "Recargar 3 fichas · 🪙150" (gastarMonedas), "Probá <otro juego> · tiene ⚡⚡⚡" y "Esperar". Las vidas del juego principal no se tocan. Pendiente si gusta: abrirlo a todos (cambiar activo()), y "Fichas infinitas 1 h" en la Tienda.
Nota: hay un error viejo (no de las fichas) en Ahorcado: si se sale y se vuelve a entrar mientras gira la ruleta, el giro anterior tira un error en consola (línea 116, $("#ahPregunta") del juego viejo). No afecta lo que se ve.
```

```text
Fecha: 23/10/2026 — Tutti Frutti: las categorías del campo, revisión y resultados muestran texto sin íconos; las tarjetas ilustradas para elegir categorías se conservan. Contra bots, la propia respuesta dudosa muestra «🙋 Apelar» y abre una revisión donde quien juega elige 0, 5, 10 o 20 puntos; se pueden cambiar mientras siga en resultados. Con amigos, Apelar sigue pidiendo revisión a los demás. En Tutti Frutti ya no se solicita Fullscreen API al cerrar el popup ni al entrar a una partida; así el navegador no muestra el aviso «Para salir de la pantalla completa…» con el dominio. La app conserva su presentación según la configuración de Android. Los bots conservan la probabilidad existente de error de tipeo del 5 % para respuestas de más de 6 caracteres. tutti-frutti.js v75, pantalla-fija.js v9, extensiones.css v115, sw v388.
```

```text
Fecha: 23/10/2026 — Tutti Frutti: por pedido de Gonzalo se retiró la ❌ roja que aparecía en las respuestas válidas de otros jugadores. Nadie puede anular una respuesta validada ni quitarle los puntos mediante votos u objeciones; los mensajes de ese tipo de clientes viejos se ignoran. La apelación de respuestas dudosas se conserva (contra amigos deciden los demás; contra bots el jugador elige los puntos). tutti-frutti.js v76, sw v389.
```

```text
Fecha: 23/10/2026 — Lobby de Extensiones: el chip de rayitos ⚡ en las tarjetas que cobran fichas usa margin-top:auto para quedar alineado al pie de cada tarjeta dentro de su fila, incluso cuando el título o la descripción ocupan distinta cantidad de renglones. No cambia las fichas ni la altura de los textos. extensiones.css v116, sw v390.
```

```text
Fecha: 23/10/2026 — Fichas ⚡ de las extensiones: se habilitaron para todos los perfiles salvo los testers Andrés, Flor, Grace, Juan E, Mari, Romina, Rubén y Vale. La comparación del nombre del perfil ignora mayúsculas, tildes y espacios repetidos. Esos perfiles no ven rayitos ni gastan fichas en los 9 juegos que cobran; el resto mantiene 3 fichas por juego, +1 cada 30 minutos. No se cambian vidas de la ruleta ni juegos que ya eran libres. La identidad actual es el nombre del perfil local (el juego no tiene cuentas autenticadas). extensiones.js v56, sw v391.
```

```text
Fecha: 23/10/2026 — Palabra Secreta también usa fichas ⚡: [CORREGIDO más abajo: ya no hay palabra gratis] cada "Jugar otra palabra" (iniciarPractica) gasta 1 ficha de Palabra Secreta (3, +1 cada 30 min, como las demás). Los testers libres no gastan. Se agregó "palabra-secreta" a JUEGOS en Fichas. palabra-secreta.js v19, extensiones.js v57, sw v392.
```

```text
Fecha: 23/10/2026 — Palabra Secreta es un juego normal como los demás: TODA palabra gasta 1 ficha ⚡, también la primera (antes la del día era gratis). Se cobra en enviar() al primer intento de cada palabra (marca partida.cobrada, así no cobra dos veces); los duelos no gastan. Al entrar, si la palabra guardada ya terminó, arranca una nueva directo; el final siempre ofrece "Jugar otra palabra" (se sacó "Volver a la palabra de hoy") y no se muestran textos de "Palabra de hoy"/"Palabra extra". Regla de Gonzalo: no volver a hablarle de "palabra gratis del día". Probado con usuario común: el 1er intento descuenta, el 2do no. palabra-secreta.js v20, sw v393.
```

```text
Fecha: 23/10/2026 — Recargar 3 fichas ⚡ de una extensión sale 🪙 400 fijo (antes 150), decisión de Gonzalo. PRECIO en Fichas (extensiones.js v58), sw v394.
```

```text
Fecha: 23/10/2026 — PASE DE EXTENSIONES (suscripción de Google Play). Gonzalo creó en Play Console la suscripción `pase_extensiones` (plan `mensual`, US$ 2,99, retrocompatible). Como la app (TWA / Digital Goods API) compra mandando solo el ID de producto y no puede elegir el plan, el anual va en una suscripción APARTE: `pase_extensiones_anual` (plan `anual`, US$ 14,99); el plan `anual` que quedó dentro de `pase_extensiones` hay que desactivarlo. Código: TN_PRODUCTOS_REALES (paseExtDias 31/366, noConsumible) → meta.paseExtHasta; paseExtActivo(); tnRestaurarCompras extiende +3 días mientras Play liste la suscripción vigente (si cancela, se vence solo). Fichas.cobra() no cobra con el pase; el cartel "sin fichas" ofrece el pase (solo dentro de la app de Play). El popup diario capaPromoTienda (antes "Escudos de la ruleta") ahora ofrece el pase Mensual/Anual y solo sale dentro de la app de Play y si no tiene el pase. Tienda: 2 tarjetas nuevas en dinero real. Falta probar una compra real en Android. extensiones.js v59, sw v395.
```

```text
Fecha: 23/10/2026 — Los testers libres de fichas (Juan E, Vale, Andrés, Flor, Grace, Mari, Romina, Rubén: Fichas.libre()) NO ven nada del Pase de extensiones: les sigue saliendo el popup viejo de "Escudos de la ruleta" (#ptEscudos dentro de capaPromoTienda; ptPrepararPopup() elige cuál mostrar), no ven las tarjetas .tn-pase de la Tienda ni el botón del pase en el cartel de fichas. extensiones.js v60, sw v396.
```

```text
Fecha: 23/10/2026 — CORRECCIÓN del popup del pase: Gonzalo quería reemplazar el popup de la PARTIDA DIARIA (el de "premio chico: coleccionable, marco o puntero"), NO el de los Escudos. El de "Escudos de la ruleta" (capaPromoTienda) volvió a estar igual que antes para todos y sigue saliendo segundo. El pase tiene su propio popup #capaPase: sale en lugar del de la Partida Diaria (paseOfrecerHoy: 1 vez por día, gya_promo_pase, solo en la app de Play, sin pase y no tester); la Partida Diaria queda "pospuesta" en Objetivos; "Más tarde" sigue con el de los Escudos. Los testers libres siguen viendo el de la Partida Diaria. Las entradas anteriores de hoy que dicen que el pase reemplazó a capaPromoTienda quedaron viejas. extensiones.js v61, sw v397.
```

```text
Fecha: 23/10/2026 — Video corto promo/video-extensiones.html (~17 s, 9:16, mismo motor que trailer.html): gancho de 3 s "¿Solo jugás a la ruleta? → el tablero RULETA se rompe → HAY 18 JUEGOS MÁS" + desfile de 8 extensiones + puzzle en vivo de a dos (Vos/Sofi con marcador) + "Entrá a Extensiones". Idea de Gonzalo: mostrarlo después de jugar 3 partidas del juego principal. PENDIENTE: NO está en el juego todavía; primero lo revisa Gonzalo.
```

```text
Fecha: 23/10/2026 — Video de Extensiones con la música que eligió Gonzalo ("Grand Prize Fanfare", hecha con Gemini): promo/video-extensiones-musica.mp3 = 0:00.55–0:13.55 + final 0:53.1–0:58.6 con fundido (≈18 s; el golpe final cae cuando aparece el logo). El video toca el mp3 sincronizado con T y los sonidos sintetizados quedan apagados (SINTE=false). A Gonzalo no le gustan los efectos tipo "psh psh" en la música. Versión para ver también en el artifact https://claude.ai/artifact/Y1c7QfJV91NKAqcCyiK3eb.
```

```text
Fecha: 23/10/2026 — El video de Extensiones ya está EN EL JUEGO: sale UNA sola vez (gya_video_ext_visto) cuando el jugador gana por primera vez el 3er paso de una ciudad (pasoActual===2: le faltan 2 partidas para el desafío del rival, tipo El Tío del Asado). Aparece al tocar "Siguiente →" / "Volver al mapa" (videoExtTalVez envuelve la acción que sigue). Pantalla completa negra con iframe promo/video-extensiones.html?embed=1 (sin controles, arranca solo, avisa al terminar con postMessage); "Saltar en 5…" → "Saltar video ⏭" a los 5 s; al final: "Ver Extensiones" (abre el lobby) o "Seguir jugando" (sigue con el paso/mapa). En embed se oculta el botón dibujado del video. Vista previa para Gonzalo en Pruebas: "Vista previa Video Extensiones". sw v398.
```

```text
Fecha: 23/10/2026 — Video de Extensiones: el celular de Gonzalo mostraba el botón dibujado del video y además los botones reales (versión vieja del video en caché). Se subió el iframe a ?embed=1&v=2: al cambiar el video hay que subir ese v. sw v399.
```

```text
Fecha: 23/10/2026 — Tutti Frutti: recuperado el aviso fuerte de ¡BASTA! al cortar una ronda. Ahora sonidoErrorExt suena de inmediato para todos los participantes cuando cualquiera canta BASTA, incluido quien lo canta; antes solo sonaba (450 ms tarde) para los rivales y quien terminaba oía solo los bips suaves. Se conservan los tonos y la revisión de respuestas previa al botón ¡BASTA!. Si se agota el tiempo sin que nadie cante, no se reproduce el aviso. tutti-frutti.js v77, sw v400.
```

```text
Fecha: 23/10/2026 — Inicio y lobby de Extensiones: el título "Extensiones Girá y Adiviná" pasa a "Jugá a las extensiones de Girá y Adiviná" tanto en el botón del inicio como dentro del lobby. El título del lobby puede ocupar varias líneas para no cortarse en teléfonos chicos y se actualizó la traducción al inglés. extensiones.js v62, extensiones.css v117, i18n.js v2, sw v400.
```

```text
Fecha: 23/10/2026 — Video de Extensiones: se trababa un poquito al arrancar. Ahora (1) se empieza a cargar invisible apenas gana el 3er paso (videoExtPrecargar, clase .precarga opacity .01, se limpia sola a los 3 min), mientras mira el cartel de fin; (2) en ?embed=1 el video decodifica todas las imágenes, espera fuentes y música, pinta cada escena una vez tapada con negro, avisa "video-ext-listo" y arranca recién con el mensaje "play" del juego (o solo con &auto=1, como en la vista previa); (3) el "Saltar en 5" cuenta desde que el video empieza de verdad ("video-ext-empezo"). Iframe v=3, sw v400.
```

```text
Fecha: 23/10/2026 — Barra con la dirección (girayadivina.com) que aparece 1–2 s al abrir la app de Play "en frío" (después de mucho rato sin usarla; en caliente no sale). Revisado: Play Console → Enlaces profundos de la v17 (1.0.0.17) tiene girayadivina.com y gvelazcamp.github.io verificados ✓; el juego no usa www. Causa: error de Chrome desde la versión 152 en TODAS las TWA (GoogleChrome/android-browser-helper#624, abierto, sin arreglo; pasa aunque la app sea pantalla completa). No se arregla desde el código del juego ni con la v18.
PENDIENTE (Gonzalo dijo que sí, para más adelante): si Google no lo arregla o le molesta mucho, pasar la app de TWA a Capacitor (el juego adentro de la app, sin Chrome: la barra no puede salir nunca). Costos: nueva mudanza de partidas (el progreso está en el almacenamiento de Chrome), reconectar los pagos de Play (monedas, vidas, sin publicidad, pase de extensiones) con un complemento nativo y armar el paquete con Android Studio. Antes, revisar si una versión nueva de Chrome ya lo arregló.
```

```text
Fecha: 23/10/2026 — Íconos de Extensiones que tardaban en aparecer al entrar. Causa: los logos de la raíz (logo-*.svg/.webp/.png) no están en assets/, así que el service worker los trataba como "red primero, sin caché" y los volvía a bajar cada vez. Arreglo: sw.js ahora sirve de la caché primero TODA imagen/audio del sitio (svg, webp, png, jpg, gif, mp3), esté o no en assets/ (ojo: si se cambia el contenido de un logo con el mismo nombre, subir CACHE_NAME). Además extensiones.js precarga y decodifica los logos del lobby al cargar el juego y los guarda (iconosListos), y las tarjetas usan decoding="sync". Prueba con red lenta: antes 7 pedidos a internet al abrir Extensiones, ahora 0. extensiones.js v63, sw v401.
```

```text
Fecha: 23/10/2026 — REEL para Instagram (lanzamiento en redes): promo/reel.html (~25 s, 9:16). Gancho de 3 s: "SI LA SACÁS EN 3 SEGUNDOS… SOS MÁS RIOPLATENSE QUE EL MATE 🧉" con tablero D_LC_ D_ L_CH_ + cuenta 3-2-1 → "¡DULCE DE LECHE!". Después cortes rápidos reusando las escenas del trailer aceleradas (clip(id,desde,hasta,vel)): Quiebra, Tío del Asado, Uruguay, Argentina, Puzzle de a dos, Tutti Frutti, 18 extensiones, final con logo y Google Play. Música: promo/reel-musica.mp3 (Grand Prize Fanfare 0:00.55–0:20.55 + final 0:53.1–0:58.6; el golpe final cae con el logo). Sin sonidos sintetizados. Para grabar: ⛶ y grabar pantalla. También publicado como artifact para verlo desde el celular.
```

```text
Fecha: 23/10/2026 — Reel: el título del gancho se cortaba a los costados (ahora 7.6cqw y sin zoom de entrada). Después de QUIEBRA se agregó "Pierde turno" (clip e2 14.1–17.6 ×2) y una escena nueva "¿Te tocó PIERDE TURNO? 🛡️ USÁ UN ESCUDO y seguí jugando · Escudos en la Tienda" (e0esc, 2.2 s). Reel ≈ 29 s; música recortada de nuevo (0:00.55–0:24.3 + final 0:53.1–0:58.6) para que el golpe final siga cayendo con el logo.
```

```text
Fecha: 23/10/2026 — Reel con música nueva de Gonzalo ("The Big Reveal", Gemini, 40 s): promo/reel-musica.mp3 = 0:05.05–0:08.25 (suspenso del gancho; el golpe de 0:07.5 cae justo en "¡DULCE DE LECHE!") + 0:14.4–0:39.6 (desde el golpe de 0:15 sube hasta el final; el golpe grande de 0:37 cae con el logo), cruce de 0,3 s. Reemplaza a Grand Prize Fanfare en el Reel (el video de Extensiones sigue con Grand Prize Fanfare).
```

```text
Fecha: 23/10/2026 — Reel auditado: entre 0:03 y 0:05 se veía negro porque los dos clips de la ruleta usan la misma escena (e2) y pintar() la volvía a ocultar; ahora oculta todas las escenas y muestra la actual. La ruleta se va con corte seco antes de QUIEBRA / PIERDE TURNO (no quedan capas encimadas), QUIEBRA más chico (16cqw) para que no se corte. Clips: Quiebra 9.9–13.7, Pierde turno 14.1–16.7; música The Big Reveal recortada 0:05.05–0:08.25 + 0:14.9–0:39.6.
```

```text
Fecha: 23/10/2026 — Reel: el cierre dura 4,8 s para que girayadivina.com se lea bien (≈30 s en total). Se exportó a MP4 1080×1920 (30 fps, H.264 + AAC) cuadro por cuadro con Playwright (T fijo por cuadro, body.limpio) + ffmpeg con promo/reel-musica.mp3, para pasarlo por WhatsApp o subirlo a Instagram. El MP4 no se guarda en el repo (pesa ~18 MB).
```

```text
Fecha: 23/10/2026 — Reel más lento (a Gonzalo le dijeron que iba demasiado rápido): Quiebra/Pierde turno ×1.6, Tío del Asado ×1.9, Uruguay/Argentina ×2.2, Puzzle/Tutti ×2, Extensiones ×1.7, escena Escudo 3 s → ≈36,5 s. Música: The Big Reveal seguida desde 0:05.05 (sin cortes): el golpe de 0:07.5 cae en "¡DULCE DE LECHE!" y el de 0:37 cuando aparece el logo.
```

```text
Fecha: 23/10/2026 — Reel: QUIEBRA casi no se veía. Nuevo tramos(id,nombre,[[desde,hasta,dur]…]) en promo/reel.html: la ruleta gira rápido, QUIEBRA entra a velocidad normal y queda quieta ~1,3 s; lo mismo PIERDE EL TURNO (~0,9 s). Reel ≈38,4 s. Música: The Big Reveal 0:05.05–0:30 + 0:28.125–final (se repite un compás de 1,875 s a 128 BPM para que el golpe de 0:37 siga cayendo con el logo).
```

```text
Fecha: 23/10/2026 — Videos del mapa (ciudades con loop: Durazno, Montevideo, Salto, Tacuarembó, Cabo Polonio) quedaban en NEGRO un rato al entrar. Causas y arreglos:
1) El navegador pide los .mp4 "por partes" (Range → respuesta 206) y el service worker no guardaba las parciales: se bajaban de nuevo cada vez. Ahora sw.js (videoDesdeCache) baja el .mp4 entero una vez, lo guarda (clave sin ?query) y responde las partes (206 con Content-Range) desde lo guardado.
2) En la pantalla de la ciudad, el <video> reemplazaba al dibujo y hasta tener imagen se veía negro. Ahora el dibujo (duraznoImg) queda siempre abajo y da el tamaño; el video va encima (absolute) y aparece con un fundido recién al evento "playing" (clase .listo). Lo mismo en el mapa general (.region video).
3) El <video id="duraznoVideo"> ya no baja durazno-loop.mp4 al abrir el juego (sin src/autoplay; se pone al entrar a la ciudad).
4) precargarVideosMapa(): al abrir el mapa baja de a uno los videos de todas las ciudades (una vez por sesión, no con ahorro de datos) para que queden guardados.
Probado: Range 0-99 / 1000- / -500 responden 206 correcto; un video servido desde la caché arranca en ~60 ms. (El Chromium de pruebas no tiene H.264, se probó con una copia en VP9.) sw v402.
```

```text
Fecha: 24/10/2026 — Al compartir girayadivina.com (Instagram, WhatsApp) la vista previa mostraba el logo cortado: og:image era el ícono cuadrado (icono-512.png) y las redes lo recortan horizontal. Nueva imagen para compartir assets/compartir/og-girayadivina.jpg (1200×630: logo al centro, ruleta a la izquierda, banderas a la derecha, fondo de Montevideo desenfocado); og:image/twitter:image apuntan ahí. Las redes guardan la vista previa vieja un tiempo (Facebook/Instagram: se puede refrescar en developers.facebook.com/tools/debug). sw v403.
```

```text
Fecha: 24/10/2026 — Auditoría de carga ("otra vez algo negro"). CAUSA DE FONDO: cada vez que se publicaba un cambio se subía CACHE_NAME y el service worker borraba TODA la caché, incluidas imágenes de mapas (200–650 KB c/u), videos de ciudades e íconos → después de cada actualización el celular bajaba todo de nuevo y se veía negro/lento. ARREGLO: sw.js ahora tiene una caché aparte y fija para imágenes/audios/videos, CACHE_ASSETS="gya-assets-v1", que NO se borra al subir CACHE_NAME (al activarse, las imágenes/videos de las cachés viejas se pasan a la nueva, así no se baja nada de nuevo). Los .txt/.json de assets (diccionario) siguen en la caché versionada. REGLA NUEVA: subir CACHE_NAME en cada cambio de código como siempre; si se reemplaza una imagen/video con el MISMO nombre, subir CACHE_ASSETS (o mejor, usar otro nombre o ?v=). Además el mapa general pide los dibujos de las ciudades a medida que se acercan a la pantalla (antes los ~19 de golpe, compitiendo) y la precarga de videos del mapa arranca a los 8 s. Probado simulando una actualización: la caché de assets (169 archivos) sobrevive. sw v404. CLAUDE.md actualizado.
```

```text
Fecha: 24/10/2026 — Mapa: al entrar se veía un instante la primera ciudad (Durazno, arriba de todo y a medio cargar, con negro abajo) y después saltaba a la ciudad actual (video de Gonzalo). El scroll a la ciudad actual se hacía en un setTimeout de 80 ms; ahora se hace en el momento, antes de que se pinte (queda el setTimeout como corrección). Así además se piden primero los dibujos de la ciudad donde estás. sw v405.
```

```text
Fecha: 24/10/2026 — CORRECCIÓN (video de Gonzalo: "nunca hacía esto, entraba y estaba todo impecable"): se SACÓ la carga "a medida que te acercás" de los dibujos del mapa (mapaFondoObs, del 24/10) porque al entrar mostraba un cuadro negro y el dibujo se pintaba de a pedazos. Vuelve a ponerse el fondo de todas las ciudades al instante, como antes (ahora salen de la caché fija de assets). Además precargarMapaActual(): al abrir el juego deja bajados y decodificados los dibujos de tu ciudad actual y las de al lado, así el mapa aparece completo desde el primer cuadro (probado: el primer cuadro ya tiene el dibujo). REGLA: el mapa tiene que aparecer completo al entrar; no volver a cargar sus dibujos de forma diferida. sw v406.
```

```text
Fecha: 24/10/2026 — Ciudades con video: al empezar el video la imagen "se agrandaba" (de chico a grande). Causa: el dibujo original (ej. salto.webp, 941×1672) está más alejado que el video (salto-loop.mp4, 886×1552, más cerca). Arreglo: para las ciudades con video se usa como dibujo de fondo el PRIMER CUADRO del video (assets/worlds/<ciudad>-loop-poster.webp, sacado con ffmpeg), mismo encuadre y medida → el fundido al video no cambia nada. fondoCiudad(d) lo elige (mapa general, pantalla de la ciudad y precarga). Si se cambia un video *-loop.mp4, regenerar su poster: ffmpeg -i X-loop.mp4 -frames:v 1 -c:v libwebp -quality 82 X-loop-poster.webp. sw v407.
```

```text
Fecha: 24/10/2026 — Pedido de Gonzalo: "¿no puede ser solo el video, como antes?". En la pantalla de la ciudad vuelve a estar SOLO el video (el dibujo queda oculto, como siempre), sin capas ni fundido. Al video se le pone como poster el primer cuadro del mismo video (fondoCiudad → *-loop-poster.webp): mientras arranca se ve esa imagen dentro del mismo video, del mismo tamaño, nunca negro. En el mapa general también sin fundido (video encima del fondo, con el mismo poster). Al abrir el juego se guarda en el celular el video de tu ciudad actual. sw v408.
```

```text
Fecha: 24/10/2026 — iPhone: cada ícono agregado a inicio tiene su propia memoria; al pasar de la dirección vieja a girayadivina.com (o al reinstalar) arrancaba vacío y pedía registrarse: parecía que se perdía todo (caso Valentina). Nuevo: RECUPERAR PARTIDA POR NOMBRE. En un celular SIN perfil, si escribís un nombre que ya tiene partida guardada (respaldo estado_juego en gya_ranking, grupo usuarios o global), sale "¿Sos vos, NOMBRE?" con 6 avatares; si tocás el que usabas (gya_avatar del respaldo), se copia todo el respaldo (claves gya_/larueda_, menos ESTADO_JUEGO_EXCLUIR) y recarga. Si te equivocás, pide otro nombre. Si el celular ya tiene perfil, sigue el aviso de siempre "ese nombre ya lo usa otro jugador". Funciones: filaPartidaGuardada, mostrarRecuperar, recuperarPartida (#capaRecuperar). La barra arriba en iPhone para los que tenían el ícono viejo no se puede sacar desde el código: tienen que agregar girayadivina.com a inicio de nuevo (Gonzalo les avisa); con esto no pierden la partida. sw v409.
```

```text
Fecha: 24/10/2026 — El Rosco en una sola pantalla (pedido de jugadores: había que deslizar para ver la pista y donde se escribe). ajustarPantalla() usa visualViewport (el alto real con el teclado abierto): con teclado → clase .rr-compacto (se ocultan "⟵ Extensiones" y el logo, HUD y pista más chicos) y la rueda se achica sola para que entren rueda + pista + respuesta; sin teclado, la rueda también se achica si la pantalla es baja. Se recalcula al abrir la ronda, al enfocar/salir del campo y al cambiar el visualViewport. Probado: Pixel 7 con teclado (alto 430) entra todo (respuesta termina en 420); sin teclado igual que antes. En un iPhone SE de 1ª generación (4") con teclado queda ~20 px justo. No se tocó el deslizado (sin overflow/touch-action). rosco v16, extensiones.css v118, sw v410.
```

```text
Fecha: 24/10/2026 — CORRECCIÓN Rosco (Gonzalo: "que vuelva a normal; el problema es que el teclado tapa donde se escribe"; en su Android se tapaba un poquito). Se sacó el modo compacto (.rr-compacto: ocultar logo, achicar rueda/HUD). Ahora el Rosco se ve igual que siempre y ajustarPantalla() solo hace que la ventana del juego (#extShell) mida exactamente lo que queda arriba del teclado (visualViewport.height y offsetTop, sirve para Android que achica la pantalla y para iPhone que pone el teclado encima) y, si el campo de respuesta queda abajo, corre la ventana lo justo para que se vea. Al salir se limpian height/top/bottom del shell. Probado: Android con pantalla de 500 → respuesta termina en 490; iPhone simulado de 430 → 420; logo visible. rosco v17, extensiones.css v119, sw v411.
```

```text
Fecha: 24/10/2026 — Los personajes/logos de los popups de inicio de cada juego tardaban en aparecer. Ahora extensiones.js (precargarIconos → ARTE_POPUPS) baja y decodifica al abrir el juego, 1,5 s después de los íconos, los personaje.webp de los 8 juegos que lo tienen, los logo.webp de 17 juegos y tutti/como.webp + ficha.webp (~0,8 MB, quedan guardados en la caché fija de assets). Probado: 27 imágenes precargadas sin fallos. Sobre "algo verde y azul abajo de las palabras al escribir en el Rosco": el campo ya tiene autocompletar/corrector/ortografía apagados; lo más probable es la manijita del cursor o el subrayado del teclado del celular (no es del juego) — se pidió captura. extensiones.js v64, sw v412.
```

```text
Fecha: 24/10/2026 — Tutti Frutti, "Famoso / banda": "Emanero" salió como mal escrita y sugería "Enero". Arreglos: (1) nueva lista window.TUTTI_BANDAS en tutti-frutti-datos.js (~375 bandas y artistas, sobre todo rioplatenses: cumbia, cuarteto, rock nacional, urbano/trap, folclore, murga/candombe, tango, más bandas internacionales conocidas). Se acepta el nombre completo y sin el artículo inicial ("Vela Puerca", "Piojos"), pero NO la última palabra sola (para que "Los Palmeras" no habilite cualquier palabra). Se sacaron nombres sueltos que son palabras o nombres comunes (Soledad, Rodrigo, Chocolate, Virus…). (2) La sugerencia "Lo correcto es…" en Famoso/Marca/Película ahora solo aparece si Wikipedia confirma que la sugerencia ES de esa categoría (antes alcanzaba con que no dijera que no: por eso "Enero"). Auditoría de palabras OK. tutti-frutti.js v78, tutti-frutti-datos.js v35, sw v413.
```

```text
Fecha: 24/10/2026 — Ruleta de la partida (a Gonzalo, jugando en una sala de a dos, le salió PIERDE TURNO de entrada y dos veces seguido; "era regla"). Antes solo se protegía el primerísimo giro de un usuario nuevo en ¡Jugar ahora! y se permitían hasta 2 PIERDE seguidos. Ahora en hostGirar() — por donde pasan TODOS los giros (anfitrión, invitado vía mensaje "girar", bots, Sala TV, local) — el primer giro de la partida nunca es PIERDE/QUIEBRA y después de un PIERDE o QUIEBRA el siguiente nunca es otro malo (S.girosHechos, S.ultimoMalo; S se crea de nuevo en cada partida). Simulación de 20.000 partidas: 0 primeros giros malos, 0 malos seguidos, ~13% de giros malos. Regla anotada en "Reglas de contenido y visuales". sw v414.
```

```text
Fecha: 24/10/2026 — Sala de a dos: en el turno de un jugador SIN tablero (Vale) el tablero pasaba a liso y las letras se agrandaban; en el turno de Gonzalo (con tablero) se achicaban. aplicarTableroSegunTurno(): en host/guest, si al que le toca no tiene tablero, se usa el tuyo equipado o, si tampoco tenés, el de otro jugador de la sala. Así el tablero y el tamaño de las letras quedan iguales toda la partida. Probado los 4 casos (vos con/sin tablero × turno de cada uno): siempre con marco. sw v415.
```

```text
Fecha: 25/10/2026 — Puzzle (Gonzalo: "una persona nueva o mayor, ¿cómo se da cuenta de que hay puzzle cooperativo?"). El popup de inicio ahora termina con dos botones: "🧩 Armar solo" y "👥 Armar con un amigo" (turquesa, abre directo la pantalla de sala: crear sala / unirse con código). El renglón destacado dice "¿Con alguien? Tocá 👥 Armar con un amigo…". En el selector de arriba "👥 Cooperativo" pasó a "👥 Con un amigo". puzzle.html/puzzle.js v46, sw v416.
```

```text
Fecha: 25/10/2026 — Puzzle (Gonzalo: "lo primero después del popup tiene que ser elegir qué puzzle y cuántas piezas, como en la sala; si no entra directo a un puzzle"). Ahora "🧩 Armar solo" abre "🧩 Elegí tu puzzle" (si no hay uno a medio armar para seguir) y "Empezar otro" también. En esa pantalla, jugando solo, hay botones de piezas: 12, 25, 49, 70, 100, 150, 300 (Aventuras desde 49; Gigantes siguen con 500/1000). En la sala sigue igual ("Elijan el puzzle"). pintarPiezasSolo() en puzzle.html. Probado: elegir 70 → arma 72 piezas (grilla más cercana). puzzle v47, sw v417.
```

```text
Fecha: 25/10/2026 — Puzzles 3D OCULTOS (Gonzalo: "ocultarlo porque tenemos que armarlo bien"). En puzzle.html ver3D() (true solo si el juego de afuera es Gonzalo: parent.esGonzalo()) controla: la tarjeta "3D" y el botón "🧊 Puzzles 3D" de Elegir, y la opción "🧊 3D" del selector de imagen (se quita). En el popup "Cómo jugar" se sacó la mención a los estadios 3D. Para volver a mostrarlos a todos: que ver3D() devuelva true y volver a poner el texto. puzzle v48, sw v418.
```

```text
Fecha: 25/10/2026 — Fichas ⚡ también en Tutti Frutti y Puzzle (pedido de Gonzalo). Mismas reglas que el resto (3 por juego, +1 cada 30 min, recarga 🪙 400, testers libres no gastan). Tutti Frutti: 1 ficha por PARTIDA contra la máquina (una partida = 3 rondas/letras; se cobra en jugarBots y en cada "Revancha" contra bots); con amigos no gasta. Puzzle: 1 ficha por cada puzzle NUEVO que empezás solo (armarElegidoSolo, desde puzzle.html vía parent.Fichas); seguir uno guardado o armar con un amigo no gasta. El cartel "sin fichas" sale arriba del iframe del Puzzle. Probado: 3 puzzles → 0 fichas, el 4.º muestra el cartel. extensiones.js v65, tutti-frutti.js v79, puzzle v49, sw v419.
```

```text
Fecha: 25/10/2026 — Texto: "Jugá a las extensiones de Girá y Adiviná" pasa a "Jugá más juegos de Girá y Adiviná" (botón del menú principal y título del lobby de Extensiones; en inglés "Play more Girá y Adiviná games"). i18n v3, extensiones.js v66, sw v420.
```

```text
Fecha: 25/10/2026 — Tutti Frutti contra la máquina: los bots "Normal" eran muy lentos (Gonzalo completó todo y ellos tenían 2). Nuevos tiempos por categoría (MODOS_BOT): Normal 3,5–5 s (antes 6–9), Difícil 2–3 s (antes 3–4,5), Persona mayor 9–14 s (antes 15–25); siguen +25% en categorías/letras difíciles. También saben un poco más (hab Normal .90–.97, Mayor .75–.90). tutti-frutti.js v80, sw v421.
```

```text
Fecha: 25/10/2026 — Tutti Frutti: el modo Difícil vuelve a como estaba (3–4,5 s por categoría; Gonzalo: "el difícil está bien, como estaba"). Normal (3,5–5 s) y Persona mayor (9–14 s) quedan con los tiempos nuevos. tutti-frutti.js v81, sw v422.
```

```text
Fecha: 25/10/2026 — Tutti Frutti: "Anterior" y "Siguiente" recorren libre todas las categorías en orden (dan la vuelta), estén vacías o completas. Anterior ya no queda gris al principio; Siguiente con el campo vacío pasa a la que sigue en vez de trabar (si hay algo escrito sigue validando la letra). Lo escrito queda guardado. tutti-frutti.js v82, sw v423.
```

```text
Fecha: 25/10/2026 — Tutti Frutti: botón "🚫 Anular una respuesta" arriba de "Puntos (con esta ronda)". Abre la lista de respuestas que suman; tocás la que está mal (aunque el juego la diera por buena, ej. «una» como película) y pasa a 0, tachada en rojo; los puntos se recalculan (el otro puede pasar a 20 si queda único). Cualquiera puede anular; se avisa a todos y queda en el chat; se puede "↩️ Devolver". tutti-frutti.js v83, extensiones.css v120, sw v424.
```

```text
Fecha: 25/10/2026 — Tutti Frutti: "Anular una respuesta" ya no anula directo con amigos: es como Apelar al revés. Al que la pide le sale "Les preguntamos a los demás" y a los demás un popup "X quiere anular «palabra» ¿Vale o no vale?". Con que uno diga ❌ No vale, pasa a 0 y se recalculan los puntos; si dice ✅ Sí vale, queda como estaba y se avisa. Contra bots y "↩️ Devolver" siguen siendo directos. tutti-frutti.js v84, sw v425.
```

```text
Fecha: 25/10/2026 — Tutti Frutti: el botón "🚫 Anular una respuesta" ahora es chico, tipo pastilla como "🙋 Apelar" (rojo), en vez del botón grande. tutti-frutti.js v85, extensiones.css v121, sw v426.
```

```text
Fecha: 25/10/2026 — Tutti Frutti: el popup del pedido de anular ahora pregunta "¿La anulamos?" con botones "🚫 Anular (pasa a 0)" y "✅ No anular" (antes "Sí, vale / No vale" confundía). tutti-frutti.js v86, sw v427.
```

```text
Fecha: 25/10/2026 — REEL del Tutti Frutti: promo/reel-tutti.html (≈29 s, 9:16, mismo motor que reel.html). Gancho de 3 s: "NOMBRE, ANIMAL Y PAÍS CON U… ¿EN 3 SEGUNDOS?" con cuenta 3-2-1 → ULISES / URUBÚ / URUGUAY + ¡BASTA! (cae con el golpe de la música). Después: papelito de la escuela → "ahora es online" (como.webp), sale la letra M, copia de la pantalla de juego (Anterior/Después/Siguiente), ¡BASTA!, grilla de puntos Vos/Sofi (10 única · 5 repetida · 20 si sos el único), "¿Te quieren hacer trampa?" con el Anular de «UNA» (popup ¿La anulamos?, el otro pasa a 20), al mejor de 3 rondas, amigos o bots, y cierre Tutti Frutti + Girá y Adiviná + Google Play + girayadivina.com. Música: promo/reel-tutti-musica.mp3 (The Big Reveal 0:05.05–0:08.25 + 0:14.4–final; el golpe de 0:37 cae con el logo). MP4 1080×1920 exportado cuadro por cuadro (no se guarda en el repo).
```

```text
Fecha: 25/10/2026 — Reel del Tutti Frutti, ajustes de Gonzalo: el gancho ahora dice "ELEGÍ TUS CATEGORÍAS… ¿LAS COMPLETÁS EN 3 SEGUNDOS?" con 6 categorías que entran una por una (Nombre ULISES, Animal URUBÚ, País URUGUAY, Fruta UVA, Marca UMBRO, Profesión UTILERO) y la ficha U. El papelito dura más (4 s) y se escribe a mano palabra por palabra. Reel ≈30,4 s; música The Big Reveal 0:05.05–0:08.25 + 0:13.2–final. Gonzalo va a pedir otra música a Gemini (prompt con los segundos de cada golpe).
```

```text
Fecha: 25/10/2026 — Reel del Tutti Frutti: el botón "🚫 Anular una respuesta" del video salía corrido a la derecha y cortado (la animación pisaba el centrado); ahora queda centrado completo.
```

```text
Fecha: 25/10/2026 — Reel del Tutti Frutti con la música que eligió Gonzalo ("Sudden Victory Lap", desde el segundo 24): promo/reel-tutti-musica.mp3 = 0:23.65–0:54.1 con fundido final de 1,9 s (empieza en 23,65 para que el golpe de 0:26.1 caiga justo en el ¡BASTA! del gancho). Reemplaza a The Big Reveal en este reel.
```

```text
Fecha: 25/10/2026 — Rosco: las palabras se repetían entre partidas (había ~8 por letra y solo ~6 del nivel). Banco ampliado de 203 a 521 definiciones (≈13 a 30 por letra; todas chequeadas con tests/auditar-palabras.cjs: 0 errores, ninguna choca con otro juego). Nueva elección: por letra salen primero TODAS las que no viste (de cualquier nivel, prefiriendo el tuyo) y recién cuando se agotan esa letra vuelve a empezar (Vistas "rosco" en localStorage). Simulado: ~24 partidas seguidas sin repetir ninguna palabra en nivel 1 y ~13 en nivel 4 (24 letras; la K es la que limita). rosco-rioplatense.js v18, datos v5, sw v428.
```

```text
Fecha: 25/10/2026 — Tutti Frutti: se sacó el botón "Después" (si completabas todo con Después nunca llegaba al ¡BASTA!). Quedan solo "⟵ Anterior" y "Siguiente ➜": Siguiente con el campo vacío pasa a la que sigue; con algo escrito valida la letra. Apenas TODAS las categorías tienen una palabra válida (completadas en cualquier orden, con Siguiente o con Anterior) aparece la revisión con el botón ¡BASTA!. Probado con Playwright: saltear las 6 con Siguiente y completarlas solo con Anterior → aparece ¡BASTA!. tutti-frutti.js v87, sw v429.
```

```text
Fecha: 25/10/2026 — Reel del Tutti Frutti: nueva escena "Apelar" antes de "Anular": "¿EL JUEGO NO TE LA RECONOCIÓ?" → MATAMBRE en amarillo ⚠️ +0 → 🙋 Apelar → popup en el celu de Sofi "¿Le sumás los puntos?" → ✅ Sí, vale → pasa a verde +10 → "APELÁ Y SUMÁ TUS PUNTOS · tus amigos deciden si vale". Reel ≈34,4 s; música Sudden Victory Lap 0:23.65 hasta el final del tema (termina natural, fundido de 1 s).
```

```text
Fecha: 25/10/2026 — Reel del Tutti Frutti: la escena de Anular ya no dice "¿Te quieren hacer trampa?" (no es trampa) ni nada que haga pensar que el juego falla; ahora: "¿UNA RESPUESTA NO TE CONVENCE? 🤨" → Anulala y listo.
```

```text
Fecha: 25/10/2026 — Tutti Frutti online: aviso de salida. Si alguien sale de la app en plena ronda (por ej. a buscar en internet), a todos les aparece un aviso chico (el toast de arriba, no frena el juego): "Pepito: ¡no vale hacer trampa! Aviso 1 de 3", y al que salió "Saliste del juego. Aviso 1 de 3". A la 3ª salida en la MISMA ronda pierde los puntos de esa ronda (todo a 0, con 🚫 al lado del nombre en la grilla, y los demás se recalculan: si quedan únicos suman 20). Se cuenta con visibilitychange solo en fase "jugando" (antes del BASTA) y contra bots no cuenta. El aviso se manda al salir y se repite al volver (por si el celu cortó la conexión). Se reinicia en cada ronda. También queda anotado en el chat. Probado con Playwright (simulando salidas propias y de otro jugador). tutti-frutti.js v88, sw v430.
```

```text
Fecha: 25/10/2026 — Tutti Frutti: al sacar "Después" los botones quedaban corridos a la izquierda con un hueco; ahora "⟵ Anterior" y "Siguiente ➜" ocupan todo el ancho (2 columnas). extensiones.css v122, sw v431.
```

```text
Fecha: 25/10/2026 — Tutti Frutti, pantalla de escribir (capturas de Gonzalo en iPhone y Samsung): en iPhone, al abrirse el teclado la página se corría para arriba y el reloj/"Letra"/Salir quedaban tapados por la barra de arriba. Ahora la pantalla del Tutti ocupa solo la parte visible (visualViewport: top=offsetTop, height=vv.height, como el Rosco) y el bloque ficha + categoría + caja + botones queda centrado entre el reloj y el teclado (margin auto). El reloj ahora está centrado de verdad (antes corrido a la derecha). No se tocó el deslizado. tutti-frutti.js v89, extensiones.css v123, sw v432.
```

```text
Fecha: 25/10/2026 — Tutti Frutti, aviso de salida (Gonzalo jugó contra un iPhone y no le apareció nada): al salir de la app el celu corta la conexión y el aviso se perdía; además al volver solo se reenviaba si la ronda seguía. Ahora al volver se reenvía 5 veces (0; 1,5; 4; 8 y 15 s) aunque la ronda ya haya terminado (los demás no lo cuentan dos veces). Nuevo: si alguien toca Salir y abandona la sala, a los demás les aparece "🚪 Pepito salió de la partida". OJO: los dos celulares tienen que tener la versión nueva (cerrar y abrir el juego). tutti-frutti.js v90, sw v433.
```

```text
Fecha: 25/10/2026 — REEL del Puzzle: promo/reel-puzzle.html (≈34,4 s, 9:16, mismo motor y misma música que el del Tutti: reel-tutti-musica.mp3, mismos golpes). Las piezas se dibujan en un canvas con forma de rompecabezas de verdad (pestañas). Escenas: gancho "¿TE ANIMÁS A ARMARLO? 🧩" (piezas del dragón volando a su lugar → ¡COMPLETO! en el golpe) · Más de 40 puzzles para elegir (miniaturas + Dibujos/Aventuras/Héroes/Ciudades/Gigantes) · De 12 a 1000 piezas · Arrastrá la pieza… ¡y se pega sola! 🧲 · ¿Y de a dos? (vivo.webp) · Armalo en vivo con un amigo (dos celulares, lo que pone uno aparece en el otro) · Chat · Se guarda solo (lunes 25% → miércoles 60% → sábado 100%) · ¡Puzzle completo! + Compartí la foto · cierre Puzzle + Girá y Adiviná + Google Play + girayadivina.com.
REGLA de Gonzalo para los videos: los "3 segundos" son el tiempo del gancho para atrapar, NO se escriben en el video ("en 3 segundos", cuenta 3-2-1). Se sacaron del Tutti (ahora "¿LAS COMPLETÁS ANTES QUE TODOS?") y del Puzzle.
```

```text
Fecha: 26/10/2026 — Reel del Puzzle: el gancho tenía un puzzle de 9 piezas ("van a decir qué fácil"). Ahora son 100 piezas (10×10, ciudad-vapor) desparramadas por toda la pantalla con "🧩 100 PIEZAS", que vuelan a su lugar en ola y en el golpe de la música queda ¡COMPLETO! con el marco dorado.
```

```text
Fecha: 26/10/2026 — Inicio: el botón "¡Jugar ahora!" ahora dice abajo "Girá, resolvé y recorré Uruguay y Argentina" (antes "Uruguay, vos contra la máquina", que no contaba de qué se trata). Elegido por Gonzalo. En celulares chicos (360 px) baja a 2 líneas. También en inglés (i18n.js v4). sw v434.
```

```text
Fecha: 26/10/2026 — REEL del Rosco: promo/reel-rosco.html (≈34,4 s, 9:16, mismo motor y misma música que los de Tutti y Puzzle). Gancho: "SI SOS URUGUAYO, ESTA LA SABÉS 🧉" con la B en el rosco y la pista real "Forma uruguaya de llamar a un niño" → se escribe BOTIJA y en el golpe queda verde + ¡BOTIJA!. Después: logo + personaje "Una letra, una pista, una palabra · bien rioplatense", el rosco gira y te toca la C, jugando con pistas reales (CHAMUYO, YAPA, QUINCHO), ¡Pasapalabra!, completá todo el rosco (letras verdes/rojas + reloj), 1 vs 1 con un amigo, más de 500 definiciones (palabras nuevas en cada partida), ¡Rosco perfecto! y cierre. Ojo: no poner "el Pasapalabra rioplatense" (es marca de un programa de TV).
```

```text
Fecha: 26/10/2026 — Reel del Rosco con música propia para adultos ("Velvet and Steel", tango electrónico, Gemini): promo/reel-rosco-musica.mp3 = 0:13.65–0:48.15 con fundido final (Gonzalo pidió desde el 16; arranca 2,35 s antes para que el primer golpe del tema, 0:16.1, caiga justo en ¡BOTIJA!). Los reels de Tutti y Puzzle siguen con reel-tutti-musica.mp3.
```

```text
Fecha: 26/10/2026 — REEL de 100 Rioplatenses Dicen: promo/reel-cien.html (≈34,4 s, 9:16, mismo motor; música reel-rosco-musica.mp3, la de tango para adultos). Gancho: "100 RIOPLATENSES DICEN: Algo que ponés en la mesa cuando hay asado 🥩" con el panel de 6 barras del juego y "¿Qué dirías vos? 👇"; en el golpe se da vuelta PAN · 30 → ¡LA MÁS DICHA!. Después: logo + conductora "¿Pensás como la mayoría?", girá la rueda de temas → Costumbres, jugando el panel del mate (YERBA 32, AGUA 23, TERMO 9), "Mate cocido"… ¡NO ESTÁ! (cruz), 3 errores y afuera + rondas ×1 ×2 ×3, desafiá a un amigo 1 vs 1, temas bien nuestros (sin número, por si se agregan más), ¡Nuevo récord! y cierre. OJO: los puntajes del juego son de práctica (no encuestas reales): NO decir "le preguntamos a 100 uruguayos".
```

```text
Fecha: 26/10/2026 — Reel de 100 Rioplatenses con música propia ("The Winner's Ascent", Gemini, estilo programa de concursos): promo/reel-cien-musica.mp3 = 0:25.05–0:59.65 con fundido final. Se eligió ese tramo porque 0:25–0:27 es un corte en silencio (suspenso del gancho) y el golpe de 0:27.5 cae justo en PAN · 30.
```

```text
Fecha: 26/10/2026 — REEL del Ahorcado: promo/reel-ahorcado.html (≈34,4 s, 9:16, mismo motor; música reel-rosco-musica.mp3, tango). Gancho: "TE QUEDA UNA VIDA… 😰" con el muñeco casi completo en rojo, 1 corazón, tema Comida y MA_AMBRE → "¿QUÉ LETRA FALTA?" (para que comenten); en el golpe entra la T: MATAMBRE, el muñeco se pone verde y ¡SALVADO! 😮‍💨. Después: logo + gaucho "El clásico de siempre… pero bien nuestro 🧉", la ruleta elige el tema (Lunfardo), jugando CHAMUYERO con el teclado (una letra mala dibuja una parte), ¡AHORCADO!, palabras difíciles de verdad (MARACANAZO, GRAPAMIEL, CUPLETISTA, MISHIADURA, CEBOLLATI, reales del juego), de a dos por turnos (cada uno con su muñeco, si errás pasa el turno), temas bien nuestros, ¡Las sacaste todas! y cierre.
```

```text
Fecha: 26/10/2026 — Reel del Ahorcado con música propia ("Before the Blade Falls", Gemini): promo/reel-ahorcado-musica.mp3 armado con 3 tramos del tema para que los golpes caigan en su lugar: 0:09.05–0:22.0 (intro bajita de suspenso y el golpe de 0:11.5 cae en ¡SALVADO!) + 0:25.68–0:29.95 (1 s de silencio y el golpe de 0:26.8 cae en ¡AHORCADO!) + 0:34.88–0:52.4 (el de 0:40.7 cae en ¡GANASTE! y el de 0:48.6 en el logo), cruces de 0,12 s y fundido final. Se saltean los silencios largos del tema (0:22–0:26 y 0:30–0:31).
```

```text
Fecha: 26/10/2026 — REEL de Palabra Secreta: promo/reel-palabra.html (≈34,4 s, 9:16, mismo motor; música reel-cien-musica.mp3). Gancho: "ÚLTIMO INTENTO… 😬" con 4 filas jugadas (PLAYA, TERMO, CERDA, PERLA) → "¿CUÁL ES?" (para que comenten); en el golpe se escribe YERBA y queda toda verde → ¡YERBA! 🧉. Después: logo + personaje "Una palabra de 5 letras · 6 intentos", los colores (verde/amarilla/gris), jugando MURGA en 3 (CARTA, PURGA, MURGA), ¡EN 3! 🔥, compartilo por WhatsApp ("la saqué en 3/6") y Sofi contesta, más de 600 palabras y no se repiten, 1 vs 1 con la misma palabra (TANGO: Vos en 3, Sofi en 4 → ¡Ganaste en 3!), ¡La sacaste! y cierre. Todas las palabras del tablero son válidas en el juego. NO se habla de "palabra del día" (Gonzalo: es un juego normal con fichas).
```

```text
REGLA de Gonzalo (26/10/2026) para los videos: con CADA video nuevo, darle SIEMPRE el prompt para Gemini de la música (estilo para adultos, sin sonidos infantiles, con los segundos exactos de cada golpe del video), sin que lo pida. Claude no compone música: las pistas las hace Gonzalo con Gemini y Claude las corta y acomoda a los golpes.
```

```text
Fecha: 26/10/2026 — REEL de Sopa Fugaz: promo/reel-sopa.html (≈34,4 s, 9:16, mismo motor; por ahora con reel-tutti-musica.mp3). Gancho: "¿ENCONTRÁS BONDI? 👀" con la sopa de 10×10 y el tiempo bajando → en el golpe las fichas vuelan y se revuelven con el remolino: ¡SE MUDÓ! 🌪️ (la gracia del juego). Después: logo + mascota "Una sopa de letras… pero las palabras se mueven", encontralas antes de que se muden (reloj de arena), jugando PATIO/CIELO/BONDI arrastrando el dedo, ¡SE MUDARON!, cada nivel más difícil (MATEADA en diagonal y ZORRO al revés, como desde el nivel 3), 1 vs 1, temas bien nuestros (categorías reales), ¡Nivel superado! y cierre.
```

```text
Fecha: 26/10/2026 — Reel de Sopa Fugaz con música propia ("Before the Last Gear Turns", Gemini): promo/reel-sopa-musica.mp3 = 0:37.35–0:71.95 con fundido. Arranca en la parte bajita y el golpe de 0:39.8 cae en ¡SE MUDÓ!; además 0:51.1 cae en ¡SE MUDARON! y 0:60.1 en ¡GANASTE!.
```

```text
Fecha: 26/10/2026 — REEL de Frases en Giro: promo/reel-frases.html (≈34,4 s, 9:16, mismo motor; música reel-frases-musica.mp3 = "The Midnight Swagger" 0:19.45–0:54.05 (el golpe más fuerte del tema, 0:21.9, cae en ¡ARMADA!)). Gancho: "¿QUÉ DICE? 🤔" con la pista "Partido de potrero" y las palabras desordenadas (frase real: El árbitro cobró un penal fantasma) → en el golpe vuelan a su lugar: ¡ARMADA! ✅. Después: logo + personaje "Ordená la frase… antes del giro 🌀", ¡las palabras giran!, jugando "El termo se quedó sin agua" tocando en orden (con la barra del próximo giro), ¡GIRO!, ojo con las trampas ("La murga cantó bajo la lluvia" con la trampa real "bailó": pierde un corazón), 1 vs 1, frases bien nuestras (pistas reales), ¡Frase armada! con racha y cierre.
```

```text
Fecha: 26/10/2026 — REEL de Memoria en Giro: promo/reel-memoria.html (≈34,4 s, 9:16, mismo motor; música provisoria reel-tutti-musica.mp3). Gancho: "MEMORIZALAS 👀" con 12 cartas a la vista → se dan vuelta y en el golpe "¿DÓNDE ESTÁ LA 🍓?" + "contestá abajo 👇" (para que comenten). Después: logo + personaje "Encontrá los pares… pero el tablero gira 🌀", las cartas cambian de lugar, jugando de a dos (🍓🍓 bien, 🦋🌈 mal, 🦋🦋 bien), ¡GIRÓ!, otra miradita (la fase "recuerdo" del juego: memorizá en 3 s), 1 vs 1, cada nivel más cartas (3, 4, 6 y 8 pares como el juego), ¡Todos los pares! y cierre.
```

```text
Fecha: 26/10/2026 — Reel de Memoria en Giro: el tablero era chico (12 cartas, "van a pensar que es fácil"). Ahora todas las escenas usan 16 cartas grandes (4×4, 8 pares, como los niveles más altos del juego); el gancho pregunta "¿DÓNDE ESTÁN LAS 🍓?".
```

```text
Fecha: 26/10/2026 — Reel de Memoria en Giro con música propia ("Sleight of Thought", Gemini, 62 s): promo/reel-memoria-musica.mp3 armado con 3 tramos para que caigan los golpes: 0:12.75–0:21.85 (el de 0:15.2 cae en el gancho y el de 0:20.7 en el giro) + 0:20.58–0:28.9 (el de 0:25.4 cae en ¡GIRÓ!) + 0:41.48–0:58.75 (parte tranquila para "memorizá", el de 0:46.7 en ¡GANASTE! y termina con el final natural del tema). Cruces de 0,12 s.
```

```text
Fecha: 26/10/2026 — REEL del Silabario Rioplatense: promo/reel-silabario.html (≈34,4 s, 9:16, mismo motor; música provisoria reel-tutti-musica.mp3). Gancho: "¿QUÉ PALABRA ES? 🤔" con la pista real "Mate frío de verano que se prepara con agua helada o jugo." y un tablero de 36 sílabas → en el golpe se arma TERERÉ: ¡TERERÉ! 🧉. Después: logo + personaje "Leé la pista… y armá la palabra con sílabas", un solo tablero con las sílabas de todas las respuestas, jugando PONCHO y PICADA (pistas reales; las usadas quedan apagadas), ¡SE MEZCLA!, cada nivel más sílabas (25, 36 y 49 como el juego), 1 vs 1, palabras bien nuestras (respuestas reales), ¡Perfecto! y cierre.
```

```text
Fecha: 26/10/2026 — Reel de Silabario con música propia ("Victory in the Plaza", Gemini, 66,7 s): promo/reel-silabario-musica.mp3 armado con 2 tramos sin el silencio del medio: 0:05.25–0:23.0 (el golpe de 0:07.7 cae en el gancho TERERÉ y el de 0:18.8 en ¡SE MEZCLA!) + 0:35.43–0:52.25 (el de 0:38.4 cae en ¡GANASTE! y la parte fuerte en el cierre). Cruce de 0,12 s y fundido final.
```

```text
Fecha: 26/10/2026 — REEL de Rueda de Letras: promo/reel-rueda.html (≈34,4 s, 9:16, mismo motor; música provisoria reel-tutti-musica.mp3). Gancho: "¿QUÉ PALABRA DE 7 LETRAS ES? 🤔" con la rueda desordenada (J A R L O F A) y el crucigrama vacío de ALFAJOR (10 palabras) → el dedo traza y en el golpe ¡ALFAJOR! 🍪. Después: logo + personaje "Deslizá el dedo… y armá palabras con la rueda", crucigrama escondido, jugando MILONGA (AMIGO, LINO y la base +170), ¡GIRÁ! (las letras cambian de lugar), niveles (6 letras · letra del medio · 7 letras, como RUEDA_CONFIG), 1 vs 1 contra reloj, cajón de extras (cada 3 una pista), ¡Rueda completada! y cierre. Crucigramas armados con la misma armarCruz del juego.
```

```text
Fecha: 26/10/2026 — Carga con señal floja (Gonzalo: "que no se vea" la pantalla de Android con el ícono). Auditoría de la carga (refrescos, app, después de 1 h sin abrir, sin internet): todo bien, sin ruedita del juego. El problema era la señal floja: el service worker pedía index.html/JS a la red y esperaba SIN tope aunque tuviera copia guardada, y mientras tanto quedaba la pantalla de Android (ícono sobre violeta). Ahora sw.js espera como máximo ESPERA_RED_MS = 2000 ms; si no llegó y hay copia, abre con la copia y la descarga sigue atrás (la versión nueva entra en la próxima apertura). Sin copia, espera a la red como antes. Probado con un servidor que tarda 8 s: antes 8 s de espera, ahora 2 s; con red normal no cambia nada. sw v435.
PENDIENTE (próxima versión de la app en Play): la pantalla de Android con el ícono la pone el sistema (Android 12+ siempre muestra una) y viene del paquete de la app, no del juego. Para que sea solo violeta, sin ícono, hay que cambiar el ícono de la pantalla de inicio por uno transparente al armar el paquete (Android Studio / Bubblewrap). Con buena señal ya dura un instante.
PENDIENTE (Gonzalo no confirmó todavía): el aviso de racha diaria (con su bip) sale a los 0,7 s, todavía con la pantalla de carga; moverlo a después de la carga.
```

```text
Fecha: 26/10/2026 — Reel de Rueda de Letras con música propia ("Sharp Turn at Midnight", Gemini, 67 s): promo/reel-rueda-musica.mp3 con 2 tramos de frase entera: 0:04.88–0:23.3 (los tics del comienzo acompañan el gancho y la entrada fuerte de 0:07.3 cae justo en ¡ALFAJOR!) + 0:47.3–0:63.95 (el golpe de 0:51.6 cae en ¡GANASTE!). Cruce de 0,12 s y fundido final.
```

```text
Fecha: 26/10/2026 — REEL de los juegos de previa: promo/reel-previa.html (≈34,4 s, 9:16, mismo motor; música provisoria reel-tutti-musica.mp3). Gancho: "¿NO SABÉS A QUÉ JUGAR EN LA PREVIA? 🍻" con el grupo aburrido (impostor/ronda en gris) → en el golpe salen los íconos de los juegos y "¡ARMÁ LA PREVIA! 🔥". Después: un solo celular ¡y juegan todos!, Impostor (cartas PIZZA / impostor / PIZZA), Bomba (sílaba CHA, la bomba acelera) → ¡BOOM! en el golpe de 13,8 s, ¿Quién soy? (PINGÜINO en la frente), Mímica (CEBAR UN MATE), Canta la Canción (LUNA, jurado 👍👍👎 → ¡VALE! en el golpe de 22,6 s), ¿Qué número soy? (37 con pistas), "Juegos de previa" con todos los íconos y cierre "¿Quién se suma? 🍻". Contra Reloj no aparece (oculto para todos menos Gonzalo).
```

```text
Fecha: 26/10/2026 — Reel de los juegos de previa con música propia ("Brass After the Tick", Gemini, 108 s): promo/reel-previa-musica.mp3 con 3 tramos cortados en el pulso (128 BPM): 0:27.67–0:37.29 (la entrada fuerte de 0:30.1 cae en el gancho) + 0:40.92–0:51.38 (el corte y el golpe de 0:45.15 caen en ¡BOOM!) + 1:27.42–1:43.0 (el golpe de 1:30.15 cae en ¡VALE!). Cruces de 0,12 s y fundido final.
```

```text
Fecha: 26/10/2026 — Sopa Fugaz rehecha (Gonzalo: "que no gire, mucho más cuadraditos y más palabras, nada fácil"; eligió el estilo B de los bocetos y le encantaron los tableros con forma). (1) Sin giro: se sacaron la mudanza, el remolino y el aviso "Las letras se mudan en…". (2) Estilo B: tablero liso crema de 14×14 DESDE EL NIVEL 1 (no hay tablero chico), palabras en las 8 direcciones y al revés, cada palabra encontrada queda marcada con una cápsula de color (SVG), lista en 3 columnas tachando las encontradas, reloj en mm:ss (6 s + 1,3 s por letra por palabra, margen 1 → baja 0,03 por nivel, piso 0,75). 12 palabras en el nivel 1, +1 cada 3 niveles, tope 16. Botones 💡 Pista (3 por ronda: titila la primera letra de una que falta), ⏸ Pausa (para el reloj y tapa el tablero) y ¿Cómo se juega?. (3) Cada 3 niveles el tablero tiene forma (SOPA_FORMAS en sopa-fugaz.js: Corazón→Amor y amigos, Mate→Ritual del mate, Sol de Mayo→Playa y balneario, Mapa de Uruguay→Ciudades del mapa, Pelota→Fútbol de potrero, Estrella→Noche y espacio); las palabras van solo adentro de la forma; si no entran, se cambia por el cuadrado. (4) Banco de 142 a 1.510 palabras en 67 temas (sopa-fugaz-datos.js; se permite Ñ). Cada palabra sale UNA sola vez en todo el juego (Vistas "sopa", gya_vistas_sopa); cuando se agotan todas, vuelven. Auditoría 0 errores: se descartaron ~530 que ya estaban en otros juegos. En el 1 vs 1 el anfitrión manda el tablero armado (los dos juegan la misma sopa). tests/sopa-fugaz.cjs reescrito (PASS 360 y 1280). sopa-fugaz.js v11, datos v4, extensiones.css v124, extensiones.js v67, sw v436.
PENDIENTE: el reel promo/reel-sopa.html muestra la mudanza vieja (las letras que se mudan); rehacerlo si Gonzalo lo pide.
```

```text
Fecha: 26/10/2026 — Sopa Fugaz: dos modos, escaleritas y dibujos (Gonzalo: "sí, todo me encantó"; el nombre queda Sopa Fugaz). (1) Al entrar SIEMPRE se elige el modo: 🔎 Sopa clásica (la nueva) o 🌀 Sopa giratoria (vuelve la de antes con el remolino, el aviso "Las letras se mudan en…" y la barra; ahora en 14×14, 8 a 12 palabras, mudanza de 10 s que baja a 5 s, espera 2,5 s si estás marcando). El 1 vs 1 es siempre clásica. Al terminar hay "Cambiar de modo". (2) Escalerita (clásica): desde el nivel 4 una palabra por tablero, desde el 10 dos, va en escalones (un paso al costado y uno arriba/abajo). Se marca siguiendo el camino con el dedo (se guarda el rastro del dedo; vale si empieza y termina en las puntas y no se sale de la escalera). +50 puntos extra. La primera vez sale un aviso. (3) Dibujos (clásica): SOPA_DIBUJOS en sopa-fugaz-datos.js (145 palabras del banco con un emoji claro). Desde el nivel 2 hasta 3 palabras por tablero se muestran como dibujo con un cuadradito por letra; cada 4 niveles (si no toca forma) un "Nivel con dibujos" entero. Al encontrarla aparece escrita. sopa-fugaz.js v12, datos v5, extensiones.css v125, sw v437. Test PASS.
```

```text
Fecha: 26/10/2026 — Sopa Fugaz, ventana de elegir modo (Gonzalo): los tres botones uno abajo del otro, mismo tamaño y alineados: 🔎 Sopa clásica (magenta), 🌀 Sopa giratoria (violeta), Jugar con un amigo (turquesa, con el dibujo chico). extensiones.css v126, sopa-fugaz.js v13, sw v438.
```

```text
Fecha: 26/10/2026 — Sopa Fugaz: se sacó el logo grande de arriba del tablero (Gonzalo: "no es necesario y así entra sin scroll"). En un celular de 412×870 el tablero, la lista y los botones Pista/Pausa entran sin deslizar. sopa-fugaz.js v14, sw v439.
```

```text
Fecha: 26/10/2026 — Sopa Fugaz, arrastre con el dedo (Gonzalo: "a veces al dedo le cuesta, se mueve a lo último"). Auditoría con toques reales simulados y temblor de mano: (1) la marca recta solo avanzaba si el dedo caía EXACTO en la diagonal; si no, quedaba trabada y saltaba al final; (2) en todas las diagonales la marca rosa se dibujaba en zigzag (se mostraba el rastro del dedo pensando que era una escalerita). Arreglo: la marca se "pega" a la dirección más cercana de las 8 (ángulo redondeado a 45°) y el rastro solo se dibuja si de verdad es una escalerita (pasos que alternan costado y arriba/abajo, y solo si en el tablero hay escaleritas). Resultado: 0 zigzags (antes 4 a 14 por partida), todas las palabras acertadas con temblor de ±50% de casilla, escaleritas OK, test PASS. sopa-fugaz.js v15, sw v440.
```

```text
Fecha: 26/10/2026 — Frases en Giro: ninguna frase se repite (Gonzalo: "todo distinto siempre"). Había solo 50 frases (12 de nivel 1, 12 de nivel 2, 26 de nivel 3) y el juego "olvidaba" las vistas apenas se agotaban las del nivel: jugando nivel 1 se repetía a las 12 partidas. Ahora: (1) 243 frases (+193 nuevas, todas con pista propia y señuelos que no están en la frase; auditoría 0 errores); (2) elegir(): primero una nueva del nivel; si ya viste todas las de ese nivel, una nueva del nivel más cercano; recién cuando viste las 243 vuelven a salir (Vistas "frases"). Simulado: 243 partidas seguidas en nivel 1 = 243 frases distintas. Nota: tests/frases-en-giro.cjs ya fallaba antes de este cambio (espera 8 tarjetas de extensiones y hay 18). frases-en-giro.js v11, datos v2, sw v441.
```

```text
Fecha: 26/10/2026 — Silabario y Ahorcado: que no se repitan (Gonzalo, "lo mismo que en Frases en Giro"). (1) Silabario: de 54 a 203 pistas (+149 nuevas; cada partida de 3 niveles usa ~40 respuestas porque el tablero lleva todas las sílabas). Antes se "olvidaba" de las vistas apenas se agotaban las del nivel y además completaba el cuadrado con ya vistas aunque hubiera nuevas. Ahora armarRonda(): nuevas del nivel → cualquier nueva → todas las nuevas que queden + completar con vistas → recién cuando viste TODAS vuelven. Simulado: 203 respuestas distintas antes de la primera repetición (≈5 partidas completas de 3 niveles). (2) Ahorcado: de 60 a 227 palabras (+167); ya elegía sin repetir en todo el juego. Simulado: 227 distintas = 45 partidas de 5. (3) Por la prioridad Rosco > Silabario > Ahorcado > Sopa Fugaz, 101 palabras que ahora son de Silabario/Ahorcado se sacaron de la Sopa (queda en 1.409; también de SOPA_DIBUJOS). Auditoría 0 errores; test de la Sopa PASS. silabario.js v17, silabario-datos v4, ahorcado-datos v2, sopa-datos v6, sw v442.
PENDIENTE (si Gonzalo quiere que el Silabario dure más): sumar otra tanda grande de pistas; con 203 la primera repetición llega a las ~5 partidas completas.
```

```text
Fecha: 26/10/2026 — REGLA de Gonzalo: "no quiero que nada se repita en ningún juego". Revisión de TODOS los juegos con contenido: cada uno tiene que elegir primero lo que nunca salió (en todo el juego, no por nivel ni por categoría) y recién cuando se vio TODO puede volver a salir; y el banco tiene que ser grande. Cambios: (1) Impostor y ¿Quién soy?: llevaban la memoria por categoría (impostor_comidas, quien_soy_mezcla…) y una palabra vista en "Mezcla" podía volver en su categoría: ahora una sola memoria por juego (Vistas.unir() junta lo ya visto de las claves viejas). (2) Bomba: la sílaba solo evitaba repetir la anterior; ahora no repite hasta que salieron las 80. (3) ¿Qué número soy?: no repite número dentro del rango (1-10, 1-50, 1-100) hasta que salieron todos. (4) Bancos: 100 Rioplatenses 36→86 preguntas (cada partida usa 3), Impostor 150→250, ¿Quién soy? 200→266, Canta la Canción 100→228. Ya estaban bien: Rosco, Frases en Giro, Silabario, Ahorcado, Sopa, Palabra Secreta (622), Mímica, Contra Reloj (oculto, 30 tarjetas), Rueda de Letras (35 ruedas de 6 letras y 68 de 7), Tutti Frutti (letras sin repetir), juego principal (larueda_vistas). Sin contenido que repetir: Memoria, Puzzle, Moon Tap, Mahjong. Auditoría 0 errores. duelo-extensiones v17, bomba v15, que-numero-soy v9, impostor v9 (datos v2), quien-soy v12 (datos v2), canta datos v2, cien datos v2, sw v443.
```

```text
Fecha: 26/10/2026 — PENDIENTE (para después, no implementar todavía): JUEGOS EN LA TELE. Gonzalo contó toda la idea; quedó guardada en SALA_TV_PLAN.md (nuevo). Resumen: entrada única con código y menú de juegos en la tele; Ruleta (ya existe), Tutti Frutti (reloj gigante y letra, NUNCA mostrar respuestas, al final puntajes y podio), 100 Rioplatenses (un solo celular, el grupo juega junto, respuestas que se dan vuelta y 3 cruces), Ahorcado (la partida igual que en el celular, en grande; el celular es el teclado), Rosco (como programa de tele: uno juega, rosco girando, definición y reloj; botón "Pasar", no "Pasapalabra"), Puzzle (de a uno o cooperativo, la tele muestra el puzzle). Versión para la Play Store de la tele: aparte, por la vía "Android TV", sin tocar la de celular (la publicada sigue andando mientras Google revisa). SALA_TV_PRUEBA.md actualizado con las direcciones de girayadivina.com (sin probar todavía con el dominio nuevo).
```

```text
Fecha: 26/10/2026 — JUEGOS EN LA TELE, primera parte (Gonzalo: "programá lo de la tele"). Nuevo tele.js + tele.css + tele/index.html, aparte de la Sala TV de la Ruleta (sala-tv.js no se tocó). La tele (index.html?tele=1) es la que manda: muestra código de 5 letras, la URL girayadivina.com/tele, los jugadores y el menú de juegos (se elige desde el celular del que tiene el control 🎮 o con las flechas/Enter del control remoto; Atrás/Esc vuelve al menú). Los celulares (index.html?telecel=CÓDIGO, o girayadivina.com/tele con nombre y código) solo responden; el primero que entra tiene el control y cualquiera puede "Tomar el control". Conexión: MultiBroker de los duelos (4 MQTT + Supabase), tema gya/tele/<código>; la tele manda el estado cada 2,5 s. ?telered=local usa BroadcastChannel entre pestañas (pruebas). Juegos: Rosco (20 letras, 160 s, rosco que gira hasta la letra del turno, definición grande; celular: Enviar y "Pasar", no "Pasapalabra"), Ahorcado (5 palabras, ruleta de categorías, muñeco grande; el celular es el teclado), 100 Rioplatenses (3 preguntas x1/x2/x3, 3 cruces, ✘ gigante al errar; un celular, juega el grupo). Usan los mismos bancos y la misma memoria que los juegos del celular (Vistas rosco/ahorcado, gya_cien_rioplatenses.usadas): no se repiten. Récords del grupo en gya_tele_records. "La Ruleta" del menú lleva la tele a ?tvhost=1 y avisa a los celulares que entren por tv.html. Tutti Frutti y Puzzle aparecen como "Próximamente". Entrada en Extensiones (Juegos de previa): tarjeta "Juegos en la tele", soloGonzalo. Clases todas con prefijo tl- (una clase "ok" chocaba con un estilo global). Probado con Playwright (tele 1920×1080 + celular): menú, Rosco (acierto, error, pasar), Ahorcado (letras), 100 (aciertos con plural y error), 0 errores JS. Falta probar en una tele real. extensiones.js v68, sw v444.
```

```text
Fecha: 26/10/2026 — Juegos en la tele, Tutti Frutti. tele.js v2, tele.css v2, tutti-frutti.js v91, sw v445. Cada celular escribe y guarda sus respuestas localmente; la TV solo ve la letra, el reloj y cuáles completaron. Al tocar ¡BASTA! con todas las categorías completas, el primero envía sus palabras y corta la ronda; los demás envían lo que tenían. La TV nunca muestra palabras, ni siquiera durante la revisión: muestra los puntajes de la letra en vivo, el total y al final las tres letras, rondas ganadas y podio. La revisión, apelación, anulación y votos se hacen en los celulares; usa la validación y palabras aprobadas del Tutti Frutti original. Se conserva el mismo código de sala y PID por pestaña al recargar. Probado con Playwright en tele y dos celulares simulados: Basta, privacidad de palabras, apelación, anulación, tres rondas y resultado final. Pendiente: probar en una tele real. Puzzle sigue pendiente.
```

```text
Fecha: 26/10/2026 — Corrección de Gonzalo sobre Tutti Frutti en TV: sí quiere ver la grilla completa al terminar cada letra, como en el celular. Durante la ronda y el corte la TV no muestra lo escrito; una vez reunidas y validadas las respuestas, muestra categorías, palabra de cada jugador, puntos por palabra, estado de apelaciones/anulaciones, total de la letra y acumulado. Los votos y decisiones siguen en los celulares; la grilla de TV actualiza los puntos al resolverse. La entrada anterior describe la primera versión y queda superada por esta corrección. tele.js v3, tele.css v3, sw v446.
```

```text
Fecha: 26/10/2026 — Puzzle terminado en Juegos en la tele. tele.js v4, tele.css v4, puzzle.html v50, puzzle.js v50, sw v447. La tele abre el motor real de puzzle.html en un marco sin menús táctiles; el celular con control elige categoría, imagen exacta, cantidad de piezas y si giran. Todos los celulares de la sala pueden usar la superficie táctil para arrastrar piezas en el mismo tablero, con exclusión de un solo arrastre activo para que no choquen. Hay controles de giro, zoom, ver todo, guía e imagen. El tablero sigue usando el encastre y progreso originales; la TV muestra quién está moviendo. El guardado de TV usa pz_tv_partida, separado de pz_partida del Puzzle normal, y se puede continuar al volver al menú. Probado en Playwright con Puzzle normal, tele 1920×1080, un celular que empieza solo y otro que se suma después, elección de imagen, controles de zoom y guía, encastre, progreso, pausa, vuelta al menú, continuación guardada y victoria al completar las 12 piezas. Falta probar en tele real.
```

```text
Fecha: 26/10/2026 — Acceso a Sala TV para cuatro perfiles. El botón "Sala TV / Familia" del inicio se muestra solo a Andrés, Romina, Gonzalo y Vale y abre el menú nuevo "Juegos en la tele" (con Ruleta, Tutti Frutti, Puzzle, etc.). La tarjeta correspondiente en Extensiones usa la misma lista. Los nombres se comparan sin distinguir tildes y el botón se actualiza al editar el perfil. extensiones.js v69, sw v448. La Sala TV vieja de la Ruleta sigue siendo el juego Ruleta dentro del menú nuevo.
```

```text
Fecha: 27/10/2026 — Menú de los cuatro perfiles de prueba y envoltorio Android TV. Para Andrés, Romina, Gonzalo y Vale, el inicio oculta la tarjeta Torneos y Eventos ocupa su lugar; los demás perfiles no cambian. tele.js v5 expone gyaTVRemote y gyaTVBack para flechas, Enter y Atrás del mando Android, sin sacar el control desde el celular. sw v449. En el repo gira-y-adivina-tv, el proyecto Android WebView abre index.html?tele=1 en girayadivina.com, usa el mismo applicationId que Play (io.github.gvelazcamp.twa), versión 18, Leanback requerido y la clave de subida comprobada contra el AAB v17. Se compiló y firmó un AAB de TV; Android Lint, bundletool validate y pruebas de navegador pasaron. Pendientes: publicar la web antes de probar la app, prueba en tele física, ficha y prueba interna de Android TV en Play Console, revisión de Google. No se subió todavía el AAB a Play Console.
```

```text
Fecha: 27/10/2026 — Pantalla negra con música en navegadores de TV sin HTMLImageElement.decode(). Se reprodujo en Chromium anulando esa función: la Sala TV creaba su código pero el splash permanecía visible porque el script fallaba antes de registrar el límite de 8 s. index.html ahora espera load/error cuando decode no existe y registra el límite antes de procesar imágenes. sw.js pasa a v450. La reproducción volvió a mostrar el menú de TV sin errores y pasó la partida simulada de Tutti Frutti con dos celulares. La prueba real en Apple TV sigue pendiente; un navegador tvOS también puede tener otras limitaciones.
```

```text
Fecha: 27/10/2026 — Colores y dibujos de los juegos en la tele. Pedido de Gonzalo: que se vean como en el celular. tele.css v5 usa en el Rosco las fichas crema, turquesa, rosa y magenta de la versión móvil; en Ahorcado, las casillas originales; en 100 Rioplatenses, las placas azules con borde dorado. tele.js v6 usa el dibujo original de la horca y conserva las seis partes del muñeco. index.html y el shell de sw.js cargan esas versiones; sw v451. Se compararon capturas de Rosco, Ahorcado y 100 Rioplatenses a 1920×1080 con sus recursos reales cargados, sin errores JavaScript. Falta verificar la imagen y los colores en una tele física.
```

```text
Fecha: 27/10/2026 — Acceso corto y vinculación de Sala TV. Pedido de Gonzalo: entrar desde girayadivina.com o la app, crear la sala en el celular y verla en la tele sin escribir ?tele=1 cada vez. El botón «Sala TV / Familia» del inicio ahora es público y lleva a /tele/; allí la tele abre su modo desde un botón y conserva un código en gya_tele_codigo. El celular guarda gya_tele_vinculada solo tras recibir un estado válido de la tele, y en visitas posteriores muestra «Crear sala en mi tele»; puede cambiar la tele o el nombre. El enlace ?tele=1 sigue funcionando. tele.js v7, sw.js v452. Prueba local con TV y celular simulados: entrada desde el inicio sin perfil, vinculación, mismo código tras recarga, nueva entrada con un toque, juego iniciado, sin errores JS. Pendiente: probar en una tele física y confirmar el comportamiento de almacenamiento del navegador de esa tele.
```

```text
Fecha: 27/10/2026 — Palabra Secreta por niveles. Pedido de Gonzalo: el nivel 1 empieza con una palabra nueva; cada acierto sube un nivel, y las palabras no se repiten hasta agotar el banco de 622. Nivel 1 = 6 intentos, 2 = 5, 3 = 4, 4 en adelante = 3; cada tercer nivel propone «Escribí la primera palabra que pensás». Una derrota mantiene el nivel y ofrece otra palabra. La partida y los intentos se guardan en gya_palabra_secreta.partidaNivel y sobreviven a recargas y al cambio de día. En la migración se conserva el historial de victorias/racha y se marca la antigua palabra diaria como vista; los objetivos ya anotados en gya_vistas_palabra también se respetan. Las fichas siguen cobrando una vez por palabra al primer intento; los duelos mantienen 6 intentos y no gastan ficha. palabra-secreta.js v21, extensiones.js v70, extensiones.css v127, sw v453. Prueba de navegador: migración, guardado, progresión 1–4, derrota, no repetición y vista móvil.
```

```text
Fecha: 27/10/2026 — Corrección del reto de Palabra Secreta a pedido de Gonzalo: el texto anterior no obligaba a repetir. Cada tercer nivel ahora requiere escribir manualmente la primera palabra 3 veces (niveles 3, 9…) o 4 veces (6, 12…) antes de probar otra. Cada envío ocupa una de 6 filas, por lo que quedan 3 o 2 oportunidades reales para adivinar. El juego bloquea otra palabra durante las repeticiones y muestra cuántas faltan y cuántos intentos quedan. Si la primera palabra acierta, gana de inmediato. Duelos sin retos. Se conserva una ronda anterior ya empezada con más de un intento para no cambiarle las reglas a mitad de juego. palabra-secreta.js v22, sw v454. Prueba de navegador incluye repeticiones 3/4, palabra bloqueada, oportunidades restantes y niveles normales.
```

```text
Fecha: 27/10/2026 — Cuenta opcional para continuar la misma partida entre Play Store y web. Implementación preparada en cuenta.js/cuenta.css y supabase/cuentas.sql; la UI se habilita solo cuando Supabase tiene Google Auth activado y la tabla gya_cuentas disponible. Actualmente Google Auth está desactivado en el proyecto, por lo que no se muestra el botón. El nombre visible no autentica; el progreso se asocia a auth.uid(), con RLS y revisión para detectar cambios de dos dispositivos. Si hay dos partidas, la persona elige cuál usar y la otra queda como copia local; no se fusionan monedas o compras automáticamente ni se borran filas antiguas de Social (por ejemplo dos Meg/Rubén). capturarEstadoJuego omite las claves gya_cuenta_* para que el respaldo público no lleve metadatos de la cuenta. Ver CUENTAS_SETUP.md para activar y probar Google OAuth; falta una prueba real desde la TWA. sw v455.
```

```text
Fecha: 27/10/2026 — Prueba de partida horizontal al duplicar el celular en la tele, solo para el perfil Gonzalo. Menús y demás perfiles conservan su presentación. Dentro de la partida de Ruleta aparece «Probar en horizontal»: intenta pantalla completa y giro automático si el navegador lo permite; si no, indica desbloquear la rotación y girar el celular. Al volver al menú se apaga. La partida horizontal ordena tablero/jugadores y controles en dos columnas, con ruleta ajustada a la altura. Probado en Chromium móvil simulado a 390×844 y 844×390, y con perfil Vale como control. La prueba en Chromium no establecía cómo se comportaba la app instalada; después Gonzalo confirmó que ya giraba en su Redmi con Mirror. sw v456.
```

```text
Fecha: 28/10/2026 — El giro horizontal pasa a ser automático para todos los perfiles al rotar el celular (hasta 1024×600), sin botón ni pantalla completa. Ruleta y extensiones usan el ancho disponible; Rosco, Ahorcado y demás juegos conservan sus controles en dos columnas o compactos. Los formularios se ajustan al área visible sobre el teclado. `manifest.json` declara `orientation: any`; versiones CSS/JS y caché actualizadas a sw v467. Pruebas de Chromium móvil: ruleta para Gonzalo y Vale, apertura de 20 extensiones sin desborde horizontal, ronda de 100 Rioplatenses con respuesta visible, Rosco con voz y teclado simulado, Ahorcado. Gonzalo confirmó que la app instalada en su Redmi ya giraba al desbloquear la rotación y usar Mirror. Esta tarea continúa en la web: no se cambió la app instalada ni se publicó otra versión.
```

```text
Fecha: 28/10/2026 — Seguimiento del giro horizontal web: auditadas las 20 extensiones al entrar en juego a 844×390. Se compactaron las pantallas activas de Silabario, Memoria, Tutti Frutti y Contra Reloj; se reorganizaron los controles de Rueda de Letras y 100 Rioplatenses para mantener pregunta y respuesta visibles con el teclado del celular. Se evita un callback tardío de Ahorcado al cambiar de juego. Versiones de recursos actualizadas y caché sw v468. Sin cambios en Play Store ni en el proyecto Android.
```

```text
Fecha: 28/10/2026 — Corrección urgente: la actualización web anterior había eliminado de Extensiones la petición de pantalla completa y screen.orientation.lock("landscape") al abrir un juego con el perfil Gonzalo. La captura de la app instalada mostraba el control «Horizontal: sí» de la implementación anterior. Se restauró el control y la petición de orientación para todos los juegos de Extensiones de Gonzalo, con liberación al salir. La Ruleta principal recuperó la petición al iniciar partida y su control manual de respaldo. No se modificó Android ni Play Store. Caché sw v469.
```

```text
Fecha: 28/10/2026 — Fichas de Extensiones para el creador Gonzalo: los tres rayitos siguen visibles en el encabezado y las tarjetas, pero no se consumen ni muestran espera. Se puede iniciar un juego aunque el almacenamiento previo tenga cero fichas. Los demás perfiles mantienen sus reglas. extensiones.js v76; sw v470.
```

```text
Fecha: 28/10/2026 — Piloto de presentación de Giro en El Rosco, solicitado exclusivamente para el perfil local "Gonzalo". Los 17 assets opcionales y escenarios oficiales están en main, en presentacion-y-locucion-extensiones/Giro/. Se agregaron giro-rosco-piloto.js y giro-rosco-piloto.css: escena visual del estudio Rosco con atril, poses de Giro, destellos/confeti, voz opcional mediante speechSynthesis (es-UY), botón "Ir al Rosco", y escena de cierre "Ver resultados". Al cerrar la escena se conserva el panel, tiempo, niveles, teclado, reconocimiento y duelo originales. rosco-rioplatense.js v26 solo carga el piloto cuando esGonzalo() y ventana.GIRO_ROSCO_PILOTO !== false; la música existente del Rosco queda desactivada para Gonzalo mientras el piloto está activo, sin cambiar la música de otros perfiles. El piloto se puede apagar poniendo window.GIRO_ROSCO_PILOTO = false antes de abrir El Rosco. Actualización de caché sw v495. tests/giro-rosco-piloto.cjs comprueba acceso por perfil, limpieza, bandera, rutas y referencias del shell. Se realizó verificación estática de sintaxis y una prueba simulada del DOM; prueba visual real en Redmi/TV y locución del navegador pendientes. No se alteraron otros juegos ni se incorporaron MP3 nuevos. Es una prueba aislada por nombre de perfil, no autenticación de cuenta.
```

```text
Fecha: 28/10/2026 — Corrección de presentación de Giro en El Rosco tras captura del Redmi de Gonzalo: el escenario oficial ya incluye un atril en la imagen, y el piloto añadía otro PNG de atril delante de Giro. Se eliminó solamente el elemento HTML superpuesto en giro-rosco-piloto.js (sin sustituir escenario, conductor ni gestos). La carga se versionó a giro-rosco-piloto.js v2 y rosco-rioplatense.js v27; la caché sw pasó a v496 y se ajustó tests/giro-rosco-piloto.cjs. Comprobaciones estáticas de sintaxis y referencias correctas; prueba visual física pendiente. Solo aplica al piloto Gonzalo, sin música.
```

```text
Fecha: 28/10/2026 — Giro/El Rosco: etapa 1 de animaciones fluidas, únicamente para perfil Gonzalo y sin música. Se mantiene el estudio/atril y el diseño actual. giro-rosco-piloto.js v3 y giro-rosco-piloto.css v2 ahora usan dos capas de imagen con fundido de opacidad (~0,8 s) tras cargar el fotograma y una oscilación CSS muy pequeña para simular respiración. La secuencia alterna saludo, neutral, respiración, escucha y gestos aprobados; al cerrar la escena se limpian intervalos y se ignoran cambios pendientes. No se anima cuando la pestaña está oculta; se respeta prefers-reduced-motion. No se usan los PNG de parpadeo en el plano de cuerpo entero porque su encuadre original difiere (quedan para futura integración adecuada). Solo se modificó el piloto y sus referencias de caché (Rosco v28, PWA sw v497), sin tocar reglas, puntos, teclado, salas o controles. Ver tests/giro-rosco-piloto.cjs y tests/giro-rosco-animaciones.cjs. Verificación estática de sintaxis y prueba simulada de DOM/cambio de capas pasaron; queda pendiente verificación visual en el celular de Gonzalo.
```

```text
Fecha: 28/10/2026 — Giro / Rosco, etapa 2 de boca con locución (implementación preparada): se aprobaron siete nuevos PNG transparentes de 200×100 en la conversación, pero el conector de GitHub disponible aún no ha podido transferir sus archivos binarios. El paquete aprobado es Giro_bocas.zip; su carpeta destino es presentacion-y-locucion-extensiones/Giro/bocas-v2/, cuyo README ya tiene los siete nombres y SHA-256 de los originales. giro-rosco-piloto.js v4 y giro-rosco-piloto.css v3: mientras funciona speechSynthesis se muestra una pose frontal fija de Giro con un overlay de boca calibrado al sprite 1024×1536; el cambio de boca sigue aproximadamente el ritmo de voz y eventos de límite de palabras cuando el navegador los proporciona. Al terminar/cancelar se limpia el temporizador y vuelve a las animaciones de espera. Antes de activar el overlay se comprueba la descarga de los siete PNG, si falta alguno la voz sigue funcionando con el rostro original, sin imágenes rotas. Solo esGonzalo(); sin música, sin modificar reglas, puntajes, controles, estudio ni atril. Rosco v29, caché sw v498, pruebas tests/giro-rosco-bocas.cjs. Verificación simulada de DOM/voz, límites, parada, cierre, usuario distinto y fallo de recursos: correcta. PENDIENTE: subir los siete binarios originales a bocas-v2, comprobar checksums, después prueba real en celular antes de considerar la etapa finalizada.
```

```text
Fecha: 28/10/2026 — A pedido del usuario, el selector «Pantallas / Celular / TV» de Extensiones queda habilitado únicamente para los perfiles «Gonzalo» y «Vale». Se modificó el control visible en extensiones.js y la autorización de GyaTV.alternar("ext") en index.html; «TV» de la Ruleta principal y las funciones de administrador siguen exclusivas de Gonzalo. Al seleccionar TV en el lobby, la solicitud de orientación se mantiene al entrar a una extensión, como antes. Se desactivó por completo la superposición/animación de las siete bocas de Giro en el piloto del Rosco restaurando la escena animada anterior a ese cambio; se conservan voz sintetizada, respiración, fundidos, estudio y atril. No se borraron los PNG de boca de la carpeta del proyecto. No se alteraron reglas, puntajes, teclados ni otras extensiones. Referencias: extensiones.js v88, rosco-rioplatense.js v30, giro-rosco-piloto.js v5, giro-rosco-piloto.css v4, caché sw v499. Se ajustaron pruebas existentes y se agregó tests/extensiones-vale-tv.cjs; verificadas sintaxis, autorizaciones de los perfiles y ausencia de overlays de boca mediante simulación. Queda por comprobar el aspecto en móvil real.
```

```text
Fecha: 29/10/2026
Pedido de Gonzalo: habilitar el selector «Pantallas / Celular / TV» y el modo TV horizontal de Extensiones para todos los perfiles; comprobar si Duelo de Conocimiento está disponible para todos.
Referencia/commit del cambio: 75f6611f09269346228b9a89b1a16dbf3d22fbdd (main, gira-y-adivina-web).
Archivos y símbolos: index.html, puedeModoTVExtensiones() y versión de extensiones.js; extensiones.js, modoTVDisponible(), selector y activación de GyaTV; sw.js (APP_SHELL y versión de caché); tests/extensiones-vale-tv.cjs (expectativas de acceso).
Comportamiento final: todos los perfiles pueden elegir Celular o TV en Más juegos; el giro horizontal sigue siendo opcional y solo se solicita al entrar a un juego (en Duelo de Conocimiento, después de configurar nombres). «Duelo de Conocimiento» ya estaba en el catálogo como disponible sin soloUsuarios/soloGonzalo y se dejó intacto. «Juegos en la tele» (sala por celular/tele) conserva su fase de prueba y su lista de perfiles permitidos. La Ruleta principal y las funciones de administración de Gonzalo mantienen sus permisos originales.
Decisión y motivo: quitar solo la restricción de perfil de puedeModoTVExtensiones(), sin alterar reglas, estilos ni otras modalidades. Versionar extensiones.js a v100 y la PWA a gya-cache-v524 para evitar servir una copia anterior.
Comprobación realizada y resultado: revisión del catálogo y de las autorizaciones de GyaTV; validación de sintaxis JavaScript de extensiones.js, sw.js y del test modificado; cambios publicados en main. 
Pendiente o limitación: ejecutar tests/extensiones-vale-tv.cjs y probar el bloqueo horizontal en un celular real, donde depende del navegador y de los permisos de orientación.
```


```text
Fecha: 29/10/2026
Pedido de Gonzalo: auditar El Rosco, porque escuchaba desde lejos pero pedía decir la respuesta dos veces, a diferencia de Duelo de Conocimiento.
Referencia/commit del cambio: f399a27e5331bd58d6e70def076fee66c84fcb8a (main); test completado en 5ab1584a2d632e88f38baefa86790c8eefb9e45b.
Archivos y símbolos: rosco-rioplatense.js, procesarResultadoVozG(), arrancarEscuchaG(), cancelarPaseVozG(), leerPistaG(), transiciones y visibilidad; index.html (Rosco v37), sw.js (gya-cache-v525), tests/rosco-tv-voz.cjs y tests/rosco-voz-compartir.cjs.
Comportamiento final: el acierto por voz se procesa incluso con transcripción parcial, sin Enviar; los resultados finales que NO coinciden se muestran para reintentar o confirmar manualmente, evitando penalizar errores de transcripción; «Pasapalabra» final sigue siendo instantáneo y su parcial exacto se confirma tras 500 ms si no cambia; la reconexión tras reconocimiento es más rápida (200 ms tras resultados y tope de 700 ms en reinicios sin audio) y se muestra cuando detecta habla. Continúan la lectura de pistas, el audio original, los teclados, los puntos, los tiempos, el piloto de Giro exclusivo de Gonzalo y la opción del modo TV. No se añade una segunda captura getUserMedia.
Decisión y motivo: acercar el reconocimiento al comportamiento ya probado de Duelo de Conocimiento sin cambiar las reglas ni las demás extensiones.
Comprobación realizada y resultado: sintaxis JavaScript validada, simulaciones directas del reconocimiento para acierto parcial, frases naturales, «Pasapalabra» final/parcial y transcripción dudosa; ambas pruebas existentes tests/rosco-voz-compartir.cjs y tests/rosco-tv-voz.cjs ejecutadas con lectura de archivos simulada: PASS. Git main actualizado.
Pendiente o limitación: verificar la respuesta al primer intento en un celular real usando micrófono Chrome/TWA, en especial la latencia de onend/onaudiostart de la Web Speech API. No se probó un micrófono físico.
```

```text
Fecha: 29/10/2026 — El Rosco con voz de hombre (Gonzalo: "todo tiene audio femenino; probá en Gonzalo si podemos cambiar a masculino el Rosco"). La lectura de voz es la del celular (Web Speech API), que no dice el género de cada voz. Cambios: (1) obtenerVozMasculina() (extensiones.js) ahora también reconoce la marca "#male" que pone el motor de Google en Android y más nombres de hombre (Mateo de Uruguay y Tomás de Argentina de Windows/Edge; Eddy, Reed, Rocko y Grandpa de iPhone). (2) El Rosco en modo voz (leerPistaG) leía la pista con la voz común (femenina): ahora, solo para Gonzalo, usa la voz de hombre o, si el celular no tiene, la común más grave. (3) Giro (piloto del Rosco, solo Gonzalo) también. (4) Solo para Gonzalo, una vez por apertura aparece un aviso con el nombre de la voz que usó el juego (o que el celular no ofrece voz de hombre), para saber qué tiene su celular. Si Chrome de Android solo ofrece una voz por idioma, la web no puede elegir: se cambia en el celular (Ajustes → Salida de texto a voz → Google → Español → una voz de hombre). Pendiente según el aviso: si no hay voz de hombre, opción de audios grabados con voz de hombre (ElevenLabs) para las pistas del Rosco. extensiones.js v106, rosco v38, giro-rosco-piloto v8, sw v531.
```

```text
Fecha: 29/10/2026 — Giro (piloto del Rosco, solo Gonzalo) habla con voz de hombre GRABADA. Gonzalo: "le doy a Escuchar a Giro y sale mujer": la voz del celular (Web Speech) en su Android solo ofrece voz de mujer, así que el juego no puede elegir una de hombre. Solución: frases grabadas en ElevenLabs con la voz "Cesar Rodriguez – Young and Energetic" (la eligió y generó Gonzalo): presentacion-y-locucion-extensiones/Giro/voz/giro-rosco-inicio.mp3 (bienvenida, 8,9 s) y giro-rosco-perfecto.mp3 ("¡Espectacular! ¡Completaste el Rosco sin errores!", 3,5 s). "Escuchar a Giro" reproduce la grabación; si falla, vuelve a la voz del celular. También se cambió "usá Pasapalabra" por "usá Pasar" en la presentación (regla: no decir Pasapalabra). PENDIENTE: grabar con la misma voz "¡Muy buena partida! ¡Vamos por más!" (hoy dice además "Lograste N aciertos" con la voz del celular) y "¡No pasa nada! Una nueva vuelta nos espera. ¡Vamos por la revancha!". giro-rosco-piloto v9, rosco v39, sw v532.
```

```text
Fecha: 29/10/2026 — Giro: tercera frase grabada (Cesar Rodriguez, ElevenLabs): giro-rosco-buena.mp3, "¡Muy buena partida! ¡Vamos por más!" (2,6 s), suena al terminar el Rosco con aciertos pero no perfecto. Queda con voz del celular solo la de revancha (0 aciertos): falta grabar "¡No pasa nada! Una nueva vuelta nos espera. ¡Vamos por la revancha!". giro-rosco-piloto v10, rosco v40, sw v533.
```

```text
Fecha: 29/10/2026 — Giro: cuarta y última frase grabada (Cesar Rodriguez): giro-rosco-revancha.mp3, "¡No pasa nada! Una nueva vuelta nos espera. ¡Vamos por la revancha!" (0 aciertos). Ahora las 4 frases de Giro en el Rosco suenan con voz de hombre grabada; la voz del celular queda solo de respaldo si el audio no carga. giro-rosco-piloto v11, rosco v41, sw v534.
```

```text
Fecha: 29/10/2026 — DECISIÓN de Gonzalo: NO quiere la boca de Giro que se mueve al hablar. No reactivar la animación de bocas (Giro/bocas y Giro/bocas-v2 quedan guardadas sin usar). Lo que sigue en carpeta sin usar y se puede proponer: parpadeo, escenas de plano medio / primer plano / cierre victoria / cierre revancha, pantalla gigante, estudios de 100 Rioplatenses, Duelo de Conocimiento y principal, y las 4 músicas elegidas en Pixabay (sin descargar).
```

```text
Fecha: 29/10/2026 — Rosco como programa de tele (solo Gonzalo), parte 1: APERTURA. Antes de que aparezca Giro: pantalla negra → se prenden las luces del estudio principal (Giro_estudio_principal_16x9.webp, nueva copia liviana del PNG) con los haces de luz (…haces_de_luz_transparente.webp) → entra el logo grande (assets/logo.webp) con destellos, que flota → fundido a Giro presentando. Música: "Luces en el escenario", hecha por Gonzalo en Gemini (sin problemas de derechos); el original dura 60 s y se recortó a 15,2 s (arranque 0,8–8,4 s + final 49,4–57,5 s, unidos con fundido): presentacion-y-locucion-extensiones/Giro/voz/giro-apertura-musica.mp3. Botón "Saltar ⏭" (también Enter/Esc). Todo entra en una pantalla sin deslizar (16:9 centrado en negro, parado y acostado). El cartel de la presentación de Giro decía "Sin música · Voz opcional": ahora "Prueba · Solo perfil Gonzalo". Plan del show (Gonzalo: "una inmersión a una tele, todo sin scroll"): 1 apertura ✅, 2 Giro presenta ✅, 3 presentación de participantes en atriles lado a lado (FALTAN 2 imágenes: estudio del Rosco con atriles de participantes y atril de participante suelto con cartel vacío), 4 el juego dentro del estudio (pista en la pantalla gigante), 5 Giro reacciona a acierto/error/pasar, 6 cierres victoria/revancha (escenas ya hechas), 7 resultados en la pantalla gigante. giro-rosco-piloto.js v12, .css v7, rosco v42, sw v535.
```

```text
Fecha: 29/10/2026 — Rosco como programa de tele (solo Gonzalo; para el resto el Rosco queda igual), parte 2: PRESENTACIÓN DE PARTICIPANTES. Después de Giro ("Ir al Rosco"): estudio del Rosco con dos atriles lado a lado (imagen de Gonzalo hecha en ChatGPT, con los círculos del rosco VACÍOS porque la primera versión traía letras repetidas/faltantes: presentacion-y-locucion-extensiones/Giro/estudios/Giro_estudio_rosco_atriles_16x9.webp, 1672×941). Encima de los 24 círculos (posiciones medidas, CIRCULOS en giro-rosco-piloto.js) el juego dibuja las 24 letras del Rosco (ABCDEFGHIJKLMNOPQRSTUVYZ), que se prenden una por una. Atril izquierdo: avatar del perfil + nombre en la pantallita; derecho: el reloj (assets/rosco/reloj.webp, "EL RELOJ"). Cartel: "Giro: ¡Hoy juega <nombre> contra el reloj! 24 letras, una vuelta. ¿Se anima?" + "¡A jugar!" (Enter/Esc). Sin deslizar: acostado el cartel va sobre el piso del estudio; parado, abajo en la franja negra. Gonzalo también mandó el atril suelto (fondo blanco) pero no llegó como archivo: no hace falta por ahora (el estudio ya trae los atriles); sirve para duelos/otros juegos. Próximo: el juego dentro del estudio (parte 4). giro-rosco-piloto.js v13, .css v8, rosco v43, sw v536.
```

```text
Fecha: 29/10/2026 — Rosco show (solo Gonzalo): PERSONAJES en los atriles en vez de avatar y reloj (Gonzalo: "personas atrás de los atriles; contra bot nombre inventado; nombre de mujer cualquiera que vaya cambiando"). Dos personajes hechos por Gonzalo en ChatGPT (estilo Pixar, de la cintura para arriba, fondo transparente): presentacion-y-locucion-extensiones/Giro/participantes/participante_hombre.webp (hombre blanco, pelo negro, saco azul y camisa celeste) y participante_mujer.webp (mujer blanca, pelo negro largo, saco negro y remera coral). Atril izquierdo: el jugador (hombre) con su nombre; derecho: la rival bot (mujer) con un nombre de mujer al azar de RIVALES (Martina, Sofía, Valentina, Camila…), distinto en cada partida. Van ATRÁS de los atriles: encima se repite la imagen del estudio recortada (clip-path) solo con el frente de cada atril. Cartel: "Giro: ¡Hoy se enfrentan <nombre> y <rival>! 24 letras, una vuelta. ¿Quién gana?". Al final, la rival hace entre 45% y 85% de aciertos (simulado, el motor del Rosco no se tocó) y el título de Giro dice "¡Le ganaste a X!", "¡Ganó X!" o "¡Empate con X!" (Rosco perfecto siempre gana). Pendiente: duelo online con los nombres reales de los dos. giro-rosco-piloto.js v14, .css v9, rosco v44, sw v537.
```

```text
Fecha: 29/10/2026 — Rosco show (solo Gonzalo): SOLO = UN ATRIL (Gonzalo: "cuando juego solo, un atril nomás; los dos atriles son para sala / de a 2"). Nueva imagen de Gonzalo (ChatGPT, mismo estudio, círculos vacíos, un atril en el centro): Giro/estudios/Giro_estudio_rosco_un_atril_16x9.webp. El atril tapa los 3 círculos de abajo (L, M, N quedan detrás del atril y del personaje, como en la tele). La presentación de participantes ya NO va después de Giro: sale al tocar "Jugar" (rosco-rioplatense.js iniciar() → GiroRoscoPiloto.presentarSolo(empezar)) y recién con "¡A jugar!" arranca la partida (el reloj no corre antes). Solo: un atril, el personaje hombre con el nombre del perfil; "Giro: ¡Hoy juega <nombre>! 24 letras, una vuelta. ¿Podrá completar el Rosco?". Se sacaron la rival bot inventada y su puntaje simulado. presentarDuelo(rival, siguiente) queda lista (dos atriles, hombre y mujer con los nombres reales) pero TODAVÍA NO está conectada al duelo online (hay que frenar a los dos celulares a la vez para que no se desincronicen): pendiente. giro-rosco-piloto.js v15, .css v10, rosco v45, sw v538.
```

```text
Fecha: 29/10/2026 — Rosco show: letras centradas (Gonzalo: "algunas letras quedaron corridas"). Las posiciones salían de una detección aproximada de círculos; ahora se miden sobre el relleno azul de cada círculo (centroide), en los dos estudios (un atril y dos atriles). En el de un atril, L-M-N quedan atrás del atril/personaje y conservan la posición estimada. giro-rosco-piloto.js v16, rosco v46, sw v539.
```

```text
Fecha: 29/10/2026 — Rosco show, dos correcciones (Gonzalo: "al pasar de la apertura a Giro se ve el popup del juego" y "que Giro ya hable, sin tocar Escuchar a Giro"). (1) Al terminar la apertura, primero se arma Giro atrás y recién después la apertura se desvanece (0,65 s, la música baja de a poco): nunca queda a la vista la pantalla del Rosco en el medio. El fondo de la presentación de Giro ahora es opaco (antes 96%, se transparentaba el juego). (2) Giro habla solo apenas aparece (la grabación, también en el final); el botón pasó a "🔊 Repetir". Si el celular no deja reproducir sola la grabación, no cae a la voz femenina del celular: queda el botón. giro-rosco-piloto.js v17, .css v11, rosco v47, sw v540.
```

```text
Fecha: 29/10/2026 — Rosco show (solo Gonzalo, solo partida individual; duelos y demás perfiles sin cambios): EL JUEGO DENTRO DEL ESTUDIO. Imagen nueva de Gonzalo (ChatGPT): el estudio sin atriles con los 24 círculos vacíos → Giro/estudios/Giro_estudio_rosco_juego_16x9.webp; de ahí se sacaron Giro_rosco_juego_rueda.webp (recorte del rosco, 652×781) y Giro_estudio_rosco_juego_fondo.webp (estudio borroso y oscuro). Al tocar "¡A jugar!" en la presentación, el Rosco suma la clase .rr-estudio (rosco-rioplatense.js iniciar): la rueda es el rosco del estudio (no gira; cada letra va en su círculo, GiroRoscoPiloto.posLetra), la letra del turno brilla en dorado y late, acierto verde, error rojo; mientras "gira" corren luces en ronda por las letras pendientes; la letra grande va en el centro del rosco; la pista en un recuadro estilo pantalla de tele; el fondo de toda la pantalla es el estudio; el logo de arriba se oculta mientras se juega; el botón "Pasapalabra" dice "Pasar" (regla: en la tele, Pasar). Todo en giro-rosco-piloto.css (selectores .rr-game.rr-estudio), sin tocar el deslizado. Sin scroll parado (412×870) y acostado (870×412). Nota: con el celular acostado la última fila del teclado propio queda cortada unos píxeles; ya pasaba antes de este cambio. Si el nivel tiene menos de 24 letras, los círculos de las que no se juegan quedan vacíos. giro-rosco-piloto.js v18, .css v12, rosco v48, sw v541.
```

```text
Fecha: 29/10/2026 — Rosco show (solo Gonzalo, partida individual en el estudio): REACCIONES DE GIRO y CIERRE CON ESCENA. (1) Reacciones: Gonzalo grabó en ElevenLabs (voz Cesar Rodriguez) un solo audio con 12 frases y se cortó por silencios en Giro/voz/reacciones/: giro-acierto-1..4 (¡Correcto! / ¡Muy bien! / ¡Eso es! / ¡Excelente!), giro-error-1..4 (¡Uy, no era esa! / ¡Uh, casi! / ¡No, no, no! / ¡Qué lástima!), giro-pasar-1..2 (¡Pasamos! / ¡Seguimos con otra!), giro-tiempo-1..2 (¡Se termina el tiempo! / ¡Rápido, rápido!). Al acertar, errar o pasar, Giro sube desde abajo del rosco con su pose (festejando / confundido / suspenso / sorprendido), dice una frase (no repite la anterior) y se va en 1,7 s. A los 10 s finales avisa una vez, sin pisar la lectura de la pista (solo en las pausas entre letras). Ganchos en rosco-rioplatense.js: enviar(), pasar(), tic() → GiroRoscoPiloto.reaccion(tipo), solo con .rr-estudio. (2) Cierre: al terminar, escena a pantalla completa de victoria (la mitad o más de aciertos) o de revancha (escenas/Giro_cierre_*_16x9.webp), con "aciertos / total" en la pantallita de la escena, errores y puntos abajo, la frase grabada de Giro (perfecto / buena / revancha) y "Ver resultados" que deja el panel original del Rosco. Sin scroll parado y acostado. Pendiente: duelo con dos atriles. giro-rosco-piloto.js v19, .css v13, rosco v49, sw v542.
```

```text
Fecha: 29/10/2026 — Rosco show: en las reacciones Giro aparecía flotando (Gonzalo: "no tiene atril"). Ahora sale parado detrás del atril oficial "GIRÁ Y ADIVINÁ" (Giro/elementos/Giro_atril_oficial_chico.webp, copia liviana de 360 px). giro-rosco-piloto.js v20, .css v14, rosco v50, sw v543.
```

```text
Fecha: 29/10/2026 — Rosco show: el cartel "Jugar nivel N" se veía antes de la apertura (Gonzalo: "arranca con el popup visible; ese popup es lo último de todo"). Pasaba porque lo de Giro (giro-rosco-piloto.js) se carga aparte y tarda un instante. Ahora, solo para Gonzalo, al abrir el Rosco se pone una cortina negra (#rrCortinaG) desde el primer instante; se saca apenas arranca la apertura (o si el archivo de Giro no carga, a los 7 s como máximo, o al salir). Orden: negro → apertura → Giro → cartel de Jugar. rosco v51, sw v544.
```

```text
Fecha: 29/10/2026 — Rosco show: la presentación del participante ("¡Hoy juega Gonzalo!") estaba en silencio (Gonzalo: "no hay música ni presentación"). Ahora suena música: otra parte del mismo tema de Gonzalo (9,2–26,5 s, en loop, voz/giro-participantes-musica.mp3) que baja de a poco al tocar "¡A jugar!". Queda conectada la voz de Giro presentando (a los 1,5 s, con la música más baja mientras habla): voz/giro-rosco-participante.mp3 (solo) y voz/giro-rosco-duelo.mp3 (duelo). PENDIENTE: que Gonzalo las grabe en ElevenLabs con la voz Cesar Rodriguez; mientras no existan, solo suena la música. giro-rosco-piloto.js v21, rosco v52, sw v545.
```

```text
Fecha: 29/10/2026 — Rosco show: en el video de Gonzalo (Redmi) el cartel "Jugar" se transparentaba en el primer instante de la apertura: la capa negra (.grp-apertura) entraba con fundido desde transparente. Ahora el fondo negro aparece entero de una y lo que entra con fundido es el contenido (.grp-ap-cuadro). Vale también para la presentación de participantes y el cierre. giro-rosco-piloto.css v15, rosco v53, sw v546.
```

```text
Fecha: 29/10/2026 — Rosco show: llegó la voz de Giro para la presentación del participante (Gonzalo, ElevenLabs, Cesar Rodriguez, 7,3 s): voz/giro-rosco-participante.mp3 ("¡Y ahora, un fuerte aplauso para nuestro participante! Veinticuatro letras, una sola vuelta. ¿Podrá completar el Rosco?"). Suena a 1,5 s de abrir la escena con la música más baja. Falta la de duelo (voz/giro-rosco-duelo.mp3). sw v547.
```

```text
Fecha: 29/10/2026 — Rosco show: llegó la voz de Giro para el duelo (voz/giro-rosco-duelo.mp3: "¡Esta noche se enfrentan dos participantes! Veinticuatro letras, una sola vuelta. ¿Quién se lleva el Rosco?"). Queda lista para cuando se conecte la escena de dos atriles al duelo online (pendiente). sw v548.
```

```text
Fecha: 29/10/2026 — Inicio: el botón "Jugá más juegos de Girá y Adiviná" (#bExtensiones) tardaba unos segundos en aparecer (Gonzalo: "que aparezca siempre como todos, sin cargar"). Arrancaba con hidden y recién lo mostraba extensiones.js, que es de los últimos scripts del index. Ahora es visible desde el arranque; si se toca antes de que cargue extensiones.js, queda anotado (data-pendiente) y el lobby se abre apenas carga. EXTENSIONES_HABILITADAS=false lo sigue ocultando. Para todos los usuarios. extensiones.js v107, sw v549.
```

```text
Fecha: 29/10/2026 — Rosco show, arranque de la partida (videos de Gonzalo: "hace algo raro, se achica y agranda"; el segundo video muestra cómo tiene que quedar: rosco grande, teclado cerrado). Tres arreglos (solo Gonzalo / estudio): (1) el teclado del celular ya no se abre solo al empezar (enfocar() no enfoca el cuadro si no estaba enfocado); se abre al tocar el cuadro, y si el rosco se achica lo hace suave (transición 0,3 s). (2) Después de "¡A jugar!" se veía un instante el cartel "Jugar nivel N": ahora el cartel se oculta debajo de la presentación y la partida se arma atrás antes de que la presentación se desvanezca. (3) Se retiró el aviso amarillo "Prueba de voz" (avisarVozGonzalo ya no hace nada; Giro usa grabaciones). giro-rosco-piloto.js v22, .css v16, rosco v54, extensiones.js v108, sw v550.
```

```text
Fecha: 29/10/2026 — Rosco show: DECISIÓN de Gonzalo: en la PARTIDA vuelve el rosco de siempre (gira y se arma con las letras del nivel: 12, 20…), porque el rosco del estudio tiene 24 círculos fijos y en niveles con menos letras quedaban círculos vacíos ("me gustaba más el rosco anterior; el del estudio para la presentación"). El rosco del estudio (con letras) queda solo en la presentación de participantes. En la partida se mantienen: fondo del estudio, pista estilo pantalla de tele, reacciones de Giro con atril, botón "Pasar", sin logo arriba y el rosco un poco más grande con el celular parado. Se sacó posLetra() del armado de la rueda. giro-rosco-piloto.css v17, rosco v55, sw v551.
```

```text
Fecha: 29/10/2026 — Rosco show: al ir a responder (se abre el teclado del celular) el rosco se achicaba (Gonzalo: "que se mantenga igual como siempre"). El ancho del rosco en el estudio dependía del alto visible, que baja con el teclado. Ahora usa --rr-alto-libre (alto de la pantalla SIN teclado, lo pone ajustarPantalla() del Rosco): mismo tamaño con teclado abierto o cerrado; el Rosco ya corre la pantalla para que se vea el cuadro de escribir, como antes. giro-rosco-piloto.css v18, rosco v57, sw v553.
```

```text
Fecha: 29/10/2026 — Rosco show preparado para cualquier jugador (Gonzalo: "dejar preparado para todos"; sigue visible solo para Gonzalo hasta que decida abrirlo). El nombre ya salía del perfil de quien juega; faltaba el personaje y la voz. (1) La primera vez que entra a la presentación, el jugador elige "¿Cómo querés aparecer en el show?": Hombre o Mujer (con los dos personajes); queda en localStorage gya_giro_personaje (se respalda con el resto del estado) y se puede cambiar con "👤 Cambiar personaje" en la presentación. (2) Voz de Giro según el personaje: voz/giro-rosco-participante.mp3 ("nuestro participante") o voz/giro-rosco-participante-mujer.mp3 ("nuestra participante", grabada por Gonzalo, 7,2 s). (3) En el duelo: el jugador con su personaje a la izquierda y el rival con el otro a la derecha (no se sabe el del rival). PENDIENTE para abrirlo a todos: hoy el show carga solo con esGonzalo() y el modo de prueba (pruebaG) del Rosco. giro-rosco-piloto.js v23, .css v19, rosco v58, sw v554.
```

```text
Fecha: 30/10/2026 — Duelo de Conocimiento, banderas (Gonzalo: "dije Bosnia, Bosnia Herzegovina, todo, y no me la tomó"). Causa: el país estaba como "Bosnia-Herzegovina" y la respuesta (hablada o escrita, misma función countriesSpoken) solo valía si se decía exactamente "bosnia herzegovina"; "Bosnia" sola o "Bosnia y Herzegovina" (nombre oficial) no. Auditoría de los 188 países: (1) Bosnia pasa a "Bosnia y Herzegovina" y acepta bosnia / bosnia y herzegovina / bosnia herzegovina / hercegovina. (2) Formas habituales y como las escribe el reconocedor de voz para ~40 países: Catar/Qatar, Irak/Iraq, Kenia/Kenya, Myanmar/Birmania, Trinidad, Timor, Antigua, Arabia, Corea, Emiratos, Macedonia, Papúa, Burkina, Zimbabwe, Malawi, Botswana, Fiji, Eswatini/Suazilandia, Kazajstán/Kazakhstan, Belarús, Bangladesh, Baréin/Bahrein, Djibouti, Surinam/Suriname, Guinea Bissau, San Vicente, Santo Tomé, San Cristóbal/Saint Kitts, Feroe, Salomón, Isla Mauricio, EEUU, etc. (3) countriesSpoken ahora busca de la forma más larga a la más corta y tapa lo ya reconocido: "Sudán del Sur" ya no cuenta también como "Sudán", ni "República Dominicana" como "Dominica". Probado: los 188 nombres oficiales se reconocen y los casos dudosos dan el país correcto. duelo-conocimiento.html v23, extensiones.js v109, sw v565.
NOTA (no se tocó): el Duelo muestra "PASAPALABRA" al pasar; la regla del proyecto es no usar esa palabra (marca). Preguntarle a Gonzalo si se cambia por "PASÓ".
```

```text
Fecha: 30/10/2026 — El Rosco por voz: a veces una respuesta equivocada no daba error y el micrófono seguía escuchando (Gonzalo). Dos causas en procesarResultadoVozG: (1) el error solo se contaba con un resultado FINAL; Android a menudo deja la frase "a medio escribir" (parcial), corta y vuelve a escuchar, y esa respuesta nunca contaba. Ahora un parcial equivocado que queda quieto 2 s, o que queda al cortarse el micrófono, pasa a error pendiente (2,5 s para corregir). (2) Con un error ya pendiente, cada frase nueva que se oía (ruido, "eh") reiniciaba la cuenta de 3 s y el error podía no llegar nunca; ahora no la reinicia. Se mantiene: el acierto se toma al instante (aun parcial) y si te entendió mal podés repetir la palabra buena dentro del margen. Probado con un reconocedor simulado: parcial equivocado → error; final + ruido → error a los 3 s; "ventilador" y enseguida "pizarrón" → acierto sin error. rosco v69, sw v566.
```

```text
Fecha: 30/10/2026 — Duelo de Conocimiento: revisión de respuestas del final rehecha como planilla (Gonzalo: "no me gusta la visual de las respuestas, mejorala como el Tutti, no se entiende nada"). Antes: dos columnas de tarjetas grandes ("✓ 5. Correcta / ¿DE QUÉ PAÍS ES ESTA BANDERA? / Respondió… / Correcta…"). Ahora (renderReview): una tabla con una fila por pregunta (#) y una columna por jugador (nombre y "N ✓ · M ✕" arriba, fija al deslizar dentro de la tabla). Cada casilla: banderita (o la imagen de la ciudad/videojuego, o 🔢 ⭐ ⚽), la respuesta correcta en negrita y, si erró, en rojo "dijo «…»", "pasó" o "⌛ sin tiempo"; fondo verde (✓), rojo (✕) o gris (⌛). El historial ahora guarda code/img/grid/cell para la miniatura. Ya no dice "Pasapalabra" en la revisión. duelo-conocimiento.html v24, extensiones.js v110, sw v567.
```

```text
Fecha: 30/10/2026 — Duelo de Conocimiento con dibujos, sin deslizar y con Compartir (Gonzalo: "mejorar el asset de imagen, que todo entre sin scroll y una forma de compartir resultados"; "como todos los que tenemos en las extensiones"). (1) Hoja 4x5 de ChatGPT (prompt de Claude, mismo estilo y paleta que las otras extensiones) recortada por figura en assets/duelo/arte/: logo, vs, pulsador, reloj, c_banderas, c_matematica, c_famosos, c_futbol, c_ciudades, c_videojuegos, acierto, error, voz, escribir, ganador, compartir, rival_virtual, mismo_celular, con_amigo, empate (pulsador, reloj y logo quedan para usar). Usados: íconos en los modos (Rival virtual / Mismo celular / Con un amigo), en las 6 categorías y en Voz/Escribir; el "VS" dibujado en la presentación y en el sorteo; tilde/cruz grandes que saltan sobre la pregunta al responder (observa la clase de #feedback); copa o empate en el final. (2) Celular parado: mientras se juega (html.dc-jugando, según phase) se ocultan el título grande, el conductor, las luces de arriba y las ayudas, y se achican personajes y cartelitos: entra sin deslizar desde ~700 px de alto (en menos se ocultan los personajes). En el final los botones Cambiar/Compartir van arriba y REVANCHA abajo a lo ancho (antes se cortaba). (3) Botón "Compartir" en el final: arma una imagen 1080×1350 (logo, copa, ganador, aciertos y errores de los dos, "Jugá en girayadivina.com") y la comparte con el menú del celular (WhatsApp/Instagram); si el celular no deja compartir imágenes, comparte el texto con el link girayadivina.com/?ext=duelo-conocimiento, y si tampoco, abre WhatsApp. duelo-conocimiento.html v25, modos v20, extensiones.js v111, sw v568.
```

```text
Fecha: 30/10/2026 — Duelo de Conocimiento: "terminé la partida y el audio seguía" (Gonzalo). Al terminar, finish() apagaba la voz y el reconocimiento de la pantalla principal, pero no el micrófono propio de los modos (duelo-conocimiento-modos.js, rival virtual / con un amigo), que seguía escuchando; además una lectura pendiente podía volver a prenderlo. Ahora finish también hace stopMic(), startMic() no arranca con la partida terminada y speak() no habla después del final. Probado con un micrófono simulado: 1 abierto durante la partida → 0 después del final. Además, en el final no se selecciona texto al dejar el dedo apretado (salía «Copiar / Seleccionar todo»). modos v21, duelo-conocimiento.html v26, extensiones.js v112, sw v569.
```

```text
Fecha: 30/10/2026 — Duelo de Conocimiento (dos jugadores en el mismo celular, por voz): "la primera respuesta siempre la tengo que decir dos veces" (Gonzalo). Causa: el micrófono se prende al tocar Empezar (para pedir el permiso) y queda escuchando en silencio durante el sorteo y la carga de la imagen; Android corta esa escucha por silencio a los ~5 s, justo cuando el jugador contesta la 1ª pregunta, y lo que dice mientras se reconecta se pierde. Ahora, al aparecer la 1ª pregunta, el micrófono se reinicia limpio (0,3 s) y escucha desde ahí; el resto de las preguntas siguen igual. Probado con un micrófono simulado: la 1ª respuesta entra a la primera. modos v22, duelo-conocimiento.html v27, extensiones.js v113, sw v570.
```

```text
Fecha: 30/10/2026 — Idea guardada: «El Trato Sucio» (Gonzalo trajo el documento con la propuesta). Se revisó y se corrigió el reglamento (pacto con todos iguales, cartas antes del debate, misión secreta del saboteador, pistas de Giro, puntos por acertar la acusación, traición propia como comodín de una vez, mínimo 4 jugadores). Queda en IDEA_TRATO_SUCIO.md y como pendiente; no se implementó nada.
```

```text
Fecha: 30/10/2026 — El Trato Sucio: versión de prueba contra bots, solo para Gonzalo (Gonzalo: "quiero hacerlo pero jugar todos contra bot con la metodología esa para entenderlo"). Extensión nueva en «Juegos de previa» (soloGonzalo:true, insignia 🧪 Prueba): trato-sucio.js + trato-sucio.css. Un celular: vos contra 3–7 bots (Martín, Lucía, Pedro…), 6 rondas, con las reglas de IDEA_TRATO_SUCIO.md: situación con 4 opciones (25 situaciones, sin repetir con Vistas "trato") → carta secreta (LEAL / SABOTEADOR con misión «que X saque 2 votos o más»; 3 de cada 4 rondas hay saboteador) → primer voto → debate de 40 s con chat de bots (el bot saboteador empuja su opción y manda ofertas anónimas; si el saboteador sos vos, ofrecés el trato a un bot) → pacto = la más apoyada → voto final (cumplido solo si todos votan igual; comodín «traicionar por mi cuenta» una vez por partida) → pistas de Giro (cuántos cambiaron el voto, votos de la opción sospechosa) → acusación (los bots sospechan según las pistas) → revelación con el detalle de puntos de cada uno. Cartel 📖 que explica cada paso (se puede apagar). Giro con sus poses PNG. Probado con Playwright: 6 rondas completas sin errores. extensiones.js v114, sw v571.
```

```text
Fecha: 30/10/2026 — El Trato Sucio con dibujos (Gonzalo: "mejorá todo ese asset de imágenes porque no voy entendiendo nada"; "las cartas quiero que sean las del Word"). assets/trato/: logo (de Gonzalo) e icono del menú; cartas del Word (carta_dorso, carta_leal, carta_sabo); de la hoja 4x5 de ChatGPT recortada por figura: complice, oferta, urna, debate, pacto, pacto_roto, pistas, acusacion, revelacion, comodin, reloj, mision, descubierto, escapo, cumplieron, trofeo, mesa (las 3 cartas de la hoja no se usan). Pantallas: barra de 8 pasos con dibujo arriba (el paso actual iluminado), cartel dorado «QUÉ HACÉS AHORA» en cada paso, inicio con logo y las 7 partes de la ronda con dibujo + quién gana (leal / saboteador), la carta se da vuelta tocando el dorso del Word, misión con pergamino, cartel verde «EL PACTO ES», comodín con su carta, en la revelación se dan vuelta las cartas de todos y un dibujo grande según cómo terminó (esposas, ladrón que escapa, manos juntas, contrato roto); final con logo y copa. El botón «Mi carta» muestra la miniatura de tu carta. Falta una carta CÓMPLICE con el estilo del Word (por ahora la de la hoja). trato-sucio v2, extensiones.js v115, sw v572.
```

```text
Fecha: 30/10/2026 — El Rosco por voz: "si dice mal es mal" (Gonzalo, captura con «Oí «ventanal» · si entendí mal, repetí ahora»). Se sacó el margen para repetir: una respuesta final equivocada cuenta como error al instante (antes esperaba 3 s), y un parcial equivocado que queda quieto 1,5 s también (antes 2 s + 2,5 s). El cartel ahora dice solo «Oí «…»». El acierto sigue tomándose al instante, aun parcial. Probado con micrófono simulado: final mal → error a los 0,4 s; parcial mal → error entre 1 y 2 s. rosco v70, sw v573.
```

```text
Fecha: 31/10/2026 — Juegos en la tele: 3 juegos nuevos (Gonzalo: "¿qué número soy? la tele muestra el número y la persona se pone de espaldas; ¿quién soy? se muestra el famoso…; duelo de conocimiento jugás respondiendo con el audio, en la pantalla se ven los atriles y la pregunta; contra bot u online cada uno con su celular"). En tele.js: (1) ¿Qué número soy?: el celular con el control elige 1–10/50/100 y toca «Mostrar número»; la tele cuenta 3 («¡De espaldas a la tele!») y muestra el número gigante en la bolilla; botones «Otro número» y «Ocultar». (2) ¿Quién soy?: el control elige quién adivina, categoría (las de quien-soy-datos.js, misma memoria Vistas "quien_soy") y tiempo; la tele cuenta 3 y muestra la palabra gigante con reloj; TODOS los celulares tienen ✔ ¡ACERTÓ! / ⏭ PASÓ; al final, lista de palabras y récord (gya_tele_records.quien). (3) Duelo de Conocimiento: la tele carga duelo-conocimiento.html?tv=1 en un iframe (dibujado a 2/3 y agrandado ×1,5); modo «Contra el bot» (juega el del control) o «Contra otro celular» (el Duelo corre en modo "dos jugadores aquí" en la tele, cada uno con su celular). El micrófono es el celular del jugador de turno: tele.js escucha con SpeechRecognition en ese celular y manda lo que oye (dc_voz) a la tele, que lo pasa a dueloTV.voz → procesarVoz (misma lógica que el micrófono propio: acierto, «paso», país equivocado = error). También «Paso» y responder escribiendo desde el celular. En duelo-conocimiento-modos.js: MIC_EXTERNO (?tv=1), procesarVoz separado de mic.onresult, micExternoListo y la API window.dueloTV (configurar/voz/listo/pasar/texto/revancha/estado). Menú de la tele con tarjetas más bajas para que entren las 9. Probado con Playwright (tele + 2 celulares por BroadcastChannel, micrófono simulado): número, ¿Quién soy? (✔ desde otro celular suma), duelo de a dos (3 respuestas por voz → aciertos 1 y 2) y contra el bot. tele.js v8, tele.css v6, modos v23, duelo html v28, extensiones.js v116, sw v574.
```

```text
Fecha: 31/10/2026 — tele/index.html (girayadivina.com/tele) sin deslizar (Gonzalo: "esto tiene que adaptarse sin scroll a una pantalla", captura en la compu). En pantalla ancha (horizontal, ≥700 px) va en dos columnas: a la izquierda logo, título y «Esta pantalla es la tele»; a la derecha el formulario (o «Tu tele ya está vinculada»); medidas según el alto de la pantalla. En celular parado se achicaron márgenes. Comprobado: entra justo en 1360×607, 1280×720, 1920×1080 y 390×844. No se tocó nada del deslizar (solo tamaños). sw v575.
```

```text
Fecha: 31/10/2026 — tele/index.html: en la compu o la tele (pantalla horizontal de 900 px o más) ya no se ven «Tu nombre» ni «Código» (Gonzalo: "sacá eso"; son para los celulares). Solo logo, título y el botón dorado «📺 Esta pantalla es la tele», más un enlace chico «Estoy en un celular o tablet: entrar con el código» que muestra el formulario (y con ?cambiar=1 sale el formulario directo). En el celular sigue igual. sw v576.
```

```text
Fecha: 31/10/2026 — Menú de la tele (index.html?tele=1) entero en la pantalla, sin deslizar y un poco más chico (Gonzalo). Antes las medidas iban en vw y en una pantalla baja (compu 1360×607) la tercera fila de juegos quedaba cortada. Ahora la sala (logo, girayadivina.com/tele, código, jugadores) y las 9 tarjetas usan --u = min(1vw, 2,2vh): en una tele 16:9 se ve igual que antes y en pantallas más bajas se achica. Comprobado: entra en 1360×607, 1280×720, 1920×1080 y 1024×600. tele.css v7, sw v577.
```

```text
Fecha: 31/10/2026 — El Rosco en la tele con todo el show de Giro, voz y resultados (Gonzalo: "todo lo que hicimos con Giro e inmersión a TV"; "precisa audio para jugar"; "no muestra lo que dije, solo verde y cruz"; "los resultados nuevos"). En tele.js (juegoRosco): (1) Show: al elegir el Rosco la tele carga giro-rosco-piloto.js y hace apertura con música → Giro presenta (voz grabada) → el jugador (el del control, con su personaje hombre/mujer que manda el celular en el "hola") en su atril del estudio → partida con el fondo del estudio → Giro reacciona con pose, atril y frase grabada en cada acierto, error, pasar y al terminar el tiempo → cierre en el estudio (escena de ganador o revancha con su voz) → planilla. En la revancha no repite la apertura. El celular con el control tiene «⏭ Siguiente» y si nadie toca, cada parte avanza sola (Giro 14 s, participantes 12 s, cierre 11 s). (2) Voz: el celular del que juega escucha (mismo micrófono que el Duelo en la tele): acierto al instante aun parcial, «Pasar» pasa, final equivocado = error en el acto (parcial quieto 1,5 s = final); 1,2 s después de cada respuesta se ignora lo que llegue tarde; al cambiar de letra el celular reinicia la escucha. (3) En la tele: «🎙 Oí: «…»» en vivo, ✓ ¡Bien! «PALABRA» y ✘ Dijo «…» · Era PALABRA. (4) Final: planilla en dos columnas con cada letra, la palabra y ✓ acertó / ✘ dijo «…» / ⏭ sin responder. giro-rosco-piloto.js v28 (opciones nuevas compatibles: nombre/personaje en presentarSolo, contenedor en reaccion, callbacks en mostrarInicio/mostrarFinal, avanzar() y etapa()). tele.css: las capas del show (.grp-apertura/.grp-overlay) ya no las esconde html.tele-modo. tele.js v9, tele.css v8, rosco v71, sw v578.
```

```text
Fecha: 31/10/2026 — 100 Rioplatenses en la tele: el mismo programa que el Rosco (Gonzalo: "¿no podés usar el fondo del rosco para que el programa sea el mismo?"). Sin imágenes nuevas: fondo del estudio del Rosco (Giro_estudio_rosco_juego_fondo.webp), Giro en su atril chico a la izquierda que cambia de pose (con las tarjetas al leer, festejando al acertar, confundido en cada ✘, sorprendido si se cierra con 3 errores, festejando si completan el tablero), la pregunta en un cartel dorado y el tablero con las piezas de assets/cien (número en círculo, la respuesta nueva se da vuelta grande con brillo). Voz: la tele lee "Ronda N, vale por M. <pregunta>" y "¡Está! <respuesta>. N puntos." con la voz más grave que tenga (obtenerVozMasculina); en cada error suena una frase grabada de Giro (voz/reacciones/giro-error-N.mp3). La ✘ grande dice «…» no está. tele.js v10, tele.css v9, sw v579. Pendiente si Gonzalo quiere más lujo: el prompt 2 de piezas del tablero (casilleros y cruz dibujados).
```

```text
Fecha: 31/10/2026 — Rosco en la tele: pantalla negra al arrancar y la presentación del jugador que no cargaba (Gonzalo). Causas: la escena de Giro presentando era un PNG de 1,7 MB (Giro_presentacion_plano_general_16x9.png) y la tele recién empezaba a bajar el show al elegir el Rosco. Ahora: la escena está en .webp (147 KB; giro-rosco-piloto.js v29 la usa también en el celular), la tele precarga en el menú (1,5 s después de abrir) el script del show, sus 17 imágenes y las 3 músicas/voces, y antes de la apertura espera a que estén (máx. 6 s) mostrando «Preparando el estudio…» sobre el estudio en vez de negro. Probado: la apertura aparece a los 73 ms de elegir el Rosco. (El negro corto del principio de la apertura —1,3 s antes de que se prendan las luces— es parte del diseño del show.) tele.js v11, rosco v72, sw v580.
```

```text
Fecha: 31/10/2026 — Rosco en la tele: la presentación de Giro ("¡Bienvenidos al Rosco!") mostraba la barra de desplazamiento con flechitas al costado (Gonzalo, captura en la compu 1366×607): no entraba en la pantalla porque el cartel con los botones iba debajo del estudio. Solo en la tele (html.tele-modo, tele.css): el estudio ocupa todo el alto posible y el cartel va encima, abajo, con el título y los botones (sin la descripción). Comprobado sin desplazamiento en 1366×607, 1280×720 y 1920×1080. El celular no cambia. tele.css v10, sw v581.
```

```text
Fecha: 31/10/2026 — Juegos en la tele: el menú del celular dejó de ser una lista de botones (Gonzalo: "en el cel aparece un listado nomás"). Ahora: «¿A qué juegan?» + «Tocá un juego y se abre en la tele», los jugadores de la sala (🎮 el del control) y tarjetas en dos columnas con el mismo dibujo de cada juego que la tele, su nombre y una línea de qué es. La tele manda icono y descripción en el estado del menú. tele.js v12, tele.css v11, sw v582.
```

```text
Fecha: 31/10/2026 — Mímica en la tele, como concurso (Gonzalo: "la tele muestra la frase, uno de espaldas adivina y los demás hacen la mímica"; "gana el que adivine más en tantos segundos, como programas de tele"). Nuevo juego en tele.js (juegoMimica): el control elige frases (Fácil/Media/Difícil/Mezcla, mismas listas de mimica-datos.js y misma memoria Vistas "mimica") y el tiempo de cada uno (45/60/90 s); juegan todos los celulares de la sala, uno por turno. Turno: telón con haz de luz, cartel «LE TOCA ADIVINAR A <nombre> · ¡DE ESPALDAS A LA TELE!» y cuenta 3-2-1; después la frase gigante (la letra se achica si hay una palabra larga, nunca se corta a mitad), reloj circular que se vacía y se pone rojo en los últimos 10 s, Giro en su atril y la tabla de jugadores. Todos los celulares menos el del que adivina tienen ✔ ¡ADIVINÓ! / ⏭ PASAR; el que adivina ve «¡Te toca adivinar! De espaldas, no mires la tele». Fin del turno: aplausos y lista de frases; «Siguiente» en el control. Final: copa, «¡Ganó X!» (o empate) y podio; récord en gya_tele_records.mimica. Arreglo de paso: elegir el tiempo desde el celular no andaba en ¿Quién soy? (el dato "t" pisaba el tipo del mensaje); ahora va como "seg" y accion() ya no deja que un dato pise el tipo. tele.js v13, tele.css v12, sw v583.
```

```text
Fecha: 31/10/2026 — Juegos en la tele: todos arrancan con el programa (Gonzalo: "todos los juegos de tele tienen que tener esa presentación de Girá y Adiviná y a Giro en un atril que va a presentar el juego como el Rosco; después vemos el audio de cada uno"). Al elegir cualquier juego desde el menú: apertura con música y logo → Giro en su atril con el rótulo «GIRÁ Y ADIVINÁ · <JUEGO>», título y botón «¡A jugar!» → el juego. El celular con el control tiene «⏭ Siguiente»; si nadie toca, Giro termina y arranca solo (16 s). En revancha/«otra» no se repite. El Rosco mantiene su show (apertura → Giro → participante) y ahora la apertura sale cada vez que se lo elige desde el menú. Textos de cada juego en GIRO_INTROS (tele.js). Audio: presentacion-y-locucion-extensiones/Giro/voz/tele/giro-intro-<id>.mp3 (ahorcado, cien, ruleta, tutti, puzzle, duelo, quien, numero, mimica); mientras no estén, Giro lo dice con la voz de la tele (la más grave). PENDIENTE: Gonzalo genera esos 9 audios en ElevenLabs con los textos que le pasé. giro-rosco-piloto.js v30 (presentarJuego, rótulo/botón/respaldo de voz en presentar), tele.js v14, rosco v73, sw v584.
```

```text
Fecha: 31/10/2026 — Voz de Giro en la presentación de cada juego de la tele. Gonzalo grabó los 9 textos juntos en ElevenLabs (voz Cesar Rodriguez, la de Giro); se transcribió con Descript (proyecto "Giro intros tele" en su drive; ElevenLabs daba Forbidden) y se cortó por los tiempos de cada «Bienvenidos…» en presentacion-y-locucion-extensiones/Giro/voz/tele/giro-intro-<id>.mp3 (ahorcado 10,5 s, cien 12,2, ruleta 7,9, tutti 9,5, puzzle 7,4, duelo 10,9, quien 8,6, numero 9,0, mimica 10,0). Ya no hace falta la voz de la tele para las presentaciones (queda de respaldo si un audio no carga). El pendiente de esos audios quedó resuelto. sw v585.
```

```text
Fecha: 31/10/2026 — Ahorcado (celular y tele): "después de mucha inactividad, la primera letra que pongo hace como un negro y va apareciendo; después todas impecables" (Gonzalo). Causa: la casilla con letra (assets/ahorcado/casilla_ok.webp) es un fondo CSS que el navegador recién pedía con el primer acierto; después de un rato quieto esa primera carga tardaba y la casilla se veía vacía/oscura. Ahora: el Ahorcado del celular baja y decodifica sus 12 dibujos al abrir y los deja en memoria; la tele precarga los del Ahorcado al abrir el menú (junto con el show de Giro) y al elegirlo; y en los dos queda un pseudo-elemento invisible con casilla_ok/casilla para que estén ya dibujadas. Comprobado: casilla_ok se pide al abrir, antes de jugar. ahorcado v15, extensiones.css v150, tele.js v15, tele.css v13, sw v586.
```

```text
Fecha: 31/10/2026 — Mímica: solo frases cortas, en el celular y en la tele (Gonzalo: "un pirata con pata de palo… son frases muy largas para jugar y que adivinen"). Se usan solo las de hasta 3 palabras: Fácil 67 de 96, Media 54 de 72, Difícil 48 de 60 (169 en total). Las largas siguen en mimica-datos.js pero no salen. El juego del celular quedó igual (dos equipos, uno actúa y su equipo adivina); Gonzalo lo va a pensar. mimica v8, tele.js v16, sw v587.
```

```text
Fecha: 31/10/2026 — Mímica: frases todavía más cortas, sin artículos (Gonzalo: "que no haya un, la y esas cosas: Cebar Mate, Tender Ropa"). window.mimicaCortas (mimica.js, la usa también la tele) saca "un, una, unos, unas, el, la, los, las, al" y la "a" del medio, sin repetir, y deja las de hasta 3 palabras: CEBAR MATE, TENDER ROPA, PASEAR PERRO, JUGAR PLAYSTATION, REY LEÓN, CASA DE PAPEL, PEREZOSO… Quedan Fácil 77, Media 69, Difícil 57 (antes 67/54/48: al sacar artículos entran más). mimica-datos.js no se tocó (se acorta al jugar). mimica v9, tele.js v17, sw v588.
```

```text
Fecha: 31/10/2026 — Mímica (celular y tele): sin elegir dificultad y títulos completos (Gonzalo). (1) Ya no se elige Fácil/Media/Difícil: window.mimicaMazo arma un mazo mezclado e intercalado (una fácil, una media, una difícil…) para que a nadie le toquen todas difíciles seguidas; cada frase vale 1 punto. En el celular las metas pasaron a 5/10/15 puntos (antes 10/20/30, cuando valían +1/+2/+3) y se sacó la elección de dificultad del inicio; el juego sigue siendo de dos equipos. En la tele se sacó el selector de frases. (2) Las películas y series (principio de MIMICA_MEDIA, hasta "SALTO CON GARROCHA") quedan con su nombre completo (EL PADRINO, LOS INCREÍBLES); al resto se le sacan los artículos. Siguen hasta 3 palabras (199 frases). mimica v10, tele.js v18, sw v589.
```

```text
Fecha: 31/10/2026 — Botón 📺 «Jugar en la tele» en la pantalla de inicio (prueba, SOLO Gonzalo: se muestra si esGonzalo()). Gonzalo: "como tienen muchas aplicaciones, una tele arriba a la derecha para compartir pantalla y conectar por wifi". Está junto a 🔊 y ⚙️. Al tocarlo abre una ventana con 3 formas: (1) 📡 Transmitir a la tele: usa la Presentation API de Chrome (el mismo sistema del botón de transmitir de YouTube) — busca teles con Chromecast / Google TV / Android TV en el wifi; al elegir una, la tele abre index.html?tele=1&cod=<código que inventa el celular> y este celular entra a la sala solo, sin escribir código y sin recargar (unirseTele, para no cortar la transmisión). Avisa si ve una tele disponible. No anda con Samsung/LG comunes (no tienen Cast) ni si el navegador no lo permite (puede pasar dentro de la app instalada; ahí queda deshabilitado y dice que pruebe en Chrome). (2) 🔢 Con un código: lleva a girayadivina.com/tele, como siempre. (3) 📱 Duplicar la pantalla: instrucciones (Android: Transmitir/Smart View; iPhone: Duplicar pantalla). La tele ahora acepta ?cod= en la URL. Probado con una tele simulada: el celular quedó en la sala de la tele con el mismo código. Falta probar con un Chromecast real. tele.js v19, tele.css v14, sw v590.
```

```text
Fecha: 31/10/2026 — El botón 📺 del inicio (solo Gonzalo) ahora va directo a girayadivina.com/tele (Gonzalo). Para duplicar la pantalla usa «Emitir» del centro de control del Redmi. La ventana con «Transmitir a la tele» (Chromecast) quedó guardada en Tele.compartirPantalla por si se vuelve a usar. tele.js v20, sw v591.
```

```text
Fecha: 31/10/2026 — El botón 📺 del inicio (solo Gonzalo) volvió a abrir la ventana «Jugar en la tele» (Gonzalo: "volvé a como estaba"): Transmitir a la tele por Chromecast (la tele abre la sala sola y el celular entra sin código), «Con un código» (girayadivina.com/tele) y cómo duplicar la pantalla. tele.js v21, sw v592.
```

```text
Fecha: 31/10/2026 — El 📺 del inicio (solo Gonzalo) va directo a girayadivina.com/tele (Gonzalo: "apretar el ícono va a /tele, miro el cel, me uno a lo que dice la tele y arranco a jugar"). Flujo: en la tele girayadivina.com/tele → «Esta pantalla es la tele» (muestra el código); en el celular 📺 → nombre + código → menú de juegos. La ventana de Chromecast quedó guardada en Tele.compartirPantalla. tele.js v22, sw v593.
```

```text
Fecha: 31/10/2026 — El 📺 del inicio (solo Gonzalo) busca la tele directo por Chromecast (Gonzalo: "por si no tengo navegador en la tele"; su Panavox con Play Store = Android TV con Chromecast incorporado). Un toque → Chrome muestra las teles del wifi → se elige → la tele abre index.html?tele=1&cod=… sola (sin navegador ni código) y el celular entra a la sala sin recargar. Si no hay teles con Chromecast o el celular no lo permite (p. ej. dentro de la app), se abre la ventana con «Con un código» y «Duplicar la pantalla». Si cancela la lista, no pasa nada. Probado con tele simulada (con tele: el celular queda en la sala; sin tele: abre la ventana). Falta probar con la Panavox real. tele.js v23, sw v594.
```

```text
Fecha: 31/10/2026 — Botón 📺 del inicio (solo Gonzalo): menú «Jugar en la tele» con las 3 formas y un popup explicativo para cada una (Gonzalo: "entrás al ícono de tele: lo más fácil, con código, celular de tele; seleccionás y abre un popup explicativo con esas imágenes"). Menú: tarjetas con dibujo — ⭐ Transmitir (Chromecast/Google TV, la más fácil, resaltada), 🔢 Navegador de la tele (código), 📱 Un celular de tele (plan B, emitir). Al tocar una: popup con su dibujo (assets/tele/transmitir|codigo|celular-tele.webp, armados con capturas reales), los pasos, qué necesita y el botón: «Buscar teles» (Chromecast; avisa si ve una tele, y si no encuentra sugiere las otras), «Poner el código» (va a tele/) o «Este celular es la tele» (abre index.html?tele=1 en ese celular para emitirlo); y «Ver las otras formas». Probado con tele simulada: transmitir deja el celular en la sala. tele.js v24, tele.css v15, sw v595.
```

```text
Fecha: 30/10/2026 — Inicio igual para todos que el de Gonzalo y Vale (Gonzalo: "Sala/TV Familia quede igual que a Gonzalo y Vale en inicio, que se reemplace por Torneos"). Antes el botón Torneos se ocultaba solo para andres/romina/gonzalo/vale (puedeVerSalaTV) y el resto veía Sala TV / Familia + Torneos; ahora nadie ve Torneos en el inicio y todos ven Sala TV / Familia (va a girayadivina.com/tele) en la grilla, igual que Gonzalo. Torneos sigue en el código (capaTorneos, tickets), solo se oculta el botón del inicio. sw v596.
```

```text
Fecha: 30/10/2026 — El botón 📺 del inicio (#btnTeleCast, "Jugar en la tele": menú con Transmitir / Con código / Celular de tele) ahora lo ven todos, no solo Gonzalo (Gonzalo: "lo del icono de tele del juego dejale a todos"). tele.js v25, sw v597.
```

```text
Fecha: 30/10/2026 — Guardada para el futuro la captura del juego principal (tablero + ruleta girando) en promo/referencias/ruleta-juego-principal.webp, anotada en IDEAS.md ("Imágenes guardadas para videos o publicidad"). Gonzalo: "guardame esta imagen a futuro… para imagen a futuro en algún video o imagen". No la carga el juego, no hace falta tocar versiones ni sw.
```

```text
Fecha: 30/10/2026 — Nueva intro de 10 s en la tele (Gonzalo: "que sea de 10 segundos con un poco más de intro de Girá y Adiviná… y subilo a tv cambiando por este video"). En Juegos en la tele (html.tele-modo) la apertura del programa ya no es la de imágenes de 15 s: es un video presentacion-y-locucion-extensiones/Giro/video/giro-apertura-tele.mp4 (y .webm, se elige con canPlayType): 0-3 s estudio vacío que se prende y el logo; 3-6,2 s cortes rápidos con destello (ruleta girando, Rosco, 100 Rioplatenses, Mímica); 6,2-6,8 s negro "esto es…"; 6,8-10 s logo con golpe, temblor, papelitos y aplausos. Música: principio + final de giro-apertura-musica.mp3, ruido-ruleta, aplausos y festejo-frase. Se arma con una página HTML renderizada cuadro a cuadro con Playwright + ffmpeg (no está en el repo). Si la tele no deja sonido arranca muda; si no puede pasar el video sigue directo con Giro. Se precarga junto con Giro en el menú de la tele. En el celular sigue la apertura de imágenes. PENDIENTE: voz de locutor ("¡Desde el living de tu casa… esto es… ¡Girá y Adiviná!", otra voz que no sea Giro, en ElevenLabs) para sumarla al video. giro-rosco-piloto.js v31, css v20, rosco-rioplatense.js v74, tele.js v26, sw v598.
```

```text
Fecha: 30/10/2026 — Voz del locutor en la intro de la tele (grabada por Gonzalo en ElevenLabs, voz Cesar Rodriguez): "¡Desde el living de tu casa…" (3,4 s, sobre los cortes), "esto es…" (6 s, con el cartel) y "¡Girá y Adiviná!" (6,8 s, con el golpe del logo); la música baja mientras habla. Video giro-apertura-tele.mp4/.webm?v=2. giro-rosco-piloto.js v32, rosco-rioplatense.js v75, tele.js v27, sw v599.
```

```text
Fecha: 30/10/2026 — Intro de la tele: se sacó el cartel negro "esto es…" (Gonzalo: "esto sacalo por otro juego más") y en su lugar va un corte más de ¿Quién soy? (tarjeta "China Zorrilla"); la voz del locutor sigue diciendo "esto es…" encima. Video ?v=3, giro-rosco-piloto.js v33, rosco-rioplatense.js v76, tele.js v28, sw v600.
```

```text
Fecha: 30/10/2026 — Menú de juegos de la tele en 4 columnas (antes 3): con 10 juegos la última fila (¿Qué número soy?) quedaba cortada abajo (Gonzalo: "ajustá los logos de la pantalla para que entre Qué número soy"). Probado en 1366×600, 1280×720 y 1920×1080: entra todo sin deslizar. tele.css v16, sw v601.
```

```text
Fecha: 30/10/2026 — Intro de la tele: las tomas de los juegos (Rosco, 100 Rioplatenses, Mímica, ¿Quién soy?) se veían cortadas por el zoom (el Rosco perdía letras). Ahora cada toma entra entera (escala 0,95→1, bordes redondeados). Video ?v=4, giro-rosco-piloto.js v34, rosco-rioplatense.js v77, tele.js v29, sw v602.
```

```text
Fecha: 30/10/2026 — Intro de la tele ahora de 11 s y con el Ahorcado entre los cortes (Gonzalo: "falta el ahorcado entre los juegos, capaz un poco más de segundos"). Cortes: ruleta, Rosco, Ahorcado ("PA_TAFRO_A" con letras usadas), 100 Rioplatenses, Mímica, ¿Quién soy?; el logo con golpe entra a los 7,6 s junto con "¡Girá y Adiviná!" del locutor. Video ?v=5, giro-rosco-piloto.js v35, rosco-rioplatense.js v78, tele.js v30, sw v603.
```

```text
Fecha: 30/10/2026 — QR en la pantalla de la tele para unirse (Gonzalo: "un QR en la pantalla de la tele… cada uno apunta la cámara y entra directo"). En el menú de la tele, arriba del código, hay un QR que abre girayadivina.com/tele/?codigo=XXXXX con el código ya puesto (solo falta el nombre; en esa página se oculta "Esta pantalla es la tele" cuando viene del QR). El QR se genera en la tele con lib/qrcode-generator.js (qrcode-generator 1.4.4, Kazuhiko Arase, MIT, guardado en el repo para no depender de un CDN); si no carga, queda el texto de siempre. Probado: el QR se lee bien y entra en 1366×600, 1280×720 y 1920×1080 sin deslizar. tele.js v31, tele.css v17, sw v604.
```

```text
Fecha: 30/10/2026 — Juegos en la tele: sonidos iguales en todos y cierre con podio (Gonzalo: "sonidos iguales en todos los juegos: acierto, error, tiempo que se acaba y turno nuevo" y "un cierre con podio en cada juego, Giro con el ganador, aplausos y papelitos, como en el Rosco"). (1) tele.js SND: ok (dos notas que suben), mal (zumbido grave), tic (cuenta regresiva y últimos 5 s de cada reloj, ticFinal), arranca, tiempo (bocina cuando se acaba el reloj) y turno (palabra/ronda/turno nuevo). Usados en Rosco, Ahorcado, 100 Rioplatenses, Tutti Frutti, ¿Quién soy?, Mímica y ¿Qué número soy?. (2) podioTele(): capa a pantalla completa con el estudio, Giro festejando, nombre del juego, "¡GANÓ X!"/"¡EMPATE!"/"¡LO LOGRARON!", podio 2-1-3 (👑 al primero, 4.º en adelante abajo) o el puntaje del grupo en los juegos de equipo, papelitos, aplausos + festejo y una frase de Giro (voz/reacciones/giro-acierto-N). Se cierra sola a los 10 s, tocando o con OK; al cambiar de juego o volver al menú se cierra. Aparece al terminar Tutti Frutti (por rondas ganadas y puntos), Mímica (por aciertos), ¿Quién soy? (si adivinó alguna), Ahorcado, 100 Rioplatenses y Puzzle (del grupo). El Rosco sigue con su cierre propio; Duelo tiene el suyo dentro; ¿Qué número soy? no tiene ganador. Usa imágenes que ya había (Giro_festejando, estudio principal), no hizo falta ChatGPT. tele.js v32, tele.css v18, sw v605.
```

```text
Fecha: 30/10/2026 — Cierre con podio de la tele: Giro de cuerpo entero festejando (Gonzalo: "Giro sale cortado en el festejo"). Imagen nueva de ChatGPT (saltando con los dos puños arriba, fondo transparente) recortada en presentacion-y-locucion-extensiones/Giro/Giro_festejando_cuerpo.webp; en el podio va a la izquierda entero, con un saltito suave, y se precarga con el resto de Giro. tele.js v33, tele.css v19, sw v606.
```

```text
Fecha: 30/10/2026 — Silabario y Frases en Giro como programas de tele (Gonzalo: "Silabario rioplatense y Frases en Giro tienen que ser programas de tv"). Nuevos en el menú de la tele (12 juegos, 4 columnas). Un solo motor, juegoOrdenar en tele.js: la tele (estudio de fondo) muestra la pista, los casilleros vacíos y las piezas mezcladas con alguna de más (Silabario: sílabas de otras palabras; Frases: las trampas de cada frase); cada uno arma la respuesta tocando las piezas en su celular (⌫ Borrar; se manda sola al completar; si está mal avisa "No era así" y puede volver a probar). El primero que la arma suma 10, después 8, 6, 5, 4 y 3; la ronda termina cuando todos la armaron o se acaba el reloj, y la tele muestra la respuesta. Silabario: 8 rondas de 40 s (3 fáciles, 3 medias, 2 difíciles); Frases: 6 rondas de 60 s (2+2+2). El que tiene el control puede "Saltar esta". Al final, podio con Giro. No repite (Vistas "silabario_tele"/"frases_tele"). Usan los datos de siempre (silabario-rioplatense-datos.js, frases-en-giro-datos.js). Presentación de Giro con texto propio; mientras no esté el audio de ElevenLabs (voz/tele/giro-intro-silabario.mp3 y giro-intro-frases.mp3) habla con la voz de respaldo. PENDIENTE: esos dos audios. tele.js v34, tele.css v20, sw v607.
```

```text
Fecha: 30/10/2026 — Voz de Giro para presentar Silabario y Frases en Giro en la tele (grabación de Gonzalo en ElevenLabs, voz Cesar Rodriguez, cortada en dos en el silencio de los 10,55 s): presentacion-y-locucion-extensiones/Giro/voz/tele/giro-intro-silabario.mp3 y giro-intro-frases.mp3. Ya no usan la voz de respaldo. Archivos nuevos, sin cambio de código ni de versiones.
```

```text
Fecha: 30/10/2026 — PENDIENTE (no implementado): COBRAR EN iPHONE / WEB CON PAYPAL "SIN LOGIN". Hoy el dinero real solo se cobra con Google Play (Digital Goods API, dentro de la app Android); en iPhone/Safari y en compu sale "El Pase de extensiones se compra desde la app de Google Play" (la tienda con monedas del juego sí anda). Gonzalo tiene Mercado Pago bloqueado y eligió PayPal con pago con tarjeta sin cuenta (guest checkout). Para hacerlo falta que Gonzalo: (1) abra una cuenta PayPal Business; (2) active en Preferencias de pago "Cuenta PayPal opcional" (para pagar con tarjeta sin cuenta); (3) cree una app en developer.paypal.com y pase el Client ID (el Secret NO por el chat: va a los secretos de Supabase). Plan técnico: botones del SDK de PayPal (con tarjeta) en la tienda/pase solo fuera de la app de Play (si hay tnDigitalGoods se sigue cobrando con Google, que es obligatorio en Play); al aprobar, una función de Supabase verifica la orden contra la API de PayPal y recién ahí activa el pase/monedas en el perfil (nunca confiar solo en el navegador). Ojo: cobro en dólares; para sacar la plata en Uruguay se usa Prex u otro; el pago sin cuenta no está en todos los países (a algunos les pide cuenta). Alternativas si PayPal no sirve: Lemon Squeezy / Paddle (vendedor por cuenta propia, manejan impuestos) o Handy/Plexo (piden RUT).
```

```text
Fecha: 30/10/2026 — EN CURSO: "que cada uno juegue con su avatar" en la tele (Gonzalo). Plan: cada avatar gratis (35: avatar-01..21, 33, 42..54) con (a) pose de ATRIL (medio cuerpo, manos juntas adelante, fondo transparente) en assets/atril/<avatar>.webp y (b) FESTEJO de medio cuerpo, que ya existe en assets/festejos/festejo-N.webp para 01..21 y 33 (mapa RTV_AVATAR_FESTEJO en index.html); faltan festejos de 42..54. Se piden a ChatGPT de a 5 (collages tanda-1..4 en el scratchpad) y se recortan con un script (corta por columnas transparentes, erosiona 2 px el borde blanco). Hecho: atril de los 35 gratis (avatar-01..21, 33, 42..54); falta avatar-22 (Gonzalo con su conejo, exclusivo). Cuando estén todos: el celular manda su avatar al unirse a la sala de la tele y el atril/podio usan su imagen (si falta, Giro/participante genérico).
```

```text
Fecha: 30/10/2026 — Juegos en la tele: cada uno juega con SU AVATAR (Gonzalo: "mi idea es que la persona juegue con su avatar"). Imágenes de atril (medio cuerpo, manos juntas, fondo transparente, hechas en ChatGPT de a 5 y recortadas) en assets/atril/ para los 35 avatars gratis (avatar-01..21, 33, 42..54) + avatar-22 (Gonzalo con su conejo). El celular manda su gya_avatar al unirse (hola.av) y la tele lo guarda por jugador. (1) Rosco: en la presentación del participante sale su avatar detrás del atril (opc.foto en presentarSolo; si no carga o no tiene, el participante hombre/mujer de siempre). (2) Podio (Tutti Frutti, Mímica, Silabario, Frases, ¿Quién soy?): arriba de cada escalón del top 3 sale su avatar festejando (assets/festejos vía RTV_AVATAR_FESTEJO; los 42..54 todavía no tienen festejo → muestran su pose de atril). Los avatars pagos (23..31, 34..41) no tienen atril: ven el genérico. giro-rosco-piloto.js v36, css v21, rosco-rioplatense.js v79, tele.js v35, tele.css v21, sw v608.
```

```text
Fecha: 30/10/2026 — Podio de la tele: cada avatar parado DETRÁS de su escalón (el escalón tapa el corte de la imagen) con nombre y puntos ARRIBA (Gonzalo: "los avatars tienen que estar encima del atril y nombres arriba, así se ve el corte"). En los de una sola persona (¿Quién soy?, etc.) el avatar va sobre una base dorada. Avatars más grandes. tele.js v36, tele.css v22, sw v610.
```

```text
Fecha: 31/10/2026 — girayadivina.com/tele más claro en el celular (Gonzalo: "está confuso: pongo esta pantalla es la tele y en el cel veo lo mismo, y para entrar del cel tengo que poner crear sala en mi tele"). Ahora en el celular lo primero es "📱 Unirme desde este celular" con 2 pasos (1: en la tele abrir girayadivina.com/tele y tocar «Esta pantalla es la tele»; 2: escanear el QR o escribir el código), nombre, código y botón "▶ Unirme a la tele". Si ya se usó esa tele: "📱 Unirme a mi tele · Código X · Nombre" con "▶ Unirme a la tele" y "Otra tele u otro nombre" (antes decía "Crear sala en mi tele"). «Esta pantalla es la tele» pasó abajo, chico, con "¿Esta pantalla es la tele?"; en la tele/compu (horizontal) sigue siendo lo único y grande. Si viene del QR, no aparece. sw v613.
```

```text
Fecha: 31/10/2026 — /tele en el celular ya no pide el nombre si hay perfil (Gonzalo: "tu nombre no, va a traer el avatar y nombre"): muestra "Entrás como <nombre>" con la foto del avatar (gya_nombre/gya_avatar) y solo pide el código; el botón de cambiar dice "Usar otra tele". Sin perfil (celular nuevo) sigue pidiendo el nombre. sw v614.
```

```text
Fecha: 31/10/2026 — /tele: si la persona nunca jugó (sin perfil), pide nombre y que elija un avatar gratis (grilla de los 35, se marca en dorado; sin elegir no deja entrar). Se guarda en gya_tele_avatar (no toca el perfil del juego) y el celular lo manda a la tele (hola.av = gya_avatar || gya_tele_avatar), así sale con su avatar en el atril y el podio. tele.js v37, sw v615.
```

```text
Fecha: 31/10/2026 — Botón "🔄 ¿Ya jugás en otro celular, en la app o en la compu? Traé tu partida" en la pantalla de crear perfil, debajo de Uruguay/Argentina (Gonzalo: "un botón abajo de Uruguay y Argentina: ya sos usuario, ¿querés trasladar tus partidas?"). Abre una ventana para escribir el nombre con el que juega en el otro aparato, busca su respaldo en Supabase (filaPartidaGuardada) y pide tocar su avatar (mostrarRecuperar, el "¿Sos vos?" de siempre); si acierta, trae toda la partida. Solo se ve si ese aparato todavía no tiene perfil. Es una copia en ese momento, no sincronización en vivo (eso sería con cuenta de Google, pendiente de activar Google Auth en Supabase). sw v616.
```

```text
Fecha: 31/10/2026 — Inicio: el ⚙️ (Más opciones) había desaparecido en el celular de Gonzalo: con el 📺 visible para todos la fila racha/monedas/vidas/📺/🔊/⚙️ no entraba y el ⚙️ quedaba afuera de la pantalla. Ahora la fila baja a otra línea si no entra (nunca se corta) y en celulares de hasta 480 px las pastillas son un poco más chicas. Probado en 360, 412 y 480 px. sw v617.
```

```text
Fecha: 31/10/2026 — Inicio: la fila 🔥/🪙/❤️/📺/🔊/⚙️ siempre en UNA línea (Gonzalo: "que no quede en una segunda línea, que se achique lo que dice monedas"). En celulares (≤480 px) se oculta la palabra "monedas" (queda 🪙 y el número, span .txt-monedas) y se achican pastillas y botones redondos (24 px). Entra en 360 px. sw v618.
```

```text
Fecha: 31/10/2026 — Textos de la cuenta de Google más claros (Gonzalo: "¿es guardar mi progreso o continuar?… algo más claro"). En ⚙️: "Vincular con Google" (antes "Guardar mi progreso") y, ya vinculado, "Cuenta de Google ✓" (antes "Partida vinculada"); el aviso explica que es la misma partida en celular, app y compu y que se hace en cada aparato. Cartel cuando hay dos partidas: "☁️ Usar la de mi cuenta (traerla acá)" y "📱 Usar la de este aparato (subirla a mi cuenta)", con la ayuda "si es donde más jugás, la de este aparato; si es uno nuevo, la de tu cuenta" (la otra queda como respaldo gya_cuenta_respaldo_*). cuenta.js v6, sw v619.
```

```text
Fecha: 31/10/2026 — Cuenta de Google: se queda SOLA la partida más avanzada (Gonzalo: "la partida más avanzada es la que se tiene que trasladar"). Cuando el aparato y la cuenta tienen partidas distintas, cuenta.js calcula avance() de cada una (ciudades ganadas ×50, pasos del mapa ×5, cosas compradas *_owned ×10, logros ×10, monedas/100). Si la del aparato está más avanzada, la sube a la cuenta (la de la cuenta queda de respaldo gya_cuenta_respaldo_nube) y avisa con un cartelito. Si la de la cuenta está más avanzada, la trae (respaldo de la local), pero espera a estar en el inicio para no cortar una partida en juego; después de recargar avisa "Trajimos tu partida más avanzada". Solo si están parejas sale el cartel de elegir. cuenta.js v7, sw v620.
```

```text
Fecha: 31/10/2026 — Rosco en modo tele (celular horizontal con 📺): la pregunta "¿Querés jugar con el micrófono?" ahora sale ANTES de que gire la rueda la primera vez (Gonzalo: "gira antes del popup del audio; que gire después"). Al contestar, recién gira; si eligió "Sí, activar voz", la voz se activa cuando para la rueda. rosco-rioplatense.js v80, sw v621.
```

```text
Fecha: 31/10/2026 — Auditoría del arranque del Rosco con Giro (Gonzalo: "algo hace raro desde Giro presentador hasta el Rosco"). Grabado cuadro a cuadro (celular parado y acostado). Problemas: (1) al tocar "Ir al Rosco" y "¡A jugar!" la presentación se desvanecía ENCIMA de la pantalla siguiente y se veían las dos mezcladas (cartel de Giro sobre "Jugar nivel 1"; estudio sobre el tablero); (2) la rueda empezaba a girar por detrás del fundido; (3) en el celular el participante era el genérico. Arreglo: las salidas (.grp-overlay.grp-saliendo y .grp-apertura.grp-ap-fin) primero apagan el contenido sobre el fondo oscuro y recién al final se va el fondo (sin mezclar); la partida arranca 450 ms después de "¡A jugar!" para que la rueda gire a la vista; y en el celular, si tu avatar tiene pose de atril (assets/atril), salís vos en el atril (sin botón "Cambiar personaje"). giro-rosco-piloto.js v37, css v22, rosco-rioplatense.js v81, tele.js v38, sw v622.
```

```text
Fecha: 31/10/2026 — Oculta la tarjeta "Juegos en la tele · 📺 Prueba" de Juegos de previa (Gonzalo: "ocultalo, no sé qué es"). Quedaba de la etapa de prueba (solo Andrés/Romina/Gonzalo/Vale); ahora soloUsuarios:[] → nadie la ve. A la tele se entra con el 📺 del inicio o con Sala TV / Familia. extensiones.js v117, sw v623.
```

```text
Fecha: 31/10/2026 — Rosco (celular y tele): singular o plural cuenta igual (Gonzalo: le marcaba mal "uñas" por UÑA y "departamentos" por DEPARTAMENTO). mismoNumero() en vale(): acepta +S, +ES y Z→CES (lápiz/lápices) en las dos direcciones (palabras de 3+ letras). No acepta abreviaturas (foto ≠ fotografía). rosco-rioplatense.js v84, tele.js v42, sw v627.
```

```text
Fecha: 31/10/2026 — EL ROSCO DE A DOS en la tele (Gonzalo: "el rosco no se puede jugar de a dos en tv"; Codex lo había empezado en su nube pero nunca lo subió, se hizo de nuevo). Con 2+ celulares, al elegir el Rosco el que tiene el control elige "👤 Solo yo" o "⚔️ Contra <otro>". De a dos: cada uno con su propio rosco (20 letras), reloj (160 s) y puntaje; responde uno por vez hasta que erra o pasa (o completa o se le acaba el tiempo) y ahí aparece el rosco del otro (cartel "🔄 Le toca a X"); la tele solo escucha/acepta respuestas del celular del jugador de turno y el otro ve "Le toca a X · mirá la tele". Arriba, marcador de los dos (✓, ✘, reloj; el de turno resaltado). Presentación de Giro con los dos atriles (presentarDuelo con opc: nombres y avatars de cada uno). Final: podio "¡GANÓ X!" (más aciertos; si empatan, menos errores) y tarjetas con aciertos, errores y tiempo de cada uno. El Rosco solo queda igual. tele.js v43, tele.css v23, giro-rosco-piloto.js v40 (unificado en tele.js/rosco/sw), rosco-rioplatense.js v85, sw v628.
```

```text
Fecha: 31/10/2026 — Ruleta (juego principal) desde Juegos en la tele: (1) MÁS FLUIDA: el giro de la ruleta (animarRueda y la ruleta de arranque de Sala TV) ahora lo anima el navegador con Web Animations (cv.animate, en la placa de video) en vez de cambiar el transform cuadro a cuadro con JS; el cuadro a cuadro solo calcula el ángulo (getComputedTiming().progress) para la aguja y los tics. Frena exacto en el destino (probado). Si el navegador no tiene animate(), sigue como antes. (2) ENTRAR SIN OTRO CÓDIGO (Gonzalo: "es complicado entrar, que sea tipo unirme"): al elegir La Ruleta en la tele, la tele abre index.html?tvhost=1&avisar=<código de la tele>; apenas la Sala TV tiene su código, tele.js (avisarRuleta) se lo manda a la sala de la tele durante 90 s ({t:"ruleta_sala"}); los celulares que estaban ahí van solos a index.html?tv=<sala>&tvname=<nombre>&tvauto=1 y entran a la Sala TV sin escribir nada (index.html ahora usa tvname y tvauto). tele.js v44, sw v629.
```

```text
Fecha: 31/10/2026 — Pantalla siempre encendida (Gonzalo: "en el Rosco, como es por audio, se nos apaga la pantalla por inactividad"). Screen Wake Lock: (1) en Juegos en la tele, en la tele y en TODOS los celulares de la sala desde que entran (antes solo la tele al elegir un juego); (2) en el Rosco del celular mientras está abierto (se suelta al salir). Se vuelve a pedir al volver a la app o al tocar la pantalla (Android lo suelta al cambiar de app). tele.js v45, rosco-rioplatense.js v86, sw v630.
```

```text
Fecha: 31/10/2026 — Silabario y Frases en Giro en la tele: lo que cada uno toca en el celular se ve en la tele AL INSTANTE (Gonzalo: "que se transmita lo que selecciono; solo aparece al enviar"). El celular manda "or_arma" con cada pieza que toca o borra. Si juega uno solo, las piezas se van poniendo en los casilleros grandes (borde turquesa) y las usadas se apagan abajo; si juegan varios, cada uno ve su armado chiquito debajo de su nombre (para no mezclar). Si erra, se limpia. tele.js v46, tele.css v24, sw v631.
```

```text
Fecha: 31/10/2026 — Rosco por voz (celular y tele): acepta lo que el reconocimiento oye "casi igual" (Gonzalo: dijo "uva" y el celular escuchó "Cuba" → lo marcaba mal). Se compara cómo suena (b/v, s/z/c, h muda, ll/y…) y se tolera: palabras de hasta 5 letras, solo una letra de más al principio o al final (uva/cuba, oso/osos; "pato" NO vale por GATO ni "cosa" por CASA); de 6 a 7 letras, 1 letra distinta; 8 o más, 2. Solo por voz (escribiendo sigue exacto). En la tele, si el parecido es por voz, cuenta como acierto. rosco-rioplatense.js v87, tele.js v47, sw v632.
```

```text
Fecha: 31/10/2026 — Tele: Silabario con tablero lleno de 6×5 sílabas (las de la palabra + relleno) en la tele y en el celular, como el juego del celular, sin scroll. Sala TV (ruleta): la pantalla de Resultados/festejos achica el podio según el alto de la tele para que podio + "Jugar de nuevo" + "Abandonar partida" entren sin scroll (probado 960×540, 1280×720, 1920×1080).
```

```text
Fecha: 31/10/2026 — Rosco en la tele: (1) De a dos tiene un MARCADOR en vivo (ranking 1º/2º con avatar, ✓, ✘, letras que quedan y reloj, "Va ganando X"/"¡Van empatados!"), y el mismo marcador chico en el celular de los dos. (2) Las palabras no se repiten por persona: el celular le manda a la tele su memoria del Rosco (gya_vistas_rosco, la misma del Rosco del celular y que va en el respaldo de la cuenta), la tele arma el rosco evitando esas y las que ya salieron en esa tele, y le devuelve al celular las 20 de ese rosco para que queden guardadas. Cuando a una letra se le acaban las palabras nuevas, esa letra vuelve a empezar.
```

```text
Fecha: 31/10/2026 — Tele: el Puzzle sale del menú de juegos (no andaba bien; su código juegoPuzzle queda) y entra Sopa Fugaz. El que tiene el control elige Clásica (letras quietas) o Giratoria (cada 14 s la sopa gira y las palabras que faltan se mudan), como en el celular. Sopa 10×10 en la tele, 4 rondas de 6 palabras de un tema de SOPA_DATOS (memoria "sopa_tele" para no repetir); cada uno marca desde su celular tocando la primera y la última letra; 100 puntos por palabra para el que la encuentra primero, ranking en vivo y podio al final. Locución de la intro: no hay mp3 (giro-intro-sopa.mp3), usa la voz del navegador hasta que Gonzalo lo pase.
```

```text
Fecha: 31/10/2026 — Rosco (celular y tele): ahora ~1 de cada 5 letras es "Contiene la X" (antes todas eran "Empieza con"): se usa una palabra del banco de otra letra que lleva esa letra adentro (roscoConContiene en rosco-rioplatense-datos.js), sin repetir dentro del mismo rosco y respetando la memoria de vistas. No se agregaron palabras (no hace falta auditoría). También se sacó la palabra "Pasapalabra" de los textos del Rosco del celular (ahora dice "Pasar").
```

```text
Fecha: 31/10/2026 — Sopa Fugaz en la tele: el celular ahora se ve como el juego del celular (mismas clases sf- de extensiones.css: cabecera con tema, HUD Ronda/Puntos/Puesto/Tiempo, barra de tiempo, tablero crema con cápsulas, barra "Las letras se mudan en X s" y lista de palabras) y se marca deslizando el dedo (o tocando primera y última letra). La tele no cambió. El celular no se redibuja si solo cambió el reloj y espera a que sueltes el dedo para repintar.
```

```text
Fecha: 31/10/2026 — Botón 📺 "Jugar en la tele": se ocultó la forma "📡 Transmitir" (Gonzalo la probó con la Panavox desde la app y desde Chrome: "No encontré teles", aunque YouTube sí la veía). En Android la Presentation API no abre una página web en la tele sin una app registrada en Google Cast (Custom Receiver en cast.google.com, 5 USD); Gonzalo no quiso hacerlo. Ahora la primera es "🌐 Navegador de la tele" (con código) como "LA MÁS FÁCIL"; queda "📱 Un celular de tele". El código de Transmitir sigue (oculto:true en FORMAS_TELE).
```

```text
Fecha: 31/10/2026 — Rosco de a dos en la tele: el padre de Gonzalo creyó que los dos jugaban el mismo rosco; auditado con partida de prueba: son distintos (20 palabras propias cada uno, letras también al azar). Para que se note: el rosco de cada uno tiene su color (1.º dorado, 2.º violeta) en el círculo del medio y las letras, con el NOMBRE de quien juega arriba de la letra; el marcador tiene una franja del mismo color. Reglas (sin cambio): cada uno su reloj; gana más aciertos, si empatan menos errores, si siguen empatados más tiempo sobrante. Dejar correr el reloj no sirve para ganar: solo gastás tu tiempo y el otro sigue con el suyo.
```

```text
Fecha: 31/10/2026 — Rosco de a dos en la tele: las letras del rosco van enteras del color de cada jugador (1.º dorado, 2.º violeta); acertadas verde, erradas rojo y la actual fucsia como siempre.
```

```text
Fecha: 31/10/2026 — Rosco por voz (celular y tele): Gonzalo dijo "lluvia" y el reconocimiento escribió "chubia" (sheísmo). Ahora al comparar cómo suena, LL, Y, SH y CH cuentan como el mismo sonido (lluvia = chubia = shuvia). Solo para voz; escribiendo sigue exacto.
```

```text
Fecha: 31/10/2026 — Rosco en la tele, final: muestra la planilla de palabras (acertó / dijo «…» / sin responder). De a dos: arriba "Ganó X" o "¡Empate!" y dos pestañas (nombre ✓ ✘ ⏱); con ◀ ▶ en el celular (cualquiera de los dos) se cambia qué planilla se ve en la tele. Botón «Apelar» en el celular para cada error (si el micrófono entendió mal): pasa a acierto, queda marcado "⚖️ apelada" en la tele y se recalcula el ganador. Cada uno apela los suyos; el que tiene el control puede apelar los de cualquiera. Solo (uno): la misma planilla y apelar desde su celular.
```

```text
Fecha: 31/10/2026 — Rosco en la tele: apelación con VOTACIÓN y durante la partida. En el celular, debajo del marcador, aparece "⚖️ Apelar la X: dijiste «…»" para tu último error (también en la pantalla de espera cuando el turno pasó al rival). Al apelar el Rosco se PAUSA (reloj y micrófono), la tele muestra "¡X apela! dijo «…», la palabra era …" con cuenta de 30 s, y los demás votan en su celular ✔ Sí vale / ✘ No vale (decide el primer voto; si nadie vota en 30 s, no vale; si está solo en la sala, se acepta). Si se acepta: la letra pasa a acierto y, si ese error le había pasado el turno al rival, vuelve a jugar el que apeló; después sigue el reloj y el micrófono. En el final, las apelaciones de la planilla también van a votación.
```

```text
Fecha: 31/10/2026 — Rosco en la tele: botón "⏸️ Pausa" en el celular (al lado de Pasar, y en la pantalla de espera del rival). Frena reloj y micrófono; la tele muestra "⏸️ Pausa"; en el celular "▶ Seguir" y, si tu último error es apelable, "⚖️ Apelar" (la apelación sigue con votación y al decidirse el Rosco vuelve a andar). Pueden pausar los que juegan y el que tiene el control.
```

```text
Fecha: 31/10/2026 — Rosco de a dos en la tele: cada ERROR abre un aviso. Rosco en pausa; la tele muestra "❌ X erró · dijo «…» y era …" con cuenta de 12 s; al que erró le aparece en el celular "¡Uy, no era! … ¿El micrófono te entendió mal?" con "⚖️ Sí, apelar" (va a votación del otro) o "No, seguir (le toca a …)". Si no toca nada en 12 s, sigue la partida. Pasar no abre aviso. El otro ve "Un momento… está decidiendo si apela".
```

```text
Fecha: 31/10/2026 — Rosco de a dos en la tele: el aviso de error tiene 3 opciones: "🔊 Fue ruido: volver a preguntar" (el micrófono escuchó a otra persona), "⚖️ Lo dije bien: apelar" y "No, seguir". Ruido → vota el otro "¿Fue ruido?"; si es Sí, la letra vuelve a pendiente y se le pregunta la MISMA otra vez (vuelve su turno, en esa letra). Para que no sirva de trampa, de a dos la palabra correcta NO se muestra al errar (ni en la tele ni en el celular) hasta que se decide; si sigue como error, recién ahí aparece "Era …".
```

```text
Fecha: 31/10/2026 — Rosco de a dos, final en vivo (como el Tutti Frutti): si se acepta una apelación en la planilla del final, se recalculan los puntos, el título ("Ganó X"/"¡Empate!") y las medallas 🥇🥈 de las pestañas, y vuelve a salir el podio con "⚖️ Apelación aceptada: X suma la L" (y "¡cambió el ganador!" si cambió).
```

```text
Fecha: 31/10/2026 — Auditoría de la carga del Rosco de a dos en la tele (prueba sin tocar nada): video de apertura 11 s → Giro presenta (voz ~9,5 s) → los dos en sus atriles con música y "¡Hoy se enfrentan X y Y! 20 letras cada uno" (~8,5 s) → arranca. Sin errores ni voces encimadas; las fallas de red de la prueba eran Supabase bloqueado y precargas canceladas. Había ~4 s muertos después de cada voz: se bajó la espera automática (giro 14→11 s, participantes 12→10 s); total 39 s → 34 s. El que tiene el control puede saltar con "Siguiente". Ojo: si un jugador no tiene avatar con atril ni personaje elegido, el rival sale con el personaje genérico opuesto al del primero (puede no coincidir con la persona).
```

```text
Fecha: 31/10/2026 — Auditoría del cambio de turno en el Rosco de a dos (error → pasa → pasa → error): cada vez se carga bien el rosco de quien juega (sus letras, su color dorado/violeta, su nombre, la letra que le toca —la siguiente pendiente—, su pregunta, su ángulo de giro y su reloj); las letras erradas quedan en rojo y las pasadas pendientes; marcador y celulares correctos; sin errores. Único ajuste: el aviso corto ahora dice quién fue ("Papa pasó ⏭", "✘ Gonzalo dijo «…»", "✓ ¡Bien Papa!") porque aparecía ya en el turno del otro.
```

```text
Fecha: 31/10/2026 — Rosco de a dos: cuando uno termina su rosco (completó o se quedó sin tiempo) la tele avisa "🏁 X terminó su rosco · sigue Y" y su fila del marcador queda en gris con "🏁 TERMINADO"; en su celular aparece "🏁 ¡Rosco terminado! Esperá a que Y termine el suyo" con la pantalla en gris (sin "te toca a vos"). El otro sigue jugando solo hasta terminar; después, el final con la planilla.
```

```text
Fecha: 31/10/2026 — Rosco en la tele de a 2, 3 o 4 (mismo mecanismo que de a dos). En el celular del control: "👤 Solo yo" o marcar con quiénes (hasta 3) y "▶ Jugar de a dos/tres/cuatro" (de a dos ahora son 2 toques). Turnos en orden saltando al que ya terminó; colores por jugador: dorado, violeta, celeste, naranja (rosco, marcador, pestañas). De a 2 sigue la escena de los dos atriles; de a 3 o 4 la tele presenta a todos (avatar, nombre, color y orden, con música; 9 s o "Siguiente"). Marcador, pausa, aviso de error con ruido/apelar/seguir, votación (vota cualquiera de los demás), "Rosco terminado" en gris, final con pestañas ◀ ▶, medallas 🥇🥈🥉/4º con empates (🤝) y podio en vivo funcionan igual. T.roscoModo={dos:true,rival,rivales:[...]}.
```

```text
Fecha: 31/10/2026 — ⚙️ Más opciones → "🔤 Palabras del Rosco": muestra las palabras del Rosco que ya le salieron a esta persona (X de 521), por letra con barra y "3/26"; tocando la letra se ven las palabras. Es la misma memoria del Rosco del celular y de la tele (gya_vistas_rosco), que se guarda en el celular y en el respaldo de la cuenta (☁️). Botón "🔄 Empezar de nuevo" (con confirmación) para borrar la lista.
```

```text
Fecha: 31/10/2026 — Rosco, planilla del final: la letra apelada (aceptada) queda en VERDE como un acierto, con el texto "⚖️ apelada · dijo «…»" también en verde (antes amarillo).
```

```text
Fecha: 31/10/2026 — REEL "Rosco en la tele": promo/reel-rosco-tele.html (≈35 s, 9:16, mismo motor; música reel-previa-musica.mp3). Gancho: "VIERNES · 22:30 · OTRA NOCHE ABURRIDA… 😴" con la imagen de los amigos aburridos en el sillón (la misma del video "Girá y Adiviná en la tele" del 30/10: promo/rosco-tele/00-aburridos.webp) → "¿Y SI LA TELE SE VUELVE UN PROGRAMA DE JUEGOS?" (dedo tocando la tele en el celu → flash → la familia festejando con Giro en la tele, 00-tocar-tele / 00-giro-living) → cada uno entra con su celu (QR/código, sin instalar nada) → ¡hasta 4 jugadores! → cada uno con su rosco (dorado/violeta/celeste/naranja) → respondés hablando → ¡Apelá! (votan los demás) → Fue ruido → marcador en vivo → ¡GANÓ PAPÁ! (podio) → "JUGÁ EN TU TELE · GRATIS · girayadivina.com/tele". Las pantallas son capturas reales del juego (promo/rosco-tele/, partida de prueba Gonzalo/Papá/Mamá/Sofi). Exportado a MP4 1080×1920 30 fps cuadro por cuadro (Playwright + ffmpeg).
```

```text
Fecha: 31/10/2026 — Rosco en la tele (de a 2, 3 o 4): festejo cuando alguien COMPLETA su rosco (responde todas las letras; no cuando se le acaba el tiempo). ~5 s con reloj y micrófono en pausa: el rosco da 3 vueltas y frena con todas las letras brillando, el centro muestra 🎉 "¡Completado!" (🏆 "¡Perfecto!" si no erró ninguna), papelitos, aplausos + festejo + voz de Giro, y el cartel "🎉 ¡FELICITACIONES, X! · ¡ROSCO COMPLETADO!" (o "¡ROSCO PERFECTO!") con aciertos/errores. En su celular: "🎉 ¡Completaste el rosco!"; en los demás: "¡X completó el rosco!". Después sigue el siguiente (o el final con el podio).
```

```text
Fecha: 31/10/2026 — Juegos en la tele: 3 nuevos en el menú (ahora 15). (1) PALABRA SECRETA: tablero compartido, todos adivinan la misma palabra de 5 letras desde el celular escribiendo o con "🎙️ Decila" (reconocimiento de voz de una vez); cada intento aparece en la tele con colores (verde/amarillo/gris), el nombre de quien lo dijo y el teclado de letras usadas; 6 intentos entre todos; el que la descubre suma (7−fila)×10; 3 palabras (PALABRA_SECRETAS, diccionario PALABRA_VALIDAS, memoria "palabra_tele"). (2) MEMORIA EN GIRO: por turnos; al empezar se ven todas 4,5 s; el que juega toca 2 cartas en su celular (el celular muestra el mismo tablero que la tele); par = suma y sigue; cada 3 fallos el tablero GIRA (se muestran 2 s y se mezclan las pendientes); 8 pares (10 si son 3 o más); gana el que tiene más pares. (3) RUEDA DE LETRAS: todos a la vez; la tele y el celular muestran la misma rueda y el mismo crucigrama (RuedaDeLetras.elegir); cada uno arma palabras tocando letras (⌫, 🔀, ✔ Enviar); las del crucigrama se destapan con el color de quien las encontró (10 pts/letra), las extras suman 5/letra; 3 ruedas de 90 s. Los tres con podio al final, "Terminar ronda" y "Menú" para el del control. Ojo: la clase .tl-rl ya es de las letras del Rosco; el contenedor de Rueda de Letras es .tl-rdl.
```

```text
Fecha: 31/10/2026 — Duelo de Conocimiento en la tele: las fotos de famosos/futbolistas se veían cortadas (solo los ojos) porque el iframe de la tele (duelo-conocimiento.html?tv=1, que se dibuja a 2/3 y se agranda ×1,5) caía en el diseño del celular acostado (duelo-conocimiento-horizontal.css: caja de 185×78). Ahora con ?tv=1 el html lleva la clase dc-tv: la foto va GRANDE (≈52% del alto, proporción retrato, cara arriba), las banderas y dibujos también más grandes, y en la tele se ocultan los botones de responder (micrófono, escribir, paso) porque eso se hace desde el celular. El juego en el celular no cambia.
```

```text
Fecha: 04/11/2026 — Ahora Caigo, primera etapa autorizada por Gonzalo: entrada en Más juegos con soloGonzalo:true y control de acceso también en el módulo. Escenario con el avatar y atril del perfil en el centro, diez rivales en semicírculo usando assets/atril y el atril oficial existente; sorteo uniforme con recorrido de luces y frenado. Todavía sin preguntas ni caídas. Archivos ahora-caigo.js/css v1; extensiones.js v119; sw v678. Prueba tests/ahora-caigo.cjs: acceso de Gonzalo y bloqueo de Vale, imágenes cargadas, once figuras dentro del escenario en escritorio/horizontal/vertical, destinos 1 y 10 y limpieza al salir durante el sorteo. Publicado por Git en main (API de GitHub inaccesible desde la sesión).
```

```text
Fecha: 04/11/2026 — Ahora Caigo: Gonzalo pidió verse de espaldas mirando a la ronda. Se generó una pose trasera de su avatar-22 (camisa celeste y conejo) en assets/ahora-caigo/avatar-22-espalda.webp; se aplica únicamente al participante central cuando usa ese avatar, con el atril por delante del personaje hacia los rivales. Los rivales y los otros juegos conservan sus poses. Si la nueva imagen falla, vuelve a la pose frontal. ahora-caigo.js/css v2, sw v679; prueba de acceso, capas, imágenes, tres tamaños y sorteo en tests/ahora-caigo.cjs aprobada.
```

```text
Fecha: 04/11/2026 — Ahora Caigo: primer duelo jugable solo para Gonzalo, contra bots. El sorteo inicia preguntas alternadas (Gonzalo primero), pistas grandes, letras parciales desde el inicio, reloj real de 30 s, reintentos sin reiniciar el tiempo y validación sin tildes/espacios/signos, con algunas variantes de respuesta. El bot responde en 3,5–8 s con probabilidad del 72%; si no sabe, agota sus 30 s. Quien agota el tiempo cae con animación; al eliminar un rival se puede sortear otro entre los restantes, hasta ganar contra los diez. Derrota, victoria, reinicio y limpieza de callbacks al salir. Banco de 50 preguntas propias en ahora-caigo-datos.js, memoria Vistas y sin repetir en la misma partida. Auditoría de palabras ampliada a Ahora Caigo: 0 errores. Vista en dos columnas en pantallas grandes, pregunta antes del escenario en celular. Conserva avatar-22 de espaldas. ahora-caigo.js/css v3, datos v1, extensiones.js v120, sw v680. tests/ahora-caigo.cjs: permisos de perfil, imágenes/capas, tres tamaños, ayudas, reintentos, turnos, respuestas y timeout de bots, caída del jugador, exclusión de eliminados, reinicio, limpieza al salir y victoria sobre diez rivales sin repetir 20 preguntas. Publicación vía Git (API de GitHub no accesible en esta sesión).
```

```text
Fecha: 04/11/2026 — Ahora Caigo: por pedido de Gonzalo, durante las preguntas se muestra únicamente el panel del duelo; se ocultan la cabecera duplicada, el escenario y las instrucciones inferiores. Altura calculada con visualViewport y adaptación a pantallas bajas/teclado; bloqueo de scroll acotado a .ext-shell.ac-preguntando, sin cambiar html/body ni otras pantallas. Al terminar el duelo se vuelve a mostrar el escenario y el sorteo. Avatares del perfil y del rival junto a sus nombres. Botón Responder hablando con SpeechRecognition/webkitSpeechRecognition (es-UY): transcribe y envía automáticamente, admite alternativas reconocidas y la misma validación que escribir; el reloj continúa. Estados de escucha, permisos/errores y alternativa escrita si no hay reconocimiento; aborta y descarta callbacks al acertar, cambiar de turno, agotarse el tiempo o salir. ahora-caigo.js/css v4, sw v681. tests/ahora-caigo.cjs aprobó geometría de pantalla completa con preguntas largas y palabras largas en escritorio, vertical, horizontal y visualViewport reducido simulando teclado; imágenes de perfil, reconocimiento simulado con alternativas, denegación, navegador sin API, aborto y callbacks tardíos, además de turnos/caídas/victoria existentes. El micrófono físico requiere prueba desde el navegador del usuario.
```

```text
Fecha: 04/11/2026 — Ahora Caigo: Gonzalo aportó las bases de TVN Chile del 19/02/2024. El Anexo N.º 1 aclara reintentos ilimitados dentro de los 30 s, tres pases para toda la partida (no tres errores), transferencia de la misma pregunta al rival con 20 s y primera pregunta de cada duelo al rival. Se ajusta el piloto a esas reglas; se mantiene el sorteo al azar pedido expresamente por Gonzalo. Botón Pasar con cantidad restante, contador junto al nombre del líder y comando de voz «pase»/«paso»/«pasar». No se reinician pases entre duelos; se conserva la pista y las letras al transferirla; si el rival acierta vuelve una nueva pregunta al líder, si agota los 20 s cae. El mensaje de caída ahora indica expresamente cuántos segundos se agotaron. Un error de respuesta no consume pases. ahora-caigo.js/css v5, sw v682; incluye panel único, avatares y voz del cambio anterior. Pruebas aprobadas: rival primero; tres pases consumidos por botón/voz; pregunta/máscara/historial conservados; reloj de 20 s y vuelta a 30 s; bloqueo del cuarto pase; persistencia entre duelos; caída exactamente a los 20 s; regresiones de pantalla, voz y juego completo. No se añadieron premios ni dinero de las bases televisivas.
```

```text
Fecha: 04/11/2026 — Ahora Caigo: Gonzalo pidió iluminar a quien responde y mostrar el resultado como popup del juego. La identidad activa del marcador tiene marco/fondo luminoso y brillo en su avatar (verde para el líder, violeta para el rival); la otra queda atenuada. Cartel Te toca / Responde el rival con punto luminoso y aria-live, y Correcto durante la transición. Los resultados de derrota, duelo ganado, victoria sobre diez y fin del banco se muestran en un dialog modal centrado con fondo oscuro, escena de la caída, respuesta correcta, rivales eliminados, pases disponibles y botones Sortear próximo rival / Volver a jugar / Volver a Más juegos según el estado. Se mueve la escena existente al popup (no se duplica ni queda el resultado debajo del panel); se restituye para sortear al siguiente rival y se mantienen ocultos los avatares ya caídos. Foco nativo dentro del modal y cierre al salir del juego. ahora-caigo.js/css v6, sw v683. tests/ahora-caigo.cjs aprobó cambios de turno y aria-current, popups de victoria/derrota, ubicación de la escena, foco, ajuste sin scroll en cinco tamaños incluidos vertical y horizontal, continuación y limpieza del modal, junto con la regresión de voz, tres pases, relojes y partida completa.
```

```text
Fecha: 04/11/2026 — Ahora Caigo: se habilita también para Vale (soloUsuarios:[gonzalo,vale] en el catálogo y la misma lista normalizada en la apertura del módulo). Botón Pasar pregunta más reconocible: amarillo brillante con relieve y subtítulo visible Al rival · 20 s; la cantidad restante permanece junto al nombre y el botón muestra Sin pases / Ya usaste los 3 al agotarlos. Etiqueta accesible describe la acción y los pases restantes. ahora-caigo.js/css v7, extensiones.js v121, sw v684. Pruebas: Gonzalo conserva la regresión completa; Vale ve la tarjeta, entra al duelo con su nombre y usa un pase de 20 s; Romina no ve la tarjeta ni puede abrir el módulo. Ajuste a pantalla, voz, tres pases y popups aprobados.
```

```text
Fecha: 04/11/2026 — Ahora Caigo: Gonzalo aportó Thirty_Seconds_Left.mp4 y pidió música en el juego pero no durante las preguntas. Se extrajo solamente el audio (aprox. 59 s, MP3 estéreo de 1,1 MB) como assets/audio/ahora-caigo-musica-v1.mp3. Se reproduce en loop a volumen .24 en la entrada, el sorteo y los resultados. Pausa inmediata al comenzar cualquier pregunta (líder, rival y pase de 20 s); tampoco vuelve durante las transiciones de respuesta correcta. Se reanuda al mostrar el popup y se detiene/reinicia al salir. Respeta sonidoPermitido y pestaña oculta; control cada 250 ms y listener de visibilidad con limpieza al salir. Maneja rechazo de reproducción y promesas tardías para impedir música durante preguntas o después de cerrar. ahora-caigo.js v8, CSS v7 sin cambios, sw v685 con precaché de la pista. tests/ahora-caigo.cjs aprobado: Audio simulado para entrada/sorteo/resultados, pausa en preguntas de ambos y transición, silencio global/visibilidad y parada al salir, más regresión de perfiles, voz, pases, geometría y popups.
```

```text
Fecha: 04/11/2026 — Gonzalo renombra Ahora Caigo a No te caigas y aporta su logo. Se preparó una adaptación con transparencia de ese arte, en assets/no-te-caigas/logo-v1.webp (303 KB), para la tarjeta de Más juegos y la entrada; la cabecera del contenedor también muestra No te caigas. El logo se oculta junto con la entrada al comenzar las preguntas, conservando el panel único. Se mantiene el ID interno ahora-caigo, los archivos, la memoria de preguntas y los enlaces anteriores; nuevo alias público ?ext=no-te-caigas resuelve al mismo juego y conserva el control de acceso Gonzalo/Vale. Música y reglas sin cambios. ahora-caigo.js v9, CSS v8, extensiones.js v122, sw v686 con precaché del logo. Prueba aprobada: nombre de tarjeta/cabecera, logo cargado y texto alternativo, entrada por alias nuevo y por ID anterior, perfiles permitidos y rechazo de otros; regresión completa de pantalla, voz, pases, popups y música.
```


```text
Fecha: 04/11/2026 — No te caigas: a pedido de Gonzalo, se reemplaza el banco técnico/general por 50 preguntas rioplatenses de dificultad normal (accesibles e intermedias): cocina y mate, lugares, música, fútbol, libros/cine, costumbres, historia y televisión. Se aceptan nombres completos cuando se pide el apellido y variantes habituales de respuestas. IDs ac-rioplatense-* para distinguir el contenido nuevo del historial anterior; no se borran guardados. Sin cambios en reglas, tiempos, pases, bots ni ayudas. Datos v2 y sw v687, referencias sincronizadas en index.html y precaché. Auditoría de palabras regenerada: 0 errores. tests/ahora-caigo.cjs aprobado (perfiles, turnos, voz, pases, relojes, pantallas, popups y música); reloj simulado pausado para eliminar dependencia del tiempo real y datos sintéticos para conservar las pruebas de geometría con palabras técnicas largas retiradas del banco.
```


```text
Fecha: 04/11/2026 — Palabra Secreta colaborativa: Gonzalo pidió poder invitar a otra persona para ayudarlo a terminar una partida empezada. Nuevo botón Jugar colaborativo junto al duelo competitivo. Reutiliza el lobby y MultiBroker, con canal separado palabra-colaborativa e invitación por WhatsApp/copia/código (?duelo=palabra-colaborativa&sala=XXXX). El enlace abre el botón y lobby correctos. Comparte la partida actual del anfitrión: objetivo, nivel, intentos usados, colores, límites, repeticiones y borrador a medio escribir; admite 5/6/7 letras. Un teclado compartido con Tomar el teclado permite que cualquiera complete y envíe; el anfitrión valida, cobra su ficha si corresponde y guarda el avance normal. La partida individual del invitado permanece intacta y no gasta fichas. Mensajes con sesión, ronda, control del teclado, fila, secuencia y confirmación evitan duplicados y jugadas tardías; estados periódicos y reintento del último borrador/envío ante pérdidas breves. Estado de conexión/salida del compañero, resultado conjunto, Otra palabra juntos desde el anfitrión y vuelta a la partida individual al salir. Limpieza de conexiones, callbacks y temporizador al cancelar o cerrar. No se modifica la conexión MultiBroker ni las reglas del duelo competitivo. palabra-secreta.js v28, duelo-extensiones.js v18 (título opcional del lobby e invitación nueva), extensiones.css v154 y sw v688. Pruebas: tests/palabra-secreta-colaborativo.cjs con dos contextos de navegador y transporte simulado (invitación real por URL, tablero existente, edición, traspaso de teclado, jugadas válidas/inválidas, duplicadas/tardías, pérdida y reintento, progreso del anfitrión, guardado del invitado intacto, nueva ronda, reto de repeticiones, palabra de siete letras, fichas, salida/cancelación y lobby competitivo); regresiones tests/palabra-secreta.cjs y tests/palabra-secreta-horizontal.cjs. Captura del tablero compartido revisada en vertical; la conexión entre celulares reales depende de la red y los servidores existentes.
```


```text
Fecha: 04/11/2026 — Palabra Secreta: Gonzalo pidió poder seguir al próximo nivel desde el tablero después de cerrar el popup de victoria. Al cerrarlo (cruz, Ver el tablero o fondo), junto a Ver resultado aparece Siguiente nivel N; usa la misma acción del popup y no vuelve a sumar la victoria. Después de perder permite Otra palabra del nivel N. En colaborativo, el anfitrión puede continuar con Otra palabra juntos desde el tablero; el invitado conserva únicamente Ver resultado, sin permiso para iniciar la siguiente ronda. No se alteran intentos, niveles, progreso ni reglas. palabra-secreta.js v29 y sw v689. Pruebas ampliadas en tests/palabra-secreta.cjs (cerrar/reabrir/cerrar/avanzar y reintentar después de derrota), tests/palabra-secreta-horizontal.cjs (botón visible dentro de pantalla) y tests/palabra-secreta-colaborativo.cjs (continuación desde el tablero del anfitrión y ausencia de botón del invitado).
```


```text
Fecha: 04/11/2026 — Invitaciones de Palabra Secreta: Gonzalo reportó que el invitado no podía escribir el código y pidió abrir WhatsApp y entrar directamente, como en otros juegos. Causa comprobada en el manejador capturador de Extensiones: al estar en Palabra Secreta prevenía las teclas nativas del input del lobby e impedía que Enter llegara al campo. Ahora deja pasar los eventos del lobby de salas y los campos editables de Palabra Secreta. Los enlaces ?duelo=palabra o palabra-colaborativa&sala=XXXX abren el juego y conectan automáticamente a la sala cargada, sin escribir código ni tocar Unirme. Entrada manual sigue disponible, con validación del código y protección contra doble conexión. Si falla la conexión se ofrece Reintentar conexión conservando la sala del enlace. Texto de WhatsApp actualizado para entrada directa. index.html deja de interpretar ?sala de los enlaces de duelo como invitación a la ruleta. No se modifica MultiBroker ni el transporte de las salas. duelo-extensiones.js v19, extensiones.js v123 y sw v690. Pruebas ampliadas en tests/palabra-secreta-colaborativo.cjs: enlaces cooperativo/competitivo sin interacción de Unirme, una conexión por invitación, ausencia de configuración de sala de ruleta, escritura real con pressSequentially (sin fill), Backspace y Enter en el código, tablero intacto al escribirlo, fallo/reintento conservando código, y regresión cooperativa. Regresión horizontal de Palabra Secreta aprobada.
```


```text
Fecha: 04/11/2026 — Palabra Secreta: Gonzalo reportó que ambos veían el mismo código, el anfitrión Sala lista y el invitado Buscando sala sin encontrarse. La implementación anterior solo dependía del encuentro por MultiBroker; se comparó con el Puzzle, que además guarda sus salas en Supabase. Se agrega palabra-secreta-sala.js v1 exclusivamente al colaborativo: usa gya_ranking, grupo palabra_sala, filas <código>-host y <código>-guest, sesión propia, mensajes de cada extremo independientes y cierre persistido. La sala se anuncia lista después de guardarse; WhatsApp/copia se habilitan recién entonces. MultiBroker permanece como camino rápido sin modificar su implementación; lectura periódica del servidor (900 ms visible, 3000 ms oculto) y escrituras agrupadas/serializadas sostienen la conexión cuando no hay WebSocket común. No se agregan tablas ni credenciales. Rechaza códigos inexistentes, salas cerradas/antiguas y códigos ya activos, con error explícito; las filas de otra sesión se ignoran. Publicación/coordinación conserva el protocolo y la validación del anfitrión de Palabra Secreta, sin alterar niveles, fichas ni guardado del invitado. duelo-extensiones.js v20 selecciona el respaldo solo para palabra-colaborativa; el resto de los duelos sigue con MultiBroker. sw v691 precachea el módulo nuevo, cargado antes de Duelo. Pruebas: tests/palabra-secreta-sala.cjs (guardado previo a ready, comunicación bidireccional sin conexión en vivo, fallos, código ocupado/inexistente, cancelación durante guardado y cierre); tests/palabra-secreta-colaborativo.cjs usa el SDK real con REST simulado para verificar todo el flujo; tests/palabra-secreta-sala-real.cjs es optativa (GYA_TEST_SALA_REAL=1), crea una sala de diagnóstico y verifica con DOS navegadores contra Supabase REAL: invitación, tablero empezado, tomar teclado, respuesta conjunta, progreso del anfitrión, guardado del invitado intacto y ambas filas cerradas, sin WebSocket ni MQTT. Esta prueba real pasó. El diagnóstico aislado anterior también conectó dos navegadores por Supabase Realtime; no demostró la causa particular del corte en los celulares. Para usar el respaldo nuevo, recargar ambos juegos y crear una sala nueva: una sala abierta con el código anterior no tiene su registro nuevo en el servidor.
```


```text
Fecha: 04/11/2026 — Gonzalo pidió un juego de crucigramas y eligió el nombre Palabras Cruzadas. Nuevo juego disponible para todos en Más juegos y por ?ext=palabras-cruzadas, independiente de Rueda de Letras. Primera colección: 12 crucigramas de seis palabras (72 respuestas y pistas propias, sin repeticiones con los otros juegos de respuesta única). Crucigramas estáticos conectados, con cruces verificados, dimensiones de hasta 11×11, casillas numeradas y pistas horizontales/verticales. Tocar una pista selecciona su palabra; tocar dos veces un cruce cambia dirección. Teclado en pantalla con Ñ y teclado físico, flechas, borrado, comprobación de errores y tres letras de ayuda por tablero. Se escribe sin espacios/tildes conservando Ñ. Colores verdes para palabras correctas; las respuestas siguen siendo editables hasta completar el tablero, salvo letras reveladas. Sin reloj, compra, fichas ni cambios al progreso de otros juegos. Guardado automático propio gya_palabras_cruzadas (tablero actual, letras, ayudas, resueltos y contador acumulado), reanudación y repetición de la colección al terminarla sin perder el contador. Victoria en dialog nativo, revisión del tablero y Siguiente crucigrama disponible también al cerrar el resultado. Cuadrículas orientadas para celular, teclado/pista junto al tablero y listas completas debajo o al costado; selección desde la lista móvil vuelve al tablero. Logo SVG propio, palabras-cruzadas-datos.js/js/css v1; extensiones.js v124 y sw v692 con recursos nuevos precacheados. Cierre limpia los diálogos y guarda. Auditoría ampliada a Palabras Cruzadas y reporte regenerado: 0 errores. tests/palabras-cruzadas.cjs valida los 12 tableros (cruces, conectividad, límites y ausencia de secuencias sin pista), entrada real desde el catálogo, teclados, errores/ayudas/límite, guardado/reanudación, diálogo/Escape, pantallas vertical/horizontal/escritorio, victoria/continuación, Ñ, final de colección y progreso ajeno intacto. Captura móvil revisada. Regresión de Palabra Secreta aprobada.
```


```text
Fecha: 04/11/2026 — Palabra Secreta: Gonzalo pidió una explicación pequeña y permanente de los colores durante la partida, arriba del tablero. Se agrega una leyenda con muestras y texto: Gris: no está; Amarillo: otro lugar; Verde: lugar correcto. Contenedor ps-tablero-zona mantiene leyenda y tablero juntos; en horizontal conserva el tablero a la izquierda y la entrada a la derecha. Leyenda flexible, compacta y con los mismos colores de las casillas, visible para juego individual, duelo y colaborativo. No se modifica la lógica ni el tablero de la foto/resultado. palabra-secreta.js v30, extensiones.css v155 y sw v693. tests/palabra-secreta-horizontal.cjs comprueba las tres etiquetas, posición arriba del tablero y ajuste de ancho; regresión de disposición, voz, popup y partida individual aprobada.
```


```text
Fecha: 04/11/2026 — Palabras Cruzadas: Gonzalo mostró una captura y señaló que no se entendían colores, selección ni corrección. Se agrega una guía proactiva de primera apertura (también para partidas existentes), con ejemplo visual CASA/SOL, botón visible Cómo jugar y pasos concretos. Al cerrar la guía se recuerda guiaVista en el mismo guardado, sin borrar letras/ayudas/progreso. Instrucción y leyenda permanentes arriba del tablero: blanco sin comprobar, celeste palabra elegida, borde azul posición de escritura, verde correcta, rojo incorrecta y dorado con candado ayuda fija. La pista aparece antes del tablero; flechas con rótulos, posición numerada de escritura y botón Cambiar dirección en los cruces. Comprobar ahora verifica individualmente todas las letras escritas de esa palabra (no solo marca errores): verdes/check las correctas, rojas/cruz las incorrectas; mensaje con cantidades y acción de corrección. Revisadas se guarda y recupera, y se invalida al editar/borrar esa casilla. La ayuda revela en la palabra seleccionada, no salta a otra palabra al azar; avanza a una casilla editable y queda marcada con candado. No permite gastar ayuda en una palabra ya resuelta. Cabecera accesible al desplazarse, diálogos centrados y explicación del tablero legible en celular. No cambian pistas, respuestas, niveles, tres ayudas, victoria ni progreso ajeno. palabras-cruzadas.js/css v2, datos v1 sin cambios y sw v694. tests/palabras-cruzadas.cjs ampliado: guía visible una vez, leyenda, cambio explícito de dirección, ayuda protegida con avance, comprobación verde/rojo individual, caso de la captura GRAND frente a GUARDA y guardado antiguo con una letra de ayuda conservado; revisión persistida después de recargar; corrección de una roja; regresiones completas de los 12 tableros, teclados, Ñ, ayudas, colección, victoria y cierre. Capturas de tutorial y caso de error revisadas.
```


```text
Fecha: 04/11/2026 — Palabras Cruzadas: Gonzalo pidió que todo entre en una pantalla sin scroll y que las pistas puedan abrirse con un botón. La partida queda fija al área visible del navegador, con cabecera compacta, pista activa, leyenda permanente, tablero dimensionado por filas/columnas y espacio disponible, comprobación/ayuda y teclado completo. En horizontal, tablero y controles se ubican lado a lado. Botón Pistas abre un diálogo con horizontales/verticales y páginas, sin desplazar la partida; elegir una pista cierra el diálogo y permite escribir. Cómo jugar se divide en tres pasos sin scroll. Se conserva la explicación de los seis estados con muestras, títulos y etiquetas accesibles. visualViewport, resize y ResizeObserver adaptan el tamaño al girar/cambiar el área visible; salir limpia observador, escuchas, clase y variables del contenedor. La victoria mantiene Ver resultado y Siguiente crucigrama accesibles desde el tablero. No cambian respuestas, pistas, reglas, ayudas ni formato del guardado. palabras-cruzadas.js/css v3 y sw v695. Regresión completa tests/palabras-cruzadas.cjs adaptada a la selección desde Pistas; nueva tests/palabras-cruzadas-pantalla.cjs recorre los doce tableros, sus seis pistas, feedback, todas las páginas de pistas y los tres pasos de ayuda en 390×844, 360×640, 320×568, 844×390, 700×320 y 1280×900, comprobando límites y ausencia de contenido desbordado. Capturas revisadas.
```


```text
Fecha: 04/11/2026 — Palabras Cruzadas: Gonzalo pidió que ninguna letra verde pueda modificarse y quitar el trazo vertical de la casilla vacía porque parecía una I. Las letras verdes (de palabras completas o comprobadas individualmente) quedan bloqueadas para escritura y borrado desde teclado físico o en pantalla, incluso en cruces, después de recargar y con la palabra incompleta. Se conserva la posibilidad de tocarlas para leer su pista o cambiar de dirección, con estado/mensaje de letra correcta fija y etiqueta accesible sin indicar que se puede escribir allí. El avance, la selección de otra pista y el borrado desde una casilla vacía saltan letras fijas; las ayudas doradas conservan su bloqueo. Las letras rojas y las todavía sin comprobar siguen editables. Se retira el pseudo-elemento que dibujaba el palito: una casilla vacía conserva el centro vacío y la selección tiene fondo celeste intenso con borde azul. El ejemplo de ayuda también usa una casilla vacía, sin guion; guía y leyenda accesible explican que las verdes quedan fijas. Sin cambios de datos, formato de guardado, ayudas, progreso ni disposición sin scroll. palabras-cruzadas.js/css v4 y sw v696. tests/palabras-cruzadas.cjs verifica bloqueo de todas las letras de una palabra resuelta con ambos teclados, Backspace y Delete, bloqueo desde el cruce de una palabra pendiente, verdes comprobadas de una palabra incompleta después de recargar y corrección de rojas; comprueba selección de color distinto y ausencia de cursor en la celda vacía. La regresión de pantalla recorre los doce crucigramas en seis tamaños y añade el mensaje al intentar borrar una verde.
```


```text
Fecha: 04/11/2026 — Palabras Cruzadas: Gonzalo aportó el logo PNG 49701. Se incorpora el archivo original sin modificar en assets/palabras-cruzadas/logo-v1.png, reemplazando la referencia al SVG anterior en Más juegos y en la barra del crucigrama. La tarjeta muestra la marca completa con proporción 2:1 y el símbolo de casillas se encuadra por CSS en la barra compacta existente, conservando su tamaño y la partida sin scroll. El PNG se precachea para disponibilidad sin conexión. No cambian el tablero, la selección, las verdes fijas, reglas ni guardado. palabras-cruzadas.js/css v5, extensiones.js v125 y sw v697. Regresión existente del crucigrama aprobada con el recurso nuevo y capturas de la tarjeta y la partida revisadas.
```


```text
Fecha: 04/11/2026 — Palabra Secreta: Gonzalo propuso una rayita violeta arriba de una letra verde o amarilla para indicar que se repite. Se agrega una marca aditiva (mantiene el color de posición) en casillas evaluadas y teclas cuando las pistas visibles confirman repetición: al menos dos apariciones positivas en una misma fila o verdes en posiciones distintas entre filas. No se consulta la solución oculta para adelantar esa información, no se suman amarillas de intentos diferentes ni la misma verde repetida en el mismo lugar, y no se marca el borrador ni una copia gris sobrante. Funciona con dos o más copias y al retomar un guardado, sin nuevos campos ni cambios de evaluación, intentos, fichas, niveles, salas o progreso. La leyenda agrega Raya violeta: se repite y aclara Gris: no está o sobra. Cómo jugar explica escribir la palabra completa en cada intento (incluidas las verdes), muestra una R amarilla y otra verde con raya y explica la E amarilla + E gris como una sola E. Texto inicial actualizado a 5, 6 o 7 letras. Etiquetas accesibles y título describen la repetición. Resultado y foto compartida conservan las rayas; la foto añade su significado. palabra-secreta.js v31, extensiones.css v156 y sw v698. Nueva tests/palabra-secreta-repetidas.cjs usa LIBRERO con CASTIGO/PUBLICO/RESTARE (captura de Gonzalo), amarillo+verde, dos amarillas, dos verdes, dos verdes en posiciones distintas entre intentos, repetición de la misma posición sin falso positivo, copia gris excedente, tres A de BANANA, borrador sin marcas, teclado/leyenda accesible y píxeles del PNG real compartido. Regresiones de niveles, horizontal/voz/popup y colaborativo aprobadas. Publicación del logo del crucigrama solicitada nuevamente por Gonzalo: ya terminada, y comprobada en girayadivina.com junto con catálogo, juego, estilos y caché antes de estos cambios.
```


```text
Fecha: 04/11/2026 — No te caigas: Gonzalo pidió agrandar el logo del catálogo como Palabras Cruzadas. Se muestra a todo el ancho interior de su tarjeta, conservando la proporción 3:2 y el dibujo completo; la insignia Prueba pasa al final de la tarjeta para no taparlo. Reglas CSS limitadas al recurso assets/no-te-caigas/logo-v1.webp dentro de ext-tarjeta, sin cambiar el logo de entrada, los demás iconos, acceso, reglas o juego. extensiones.css v157 y sw v699. Revisión visual con Chromium en 390×844, 360×640, 844×390 y 1280×900: imagen cargada, entre 134 y 228 px de ancho según tarjeta, insignia fuera del dibujo y sin desborde horizontal. Captura de tarjeta revisada.
```


```text
Fecha: 04/11/2026 — Palabras Cruzadas: Gonzalo pidió 50 palabras o más y dejar de tener tableros tan cortos desde el nivel 2. La colección conserva los doce niveles: el primero queda de introducción con seis respuestas; los niveles 2–12 tienen cincuenta cada uno, total 556 respuestas únicas (484 nuevas). Niveles 2–4 Normal, 5–8 Intermedia y 9–12 Desafío, con pistas cotidianas y rioplatenses y longitudes generalmente mayores al avanzar. Banco de autoría de 590 pistas nuevas en contenido/palabras-cruzadas-banco.tsv; las seis palabras originales de cada tablero se conservan literalmente, en sus mismas posiciones e índices, en contenido/palabras-cruzadas-originales.json. scripts/generar-palabras-cruzadas.py compila el JS estático de forma reproducible, usa semilla fija y comprueba cruces, conectividad y ausencia de tramos sin pista, sin ejecutar un generador durante la partida. Tableros de hasta 36 filas/columnas. No borra ni desplaza letras, revisadas o ayudas de guardados anteriores. Los contadores y victorias previas se conservan; completar la ampliación muestra el resultado aunque el tablero de seis palabras ya figurara ganado, sin sumar de nuevo esa victoria.
La vista cercana de los tableros grandes muestra casillas legibles alrededor de la casilla activa. La grilla permanece quieta mientras esta siga dentro de la vista y cambia de región al elegir otra pista o salir del área visible. Ver todo permite inspeccionar el mapa completo; Acercar, escribir o tocar una palabra vuelve al detalle. En mapas muy pequeños se ocultan letras/números de la miniatura, conservando colores y selección. La página sigue sin scroll, con pista, teclado y controles presentes. Pistas ordena horizontales/verticales por número, ubica la página de la seleccionada y permite llegar a las cincuenta mediante paginación. Comprobar en una grilla grande enfoca la primera roja o vacía para facilitar corregir palabras largas. Se mantienen las tres ayudas por tablero, verdes fijas y reglas de entrada. Ajuste de la cabecera y columna de controles en pantallas horizontales bajas para conservar el teclado legible. La guía explica el nuevo visor.
palabras-cruzadas-datos.js v2, palabras-cruzadas.js/css v6 y sw v700. Auditoría de contenido regenerada: cero errores entre juegos, dentro de la colección y en pistas. Compilación reproducible comprobada. Regresión general actualizada a 556 respuestas; tests/palabras-cruzadas-grandes.cjs prueba un guardado antiguo del nivel 2 con sus seis palabras ya resueltas, letras/ayuda/victorias conservadas, las cincuenta pistas, selección de una zona lejana en el mapa, detalle estable al escribir, corrección de roja, recarga, legibilidad, completar las cincuenta, resultado sin premio duplicado y siguiente tablero grande. tests/palabras-cruzadas-pantalla.cjs comprueba los doce tableros, pistas lejanas/largas, vista cercana y completa, páginas de pistas, mensajes y tres pasos de ayuda en seis tamaños de celular/horizontal/escritorio. Capturas revisadas.
```


```text
Fecha: 04/11/2026 — Catálogo: Gonzalo mostró que los logos de No te caigas y Palabras Cruzadas habían quedado demasiado grandes respecto a los demás. Ambos pasan a un tamaño intermedio con la misma altura de icono del catálogo (64 px; 40 px en celular horizontal) y ancho limitado a 128/80 px para las marcas horizontales. No te caigas conserva el dibujo completo con object-fit contain; Palabras Cruzadas encuadra el logo con cover y su margen de fondo. La insignia Prueba permanece debajo, sin tapar el dibujo. Estilo común y específico de estos dos recursos en extensiones.css v158, sin cambiar los símbolos de la barra de la partida ni los otros iconos. Se retira la regla de tarjeta a todo el ancho de palabras-cruzadas.css. Revisión en 360, 390, 844 y 1280 px: las cuatro primeras tarjetas comparten altura de imagen, títulos alineados, imágenes cargadas y sin desborde. Se publica junto con la ampliación del crucigrama (sw v700).
```


```text
Fecha: 04/11/2026 — Palabras Cruzadas: Gonzalo pidió cincuenta palabras MÁS distribuidas entre todos los crucigramas. Se agregan exactamente 50 respuestas nuevas al contenido publicado: cuatro por tablero y cinco en los dos últimos. La colección pasa de 556 a 606 respuestas: nivel 1 con 10, niveles 2–10 con 54 y niveles 11–12 con 55. Las nuevas pistas provienen de la parte todavía no publicada del banco revisado, sin repetir respuestas ni pistas entre juegos. No se eliminan ni mueven las 556 anteriores: el generador conserva su primera etapa reproducible y agrega una segunda pasada de ampliación, con semillas propias, prefijos intactos y validación completa de cruces/conectividad/tramos sin pista. tests/fixtures/palabras-cruzadas-v2-coordenadas.json fija cantidades y huellas de las posiciones publicadas para impedir cambios accidentales. Los guardados, letras, ayudas y contadores previos se conservan.
El primer tablero crece a once filas; también habilita el visor cercano para mantener las letras visibles en celulares chicos. La prueba de pantalla ahora detecta si se ocultaran letras fuera de la vista de mapa. No cambian dificultad, controles, fichas, evaluación ni los logos. palabras-cruzadas-datos.js v3, palabras-cruzadas.js v7 y sw v701. Auditoría regenerada con cero errores; compilación reproducible comprobada; regresión de 606 respuestas y partida completa aprobada. La prueba de guardado usa un nivel 2 previo con sus cincuenta palabras ya resueltas, conserva ese progreso al pasar a 54, permite elegir y resolver las nuevas y continuar sin contar dos veces la victoria. Matriz de doce tableros en seis pantallas aprobada, con verificación adicional de legibilidad del primer tablero ampliado en esos seis tamaños.
```


```text
Fecha: 05/11/2026 — Catálogo: Gonzalo pidió achicar un poco más los logos de No te caigas y Palabras Cruzadas. Ambos pasan de 128×64 a 112×56 px, y de 80×40 a 72×36 px en celular horizontal. Margen inferior compensatorio de 8/4 px mantiene los títulos alineados con los otros iconos. Se conservan proporciones, encuadre, insignia y recursos. Cambio limitado a sus tarjetas; contenido y juegos sin cambios. extensiones.css v159 y sw v702. Revisión visual en 360×640, 390×844, 844×390 y 1280×900: imágenes cargadas, títulos alineados, Prueba fuera del dibujo y sin desborde horizontal.
```

Fecha: 02/12/2026 — Video de inicio "¡Ahora se juega en la tele!" (Gonzalo: "un popup video de inicio que diga que ahora pueden jugar en la tele, con Giro y algunos juegos, con un hook"; después: "que arranque con novedad" y "cambiá los dos popups que tenemos al iniciar —el de la tienda y el de compra mensual y anual— por esto"). promo/video-tele-inicio.html (≈23 s, 9:16, mismo motor de los reels; capturas reales de promo/rosco-tele/ y referencias/; música reel-previa-musica.mp3): ¡NOVEDAD! ahora se juega en la tele → ¿otra vez cada uno con su celu? / ¿y si esta noche Giro conduce en tu tele? → tocás el 📺 → la ruleta en grande, el Rosco con tu voz, marcador en vivo → cada uno con su celu (hasta 4, sin instalar nada) → podio → logo, "Tocá el 📺 arriba en el inicio", gratis, girayadivina.com/tele. Exportado cuadro por cuadro con Playwright (?export=1 y window.cuadro(t)) + ffmpeg: assets/tele/video-tele-inicio.mp4 (540×960, 1,7 MB). Popup (tele.js popupNovedadTele): una vez por día (gya_popup_tele_dia), cuando se ve el inicio sin otra capa abierta; video en loop sin sonido con botón 🔊, "📺 Jugar en la tele" (abre el menú compartirPantalla) y "Ahora no". Se sacaron los popups automáticos de Escudos de la tienda (ptChequearAutoPopup ahora vuelve enseguida) y del pase mensual/anual (capaPase ya no sale al inicio); la Partida Diaria sigue igual. tele.js v97, sw v818. Probado en navegador: sale el video, no salen pase ni escudos, el botón abre el menú de la tele, sin errores.

Fecha: 02/12/2026 — REEL para redes "¡Ahora en tu tele!": promo/reel-tele-redes.html (21 s, 9:16, mismo motor; ?export=1 + window.cuadro(t) para exportar cuadro por cuadro). Voz nueva de ElevenLabs (CESAR RODRIGUEZ, eleven_v4, la misma voz de la intro de la tele): promo/reel-tele-redes-voz.mp3 (19,1 s): "¿Cuántos en tu casa adivinan esto? ¡Girá la ruleta, comprá letras y resolvé! Rosco… Tutti Frutti… Cien Rioplatenses… ¡y más de quince juegos! La tele es el tablero, y cada uno juega con su celu. ¡Sin instalar nada! ¿Quién gana esta noche? ¡Girá y Adiviná! ¡Ahora, en tu tele!". Escenas sincronizadas con la voz: tablero con MATE AMARGO que se destapa sobre la ruleta real → logos de Rosco/Tutti/100 → grilla de 12 logos de juegos → tele de tablero + celu → podio → logo, gratis en Google Play, girayadivina.com. Música reel-previa-musica.mp3 al 22 % debajo de la voz. MP4 1080×1920 no se guarda en el repo.

Fecha: 02/12/2026 — Menú "📺 Jugar en la tele": nueva primera opción "📲 Instalar en la tele desde Google Play" (Gonzalo: que desde el popup se pueda instalar en la tele). Popup explicativo con pasos: abrir Google Play en el celular (play.google.com/store/apps/details?id=io.github.gvelazcamp.twa) → flechita «Instalar en más dispositivos» → elegir la tele (misma cuenta de Google, Google TV / Android TV) → abrir Girá y Adiviná en la tele y unirse con el código. Dibujo nuevo assets/tele/instalar.webp. «Navegador de la tele» pasa a etiqueta "🌐 Cualquier tele con internet". El botón del popup del video de inicio abre este menú. tele.js v98, sw v819. Probado en navegador: la opción sale primera, el detalle muestra los pasos y el botón va a la página de Play.

Fecha: 02/12/2026 — tele/ (pantalla "Juegos en la tele" del celular): idea de Vale, botón verde desplegable "📲 Instalar la app en la tele" debajo de "Esta pantalla es la tele", con los 4 pasos (Google Play en el celular → «Instalar en más dispositivos» → elegir la tele → abrir en la tele y unirse con el código) y "▶ Abrir Google Play" (io.github.gvelazcamp.twa). En la tele (body.solo-tele) no se muestra. Probado: en celular aparece y se despliega; en pantalla de tele queda oculto.

Fecha: 02/12/2026 — Imagen "Cómo instalar en la tele" en 4 pasos (assets/tele/como-instalar.webp, fuente promo/como-instalar-tele.html): reemplaza la lista de texto en la opción "Instalar en la tele" del menú 📺 y en el botón verde de tele/. El popup del video suma "📲 ¿Cómo la instalo en la tele?" (abre directo esa opción: compartirPantalla("instalar")). PRUEBA (Gonzalo: "dejámelo cada vez que entre, después sacamos"): a Gonzalo (esGonzalo) el popup del video le sale CADA VEZ que entra; a los demás, una vez por día. Para sacarlo: quitar `siempre` en popupNovedadTele (tele.js). tele.js v99, sw v820.

Fecha: 03/12/2026 — Tiro al blanco (tele): en el celular del que tiene el mando, al tocar "Empezar" sale el popup "🏹 Antes de jugar" (3 pasos: agarrar firme, calibrar apuntando al centro de la tele, cómo tirar) con botones en orden: "🎯 Calibrar" (activa sensores) → "📍 Ya apunto al centro: calibrar" → "✅ ¡Calibración lista!" + "▶ Jugar"; y "Jugar con el dedo (sin sensores)". tests/tele-tiro.cjs actualizado. ⚠️ INCIDENTE: en el commit bac8b69 index.html quedó VACÍO (un script lo abrió para escribir antes de leerlo) y la web estuvo en blanco unos minutos; se restauró en aa92711 desde 8556d22. tele.js v104.

Fecha: 04/12/2026 — Sala TV: dos juegos nuevos de un botón, beta solo Vale/Gonzalo (soloVale, como Tiro, Sapo y Penales), idea de Gonzalo a partir de un video de TikTok de minijuegos de fiesta (lo vio el robot del puente: bandeja/videos-analizados/penales-juego-20261204). (1) ⏱ RELOJ MENTAL: estudio principal de Giro, atriles oficiales y el avatar de cada jugador (pose de atril; el que gana la ronda pasa a su pose de festejo); el reloj corre 3 s a la vista en la pantalla grande y se tapa; cada uno aprieta ¡YA! en su celular cuando cree que van 10 s; gana la ronda el más cercano a 10,00 (3 rondas; empate en rondas → menos diferencia total). (2) 🛢 ATRAPÁ EL BARRIL, como el video: arte de ChatGPT pedido por Gonzalo en assets/barril-tv/ (fondo.webp escenario de 4 carriles con gancho y plataforma, barril.webp, barril-roto.webp, cadena.webp con pinzas en V, pj1..pj4-espera/atrapa/mareado.webp: chico azul, chica roja, hombre de bigote verde, chica de rulos amarilla). El barril cuelga de la cadena, se sacude para engañar, cae de golpe y hay que apretar ¡AGARRAR! antes de que le pegue; si lo agarra pasa a la pose con el barril arriba, si no (o si apretó antes de que caiga) queda mareado entre las astillas. 5 rondas cada vez más rápido (1000→560 ms); agarrarlo ⭐ y el más rápido otra ⭐. Hasta 4 jugadores (con 1 celular se suma La Compu). Para que la demora de la red no favorezca a nadie, el tiempo de cada toque es el promedio entre lo medido por el celular (desde que le llegó la ronda) y lo medido por la tele (juegoBotonTV / crearBotonCel, acción bt_ya). Pruebas: tests/tele-boton.cjs (JUEGO=reloj|barril, DOS=1, N=Ana). Gonzalo pidió el recorrido largo como el video: fondo.webp rearmado sin los ganchos (soportes arriba, columnas estiradas sin franjas), cadenas largas, cada barril a distinta altura subiendo y bajando para engañar, personajes chicos abajo; después, a pedido, los barriles arrancan pegados al borde de arriba (la cadena viene de afuera de la pantalla) y «Ronda N de 5» pasó a un cartelito arriba a la izquierda. tele.js v125, sw v849.

Fecha: 04/12/2026 — Sala TV ⚽ PENALES con arte nuevo de ChatGPT (pedido de Gonzalo: «mejorar toda la visual»): assets/penales-tv/ (estadio.webp de noche con el arco al centro, pelota.webp, 4 goleros gol1..4 —naranja, verde, violeta pelado, amarillo de rulos— con poses 1 parado, 2 estirada alta, 3 estirada baja, 4 salto al medio, 5 festejo con la pelota; 4 pateadores pat1..4 —celeste, rojo, blanco rubio, azul de barba— con poses 1 de espaldas, 2 pateando, 3 festejo, 4 lamento). Los 8 personajes dibujados pasaron a 4 y 4 (El Muro, El Pulpo, La Araña, El Gato / Pibe Rayo, Cañonero, Zurdo de Oro, El Tano); las 8 zonas van sobre el arco real del estadio; el golero se tira para el lado elegido (imagen espejada a la izquierda). Contra la compu, nivel medio (pedido de Gonzalo: «ni tan difícil ni tan fácil», ~6–7 goles de 10): la compu golera acierta la zona justa 15% y se tira al lado 20% (al lado ataja 30%); la compu pateadora erra (palo o afuera) 15% en las esquinas y 8% arriba al medio. tests/tele-penales.cjs actualizado a 4 personajes. tele.js v126, sw v850.

Fecha: 04/12/2026 — Penales (Sala TV): aclaración de Gonzalo: cada uno elige UNA sola cosa, pateador o golero; el otro (o la compu) hace lo contrario y en el celular del otro queda bloqueado ese rol («ya lo eligió X»). Se patean 5 penales: si mete 3 gana el pateador, si ataja 3 (o erra) gana el golero; se terminó la alternancia y la muerte súbita. Marcador ⚽/🧤 con los 5 puntitos. tests/tele-penales.cjs: ROL=pat|gol. tele.js v127, sw v851.

Fecha: 04/12/2026 — Penales (Sala TV) pasa a ser una TANDA DE PENALES DE VERDAD (pedido de Gonzalo: «tiene que ser el mecanismo de penales de verdad»): cada uno elige su EQUIPO (pateador + golero del mismo número: Celeste, Rojo, Blanco, Azul; el que eligió uno lo bloquea para el otro); se turnan, cuando patea tu pateador ataja el golero del otro; 5 cada uno (se corta antes si ya no lo pueden alcanzar) y si empatan, MUERTE SÚBITA hasta que uno erre: en los marcadores verde/rojo aparece una segunda fila «M. Súbita» y arriba «¡Muerte súbita! Se patea hasta que uno erre». Reemplaza la versión anterior de un solo rol (v127). tests/tele-penales.cjs: SUBITA=1 fuerza el empate. tele.js v128, sw v852.

Fecha: 04/12/2026 — Sala TV: 🃏 TRUCO URUGUAYO nuevo, beta solo Vale/Gonzalo (soloVale). 1 contra 1 (los 2 primeros de la sala; con un solo celular contra Don Ramón, la compu). Reglas uruguayas: muestra, piezas (2,4,5,11,10 del palo de la muestra; si la muestra es pieza, el 12 la reemplaza), matas (1 espada, 1 basto, 7 espada, 7 oro), flor obligatoria (+3; flor contra flor +6 al mayor), envido / real envido / falta envido (solo en la primera baza y sin flor; «el envido está primero» si le cantan truco), truco / retruco / vale cuatro (sube el que aceptó), irse al mazo, pardas como el real (parda la primera → define la segunda, etc.; todas pardas → gana el mano). A 15 o a 30 (lo elige el del mando). Don Ramón juega parejo: canta envido con 27+, truco con matas/piezas y a veces miente. Arte de ChatGPT en assets/truco-tv/: mesa.webp (boliche), dorso, palos, figuras (sota/caballo/rey de cada palo), viejo-1..4 (Don Ramón pensando / ¡truco! / guiño / festejo); las 40 cartas (cartas/<palo><n>.webp) las arma un script de PIL con el frente en blanco + palos + figuras. Pedido de Gonzalo: en la tele NO se ven las cartas de nadie, solo el mazo en el medio con la muestra asomando abajo y las cartas cuando se tiran; cada uno ve las suyas abajo en su celular. Ojo: las manos viajan en el estado común de la sala (las pantallas solo muestran la propia). tests/tele-truco.cjs (DOS=1, N=Ana, MAXT). tele.js v129, sw v853.

Fecha: 04/12/2026 — REEL "¿Tenés una tele y amigos con celular? ¡Ya tenés una consola!" (promo/reel-consola.html, 24,6 s, 9:16). Inspirado en la fórmula de un video de referencia que funcionaba bien en TikTok (gancho de 3 s, la tele siempre al centro con el juego real, subtítulos grandes palabra por palabra, llamado a comentar), con contenido y textos propios. Voz nueva de ElevenLabs (CESAR RODRIGUEZ): promo/reel-consola-voz.mp3; los subtítulos usan los tiempos por palabra de ElevenLabs. Capturas reales: menú de la tele, ruleta, Rosco, Tiro al blanco (rosco-tele/30-tiro-tv.webp) y celu de control. Parte "lo armamos con vos": preguntas de Girá y Adiviná (¿Truco? ¿fútbol? ¿Generala?) para que la gente comente; no se inventan comentarios de usuarios. Cierre: logo, "Gratis en Android", "Buscá «Girá y Adiviná Rioplatense»". MP4 no se guarda en el repo.

Fecha: 04/12/2026 — TRUCO: escena nueva con personajes sentados (pedido de Gonzalo). Fondo assets/truco-tv/boliche.webp (sin mesa) + mesa-sola.webp encima, achicada para que la persona quede en proporción. Cada jugador elige personaje en el celular antes de empezar (TR_PJ; no se repite si hay suficientes); la tele lo sienta según el lugar: el jugador 1 de espaldas del lado de acá (pj/<id>-1), el 2 de frente del otro lado (-2); -3 y -4 (perfiles) quedan para los costados cuando haya 2 contra 2. La compu es Don Ramón (o otro libre si lo eligió el jugador). Mazo con la muestra asomando y las cartas jugadas sobre el paño. Por ahora solo está Don Ramón (pj/ramon-1..4); los otros 7 (El Pibe, El Tano, El Doctor, Doña Rosa, La Flaca, La Colorada, La Profe) se suman a TR_PJ cuando Gonzalo mande las imágenes. Ya no se usan viejo-1..4 ni mesa.webp. tele.js v130, sw v854.

Fecha: 04/12/2026 — TRUCO: personajes nuevos El Pibe, El Tano, El Doctor y Doña Rosa (assets/truco-tv/pj/<id>-1..4.webp, cortados de las hojas de ChatGPT; a El Pibe el fondo le venía semitransparente y se cortó por transparencia). TR_PJ ya tiene 5; faltan La Flaca, La Colorada y La Profe. Test: PJ=n elige el personaje n; con DOS=1 Ana elige otro. El jugador de espaldas se acercó a la mesa (pedido de Gonzalo). tele.js v131, sw v855.

Fecha: 04/12/2026 — TRUCO: los 8 personajes (se sumaron La Flaca, La Colorada y La Profe; TR_PJ completo). Puntaje como en Uruguay (pedido de Gonzalo): antes de arrancar se elige «15 malas y 15 buenas» (a 30) o «20 malas y 20 buenas» (a 40); arriba en la tele, cada uno con su número y sus porotos de a 5 juntitos, y al entrar en las buenas un poroto negro grande y sigue la cuenta (dice «malas»/«buenas»). Falta envido como el real: si el que va ganando está en las malas, gana el partido; si está en las buenas, vale lo que le falta. tele.js v132, sw v856.

Fecha: 04/12/2026 — TRUCO: cantos como pidió Gonzalo (en el celular de cada uno; en la tele se ve lo que se canta). Envido: además de Envido / Real envido / Falta envido, un cuadrito para poner «N tantos de envido» (1–30; suma N). Flor ya no es automática: quien tiene flor tiene que cantarla antes de tirar su primera carta (botón «🌸 Flor»; si le cantan envido, contesta con flor y el envido se anula). Si el otro no tiene flor, +3. Si tiene: «Con flor quiero» (+6 al de más flor), «Con flor me achico» (+4 al que cantó), «N tantos de flor» (6+N) o «Contra flor al resto» (como la falta). El envido ya no se esconde cuando el otro tiene flor (antes delataba la flor). Truco / Retruco / Vale cuatro igual. Don Ramón canta su flor y contesta. tele.js v133, sw v857.

Fecha: 04/12/2026 — TRUCO URUGUAYO PARA TODOS (pedido de Gonzalo): se sacó "truco" de soloVale; aparece en el menú de la Sala TV (tele y celulares) para todos como «Truco Uruguayo». Se chequeó con un buscador lo que hay publicado sobre el reglamento (no hay uno oficial uruguayo en línea): muestra/piezas, matas, malas/buenas, falta envido y «el envido va primero» coinciden con lo implementado; lo de la flor contra flor varía según dónde se juegue. Demo HTML: https://claude.ai/artifact/2kjhopu4YwSZSpZ4tWQFEx. Pendiente pedido por Gonzalo: modo en parejas (2 contra 2, usa los perfiles -3/-4 a los costados de la mesa). tests/tele-truco.cjs con N=Ana ahora verifica que se vea. tele.js v134, sw v858.
Fecha: 04/12/2026 — Truco Uruguayo (Sala TV) v135: modo en parejas (2 contra 2) además de 1 contra 1; se elige en el celular del mando. Con menos de 4 personas completa con la compu (2 humanos juegan juntos contra 2 CPU). Visible para todos.
Fecha: 04/12/2026 — Truco v136: figuras del 11 (caballo) y 12 (rey) agrandadas para que tengan el tamaño del 10 (cartas con ?v=2 para que lleguen a los celulares).
Fecha: 04/12/2026 — Truco v137: el 12 (rey) agrandado a la misma altura que el 10 (cartas ?v=3).
Fecha: 04/12/2026 — Truco v138: en parejas, los jugadores de los costados más cerca de la mesa y el mazo un poco a la derecha.
Fecha: 04/12/2026 — Truco v139: mazo y muestra más chicos, a la derecha de la mesa junto al mate; cartas jugadas reacomodadas.
Fecha: 04/12/2026 — Truco v140: voces de ElevenLabs en la tele (cantos, quiero/no quiero, flor, mazo). 4 voces rioplatenses en assets/truco-tv/voz/ (h1 Jagay: Ramón y Doctor; h2 Paul: Tano y Pibe; m1 Mirta: Rosa y Profe; m2 Julieta: Flaca y Colorada), aceleradas 1,35x. El mando elige «Con voces / Sin voces» antes de empezar.
Fecha: 04/12/2026 — Truco v141: voz h1 (Jagay, Ramón y Doctor) acelerada a 1,7x porque era lenta; audios con ?v=2.
Fecha: 10/12/2026 — Inglés: Girá y encajá traducido completo (fichas, categorías, 15 preguntas, avisos, menús; gira-encaja.js v17), textos de Sopa Fugaz y botón «Jugá» de Línea del tiempo (i18n v32, sw v1134). Silabario y 100 Rioplatenses siguen ocultos en inglés a propósito (su mecánica de sílabas/encuesta no se traduce directo).
Fecha: 10/12/2026 — Inglés: Silabario (116 palabras en inglés con sílabas propias, sin repetir con Rosco/Impostor/Mímica/Quién soy/Cruzadas; las que chocaban con Ahorcado/Sopa en inglés se sacaron de esos dos juegos, 42 en Ahorcado y 32 en Sopa) y 100 Rioplatenses (62 preguntas de práctica originales en inglés, 12 categorías) ya se ven en inglés; dejaron de estar ocultos en inglés (extensiones.js). Todo el texto del juego y de los resultados quedó traducido (sw v1136).
Fecha: 10/12/2026 — Inglés (auditoría de pantallas): Tutti Frutti (resultados, empates, apelaciones, invitación, micrófono), Frases en Giro (descripción y racha), ¿Qué número soy?, aviso de racha diaria y «Fútbol» del Ahorcado. Pendiente: Truco Uruguayo (página aparte, todo en español) y Agarrame un huevo (algunos textos). sw v1137.
Fecha: 10/12/2026 — Truco Uruguayo se oculta en inglés (decisión de Gonzalo: no dejarlo en español dentro de la versión en inglés); se reactiva cuando haya versión en inglés (extensiones.js, lista de extensionVisible). sw v1138.
Fecha: 10/12/2026 — Bandera de Rusia 🇷🇺 en el chip de idiomas del menú de inicio (pedido de Gonzalo): traduce al ruso SOLO la pantalla de inicio (#setup) con i18n-ru-menu.js; el juego sigue en español. Se guarda en gya_menu_ru; tocar 🇪🇸/🇺🇸 lo saca y recarga. No se tocó el registro (nombre/avatar/país). Logos/imágenes sin rehacer. sw v1142.
Fecha: 10/12/2026 — Ruso, tercera etapa (juegos con diccionario), paso 1: i18n-ru-juegos.js (convive con i18n-ru-games.js de ChatGPT, segunda etapa). Con gya_menu_ru=1 (window.GYA_RU) los juegos de window.GYA_RU_JUEGOS corren en su modo inglés por dentro y se muestran en ruso: mientras uno de ellos está abierto (extShell.dataset.juego, lo pone extensiones.js) gyaT/gyaEn devuelven inglés→ruso, y el DOM pasa español→inglés (window.gyaEsAEn nuevo en i18n.js)→ruso con diccionarios keyed por inglés que cada juego agrega con gyaRuAgregar. Fuera de esos juegos solo reemplaza si encuentra ruso (no pisa a i18n-ru-games.js). Ahorcado: ahorcado-rioplatense-datos-ru.js (254 palabras en 23 temas, А-Я sin Ё, mismos nombres de constantes que el inglés), teclado cirílico, quitarTildes no rompe la Й, idioma "ru" en duelos. Diccionario ruso libre de referencia: OpenCorpora vía pymorphy3-dicts-ru (MIT/CC BY-SA). Faltan Palabra Secreta, Sopa Fugaz, Rosco y Tutti Frutti. sw v1146.
Fecha: 10/12/2026 — Ruso, tercera etapa, paso 2: Palabra Secreta. palabra-secreta-datos-ru.js (233 secretas de 5, 71 de 6 y 81 de 7 letras, elegidas a mano; válidas de 5: 4.030 sustantivos de OpenCorpora) y assets/diccionario/ru-<código Unicode de la letra>.txt (61.570 sustantivos, para intentos de 6-7 letras; licencia en LICENSE-opencorpora-russian.txt). Teclado ЙЦУКЕН, Ё=Е, micrófono ru-RU, idioma "ru" en duelos (sin duelo bilingüe). Plurales no valen como intento (como en Wordle ruso). sw v1147.

### 11/12/2026 — ¡Agarrame un huevo!: comentarios de un probador
- Qué: el menú (y sus submenús e intro) usa la paleta de Girá y Adiviná (noche/oro, Outfit y Archivo Black); si en el inicio la música está apagada (`gya_musica=off`) el juego arranca sin música ni efectos; la intro explica cómo se juega (agarrar, depositar, que de a uno es solo al principio y la tienda vende herramientas que juntan muchos, cómo caminar) y el menú suma «¿Cómo se juega?»; dejando el dedo apretado ~0,3 s en la pantalla se camina hacia ese punto (deslizar sigue girando la cámara).
- Archivos: agarrame-un-huevo.html, i18n.js (v36), i18n-ru-egg.js (v4), sw.js (v1158), index.html.
- Sin tocar el deslizado de html/body (el gesto es solo sobre el canvas del juego, que ya manejaba toques).

### 11/12/2026 — Juegos que entran de una (sin «Preparando el juego…»)
- Qué: la precarga de Extensiones (`GyaCargaExtensiones` en index.html) ya no se frena con la lista de juegos abierta (solo mientras se juega uno), arranca a los 0,6 s, y después de cada juego pide también sus imágenes (las rutas `assets/…`/`logo-…` que aparecen en su .js). Con datos lentos (2G/3G/ahorro) precarga de a uno y solo con la lista abierta. Tocar una tarjeta (pointerdown) ya empieza a bajar ese juego. Si igual hace falta esperar, se muestra el logo del juego en vez del texto (que no estaba en ruso); «Volver a juegos» aparece a los 5 s. El Duelo de Conocimiento muestra solo su logo al cargar.
- sw.js: las versiones `?v=` de APP_SHELL estaban viejas (sopa, rosco, tutti, novedades) y faltaban rosco-ru, tutti-ru, línea del tiempo y gira-encaja: sincronizadas con index.html.
- Prueba: tras 8 s en la lista, los 23 juegos abren sin cartel de carga. tests/carga-movil.cjs: el control de «no bajar todo en 3G» se hace ahora antes de abrir la lista (en la lista sí se precarga).
- Archivos: index.html, extensiones.js (loc1160), sw.js (v1160), tests/carga-movil.cjs.

### 11/12/2026 — Auditoría rusa (1.ª parte): textos que quedaban en español
- Qué: recorrido automático de todos los juegos con la bandera 🇷🇺 anotando todo texto visible en español/inglés. Nuevo `i18n-ru-extra.js` (se carga después de i18n-ru-juegos.js, mismo `gyaRuAgregar`) con lo encontrado: cartel de racha, récords del catálogo («Simulador 3D», «1 vs 1»), 100 Rioplatenses (inicio), Frases en Giro, Memoria (aria), Silabario, Rueda de Letras (cajón, HUD), Palabras Cruzadas (toda la interfaz y aria de casillas), Gira y Encajá, Bomba, ¿Qué número soy?, Palabra Secreta (colaborativo), «(vos)». El cartel de racha de index.html pasa por `gyaRu` en ruso. Los textos de carga («Preparando juegos…», etc.) miran `GYA_RU`.
- Pendiente: segunda pasada que entra a las partidas (se cortó por reinicio del servidor).
- Archivos: i18n-ru-extra.js (v1), index.html, extensiones.js (ru1166), sw.js (v1166).

### 11/12/2026 — Auditoría rusa (2.ª parte): adentro de las partidas
- Recorrido automático jugando cada juego (23) con la bandera 🇷🇺. Encontrado y traducido en i18n-ru-extra.js (v2): sala de Tutti Frutti (código, chat), sala de Palabras Cruzadas, Frases en Giro (reiniciar, elegir lugar), árbitro por voz de Bomba (SÍ/NO), leyenda de colores de Palabra Secreta. Puzzle, Impostor, Mímica, Canta, ¿Quién soy?, Memoria, Silabario, Rueda de Letras, Sopa, Línea del tiempo, Rosco, Ahorcado, Ahora Caigo, Batalla Naval: sin textos en español a la vista.
- No cubierto por el recorrido: lo de adentro del Duelo de Conocimiento (va en un iframe aparte) y etiquetas solo para lectores de pantalla (aria) que se ponen después de pintar (ej. ayuda de teclado de Gira y Encajá). Logos con texto en español: quedan (Gonzalo).
- sw v1167.

### 11/12/2026 — Control automático de idiomas
- `tests/idiomas.cjs` + workflow «Control de idiomas» (`.github/workflows/idiomas.yml`, corre en cada cambio de .js/index.html): abre todos los juegos en inglés y ruso, toca algunos botones y falla listando los textos visibles en español (o en inglés estando en ruso). Uso local: `node tests/idiomas.cjs [id ...]`. Nombres propios: lista PERMITIDOS. Excluidos: Duelo, Agarrame un huevo, Truco, Batalla Naval, Mahjong, Tele, Moon Tap.
- Primera corrida: 23 textos. Arreglados en inglés (i18n.js, `Object.assign(EN,…)` antes de MAPA): Palabras Cruzadas (página, siguiente, elegí una pista), Rosco (lema, tu palabra, escribí o pasá), Ahorcado («La casa»), Sopa (mis palabras), ¿Qué número soy? (ronda, jugador, preparar, modos), Rueda de Letras. En ruso (i18n-ru-extra.js v4): elegí una pista, página X de Y.
- Regla escrita arriba en «Regla de idiomas». (La tele en ruso se hizo después, ver abajo.)
- sw v1169.

### 11/12/2026 — La tele en ruso
- Bandera 🇷🇺 en la tele (tele.js, junto a 🇪🇸/🇺🇸): pasa por `GyaRuMenuSelect` (recarga con `?lang=ru`); estando en ruso, ES/EN también salen por ahí. El celular que se une hereda el idioma (`tele/index.html` ya tenía ruso y pasa `lang`).
- `#teleTV` y `#teleCel` se sumaron a las raíces del traductor ruso (i18n-ru-juegos.js); ahí, si falta el ruso, queda en inglés (nunca en español).
- Diccionario nuevo `i18n-ru-tele.js`: ~650 frases de la tele y de los celulares (menú, presentaciones de Giro, Rosco con apelaciones, Silabario, Frases, Sopa, Memoria, Rueda, Puzzle, Mímica, Quién soy, Tiro, Sapo, Penales, Truco, Reloj, Barril) + reglas con nombres («Juega Ana», «Sala X · Ana»…). El inglés de esas mismas frases se agregó en i18n.js (bloque «Tele y celulares conectados») + reglas en `PREFIJOS`.
- En ruso, "Archivo Black" no tiene cirílico: i18n-ru-tele.js agrega Rubik como respaldo en las reglas CSS (antes salía con letra de serifa).
- Queda pendiente: el CONTENIDO de los juegos de la tele (pistas del Rosco, frases, categorías, palabras de la sopa, etc.) sigue en español también en inglés; los juegos de la tele usan sus propios datos en español.
- Arreglo aparte: la ✕ del cartel de bienvenida de Tutti Frutti quedaba debajo de la ✕ de salir en el celular (fallaba el test «mobile» de CI) → el cartel deja lugar al encabezado (extensiones.css).
- sw v1170.

### 11/12/2026 — Pantalla de inicio en ruso (vitrina del perfil)
- Gonzalo vio español en la vitrina del alta (íconos de juegos): `logo-tutti-frutti-ru.svg` («А» + «СТОП!») y `logo-palabra-secreta-ru.svg` (СЛОВО/ЛАМПА/КОШКА). `paintVitrina()` en i18n-ru-menu.js (v7) cambia esos íconos, pone «Тутти Фрутти» y achica los nombres para que no se corten a la mitad («Секретн/ое», «Виселиц/а»).
- sw v1171.
- Después (sw v1172): «← Cambiar nombre» en ruso (i18n-ru-menu v8), el cartel de novedad del huevo (tele.js `#popTeleNov`) usa `logo-agarrame-un-huevo-ru.png` en ruso, y los carteles decorativos `.deco-mas-disfrutar` / `.deco-pequenos-desafios` (imágenes con letras en español) se ocultan en ruso.
- Imágenes guía en ruso para difusión (no van en el juego): «Как начать играть» (nombre, país, avatar) y «Где игра?» (flecha a «Лови яйцо!»). Se arman con capturas reales + HTML (scratchpad, `guia.cjs`).


### 11/12/2026 — Inicio en inglés sin español (sw v1173)
- Íconos nuevos `logo-tutti-frutti-en.svg` (STOP!) y `logo-palabra-secreta-en.svg` (WORDS/GUESS/HAPPY); también en las páginas `/en/`.
- Al final de `i18n.js` hay un localizador de imágenes (`window.gyaImgIdioma`): cambia esos logos (y el del huevo en ruso) según el idioma y vuelve a los originales en español; oculta `.deco-mas-disfrutar`/`.deco-pequenos-desafios` fuera del español.
- Frase del inicio en inglés completa («The Río de la Plata wheel and 20+ games…»).
- El logo «¡Agarrame un huevo!» no tiene versión en inglés (queda el original).

### 11/12/2026 — Auditoría del menú en ruso (sw v1174)
- Recorrido automático por todas las ventanas a las que se llega en ruso (menú, tienda, social, liga, cuenta, novedades, salas, ruleta, objetivos, logros, récords).
- Traducido lo que quedaba: novedades (si una novedad nueva no tiene traducción rusa se muestra la versión en inglés), sala con amigos, cuenta de Google, liga, lista de amigos vacía, aviso de nueva versión, regalo de la tienda, «Cerrar» de los ✕, descripción de Pee vs Poop.
- En ruso se oculta «Tu avance» del Ranking (es del mapa de la rueda).
- Ojo: en ruso «Играть с друзьями → Создать комнату» abre la sala de la rueda clásica, cuyas frases son en español. Gonzalo decidió dejarla visible (sw v1178) y se tradujeron los mensajes de espera/conexión de la sala (`#estado`).
- Las pantallas de la rueda (mapa, eventos, tutorial) no se ven desde el menú ruso y siguen en español.
- (sw v1176) `tests/idiomas.cjs` ahora también recorre el menú principal y sus ventanas (en ruso e inglés); `node tests/idiomas.cjs menu` revisa solo el menú. En inglés se tradujeron «Tu avance: mapa sin empezar» y el Pase de extensiones.

### 11/12/2026 — Ruso: «Jugar con amigos» solo para entrar (sw v1179)
- Gonzalo: en ruso queda el botón «Jugar con amigos» pero sin «Crear sala»; solo «Entrar con código» (si alguien les pasa una sala, entran por ahí). Se oculta `#bMenuCrearSala` en `paintPrincipal()` de `i18n-ru-menu.js`.
- En inglés se tradujeron los mensajes de la sala: buscando sala / Sala TV, invitando, esperando que acepte, conectado como.
- (sw v1181) En ruso, «Войти по коду» ya no abre la sala de la rueda: abre una ventana (`ruEntrarCodigo` en `i18n-ru-menu.js`) donde escriben el código y eligen el juego; entra con el link de invitación de siempre (`?tutti=COD` o `?duelo=<juego>&sala=COD`). Juegos: Tutti Frutti, Ahorcado, Palabra Secreta, Rosco, Silabario, Sopa Fugaz, Frases en Giro, Memoria en Giro, Rueda de Letras, Línea del tiempo, 100 Rioplatenses, Pee vs Poop.

### 11/12/2026 — Logos en inglés en las páginas /en/ (sw v1182)
- Las 17 páginas de `en/` usan `assets/logos-en/<juego>.webp` (también en og:image y datos estructurados). Sin versión en inglés todavía: Ahorcado, 100 Rioplatenses, Frases en Giro, Memoria en Giro, Rueda de Letras, Impostor, Puzzle, Memoria Guardián.

### 11/12/2026 — Nombres en inglés iguales a los logos (sw v1183)
- EN: «El Rosco» → «The Alphabet Wheel», «¡Agarrame un huevo!» → «Catch an Egg!», «Mímica rioplatense» → «Charades» (como dicen los logos de `assets/logos-en/`). RU tele: «Хватай яйцо» → «Лови яйцо» como el logo.
- Los 8 juegos sin logo en inglés (Ahorcado, 100 Rioplatenses, Frases en Giro, Memoria en Giro, Rueda de Letras, Impostor, Puzzle, Memoria Guardián) no llevan texto en español en el logo; su nombre ya estaba traducido.

### 11/12/2026 — Inglés con la misma plataforma que el ruso (sw v1184)
- Pedido de Gonzalo: en inglés el juego principal es Catch an Egg!, con la misma tienda y sala que el ruso.
- `window.GyaEggPlatform()` (en `i18n-ru-menu.js`) = ruso o inglés. Los comportamientos que antes miraban `GyaRuMenuActive()` ahora miran `GyaEggPlatform()`: botón principal → `agarrame-un-huevo.html?lang=en|ru`, tienda de monedas de mini-juegos (CSS `html.gya-egg`), regalo diario/energía, avatares, sin popups de la rueda al inicio, anuncios con premio, «Jugar con amigos» solo «Entrar con código» con la ventana de elegir juego.
- Textos en inglés de esa plataforma: `activarEgg()` y `EN_EGG` (se suman al diccionario con `window.gyaEnAgregar`).
- Pasar de inglés a español recarga la página (vuelve la rueda), salvo en pleno alta del perfil.
- El español no cambia: sigue con la rueda como juego principal.

### 11/12/2026 — Logos de Rueda de Letras, Frases en Giro y Memoria en Giro en inglés y ruso (sw v1201)
- Hechos de cero con HTML/SVG (fuente Rubik 900, mismo estilo amarillo con borde violeta): `logos-en/` y `logos-ru/` `{rueda-letras,frases-giro,memoria-giro}.webp` (LETTER WHEEL / КОЛЕСО БУКВ, SPINNING PHRASES / ФРАЗЫ ПО КРУГУ, SPINNING MEMORY / ИГРА НА ПАМЯТЬ). Mapeados en `i18n.js` (juego y menú); se quitó la regla que los ocultaba. «Intentos»→Tries.

### 11/12/2026 — Pee vs Poop: inicio nuevo (sw v1200)
- Pedido de Gonzalo: cambiar todo lo que no es el juego al estilo de los demás. `home()` de `batalla-naval-bano.html` ya no usa la imagen `inicio.png`/`inicio-vertical.png` (tenía textos en español dibujados): ahora es el popup violeta de siempre (#2A1A3C, borde dorado, reglas en filas, botón rosa «¡A jugar!», selector de dificultad, «Invitar a jugar») con fondo violeta.
- Logo nuevo hecho con HTML (fuente Rubik 900, mismo estilo amarillo con borde violeta): `assets/batalla-bano/logo-es.webp` (PEE VS POOP, sirve para español e inglés) y `logo-ru.webp` (ПИ-ПИ ПРОТИВ КАКАШЕК).
- Regla nueva traducida en `i18n-en-games.js` e `i18n-ru-games.js` (v=pee1200). El juego en sí no se tocó.

### 11/12/2026 — Logo de 100 Rioplatenses en inglés y ruso (sw v1199)
- `assets/logos-en/cien.webp` (100 NORTH AMERICANS SAY) y `assets/logos-ru/cien.webp` (100 РУССКИХ ГОВОРЯТ), de ChatGPT con fondo negro quitado; mapeados en `i18n.js` (juego y menú) y ya no se ocultan en inglés/ruso.

### 11/12/2026 — Logo de Impostor en inglés y ruso (sw v1198)
- `assets/logos-en/impostor.webp` (IMPOSTER) y `assets/logos-ru/impostor.webp` (САМОЗВАНЕЦ), hechos con ChatGPT; mapeados en `i18n.js` (logo del juego y del menú) y precargados en `sw.js`.

### 11/12/2026 — Logo Bomb en inglés retocado (sw v1197)
- `assets/logos-en/bomba-v2.webp`: se borró el reflejo naranja de abajo de la bomba (Gonzalo lo veía raro); `i18n.js` y `sw.js` apuntan al v2.

### 11/12/2026 — Logos rusos con fondo transparente + Puzzle y Pee vs Poop en inglés (sw v1196)
- Gonzalo pidió PNG transparente, sin recuadros ni redondeos: `logos-ru/{canta-la-cancion,mimica,quien-soy,rosco}-juego.webp` y `palabra-secreta-v2.webp` rehechos con recorte automático de fondo (rembg, modelo isnet-general-use). Bomba y Qué número soy usan el original (ya era transparente).
- Nuevo `i18n-en-games.js` (cargado en `puzzle.html` y `batalla-naval-bano.html`): traduce al inglés esas dos páginas sueltas, que antes solo tenían ruso.
- Pendiente: la portada de Pee vs Poop (`assets/batalla-bano/inicio.png`) trae «Volver», «Dificultad», la frase de las cacas y «JUGAR» dibujados en la imagen; hace falta versión en inglés y ruso (ChatGPT).

### 11/12/2026 — Más logos traducidos sin fondo + precarga en inglés/ruso (sw v1195)
- `i18n.js`: mapa de imágenes por idioma ampliado a los logos de bienvenida de Bomba, Canta la Canción, Mímica, Qué número soy, Quién soy, Sopa Fugaz y Puzzle (ruso). Versiones sin recuadro para usar dentro del juego: `logos-ru/{rosco-juego,canta-la-cancion-juego,mimica-juego,quien-soy-juego,palabra-secreta-v2}.webp` (se sacó el fondo blanco u oscuro de las esquinas).
- En inglés/ruso, al cargar la página se bajan de antemano todos los logos traducidos de ese idioma (antes tardaban unos segundos la primera vez). `sw.js` también los lista en `LOGOS_IDIOMA`.
- Faltan logos traducidos (Gonzalo los pide a ChatGPT): Impostor en ruso, 100 Rioplatenses, Rueda de Letras, Frases en Giro, Memoria en Giro (por ahora se ocultan en inglés/ruso).

### 11/12/2026 — Logos traducidos dentro de los juegos (sw v1193)
- `i18n.js`: el logo grande de adentro de Rosco, Silabario y Palabra Secreta (`assets/<juego>/logo.webp`) ahora usa la versión `logos-en`/`logos-ru`. Los logos de 100 Rioplatenses, Rueda de Letras, Frases en Giro y Memoria en Giro solo existen en español: en inglés y ruso se ocultan hasta tener los traducidos (pendiente: Gonzalo los pide a ChatGPT).
- Palabra Secreta en inglés: «va en ese lugar» y «no está» traducidos.

### 11/12/2026 — Rosco en inglés: botones Skip/Speak (sw v1192)
- `i18n.js`: se agregaron «Pasar»→Skip, «Hablar»→Speak, «Apagar»→Turn off (quedaban en español en el Rosco en inglés).

### 11/12/2026 — Tutti Frutti: Stop en inglés, letra centrada y bienvenida sin scroll (sw v1191)
- En inglés el nombre «Tutti Frutti» pasa a «Stop» en todas las traducciones de `i18n.js` y en la invitación de WhatsApp en inglés (`tutti-frutti.js`).
- Bienvenida (`extensiones.css`): la letra al azar va en el centro del círculo dorado (left 50.9%, top 21%), y el logo y el dibujo se achican según el alto de la pantalla (máx. 17dvh y 21dvh) para que el popup entre sin scroll, también en ruso y en celulares de 360×740. No se tocó el deslizado.

### 11/12/2026 — Logos de Ahorcado y Tutti Frutti en inglés y ruso (sw v1190)
- Qué se hizo: logos traducidos hechos con ChatGPT: `assets/logos-en/ahorcado.webp` (HANGMAN), `assets/logos-ru/ahorcado.webp` (ВИСЕЛИЦА), `assets/logos-en/tutti-stop.webp` (STOP: en inglés Tutti Frutti se llama STOP) y `assets/logos-ru/tutti-frutti-v2.webp` (ТУТТИ ФРУТТИ). Se agregaron al mapa de imágenes por idioma de `i18n.js` (`assets/ahorcado/logo.webp`, `assets/tutti/logo.webp`, `logo-ahorcado-rioplatense.svg`, `logo-tutti-frutti.svg`). En español no cambia nada.
- Archivos: i18n.js (v=vip1190), sw.js, index.html, agarrame-un-huevo.html, assets/logos-en, assets/logos-ru.

### 11/12/2026 — Logo de Agarrame un huevo centrado (sw v1189)
- Pedido de Gonzalo: en el menú de `agarrame-un-huevo.html` el logo estaba chico y pegado a la izquierda. Ahora va centrado y más grande (`#start #mainMenu h1.eggLogo img{margin:0 auto;width:min(100%,300px,36vh)}`), en ES, EN y RU.
- Ficha de Play (es-ES) actualizada por el puente (11/12, workflow `[subir-ficha]`, run 48864377827): 7 capturas nuevas con frase (inicio, Tutti Frutti, tele, Rosco, Ahorcado, huevo, puzzle de a dos) y descripción corta/completa pensadas para SEO (Tutti Frutti/Basta, Rosco, Ahorcado, juegos de palabras, previa, Android TV). Título sin cambios. Archivos en `chatgpt-claude-puente/google-play/ficha/`.
- Mismo día: título de la tienda cambiado a «Gira y Adivina: Tutti Frutti» y después **vuelto a «Gira y Adivina Rioplatense»** por pedido de Gonzalo (commit 7ae2d66, run 48876524679); fichas y nuevas fichas **es-419** (mismos textos) y **en-US** (título final «Gira y Adivina: Word Games», textos propios en inglés), workflow `[fichas-idiomas]` (run 48865612511). Las fichas nuevas usan por ahora las capturas en español de la ficha principal. La descripción aclara que se juega online contra personas reales (salas y Liga).
- Portada nueva (feature graphic 1024×500) subida a es-ES, es-419 (logo Girá y Adiviná + 8 juegos, «¡+20 juegos con amigos y en la tele!») y en-US (logo Catch an Egg! + logos en inglés), workflow `[portadas]` (run 48871741546). Países: disponible en 177 países + «resto del mundo» (incluye UY, AR, US, BR, ES, MX). Categoría y etiquetas de la tienda no se pueden cambiar por API: las cambia Gonzalo a mano.

### 11/12/2026 — Pase VIP (sw v1188)
- Pedido de Gonzalo: el «Pase de extensiones» pasa a llamarse **Pase VIP** (mensual US$ 2,99 · anual US$ 14,99; SKUs `pase_extensiones` y `pase_extensiones_anual`, sin cambios). Descripción en las dos: «Todos los mini-juegos sin perder vidas ⚡ + sin publicidad».
- Ahora el pase también saca la publicidad: `gya-ads-live.js` (`eligible`) y `egg-premium.js` (`noAds`) miran `meta.paseExtHasta`.
- Se ocultó de la tienda «Sin publicidad · US$ 2,99 de por vida» (CSS `#capaTienda .tn-item:has([data-producto="sin_publicidad"])`); el que ya lo compró lo conserva.
- Traducido en ruso («VIP-пропуск») e inglés («VIP pass»). En Play Console ya se renombró (11/12, workflow `google-play-api.yml` del puente con `[pase-vip]`): «Pase VIP · mensual» / «Pase VIP · anual», solo listado es-ES; precios y planes sin tocar.

### 11/12/2026 — Tienda RU/EN: avatares, marcos y pase (sw v1187)
- Pedido de Gonzalo: en la plataforma del huevo (ruso e inglés, `html.gya-egg`) la tienda ocultaba avatares premium, marcos y el pase de extensiones. Ahora se muestran (se sacaron esos selectores del CSS de `html.gya-egg`).
- El pase se llama «Пропуск мини-игр» / «Mini-games pass» (31 y 366 días; quita la energía ⚡ de las mini-juegos). «Sin publicidad» sigue siendo de por vida (no hay versión mensual/anual).
- Traducciones nuevas: botones «КУПИТЬ/BUY», «EQUIP», nombres y descripciones de marcos y avatares en inglés (`i18n.js`), textos del pase en ruso (`i18n-ru-menu.js`).

### 11/12/2026 — Anuncio del Rosco: respuesta con un toque (sw v1186)
- `rosco-promo.html`: de 355 que llegaban solo 25 probaban (había que escribir «ZORRO» con el teclado). Ahora hay 3 botones grandes (ZAPALLO · ZORRO · ZORZAL); el incorrecto se tacha y se puede volver a probar.
- Arriba aparece Doña Rosa con un globo «¡Ayudame con la última letra!». Todo entra sin scroll (probado en 360×560, 360×640 y 412×780).
- El embudo (llegó/jugó/ganó/registro) y el registro rápido siguen igual.

### 11/12/2026 — Agarrame un huevo: sin el verde viejo al abrir (sw v1185)
- El estilo violeta del menú estaba al final de `agarrame-un-huevo.html` (después de scripts pesados); en celulares lentos se veía primero el menú verde viejo. Se movieron esos `<style>` al `<head>`. La versión verde no va más.
- En inglés ahora hay pantalla «Loading game…» (como «Загрузка игры…» en ruso) hasta traducir, así no se ve el español.
- El localizador de imágenes de `i18n.js` también reconoce `?lang=ru` (antes, sin `gya_menu_ru`, volvía al logo en español).
- La página del huevo usaba versiones viejas de `i18n.js`, `gya-ads-live.js` e `international-campaign.js`; quedaron iguales que en `index.html`.


### 16/12/2026 — Caché del menú unificada (sw v1321)
- Pedido: el mismo Android mostró a las 08:37 Social sin avance y a las 08:40 con avance e infinito; reapareció el aviso de actualización. El código actual conserva el botón y desactiva el aviso. Se corrigió la posibilidad de reutilizar copias de menú distintas por URL: una clave canónica, revisión mínima del worker, no retroceder ante respuestas tardías y activación solo con menú válido. Se conserva el límite de 3 s únicamente para respaldo validado y la caché de recursos; no se toca el perfil, anuncios, datos ni Play Console. La revisión de la web y el diagnóstico coinciden con el identificador completo de caché. Prueba de regresión: `node tests/menu-cache.cjs`. La prueba en Android real sigue siendo necesaria.
