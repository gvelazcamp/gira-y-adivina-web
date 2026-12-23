/* Duelo de Conocimiento: agrega BOT, voz y sala online sin alterar otros juegos. */
(()=>{
"use strict";
const $dc=id=>document.getElementById(id);
const originalStart=start, originalNextQuestion=nextQuestion, originalRightAnswer=rightAnswer, originalFinish=finish, originalReset=resetToConfig;
let mode="bot", botHandle=0, botError=30, online=null, mic=null, micWanted=false, micRunning=false, micBlocked=false, micToken=0, micStartupTimer=0, micAudioTimer=0, lastSpeech="",lastSpeechAt=0, remoteState=0, lastRevealTurn=-1;
const alphabet="ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
/* Juegos en la tele (?tv=1): la tele muestra el Duelo y el micrófono es el celular
   del jugador (tele.js manda lo que oye con dueloTV.voz). */
const MIC_EXTERNO=new URLSearchParams(location.search).get("tv")==="1";
const uniqueId=()=>Math.random().toString(36).slice(2,10);
const nameSafe=s=>String(s||"Jugador").trim().slice(0,14).replace(/[<>]/g,"");
const roomCode=()=>Array.from({length:4},()=>alphabet[Math.floor(Math.random()*alphabet.length)]).join("");
const place=$dc("setup-form");
const modeBox=document.createElement("div");
modeBox.className="dc-extra";
modeBox.innerHTML='<span class="dc-section-label">¿Contra quién jugás?</span><div class="dc-mode-choices"><button type="button" data-mode="bot" aria-pressed="true"><img class="dc-ico" src="assets/duelo/arte/rival_virtual.webp" alt="" aria-hidden="true"> <b>Rival virtual</b></button><button type="button" data-mode="local" aria-pressed="false"><img class="dc-ico" src="assets/duelo/arte/mismo_celular.webp" alt="" aria-hidden="true"> <b>Mismo celular</b></button><button type="button" data-mode="online" aria-pressed="false"><img class="dc-ico" src="assets/duelo/arte/con_amigo.webp" alt="" aria-hidden="true"> <b>Con un amigo</b></button></div><select id="dc-mode" aria-label="Modo de juego" hidden><option value="bot">Contra un BOT</option><option value="local">Dos jugadores aquí</option><option value="online">Online con un amigo</option></select><div id="dc-bot-fields"><details class="dc-bot-details"><summary>⚙ Ajustar dificultad del rival <span id="dc-bot-percent">30%</span></summary><label class="dc-field" for="dc-bot-error">Probabilidad de error<input id="dc-bot-error" type="range" min="10" max="70" step="5" value="30"/></label></details></div><div id="dc-online-fields" hidden><div class="dc-room-choices"><button type="button" data-room="create" aria-pressed="true">📱 Crear sala</button><button type="button" data-room="join" aria-pressed="false">🔑 Unirme</button></div><select id="dc-room-choice" aria-label="Crear o unirse a sala" hidden><option value="create">Crear sala</option><option value="join">Unirme a una sala</option></select><label class="dc-field" id="dc-room-code-field" for="dc-room-code" hidden>Código de 4 caracteres<input id="dc-room-code" placeholder="ABCD" maxlength="4" autocomplete="off" autocapitalize="characters"/></label><small>Cada participante juega desde su celular. Se sortea quién empieza y después se turnan.</small></div><div id="dc-room-lobby" hidden><strong>Sala <span id="dc-room-code-display"></span></strong><div id="dc-room-roster"></div><div class="dc-room-actions"><button type="button" id="dc-room-copy">📋 Copiar invitación</button><button type="button" id="dc-room-whatsapp">📲 WhatsApp</button><button type="button" id="dc-room-start">🎲 Empezar duelo</button><button type="button" id="dc-room-cancel">✕ Salir</button></div><p id="dc-room-message" role="status"></p></div><div id="dc-room-status" role="status"></div>';
place.querySelector("#dc-mode-slot").append(modeBox);
const answerBox=document.createElement("div");
answerBox.className="dc-answer-choice";
answerBox.innerHTML='<span class="dc-section-label">Responder</span><div class="dc-answer-buttons"><button type="button" data-answer="voice" aria-pressed="true"><img class="dc-ico" src="assets/duelo/arte/voz.webp" alt="" aria-hidden="true"> Voz</button><button type="button" data-answer="text" aria-pressed="false"><img class="dc-ico" src="assets/duelo/arte/escribir.webp" alt="" aria-hidden="true"> Escribir</button></div><select id="dc-answer" aria-label="Cómo responder" hidden><option value="voice">Con el micrófono</option><option value="text">Escribiendo</option></select>';
place.querySelector("#dc-answer-slot").append(answerBox);
const css=document.createElement("style");
css.textContent=".dc-extra{border:1px solid #7353a3;border-radius:18px;padding:14px;margin:12px 0;background:#170e2b}.dc-row{display:grid;grid-template-columns:1fr 1fr;gap:12px}.dc-field{display:block;text-align:left;font-weight:850;color:#fce9c3;font-size:12px;margin-bottom:8px}.dc-field select,.dc-field input:not([type=range]){width:100%;margin-top:6px;padding:11px;border-radius:10px;border:1px solid #8967ba;color:#fff;background:#2a1848}.dc-field input[type=range]{width:100%;accent-color:#ffca37;display:block;margin-top:14px}#dc-room-status{margin-top:6px;color:#38e8d7;font-size:13px;font-weight:750;overflow-wrap:anywhere}#dc-room-status button{border:1px solid #ffc633;border-radius:12px;background:#ffc633;color:#24133c;padding:9px 15px;margin-top:8px;font-weight:900}#dc-voice{margin:8px auto 4px;display:block;background:#ffc633;color:#231137;border:0;border-radius:14px;padding:11px 16px;font-weight:950;box-shadow:0 4px #ac6a07}#dc-voice.ok{background:#32d5ba}#dc-text-option{font-size:11px;background:none;color:#d6caed;border:0;text-decoration:underline;margin:8px auto;display:block}.dc-hidden{display:none!important}@media(max-width:480px){.dc-row{grid-template-columns:1fr}.dc-extra{padding:11px}}";
document.head.append(css);
const voiceBtn=document.createElement("button");voiceBtn.id="dc-voice";voiceBtn.type="button";voiceBtn.textContent="🎙 ACTIVAR MICRÓFONO";
const textBtn=document.createElement("button");textBtn.id="dc-text-option";textBtn.type="button";textBtn.textContent="⌨️ Responder escribiendo";
$dc("answer-form").before(voiceBtn);$dc("answer-form").after(textBtn);
const modeSel=$dc("dc-mode"),answerSel=$dc("dc-answer"),roomChoice=$dc("dc-room-choice"),roomInput=$dc("dc-room-code");
function syncSetup(){
 mode=modeSel.value;
 if(online&&mode!=="online")stopOnline();
 place.classList.toggle("dc-online",mode==="online");
 place.classList.toggle("dc-online-joining",mode==="online"&&roomChoice.value==="join");
 modeBox.querySelectorAll("[data-mode]").forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.mode===mode)));
 $dc("dc-bot-fields").hidden=mode!=="bot";
 $dc("input1").disabled=mode==="bot"||mode==="online";
 $dc("input1").value=mode==="bot"?"Sofía":mode==="online"?"Amigo":($dc("input1").dataset.local||"Sofía");
 $dc("dc-rival-label").textContent=mode==="bot"?"Rival virtual":mode==="online"?"Rival online":"Jugador 2";
 modeBox.querySelectorAll("[data-room]").forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.room===roomChoice.value)));
 $dc("dc-room-code-field").hidden=roomChoice.value!=="join";
 roomInput.disabled=roomChoice.value!=="join";
 if(mode==="online"){place.querySelector(".primary[type=submit]").textContent=roomChoice.value==="create"?"▶ CREAR SALA":"▶ UNIRME A SALA";}
 else place.querySelector(".primary[type=submit]").textContent="▶ EMPEZAR DUELO";
 if(!online)$dc("dc-room-status").textContent="";
 renderLobby();
}
modeSel.addEventListener("change",syncSetup);
modeBox.querySelectorAll("[data-mode]").forEach(b=>b.onclick=()=>{modeSel.value=b.dataset.mode;syncSetup();});
$dc("input1").addEventListener("input",()=>{if(modeSel.value==="local")$dc("input1").dataset.local=$dc("input1").value;});
roomChoice.addEventListener("change",syncSetup);
modeBox.querySelectorAll("[data-room]").forEach(b=>b.onclick=()=>{roomChoice.value=b.dataset.room;syncSetup();});
$dc("dc-bot-error").addEventListener("input",()=>{$dc("dc-bot-percent").textContent=$dc("dc-bot-error").value+"%"});
function nombrePerfil(){let n="";try{n=(localStorage.getItem("gya_nombre")||"").trim();}catch(e){}return n.slice(0,14);}
if(!$dc("input0").value.trim())$dc("input0").value=nombrePerfil();
try{const cats=JSON.parse(localStorage.getItem("gya_duelo_categorias")||"null");if(Array.isArray(cats)&&cats.length)document.querySelectorAll("input[name=category]").forEach(x=>{x.checked=cats.includes(x.value)});}catch(e){}
document.querySelectorAll("input[name=category]").forEach(x=>x.addEventListener("change",()=>{try{localStorage.setItem("gya_duelo_categorias",JSON.stringify([...document.querySelectorAll("input[name=category]:checked")].map(y=>y.value)));}catch(e){}}));
answerSel.addEventListener("change",syncAnswer);
answerBox.querySelectorAll("[data-answer]").forEach(b=>b.onclick=()=>{answerSel.value=b.dataset.answer;syncAnswer();});
function syncAnswer(){
 const voice=answerSel.value==="voice";
 answerBox.querySelectorAll("[data-answer]").forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.answer===answerSel.value)));
 voiceBtn.classList.toggle("dc-hidden",!voice);$dc("answer-form").classList.toggle("dc-hidden",voice);
 textBtn.textContent=voice?"⌨️ Responder escribiendo":"🎙 Probar micrófono";
 $dc("mic-panel").setAttribute("aria-label",voice?"Responder hablando":"Responder escribiendo");
 if(!voice){stopMic();if(online?.micWaiting)onlineReadyAfterNarration();}
 else if((phase==="playing"&&canAnswer())||phase==="selecting")startMic();
}
textBtn.onclick=()=>{answerSel.value=answerSel.value==="voice"?"text":"voice";micBlocked=false;syncAnswer();if(answerSel.value==="text"&&phase==="playing"&&canAnswer())$dc("answer-input").focus()};
const micErrorText={ "not-allowed":"Permiso rechazado. Tocá el icono del candado en Chrome y permití el micrófono.", "service-not-allowed":"Chrome no permite reconocimiento de voz en este dispositivo.", "audio-capture":"No se detecta un micrófono. Revisá los permisos del teléfono.", "network":"El reconocimiento necesita conexión a internet." };
function micNote(s){voiceBtn.textContent=s}
function micFallback(message){
 clearTimeout(micStartupTimer);
 if(MIC_EXTERNO){micExternoListo();return;}
 answerSel.value="text";syncAnswer();
 if(mode==="bot"&&phase==="waiting-mic"&&active===0)beginTimedTurn(false);
 $dc("feedback").className="feedback fail";$dc("feedback").textContent=message+" Podés responder escribiendo.";
 if(phase==="playing"&&canAnswer())$dc("answer-input").focus();
}
async function startMic(){if(phase==='finished')return;
 if(answerSel.value!=="voice"||micWanted||micBlocked||(phase==="announcing"&&!online?.micWaiting)||(phase==="playing"&&!canAnswer()))return;
 if(MIC_EXTERNO){const token=++micToken;micWanted=true;micBlocked=false;micRunning=false;micNote("📱 ACTIVANDO EL CELULAR...");clearTimeout(micAudioTimer);micAudioTimer=setTimeout(()=>{if(token===micToken)micExternoListo()},4000);return;}
 if(!window.SpeechRecognition&&!window.webkitSpeechRecognition){micFallback("Este navegador no tiene reconocimiento de voz.");return;}
 if(!window.isSecureContext){micFallback("El micrófono necesita HTTPS.");return;}
 const token=++micToken;
 micWanted=true;micBlocked=false;
 micNote("🎙 CONECTANDO AUDIO...");
 try{
   if(!micWanted||token!==micToken)return;
   if(!mic){const Ctor=window.SpeechRecognition||window.webkitSpeechRecognition;mic=new Ctor();const instance=mic;mic.lang="es-UY";mic.continuous=true;mic.interimResults=true;mic.maxAlternatives=5;
     mic.onstart=()=>{if(mic!==instance||token!==micToken)return;micRunning=true;micNote("🎙 CONECTANDO AUDIO...");clearTimeout(micAudioTimer);micAudioTimer=setTimeout(()=>{if(mic!==instance||token!==micToken||!canAnswer())return;if(phase==="waiting-mic")beginTimedTurn(false);else if(online?.micWaiting)onlineReadyAfterNarration()},1800);};
     mic.onaudiostart=()=>{if(mic!==instance||token!==micToken)return;micRunning=true;clearTimeout(micAudioTimer);voiceBtn.classList.add("ok");micNote("🎙 ESCUCHANDO");if(mode==="bot"&&phase==="waiting-mic"&&active===0)beginTimedTurn(false);if(online?.micWaiting&&canAnswer())onlineReadyAfterNarration();if(phase==="playing"&&canAnswer())setMicLabel("TE ESCUCHAMOS",`Respondé, ${players[active].name}`,true);};
     mic.onresult=e=>{if(mic!==instance||token!==micToken)return;
       const lista=[];for(let i=e.resultIndex;i<e.results.length;i++){const result=e.results[i];lista.push({alts:Array.from(result).map(x=>String(x.transcript||"")),isFinal:!!result.isFinal});}
       procesarVoz(lista);
     };
     mic.onerror=e=>{if(mic!==instance||token!==micToken)return;micRunning=false;clearTimeout(micAudioTimer);let err=e.error||"";if(["not-allowed","service-not-allowed","audio-capture","network"].includes(err)){micBlocked=true;micWanted=false;micFallback(micErrorText[err]||"Micrófono no disponible.");}else micNote("🎙 Micrófono interrumpido. Reintentar.");};
     mic.onend=()=>{if(mic!==instance||token!==micToken)return;micRunning=false;clearTimeout(micAudioTimer);voiceBtn.classList.remove("ok");if(mode==="bot"&&phase==="playing"&&active===0&&answerSel.value==="voice"&&question&&!question.answered){phase="waiting-mic";pauseClock();updatePlayers();setMicLabel("RECONECTANDO MICRÓFONO","Tu reloj está pausado.",false);const pending=question;micStartupTimer=setTimeout(()=>{if(mode==="bot"&&phase==="waiting-mic"&&question===pending)micFallback("No se pudo reconectar el micrófono.")},8000)}if(micWanted&&!micBlocked)setTimeout(()=>{if(mic===instance&&token===micToken&&micWanted&&!micRunning&&canAnswer()){try{mic.start()}catch(e){}}},450);};
   }
   if(!micRunning)try{mic.start()}catch(e){micFallback("No se pudo iniciar el micrófono.");}
 }catch(e){if(token!==micToken)return;micWanted=false;micBlocked=true;micFallback("Permiso de micrófono no habilitado.");}
}
/* Lo que se oyó (del micrófono de este equipo o del celular, en la tele):
   lista de resultados {alts:[transcripciones], isFinal}. */
function procesarVoz(lista){
 if(!micWanted||!question||!canAnswer())return;
 if(mode==="bot"&&phase==="waiting-mic"&&active===0){micRunning=true;clearTimeout(micAudioTimer);beginTimedTurn(false)}
 if(phase!=="playing")return;
 let wrongFlag="";
 for(const result of lista){for(const alt of result.alts||[]){
   const candidate=String(alt||"").trim();
   if(!candidate)continue;
   if(result.isFinal&&normalize(candidate)==="paso"){passTurn();return;}
   if(result.isFinal&&!wrongFlag&&((question.category==="banderas"&&(countriesSpoken(candidate).length||normalize(candidate).includes("inglaterra")))||(isImageQuestion(question)&&openAnswer(candidate,question.category))))wrongFlag=candidate;
   if(!isRightAnswer(candidate,question))continue;
   const key=candidate.toLocaleLowerCase('es-UY'),now=Date.now();if(key===lastSpeech&&now-lastSpeechAt<1500)return;
   lastSpeech=key;lastSpeechAt=now;applyAnswer(candidate);return;
 }
 const heard=String((result.alts||[])[0]||"").trim();
 if(heard){setMicLabel("TE ESCUCHAMOS","Oí: «"+heard+"»",true);if(result.isFinal&&!wrongFlag){$dc("feedback").className="feedback fail";$dc("feedback").textContent=question.category==="banderas"?"No entendí un país. Repetí tu respuesta.":openAnswerHint(heard,question)||"No es correcto. Probá otra vez.";playTone(210,.08,'triangle');}}
 }
 if(wrongFlag)passTurn(wrongFlag);
}
/* En la tele: el celular avisó que ya escucha (o pasaron 4 s). */
function micExternoListo(){
 if(!MIC_EXTERNO||!micWanted)return;
 clearTimeout(micAudioTimer);micRunning=true;voiceBtn.classList.add("ok");micNote("🎙 ESCUCHANDO EN EL CELULAR");
 if(mode==="bot"&&phase==="waiting-mic"&&active===0)beginTimedTurn(false);
 if(phase==="playing"&&canAnswer())setMicLabel("TE ESCUCHAMOS",`Respondé, ${players[active].name}`,true);
}
voiceBtn.onclick=()=>{if(micRunning){stopMic();return;}micBlocked=false;micWanted=false;startMic()};
function stopMic(){++micToken;clearTimeout(micStartupTimer);clearTimeout(micAudioTimer);micWanted=false;micRunning=false;voiceBtn.classList.remove("ok");const previous=mic;mic=null;if(previous){try{previous.abort()}catch(e){}}micNote("🎙 ACTIVAR MICRÓFONO")}
function canAnswer(){
 if(mode==="bot")return active===0;
 if(mode==="online"&&online)return active===(online.host?0:1);
 return true;
}
window.dueloPuedeResponder=canAnswer;
/* El reconocimiento de voz puede devolver "treinta y dos" en vez de "32". */
const numberWords={cero:0,un:1,uno:1,una:1,dos:2,tres:3,cuatro:4,cinco:5,seis:6,siete:7,ocho:8,nueve:9,diez:10,once:11,doce:12,trece:13,catorce:14,quince:15,dieciseis:16,diecisiete:17,dieciocho:18,diecinueve:19,veinte:20,veintiuno:21,veintiun:21,veintidos:22,veintitres:23,veinticuatro:24,veinticinco:25,veintiseis:26,veintisiete:27,veintiocho:28,veintinueve:29,treinta:30,cuarenta:40,cincuenta:50,sesenta:60,setenta:70,ochenta:80,noventa:90,cien:100,ciento:100,doscientos:200,trescientos:300,cuatrocientos:400,quinientos:500,seiscientos:600,setecientos:700,ochocientos:800,novecientos:900,mil:1000};
function spokenNumber(text){
 let raw=String(text||"").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/−/g,"-").replace(/[^a-z0-9ñ -]/g," ").replace(/\s+/g," ").trim().replace(/^(la respuesta es|el resultado es|es|son|igual a)\s+/g,"").trim();
 if(/^-?\d+$/.test(raw))return Number(raw);
 let negative=false;if(raw.startsWith("menos ")){negative=true;raw=raw.slice(6)}
 let result=0,current=0,valid=false;
 for(const word of raw.split(/\s+/)){
   if(word==="y")continue;
   if(!Object.prototype.hasOwnProperty.call(numberWords,word))return null;
   valid=true;const val=numberWords[word];
   if(val===1000){result+=Math.max(current,1)*1000;current=0;}
   else if(val>=100)current+=val;
   else current+=val;
 }
 return valid?(negative?-1:1)*(result+current):null;
}
const baseIsRightAnswer=isRightAnswer;
isRightAnswer=function(v,q){
 if(q&&q.category==="matematica"){const n=spokenNumber(v);return n!==null&&n===Number(q.answer)}
 return baseIsRightAnswer(v,q);
};
function applyAnswer(value){
 if(phase!=="playing"||!question||!canAnswer())return;
 if(!isRightAnswer(value,question)){if(question.category==="banderas"||isImageQuestion(question))passTurn(value);else $dc("feedback").textContent=openAnswerHint(value,question)||"No es correcto. Seguí intentando.";return;}
 if(mode==="online"&&online&&!online.host){sendOnline("guess",{guess:value});$dc("feedback").textContent="Respuesta enviada. Esperando validación...";return;}
 rightAnswer(value);
}
const originalForm=$dc("answer-form");
originalForm.addEventListener("submit",e=>{
 if(mode==="online"&&online&&!online.host&&phase==="playing"){e.stopImmediatePropagation();e.preventDefault();const v=$dc("answer-input").value.trim();if(normalize(v)==="paso")passTurn();else if(v)applyAnswer(v);}
},true);
function botWrongAnswer(q){
 if(q.category==="matematica")return String(Number(q.answer)+(Math.random()<.5?-1:1)*(1+Math.floor(Math.random()*3)));
 if(q.category==="banderas"){
   const choices=allCodes.filter(code=>code!==q.code);
   return COUNTRY_NAMES[choices[Math.floor(Math.random()*choices.length)]];
 }
 if(isImageQuestion(q)){
   const choices=IMAGE_ITEMS[q.category].filter(item=>item.answer!==q.answer&&item.atlasIndex===q.atlasIndex);
   const alternatives=choices.length?choices:IMAGE_ITEMS[q.category].filter(item=>item.answer!==q.answer);
   return alternatives[Math.floor(Math.random()*alternatives.length)]?.answer;
 }
 const choices=PEOPLE[q.category].filter(person=>normalize(person.name)!==normalize(q.person.name));
 return choices[Math.floor(Math.random()*choices.length)]?.name;
}
function botTurn(){
 clearTimeout(botHandle);
 if(mode!=="bot"||phase!=="playing"||active!==1||!question)return;
 const currentQuestion=question;
 const pace=Math.random();
 const speed=pace<.3?650+Math.floor(Math.random()*750):pace<.8?1500+Math.floor(Math.random()*1400):3000+Math.floor(Math.random()*1600);
 const dif=currentQuestion.person?.dif||currentQuestion.level||2;const factor=dif<=1?.35:dif>=3?1.5:1;const mistake=Math.random()*100<Math.min(90,botError*factor);
 botHandle=setTimeout(()=>{
   if(mode!=="bot"||phase!=="playing"||active!==1||question!==currentQuestion)return;
   if(mistake){passTurn(botWrongAnswer(currentQuestion));}
   else if(isImageQuestion(question))rightAnswer(question.answer);
   else rightAnswer("BOT");
 },speed);
}
function turnCue(bot){
 playTone(bot?440:740,.12,'sine',.055);
 setTimeout(()=>{if(phase==="playing"&&active===(bot?1:0))playTone(bot?330:940,.16,'sine',.055)},130);
}
const baseNext=nextQuestion;
window.dueloPreparaTurno=()=>mode==="bot"||(mode==="online"&&!!online?.host);
const wait=ms=>new Promise(resolve=>setTimeout(resolve,ms));
/* 23/12/2026 (Gonzalo: «en la tele no dice la pregunta, como en el cel»): en la tele el Duelo corre en un iframe y Android TV
   no deja hablar a la voz desde adentro del iframe (no tiene "toque" propio). En la tele se habla con la voz de la página
   de la tele (misma web), la que ya usan el Rosco y ¿Qué número soy?, con voz de hombre si hay. */
const VOZ_W=(()=>{try{if(MIC_EXTERNO&&window.parent!==window&&window.parent.speechSynthesis)return window.parent;}catch(e){}return window;})();
function cancelNarration(){try{VOZ_W.speechSynthesis?.cancel()}catch(e){}}
function speak(text,maxMs=5500){
 if(!soundOn||!VOZ_W.speechSynthesis||!VOZ_W.SpeechSynthesisUtterance||phase==='finished')return Promise.resolve();
 return new Promise(resolve=>{
   let done=false;const complete=()=>{if(done)return;done=true;clearTimeout(timeout);resolve()};
   const timeout=setTimeout(()=>{cancelNarration();complete()},maxMs);
   try{const utterance=new VOZ_W.SpeechSynthesisUtterance(text);utterance.lang="es-UY";utterance.rate=.9;if(VOZ_W!==window){try{const v=VOZ_W.obtenerVozMasculina?.("es-UY");if(v)utterance.voice=v;}catch(e){}try{VOZ_W.speechSynthesis.resume();}catch(e){}}utterance.onend=complete;utterance.onerror=complete;VOZ_W.speechSynthesis.speak(utterance)}catch(e){complete()}
 });
}
function questionForVoice(q){
 if(q.category==="matematica")return `¿Cuánto da ${String(q.math||"").replace(/[×*]/g," por ").replace(/[÷/]/g," dividido ").replace(/\+/g," más ").replace(/[−-]/g," menos ")}?`;
 return q.label;
}
function onlineMaybeBeginTurn(){
 if(mode!=="online"||!online?.host||phase!=="announcing"||!online.localReady||!online.guestReady)return;
 online.micWaiting=false;clearTimeout(micStartupTimer);phase="playing";
 const mine=active===0;
 $dc("answer-input").disabled=!mine;$dc("answer-submit").disabled=!mine;
 $dc("feedback").className="feedback";
 $dc("feedback").textContent=mine?`¡Respondé ahora, ${players[0].name}!`:`Responde ${players[1].name}. Tu reloj está pausado.`;
 setMicLabel(mine?"TE TOCA RESPONDER":"RIVAL JUGANDO",mine?"Ahora corre tu reloj.":"Tu reloj está pausado.",mine&&micRunning);
 prevTick=performance.now();pauseClock();raf=requestAnimationFrame(tick);updatePlayers();sendSnapshot();
 if(mine&&answerSel.value==="text"&&$dc("answer-form").offsetParent!==null)$dc("answer-input").focus();
}
function onlineReadyAfterNarration(){
 if(mode!=="online"||!online||online.readySentTurn===turn||phase!=="announcing")return;
 online.readySentTurn=turn;online.micWaiting=false;clearTimeout(micStartupTimer);
 if(online.host){online.localReady=true;onlineMaybeBeginTurn();}
 else sendOnline("ready",{turn});
}
async function onlineNarrateHost(){
 const room=online,currentQuestion=question,currentTurn=turn;
 room.localReady=false;room.guestReady=false;room.readySentTurn=-1;room.micWaiting=false;
 stopMic();cancelNarration();
 $dc("feedback").className="feedback";$dc("feedback").textContent="Escuchá la pregunta; los relojes están pausados.";
 setMicLabel("PREGUNTA PARA "+upper(players[active].name),"El reloj empieza al terminar la lectura y activar el micrófono.",false);
 updatePlayers();sendSnapshot();
 await Promise.all([wait(2400),speak(`Turno de ${players[active].name}. ${questionForVoice(currentQuestion)}`)]);
 if(online!==room||phase!=="announcing"||question!==currentQuestion||turn!==currentTurn)return;
 if(active===0&&answerSel.value==="voice"){
   room.micWaiting=true;setMicLabel("ACTIVANDO MICRÓFONO","El reloj sigue pausado.",false);
   micStartupTimer=setTimeout(()=>{if(online===room&&room.micWaiting)micFallback("El micrófono tardó demasiado en activarse.")},8000);
   startMic();
 }else onlineReadyAfterNarration();
}
async function onlineNarrateGuest(){
 const room=online,currentQuestion=question,currentTurn=turn;
 if(room.guestNarrationTurn===currentTurn)return;
 room.guestNarrationTurn=currentTurn;room.readySentTurn=-1;room.micWaiting=false;
 stopMic();cancelNarration();
 $dc("feedback").className="feedback";$dc("feedback").textContent="Escuchá la pregunta; los relojes están pausados.";
 setMicLabel("PREGUNTA PARA "+upper(players[active].name),"Esperá a que termine la lectura.",false);
 await Promise.all([wait(2400),speak(`Turno de ${players[active].name}. ${questionForVoice(currentQuestion)}`)]);
 if(online!==room||phase!=="announcing"||turn!==currentTurn||questionKey(question)!==questionKey(currentQuestion))return;
 if(active===1&&answerSel.value==="voice"){
   room.micWaiting=true;setMicLabel("ACTIVANDO MICRÓFONO","Tu reloj sigue pausado.",false);
   micStartupTimer=setTimeout(()=>{if(online===room&&room.micWaiting)micFallback("El micrófono tardó demasiado en activarse.")},8000);
   startMic();
 }else onlineReadyAfterNarration();
}
function beginTimedTurn(bot){
 if(mode!=="bot"||!question||question.answered||!['announcing','waiting-mic'].includes(phase))return;
 clearTimeout(micStartupTimer);phase="playing";voiceBtn.disabled=bot;
 $dc("answer-input").disabled=bot;$dc("answer-submit").disabled=bot;
 $dc("feedback").textContent=bot?players[1].name+" está pensando…":"¡Respondé ahora, "+players[0].name+"!";
 setMicLabel(bot?upper(players[1].name)+" ESTÁ PENSANDO":"TE TOCA RESPONDER",bot?"Esperá su respuesta; tu reloj está pausado.":"Ahora corre tu reloj.",!bot&&micRunning);
 prevTick=performance.now();pauseClock();raf=requestAnimationFrame(tick);updatePlayers();
 if(bot){micNote("🎙 PAUSADO · TURNO DE "+upper(players[1].name));botTurn();}
 else if($dc("answer-form").offsetParent!==null)$dc("answer-input").focus();
}
nextQuestion=async function(){
 if(mode==="online"&&online&&!online.host)return;
 await baseNext();
 if(phase!=="playing"&&phase!=="announcing")return;
 if(mode==="bot"){
   const bot=active===1,name=players[active].name;
   $dc("turn-stats").textContent="TURNO "+turn+" · "+upper(name);
   $dc("feedback").className="feedback";
   $dc("feedback").textContent="Escuchá la pregunta; el reloj está pausado.";
   voiceBtn.disabled=true;
   stopMic();
   setMicLabel("PREGUNTA PARA "+upper(name),"El reloj empieza después de escucharla.",false);
   turnCue(bot);
   const currentQuestion=question,serial=questionGeneration;
   cancelNarration();
   await Promise.all([wait(2400),speak(`Turno de ${name}. ${questionForVoice(currentQuestion)}`)]);
   if(mode!=="bot"||phase!=="announcing"||question!==currentQuestion||serial!==questionGeneration)return;
   if(bot||answerSel.value==="text")beginTimedTurn(bot);
   else{
     phase="waiting-mic";updatePlayers();
     setMicLabel("ACTIVANDO MICRÓFONO",`El reloj de ${name} sigue pausado.`,false);
     micStartupTimer=setTimeout(()=>{if(mode==="bot"&&phase==="waiting-mic"&&question===currentQuestion)micFallback("El micrófono tardó demasiado en activarse.")},8000);
     startMic();
   }
   return;
 }
 if(mode==="online"&&online?.host){await onlineNarrateHost();return;}
 /* Mismo celular: el micrófono se prende al tocar Empezar (para el permiso)
    y queda escuchando durante el sorteo; Android corta esa escucha por
    silencio justo cuando aparece la 1ª pregunta y la 1ª respuesta se perdía.
    En la 1ª pregunta se reinicia limpio para que escuche desde ahí. */
 if(mode!=="bot"&&answerSel.value==="voice"&&canAnswer()&&!micBlocked){
   if(turn===1&&micWanted){
     stopMic();const primera=question;
     setTimeout(()=>{if(phase==="playing"&&question===primera&&!micWanted&&!micBlocked&&answerSel.value==="voice")startMic()},300);
   }else if(!micWanted)startMic();
 }
};
/* El HTML base programa un avance fijo de 2.8 s al acertar y de 1.9 s
   al pasar. Solo en modo BOT reemplazamos esos dos temporizadores:
   la locución debe terminar y luego la solución debe poder leerse.
   No modificamos puntos, tiempo de respuesta ni penalizaciones. */
function avanzarDespuesDeRespuestaBot(preguntaActual,jugadorActual,espera){
 clearTimeout(transitionTimeout);
 transitionTimeout=setTimeout(()=>{
   if(mode!=="bot"||phase!=="transition"||question!==preguntaActual||active!==jugadorActual)return;
   active=1-active;turn++;nextQuestion();
 },espera);
}
function onlineMaybeAdvance(){
 const room=online;
 if(mode!=="online"||!room?.host||phase!=="transition"||!room.resultHostDone||!room.resultGuestDone||room.resultAdvanceScheduled===turn)return;
 room.resultAdvanceScheduled=turn;
 const currentQuestion=question,currentPlayer=active,currentTurn=turn;
 clearTimeout(transitionTimeout);
 transitionTimeout=setTimeout(()=>{
   if(online!==room||phase!=="transition"||question!==currentQuestion||active!==currentPlayer||turn!==currentTurn)return;
   active=1-active;turn++;nextQuestion();
 },1200);
}
function onlineAnnounceResult(phrase){
 const room=online,currentQuestion=question,currentTurn=turn;
 room.resultTurn=currentTurn;room.resultHostDone=false;room.resultGuestDone=false;
 clearTimeout(transitionTimeout);transitionTimeout=0;stopMic();
 sendSnapshot();
 Promise.all([wait(1600),speak(phrase,8000)]).then(()=>{
   if(online!==room||phase!=="transition"||question!==currentQuestion||turn!==currentTurn)return;
   room.resultHostDone=true;onlineMaybeAdvance();
 });
}
const baseRight=rightAnswer;
rightAnswer=function(value){
 clearTimeout(botHandle);if(mode==="online"&&online&&!online.host){applyAnswer(value);return;}
 const eraBot=mode==="bot"&&active===1&&phase==="playing"&&question&&!question.answered;
 const preguntaActual=question,jugadorActual=active;
 baseRight(value);
 if(eraBot&&phase==="transition"&&question===preguntaActual){
   clearTimeout(transitionTimeout);transitionTimeout=0;
   const solucion=getCorrectAnswer(preguntaActual);
   $dc("feedback").className="feedback success";
   $dc("feedback").textContent=`✓ ${players[1].name} respondió: ${solucion}`;
   setMicLabel("RESPUESTA DEL BOT",solucion+" · La siguiente pregunta empieza después de escuchar la respuesta.",false);
   // No cortar una frase por un cronómetro fijo. El tiempo de lectura
   // empieza después del fin de voz (o después del límite de seguridad).
   speak(`${players[1].name} responde: ${solucion}.`,30000).then(()=>{
     if(mode!=="bot"||phase!=="transition"||question!==preguntaActual||active!==jugadorActual)return;
     avanzarDespuesDeRespuestaBot(preguntaActual,jugadorActual,3500);
   });
 }
 if(mode==="bot"&&active===0&&phase==="transition")stopMic();
 if(mode==="online"&&online?.host&&phase==="transition"&&question===preguntaActual){
   const phrase=`${players[jugadorActual].name} responde: ${getCorrectAnswer(preguntaActual)}. Correcto.`;
   onlineAnnounceResult(phrase);
 }
};
const basePass=passTurn;
function revealPhrase(q){const answer=getCorrectAnswer(q);return q.category==="banderas"?`La bandera era ${answer}.`:q.category==="ciudades"?`La ciudad era ${answer}.`:q.category==="videojuegos"?`El videojuego era ${answer}.`:`La respuesta correcta era: ${answer}.`}
passTurn=function(wrongValue=''){
 const preguntaActual=question,jugadorActual=active;
 const revelar=preguntaActual?.category==="banderas"||isImageQuestion(preguntaActual);
 const solucion=preguntaActual?getCorrectAnswer(preguntaActual):'';
 if(mode==="online"&&online&&!online.host){
   sendOnline("pass",{wrong:wrongValue});
   $dc("feedback").className="feedback fail";$dc("feedback").textContent=wrongValue?`✕ ${players[1]?.name||''} dijo «${wrongValue}» · Era ${solucion}. Sigue ${players[0].name}.`:`✕ PASAPALABRA · Era ${solucion}. Sigue ${players[0].name}.`;
   stopMic();return;
 }
 const mostrarSolucion=mode==="bot"&&phase==="playing"&&preguntaActual&&!preguntaActual.answered;
 if(mode==="bot"||revelar)stopMic();
 basePass(wrongValue);
 if(mostrarSolucion&&phase==="transition"&&question===preguntaActual){
   clearTimeout(transitionTimeout);transitionTimeout=0;
   const quien=players[jugadorActual]?.name||"",dijo=wrongValue?`${quien} dijo «${wrongValue}». `:"";
   const frase=dijo+revealPhrase(preguntaActual);
   $dc("feedback").className="feedback fail";
   $dc("feedback").textContent=wrongValue?`✕ ${quien} dijo «${wrongValue}» · Era ${solucion}. Sigue ${players[1-active].name}.`:`✕ PASAPALABRA · Era ${solucion}. Sigue ${players[1-active].name}.`;
   setMicLabel(wrongValue?"RESPUESTA ERRÓNEA":"PASAPALABRA",frase+" La siguiente pregunta aparece en unos segundos.",false);
   speak(frase,30000).then(()=>{
     if(mode!=="bot"||phase!=="transition"||question!==preguntaActual||active!==jugadorActual)return;
     avanzarDespuesDeRespuestaBot(preguntaActual,jugadorActual,4500);
   });
 }else if(mode==="online"&&online?.host&&phase==="transition"&&question===preguntaActual){
   onlineAnnounceResult(`${players[jugadorActual].name} ${wrongValue?'se equivocó':'pasó'}. ${revealPhrase(preguntaActual)}`);
 }else if(revelar&&phase==="transition")speak(revealPhrase(preguntaActual),2800);
};
const baseFinish=finish;
finish=function(winner,reason){
 /* Al terminar se apaga TODO el audio: también este micrófono (antes seguía escuchando). */
 clearTimeout(botHandle);cancelNarration();stopMic();baseFinish(winner,reason);
 if(mode==="online"&&online&&online.host){
   const resultado=decidirResultadoDuelo();
   sendOnline("finish",{winner:resultado.winner,reason:resultado.reason,players:players.map(p=>({name:p.name,ms:p.ms,score:p.score,errors:p.errors||0})),history:roundHistory});
 }
};
function sincronizarPantallaDuelo(jugando,solicitarTV=false){
 try{
   if(window.parent===window||MIC_EXTERNO)return;
   window.parent.DueloConocimiento?.pantalla?.(jugando);
   if(jugando&&solicitarTV)window.parent.Extensiones?.prepararDueloTV?.();
 }catch(e){}
}
const baseReset=resetToConfig;
resetToConfig=function(){
 clearTimeout(botHandle);cancelNarration();stopMic();stopOnline();lastRevealTurn=-1;
 baseReset();sincronizarPantallaDuelo(false);
 voiceBtn.disabled=false;$dc("input0").value=nombrePerfil();syncSetup();syncAnswer();
};
function codeValid(c){return /^[A-HJ-NP-Z2-9]{4}$/.test(c)}
function sendOnline(type,data){
 if(!online)return;
 const msg=JSON.stringify({type,data,from:online.id,code:online.code,id:uniqueId(),time:Date.now()});
 online.clients.forEach(c=>{if(c.connected)try{c.publish(online.topic,msg)}catch(e){}});
}
function sendSnapshot(){
 if(!online||!online.host||phase==="setup")return;
 sendOnline("state",{phase,active,turn,players:players.map(p=>({name:p.name,ms:p.ms,score:p.score,errors:p.errors||0})),question,selectionStarted,rouletteCaption:$dc("roulette-caption").textContent,roulettePicked:$dc("roulette-name0").classList.contains("picked")?0:$dc("roulette-name1").classList.contains("picked")?1:-1,feedback:$dc("feedback").textContent,usedOpenAnswers:[...usedOpenAnswers],history:roundHistory});
}
function onlineStatus(text){
 $dc("dc-room-status").textContent=text;
 $dc("dc-room-message").textContent=text;
}
function roomInvitation(){
 const url=new URL("/",location.origin);
 url.searchParams.set("duelo_conocimiento",online.code);
 return `¡Juguemos Duelo de Conocimiento en Girá y Adiviná! 🎙 ${url.href} (código ${online.code})`;
}
function renderLobby(){
 const waiting=mode==="online"&&!!online,lobby=$dc("dc-room-lobby");
 lobby.hidden=!waiting;$dc("dc-online-fields").hidden=mode!=="online"||waiting;
 place.querySelector(".primary[type=submit]").hidden=waiting;
 place.classList.toggle("dc-online-waiting",waiting);
 place.classList.toggle("dc-online-guest",waiting&&!online?.host);
 if(!waiting)return;
 $dc("dc-room-code-display").textContent=online.code;
 $dc("dc-room-roster").textContent=online.host?`${nameSafe($dc("input0").value)} · ${online.guestName||"Esperando rival"}`:`${online.hostName||"Anfitrión"} · ${nameSafe($dc("input0").value)}`;
 $dc("dc-room-copy").hidden=!online.host;$dc("dc-room-whatsapp").hidden=!online.host;
 $dc("dc-room-start").hidden=!online.host;
 $dc("dc-room-start").disabled=!online.ready||!online.guestId||online.started;
}
$dc("dc-room-copy").onclick=()=>{
 if(!online||!online.host)return;
 const invitation=roomInvitation();
 if(navigator.clipboard?.writeText)navigator.clipboard.writeText(invitation).then(()=>onlineStatus("Invitación copiada. Enviásela a tu rival."),()=>window.prompt("Copiá la invitación:",invitation));
 else window.prompt("Copiá la invitación:",invitation);
};
$dc("dc-room-whatsapp").onclick=()=>{if(online?.host)window.open("https://wa.me/?text="+encodeURIComponent(roomInvitation()),"_blank","noopener")};
$dc("dc-room-cancel").onclick=()=>{stopOnline();renderLobby();onlineStatus("Saliste de la sala.")};
$dc("dc-room-start").onclick=()=>{
 if(!online?.host||!online.ready||!online.guestId||online.started)return;
 const guest=online.guestName;
 $dc("input1").disabled=false;$dc("input1").value=guest;
 const selected=[...document.querySelectorAll('input[name=category]:checked')].map(x=>x.value);
 if(!selected.length){onlineStatus("Elegí al menos una categoría antes de empezar.");return}
 if(selected.every(category=>IMAGE_ITEMS[category]&&imageRemaining(category)===0)){onlineStatus("Ya viste todas las imágenes de esas categorías. Elegí otra antes de empezar.");return}
 online.started=true;
 sendOnline("welcome",{to:online.guestId,hostName:nameSafe($dc("input0").value),guestName:guest,seconds:Number($dc("time-select").value),categories:selected});
 originalStart();
 sincronizarPantallaDuelo(true,true);
 if(answerSel.value==="voice")startMic();
};
function onOnlineMsg(message){
 if(!online||message.from===online.id||message.code!==online.code)return;
 if(message.data?.to&&message.data.to!==online.id)return;
 if(online.seen.has(message.id))return;
 online.seen.add(message.id);if(online.seen.size>200)online.seen.clear();
 if(message.type==="join"&&online.host){
   if(online.guestId&&online.guestId!==message.from){sendOnline("full",{to:message.from});return;}
   if(online.started){sendOnline("welcome",{to:message.from,hostName:players[0].name,guestName:players[1].name,seconds:settings.seconds,categories:settings.categories});sendSnapshot();return;}
   online.guestId=message.from;online.guestName=nameSafe(message.data.name);
   sendOnline("lobby",{to:message.from,hostName:nameSafe($dc("input0").value),guestName:online.guestName});
   onlineStatus("¡Se unió "+online.guestName+"! Ya pueden empezar.");renderLobby();
   return;
 }
 if(message.type==="lobby"&&!online.host&&!online.started){
   online.hostId=message.from;online.hostName=nameSafe(message.data.hostName);online.joined=true;
   onlineStatus("Esperando que "+online.hostName+" empiece el duelo.");renderLobby();return;
 }
 if(message.type==="full"&&!online.host){onlineStatus("Esta sala ya tiene dos jugadores. Probá otro código.");return;}
 if(message.type==="leave"){
   if(online.host&&message.from===online.guestId&&!online.started){online.guestId=null;online.guestName="";onlineStatus("Tu rival salió. Esperando a otra persona.");renderLobby();}
   else if(!online.host&&message.from===online.hostId){resetToConfig();modeSel.value="online";syncSetup();onlineStatus("El anfitrión cerró la sala.");}
   return;
 }
 if(message.type==="welcome"&&!online.host){
   if(online.started)return;
   if(online.hostId&&message.from!==online.hostId)return;
   online.hostId=message.from;
   online.started=true;const d=message.data;
   $dc("input0").value=d.hostName;$dc("input1").disabled=false;$dc("input1").value=d.guestName;
   players=[{name:d.hostName,ms:d.seconds*1000,score:0,errors:0},{name:d.guestName,ms:d.seconds*1000,score:0,errors:0}];roundHistory=[];
   active=0;turn=1;phase="loading";question=null;
   $dc("setup-overlay").classList.add("hidden");$dc("roulette-overlay").classList.remove("hidden");$dc("roulette-name0").textContent=upper(d.hostName);$dc("roulette-name1").textContent=upper(d.guestName);
   $dc("roulette-caption").textContent="Esperando que empiece el desafío...";
   initAnimation();updatePlayers();
   if(answerSel.value==="voice")startMic();
   return;
 }
 if(message.type==="ready"&&online.host){
   if(message.from===online.guestId&&phase==="announcing"&&message.data?.turn===turn){online.guestReady=true;onlineMaybeBeginTurn();}
   return;
 }
 if(message.type==="reviewed"&&online.host){
   if(message.from===online.guestId&&phase==="transition"&&message.data?.turn===turn&&online.resultTurn===turn){online.resultGuestDone=true;onlineMaybeAdvance();}
   return;
 }
 if(message.type==="state"&&!online.host){
   if(!online.started||message.from!==online.hostId||phase==="finished"||message.time<remoteState)return;
   remoteState=message.time;
   const d=message.data;players=d.players.map(p=>({name:p.name,ms:p.ms,score:p.score,errors:p.errors||0}));roundHistory=Array.isArray(d.history)?d.history:[];usedOpenAnswers.clear();(d.usedOpenAnswers||[]).forEach(answer=>usedOpenAnswers.add(answer));
   active=d.active;turn=d.turn;if(d.phase==="finished")return;
   phase=d.phase;
   const olderKey=question&&JSON.stringify([question.category,question.code,question.math,question.answer,question.person&&question.person.name]);
   const nextKey=d.question&&JSON.stringify([d.question.category,d.question.code,d.question.math,d.question.answer,d.question.person&&d.question.person.name]);
   question=d.question;
   $dc("roulette-overlay").classList.toggle("hidden",phase!=="selecting");
   if(phase==="selecting"){
     $dc("roulette-caption").textContent=d.rouletteCaption||"SORTEANDO PRIMER TURNO...";
     for(let i=0;i<2;i++)$dc("roulette-name"+i).classList.toggle("picked",d.roulettePicked===i);
   }
   if(question&&olderKey!==nextKey){
     showVisual(question);
     $dc("question-title").textContent=question.label;
     $dc("question-number").textContent="RONDA "+turn+" · Turno de "+players[active].name;
     $dc("answer-input").value="";
     if(phase==="announcing")onlineNarrateGuest();
   }
   $dc("answer-input").disabled=!(phase==="playing"&&active===1);
   $dc("answer-submit").disabled=!(phase==="playing"&&active===1);
   if(phase==="transition"&&d.feedback){
     const success=d.feedback.startsWith('✓'),paso=d.feedback.includes('PASAPALABRA'),answer=question?getCorrectAnswer(question):'';
     $dc("feedback").className=success?'feedback success':'feedback fail';$dc("feedback").textContent=d.feedback;
     setMicLabel(success?'RESPUESTA CORRECTA':paso?'PASAPALABRA':'RESPUESTA ERRÓNEA',success?answer:revealPhrase(question),false);
     if(lastRevealTurn!==turn){
       lastRevealTurn=turn;stopMic();
       const room=online,currentTurn=turn,currentKey=questionKey(question);
       const phrase=success?`${players[active].name} responde: ${answer}. Correcto.`:`${players[active].name} ${paso?'pasó':'se equivocó'}. ${revealPhrase(question)}`;
       Promise.all([wait(1600),speak(phrase,8000)]).then(()=>{
         if(online===room&&phase==="transition"&&turn===currentTurn&&questionKey(question)===currentKey)sendOnline("reviewed",{turn:currentTurn});
       });
     }
   }
   if(phase==="playing"){$dc("feedback").textContent=active===1?"¡Es tu turno!":"Esperá el turno de "+players[0].name;
    setMicLabel(active===1?"TE TOCA RESPONDER":"RIVAL JUGANDO",active===1?"Respondé por voz o escribiendo":"Tu reloj está pausado",active===1&&micRunning);}
   updatePlayers();return;
 }
 if(message.type==="guess"&&online.host&&phase==="playing"&&active===1&&question){
   if(message.from!==online.guestId)return;
   if(isRightAnswer(message.data.guess,question))rightAnswer(message.data.guess);
   else if(question.category==="banderas"||isImageQuestion(question))passTurn(message.data.guess);
   else sendOnline("wrong",{feedback:openAnswerHint(message.data.guess,question)});
   return;
 }
 if(message.type==="pass"&&online.host&&phase==="playing"&&active===1&&question){if(message.from===online.guestId)passTurn(message.data?.wrong||"");return;}
 if(message.type==="wrong"&&!online.host){if(message.from===online.hostId)$dc("feedback").textContent=message.data.feedback||"No es correcto. Tu tiempo sigue corriendo.";return;}
 if(message.type==="finish"&&!online.host){
   if(!online.started||message.from!==online.hostId)return;
   players=message.data.players.map(p=>({name:p.name,ms:p.ms,score:p.score,errors:p.errors||0}));roundHistory=Array.isArray(message.data.history)?message.data.history:roundHistory;
   baseFinish(message.data.winner,message.data.reason);return;
 }
}
function stopOnline(){
 if(!online)return;
 sendOnline("leave",{to:online.host?online.guestId:online.hostId});
 if(online.helloTimer)clearInterval(online.helloTimer);
 if(online.syncTimer)clearInterval(online.syncTimer);
 online.clients.forEach(c=>setTimeout(()=>{try{c.end(true)}catch(e){}},150));
 online=null;
}
function connectOnline(host,code){
 stopOnline();
 remoteState=0;
 online={id:uniqueId(),code,host,topic:"gyaduelo/conocimiento/"+code,clients:[],seen:new Set(),started:false,ready:false};
 renderLobby();
 onlineStatus("Conectando a la sala "+code+"...");
 if(typeof mqtt==="undefined"){onlineStatus("No se cargó la conexión online. Revisá internet.");return;}
 const room=online;let ready=false,timeout=setTimeout(()=>{if(online===room&&!ready)onlineStatus("No hay conexión con las salas. Probá con otra red.");},13000);
 const brokers=["wss://broker.emqx.io:8084/mqtt","wss://broker.hivemq.com:8884/mqtt","wss://test.mosquitto.org:8081/mqtt"];
 brokers.forEach(url=>{
   let c;try{c=mqtt.connect(url,{clientId:"gyadc"+uniqueId(),connectTimeout:7500,reconnectPeriod:4000,clean:true})}catch(e){return;}
   room.clients.push(c);
   c.on("connect",()=>{if(online!==room)return;c.subscribe(room.topic);if(!ready){ready=true;room.ready=true;clearTimeout(timeout);renderLobby();
     if(host)onlineStatus("Sala lista. Compartí el código y esperá a tu rival.");
     else {onlineStatus("Buscando sala "+code+"...");
       const sayJoin=()=>{if(online===room&&!room.started)sendOnline("join",{name:nameSafe($dc("input0").value)})};sayJoin();room.helloTimer=setInterval(sayJoin,1600);
     }
   }});
   c.on("message",(topic,data)=>{if(online!==room||topic!==room.topic)return;let m;try{m=JSON.parse(String(data))}catch(e){return;}onOnlineMsg(m)});
 });
 if(host)room.syncTimer=setInterval(()=>{if(online===room&&room.started)sendSnapshot()},350);
}
start=function(){
 botError=Number($dc("dc-bot-error").value);
 if(!$dc("input0").value.trim()){$dc("setup-voice-error").textContent="Escribí tu nombre para jugar.";$dc("input0").focus();return;}
 const selectedCategories=[...document.querySelectorAll('input[name=category]:checked')].map(input=>input.value);
 if(!(modeSel.value==="online"&&roomChoice.value==="join")){
   if(!selectedCategories.length){$dc("setup-voice-error").textContent="Elegí al menos una categoría.";return;}
   if(selectedCategories.every(category=>IMAGE_ITEMS[category]&&imageRemaining(category)===0)){$dc("setup-voice-error").textContent="Ya viste todas las imágenes nuevas de esas categorías en este celular. Elegí otra categoría.";return;}
 }
 $dc("setup-voice-error").textContent="";
 mode=modeSel.value;
 // Solo una partida contra el BOT gasta ficha; jugar con otra persona es libre.
 // El contador y el cartel viven en la pantalla de Extensiones, fuera de este iframe.
 if(mode==="bot"&&window.parent!==window&&window.parent.Fichas&&
    !window.parent.Fichas.usar("duelo-conocimiento",()=>{if(document.contains(place))start();}))return;
 clearTimeout(botHandle);stopOnline();lastRevealTurn=-1;
 if(mode==="bot"){$dc("input1").disabled=false;$dc("input1").value="Sofía";}
 if(mode==="online"){
   if(roomChoice.value==="join"){const c=roomInput.value.trim().toUpperCase();if(!codeValid(c)){onlineStatus("Ingresá un código válido de 4 caracteres.");return;}connectOnline(false,c);}
   else connectOnline(true,roomCode());
   return;
 }
 originalStart();
 /* Se ejecuta dentro del toque Empezar, para que Android permita TV.
    En cualquier otro caso basta girar el celular físicamente. */
 if(!$dc("setup-overlay").classList.contains("hidden"))return;
 sincronizarPantallaDuelo(true,true);
 if(answerSel.value==="voice"&&mode!=="bot")startMic();
};
try{
 const c=new URLSearchParams(location.search).get("sala");
 if(c&&codeValid(c.toUpperCase())){modeSel.value="online";roomChoice.value="join";roomInput.value=c.toUpperCase();}
}catch(e){}
/* Los botones registrados por el HTML original conservaban sus callbacks anteriores.
   Reasignarlos aquí garantiza que una salida cierre la sala y el micrófono. */
["new-btn","configure-again"].forEach(id=>{
 const b=$dc(id);b.removeEventListener("click",baseReset);b.addEventListener("click",()=>resetToConfig());
});
$dc("rematch-btn").removeEventListener("click",originalStart);
$dc("rematch-btn").addEventListener("click",()=>{
 if(mode==="online"){resetToConfig();$dc("dc-room-status").textContent="Para la revancha, vuelvan a crear o unirse a una sala.";}
 else start();
});
/* La sala online también puede empezar por un mensaje remoto: actualizar
   solo el tamaño, sin solicitar fullscreen fuera de un toque del usuario. */
new MutationObserver(()=>{
 sincronizarPantallaDuelo($dc("setup-overlay").classList.contains("hidden"));
}).observe($dc("setup-overlay"),{attributes:true,attributeFilter:["class"]});
syncSetup();syncAnswer();
/* API para Juegos en la tele (tele.js): configurar y arrancar, voz del celular, pasar, revancha y estado. */
if(MIC_EXTERNO)window.dueloTV={
 configurar(c){
   modeSel.value=c.modo==="local"?"local":"bot";modeSel.dispatchEvent(new Event("change"));
   answerSel.value="voice";syncAnswer();
   $dc("input0").value=String(c.nombres?.[0]||"Jugador 1").slice(0,14);
   $dc("input1").disabled=false;$dc("input1").value=String(c.nombres?.[1]||"Sofía").slice(0,14);
   if(c.segundos)$dc("time-select").value=String(c.segundos);
   if(Array.isArray(c.categorias)&&c.categorias.length)document.querySelectorAll('input[name=category]').forEach(x=>x.checked=c.categorias.includes(x.value));
   start();
 },
 voz(lista){if(Array.isArray(lista))procesarVoz(lista);},
 listo(){micExternoListo();},
 pasar(){if(phase==="playing"&&question&&!question.answered&&canAnswer())passTurn();},
 texto(t){t=String(t||"").trim().slice(0,60);if(t&&phase==="playing"&&question&&!question.answered&&canAnswer())applyAnswer(t);},
 revancha(){start();},
 estado(){return{phase,mode,active,turn,nombres:players.map(p=>p.name),aciertos:players.map(p=>p.score),errores:players.map(p=>p.errors||0),
   escucha:micWanted&&(phase==="playing"||phase==="waiting-mic")&&canAnswer()&&!(mode==="bot"&&active===1),
   pregunta:question&&(phase==="playing"||phase==="waiting-mic"||phase==="announcing")?question.label:"",
   resultado:phase==="finished"?($dc("result-title")?.textContent||""):""};}
};
/* 23/12/2026 (Gonzalo, en la tele: «dije paso y no hizo sonido de error; primero dio acierto y después error»): en la tele
   el pitido de error era un tono suave que sonaba como un «ding» de acierto. Ahora, en la tele, pasar o errar suena con el
   sonido de error de verdad y el acierto del jugador con el festejo (el mismo de Impostor Trivia). */
if(MIC_EXTERNO){
 const sfx=(src,vol,corte)=>{try{if(typeof soundOn!=="undefined"&&!soundOn)return;const a=new Audio(src);a.volume=vol;a.play().catch(()=>{});if(corte)setTimeout(()=>{try{a.pause();}catch(e){}},corte);}catch(e){}};
 const pasarOrig=passTurn;
 passTurn=function(w){const antes=phase==="playing"&&question&&!question.answered;pasarOrig.apply(this,arguments);if(antes&&question&&question.answered)sfx("assets/audio/error-extensiones.mp3",.85);};
 const bienOrig=rightAnswer;
 rightAnswer=function(t){const antes=phase==="playing"&&question&&!question.answered,humano=canAnswer();bienOrig.apply(this,arguments);if(antes&&humano&&question&&question.answered)sfx("assets/audio/festejo-frase.mp3",.8,1300);};
}
})();
