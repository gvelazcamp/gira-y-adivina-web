/* Rare egg feedback: visual only, no inventory or reward mutation. */
(function(){
 const kinds={gold:['DORADO','GOLDEN','#ffd65b','🥚'],diamond:['DE DIAMANTE','DIAMOND','#84edff','💎'],rainbow:['ARCOÍRIS','RAINBOW','#f6a6ff','🌈'],ancient:['PREHISTÓRICO','PREHISTORIC','#ffc98d','🥚'],giant:['GIGANTE','GIANT','#ffe5a3','🥚'],night:['LUMINOSO','GLOWING','#a2c9ff','✨']};
 let box=null,timer=0,current=null,count=0;
 window.eggRarePickupFX=function(type,n,value,mission=false){
  const kind=kinds[type];if(!kind||!Number.isFinite(n)||n<=0)return;
  const en=window.GYA_IDIOMA==='en',reduce=window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches;
  if(!box){box=document.createElement('div');box.id='eggRarePickupFX';box.setAttribute('role','status');box.setAttribute('aria-live','polite');box.style.cssText='position:fixed;z-index:1200;inset:0;pointer-events:none;display:grid;place-items:center;overflow:hidden';document.body.append(box)}
  const key=type+':'+mission;count=key===current?count+n:n;current=key;clearTimeout(timer);box.replaceChildren();
  const make=(tag,css,text)=>{const el=document.createElement(tag);el.style.cssText=css;if(text)el.textContent=text;return el};
  const color=kind[2],panel=make('div','position:relative;display:flex;flex-direction:column;align-items:center;gap:4px;max-width:90vw;transform:translateY(-12vh);padding:14px 24px;text-align:center;color:white;background:linear-gradient(145deg,#302719f5,#192a24f5);border:2px solid '+color+';border-radius:20px;box-shadow:0 0 32px '+color+'90;font:800 15px/1.25 system-ui');
  const icon=make('div','width:58px;height:76px;border-radius:50% 50% 46% 46% / 62% 62% 38% 38%;background:radial-gradient(ellipse at 30% 22%,#fff9d9,'+color+' 38%,#50370d 130%);box-shadow:0 0 28px '+color+';display:grid;place-items:center;font-size:32px',kind[3]==='🥚'?'✦':kind[3]);if(type==='rainbow')icon.style.background='linear-gradient(145deg,#ff8686,#ffde70,#8bf5a1,#70dfff,#c49bff)';
  const title=make('div','font-size:clamp(18px,5vw,30px);color:'+color+';font-weight:950;letter-spacing:.02em',mission?(en?'EVENT COMPLETED!':'¡EVENTO COMPLETADO!'):(en?'RARE EGG FOUND!':'¡HUEVO ESPECIAL!'));
  const detail=make('div','font-size:clamp(16px,4.4vw,24px);font-weight:900',en?kind[1]+' EGG':'HUEVO '+kind[0]);
  const desc=make('div','font-size:clamp(12px,3.4vw,16px);color:#fff6db',mission?' +$'+value:(count>1?count+' × ':'')+(en?'Collected · base wash value $':'Recolectado · valor base al lavar $')+value);
  panel.append(icon,title,detail,desc);box.append(panel);
  if(!reduce&&typeof panel.animate==='function'){
   panel.animate([{opacity:0,transform:'translateY(-12vh) scale(.55)'},{opacity:1,transform:'translateY(-12vh) scale(1.09)',offset:.55},{opacity:1,transform:'translateY(-12vh) scale(1)'}],{duration:540,easing:'ease-out'});
   const flash=make('div','position:absolute;inset:0;background:radial-gradient(ellipse at center,transparent 15%,'+color+'70 100%);pointer-events:none');box.prepend(flash);flash.animate([{opacity:.65},{opacity:0}],{duration:750,fill:'forwards'});
   for(let i=0;i<18;i++){const a=i*Math.PI/9,r=90+(i%3)*40,p=make('span','position:absolute;left:50%;top:36%;color:'+color+';font-size:'+(12+i%4*5)+'px;text-shadow:0 0 12px '+color,'✦');panel.append(p);const anim=p.animate([{transform:'translate(0,0) scale(.6)',opacity:1},{transform:'translate('+Math.round(Math.cos(a)*r)+'px,'+Math.round(Math.sin(a)*r)+'px) rotate(90deg)',opacity:0}],{duration:950+i%3*130,fill:'both'});anim.onfinish=()=>p.remove()}
  }
  timer=setTimeout(()=>{box?.remove();box=null;current=null;count=0},2200);
 };
})();