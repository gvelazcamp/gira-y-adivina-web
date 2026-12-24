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
B=1395
sky=[]
D1,D2,D3="#1E0F3E","#26134D","#2B1656"
# Corcovado con el Cristo (izquierda)
sky.append(f'<path d="M-20,{B} L-20,{B-180} Q40,{B-250} 110,{B-330} Q150,{B-352} 190,{B-330} Q250,{B-270} 300,{B-150} L330,{B} Z" fill="{D1}"/>')
cx,top=150,B-345
sky.append(f'<path d="M{cx-20},{top+40} L{cx-14},{top-18} H{cx+14} L{cx+20},{top+40} Z" fill="{D1}"/>'
 f'<path d="M{cx-11},{top-18} L{cx-15},{top-120} L{cx+15},{top-120} L{cx+11},{top-18} Z" fill="{D2}"/>'
 f'<path d="M{cx-62},{top-112} Q{cx},{top-118} {cx+62},{top-112} L{cx+62},{top-100} Q{cx},{top-104} {cx-62},{top-100} Z" fill="{D2}"/>'
 f'<circle cx="{cx}" cy="{top-131}" r="11" fill="{D2}"/>'
 f'<circle cx="{cx}" cy="{top-131}" r="5" fill="#FFE7A0" opacity=".9" filter="url(#gl)"/>')
# Pan de Azúcar con el teleférico
sky.append(f'<path d="M250,{B} Q262,{B-170} 300,{B-235} Q330,{B-268} 360,{B-235} Q395,{B-170} 410,{B} Z" fill="{D3}"/>'
 f'<line x1="190" y1="{B-300}" x2="328" y2="{B-262}" stroke="#4A2D80" stroke-width="2"/><rect x="250" y="{B-288}" width="14" height="10" rx="2" fill="#FFD36B" opacity=".85"/>')
# Huayna Picchu y Machu Picchu (derecha)
sky.append(f'<path d="M640,{B} L700,{B-170} L735,{B-230} L770,{B-330} Q790,{B-410} 812,{B-420} Q835,{B-400} 850,{B-320} L900,{B-230} L960,{B-200} L960,{B} Z" fill="{D1}"/>')
sky.append(''.join(f'<path d="M{660+i*8},{B-60-i*22} H{940-i*4}" stroke="#4A2D80" stroke-width="3" opacity=".7"/>' for i in range(6)))
sky.append(''.join(f'<rect x="{700+k*38}" y="{B-128+ (k%2)*10}" width="26" height="{20+(k%3)*6}" fill="{D3}"/><path d="M{697+k*38},{B-128+(k%2)*10} l16,-14 l16,14 Z" fill="{D3}"/>' for k in range(6)))
# Chichén Itzá (centro)
px,pw,ph,n=470,330,240,9
for i in range(n):
    w=pw-i*(pw-110)/n;h=ph/n;x=px+(pw-w)/2;y=B-(i+1)*h
    sky.append(f'<rect x="{x:.0f}" y="{y:.0f}" width="{w:.0f}" height="{h+1:.0f}" fill="{D2 if i%2 else D3}"/>')
sky.append(f'<path d="M{px+pw/2-24},{B} L{px+pw/2-14},{B-ph} H{px+pw/2+14} L{px+pw/2+24},{B} Z" fill="#3A2266"/>')
sky.append(''.join(f'<line x1="{px+pw/2-22+ i*0.4}" y1="{B-8-i*ph/24:.0f}" x2="{px+pw/2+22-i*0.4}" y2="{B-8-i*ph/24:.0f}" stroke="{D1}" stroke-width="2"/>' for i in range(24)))
sky.append(f'<rect x="{px+pw/2-44}" y="{B-ph-62}" width="88" height="62" fill="{D3}"/><rect x="{px+pw/2-50}" y="{B-ph-74}" width="100" height="14" fill="{D2}"/><rect x="{px+pw/2-12}" y="{B-ph-42}" width="24" height="42" fill="#FFD36B" opacity=".8" filter="url(#gl)"/>')
# Moai de la Isla de Pascua (Chile)
def moai(x0,k):
    P=[(0,0),(-4,-105),(-6,-200),(-4,-238),(12,-252),(40,-255),(66,-246),(74,-215),(84,-200),(76,-192),(90,-145),(76,-136),(80,-118),(72,-108),(76,-96),(66,-86),(70,0)]
    d="M"+" L".join(f"{x0+px*k:.0f},{B+py*k:.0f}" for px,py in P)+" Z"
    s=f'<path d="{d}" fill="#24124A" stroke="#5A3A96" stroke-width="2.5"/>'
    s+=f'<path d="M{x0+30*k:.0f},{B-196*k:.0f} H{x0+74*k:.0f}" stroke="#12082A" stroke-width="{7*k:.0f}" stroke-linecap="round"/>'
    s+=f'<path d="M{x0+58*k:.0f},{B-112*k:.0f} H{x0+74*k:.0f}" stroke="#12082A" stroke-width="{3*k:.0f}"/>'
    s+=f'<path d="M{x0+8*k:.0f},{B-60*k:.0f} Q{x0+30*k:.0f},{B-40*k:.0f} {x0+52*k:.0f},{B-56*k:.0f}" stroke="#3A2266" stroke-width="{4*k:.0f}" fill="none"/>'
    return s
sky.append(moai(392,1.05))
# palmeras
def palmera(x,h,inc):
    s=f'<path d="M{x},{B+40} Q{x+inc*0.5},{B+40-h*0.6} {x+inc},{B+40-h}" stroke="#12082A" stroke-width="13" fill="none" stroke-linecap="round"/>'
    tx,ty=x+inc,B+40-h
    for ang,l in [(-160,95),(-130,105),(-95,80),(-55,105),(-20,95),(15,80),(170,80)]:
        a=math.radians(ang);ex,ey=tx+l*math.cos(a),ty+l*math.sin(a)+28
        mx,my=tx+l*.5*math.cos(a),ty+l*.5*math.sin(a)-22
        s+=f'<path d="M{tx},{ty} Q{mx:.0f},{my:.0f} {ex:.0f},{ey:.0f}" stroke="#12082A" stroke-width="11" fill="none" stroke-linecap="round"/>'
    return s
sky.append(palmera(-5,250,22)+palmera(915,280,-26))
SKY=''.join(sky)
# reflejos en el agua
ref=''.join(f'<rect x="{random.uniform(0,W):.0f}" y="{random.uniform(B+12,B+150):.0f}" width="{random.uniform(20,90):.0f}" height="3" rx="1.5" fill="#F59A4A" opacity="{random.uniform(.2,.6):.2f}"/>' for _ in range(70))
# fichas de letras flotando
tiles=''
for ch,x,y,r,s in [('J',85,640,-14,76),('U',860,560,12,68),('E',95,860,10,62),('G',860,800,-10,64),('A',470,1030,-6,56)]:
    tiles+=f'<g transform="translate({x},{y}) rotate({r})" filter="url(#sh)"><rect x="{-s/2}" y="{-s/2}" width="{s}" height="{s}" rx="{s*.16}" fill="url(#tile)" stroke="#E2A93B" stroke-width="3"/><text x="0" y="{s*.2}" text-anchor="middle" font-family="Archivo Black,Inter Black,sans-serif" font-weight="900" font-size="{s*.6}" fill="#E8287E">{ch}</text></g>'
html=f'''<!doctype html><html><head><link href="https://fonts.googleapis.com/css2?family=Archivo+Black&family=Pacifico&display=block" rel="stylesheet"><style>html,body{{margin:0;background:#000}}svg{{display:block}}</style></head><body>
<svg width="{W}" height="{H}" viewBox="0 0 {W} {H}" xmlns="http://www.w3.org/2000/svg">
<defs>
<linearGradient id="bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0B1440"/><stop offset=".42" stop-color="#2A1460"/><stop offset=".66" stop-color="#7A2280"/><stop offset=".8" stop-color="#E0527A"/><stop offset=".84" stop-color="#F59A4A"/><stop offset="1" stop-color="#1A0B33"/></linearGradient>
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
<text x="70" y="200" font-family="Pacifico,cursive" font-size="64" fill="#fff" transform="rotate(-7 70 200)">Un juego para</text>
<text x="120" y="285" font-family="Pacifico,cursive" font-size="54" fill="#fff" transform="rotate(-7 120 285)">toda Latinoamérica</text>
<path d="M150,335 Q360,300 600,252" stroke="#FF3D9A" stroke-width="8" fill="none" stroke-linecap="round" transform="rotate(-2 300 300)"/>
<path d="M650,226 c-14,-26 -52,-12 -38,16 l38,34 l38,-34 c14,-28 -24,-42 -38,-16 z" fill="none" stroke="#FF3D9A" stroke-width="6"/>
{tiles}
{SKY}
<image href="logo-lat.webp" x="{W/2-290}" y="380" width="580" height="580" filter="url(#sh)"/>
<rect x="0" y="{B}" width="{W}" height="{H-B}" fill="url(#agua)"/>{ref}
<path d="M0,{H-200} Q{W/2},{H-260} {W},{H-200} V{H} H0 Z" fill="#1B0C3C" opacity=".95"/>
<line x1="230" y1="{H-125}" x2="400" y2="{H-125}" stroke="#E2B13B" stroke-width="3"/><line x1="541" y1="{H-125}" x2="711" y2="{H-125}" stroke="#E2B13B" stroke-width="3"/>
<text x="{W/2}" y="{H-112}" text-anchor="middle" font-size="40">⭐</text>
<text x="{W/2}" y="{H-50}" text-anchor="middle" font-family="Inter,sans-serif" font-weight="600" font-size="24" letter-spacing="7" fill="#E9DDF7">GIRA · ADIVINA · JUEGA · GANA</text>
</svg></body></html>'''
open('/tmp/claude-0/s/769097791990/scratchpad/spen/splash-lat.html','w').write(html)
