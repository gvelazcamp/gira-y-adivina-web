// Tiempo virtual: setTimeout/setInterval/rAF/performance.now/Date.now avanzan solo con __vt.avanzar(ms)
(()=>{let now=0;const base=Date.UTC(2026,11,23,21,0,0);let seed=12345;Math.random=()=>{seed=(seed*1664525+1013904223)>>>0;return seed/4294967296;};
const timers=new Map();let id=1;let rafs=[];
window.setTimeout=(f,ms,...a)=>{const i=id++;timers.set(i,{t:now+Math.max(0,+ms||0),f,a});return i;};
window.setInterval=(f,ms,...a)=>{const i=id++;timers.set(i,{t:now+Math.max(1,+ms||0),f,a,rep:Math.max(1,+ms||0)});return i;};
window.clearTimeout=window.clearInterval=i=>timers.delete(i);
window.requestAnimationFrame=f=>{const i=id++;rafs.push([i,f]);return i;};window.cancelAnimationFrame=i=>{rafs=rafs.filter(r=>r[0]!==i)};
performance.now=()=>now;const D=Date;window.Date=class extends D{constructor(...a){a.length?super(...a):super(base+now)}static now(){return base+now}};
window.__vt={get now(){return now},avanzar(ms){const fin=now+ms;for(;;){let nx=null;for(const [i,t] of timers)if(t.t<=fin&&(!nx||t.t<nx[1].t))nx=[i,t];if(!nx)break;now=Math.max(now,nx[1].t);const [i,t]=nx;if(t.rep)t.t+=t.rep;else timers.delete(i);try{t.f(...t.a)}catch(e){console.error(e)}}
 now=fin;const r=rafs;rafs=[];r.forEach(([i,f])=>{try{f(now)}catch(e){console.error(e)}});}};
})();
