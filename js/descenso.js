/* Descenso: pure rules + a private, campaign-synchronised interface. */
(() => {
  "use strict";
  const alphabet="ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");
  const normalize=value=>String(value??"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toUpperCase().replace(/[^A-Z]+/g," ").trim().replace(/\s+/g," ");
  const structure=value=>normalize(value).split(" ").filter(Boolean).map(w=>w.length);
  const uid=()=>globalThis.crypto?.randomUUID?.()||Date.now().toString(36)+"-"+Math.random().toString(36).slice(2);
  const number=v=>Math.max(0,Math.trunc(Number(v)||0));
  function shuffled(values,seed,answer) {
    const a=[...values];let n=2166136261;
    for(const c of seed)n=Math.imul(n^c.charCodeAt(0),16777619)>>>0;
    for(let i=a.length-1;i>0;i--){n=(Math.imul(n,1664525)+1013904223)>>>0;const j=n%(i+1);[a[i],a[j]]=[a[j],a[i]];}
    if(a.join("")===answer.replaceAll(" ","")&&new Set(a).size>1){const k=a.findIndex(x=>x!==a[0]);[a[0],a[k]]=[a[k],a[0]];}
    return a;
  }
  function initial({sessionId,ownerUid,slotId,sheetId,characterName,campaignId,answer,sa}){
    const normalized=normalize(answer);if(!normalized||normalized.length>160)throw Error("Escreva uma palavra ou frase de até 160 caracteres.");
    return {sessionId,campaignId,ownerUid,slotId,sheetId,characterName,lengths:structure(normalized),status:"active",letters:[],fragments:[],attempts:0,lost:0,maculaProgress:0,maculas:0,hints:[],sa:number(sa),request:null,lastResult:null};
  }
  function process(state,secret,request,availableSA,hint="") {
    if(state.status!=="active"||!request?.id||state.request?.id!==request.id)throw Error("A tentativa mudou ou o Descenso terminou.");
    const answer=normalize(secret.answer);if(!answer||secret.sessionId!==state.sessionId)throw Error("A mensagem secreta não corresponde a esta cena.");
    const next={...state,letters:[...state.letters],fragments:[...state.fragments],hints:[...state.hints],request:null};
    const sa=number(availableSA);let cost=0, counts=false, correct=false, message="", kind=request.kind, solved=false;
    if(kind==="abandon"){next.status="abandoned";message="O personagem se desconectou do Abismo.";}
    else if(sa===0){next.status="exhausted";message="A Sanidade chegou a zero.";}
    else if(kind==="letter"){
      const letter=normalize(request.value);
      if(!/^[A-Z]$/.test(letter)||next.letters.includes(letter))throw Error("Essa letra já foi tentada ou é inválida.");
      next.letters.push(letter);next.attempts++;
      const count=[...answer].filter(c=>c===letter).length;correct=count>0;
      if(correct){next.fragments=shuffled([...next.fragments,...Array(count).fill(letter)],state.sessionId+request.id,answer);message=count===1?letter+" · 1 Fragmento":letter+" · "+count+" Fragmentos";}
      else {cost=1;counts=true;message="A letra não pertence à mensagem.";}
    } else if(kind==="phrase"){
      const guess=normalize(request.value);if(!guess||guess.length>160)throw Error("Digite uma mensagem válida.");
      next.attempts++;correct=guess===answer;
      if(correct){solved=true;next.status="solved";next.solution=String(request.value).trim();message="A mensagem foi compreendida.";}
      else {cost=3;counts=true;message="O Abismo não reconhece essa resposta.";}
    } else if(kind==="hint"){
      const text=String(hint).trim();if(!text||text.length>600)throw Error("O Mestre precisa fornecer uma pista verdadeira.");
      if(sa<2){message="Sanidade insuficiente para Ouvir Mais Fundo.";}
      else {cost=2;correct=true;next.hints=[...next.hints.slice(-24),text];message="Uma pista emergiu do Abismo.";}
    } else throw Error("Tentativa inválida.");
    cost=Math.min(sa,cost);next.sa=sa-cost;next.lost=number(next.lost)+cost;
    let newMaculas=0;if(counts){const accumulated=number(next.maculaProgress)+cost;newMaculas=Math.floor(accumulated/5);next.maculaProgress=accumulated%5;next.maculas=number(next.maculas)+newMaculas;}
    if(!solved&&next.status==="active"&&next.sa===0)next.status="exhausted";
    next.lastResult={id:request.id,kind,correct,cost,newMaculas,message};
    return {state:next,cost};
  }
  // Stable, local-only identifiers: identical letters remain separate movable pieces.
  function fragmentTokens(fragments){
    const counts=new Map();return fragments.map(letter=>{const count=(counts.get(letter)||0)+1;counts.set(letter,count);return {id:letter+":"+count,letter};});
  }
  function reconcileAssembly(lengths,tokens,previous=[]){
    const allowed=new Set(tokens.map(t=>t.id)),used=new Set();
    return Array.from({length:lengths.reduce((n,v)=>n+v,0)},(_,index)=>{const id=previous[index];if(!allowed.has(id)||used.has(id))return null;used.add(id);return id;});
  }
  function moveFragment(slots,tokens,id,target){
    if(!tokens.some(t=>t.id===id)||target!==null&&(!Number.isInteger(target)||target<0||target>=slots.length))return [...slots];
    const next=[...slots],from=next.indexOf(id);
    if(target===null){if(from!==-1)next[from]=null;return next;}
    if(from===target)return next;
    if(from!==-1)next[from]=next[target]; // swap occupied slots; otherwise move to an empty one
    next[target]=id; // a displaced piece from the pool becomes available again
    return next;
  }
  function assembledPhrase(lengths,tokens,slots){
    const inventory=new Map(tokens.map(t=>[t.id,t.letter]));
    if(slots.length!==lengths.reduce((n,v)=>n+v,0)||!slots.length||slots.some(id=>!inventory.has(id))||new Set(slots).size!==slots.length)return "";
    let offset=0;return lengths.map(length=>{const word=slots.slice(offset,offset+length).map(id=>inventory.get(id)).join("");offset+=length;return word;}).join(" ");
  }
  const modal=document.createElement("dialog");modal.id="descenso-dialog";modal.className="descenso-dialog";modal.setAttribute("aria-labelledby","descenso-title");
  modal.innerHTML=`<div class="descenso-atmosphere" aria-hidden="true"></div><div class="descenso-content">
    <header class="descenso-header"><span class="descenso-sigil" aria-hidden="true">✧</span><div><p>Compreendendo o Abismo</p><h2 id="descenso-title">Descenso</h2></div><button id="descenso-minimize" type="button" aria-label="Minimizar Descenso">×</button></header>
    <section id="descenso-master-setup" hidden><label>Personagem<select id="descenso-target"></select></label><div id="descenso-create-fields"><label>Mensagem secreta<input id="descenso-secret" maxlength="160" autocomplete="off" placeholder="Palavra ou frase"></label><button id="descenso-create" type="button" class="descenso-primary">Iniciar Descenso</button></div></section>
    <section id="descenso-play" hidden>
      <p id="descenso-character"></p><div class="descenso-status"><span>Sanidade <strong id="descenso-sa"></strong></span><span>Máculas <strong id="descenso-maculas"></strong></span><span id="descenso-price"></span></div>
      <div class="descenso-progress-track"><div id="descenso-progress-fill"></div></div>
      <div id="descenso-structure" class="descenso-structure" aria-label="Estrutura da mensagem"></div>
      <h3>Fragmentos</h3><div id="descenso-fragments" class="descenso-fragments"></div>
      <div id="descenso-assembly-tools" hidden><p id="descenso-assembly-guide">Arraste os Fragmentos ou toque em uma letra e depois em um espaço.</p><div class="descenso-assembly-actions"><button id="descenso-return-fragment" type="button">Devolver</button><button id="descenso-clear-assembly" type="button">Limpar</button><button id="descenso-send-assembly" type="button" class="descenso-primary">Enviar resposta</button></div><p id="descenso-assembly-status" class="descenso-assembly-status" role="status" aria-live="polite"></p></div>
      <p id="descenso-feedback" role="status" aria-live="polite"></p>
      <div id="descenso-hints"></div>
      <div id="descenso-keyboard" class="descenso-keyboard" aria-label="Teclado de letras"></div>
      <div id="descenso-player-actions" class="descenso-actions"><button id="descenso-guess-toggle" type="button">Tentar mensagem</button><button id="descenso-listen" type="button">Ouvir Mais Fundo · 2 SA</button><button id="descenso-abandon" type="button">Abandonar</button></div>
      <form id="descenso-guess-form" hidden><label>Mensagem completa<input id="descenso-guess" maxlength="160" autocomplete="off" placeholder="Arrisque sua resposta"></label><button type="submit" class="descenso-primary">Compreender</button></form>
      <div id="descenso-master-actions" hidden><p id="descenso-secret-display"></p><form id="descenso-hint-form" hidden><label>Pista verdadeira<input id="descenso-hint" maxlength="600" placeholder="Escreva a pista"></label><button type="submit" class="descenso-primary">Enviar pista · 2 SA</button></form><button id="descenso-retry" type="button" hidden>Resolver tentativa pendente</button><button id="descenso-end" type="button">Encerrar Descenso</button></div>
      <p id="descenso-finish" hidden></p>
    </section><p id="descenso-error" role="alert"></p><span id="descenso-loss" aria-hidden="true"></span>
  </div>`;
  document.body.append(modal);
  const launch=document.createElement("button");launch.type="button";launch.id="descenso-resume";launch.className="descenso-resume";launch.textContent="✦ Descenso";launch.hidden=true;document.body.append(launch);
  const $=id=>document.getElementById(id), scenes=new Map(), minimized=new Set(), seen=new Map(), assemblies=new Map();
  let active=null,masterMode=false,context=null,busy=false,guessMode=false,audio=null,answerRevision=0,draggedFragment=null;
  const api=()=>window.AbyssCloud;
  const key=(campaignId,sheetId)=>campaignId+"/"+sheetId;
  const show=()=>{if(!modal.open)modal.showModal();};
  function unlock(){try{const A=window.AudioContext||window.webkitAudioContext;if(A){audio??=new A();audio.resume().catch(()=>{});}}catch{}}
  function errorTone(){try{if(!audio||audio.state!=="running")return;const o=audio.createOscillator(),g=audio.createGain();o.type="sine";o.frequency.setValueAtTime(94,audio.currentTime);o.frequency.exponentialRampToValueAtTime(43,audio.currentTime+.62);g.gain.setValueAtTime(.001,audio.currentTime);g.gain.exponentialRampToValueAtTime(.18,audio.currentTime+.045);g.gain.exponentialRampToValueAtTime(.001,audio.currentTime+.68);o.connect(g);g.connect(audio.destination);o.start();o.stop(audio.currentTime+.7);}catch{}}
  function lossEffect(cost,isError){if(!cost)return;const el=$("descenso-loss");el.textContent="−"+cost+" de Sanidade";el.classList.remove("is-playing");modal.classList.remove("descenso-lost");void el.offsetWidth;el.classList.add("is-playing");if(isError){modal.classList.add("descenso-lost");errorTone();} setTimeout(()=>el.classList.remove("is-playing"),1900);}
  function node(tag,text,cls){const el=document.createElement(tag);el.textContent=text;if(cls)el.className=cls;return el;}
  function setError(value=""){$("descenso-error").textContent=value;}
  function refreshLaunch(){launch.hidden=![...scenes.values()].some(x=>!x.master&&x.data.status==="active");}
  function targetScene(){return masterMode?scenes.get(key(context?.campaignId||"",$("descenso-target").value)):active;}
  function assemblyState(s){
    const tokens=fragmentTokens(s.fragments),state=assemblies.get(s.sessionId)||{slots:[],selected:null};
    state.slots=reconcileAssembly(s.lengths,tokens,state.slots);
    if(!tokens.some(t=>t.id===state.selected))state.selected=null;
    assemblies.set(s.sessionId,state);return {tokens,state};
  }
  function canAssemble(s){return Boolean(s&&!masterMode&&active?.data.sessionId===s.sessionId&&s.status==="active"&&!busy&&!s.request);}
  function setAssemblyPosition(s,id,index){
    if(!canAssemble(s))return;
    const {tokens,state}=assemblyState(s);state.slots=moveFragment(state.slots,tokens,id,index);state.selected=null;paintAssembly(s);
  }
  function chooseFragment(s,id){
    if(!canAssemble(s))return;
    const {state}=assemblyState(s);state.selected=state.selected===id?null:id;paintAssembly(s);
  }
  function dragSource(el,s,id){
    if(!canAssemble(s))return;
    el.draggable=true;
    el.addEventListener("dragstart",event=>{if(!canAssemble(s)){event.preventDefault();return;}draggedFragment={id,sessionId:s.sessionId};event.dataTransfer?.setData("text/plain",id);if(event.dataTransfer)event.dataTransfer.effectAllowed="move";el.classList.add("is-dragging");});
    el.addEventListener("dragend",()=>{draggedFragment=null;el.classList.remove("is-dragging");modal.querySelectorAll(".is-drop-target").forEach(target=>target.classList.remove("is-drop-target"));});
  }
  function dropTarget(el,s,index){
    el.addEventListener("dragover",event=>{if(!canAssemble(s)||draggedFragment?.sessionId!==s.sessionId)return;event.preventDefault();if(event.dataTransfer)event.dataTransfer.dropEffect="move";el.classList.add("is-drop-target");});
    el.addEventListener("dragleave",event=>{if(!el.contains(event.relatedTarget))el.classList.remove("is-drop-target");});
    el.addEventListener("drop",event=>{if(!canAssemble(s)||draggedFragment?.sessionId!==s.sessionId)return;event.preventDefault();event.stopPropagation();const {id}=draggedFragment;draggedFragment=null;el.classList.remove("is-drop-target");setAssemblyPosition(s,id,index);});
  }
  function paintAssembly(s){
    const structureEl=$("descenso-structure"),bank=$("descenso-fragments"),tools=$("descenso-assembly-tools"),interactive=!masterMode&&s.status==="active";
    const activeElement=document.activeElement,focusSlot=activeElement?.dataset.assemblyIndex,focusToken=activeElement?.dataset.fragmentId;
    tools.hidden=!interactive;structureEl.classList.toggle("is-assembly",interactive);bank.classList.toggle("is-assembly",interactive);
    bank.classList.remove("is-drop-target");
    structureEl.setAttribute("aria-label",s.lengths.length+" palavra(s): "+s.lengths.join(", ")+" letras");
    if(!interactive){
      structureEl.replaceChildren(...s.lengths.map(n=>{const word=node("span","","descenso-word");for(let i=0;i<n;i++)word.append(node("i",""));return word;}));
      bank.replaceChildren(...(s.fragments.length?s.fragments.map(l=>node("span",l,"descenso-fragment")):[node("span","Nenhum fragmento revelado","descenso-empty")]));return;
    }
    const {tokens,state}=assemblyState(s),inventory=new Map(tokens.map(t=>[t.id,t.letter])),editable=canAssemble(s);let offset=0;
    structureEl.replaceChildren(...s.lengths.map((length,wordIndex)=>{const word=node("span","","descenso-word");for(let i=0;i<length;i++){
      const index=offset++,id=state.slots[index],letter=inventory.get(id)||"",slot=node("button",letter,"descenso-slot"+(id?" is-filled":"")+(id&&state.selected===id?" is-selected":""));
      slot.type="button";slot.disabled=!editable;slot.dataset.assemblyIndex=String(index);slot.setAttribute("aria-label",`Palavra ${wordIndex+1}, letra ${i+1}: ${letter||"vazia"}`);slot.setAttribute("aria-pressed",String(Boolean(id&&state.selected===id)));
      slot.addEventListener("click",()=>{if(!editable)return;if(state.selected&&state.selected!==id)setAssemblyPosition(s,state.selected,index);else if(id)chooseFragment(s,id);});
      if(id)dragSource(slot,s,id);dropTarget(slot,s,index);word.append(slot);
    }return word;}));
    const available=tokens.filter(t=>!state.slots.includes(t.id));
    bank.replaceChildren(...(available.length?available.map(t=>{const piece=node("button",t.letter,"descenso-fragment"+(state.selected===t.id?" is-selected":""));piece.type="button";piece.disabled=!editable;piece.dataset.fragmentId=t.id;piece.setAttribute("aria-label","Fragmento "+t.letter);piece.setAttribute("aria-pressed",String(state.selected===t.id));piece.addEventListener("click",()=>chooseFragment(s,t.id));dragSource(piece,s,t.id);return piece;}):[node("span",tokens.length?"Todos os Fragmentos estão na mensagem.":"Nenhum fragmento revelado","descenso-empty")]));
    const filled=state.slots.filter(Boolean).length;
    $("descenso-return-fragment").disabled=!editable||!state.selected||!state.slots.includes(state.selected);
    $("descenso-clear-assembly").disabled=!editable||!filled;
    $("descenso-send-assembly").disabled=!editable||!assembledPhrase(s.lengths,tokens,state.slots);
    $("descenso-assembly-status").textContent=state.selected&&editable?"Fragmento "+inventory.get(state.selected)+" selecionado.":filled+" / "+state.slots.length+" espaços preenchidos";
    if(editable&&focusSlot!==undefined)structureEl.querySelector(`[data-assembly-index="${focusSlot}"]`)?.focus({preventScroll:true});
    else if(editable&&focusToken)bank.querySelector(`[data-fragment-id="${focusToken}"]`)?.focus({preventScroll:true});
  }
  function render(){
    const entry=targetScene(),s=entry?.data;
    $("descenso-master-setup").hidden=!masterMode;$("descenso-play").hidden=!s;
    $("descenso-create-fields").hidden=Boolean(s&&s.status==="active");
    if(!s)return;
    const pending=Boolean(s.request),live=s.status==="active";
    $("descenso-character").textContent=s.characterName||"Personagem";
    $("descenso-sa").textContent=s.sa;$("descenso-maculas").textContent=s.maculas;
    $("descenso-price").textContent=s.maculaProgress+" / 5 SA";
    $("descenso-progress-fill").style.width=(s.maculaProgress/5*100)+"%";
    paintAssembly(s);
    $("descenso-feedback").textContent=pending?(s.request.kind==="hint"?"Aguardando a pista do Mestre…":"O Abismo escuta… aguardando o Mestre."):(s.lastResult?.message||"Escolha uma letra para começar.")+(s.lastResult?.newMaculas?" ✦ Nova Mácula do Abismo.":"");
    $("descenso-hints").replaceChildren(...s.hints.map((h,i)=>node("p","Pista "+(i+1)+" · "+h,"descenso-hint")));
    $("descenso-keyboard").hidden=masterMode||!live;
    $("descenso-keyboard").replaceChildren(...alphabet.map(letter=>{const b=node("button",letter);b.type="button";b.disabled=busy||pending||s.letters.includes(letter);if(s.letters.includes(letter))b.className=s.fragments.includes(letter)?"is-correct":"is-wrong";b.addEventListener("click",()=>submit("letter",letter));return b;}));
    $("descenso-player-actions").hidden=masterMode||!live;
    for(const id of ["descenso-guess-toggle","descenso-listen","descenso-abandon"])$(id).disabled=busy||pending;
    $("descenso-listen").disabled ||= s.sa<2;
    $("descenso-guess-form").hidden=masterMode||!live||!guessMode||pending;
    $("descenso-master-actions").hidden=!masterMode;
    $("descenso-hint-form").hidden=!masterMode||!live||s.request?.kind!=="hint";
    $("descenso-retry").hidden=!masterMode||!live||!pending||s.request?.kind==="hint";$("descenso-end").hidden=!live;$("descenso-finish").hidden=live;
    const text={solved:"Mensagem compreendida: "+(s.solution||""),abandoned:"Descenso abandonado.",exhausted:"A conexão se encerrou: Sanidade esgotada.",closed:"Descenso encerrado pelo Mestre."};
    $("descenso-finish").textContent=text[s.status]||"";
  }
  function receive(campaignId,sheetId,data,master){const k=key(campaignId,sheetId);if(!data){scenes.delete(k);refreshLaunch();return;}
    const prev=scenes.get(k);const entry={campaignId,sheetId,data,master};if(prev?.master&&!master)return;scenes.set(k,entry);
    if(!master){
      const first=!seen.has(data.sessionId);const prior=seen.get(data.sessionId);seen.set(data.sessionId,data.lastResult?.id||"");
      if(data.status==="active"&&!minimized.has(data.sessionId)&&(!modal.open||(!masterMode&&active?.data.sessionId===data.sessionId))){active=entry;masterMode=false;show();}
      if(active?.data.sessionId===data.sessionId&&!masterMode){active=entry;render();if(!first&&prior!==data.lastResult?.id&&data.lastResult?.cost&&modal.open)lossEffect(data.lastResult.cost,["letter","phrase"].includes(data.lastResult.kind)&&!data.lastResult.correct);}
      refreshLaunch();
    }else if(masterMode&&context?.campaignId===campaignId&&$("descenso-target").value===sheetId){render();if(prev?.data.sessionId!==data.sessionId)loadSecret();}
  }
  async function perform(fn){if(busy)return;busy=true;setError();render();try{await fn();}catch(e){setError(e?.message||"Não foi possível concluir. Confira a conexão e as permissões.");}finally{busy=false;render();}}
  async function submit(kind,value=""){unlock();const e=active;if(!e||e.data.status!=="active"||e.data.request)return;guessMode=false;$("descenso-guess").value="";await perform(()=>api().submitDescenso(e.campaignId,e.sheetId,e.data.sessionId,{id:uid(),kind,value}));}
  function loadSecret(){const e=targetScene(),rev=++answerRevision;$("descenso-secret-display").textContent="";if(e&&masterMode)api()?.readDescensoSecret(e.campaignId,e.sheetId,e.data.sessionId).then(answer=>{if(rev===answerRevision&&masterMode)$("descenso-secret-display").textContent="Mensagem secreta: "+answer;}).catch(()=>{});}
  function openMaster(ctx){if(!ctx?.isMaster)return;masterMode=true;context=ctx;active=null;guessMode=false;setError();
    const select=$("descenso-target");const previous=select.value;
    select.replaceChildren(...ctx.sheets.filter(s=>s.ownerUid!==ctx.masterUid).map(s=>new Option(s.profile?.name||s.characterName||s.slotName,s.id)));
    if([...select.options].some(o=>o.value===previous))select.value=previous;
    $("descenso-create").disabled=!select.options.length;
    if(!select.options.length)setError("Vincule uma ficha de jogador à Campanha primeiro.");
    show();render();loadSecret();
  }
  $("descenso-target").addEventListener("change",()=>{setError();render();loadSecret();});
  $("descenso-create").addEventListener("click",()=>perform(async()=>{const answer=$("descenso-secret").value.trim();if(!normalize(answer))throw Error("Digite a mensagem secreta.");await api().startDescenso($("descenso-target").value,answer);$("descenso-secret").value="";}));
  $("descenso-guess-toggle").addEventListener("click",()=>{unlock();guessMode=!guessMode;render();if(guessMode)$("descenso-guess").focus();});
  $("descenso-guess-form").addEventListener("submit",e=>{e.preventDefault();const value=$("descenso-guess").value.trim();if(normalize(value))submit("phrase",value);});
  $("descenso-fragments").addEventListener("dragover",event=>{const s=active?.data;if(canAssemble(s)&&draggedFragment?.sessionId===s.sessionId){event.preventDefault();$("descenso-fragments").classList.add("is-drop-target");}});
  $("descenso-fragments").addEventListener("dragleave",event=>{if(!$("descenso-fragments").contains(event.relatedTarget))$("descenso-fragments").classList.remove("is-drop-target");});
  $("descenso-fragments").addEventListener("drop",event=>{const s=active?.data;if(!canAssemble(s)||draggedFragment?.sessionId!==s.sessionId)return;event.preventDefault();const {id}=draggedFragment;draggedFragment=null;$("descenso-fragments").classList.remove("is-drop-target");setAssemblyPosition(s,id,null);});
  $("descenso-return-fragment").addEventListener("click",()=>{const s=active?.data;if(!canAssemble(s))return;const {state}=assemblyState(s);if(state.selected)setAssemblyPosition(s,state.selected,null);});
  $("descenso-clear-assembly").addEventListener("click",()=>{const s=active?.data;if(!canAssemble(s))return;const {state}=assemblyState(s);state.slots.fill(null);state.selected=null;paintAssembly(s);});
  $("descenso-send-assembly").addEventListener("click",()=>{const s=active?.data;if(!canAssemble(s))return;const {tokens,state}=assemblyState(s),phrase=assembledPhrase(s.lengths,tokens,state.slots);if(phrase)submit("phrase",phrase);});
  $("descenso-listen").addEventListener("click",()=>submit("hint"));
  $("descenso-abandon").addEventListener("click",()=>submit("abandon"));
  $("descenso-hint-form").addEventListener("submit",e=>{e.preventDefault();const entry=targetScene(),hint=$("descenso-hint").value.trim();if(entry&&hint)perform(async()=>{await api().resolveDescensoHint(entry.campaignId,entry.sheetId,entry.data.sessionId,hint);$("descenso-hint").value="";});});
  $("descenso-retry").addEventListener("click",()=>{const e=targetScene();if(e?.data.request)perform(()=>api().retryDescenso(e.campaignId,e.sheetId,e.data.sessionId,e.data.request.id));});
  $("descenso-end").addEventListener("click",()=>{const entry=targetScene();if(entry)perform(()=>api().endDescenso(entry.campaignId,entry.sheetId,entry.data.sessionId));});
  function minimize(){if(!masterMode&&active)minimized.add(active.data.sessionId);modal.close();refreshLaunch();}
  $("descenso-minimize").addEventListener("click",minimize);modal.addEventListener("cancel",e=>{e.preventDefault();minimize();});
  launch.addEventListener("click",()=>{const latest=[...scenes.values()].filter(e=>!e.master&&e.data.status==="active").at(-1);if(!latest)return;active=latest;masterMode=false;minimized.delete(latest.data.sessionId);unlock();show();render();});
  function reset(){scenes.clear();seen.clear();minimized.clear();assemblies.clear();draggedFragment=null;active=null;context=null;masterMode=false;busy=false;guessMode=false;answerRevision++;if(modal.open)modal.close();refreshLaunch();}
  window.AbyssDescenso={normalize,structure,initial,process,uid,receive,openMaster,reset,reportError:setError};
})();
