const test=require('node:test'),assert=require('node:assert/strict'),vm=require('node:vm'),fs=require('node:fs');
const html=fs.readFileSync('agarrame-un-huevo.html','utf8'),fx=fs.readFileSync('egg-rare-fx.js','utf8'),missions=fs.readFileSync('egg-missions.js','utf8');
const extract=(start,end)=>html.slice(html.indexOf(start),html.indexOf(end,html.indexOf(start)));
test('contact collects under machine independent of aim; no distant or obstructed pickup',()=>{const world={dist:(x,z)=>Math.hypot(x,z),suctionField:()=>true,clearPath:()=>true,camera:{position:{x:0,z:0}}};vm.createContext(world);vm.runInContext(extract('function machineContact(','function selection('),world);const e=(x,z)=>({o:{position:{x,z}}});assert.ok(world.machineContact(e(0,0),11));assert.ok(world.machineContact(e(-2,0),11));assert.equal(world.machineContact(e(3,0),11),null);assert.equal(world.machineContact(e(0,0),5),null);world.clearPath=()=>false;assert.equal(world.machineContact(e(0,0),11),null);world.clearPath=()=>true;world.suctionField=()=>false;assert.equal(world.machineContact(e(0,0),11),null)});
test('rare egg credit exactly once, no instant cash, feedback only on player pickup',()=>{const calls=[],state={bag:[],cards:{valuable:0},secrets:{},zone:0,zoneTaken:[0],cash:975},eggs=[];const w={state,eggs,zones:[{goal:100}],eggTypes:{gold:{value:100},normal:{value:1}},notice(){},fieldGoldCollected(){},animatePickup(){},removeEgg(e){eggs.splice(eggs.indexOf(e),1)},window:{eggRarePickupFX:(...a)=>calls.push(a)}};vm.createContext(w);vm.runInContext(extract('function takeEgg(','const pickupFX='),w);const e={units:1,type:'gold',original:true};eggs.push(e);assert.equal(w.takeEgg(e,1,state.bag),1);assert.equal(w.takeEgg(e,1,state.bag),0);assert.deepEqual(state.bag,[100]);assert.equal(state.zoneTaken[0],1);assert.equal(state.cash,975);assert.deepEqual(calls,[['gold',1,100,false]]);const other={units:1,type:'gold',original:false};eggs.push(other);assert.equal(w.takeEgg(other,1,[]),1);assert.equal(calls.length,1)});
test('all six rare egg effects render without gameplay changes and mission reward has separate wording',()=>{const nodes=[];class El{constructor(){this.style={};this.children=[]}setAttribute(){}append(...a){this.children.push(...a)}replaceChildren(){this.children=[]}remove(){}}const document={createElement:()=>new El(),body:{append:e=>nodes.push(e)}};const window={GYA_IDIOMA:'es',matchMedia:()=>({matches:true})};vm.runInNewContext(fx,{window,document,setTimeout:()=>1,clearTimeout:()=>{}});const flat=x=>[x,...x.children.flatMap(flat)];for(const type of ['gold','diamond','rainbow','ancient','giant','night']){window.eggRarePickupFX(type,1,100);assert.ok(flat(nodes[0]).some(x=>x.textContent==='¡HUEVO ESPECIAL!'))}window.eggRarePickupFX('gold',1,90,true);assert.ok(flat(nodes[0]).some(x=>x.textContent==='¡EVENTO COMPLETADO!'));assert.ok(flat(nodes[0]).some(x=>x.textContent===' +$90'));assert.match(missions,/ctx\.special\?\.\(d\[0\],cash\(d\)\)/)});

test('wild golden egg waits 5–10 minutes after collection, never stacks and preserves hen output',()=>{
 const field=[],spawn=[],state={zone:0,zoneFields:{},fieldGoldRemaining:300};const w={state,eggs:field,document:{hidden:false},cardDelay:()=>450,fieldPosition:()=>({x:1,z:2}),egg(x,z,original,units,type,source){spawn.push(type);field.push({type,source,units});return true},save(){}};
 vm.createContext(w);vm.runInContext(extract('function fieldGoldCollected(','function fieldPosition('),w);
 w.updateFieldGold(299);assert.equal(spawn.length,0);w.updateFieldGold(1);assert.equal(spawn.length,1);w.updateFieldGold(900);assert.equal(spawn.length,1);
 field.length=0;w.fieldGoldCollected();assert.equal(state.fieldGoldRemaining,450);w.updateFieldGold(449);assert.equal(spawn.length,1);
 field.push({type:'gold',source:'hen'});w.updateFieldGold(1);assert.equal(spawn.length,2);
 field.length=0;state.zoneFields[1]=[[1,2,1,1,'gold','field']];w.fieldGoldCollected();w.updateFieldGold(900);assert.equal(spawn.length,2);assert.equal(state.fieldGoldRemaining,450);
 state.zoneFields[1]=[];w.document.hidden=true;w.updateFieldGold(900);assert.equal(spawn.length,2);assert.equal(state.fieldGoldRemaining,450);
 assert.doesNotMatch(extract('function randomEggType(','function egg('),/return 'gold'/);assert.match(html,/if\(variant==='gold'\)return 240\+rand\(\)\*60/);
 assert.match(html,/if\(s.spawn&&s.spawn.zone!==state.zone&&cardRewardModel\)cardRemoveModel\(\)/);
});

test('golden hen colors every mesh and restores the normal palette when carried variant changes',()=>{
 const white={},orange={},comb={},black={},wood={},gold={},henGoldDetail={},henGoldEye={};
 const meshes=[white,white,orange,black,comb,wood].map(material=>({isMesh:true,material,userData:{}}));
 const group={userData:{},traverse(fn){meshes.forEach(fn)}};
 const world={white,black,gold,henGoldDetail,henGoldEye};vm.createContext(world);vm.runInContext(extract('function setHenPalette(','function hen('),world);
 world.setHenPalette(group,'gold');assert.deepEqual(meshes.map(m=>m.material),[gold,gold,henGoldDetail,henGoldEye,henGoldDetail,henGoldDetail]);
 world.setHenPalette(group,'gold');world.setHenPalette(group,'normal');assert.deepEqual(meshes.map(m=>m.material),[white,white,orange,black,comb,wood]);
 world.setHenPalette(group,'gold');assert.deepEqual(meshes.map(m=>m.material),[gold,gold,henGoldDetail,henGoldEye,henGoldDetail,henGoldDetail]);
 assert.match(html,/setHenPalette\(o,variant\)/);assert.match(html,/if\(heldHen\.visible\)setHenPalette\(heldHen,carriedHenVariant\)/);
});
