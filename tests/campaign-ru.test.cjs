const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const source=fs.readFileSync('international-campaign.js','utf8'),ru=fs.readFileSync('i18n-ru-egg.js','utf8');
for(const name of ['international-campaign.js','i18n-ru-egg.js','egg-premium.js'])new vm.Script(fs.readFileSync(name,'utf8'),{filename:name});
function env(url,storage=new Map()){
 const location=new URL(url);let assigned=null;location.assign=u=>{assigned=u;};location.replace=u=>{assigned=u;};
 const doc={documentElement:{dataset:{},lang:'es'},readyState:'loading',addEventListener(){},getElementById(){return null;}};
 const context={URL,URLSearchParams,location,document:doc,localStorage:{getItem:k=>storage.get(k)||null,setItem:(k,v)=>storage.set(k,v)},crypto:{randomUUID:()=> 'test-visitor-001'},setTimeout,console};
 context.window=context;context.globalThis=context;
 vm.createContext(context);return{context,doc,storage,get assigned(){return assigned;}};
}
(async()=>{
 for(const suffix of ['','?lang=en&game=egg&ref=usa','?lang=ru&game=unknown&ref=russia','?lang=ru&game=egg&ref=invalid%20ref']){
  const e=env('https://example.test/'+suffix);vm.runInContext(source,e.context);vm.runInContext(ru,e.context);assert.equal(e.context.GyaCampaign,undefined);assert.equal(e.context.GyaRuTranslate,undefined);
 }
 const russian=env('https://example.test/');
 russian.context.AbortController=AbortController;russian.context.clearTimeout=clearTimeout;russian.context.fetch=async()=>({ok:true,json:async()=>({country:'RU'})});
 vm.runInContext(source,russian.context);assert.equal(await russian.context.GyaCampaignGeo(),true);assert.ok(russian.assigned.includes('ref=organic_ru'));
 const us=env('https://example.test/');us.context.AbortController=AbortController;us.context.clearTimeout=clearTimeout;us.context.fetch=async()=>({ok:true,json:async()=>({country:'US'})});
 vm.runInContext(source,us.context);assert.equal(await us.context.GyaCampaignGeo(),false);assert.equal(us.assigned,null);
 const offline=env('https://example.test/');offline.context.AbortController=AbortController;offline.context.clearTimeout=clearTimeout;offline.context.fetch=async()=>{throw Error('offline')};
 vm.runInContext(source,offline.context);assert.equal(await offline.context.GyaCampaignGeo(),false);
 const english=env('https://example.test/',new Map([['gya_idioma','en']]));english.context.fetch=()=>{throw Error('must not perform geo lookup')};vm.runInContext(source,english.context);assert.equal(english.context.GyaCampaignGeo,undefined);
 const e=env('https://example.test/?lang=ru&game=egg&ref=russia');const events=[];
 e.context.obtenerSupa=()=>({from:()=>({upsert:async rows=>{events.push(...rows);return{error:null};}})});
 vm.runInContext(source,e.context);vm.runInContext(ru,e.context);assert.equal(e.doc.documentElement.lang,'ru');
 assert.equal(e.context.GyaRuTranslate('Continuar partida'),'Продолжить игру');assert.equal(e.context.GyaRuTranslate('Faltan 1.000'),'Осталось 1.000');assert.equal(e.context.GyaRuTranslate('💰 DINERO'),'💰 ДЕНЬГИ');
 let callback;assert.equal(e.context.GyaCampaign.start(false,cb=>callback=cb),true);assert.equal(typeof callback,'function');await callback();
 await new Promise(r=>setTimeout(r,20));assert.ok(e.assigned.includes('agarrame-un-huevo.html?lang=ru&game=egg&ref=russia'));assert.ok(events.some(x=>x.estado_juego.stage==='registration'));
 const g=env(e.assigned,e.storage);vm.runInContext(source,g.context);vm.runInContext(ru,g.context);g.context.GyaCampaign.bindClient(e.context.obtenerSupa);await g.context.GyaCampaign.track('play');assert.equal(g.context.gyaTraducir('Gallina Dorada'),'Золотая курица');assert.ok(events.some(x=>x.estado_juego.stage==='play'));assert.ok(events.some(x=>x.estado_juego.stage==='game'));
 const existing=env('https://example.test/?lang=ru&game=egg&ref=russia');vm.runInContext(source,existing.context);assert.equal(existing.context.GyaCampaign.start(true,()=>{throw Error('must not re-register');}),true);await new Promise(r=>setTimeout(r,20));assert.ok(existing.assigned);
 const index=fs.readFileSync('index.html','utf8'),game=fs.readFileSync('agarrame-un-huevo.html','utf8');assert.ok(index.includes('GyaCampaign?.start'));assert.ok(game.includes('GyaCampaign?.track("play")'));
 console.log('Campaign routing, Russian text, ES/EN isolation, existing profile, event sync (mock), and syntax passed.');
})().catch(e=>{console.error(e);process.exitCode=1;});
