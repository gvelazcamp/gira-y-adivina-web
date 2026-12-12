import re, os, json, html, subprocess, sys
R = "/home/user/gira-y-adivina-web"
exec(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), "contenido.py")).read())
FOOT_OLD = '<footer>© Girá y Adiviná Rioplatense · <a href="/privacidad.html">Privacidad</a> · <a href="/terminos.html">Términos</a></footer>'
FOOT = '<footer>© Girá y Adiviná Rioplatense · <a href="/juegos/">Juegos</a> · <a href="/diccionario/">Diccionario rioplatense</a> · <a href="/sobre-nosotros.html">Sobre nosotros</a> · <a href="/contacto.html">Contacto</a> · <a href="/privacidad.html">Privacidad</a> · <a href="/terminos.html">Términos</a></footer>'
MARK = "<!--contenido-ampliado-->"
e = html.escape

def bloque(slug):
    if slug in C:
        tips, ej, quien, faq = C[slug]
        name = re.search(r"<h1>([^<]*)", open(f"{R}/juegos/{slug}.html").read()).group(1)
    elif slug in GEN:
        name, desc, tips = GEN[slug]
        ej = (f"{name} es {desc}. Cada partida es corta, así que podés jugar unos minutos o encadenar varias rondas. "
              f"El puntaje se guarda para que intentes superar tu récord, y si jugás en grupo pueden turnarse y comparar quién llega más lejos.")
        quien = (f"{name} es para todas las edades. Funciona bien para jugar un rato solo, en familia o con amigos, y muchos de estos juegos se pueden jugar "
                 f"en la tele usando el celular como mando, sin consolas ni controles extra.")
        faq = [(f"¿{name} es gratis?", "Sí, se juega gratis desde el navegador o desde la app de Android de Girá y Adiviná."),
               ("¿Necesito instalar algo?", "No. Se juega en el navegador; la app de Android es opcional."),
               ("¿Se puede jugar en la tele?", "Sí, desde la <a href=\"/juegos/juegos-en-la-tele.html\">Sala TV</a>: la tele muestra el juego y cada uno usa su celular.")]
    else:
        return None
    h = [MARK, "<h2>Consejos para jugar mejor</h2><ul>"] + [f"<li>{t}</li>" for t in tips] + ["</ul>"]
    h += [f"<h2>Ejemplo de partida</h2><p>{ej}</p>", f"<h2>¿Para quién es?</h2><p>{quien}</p>", "<h2>Preguntas frecuentes</h2>"]
    for p, r in faq:
        h.append(f"<h3>{p}</h3><p>{r}</p>")
    h.append(MARK.replace("--c", "--fin-c"))
    return "\n".join(h) + "\n"

for f in sorted(os.listdir(f"{R}/juegos")):
    if not f.endswith(".html"): continue
    slug = f[:-5]; p = f"{R}/juegos/{f}"; s = open(p).read()
    s = re.sub(r"<!--contenido-ampliado-->.*?<!--fin-contenido-ampliado-->\n?", "", s, flags=re.S)
    b = bloque(slug)
    if b:
        for anchor in ["<h2>Gratis, en el celular y en la tele</h2>", "<h2>Más juegos</h2>", "<footer>"]:
            if anchor in s:
                s = s.replace(anchor, b + anchor, 1); break
        if "h3{" not in s:
            s = s.replace("</style>", "h3{color:#F6EFE2;font-size:18px;margin:16px 0 4px}ul li{margin:6px 0}</style>", 1)
    s = s.replace(FOOT_OLD, FOOT)
    open(p, "w").write(s)

# ---------- plantilla común ----------
STYLE = open(f"{R}/juegos/rosco.html").read()
STYLE = STYLE[STYLE.index("<style>"):STYLE.index("</style>") + 8].replace("</style>", "h3{color:#F6EFE2;font-size:18px;margin:16px 0 4px}ul li{margin:6px 0}dl dt{font-weight:800;color:#ffd86b;margin-top:14px}dl dd{margin:2px 0 0}.letras{display:flex;flex-wrap:wrap;gap:6px}.letras a{background:#2a1a3c;border:1px solid #F5B30144;border-radius:8px;padding:6px 10px;text-decoration:none;font-weight:800}.cat{color:#a998bd;font-size:14px}</style>")

def pagina(path, titulo, desc, h1, sub, cuerpo, migas):
    url = "https://girayadivina.com/" + path.replace("index.html", "")
    m = " › ".join(f'<a href="{u}">{t}</a>' if u else t for t, u in migas)
    doc = f"""<!doctype html><html lang="es-UY"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>{e(titulo)}</title>
<meta name="description" content="{e(desc)}"><link rel="canonical" href="{url}">
<meta property="og:type" content="website"><meta property="og:url" content="{url}"><meta property="og:title" content="{e(titulo)}"><meta property="og:description" content="{e(desc)}"><meta property="og:image" content="https://girayadivina.com/assets/compartir/og-girayadivina.jpg">
<link rel="icon" href="/icono-192.png"><meta name="theme-color" content="#160B24">
{STYLE}</head><body><main>
<nav class="migas">{m}</nav>
<h1>{e(h1)}</h1><p class="sub">{e(sub)}</p>
{cuerpo}
{FOOT}</main></body></html>"""
    os.makedirs(os.path.dirname(f"{R}/{path}"), exist_ok=True)
    open(f"{R}/{path}", "w").write(doc)

# ---------- diccionario ----------
src = open(f"{R}/rosco-rioplatense-datos.js").read()
js = subprocess.run(["node", "-e", "global.window={};" + src.replace("const ROSCO_DATOS", "global.ROSCO_DATOS") + ";console.log(JSON.stringify(ROSCO_DATOS))"], capture_output=True, text=True).stdout
datos = json.loads(js)
CATN = {"comida": "Comida", "costumbres": "Costumbres", "lunfardo": "Lunfardo", "carnaval": "Carnaval", "ciudades": "Lugares", "futbol": "Fútbol", "naturaleza": "Naturaleza", "historia": "Historia", "musica": "Música", "deporte": "Deporte"}
por = {}
vistos = set()
for r in datos:
    letra, pal, defi = r["letra"], r["palabra"], r["definicion"]
    cat = r.get("categoria") or ""
    k = pal.upper()
    if k in vistos: continue
    vistos.add(k)
    TIL = dict(l.split(" ",1) for l in open(os.path.join(os.path.dirname(os.path.abspath(__file__)),"tildes.txt")).read().strip().split("\n"))
    pal2 = TIL.get(k) or (pal.capitalize() if pal.isupper() else pal)
    por.setdefault(letra.upper(), []).append((pal2, defi, cat))
LETRAS = [l for l in "ABCDEFGHIJKLMNÑOPQRSTUVWXYZ" if l in por]
slugL = lambda l: "enie" if l == "Ñ" else l.lower()
nav = '<div class="letras">' + "".join(f'<a href="/diccionario/{slugL(l)}.html">{l}</a>' for l in LETRAS) + "</div>"
total = sum(len(v) for v in por.values())
intro = (f"<p>El Diccionario rioplatense de Girá y Adiviná reúne {total} palabras y expresiones que se usan en Uruguay y Argentina: comidas, costumbres, lunfardo, carnaval, fútbol, lugares y vida de campo. "
         "Cada definición fue escrita por nosotros para el juego <a href=\"/juegos/rosco.html\">El Rosco Rioplatense</a>, con un lenguaje simple, para que cualquiera pueda entenderla aunque no sea de acá.</p>"
         "<p>Sirve para aprender palabras del Río de la Plata, repasar antes de jugar al Rosco, preparar actividades en clase o simplemente descubrir de dónde vienen las expresiones que usamos todos los días. "
         "Elegí una letra para ver sus palabras.</p>")
pagina("diccionario/index.html", "Diccionario rioplatense: palabras de Uruguay y Argentina | Girá y Adiviná",
       f"Diccionario rioplatense con {total} palabras y expresiones de Uruguay y Argentina, con definiciones simples: comida, lunfardo, carnaval, costumbres y más.",
       "Diccionario rioplatense", "Palabras y expresiones de Uruguay y Argentina, de la A a la Z",
       intro + nav + "<h2>Cómo usar este diccionario</h2><p>Las palabras están ordenadas por la letra con la que empiezan o, en algunas letras difíciles como la Ñ o la X, por la letra que contienen, igual que en el Rosco. "
       "Junto a cada definición vas a ver de qué tema es. Si encontrás un error o querés sugerir una palabra, escribinos desde la página de <a href=\"/contacto.html\">contacto</a>.</p>"
       "<a class=\"cta\" href=\"/?ext=rosco-rioplatense\">▶ Jugar al Rosco con estas palabras</a>",
       [("Girá y Adiviná", "/"), ("Diccionario rioplatense", None)])
for i, l in enumerate(LETRAS):
    import unicodedata
    items = sorted(por[l], key=lambda x: unicodedata.normalize("NFD", x[0]).encode("ascii","ignore").lower())
    dl = "<dl>" + "".join(f"<dt>{e(p)}</dt><dd>{e(d)}" + (f' <span class="cat">· {CATN.get(c, c.capitalize())}</span>' if c else "") + "</dd>" for p, d, c in items) + "</dl>"
    prev = LETRAS[i - 1] if i else None; nxt = LETRAS[i + 1] if i + 1 < len(LETRAS) else None
    pn = "<p>" + (f'<a href="/diccionario/{slugL(prev)}.html">← Letra {prev}</a>' if prev else "") + (" · " if prev and nxt else "") + (f'<a href="/diccionario/{slugL(nxt)}.html">Letra {nxt} →</a>' if nxt else "") + "</p>"
    ejemplos = ", ".join(p for p, _, _ in items[:4])
    pagina(f"diccionario/{slugL(l)}.html", f"Palabras rioplatenses con {l}: {ejemplos} y más | Diccionario rioplatense",
           f"{len(items)} palabras rioplatenses con la letra {l} y su significado: {ejemplos} y otras palabras de Uruguay y Argentina.",
           f"Palabras rioplatenses con {l}", f"{len(items)} palabras y expresiones de Uruguay y Argentina",
           nav + dl + pn + "<a class=\"cta\" href=\"/?ext=rosco-rioplatense\">▶ Jugar al Rosco</a>",
           [("Girá y Adiviná", "/"), ("Diccionario rioplatense", "/diccionario/"), (f"Letra {l}", None)])

# ---------- sobre nosotros y contacto ----------
pagina("sobre-nosotros.html", "Sobre nosotros | Girá y Adiviná Rioplatense",
       "Quiénes hacemos Girá y Adiviná Rioplatense: juegos de palabras y de previa hechos en Uruguay, con el humor y las palabras del Río de la Plata.",
       "Sobre nosotros", "Juegos de palabras hechos en Uruguay",
       "<p>Girá y Adiviná Rioplatense es un proyecto independiente creado en Uruguay. Empezó como un juego de ruleta y frases para jugar en familia y fue creciendo hasta convertirse en una colección de más de 20 juegos de palabras, de preguntas y de previa, todos con el humor y el vocabulario del Río de la Plata.</p>"
       "<h2>Qué hacemos</h2><p>Diseñamos juegos que se pueden jugar gratis desde el navegador, en la app de Android y en la tele, usando el celular como mando. Escribimos nosotros mismos las definiciones, preguntas, frases y listas de palabras, pensando en cómo se habla en Uruguay y Argentina. También publicamos un <a href=\"/diccionario/\">Diccionario rioplatense</a> con esas palabras.</p>"
       "<h2>Por qué lo hacemos</h2><p>Queremos que jugar sea una excusa para juntarse: en una previa, en un cumpleaños, en la sobremesa o en una clase. Por eso muchos juegos son para grupos, se juegan con un solo celular o en la tele, y no hace falta crear cuentas complicadas para empezar.</p>"
       "<h2>Cómo mejoramos</h2><p>El juego se actualiza casi todos los días con nuevas palabras, niveles y juegos. Leemos las sugerencias de los jugadores y corregimos los errores que nos reportan. Si querés proponer una idea, escribinos desde la página de <a href=\"/contacto.html\">contacto</a>.</p>"
       "<h2>Dónde encontrarnos</h2><ul><li>En la web: <a href=\"/\">girayadivina.com</a></li><li>En Android: <a href=\"https://play.google.com/store/apps/details?id=io.github.gvelazcamp.twa\">Google Play</a></li><li>En Instagram: <a href=\"https://www.instagram.com/gira_y_adivina/\">@gira_y_adivina</a></li></ul>",
       [("Girá y Adiviná", "/"), ("Sobre nosotros", None)])
pagina("contacto.html", "Contacto | Girá y Adiviná Rioplatense",
       "Escribinos para sugerencias, errores, propuestas o consultas sobre Girá y Adiviná Rioplatense.",
       "Contacto", "Sugerencias, errores y consultas",
       "<p>¿Encontraste un error, tenés una idea para un juego nuevo o querés sugerir una palabra para el diccionario? Nos encanta recibir mensajes de los jugadores.</p>"
       "<h2>Cómo escribirnos</h2><ul><li>Por correo: <a href=\"mailto:gvelazcamp@gmail.com\">gvelazcamp@gmail.com</a></li><li>Por Instagram: <a href=\"https://www.instagram.com/gira_y_adivina/\">@gira_y_adivina</a></li><li>Desde Google Play, dejando una reseña en la <a href=\"https://play.google.com/store/apps/details?id=io.github.gvelazcamp.twa\">página de la app</a>.</li></ul>"
       "<h2>Qué incluir en tu mensaje</h2><p>Para ayudarte más rápido, contanos en qué juego pasó, qué estabas haciendo y, si podés, mandá una captura de pantalla. Si es sobre tu cuenta o tus datos, leé también nuestra <a href=\"/privacidad.html\">política de privacidad</a>.</p>"
       "<p>Respondemos todos los mensajes, normalmente en pocos días.</p>",
       [("Girá y Adiviná", "/"), ("Contacto", None)])

# ---------- sitemap ----------
sm = open(f"{R}/sitemap.xml").read()
nuevos = ["diccionario/"] + [f"diccionario/{slugL(l)}.html" for l in LETRAS] + ["sobre-nosotros.html", "contacto.html"]
add = "".join(f"  <url><loc>https://girayadivina.com/{u}</loc><lastmod>2026-12-12</lastmod></url>\n" for u in nuevos if f"/{u}<" not in sm)
sm = sm.replace("</urlset>", add + "</urlset>")
sm = re.sub(r"(juegos/[^<]*</loc><lastmod>)[^<]*", r"\g<1>2026-12-12", sm)
open(f"{R}/sitemap.xml", "w").write(sm)
print("letras", len(LETRAS), "palabras", total)
