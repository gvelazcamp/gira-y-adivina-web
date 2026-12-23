/* Reel del Pool Bar (23/12/2026). Se inyecta en pool.html con tiempo virtual (tools/reel-pool-vt.js);
   tools/reel-pool.js lo exporta cuadro a cuadro. Escenas con el juego de verdad. */
(()=>{
const P=__pool,$=id=>document.getElementById(id),FPS=30;
const st=document.createElement("style");st.textContent=`
#rv{position:fixed;inset:0;z-index:99999;pointer-events:none;font-family:Outfit,sans-serif;overflow:hidden}
#rv .t{position:absolute;left:3%;right:3%;text-align:center;font-family:'Archivo Black',sans-serif;color:#fff;line-height:1.06;letter-spacing:.01em;
 text-shadow:0 4px 0 #000,0 0 3px #000,0 0 26px rgba(229,25,124,.75);transform-origin:50% 50%}
#rv .oro{color:#F5B301;text-shadow:0 4px 0 #6a3f00,0 0 3px #000,0 0 26px rgba(245,179,1,.7)}
#rv .mag{color:#ff4fa8}#rv .tur{color:#37D6C0}
#rv .sub{display:block;font:800 21px Outfit;letter-spacing:0;margin-top:10px;color:#fff;text-shadow:0 2px 0 #000,0 0 10px #000}
#rv .banda{position:absolute;left:0;right:0;background:linear-gradient(180deg,rgba(10,5,20,.0),rgba(10,5,20,.78) 22%,rgba(10,5,20,.78) 78%,rgba(10,5,20,0))}
#rv .aro{position:absolute;border-radius:50%;border:5px solid #F5B301;box-shadow:0 0 18px #F5B301,inset 0 0 12px #F5B301}
#rv .lab{position:absolute;font:900 17px Outfit;background:#F5B301;color:#2a1700;border-radius:999px;padding:4px 12px;white-space:nowrap;box-shadow:0 3px 10px #000a}
#rv .lab.bl{background:#fff;color:#222}
#rv .x{position:absolute;font:900 54px Outfit;color:#ff3b5c;text-shadow:0 0 8px #000}
#fin{position:absolute;inset:0;background:radial-gradient(circle at 50% 38%,#3b1c63 0,#1a0c2e 55%,#0b0614 100%);display:none}
#fin .ray{position:absolute;left:50%;top:30%;width:1200px;height:1200px;margin:-600px;background:repeating-conic-gradient(rgba(245,179,1,.13) 0 10deg,transparent 10deg 20deg)}
#fin img{position:absolute;left:50%}
#fin .chip{position:absolute;left:50%;transform:translateX(-50%);white-space:nowrap;font:900 23px Outfit;color:#fff;background:#1FA866;border-radius:999px;padding:10px 24px;box-shadow:0 5px 0 #0d5f38}
`;document.head.appendChild(st);
const rv=document.createElement("div");rv.id="rv";document.body.appendChild(rv);
rv.innerHTML=`<div id="rvBanda" class="banda"></div><div id="rvT" class="t"></div><div id="rvExtra"></div>
<div id="fin"><div class="ray" id="finRay"></div>
<img id="finPool" src="logo-pool.svg" style="top:46px;width:150px;margin-left:-75px;filter:drop-shadow(0 8px 14px #000a)">
<div class="t" id="finNom" style="top:205px;font-size:54px">POOL <span class="oro">BAR</span> 🎱</div>
<img id="finLogo" src="assets/logo.webp" style="top:282px;width:330px;margin-left:-165px;filter:drop-shadow(0 8px 14px #000a)">
<div class="t oro" id="finGratis" style="top:612px;font-size:58px">¡GRATIS!</div>
<div class="chip" id="finPlay" style="top:705px">▶ Disponible en Google Play</div>
<div class="t tur" id="finWeb" style="top:785px;font:900 36px Outfit">girayadivina.com</div>
<div class="t" id="finDisp" style="top:845px;font:800 22px Outfit;text-shadow:none;color:#ddd">📱 Celu · 💻 PC · 📺 Tele</div></div>`;
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x)),pr=(t,a,d)=>clamp((t-a)/d,0,1),eOut=x=>1-Math.pow(1-x,3),
 eBack=x=>{const c=1.70158;return 1+(c+1)*Math.pow(x-1,3)+c*Math.pow(x-1,2)};
let tAct="";
function titulo(html,top,size,lt,t0=0,banda=true){const el=$("rvT");if(html!==tAct){el.innerHTML=html;tAct=html;}
  el.style.top=top+"px";el.style.fontSize=size+"px";const x=pr(lt,t0,.35);el.style.opacity=x>0?1:0;el.style.transform=`scale(${(0.35+0.65*eBack(x)).toFixed(3)})`;
  const b=$("rvBanda");b.style.display=banda&&x>0?"block":"none";const h=el.offsetHeight+60;b.style.top=(top-30)+"px";b.style.height=h+"px";b.style.opacity=pr(lt,t0,.2);}
function sinTitulo(){$("rvT").style.opacity=0;$("rvBanda").style.display="none";}
function extra(h){$("rvExtra").innerHTML=h;}
const pantP=k=>{const p=P.POCKETS[k];const [x,y]=P.pant(p.x,p.y);const c=document.querySelector("canvas").getBoundingClientRect();return [x+c.left,y+c.top];};
function aro(k,cls,label,lado){const [x,y]=pantP(k),r=34;let lx=x+(lado<0?-1:1)*20,ly=y+(y<400?44:-78);
  return `<div class="aro" style="left:${x-r}px;top:${y-r}px;width:${2*r}px;height:${2*r}px;${cls?"border-color:#fff;box-shadow:0 0 18px #fff":""}"></div>`+
   (label?`<div class="lab ${cls||""}" style="left:${lado<0?"auto":lx+"px"};right:${lado<0?(innerWidth-lx)+"px":"auto"};top:${ly}px">${label}</div>`:"");}
function avanzar(ms){const n=Math.max(1,Math.round(ms/(1000/FPS)));for(let i=0;i<n;i++)__vt.avanzar(1000/FPS);}
function colocar(lista){const bs=P.bolas();const m={};lista.forEach(([n,x,y])=>m[n]=[x,y]);
  bs.forEach(b=>{const v=m[b.n];b.vx=b.vy=0;if(v){b.dentro=true;b.x=v[0];b.y=v[1];}else b.dentro=false;});}
const ang=(a,b)=>Math.atan2(b[1]-a[1],b[0]-a[0]);
const RESTO=[[2,90,330],[5,300,420],[6,150,610],[10,380,560],[12,250,250],[15,420,700],[8,250,500],[9,80,820],[13,330,860]];
const ESC=[
 {d:3.0,ini(){P.empezar("bot");P.st.turno=0;avanzar(4200);P.setAngulo(-Math.PI/2+0.012);},
  cada(lt){if(lt>=0.55&&!this.ya){this.ya=1;P.tirar(-Math.PI/2+0.012,1);}
   titulo(`¿UN POOL<br><span class="oro">COMO EN EL BAR?</span> 🎱`,560,44,lt,-1);}},
 {d:3.6,ini(){P.empezar("bot");P.st.turno=0;},cada(lt){titulo(`Armás el <span class="oro">TRIÁNGULO</span> 🔺`,560,40,lt,0.3);}},
 {d:2.9,ini(){},cada(lt){if(lt>=0.15&&!this.ya){this.ya=1;P.darTiza(0);}titulo(`Le das <span class="tur">TIZA</span> al taco<span class="sub">(sin tiza… ¡pifiás! 😅)</span>`,640,38,lt,0.2);}},
 {d:3.6,ini(){const s=P.st;s.saque=false;s.grupos=["lisas","rayadas"];s.turno=0;s.tiros=1;s.colocar=false;
   colocar([[0,300,330],[3,440,95]].concat(RESTO));const a=ang([300,330],[440,95]);this.a=a;P.setAngulo(a);P.siguienteTurno();},
  cada(lt){if(lt>=0.6&&!this.ya){this.ya=1;P.tirar(this.a,0.32);}
   if(lt<1.3)titulo(`Embocá <span class="oro">tus bolas</span>…`,560,38,lt,0.1);else titulo(`¿Embocaste?<br><span class="oro">¡SEGUÍ VOS!</span> 👉`,560,44,lt,1.3);}},
 {d:3.6,ini(){const s=P.st;s.turno=1;s.tiros=1;s.colocar=false;s.saque=false;
   colocar([[0,70,930],[1,200,180],[4,350,300],[7,120,470],[11,400,420],[14,300,640],[8,240,520],[9,420,860],[13,180,760]]);this.a=ang([70,930],[-4,1004]);P.setAngulo(-Math.PI/2);},
  cada(lt){if(lt>=0.25&&!this.ya){this.ya=1;P.tirar(this.a,0.22);}
   if(lt>=1.25)titulo(`¿Falta del rival?<br>¡Tenés <span class="oro">2 TIROS</span>! ✌️`,280,42,lt,1.25);else sinTitulo();}},
 {d:7.8,ini(){const s=P.st;s.turno=0;s.tiros=1;s.colocar=false;s.saque=false;s.grupos=["lisas","rayadas"];s.negra=[1,null];s.eligiendo=false;
   colocar([[0,262,690],[8,100,880],[9,380,300],[11,140,240],[13,420,560],[14,300,420]]);this.a=ang([262,690],[100,880]);P.setAngulo(-Math.PI/2-0.6);P.siguienteTurno();},
  cada(lt){const s=P.st;
   if(lt<2.9){titulo(`La <span class="oro">NEGRA</span> va a la tronera<br>de tu <span class="oro">ÚLTIMA</span> bola 🎯`,600,34,lt,0.1);extra(aro(1,"","Tu última",-1));}
   else if(lt<5.4){if(s.negra[0]!==4){s.negra[0]=4;}titulo(`¿Las dos últimas<br>en la <span class="mag">MISMA</span>?<br>¡A la <span class="oro">CONTRARIA</span>! ↙️`,450,36,lt,2.9);
     extra(aro(1,"bl","Las dos acá",-1)+(lt>3.5?aro(4,"","¡Contraria!",1):""));}
   else{extra("");if(!this.ya){this.ya=1;P.setAngulo(this.a);}if(lt>=5.75&&!this.yb){this.yb=1;P.tirar(this.a,0.38);}sinTitulo();}}},
 {d:3.7,ini(){const eq=P.armarEq();eq[0][1].a="avatar-12";eq[1][0].a="avatar-03";eq[1][1].a="avatar-18";P.nuevaPartida(eq);P.st.turno=0;},
  cada(lt){titulo(`Jugá en <span class="oro">PAREJA</span><br>2 VS 2 🤝<span class="sub">Con amigos u online</span>`,560,44,lt,0.15);}},
 {d:4.2,ini(){$("fin").style.display="block";sinTitulo();extra("");},cada(lt){
   $("finRay").style.transform=`rotate(${lt*25}deg)`;
   const g=(id,t0)=>{const x=pr(lt,t0,.35);$(id).style.opacity=x>0?1:0;$(id).style.transform=($(id).classList.contains("chip")?"translateX(-50%) ":"")+`scale(${(0.3+0.7*eBack(x)).toFixed(3)})`;};
   g("finPool",0);g("finNom",0.25);g("finLogo",0.6);g("finGratis",1.0);g("finPlay",1.4);g("finWeb",1.8);g("finDisp",2.2);}}
];
let idx=-1,t0=0;const fin=ESC.reduce((a,e)=>a+e.d,0);
window.__reel={dur:fin,cuadro(f){const t=f/FPS;let acc=0,i=0;for(;i<ESC.length-1&&t>=acc+ESC[i].d;i++)acc+=ESC[i].d;
  if(i!==idx){idx=i;t0=acc;extra("");sinTitulo();ESC[i].ini();}
  ESC[i].cada(t-t0);__vt.avanzar(1000/FPS);
  const ca=P.cayendo().length;const ev=[];if(ca>(this._ca||0))ev.push("tronera");this._ca=ca;return {t,ev,esc:i};}};
})();
