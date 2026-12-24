import random,math
random.seed(7)
W,H=941,1672
o=[]
# estrellas
for i in range(170):
    x,y=random.uniform(0,W),random.uniform(0,1050);r=random.choice([0.8,1,1.2,1.6,2.2]);a=random.uniform(.35,1)
    o.append(f'<circle cx="{x:.0f}" cy="{y:.0f}" r="{r}" fill="#fff" opacity="{a:.2f}"/>')
for i in range(9):
    x,y=random.uniform(40,W-40),random.uniform(60,900);s=random.uniform(7,13)
    o.append(f'<path d="M{x},{y-s}L{x+s*.25},{y-s*.25}L{x+s},{y}L{x+s*.25},{y+s*.25}L{x},{y+s}L{x-s*.25},{y+s*.25}L{x-s},{y}L{x-s*.25},{y-s*.25}Z" fill="#FFE9A8" opacity=".9" filter="url(#gl)"/>')
STARS=''.join(o)
# ventanas iluminadas
def ventanas(x0,x1,y0,y1,dx=14,dy=18,p=.45):
    s=[]
    x=x0
    while x<x1-6:
        y=y0
        while y<y1-8:
            if random.random()<p:s.append(f'<rect x="{x:.0f}" y="{y:.0f}" width="5" height="8" fill="#FFD36B" opacity="{random.uniform(.5,.95):.2f}"/>')
            y+=dy
        x+=dx
    return ''.join(s)
B=1395 # base del skyline
sky=[]
# Catedral de San Basilio (izquierda)
def cupula(x,base,w,h,col,ray=None):
    s=f'<path d="M{x-w/2},{base} Q{x-w*0.95},{base-h*0.55} {x},{base-h} Q{x+w*0.95},{base-h*0.55} {x+w/2},{base} Z" fill="{col}"/>'
    if ray:
        for k in range(-2,3):
            s+=f'<path d="M{x+k*w*0.18},{base} Q{x+k*w*0.32},{base-h*0.55} {x},{base-h}" stroke="{ray}" stroke-width="5" fill="none" opacity=".8"/>'
    s+=f'<line x1="{x}" y1="{base-h}" x2="{x}" y2="{base-h-26}" stroke="#E8B94A" stroke-width="3"/><path d="M{x-7},{base-h-16} h14 M{x-5},{base-h-22} h10" stroke="#E8B94A" stroke-width="2"/>'
    return s
sx=40
sky.append(f'<path d="M{sx},{B} V{B-120} H{sx+300} V{B} Z" fill="#2A1650"/>'+ventanas(sx+8,sx+292,B-110,B-10,18,22,.35))
for (x,bw,top,w,h,col,ray) in [(sx+60,46,B-200,62,70,'#2E9C8F','#F2E3B3'),(sx+250,46,B-205,62,72,'#C8463F','#F6E7C9'),(sx+110,40,B-270,56,62,'#D99A2B','#7A2E2E'),(sx+200,40,B-275,56,64,'#3E7D3B','#E8C15A')]:
    sky.append(f'<rect x="{x-bw/2}" y="{top}" width="{bw}" height="{B-120-top+2}" fill="#2B1656"/>'+ventanas(x-bw/2+6,x+bw/2-4,top+10,B-125,12,20,.35))
    sky.append(cupula(x,top,w,h,col,ray))
cx2=sx+155
sky.append(f'<path d="M{cx2-26},{B-120} V{B-300} L{cx2},{B-470} L{cx2+26},{B-300} V{B-120} Z" fill="#2E1858"/>'+ventanas(cx2-18,cx2+20,B-290,B-130,12,22,.4))
sky.append(cupula(cx2,B-468,30,40,'#E8B94A'))
# Muralla del Kremlin
kx0,kx1=330,720
mur=f'M{kx0},{B} V{B-95}'
x=kx0
while x<kx1:
    mur+=f' h6 v-18 l7,8 l7,-8 v18 h6'
    x+=26
mur+=f' V{B} Z'
sky.append(f'<path d="{mur}" fill="#4A1A3A"/>')
# Torre Spásskaya con estrella roja
tx=455
sky.append(f'<path d="M{tx},{B} V{B-195} H{tx+90} V{B} Z" fill="#5A1F3F"/>'+ventanas(tx+10,tx+82,B-185,B-110,16,24,.3))
sky.append(f'<path d="M{tx+8},{B-195} V{B-265} H{tx+82} V{B-195} Z" fill="#651F44"/>')
sky.append(f'<circle cx="{tx+45}" cy="{B-230}" r="24" fill="#FFE7A0" filter="url(#gl)"/><circle cx="{tx+45}" cy="{B-230}" r="24" fill="none" stroke="#7A5A1E" stroke-width="3"/><line x1="{tx+45}" y1="{B-230}" x2="{tx+45}" y2="{B-246}" stroke="#4A3210" stroke-width="3"/><line x1="{tx+45}" y1="{B-230}" x2="{tx+57}" y2="{B-226}" stroke="#4A3210" stroke-width="3"/>')
sky.append(f'<path d="M{tx+18},{B-265} V{B-295} H{tx+72} V{B-265} Z" fill="#5A1F3F"/><path d="M{tx+18},{B-295} L{tx+45},{B-360} L{tx+72},{B-295} Z" fill="#3E7D3B"/>')
st=[];import math as _m
for k in range(10):
    r=20 if k%2==0 else 8;a=-_m.pi/2+k*_m.pi/5;st.append(f'{tx+45+r*_m.cos(a):.1f},{B-380+r*_m.sin(a):.1f}')
sky.append(f'<line x1="{tx+45}" y1="{B-360}" x2="{tx+45}" y2="{B-372}" stroke="#E8B94A" stroke-width="3"/><polygon points="{" ".join(st)}" fill="#FF2E3F" filter="url(#gl)"/>')
# Edificio estalinista (Universidad de Moscú) a la derecha
ux=700
sky.append(f'<path d="M{ux-60},{B} V{B-170} H{ux-30} V{B-230} H{ux} V{B-330} H{ux+20} V{B-390} H{ux+30} L{ux+40},{B-470} L{ux+50},{B-390} H{ux+60} V{B-330} H{ux+80} V{B-230} H{ux+110} V{B-170} H{ux+140} V{B} Z" fill="#1E0F3E"/>'+ventanas(ux-52,ux+132,B-160,B-10,14,18,.45)+ventanas(ux+4,ux+76,B-320,B-170,12,18,.5))
sky.append(f'<line x1="{ux+40}" y1="{B-470}" x2="{ux+40}" y2="{B-500}" stroke="#E8B94A" stroke-width="3"/>')
# Torre Ostankino
ox=890
sky.append(f'<path d="M{ox-34},{B} L{ox-6},{B-330} L{ox-5},{B-560} L{ox},{B-640} L{ox+5},{B-560} L{ox+6},{B-330} L{ox+34},{B} Z" fill="#26134D"/><rect x="{ox-16}" y="{B-420}" width="32" height="14" rx="4" fill="#26134D"/><circle cx="{ox}" cy="{B-412}" r="3" fill="#FFD36B"/><circle cx="{ox}" cy="{B-640}" r="4" fill="#FF4D5E" filter="url(#gl)"/>')
SKY=''.join(sky)
# reflejos en el agua
ref=''.join(f'<rect x="{random.uniform(0,W):.0f}" y="{random.uniform(B+12,B+150):.0f}" width="{random.uniform(20,90):.0f}" height="3" rx="1.5" fill="#FFD36B" opacity="{random.uniform(.15,.5):.2f}"/>' for _ in range(60))
# fichas de letras flotando
tiles=''
for ch,x,y,r,s in [('С',85,640,-14,76),('Л',860,560,12,68),('О',95,860,10,62),('В',860,800,-10,64),('А',350,1060,-6,56)]:
    tiles+=f'<g transform="translate({x},{y}) rotate({r})" filter="url(#sh)"><rect x="{-s/2}" y="{-s/2}" width="{s}" height="{s}" rx="{s*.16}" fill="url(#tile)" stroke="#E2A93B" stroke-width="3"/><text x="0" y="{s*.2}" text-anchor="middle" font-family="Russo One,Archivo Black,Inter Black,sans-serif" font-weight="900" font-size="{s*.6}" fill="#E8287E">{ch}</text></g>'
html=f'''<!doctype html><html><head><link href="https://fonts.googleapis.com/css2?family=Russo+One&family=Pacifico&family=Rubik:wght@700&display=block" rel="stylesheet"><style>html,body{{margin:0;background:#000}}svg{{display:block}}</style></head><body>
<svg width="{W}" height="{H}" viewBox="0 0 {W} {H}" xmlns="http://www.w3.org/2000/svg">
<defs>
<linearGradient id="bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0B1440"/><stop offset=".45" stop-color="#2A1460"/><stop offset=".78" stop-color="#5B1E7A"/><stop offset="1" stop-color="#1A0B33"/></linearGradient>
<radialGradient id="moon" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#FFF6D8"/><stop offset=".6" stop-color="#FFE7A0"/><stop offset="1" stop-color="#FFE7A0" stop-opacity="0"/></radialGradient>
<radialGradient id="halo" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#FF5FAE" stop-opacity=".55"/><stop offset="1" stop-color="#FF5FAE" stop-opacity="0"/></radialGradient>
<linearGradient id="tile" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFF8E6"/><stop offset="1" stop-color="#F3D9A4"/></linearGradient>
<linearGradient id="agua" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2B145A"/><stop offset="1" stop-color="#120828"/></linearGradient>
<filter id="gl" x="-100%" y="-100%" width="300%" height="300%"><feGaussianBlur stdDeviation="4" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
<filter id="sh" x="-50%" y="-50%" width="200%" height="200%"><feDropShadow dx="0" dy="6" stdDeviation="6" flood-color="#000" flood-opacity=".5"/></filter>
</defs>
<rect width="{W}" height="{H}" fill="url(#bg)"/>
{STARS}
<circle cx="770" cy="200" r="120" fill="url(#moon)" opacity=".9"/><circle cx="770" cy="200" r="62" fill="#FFF3CF"/>
<circle cx="{W/2}" cy="760" r="420" fill="url(#halo)"/>
<text x="70" y="200" font-family="Pacifico,cursive" font-size="64" fill="#fff" transform="rotate(-7 70 200)">Игра в слова</text>
<text x="150" y="285" font-family="Pacifico,cursive" font-size="64" fill="#fff" transform="rotate(-7 150 285)">для всех</text>
<path d="M165,330 Q330,300 560,250" stroke="#FF3D9A" stroke-width="8" fill="none" stroke-linecap="round" transform="rotate(-2 300 300)"/>
<path d="M610,232 c-14,-26 -52,-12 -38,16 l38,34 l38,-34 c14,-28 -24,-42 -38,-16 z" fill="none" stroke="#FF3D9A" stroke-width="6"/>
{tiles}
{SKY}
<image href="logo-ru.webp" x="{W/2-290}" y="380" width="580" height="580" filter="url(#sh)"/>
<rect x="0" y="{B}" width="{W}" height="{H-B}" fill="url(#agua)"/>{ref}
<path d="M0,{H-200} Q{W/2},{H-260} {W},{H-200} V{H} H0 Z" fill="#1B0C3C" opacity=".95"/>
<line x1="230" y1="{H-125}" x2="400" y2="{H-125}" stroke="#E2B13B" stroke-width="3"/><line x1="541" y1="{H-125}" x2="711" y2="{H-125}" stroke="#E2B13B" stroke-width="3"/>
<text x="{W/2}" y="{H-112}" text-anchor="middle" font-size="40">⭐</text>
<text x="{W/2}" y="{H-50}" text-anchor="middle" font-family="Inter,sans-serif" font-weight="600" font-size="24" letter-spacing="7" fill="#E9DDF7">КРУТИ · УГАДЫВАЙ · ИГРАЙ</text>
</svg></body></html>'''
open('/tmp/claude-0/s/769097791990/scratchpad/spen/splash-ru.html','w').write(html)
