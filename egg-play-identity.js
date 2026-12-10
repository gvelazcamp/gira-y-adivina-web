/* Device-local checkout identity. No login is created for guest players. */
window.createEggPlayIdentity=function(storage,random,device){
 const keyName='eggPlayGuestCredential_v1_'+encodeURIComponent((storage.getItem('gya_nombre')||'').trim().toLowerCase());
 const read=()=>{const value=storage.getItem(keyName);return /^[a-f0-9]{64}$/.test(value||'')?value:null};
 const key=()=>{let value=read();if(!value){value=Array.from(random(new Uint8Array(32)),n=>n.toString(16).padStart(2,'0')).join('');storage.setItem(keyName,value)}return value};
 const id=()=> 'guest:'+device();
 const select=(session,saveOwner,available)=>{if(available&&(!session||saveOwner===id()||(!saveOwner&&read()))){key();return {id:id(),guest:true}}return {id:session?.user?.id||null,guest:false}};
 const request=(payload,session,identity,isGuest)=>{if(isGuest){if(identity!==id())throw Error('guest_identity');return {body:{...payload,guest_key:key()},headers:{'Content-Type':'application/json'}}}if(!session||session.user.id!==identity)throw Error('auth');return {body:payload,headers:{'Content-Type':'application/json',Authorization:'Bearer '+session.access_token}}};
 async function link(session,saveOwner,save){
  const credential=read(),uid=session?.user?.id;
  if(!credential||!uid||saveOwner&&saveOwner!==id()&&saveOwner!==uid)return false;
  const res=await fetch('https://qfeubudlnoogwzozywph.supabase.co/functions/v1/gya-egg-google-play',{method:'POST',headers:{'Content-Type':'application/json',Authorization:'Bearer '+session.access_token},body:JSON.stringify({accion:'link_guest',guest_key:credential})});
  const result=await res.json();if(!res.ok||!result.ok)throw Error('link_guest');if(!result.known)return false;
  if(!save(uid))throw Error('link_save');
  storage.removeItem(keyName);return true;
 }
 return {read,key,id,select,request,link,clear:()=>storage.removeItem(keyName)};
};