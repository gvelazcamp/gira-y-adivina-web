/* 15/12/2026 — REGLA DE GONZALO: el menú de la PC NUNCA se desconfigura.
   En ES, EN y RU, a 1366×647 y 1920×1080: los 3 «Juegos del día» van debajo de la barra del usuario,
   nada se encima y la grilla de tarjetas no deja huecos. Uso: node tests/menu-pc.cjs (sale 1 si falla). */
const {chromium}=require("playwright"),http=require("http"),fs=require("fs"),path=require("path");
const raiz=path.join(__dirname,"..");
const tipos={".html":"text/html",".js":"text/javascript",".css":"text/css",".webp":"image/webp",".png":"image/png",".svg":"image/svg+xml",".json":"application/json",".mp3":"audio/mpeg",".jpg":"image/jpeg",".txt":"text/plain"};
const srv=http.createServer((q,r)=>{const f=path.join(raiz,decodeURIComponent(q.url.split("?")[0]).replace(/^\/$/,"/index.html"));fs.readFile(f,(e,d)=>{if(e){r.writeHead(404);r.end();return;}r.writeHead(200,{"Content-Type":tipos[path.extname(f)]||"application/octet-stream"});r.end(d);});});
(async()=>{await new Promise(ok=>srv.listen(8799,ok));const b=await chromium.launch();let fallas=[];
for(const lang of ["es","en","ru"])for(const [w,h] of [[1366,647],[1920,1080]]){
  const p=await b.newPage({viewport:{width:w,height:h}});
  await p.route(/^https?:\/\/(?!localhost)/,r=>r.abort());
  await p.addInitScript(l=>{localStorage.setItem("gya_nombre","Prueba");localStorage.setItem("gya_avatar","1");localStorage.setItem("gya_pais","uruguay");if(l!=="es")localStorage.setItem("gya_idioma",l);},lang);
  await p.goto("http://localhost:8799/index.html"+(lang==="es"?"":"?lang="+lang));await p.waitForTimeout(7000);
  await p.evaluate(()=>{document.querySelectorAll(".capa.ver").forEach(e=>e.classList.remove("ver"));window.pintarJuegosDia?.();});await p.waitForTimeout(300);
  const r=await p.evaluate(()=>{const R=e=>{const x=e.getBoundingClientRect();return{x:x.left,y:x.top,r:x.right,b:x.bottom,w:x.width,h:x.height};};
    const bar=document.querySelector("#setup>.setup-topbar"),jd=document.getElementById("juegosDia"),logo=document.querySelector("#setup>.logo-inicio");
    const cards=[...document.querySelectorAll("#setup button,#setup a")].filter(e=>e.offsetParent&&!bar?.contains(e)&&!jd?.contains(e)&&!e.closest(".capa")&&R(e).h>40&&R(e).w>150&&R(e).y>(bar?R(bar).b:0)).filter((e,i,T)=>!T.some(o=>o!==e&&o.contains(e))).map(R);
    return{bar:bar&&R(bar),jd:jd&&!jd.hidden&&R(jd),cards,setup:R(document.getElementById("setup"))};});
  const tag=lang+" "+w+"x"+h;
  if(!r.bar){fallas.push(tag+": no hay barra del usuario");await p.close();continue;}
  if(r.jd){
    if(r.jd.y<r.bar.b-2)fallas.push(tag+": juegos del día no están debajo de la barra");
    if(Math.abs(r.jd.x-r.bar.x)>4||Math.abs(r.jd.r-r.bar.r)>4)fallas.push(tag+": juegos del día no están alineados con la barra del usuario");
    for(const c of r.cards)if(c.y<r.jd.b-2)fallas.push(tag+": una tarjeta se encima con los juegos del día");
  }
  const encima=(a,c)=>a.x<c.r-2&&c.x<a.r-2&&a.y<c.b-2&&c.y<a.b-2;
  r.cards.forEach((a,i)=>r.cards.slice(i+1).forEach(c=>{if(encima(a,c))fallas.push(tag+": dos tarjetas encimadas");}));
  /* sin huecos: cada fila de tarjetas ocupa el ancho de la grilla */
  const filas={};for(const c of [...r.cards].sort((a,b)=>a.y-b.y)){const k=Object.keys(filas).find(y=>Math.abs(y-c.y)<40)??c.y;(filas[k]=filas[k]||[]).push(c);}
  for(const f of Object.values(filas)){const ancho=f.reduce((s,c)=>s+c.w,0),min=Math.min(...f.map(c=>c.x)),max=Math.max(...f.map(c=>c.r));if(max-min>0&&ancho<(max-min)*0.9)fallas.push(tag+": fila con hueco");if(max-min<r.setup.w*0.9)fallas.push(tag+": fila que no llena el ancho ("+Math.round(max-min)+"/"+Math.round(r.setup.w)+")");}
  if(!fs.existsSync(path.join(raiz,"tests","capturas")))fs.mkdirSync(path.join(raiz,"tests","capturas"),{recursive:true});
  await p.screenshot({path:path.join(raiz,"tests","capturas","menu-pc-"+lang+"-"+w+".png")});await p.close();}
await b.close();srv.close();
if(fallas.length){console.log("MENÚ PC DESCONFIGURADO:\n- "+[...new Set(fallas)].join("\n- "));process.exit(1);}console.log("MENÚ PC OK (es/en/ru, 1366 y 1920)");})();
