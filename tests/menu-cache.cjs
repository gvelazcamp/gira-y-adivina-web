const assert=require('node:assert/strict');
const fs=require('node:fs'),vm=require('node:vm');
const entries=new Map(), events={};
const cache={match:async k=>entries.get(String(k))?.clone(),put:async(k,r)=>entries.set(String(k),r.clone())};
const context={URL,Response,Request,AbortController,setTimeout,clearTimeout,Promise,
  caches:{open:async()=>cache},
  self:{registration:{scope:'https://example.com/'},addEventListener:(k,v)=>events[k]=v}};
vm.createContext(context);
const source=fs.readFileSync('sw.js','utf8');
vm.runInContext(source,context);
const menu=n=>new Response('<meta name="gya-web-release" content="v'+n+'-test">');
const revision=r=>r.clone().text();
const call=(expr,...args)=>{context.args=args;return vm.runInContext(expr,context)};
(async()=>{
  assert.equal(await call('guardarMenu(args[0])',menu(1312)),null);
  assert.equal(await call('menuGuardado()'),null);
  assert.match(await revision(await call('guardarMenu(args[0])',menu(1322))),/v1322/);
  assert.match(await revision(await call('guardarMenu(args[0])',menu(1325))),/v1325/);
  assert.match(await revision(await call('guardarMenu(args[0])',menu(1322))),/v1325/);
  assert.equal(entries.size,1);
  assert.match(await revision(await call('menuGuardado()')), /v1325/);
  assert.equal(call('esMenuPrincipal(args[0],args[1])',{mode:'navigate'},new URL('https://example.com/?app=21')),true);
  assert.equal(call('esMenuPrincipal(args[0],args[1])',{mode:'navigate'},new URL('https://example.com/index.html?ext=rosco')),true);
  assert.equal(call('esMenuPrincipal(args[0],args[1])',{mode:'navigate'},new URL('https://example.com/tele/')),false);
  assert.equal(call('esMenuPrincipal(args[0],args[1])',{mode:'cors'},new URL('https://example.com/index.html')),false);
  const index=fs.readFileSync('index.html','utf8');
  assert.match(index,/<meta name="gya-web-release" content="v1322-audio-anuncios">/);
  assert.ok(index.includes('function avisoActualizarApp(siguiente){siguiente();}'));
  assert.ok(index.includes('function esGonzaloSocial(){if(esGonzalo())return true;'));
  assert.ok(index.includes('Ver el avance de los jugadores'));
  assert.ok(index.includes('gya-ads-live.js?v=audio1322'));
  console.log('Menú: revisión mínima, no retroceso, clave canónica, rutas y protecciones verificadas');
})().catch(e=>{console.error(e);process.exitCode=1;});
