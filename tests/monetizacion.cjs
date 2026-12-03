const assert=require("node:assert/strict");
const create=require("../gya-ads-controller.js");
(async()=>{
let time=0,allowed=true,shown=[],pauses=0,resumes=0,result=true;
const c=create({provider:{ready:()=>true,show:async k=>{shown.push(k);return result;}},eligible:()=>allowed,now:()=>time,pause:()=>pauses++,resume:()=>resumes++});
assert.equal(c.record(1),false);assert.equal(c.record(1),false);assert.equal(c.record(2),false);assert.equal(c.record(3),true);
assert.equal(await c.between(),true);assert.equal(await c.between(),false);
c.record(4);c.record(5);c.record(6);assert.equal(await c.between(),false);time=180000;assert.equal(await c.between(),true);
result=false;assert.equal(await c.reward(),false);result=true;assert.equal(await c.reward(),true);
allowed=false;assert.equal(await c.reward(),false);assert.equal(c.record(7),false);assert.equal(pauses,resumes);
assert.equal(await create().reward(),false);
let release;const d=create({eligible:()=>true,provider:{ready:()=>true,show:()=>new Promise(r=>release=r)}});const p=d.reward();assert.equal(await d.reward(),false);release(true);assert.equal(await p,true);
const e=create({eligible:()=>true,provider:{ready:()=>true,show:()=>{throw Error("offline")}}});assert.equal(await e.reward(),false);assert.equal(e.isBusy(),false);
console.log("OK: frecuencia, deduplicación, recompensa, exclusión, concurrencia y errores");
})().catch(e=>{console.error(e);process.exitCode=1});
