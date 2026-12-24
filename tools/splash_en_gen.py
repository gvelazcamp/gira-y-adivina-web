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
# London Eye
cx,cy,R=150,B-205,175
sky.append(f'<circle cx="{cx}" cy="{cy}" r="{R}" fill="none" stroke="#3A2266" stroke-width="7"/><circle cx="{cx}" cy="{cy}" r="{R-14}" fill="none" stroke="#3A2266" stroke-width="3"/>')
for k in range(24):
    a=2*math.pi*k/24;x,y=cx+R*math.cos(a),cy+R*math.sin(a)
    sky.append(f'<line x1="{cx}" y1="{cy}" x2="{x:.0f}" y2="{y:.0f}" stroke="#3A2266" stroke-width="2"/><ellipse cx="{x:.0f}" cy="{y:.0f}" rx="9" ry="7" fill="#FF6FB5" opacity=".85"/>')
sky.append(f'<circle cx="{cx}" cy="{cy}" r="14" fill="#3A2266"/><path d="M{cx},{cy} L{cx-70},{B} L{cx-55},{B} Z M{cx},{cy} L{cx+70},{B} L{cx+55},{B} Z" fill="#2A1650"/>')
# Big Ben
bx=300
sky.append(f'<path d="M{bx},{B} V{B-250} H{bx+70} V{B} Z" fill="#24124A"/>')
sky.append(f'<path d="M{bx-6},{B-250} H{bx+76} V{B-250-130} H{bx-6} Z" fill="#2B1656"/>')
sky.append(f'<circle cx="{bx+35}" cy="{B-315}" r="27" fill="#FFE7A0" filter="url(#gl)"/><circle cx="{bx+35}" cy="{B-315}" r="27" fill="none" stroke="#7A5A1E" stroke-width="3"/><line x1="{bx+35}" y1="{B-315}" x2="{bx+35}" y2="{B-334}" stroke="#4A3210" stroke-width="3"/><line x1="{bx+35}" y1="{B-315}" x2="{bx+49}" y2="{B-310}" stroke="#4A3210" stroke-width="3"/>')
sky.append(f'<path d="M{bx-6},{B-380} L{bx+35},{B-480} L{bx+76},{B-380} Z" fill="#24124A"/><line x1="{bx+35}" y1="{B-480}" x2="{bx+35}" y2="{B-510}" stroke="#24124A" stroke-width="5"/>')
sky.append(ventanas(bx+8,bx+64,B-240,B-20,14,22,.35))
# Parlamento bajo
sky.append(f'<path d="M{bx+70},{B} V{B-150} h20 v-25 h10 v25 h40 v-35 h10 v35 h40 v-25 h10 v25 h30 V{B} Z" fill="#2A1650"/>'+ventanas(bx+76,bx+225,B-140,B-10,16,20,.4))
# Tower Bridge
tx=560
for t in (tx,tx+150):
    sky.append(f'<path d="M{t},{B} V{B-260} l12,-30 l12,30 l12,-30 l12,30 l12,-30 l12,30 V{B} Z" fill="#2B1656"/>'+ventanas(t+8,t+70,B-240,B-10,18,26,.35))
sky.append(f'<rect x="{tx+72}" y="{B-235}" width="78" height="16" fill="#2B1656"/><path d="M{tx-80},{B-60} Q{tx-40},{B-140} {tx},{B-200} M{tx+222},{B-200} Q{tx+262},{B-140} {tx+302},{B-60}" stroke="#2B1656" stroke-width="7" fill="none"/><rect x="{tx-90}" y="{B-70}" width="400" height="14" fill="#2B1656"/>')
# Empire State (derecha atrás)
ex=760
sky.append(f'<path d="M{ex},{B} V{B-300} h12 v-30 h12 v-35 h10 v-40 h6 v-50 h6 v50 h6 v40 h10 v35 h12 v30 h12 V{B} Z" fill="#1E0F3E"/>'+ventanas(ex+6,ex+86,B-290,B-60,13,18,.5))
# Estatua de la Libertad
lx=880
sky.append(f'<path d="M{lx-45},{B} L{lx-35},{B-110} H{lx+35} L{lx+45},{B} Z" fill="#26134D"/>'
 f'<path d="M{lx-20},{B-110} L{lx-14},{B-250} Q{lx},{B-262} {lx+14},{B-250} L{lx+20},{B-110} Z" fill="#26134D"/>'
 f'<circle cx="{lx}" cy="{B-272}" r="13" fill="#26134D"/>'
 + ''.join(f'<line x1="{lx}" y1="{B-276}" x2="{lx+28*math.cos(a):.0f}" y2="{B-276-28*math.sin(a):.0f}" stroke="#26134D" stroke-width="4"/>' for a in [math.pi*k/6 for k in range(1,6)])+
 f'<path d="M{lx+10},{B-245} L{lx+22},{B-330} L{lx+32},{B-330} L{lx+20},{B-240} Z" fill="#26134D"/><path d="M{lx+20},{B-332} h16 l-3,-12 h-10 Z" fill="#26134D"/><ellipse cx="{lx+28}" cy="{B-356}" rx="9" ry="14" fill="#FFB347" filter="url(#gl)"/>')
SKY=''.join(sky)
# reflejos en el agua
ref=''.join(f'<rect x="{random.uniform(0,W):.0f}" y="{random.uniform(B+12,B+150):.0f}" width="{random.uniform(20,90):.0f}" height="3" rx="1.5" fill="#FFD36B" opacity="{random.uniform(.15,.5):.2f}"/>' for _ in range(60))
# fichas de letras flotando
tiles=''
for ch,x,y,r,s in [('W',85,640,-14,76),('O',860,560,12,68),('R',95,860,10,62),('D',860,800,-10,64),('S',470,1030,-6,56)]:
    tiles+=f'<g transform="translate({x},{y}) rotate({r})" filter="url(#sh)"><rect x="{-s/2}" y="{-s/2}" width="{s}" height="{s}" rx="{s*.16}" fill="url(#tile)" stroke="#E2A93B" stroke-width="3"/><text x="0" y="{s*.2}" text-anchor="middle" font-family="Archivo Black,Inter Black,sans-serif" font-weight="900" font-size="{s*.6}" fill="#E8287E">{ch}</text></g>'
html=f'''<!doctype html><html><head><link href="https://fonts.googleapis.com/css2?family=Archivo+Black&family=Pacifico&display=block" rel="stylesheet"><style>html,body{{margin:0;background:#000}}svg{{display:block}}</style></head><body>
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
<text x="70" y="200" font-family="Pacifico,cursive" font-size="64" fill="#fff" transform="rotate(-7 70 200)">A word game</text>
<text x="150" y="285" font-family="Pacifico,cursive" font-size="64" fill="#fff" transform="rotate(-7 150 285)">for everyone</text>
<path d="M165,330 Q330,300 560,250" stroke="#FF3D9A" stroke-width="8" fill="none" stroke-linecap="round" transform="rotate(-2 300 300)"/>
<path d="M610,232 c-14,-26 -52,-12 -38,16 l38,34 l38,-34 c14,-28 -24,-42 -38,-16 z" fill="none" stroke="#FF3D9A" stroke-width="6"/>
{tiles}
{SKY}
<image href="logo-en.webp" x="{W/2-290}" y="380" width="580" height="580" filter="url(#sh)"/>
<rect x="0" y="{B}" width="{W}" height="{H-B}" fill="url(#agua)"/>{ref}
<path d="M0,{H-200} Q{W/2},{H-260} {W},{H-200} V{H} H0 Z" fill="#1B0C3C" opacity=".95"/>
<line x1="230" y1="{H-125}" x2="400" y2="{H-125}" stroke="#E2B13B" stroke-width="3"/><line x1="541" y1="{H-125}" x2="711" y2="{H-125}" stroke="#E2B13B" stroke-width="3"/>
<text x="{W/2}" y="{H-112}" text-anchor="middle" font-size="40">⭐</text>
<text x="{W/2}" y="{H-50}" text-anchor="middle" font-family="Inter,sans-serif" font-weight="600" font-size="24" letter-spacing="7" fill="#E9DDF7">SPIN · GUESS · PLAY · WIN</text>
</svg></body></html>'''
open('/tmp/claude-0/s/769097791990/scratchpad/spen/splash-en.html','w').write(html)
