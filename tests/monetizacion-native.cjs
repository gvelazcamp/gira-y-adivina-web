const assert=require("node:assert/strict");
const create=require("../gya-ads-native-provider.js");
(async()=>{
 const events={};let eligible=true,sent=[];
 const host={addEventListener:(key,fn)=>events[key]=fn};
 const provider=create({host,origin:"android-app://girayadivina.com/io.github.gvelazcamp.twa",eligible:()=>eligible,random:()=>"aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa",timeout:40});
 const port={postMessage:m=>sent.push(JSON.parse(m)),close(){},start(){}};
 const hello=JSON.stringify({v:1,type:"gya-admob-hello",session:"bbbbbbbb-bbbb-4bbb-8bbb-bbbbbbbbbbbb"});
 for(const origin of ["https://example.com","https://girayadivina.com","null","android-app://girayadivina.com/other.package"]){events.message({origin,source:null,data:hello,ports:[port]});assert.equal(provider.ready(),false);}
 events.message({origin:"android-app://girayadivina.com/io.github.gvelazcamp.twa",source:{},data:hello,ports:[port]});assert.equal(provider.ready(),false);
 events.message({origin:"android-app://girayadivina.com/io.github.gvelazcamp.twa",source:null,data:"",ports:[port]});
 assert.equal(provider.ready(),false);
 assert.equal(sent.at(-1).type,"gya-admob-web-ready");
 assert.equal(await provider.show("rewarded"),false);
 port.onmessage({data:hello});assert.equal(provider.ready(),true);
 let p=provider.show("rewarded");assert.equal(await provider.show("rewarded"),false);
 const r={...sent.at(-1),type:"gya-admob-result",earned:true};
 port.onmessage({data:JSON.stringify({...r,id:"wrong"})});assert.equal(provider.ready(),false);
 port.onmessage({data:JSON.stringify(r)});assert.equal(await p,true);
 p=provider.show("rewarded");port.onmessage({data:JSON.stringify({...sent.at(-1),type:"gya-admob-result",earned:false})});assert.equal(await p,false);
 p=provider.show("rewarded");eligible=false;port.onmessage({data:JSON.stringify({...sent.at(-1),type:"gya-admob-result",earned:true})});assert.equal(await p,false);
 eligible=true;p=provider.show("interstitial");assert.equal(await p,false);assert.equal(provider.ready(),false);
 console.log("OK native provider: origin, session, request correlation, cancellation, timeout, exclusion");
})().catch(e=>{console.error(e);process.exitCode=1});
