# Cabecera común del sitio web (24/12/2026, Gonzalo: «arriba Girá y Adiviná, con Inicio, Juegos, Políticas»).
# Se inserta (o reemplaza) entre <!--gw-cab--> y <!--/gw-cab--> en las páginas estáticas. Correr después de gen.py.
import os,re,glob
R=os.path.join(os.path.dirname(__file__),'..','..');os.chdir(R)
LINKS=[("Inicio","/blog/"),("Juegos","/juegos/"),("Sobre nosotros","/sobre-nosotros.html"),("Contacto","/contacto.html"),("Políticas","/politicas.html")]
def cab(actual):
    nav=''.join(f'<a href="{u}"{" class=on" if u==actual else ""}>{n}</a>' for n,u in LINKS)
    return ('<!--gw-cab--><style>.gw-cab{position:relative;width:100vw;margin-left:calc(50% - 50vw);background:#1f1032;border-bottom:1px solid #F5B30133;font-family:system-ui,sans-serif;box-sizing:border-box}'
    '.gw-cab>div{max-width:1040px;margin:0 auto;padding:10px 16px;display:flex;align-items:center;gap:10px 18px;flex-wrap:wrap}'
    '.gw-logo{display:flex;align-items:center;gap:10px;text-decoration:none;color:#F5B301!important;font-weight:900;font-size:21px;line-height:1}.gw-logo img{height:42px;width:auto}'
    '.gw-nav{display:flex;gap:4px 16px;flex-wrap:wrap;margin-left:auto}.gw-nav a{color:#F6EFE2!important;text-decoration:none;font-weight:700;font-size:15px}.gw-nav a.on{color:#F5B301!important}'
    '.gw-jugar{background:#E5197C;color:#fff!important;text-decoration:none;font-weight:800;border-radius:10px;padding:8px 14px;font-size:15px}'
    '@media(max-width:700px){.gw-nav{order:3;width:100%;margin:0;gap:4px 8px;justify-content:space-between}.gw-jugar{margin-left:auto}.gw-nav a{font-size:14px}}</style>'
    f'<header class="gw-cab"><div><a class="gw-logo" href="/blog/"><img src="/assets/logo-chico.webp" alt="">Girá y Adiviná</a><nav class="gw-nav">{nav}</nav><a class="gw-jugar" href="/">▶ Jugar</a></div></header><!--/gw-cab-->')
fs=glob.glob('blog/**/*.html',recursive=True)+glob.glob('juegos/*.html')+glob.glob('notas/*.html')+['sobre-nosotros.html','contacto.html','privacidad.html','terminos.html','politicas.html']
for f in fs:
    s=open(f).read()
    act='/blog/' if f.startswith('blog/') else '/juegos/' if f.startswith('juegos/') else '/'+f if f in('sobre-nosotros.html','contacto.html') else '/politicas.html' if f in ('privacidad.html','terminos.html','politicas.html') else ''
    c=cab(act)
    if '<!--gw-cab-->' in s:s=re.sub(r'<!--gw-cab-->.*?<!--/gw-cab-->',lambda m:c,s,flags=re.S)
    else:s=re.sub(r'(<body[^>]*>)',lambda m:m.group(1)+c,s,count=1)
    s=s.replace('<a href="/terminos.html">Términos</a></footer>','<a href="/terminos.html">Términos</a> · <a href="/politicas.html">Políticas</a></footer>') if '/politicas.html">Políticas</a></footer>' not in s else s
    open(f,'w').write(s)
print(len(fs),'páginas')
