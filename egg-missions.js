/* Twenty optional farm events. All clocks use active play time. */
window.createEggMissions=function(ctx){
 const s=ctx.state,$=id=>document.getElementById(id),t=(es,en)=>window.GYA_IDIOMA==='en'?en:es;
 const defs=[
 ['chest','Cofre escondido','Hidden chest','reach','chest',75,35,'cash'],
 ['gold','¡Huevo dorado!','Golden egg!','reach','gold',65,45,'cash'],
 ['express','Pedido exprés','Express order','wash','',90,40,'cash'],
 ['washbonus','Limpiadora bonificada','Washer bonus','reach','washer',60,0,'wash'],
 ['trail','Rastro de huevos','Egg trail','route','egg',75,30,'cash'],
 ['hen','Gallina traviesa','Mischievous hen','hen','',90,40,'cash'],
 ['layboost','Hora de la postura','Laying time','reach','pen',60,0,'lay'],
 ['feed','Ración especial','Special feed','reach','feed',65,3,'feed'],
 ['mystery','Caja misteriosa','Mystery box','reach','chest',75,0,'mystery'],
 ['depot','Visita al depósito','Visit the storage','reach','depot',65,30,'cash'],
 ['night','Huevo luminoso','Glowing egg','reach','night',65,45,'cash'],
 ['rain','Lluvia de huevos','Egg shower','collect','',75,30,'cash'],
 ['barn','Entrega en el galpón','Barn delivery','reach','barn',70,25,'cash'],
 ['race','Recolección relámpago','Speed collection','collect','',60,35,'cash'],
 ['diamond','Tesoro de diamante','Diamond treasure','reach','diamond',75,65,'cash'],
 ['rainbow','Huevo arcoíris','Rainbow egg','reach','rainbow',75,50,'cash'],
 ['scout','Ruta de exploración','Exploration route','route','flag',90,40,'cash'],
 ['crate','Lavado a contrarreloj','Wash challenge','wash','',85,50,'cash'],
 ['supplies','Suministros perdidos','Lost supplies','route','feed',90,5,'feed'],
 ['speed','Impulso recolector','Collection boost','reach','flag',60,0,'collect']];
 const m=s.farmMission=s.farmMission&&typeof s.farmMission==='object'?s.farmMission:{next:90,active:null,deck:[],layBoost:0,collectBoost:0,nextWash:false};
 if(!Number.isFinite(m.next))m.next=90;if(!Array.isArray(m.deck))m.deck=[];for(const k of ['layBoost','collectBoost'])m[k]=Math.max(0,Number(m[k])||0);
 let last='',modelKey='';
 const def=()=>defs.find(d=>d[0]===m.active?.id);
 const point=()=>m.active?.points?.[m.active.index||0]||null;
 function model(){const p=point(),d=def(),key=p&&d?d[0]+':'+p.x+':'+p.z:'';if(key===modelKey)return;modelKey=key;ctx.marker(p,d?.[4])}
 function progress(){const a=m.active,d=def();if(!a||!d)return 0;return d[3]==='wash'?Math.max(0,s.total-a.base):d[3]==='collect'?Math.max(0,s.zoneTaken[s.zone]-a.base):d[3]==='hen'?Math.max(0,s.pen-a.base):a.index}
 function cash(d){return d[6]*(s.zone+1)}
 function prize(d){return d[7]==='cash'?'+$'+cash(d):d[7]==='feed'?'+'+d[6]+' '+t('raciones','feed'):d[7]==='wash'?t('Próximo lavado ×2','Next wash ×2'):d[7]==='lay'?t('Postura ×2 · 60 s','Laying ×2 · 60 s'):d[7]==='collect'?t('Recolección ×2 · 60 s','Collection ×2 · 60 s'):t('Premio sorpresa','Surprise reward')}
 function render(){const a=m.active,d=def();if(!a||!d){$('farmMission').hidden=true;return}const p=point(),n=progress(),sec=Math.ceil(a.left);const detail=p?t('Seguí la marca violeta','Follow purple marker')+' · '+Math.ceil(ctx.distance(p))+' m'+(d[3]==='route'?' · '+n+'/'+a.target:''):d[3]==='wash'?t('Lavá huevos','Wash eggs')+' · '+Math.min(n,a.target)+'/'+a.target:d[3]==='collect'?t('Recogé huevos del mapa','Collect map eggs')+' · '+Math.min(n,a.target)+'/'+a.target:t('Llevá una gallina al corral','Bring a hen to the pen');const k=[a.id,sec,detail,window.GYA_IDIOMA].join('|');if(k===last&&!$('farmMission').hidden)return;last=k;$('farmMission').hidden=false;$('missionBadge').textContent=t('✨ EVENTO OPCIONAL','✨ OPTIONAL EVENT');$('missionTime').textContent=sec+' s';$('missionTitle').textContent=t(d[1],d[2]);$('missionDetail').textContent=detail;$('missionPrize').textContent=prize(d);$('missionFill').style.width=Math.min(100,100*n/a.target)+'%'}
 function eligible(d){return !(d[0]==='washbonus'&&m.nextWash||d[0]==='layboost'&&(!s.pen||m.layBoost>0)||d[0]==='speed'&&m.collectBoost>0||d[3]==='hen'&&!ctx.canHen()||d[3]==='wash'&&!ctx.canWash()||d[3]==='collect'&&(s.bag.length>=ctx.capacity()||s.zoneTaken[s.zone]>=ctx.goal()))}
 function start(){if(!ctx.canStart())return false;const pool=defs.filter(eligible);if(!pool.length)return false;let ids=m.deck.filter(id=>pool.some(d=>d[0]===id));if(!ids.length){m.deck=defs.map(d=>d[0]);ids=pool.map(d=>d[0])}const id=ids[Math.floor(Math.random()*ids.length)],d=defs.find(x=>x[0]===id);
 const a={id,zone:s.zone,left:d[5],points:[],index:0,base:0,target:1};
 if(d[3]==='reach'||d[3]==='route'){const p=ctx.station(d[4])||ctx.nearPoint();if(!p)return false;a.points.push(p);if(d[3]==='route'){for(let i=0;i<2;i++){const q=ctx.nearPoint(a.points.at(-1));if(q)a.points.push(q)}a.target=a.points.length}}
 else if(d[3]==='wash'){a.base=s.total;a.target=Math.max(3,Math.min(d[0]==='crate'?20:10,ctx.capacity()*2))}
 else if(d[3]==='collect'){a.base=s.zoneTaken[s.zone];a.target=Math.max(1,Math.min(ctx.goal()-a.base,Math.max(3,Math.min(120,ctx.capacity()*2))))}
 else if(d[3]==='hen')a.base=s.pen;
 m.deck=m.deck.filter(x=>x!==id);m.active=a;m.next=120+Math.random()*60;s.eventsSeen++;if(id==='rain')ctx.rain();model();render();ctx.sound(620);ctx.save();return true}
 function finish(win){const d=def();if(!m.active)return;m.active=null;model();render();if(win&&d){let p=prize(d);if(d[7]==='cash'){const n=cash(d);s.cash+=n;ctx.reward(n)}else if(d[7]==='feed')s.feed+=d[6];else if(d[7]==='wash')m.nextWash=true;else if(d[7]==='lay')m.layBoost=60;else if(d[7]==='collect')m.collectBoost=60;else{const n=25+Math.floor(Math.random()*36);s.cash+=n;s.feed++;ctx.reward(n);p='+$'+n+' · +1 '+t('ración','feed')}ctx.banner(t('¡Evento completado! ','Event complete! ')+p);if(['gold','night','diamond','rainbow'].includes(d[0]))ctx.special?.(d[0],cash(d));ctx.sound(760);ctx.hud()}else ctx.save()}
 function tick(dt){m.layBoost=Math.max(0,m.layBoost-dt);m.collectBoost=Math.max(0,m.collectBoost-dt);m.next=Math.max(0,m.next-dt);const a=m.active;if(!a){if(m.next<=0&&!start())m.next=8;return}if(a.zone!==s.zone||!def()||!Number.isFinite(a.left)||!Number.isFinite(a.target)||a.target<=0){finish(false);return}a.left-=dt;if(a.left<=0){finish(false);return}model();const p=point();if(p&&ctx.distance(p)<1.7){a.index++;model()}if(progress()>=a.target){finish(true);return}render()}
 function map(c,X,Y,w,h,mini){const p=point();if(!p)return;const x=Math.max(10,Math.min(w-10,X(p.x))),y=Math.max(12,Math.min(h-12,Y(p.z)));c.save();c.translate(x,y);c.fillStyle='#ad6aff';c.strokeStyle='#fff4ac';c.lineWidth=2;c.beginPath();c.moveTo(0,-8);c.lineTo(8,0);c.lineTo(0,8);c.lineTo(-8,0);c.closePath();c.fill();c.stroke();if(!mini){c.font='bold 12px system-ui';c.fillStyle='#532887';c.textAlign='center';c.fillText(t('EVENTO','EVENT'),0,-12)}c.restore()}
 $('missionSkip').onclick=()=>finish(false);
 return{tick,map,cancel:()=>finish(false),lay:()=>m.layBoost>0?2:1,collect:()=>m.collectBoost>0?2:1,wash:n=>{if(m.nextWash){m.nextWash=false;return n*2}return n},count:defs.length};
};