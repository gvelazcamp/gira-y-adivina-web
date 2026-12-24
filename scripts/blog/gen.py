# Genera /blog/ (24/12/2026). Correr: python3 scripts/blog/gen.py
import os,re,html,sys
sys.path.insert(0,os.path.dirname(__file__));from articulos import NUEVOS
from articulos_juegos import JUEGOS
from articulos_latam import LATAM
from secciones_texto import INTRO
from articulos_juegos3 import JUEGOS3
from galeria import G
NUEVOS=JUEGOS3+JUEGOS+NUEVOS+LATAM
R=os.path.join(os.path.dirname(__file__),'..','..')
SEC=[
("novedades","Juegos nuevos","Los últimos juegos que sumamos a Girá y Adiviná: su historia, sus reglas y cómo se juegan.","/logo-pool.svg","/juegos/juegos-en-la-tele.html"),
("truco","Truco","Reglas, cantos, vocabulario y secretos del truco uruguayo y argentino.","/assets/truco-tv/boliche.webp","/?ext=truco-uruguayo"),
("palabras-cruzadas","Palabras cruzadas","Trucos para resolver crucigramas y grillas sin trancarse.","/assets/palabras-cruzadas/logo-v2.webp","/?ext=palabras-cruzadas"),
("rosco-y-ahorcado","Rosco y Ahorcado","Estrategias, letras clave y cómo practicar vocabulario jugando.","/logo-rosco-rioplatense.svg","/?ext=rosco-rioplatense"),
("previa","Juegos de previa","Impostor Trivia, Impostor, Mímica y Quién soy: reglas e ideas para jugar en grupo.","/assets/impostor/logo-trivia.webp","/?ext=impostor-trivia"),
("cultura","Cultura rioplatense","Lunfardo, mate, candombe y las costumbres de las dos orillas.","/assets/logo.webp","/juegos/"),
("latam","Cultura latinoamericana","Palabras, comidas, fiestas y costumbres de toda la región, y cómo el juego se adaptó a ellas.","/assets/cien/logo-lat.webp","/?ext=cien-rioplatenses"),
("familia","Juegos en familia","Juegos para chicos, fiestas y sobremesas con grandes y chicos.","/assets/quien-soy/icono.webp","/tv"),
]
VIEJAS=[ # notas ya publicadas: quedan en /notas/ (sus URLs ya están en Google)
("truco","/notas/truco-uruguayo-historia-y-reglas.html","Truco uruguayo: historia, reglas y diferencias con el argentino","Cómo se juega el truco uruguayo, qué son la muestra y las piezas, cómo funciona la flor."),
("rosco-y-ahorcado","/notas/como-ganar-al-ahorcado.html","Cómo ganar al ahorcado: las letras más frecuentes del español","Qué letras probar primero, cómo leer la palabra y errores comunes."),
("previa","/notas/juegos-para-la-previa-con-un-celular.html","10 juegos para la previa que se juegan con un solo celular","Impostor, mímica, quién soy y más ideas para una reunión de amigos."),
("previa","/notas/tutti-frutti-basta-stop-como-se-juega.html","Tutti Frutti, Basta o Stop: cómo se juega y consejos para ganar","Categorías, puntaje y trucos para no quedarte en blanco."),
("cultura","/notas/palabras-del-lunfardo-rioplatense.html","25 palabras del lunfardo rioplatense y de dónde vienen","Laburo, guita, bondi, fiaca, gurí, quilombo: su origen."),
("cultura","/notas/el-mate-y-sus-codigos.html","El mate: costumbres y códigos de la ronda rioplatense","Quién ceba, cuándo se dice gracias y otras reglas no escritas."),
("cultura","/notas/candombe-y-carnaval-uruguayo.html","Candombe y carnaval uruguayo: tambores, llamadas y murgas","Qué es el candombe, sus tambores, las Llamadas y las murgas."),
("familia","/notas/juegos-de-palabras-para-chicos.html","Juegos de palabras para chicos: por qué ayudan a aprender","Beneficios de los juegos de palabras para niños y adolescentes."),
]
E=html.escape
def items():
    out=[]
    for a in NUEVOS:out.append((a['seccion'],'/blog/'+a['slug']+'.html',a['titulo'],a['resumen'],a['fecha']))
    for s,u,t,r in VIEJAS:out.append((s,u,t,r,''))
    return out
CSS="""body{margin:0;background:#160B24;color:#F6EFE2;font:17px/1.6 system-ui,sans-serif}a{color:#F5B301}
header.bar{background:#1f1032;border-bottom:1px solid #F5B30133}header.bar div{max-width:1040px;margin:0 auto;padding:10px 16px;display:flex;align-items:center;gap:12px;flex-wrap:wrap}
header.bar img{height:44px}header.bar nav{margin-left:auto;display:flex;gap:14px;flex-wrap:wrap}header.bar nav a{text-decoration:none;font-weight:700;font-size:15px;color:#F6EFE2}header.bar nav a.on{color:#F5B301}
main{max-width:1040px;margin:0 auto;padding:18px 16px 40px}.hero{padding:26px 0 8px;text-align:center}.hero .sub{max-width:640px;margin:0 auto 10px}h1{color:#F5B301;font-size:clamp(28px,6vw,44px);line-height:1.15;margin:6px 0 8px}
.sub{color:#d7c8e5;font-size:19px;margin:0 0 10px}h2{color:#ffd86b;font-size:23px;margin:30px 0 10px}h3{font-size:19px;margin:18px 0 4px}
.secs{display:grid;grid-template-columns:repeat(4,1fr);gap:10px;margin:16px auto;max-width:920px}.secs a{white-space:nowrap;display:flex;align-items:center;justify-content:center;gap:7px;background:#2a1a3c;border:1px solid #F5B30155;border-radius:14px;padding:9px 14px;text-decoration:none;font-weight:700;font-size:15px}
.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(290px,1fr));gap:14px}
.card{background:#22132f;border:1px solid #ffffff14;border-radius:16px;padding:16px;text-decoration:none;color:#F6EFE2;display:flex;flex-direction:column;gap:6px;transition:transform .15s}
.card:hover{transform:translateY(-2px);border-color:#F5B30188}.card .tag{font-size:13px;color:#F5B301;font-weight:800;text-transform:uppercase;letter-spacing:.04em}
.card b{font-size:18px;line-height:1.3}.card span{color:#cbbfd8;font-size:15px}.nuevo{background:#E5197C;color:#fff;border-radius:6px;padding:1px 6px;font-size:12px;margin-left:6px}
.sec{display:flex;align-items:center;gap:14px;margin-top:34px}.sec img{width:64px;height:64px;object-fit:contain;border-radius:12px;background:#2a1a3c;padding:6px}.intro-sec{margin-top:26px;background:#1c1029;border:1px solid #ffffff14;border-radius:16px;padding:6px 18px 10px}.intro-sec h2{margin-top:14px}.intro-sec p{color:#e4dcef;line-height:1.65}
.gal-mini{display:grid;grid-template-columns:repeat(4,1fr);gap:12px;margin:14px 0 6px}.gal-mini a{text-decoration:none;color:#F6EFE2;font-weight:700;font-size:14px;text-align:center}.gal-mini img{width:100%;height:auto;aspect-ratio:400/757;object-fit:cover;border-radius:14px;border:2px solid #F5B30155;display:block;margin-bottom:6px}.gal-mas{text-align:center;font-weight:800;margin:10px 0 0}.gal-mas a{color:#F5B301}
.gal{display:grid;grid-template-columns:repeat(auto-fill,minmax(230px,1fr));gap:16px;margin-top:18px}.gal-it{margin:0;background:#22132f;border:1px solid #ffffff14;border-radius:16px;padding:10px;display:flex;flex-direction:column}.gal-it img{width:100%;height:auto;aspect-ratio:400/757;object-fit:cover;border-radius:12px;display:block}.gal-it figcaption{display:flex;flex-direction:column;gap:4px;margin-top:10px;flex:1}.gal-it b{color:#F5B301;font-size:17px}.gal-it span{color:#cbbfd8;font-size:14px;line-height:1.45;flex:1}.gal-it .jn-bot{margin-top:8px}
@media(max-width:700px){.gal-mini{grid-template-columns:1fr 1fr}.gal{grid-template-columns:1fr 1fr;gap:10px}.gal-it{padding:7px}.gal-it b{font-size:15px}.gal-it span{font-size:13px}.gal-it .jn-bot{flex-direction:column}}
.nj-sec{margin-top:50px;padding-top:30px;position:relative}.nj-sec:before{content:"";position:absolute;top:0;left:50%;transform:translateX(-50%);width:min(320px,70%);height:3px;border-radius:3px;background:linear-gradient(90deg,transparent,#E5197C 20%,#E5197C 80%,transparent)}.sec-ico{flex:none;width:76px;height:76px;display:flex;align-items:center;justify-content:center;font-size:40px;border-radius:12px;background:#2a1a3c;box-sizing:border-box}.sec h2{margin:0}.sec p{margin:2px 0 0;color:#cbbfd8;font-size:15px}
.card.jn img{width:100%;height:120px;object-fit:contain;background:#160B24;border-radius:12px;padding:8px;box-sizing:border-box}
.jng{grid-template-columns:repeat(auto-fit,minmax(220px,1fr))}@media(min-width:1000px){.jng{grid-template-columns:repeat(4,1fr)}}@media(max-width:700px){.jng{grid-template-columns:1fr 1fr;gap:10px}.jng .card{padding:10px;text-align:center}.jng .card img{height:90px}.jng .card span:not(.tag){display:none}.jng .card b{font-size:15px}.jng .tag{font-size:12px}h2{text-align:center}.sec{text-align:left}.sec h2{text-align:left}}
.datos{display:grid;grid-template-columns:repeat(4,1fr);gap:10px;margin:18px 0 4px}.datos a{background:#22132f;border:1px solid #F5B30155;border-radius:14px;padding:12px 6px;text-align:center;text-decoration:none}.datos b{display:block;font-size:26px;color:#F5B301;line-height:1.1}.datos span{font-size:13px;color:#cbbfd8}.datos-mas{text-align:center;margin:6px 0 0;font-weight:700}@media(max-width:700px){.datos{grid-template-columns:repeat(2,1fr)}}
.jn-art{text-decoration:none;color:#F6EFE2;display:flex;flex-direction:column;gap:6px}.jn-art .res{color:#cbbfd8;font-size:15px}.jn-bot{display:flex;gap:8px;margin-top:auto;padding-top:8px}.jn-bot a{flex:1;text-align:center;padding:9px 6px;border-radius:10px;font-weight:800;text-decoration:none;font-size:15px}.bj{background:#E5197C;color:#fff!important}.bl{border:1px solid #F5B30188;color:#F5B301}.jn-bot.sec-bot{margin-top:12px;padding-top:0}.jn-bot.sec-bot a{padding:11px 6px}@media(max-width:700px){.jng .jn-art .res{display:none}.jng .jn-bot{flex-direction:column;gap:6px}}
.lider{text-align:center;margin:40px auto 10px;max-width:620px;background:linear-gradient(180deg,#2a1640,#1c1029);border:2px solid #F5B301;border-radius:20px;padding:22px 18px}.lider h2{margin:0 0 10px;text-align:center}.lider img{width:150px;height:150px;object-fit:contain;display:block;margin:0 auto}.lider h3{color:#F6EFE2;margin:10px 0 6px;font-size:22px}.lider p{color:#cbbfd8;margin:0 0 6px}.lider .jn-bot{flex-direction:row}
.vid-art{max-width:340px;margin:6px auto 22px}.vid-art img{width:100%;height:auto;border-radius:18px;display:block;border:2px solid #F5B30166}
.vid-art.ancho{max-width:100%}
.vid-art.chico{max-width:200px}.vid-art.chico img{border:0}
@media(max-width:900px){.secs{grid-template-columns:1fr 1fr;gap:8px;max-width:560px}}@media(max-width:700px){.secs{display:grid;grid-template-columns:1fr 1fr;gap:8px}.secs a{font-size:clamp(13px,3.7vw,15px);padding:10px 4px 10px 10px;gap:6px;justify-content:flex-start}.secs a:last-child:nth-child(odd){grid-column:1/-1;justify-content:center}}
.secs i{font-style:normal;font-size:18px;line-height:1}
.nj{text-align:center!important;margin-top:44px}.nj-sub{text-align:center;color:#cbbfd8;margin:-6px 0 8px}
.mas{display:inline-block;margin-top:10px;font-weight:700;text-decoration:none}
article{max-width:740px}article p,article li,article dd{font-size:18px}dl dt{font-weight:800;color:#ffd86b;margin-top:14px}dl dd{margin:2px 0 0}
.meta{color:#a998bd;font-size:14px}.migas{font-size:14px;color:#cbbfd8}.jugar{margin:30px 0;padding:18px;border-radius:16px;background:linear-gradient(135deg,#3a1452,#22132f);border:1px solid #F5B30155;display:flex;align-items:center;gap:14px;flex-wrap:wrap}
.jugar a{display:inline-block;padding:12px 22px;border-radius:12px;background:#E5197C;color:#fff;font-weight:800;text-decoration:none}
@media(max-width:700px){header.bar nav{display:none}}
.fin{max-width:640px;margin:50px auto 0;box-sizing:border-box;width:calc(100% - 32px);padding:26px 18px;text-align:center;background:linear-gradient(180deg,#2a1640,#1c1029);border:2px solid #F5B301;border-radius:22px}.fin img{width:96px;height:96px;object-fit:contain}.fin h2{margin:8px 0 4px;text-align:center}.fin p{color:#cbbfd8;margin:0 0 14px}.fin-bot{display:flex;gap:10px}.fin-bot a{flex:1;text-align:center;padding:12px 6px;border-radius:12px;font-weight:800;text-decoration:none;font-size:16px}
.sec2{text-align:center;margin:46px 0 4px;padding-top:26px;border-top:1px solid #F5B30133}.sec2-et{display:inline-block;font-size:12px;font-weight:800;letter-spacing:.14em;text-transform:uppercase;color:#E5197C;background:#E5197C1f;border:1px solid #E5197C55;border-radius:999px;padding:3px 12px}.sec2 h2{margin:10px 0 6px;text-align:center}.sec2 h2 a{color:#F5B301;text-decoration:none}.sec2 p{margin:0 auto;max-width:560px;color:#cbbfd8}
footer{max-width:1040px;margin:40px auto 0;padding:26px 16px 44px;text-align:center;color:#a998bd;border-top:1px solid #ffffff14}.pie-marca{display:flex;align-items:center;justify-content:center;gap:10px;margin-bottom:14px}.pie-marca img{width:40px;height:40px;object-fit:contain}.pie-marca b{color:#F5B301;font-size:20px}.pie-links{display:flex;flex-wrap:wrap;justify-content:center;gap:8px 18px;margin:0 auto 16px;max-width:820px}.pie-links a{color:#F6EFE2;text-decoration:none;font-weight:600;font-size:15px}.pie-links a:hover{color:#F5B301}.pie-copy{font-size:13px;margin:0;color:#8f80a6}
@media(max-width:700px){.pie-links{display:grid;grid-template-columns:1fr 1fr;gap:10px}.pie-links a{background:#22132f;border:1px solid #ffffff14;border-radius:10px;padding:9px 4px}}"""
def pagina(titulo,desc,url,cuerpo,activo=''):
        return f'''<!doctype html><html lang="es-UY"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="google-adsense-account" content="ca-pub-3661734143768014">
<title>{E(titulo)}</title><meta name="description" content="{E(desc)}"><link rel="canonical" href="https://girayadivina.com{url}">
<meta property="og:type" content="website"><meta property="og:url" content="https://girayadivina.com{url}"><meta property="og:title" content="{E(titulo)}"><meta property="og:description" content="{E(desc)}"><meta property="og:image" content="https://girayadivina.com/assets/compartir/og-girayadivina.jpg">
<link rel="icon" href="/icono-192.png"><meta name="theme-color" content="#160B24"><style>{CSS}</style></head><body>
<main>{cuerpo}</main>
<section class="fin"><img src="/assets/logo.webp" alt="Girá y Adiviná" width="96" height="96"><h2>¿Listo para jugar?</h2><p>Más de 30 juegos gratis: en el celular, en la compu y en la tele.</p><div class="fin-bot"><a class="bj" href="/">▶ Jugar ahora</a><a class="bl" href="https://play.google.com/store/apps/details?id=io.github.gvelazcamp.twa">📲 Bajar la app</a></div></section>
<footer><div class="pie-marca"><img src="/assets/logo.webp" alt="" width="40" height="40"><b>Girá y Adiviná</b></div><nav class="pie-links"><a href="/blog/">Inicio</a><a href="/juegos/">Juegos</a><a href="/sobre-nosotros.html">Sobre nosotros</a><a href="/contacto.html">Contacto</a><a href="/privacidad.html">Privacidad</a><a href="/terminos.html">Términos</a><a href="/politicas.html">Políticas</a><a href="https://www.instagram.com/gira_y_adivina/">Instagram</a></nav><p class="pie-copy">© 2026 Girá y Adiviná Rioplatense · Hecho en Uruguay 🇺🇾</p></footer></body></html>'''
LOGOS={'/blog/'+a['slug']+'.html':a['logo'] for a in JUEGOS};JNOM={'/blog/'+a['slug']+'.html':a['juego'][0] for a in JUEGOS};JURL={'/blog/'+a['slug']+'.html':a['juego'][1] for a in JUEGOS}
def card(s,u,t,r,f):
    n=dict((x[0],x[1]) for x in SEC)[s]
    if u in LOGOS:return f'<div class="card jn"><a class="jn-art" href="{u}"><img src="{LOGOS[u]}" alt="" loading="lazy"><span class="tag">{JNOM[u]}</span><b>{E(t)}</b><span class="res">{E(r)}</span></a><div class="jn-bot"><a class="bj" href="{u}">📖 Leer</a><a class="bl" href="{JURL[u]}">▶ Jugar</a></div></div>'
    return f'<a class="card" href="{u}"><span class="tag">{n}{"<i class=nuevo>Nuevo</i>" if f else ""}</span><b>{E(t)}</b><span>{E(r)}</span></a>'
def escribir(rel,txt):
    p=os.path.join(R,rel);os.makedirs(os.path.dirname(p),exist_ok=True);open(p,'w').write(txt)
IT=items()
# portada
c='<section class="hero"><h1>Girá y Adiviná</h1><p class="sub">Juegos de palabras, de previa y en la tele, con reglas, trucos y curiosidades del Río de la Plata y de toda Latinoamérica.</p>'
c+='<div class="secs">'+''.join(f'<a href="/blog/{s}/"><i>{dict(novedades="🆕",truco="🃏",**{"palabras-cruzadas":"✏️","rosco-y-ahorcado":"🔤"},previa="🎉",cultura="🧉",latam="🌎",familia="👨‍👩‍👧")[s]}</i>{dict(latam="Cultura latina",novedades="Juegos nuevos").get(s,n)}</a>' for s,n,*_ in SEC[1:]+SEC[:1])+'</div></section>'
c+='<div class="datos"><a href="/sobre-nosotros.html#en-numeros"><b>+1.600</b><span>jugadores</span></a><a href="/sobre-nosotros.html#en-numeros"><b>14</b><span>países</span></a><a href="/sobre-nosotros.html#en-numeros"><b>+30</b><span>juegos</span></a><a href="/sobre-nosotros.html#sabias-que"><b>3</b><span>idiomas</span></a></div><p class="datos-mas"><a href="/sobre-nosotros.html#sabias-que">¿Sabías que…? Conocé más sobre Girá y Adiviná →</a></p>'
c+='<h2>Juegos nuevos</h2><div class="grid jng">'+''.join(card(*i) for i in IT if i[0]=='novedades')+'</div>'
c+='<section class="gal-home"><h2 class="nj">📸 Así se ven nuestros juegos</h2><p class="nj-sub">Capturas reales de la pantalla de cada juego.</p><div class="gal-mini">'+''.join(f'<a href="/blog/galeria/"><img src="{x[0]}" alt="{E(x[1])}: {E(x[2])}" loading="lazy" width="400" height="757"><span>{E(x[1])}</span></a>' for x in G[:4])+'</div><p class="gal-mas"><a href="/blog/galeria/">Ver los '+str(len(G))+' juegos en imágenes →</a></p></section>'
c+='<h2 class="nj">🎮 Nuestros juegos</h2><p class="nj-sub">Reglas, trucos e historias de cada juego, con su botón para jugar.</p>'
for s,n,d,img,j in SEC[1:]:
    if s=='truco':continue  # 24/12 Gonzalo: «mucho de truco» — en el inicio ya está en Juegos nuevos (sigue su página /blog/truco/)
    l=[i for i in IT if i[0]==s]
    if s=='previa':l=[i for i in l if 'tutti' not in i[1]]  # 24/12 Gonzalo: Tutti Frutti ya está en «El juego líder», no repetirlo
    c+=(f'<h2 class="nj nj-sec">{dict(novedades="🆕",truco="🃏",**{"palabras-cruzadas":"✏️","rosco-y-ahorcado":"🔤"},previa="🎉",cultura="🧉",latam="🌎",familia="👨‍👩‍👧")[s]} {n}</h2><p class="nj-sub">{d}</p>' if s in ('previa','familia') else f'<div class="sec"><img src="{img}" alt=""><div><h2><a href="/blog/{s}/" style="color:inherit;text-decoration:none">{n}</a></h2><p>{d}</p></div></div>')+f'<div class="grid" style="margin-top:12px">'+''.join(card(*i) for i in l[:3])+'</div><div class="jn-bot sec-bot"><a class="bj" href="/blog/'+s+'/">📖 Más artículos</a><a class="bl" href="'+j+'">▶ Jugar</a></div>'
    if s=='previa':c+='<section class="lider"><h2>🏆 El juego líder</h2><img src="/assets/tutti/logo.webp" alt="Tutti Frutti"><h3>Tutti Frutti, Basta o Stop</h3><p>El juego de lápiz y papel que todos saben jugar: una letra al azar, una columna por categoría y el primero que termina grita «¡Basta!». Conocé su historia, cómo se llama en cada país, el puntaje y los mejores trucos para ganar.</p><div class="jn-bot"><a class="bj" href="/blog/historia-del-tutti-frutti.html">📖 Leer la historia</a><a class="bl" href="/?ext=tutti-frutti">▶ Jugar</a></div></section>'
escribir('blog/index.html',pagina('Girá y Adiviná: juegos de palabras y cultura rioplatense','Artículos sobre truco, palabras cruzadas, rosco, ahorcado, juegos de previa, juegos en familia y cultura del Río de la Plata.','/blog/',c))
# secciones
for s,n,d,img,j in SEC:
    l=[i for i in IT if i[0]==s]
    c=f'<nav class="migas"><a href="/blog/">Inicio</a> › {n}</nav><div class="sec">{('<span class="sec-ico">'+dict(novedades="🆕",truco="🃏",**{"palabras-cruzadas":"✏️","rosco-y-ahorcado":"🔤"},previa="🎉",cultura="🧉",latam="🌎",familia="👨‍👩‍👧")[s]+'</span>') if s in ('previa','familia') else f'<img src="{img}" alt="">'}<div><h1 style="margin:0">{n}</h1><p>{d}</p></div></div><div class="grid" style="margin-top:18px">'+''.join(card(*i) for i in l)+'</div>'
    c+='<section class="intro-sec">'+INTRO[s]+'</section>'
    c+=f'<div class="jugar"><b>¿Querés practicar?</b><a href="{j}">Jugar ahora</a></div>'
    escribir(f'blog/{s}/index.html',pagina(f'{n} | Girá y Adiviná',d,f'/blog/{s}/',c,s))
# galería (24/12/2026)
c='<nav class="migas"><a href="/blog/">Inicio</a> › Juegos en imágenes</nav><h1 class="nj" style="margin-top:14px">📸 Nuestros juegos en imágenes</h1><p class="nj-sub">Así se ven los juegos de Girá y Adiviná: capturas reales de la pantalla de inicio de cada uno.</p>'
c+='<section class="intro-sec"><p>Girá y Adiviná es una colección de más de 30 juegos gratis hechos en Uruguay: juegos de palabras como el Rosco, el Ahorcado o Palabra Secreta, juegos de previa para jugar en grupo con un solo celular, juegos de cartas y de mesa como el Truco y el Pool, y juegos para la tele en los que cada uno usa su celular como control. En esta página mostramos cómo se ve cada uno, con una explicación corta de cómo se juega.</p><p>Todos los juegos tienen su ficha con reglas, consejos y preguntas frecuentes, y muchos tienen un artículo en este blog con su historia. Se juegan en el navegador, en la app de Android o en la tele, y son aptos para todo público.</p></section>'
c+='<div class="gal">'+''.join(f'<figure class="gal-it"><img src="{x[0]}" alt="{E(x[1])} en Girá y Adiviná: {E(x[2])}" loading="lazy" width="400" height="757"><figcaption><b>{E(x[1])}</b><span>{E(x[2])}</span><div class="jn-bot"><a class="bj" href="{x[3]}">📖 Leer</a><a class="bl" href="{x[4]}">▶ Jugar</a></div></figcaption></figure>' for x in G)+'</div>'
escribir('blog/galeria/index.html',pagina('Nuestros juegos en imágenes | Girá y Adiviná','Capturas reales de los juegos de Girá y Adiviná: Ahorcado, Palabra Secreta, Rosco, Tutti Frutti, Puzzle, juegos de previa y juegos para la tele.','/blog/galeria/',c))
# artículos
for a in NUEVOS:
    n=dict((x[0],x[1]) for x in SEC)[a['seccion']];pal=len(re.sub('<[^>]+>',' ',a['html']).split());mins=max(3,round(pal/200))
    rel=[i for i in IT if i[0]==a['seccion'] and i[1]!='/blog/'+a['slug']+'.html'][:3] or [i for i in IT if i[1]!='/blog/'+a['slug']+'.html'][:3]
    jn,ju=a['juego']
    c=f'''<article><nav class="migas"><a href="/blog/">Inicio</a> › <a href="/blog/{a["seccion"]}/">{n}</a></nav><h1>{E(a["titulo"])}</h1>
<p class="meta">Equipo de Girá y Adiviná · {a["fecha"][8:10]}/{a["fecha"][5:7]}/{a["fecha"][:4]} · {mins} min de lectura</p>{a["html"]}
<div class="jugar"><b>Jugá {E(jn)} gratis</b><a href="{ju}">Jugar ahora</a></div></article>
<h2>Seguí leyendo</h2><div class="grid">'''+''.join(card(*i) for i in rel)+'</div>'
    escribir(f'blog/{a["slug"]}.html',pagina(a['titulo']+' | Girá y Adiviná',a['resumen'],f'/blog/{a["slug"]}.html',c,a['seccion']))
    print(a['slug'],pal,'palabras')
