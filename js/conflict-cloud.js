/* Firebase adapter: deliberately separate public projections, master documents, and owner-only turns. */
function createAbyssConflictCloud(env){
"use strict";
const C=window.AbyssConflictCore;
const err=(s)=>{throw Error(s)};
const ctx=(campaignId="",master=false)=>{const e=env();if(!e.user||!e.api||!e.db)err("Entre na sua conta para usar esta função.");if(campaignId&&(e.campaign?.id!==campaignId||master&&e.campaign.ownerUid!==e.user.uid))err("Sem acesso a esta Campanha.");return e;};
const ref=(e,...p)=>e.api.doc(e.db,...p), col=(e,...p)=>e.api.collection(e.db,...p);
const masterRef=(e,c,i)=>ref(e,"campaigns",c,"conflicts",i), publicRef=(e,c,i)=>ref(e,"campaigns",c,"conflictViews",i), pcRef=(e,c,i,p)=>ref(e,"campaigns",c,"conflicts",i,"pc",p), undoRef=(e,c,i,p)=>ref(e,"campaigns",c,"conflicts",i,"undo",p);
const docs=s=>s.docs.map(d=>({id:d.id,...d.data()}));
const required=(s)=>s.exists()?s.data():err("Registro não encontrado.");
const stable=x=>JSON.stringify(x,(k,v)=>v&&typeof v==="object"&&!Array.isArray(v)?Object.fromEntries(Object.keys(v).sort().map(k=>[k,v[k]])):v);
const clean=x=>JSON.parse(JSON.stringify(x??null));
function watch(e,target,cb,fail){return e.api.onSnapshot(target,s=>{if(s.metadata?.hasPendingWrites||env().user?.uid!==e.user.uid)return;cb(s);},fail);}
async function grantBestiary(campaignId){const e=ctx(campaignId,true);await e.api.setDoc(ref(e,"bestiaryMasterAccess",e.user.uid),{campaignId});}
function officialCards(e,s){return e.admin?docs(s).map(d=>({id:d.id,...C.card(d.model),revision:d.revision,visibility:d.visibility==="private"?"private":"public"})):docs(s).map(d=>({...d,visibility:"public"}));}
function watchBestiary(cb,fail){const e=ctx();return watch(e,col(e,e.admin?"bestiaryModels":"bestiaryCards"),s=>cb(officialCards(e,s)),fail);}
async function readCreatureRecord(id,campaignId=""){const e=ctx(campaignId);if(!e.admin&&campaignId)await grantBestiary(campaignId);const d=required(await e.api.getDocFromServer(ref(e,"bestiaryModels",id)));if(d.visibility==="private"&&!e.admin)err("Ficha reservada à administração.");return {model:C.normalizeCreature(d.model),revision:d.revision,visibility:d.visibility==="private"?"private":"public"};}
async function readCreature(id,campaignId=""){return (await readCreatureRecord(id,campaignId)).model;}
async function saveCreature(id,model,expected,visibility){const e=ctx();if(!e.admin)err("Somente a administração oficial pode alterar o Bestiário.");model=C.normalizeCreature(model);if(!model.name)err("Informe o nome da criatura.");C.ensureSize(model);const i=id||C.uid();
 await e.api.runTransaction(e.db,async tx=>{const r=ref(e,"bestiaryModels",i),old=await tx.get(r),revision=old.exists()?old.data().revision:0;if(revision!==expected)err("A criatura foi alterada. Reabra a ficha.");if(env().user?.uid!==e.user.uid)err("A conta mudou.");const access=visibility===undefined?(old.exists()&&old.data().visibility==="private"?"private":"public"):visibility;if(!["public","private"].includes(access))err("Visibilidade inválida.");tx.set(r,{model,visibility:access,revision:revision+1,updatedAt:e.api.serverTimestamp()});const cr=ref(e,"bestiaryCards",i);if(access==="private")tx.delete(cr);else tx.set(cr,{...C.card(model),revision:revision+1,updatedAt:e.api.serverTimestamp()});});return i;}
async function deleteCreature(id,expected){const e=ctx();if(!e.admin)err("Somente a administração oficial.");await e.api.runTransaction(e.db,async tx=>{const r=ref(e,"bestiaryModels",id),s=await tx.get(r);if(required(s).revision!==expected)err("A criatura mudou. Reabra a ficha.");tx.delete(r);tx.delete(ref(e,"bestiaryCards",id));});}
function watchList(campaignId,cb,fail){const e=ctx(campaignId),master=e.campaign.ownerUid===e.user.uid;return watch(e,col(e,"campaigns",campaignId,master?"conflicts":"conflictViews"),s=>cb(docs(s)),fail);}
function watchConflict(campaignId,i,callbacks){const e=ctx(campaignId),master=e.campaign.ownerUid===e.user.uid,stops=[];
 stops.push(watch(e,master?masterRef(e,campaignId,i):publicRef(e,campaignId,i),s=>callbacks.state(s.exists()?{id:i,...s.data()}:null),callbacks.error));
 if(master){stops.push(watch(e,col(e,"campaigns",campaignId,"conflicts",i,"pc"),s=>callbacks.turns(docs(s)),callbacks.error));}
 else for(const sheet of e.sheets.filter(s=>s.ownerUid===e.user.uid)){stops.push(watch(e,pcRef(e,campaignId,i,sheet.id),s=>callbacks.turn(s.exists()?{id:s.id,...s.data()}:null,sheet.id),callbacks.error));}
 const queries=[e.api.query(col(e,"campaigns",campaignId,"conflictViews",i,"rolls"),e.api.orderBy("createdAt","desc"),e.api.limit(100))];
 if(master)queries.push(e.api.query(col(e,"campaigns",campaignId,"conflicts",i,"rolls"),e.api.orderBy("createdAt","desc"),e.api.limit(100)));
 queries.forEach((q,j)=>stops.push(watch(e,q,s=>callbacks.rolls(docs(s),j===1),callbacks.error)));
 return()=>stops.forEach(f=>f());}
async function listCards(campaignId){const e=ctx(campaignId);return officialCards(e,await e.api.getDocsFromServer(col(e,e.admin?"bestiaryModels":"bestiaryCards")));}
async function create(campaignId,name,sourceId=""){const e=ctx(campaignId,true),s=C.blank(name),i=C.uid();if(!s.name)err("Informe o nome do conflito.");
 if(sourceId){const old=required(await e.api.getDocFromServer(masterRef(e,campaignId,sourceId)));for(const p of old.participants){if(p.type==="pc"){const link=e.sheets.find(x=>x.id===p.sheetId);if(link)s.participants.push(await makePC(campaignId,link.id));}else{const initial=p.initialCreature||p.creature;const fresh=C.makeCreature(initial,{name:p.name,templateId:p.templateId,type:p.type});fresh.initialCreature=C.clone(initial);fresh.relation=p.relation;fresh.hidden=p.hidden;fresh.reveal=C.clone(p.reveal);s.participants.push(fresh);}}}
 writeSize(s);await e.api.runTransaction(e.db,async tx=>{tx.set(masterRef(e,campaignId,i),C.strip(s));tx.set(publicRef(e,campaignId,i),C.projection(s));for(const p of s.participants.filter(p=>p.type==="pc"))tx.set(pcRef(e,campaignId,i,p.id),pcData(p,s));});return i;}
function writeSize(s){C.ensureSize(C.strip(s));C.ensureSize(C.projection(s));}
function pcData(p,s){return{ownerUid:p.ownerUid,slotId:p.slotId,sheetId:p.sheetId,name:p.name,image:p.image||"",active:s.status==="active",current:s.current===p.id,round:s.round,turn:p.turn};}
async function makePC(campaignId,sheetId){const e=ctx(campaignId,true),link=e.sheets.find(s=>s.id===sheetId);if(!link)err("A ficha não pertence à Campanha.");const raw=await e.readSheet(link),status=e.getStatus(link);return C.makePC(link,window.AbyssConflictRules.pcStats(raw,status));}
async function campaignSheetLinks(campaignId){return ctx(campaignId).sheets.map(s=>({id:s.id,ownerUid:s.ownerUid,slotId:s.slotId,name:s.characterName||s.slotName,portrait:s.portrait}));}
function slotRefs(e,p){return{profile:ref(e,"users",p.ownerUid,"slots",p.slotId,"data","profile"),sheet:ref(e,"users",p.ownerUid,"slots",p.slotId,"data","sheet"),status:ref(e,"users",p.ownerUid,"slots",p.slotId,"effects","state"),health:ref(e,"users",p.ownerUid,"slots",p.slotId,"effects","derived")};}
function slotValue(profile={},status={},sheet={}){return{resources:clean(profile.resources||{}),status:{effects:window.AbyssStatusEffects.normalizeEffects(status.effects),notes:String(status.notes||""),runtime:{...(status.runtime||{})}},sheetRuntime:clean(sheet.statusRuntime||{})};}
function slotFingerprint(v){return stable({resources:v.resources,status:v.status,sheetRuntime:v.sheetRuntime});}
async function readSlot(tx,e,p){const refs=slotRefs(e,p);const [profile,status,sheet]=await Promise.all([tx.get(refs.profile),tx.get(refs.status),tx.get(refs.sheet)]);const pd=required(profile),sd=status.exists()?status.data():{},sh=sheet.exists()?sheet.data():{};const value=slotValue(pd,sd,sh);
 return{refs,profile:pd,before:C.clone(value),value,changed:false,p};}
function applySlot(tx,e,c,slot,operation){
 const v=slot.value;if(slotFingerprint(v)===slotFingerprint(slot.before))return;
 const eventId="conflict-"+operation+"-"+slot.p.id;
 tx.set(slot.refs.profile,{resources:v.resources,statusResourceUpdateId:eventId,conflictSaveToken:null,updatedAt:e.api.serverTimestamp()},{merge:true});
 tx.set(slot.refs.status,{...v.status,ownerUid:slot.p.ownerUid,slotId:slot.p.slotId,sourceCampaignId:c,resourceUpdate:{id:eventId},updatedAt:e.api.serverTimestamp()});
 tx.set(slot.refs.sheet,{statusRuntime:v.sheetRuntime,conflictSaveToken:null,updatedAt:e.api.serverTimestamp()},{merge:true});
 tx.set(slot.refs.health,{health:e.deriveHealth(v.status.effects,v.resources,v.status.runtime,slot.profile.inventoryLoad),updatedAt:e.api.serverTimestamp()});
}
function addPCCondition(slot,effect,c){
 if(!effect.key||effect.partId)return;
 const engine=window.AbyssStatusEffects,record=engine.createCondition(effect.key);
 if(!record)err("Condição não encontrada.");
 if(slot.value.status.effects.some(n=>n.key===record.key&&n.type==="condition"))err("Essa Condição já está ativa. Edite ou remova a existente.");
 record.id=effect.id;record.sourceCampaignId=c;record.sourceName=effect.source;effect.nativeId=record.id;
 slot.value.status.effects=engine.normalizeEffects([...slot.value.status.effects,record]);
 const summary=engine.summarize(slot.value.status.effects,slot.value.resources,{runtime:slot.value.status.runtime});
 if(slot.value.resources.pv)slot.value.resources.pv.current=Math.min(slot.value.resources.pv.current,summary.resources.pv.max);
}
function expireEffects(s,slots,expired){for(const {target,effect} of expired){const p=C.get(s,target);if(p.type==="pc"&&effect.nativeId){const v=slots.get(p.id)?.value;if(v)v.status.effects=v.status.effects.filter(n=>n.id!==effect.nativeId);}}}
function creatureEffects(p){return (p.effects||[]).filter(e=>e.key&&!e.partId).map(e=>({...window.AbyssStatusEffects.createCondition(e.key),id:e.id})).filter(e=>e.key);}
function scenePhase(s,phase,p,slots,expired,rng,operation){
 expireEffects(s,slots,expired);const engine=window.AbyssStatusEffects;
 if(phase==="round"){
  for(const p of s.participants)if(p.type==="pc"){const v=slots.get(p.id)?.value;if(v){v.status.runtime.firstDamageThisRoundPending=true;v.sheetRuntime.firstDamageThisRoundPending=true;}}
  return;
 }
 if(!p)return;
 const slot=slots.get(p.id),values=slot?.value,resource=values?values.resources:p.creature.resources;
 const effects=values?values.status.effects:creatureEffects(p);
 const runtime=values?{...values.status.runtime,...(values.status.runtime.authorityEventId===values.sheetRuntime.authorityEventId?values.sheetRuntime:{})}:p.runtime;
 const result=engine.resolveTurn(effects,phase,rng,resource,runtime||{});
 result.runtime.turnActive=phase==="start";result.runtime.authorityEventId="conflict-"+operation;
 for(const k of ["pv","pa","sa"]){if(!resource[k]||resource[k].enabled===false)continue;resource[k]={...resource[k],...result.resources[k]};}
 if(values){values.status.runtime=result.runtime;values.sheetRuntime=result.runtime;values.status.effects=result.effects;}else {p.runtime=result.runtime;const remaining=new Set(result.effects.map(e=>e.id));p.effects=p.effects.filter(e=>!e.key||e.partId||remaining.has(e.id));}
 if(phase==="start"){
  const base=p.type==="pc"?Number(slot.profile.combat?.movement??p.movement):0;
  if(p.type==="pc"){p.movement=base;const summary=engine.summarize(effects,resource,{runtime:result.runtime,movement:base,inventoryLoad:slot.profile.inventoryLoad});p.turn.move={base:{max:Math.max(0,Math.floor(summary.effectiveMovement)),left:Math.max(0,Math.floor(summary.effectiveMovement))}};}
  else for(const m of p.creature.movements){const summary=engine.summarize(effects,resource,{runtime:result.runtime,movement:m.value});p.turn.move[m.id]={max:Math.max(0,Math.floor(summary.effectiveMovement)),left:Math.max(0,Math.floor(summary.effectiveMovement))};}
  if(result.skipTurn){p.turn.acts=0;p.turn.move=Object.fromEntries(Object.entries(p.turn.move).map(([k,m])=>[k,{...m,left:0}]));s.notes.push(p.name+": perdeu as ações do Turno pelo efeito de Condição (confira na mesa).");}
 }
 for(const roll of result.rolls)s.notes.push(p.name+" · "+roll.label+" · "+roll.die+": "+roll.result+(roll.delta!=null?" ("+roll.delta+" "+roll.resource.toUpperCase()+")":""));
}
async function mutate(campaignId,i,expected,cmd){
 const e=ctx(campaignId,true);if(!Number.isInteger(expected))err("Atualize o conflito.");if(!await e.flush())err("Salve a ficha aberta primeiro.");const operation=C.uid(),random=[];let result;
 result=await e.api.runTransaction(e.db,async tx=>{
  const s=C.clone(required(await tx.get(masterRef(e,campaignId,i))));if(s.revision!==expected)err("O conflito mudou. Confira a versão atual.");if(s.status==="ended")err("Este conflito está arquivado. Duplique-o para iniciar uma nova cena.");
  const pcs=s.participants.filter(p=>p.type==="pc"), pcDocs=await Promise.all(pcs.map(p=>tx.get(pcRef(e,campaignId,i,p.id))));
  pcs.forEach((p,k)=>{p.turn=required(pcDocs[k]).turn;});
  const previous=C.clone(s),slots=new Map();
  const allSlots=["start","next","undo","end"].includes(cmd.type);
  const needs=allSlots?pcs:pcs.filter(p=>p.id===cmd.pid&&["resource","effect","removeEffect","occurrence"].includes(cmd.type));
  await Promise.all(needs.map(async p=>slots.set(p.id,await readSlot(tx,e,p))));
  let undo=null,createUndo=false,removed=[],rngIndex=0;const rng=()=>{if(rngIndex>=random.length)random.push(Math.random());return random[rngIndex++];};
  if(cmd.type==="undo"){
    if(!s.undoId)err("Não há avanço reversível. Alterações posteriores impedem a reversão.");
    undo=required(await tx.get(undoRef(e,campaignId,i,s.undoId)));if(undo.afterRevision!==s.revision)err("O conflito mudou após o avanço.");
    for(const p of pcs){if(p.turn.version!==undo.afterTurns[p.id])err("Um jogador já utilizou recursos após esse avanço. A reversão não é segura.");}
    for(const [pid,entry] of Object.entries(undo.slots||{})){const slot=slots.get(pid);if(!slot||slotFingerprint(slot.value)!==slotFingerprint(entry.after))err("A ficha ou suas Condições mudaram depois do avanço. A reversão não é segura.");slot.value=C.clone(entry.before);}
    Object.assign(s,C.clone(undo.before));s.undoId="";
  }else{
   s.undoId="";
   switch(cmd.type){
    case "add":if(s.status!=="prepared")err("Adicione participantes durante a preparação.");for(const p of cmd.participants){if(s.participants.some(a=>a.id===p.id))continue;if(p.type==="pc"){const link=e.sheets.find(x=>x.id===p.sheetId);if(!link||link.ownerUid!==p.ownerUid||link.slotId!==p.slotId)err("Ficha não vinculada.");}s.participants.push(C.clone(p));}C.sort(s);break;
    case "remove":if(s.status!=="prepared")err("Durante a cena, marque o participante como ignorado.");removed=s.participants.filter(p=>p.id===cmd.pid&&p.type==="pc");s.participants=s.participants.filter(p=>p.id!==cmd.pid);break;
    case "sort":C.sort(s);break;
    case "order":C.moveOrder(s,cmd.pid,cmd.delta);break;
    case "rename":s.name=C.str(cmd.name,100).trim()||s.name;break;
    case "participant":{const p=C.get(s,cmd.pid);for(const k of ["initiative","name","relation","hidden","skip","reveal","paLimit","movement"])if(Object.hasOwn(cmd.patch,k))p[k]=C.clone(cmd.patch[k]);if(Object.hasOwn(cmd.patch,"paLimit")){p.turn.paLimit=p.paLimit;if(p.creature)p.creature.paLimit=p.paLimit;}break;}
    case "creature":{const p=C.get(s,cmd.pid);if(p.type==="pc")err("Use a ficha original.");p.creature=C.normalizeCreature(cmd.model);p.name=p.creature.name||p.name;p.initiative=p.creature.initiative;p.agi=p.creature.attributes.AGI;if(s.status==="prepared")p.initialCreature=C.clone(p.creature);break;}
    case "start":case "next":C.advance(s,cmd.type,(phase,p,expired)=>scenePhase(s,phase,p,slots,expired,rng,operation));createUndo=cmd.type==="next";break;
    case "pause":if(s.status!=="active")err("O conflito não está ativo.");s.status="paused";break;
    case "resume":if(s.status!=="paused")err("O conflito não está pausado.");s.status="active";break;
    case "end":if(!["active","paused","prepared"].includes(s.status))err("Conflito já encerrado.");expireEffects(s,slots,C.expiration(s,"scene",""));for(const slot of slots.values()){slot.value.status.runtime.turnActive=false;slot.value.sheetRuntime.turnActive=false;}s.status="ended";s.current="";break;
    case "turn":{const p=C.get(s,cmd.pid);p.turn=C.turnCommand(p.turn,cmd.command,{master:true,current:p.id===s.current,active:s.status==="active"});break;}
    case "resource":{const p=C.get(s,cmd.pid),slot=slots.get(p.id);if(slot&&cmd.key==="pg")err("Use os controles nativos de PG na ficha rápida.");const r=slot?slot.value.resources[cmd.key]:p.creature.resources[cmd.key];if(!r||r.enabled===false)err("Recurso desativado.");const old=r.current;r.current=C.int(r.current+cmd.delta,old,0,r.max);if(cmd.key==="pa"&&s.current===p.id&&r.current<old)p.turn=C.turnCommand(p.turn,{type:"pa",amount:old-r.current},{master:true});break;}
    case "effect":{const p=C.get(s,cmd.pid),effect=C.effectRecord(s,p.id,cmd.effect);if(!effect.name)err("Informe a condição ou efeito.");if(p.type==="pc")addPCCondition(slots.get(p.id),effect,campaignId);else if(effect.key&&!effect.partId&&p.effects.some(f=>f.key===effect.key&&!f.partId))err("Essa Condição já está ativa.");p.effects.push(effect);break;}
    case "removeEffect":case "occurrence":{const p=C.get(s,cmd.pid),effect=p.effects.find(a=>a.id===cmd.effectId);if(effect){p.effects=p.effects.filter(a=>a!==effect);expireEffects(s,slots,[{target:p.id,effect}]);}break;}
    default:err("Operação desconhecida.");
   }
  }
  s.revision=expected+1;s.updated=Date.now();s.notes=(s.notes||[]).slice(-80);
  if(createUndo){s.undoId=operation;const record={before:C.strip(previous),beforeTurns:Object.fromEntries(previous.participants.filter(p=>p.type==="pc").map(p=>[p.id,p.turn])),afterRevision:s.revision,afterTurns:Object.fromEntries(s.participants.filter(p=>p.type==="pc").map(p=>[p.id,p.turn.version])),slots:Object.fromEntries([...slots].map(([k,v])=>[k,{before:v.before,after:v.value}]))};C.ensureSize(record,850000);tx.set(undoRef(e,campaignId,i,operation),record);}
  if(undo)for(const p of s.participants.filter(p=>p.type==="pc"))p.turn=C.clone(undo.beforeTurns[p.id]);
  if(env().user?.uid!==e.user.uid||env().campaign?.id!==campaignId)err("Conta ou Campanha alterada.");
  writeSize(s);tx.set(masterRef(e,campaignId,i),C.strip(s));tx.set(publicRef(e,campaignId,i),C.projection(s));
  for(const p of s.participants.filter(p=>p.type==="pc")){const d=pcData(p,s),old=pcDocs[pcs.findIndex(x=>x.id===p.id)];if(!old?.exists()||stable(old.data())!==stable(d))tx.set(pcRef(e,campaignId,i,p.id),d);}
  for(const p of removed)tx.delete(pcRef(e,campaignId,i,p.id));
  for(const slot of slots.values())applySlot(tx,e,campaignId,slot,operation);
  return s;});return result;
}
async function playerTurn(campaignId,i,pid,version,command){const e=ctx(campaignId);const r=pcRef(e,campaignId,i,pid);return e.api.runTransaction(e.db,async tx=>{const d=required(await tx.get(r));if(d.ownerUid!==e.user.uid||d.turn.version!==version)err("O Turno mudou. Confira os recursos.");const next=C.turnCommand(d.turn,command,{current:d.current,active:d.active});tx.set(r,{...d,turn:next});return next;});}
async function rollRecord(context,event){const {campaignId,conflictId,participantId,privateRoll}=context,e=ctx(campaignId);const master=e.campaign.ownerUid===e.user.uid;
 if(!conflictId||!participantId||!Number.isFinite(Number(event.total)))return;
 if(!master&&e.hideRolls)return;
 const pub=required(await e.api.getDocFromServer(publicRef(e,campaignId,conflictId)));if(!["active","paused"].includes(pub.status))return;
 let name=context.characterName||"Personagem",hidden=false,target=null;
 if(master){const s=required(await e.api.getDocFromServer(masterRef(e,campaignId,conflictId)));if(!["active","paused"].includes(s.status))return;const p=C.get(s,participantId);name=p.name;hidden=p.hidden;target=event.trainingFaces?context.target:null;const t=target&&s.participants.find(q=>q.id===target.id);if(t&&(t.hidden||t.creature&&!t.reveal?.defense))hidden=true;}
 else{const d=required(await e.api.getDocFromServer(pcRef(e,campaignId,conflictId,participantId)));if(d.ownerUid!==e.user.uid)return;name=d.name;target=event.trainingFaces?context.target:null;}
 const priv=master&&(privateRoll||hidden||e.hideRolls);
 const data={actorUid:e.user.uid,participantId,name:C.str(name,110),title:C.str(event.title,180),kind:C.str(event.kind,35),formula:C.str(event.formula,1000),breakdown:C.str(Array.isArray(event.breakdown)?event.breakdown.join(" · "):event.breakdown,5000),total:Number(event.total),natural:Number.isFinite(event.natural)?event.natural:null,outcome:C.str(event.outcome,40),outcomeLabel:C.str(event.outcomeLabel,80),difficulty:C.str(event.difficulty,80),trainingFaces:[8,12,20].includes(event.trainingFaces)?event.trainingFaces:null,target:target?{id:C.str(target.id,140),partId:C.str(target.partId,140)}:null,createdAt:e.api.serverTimestamp()};
 // Public history contains only dice/result provided by the actor, never model data.
 const path=["campaigns",campaignId,priv?"conflicts":"conflictViews",conflictId,"rolls",C.uid()];await e.api.setDoc(ref(e,...path),data);
}
async function campaignModels(c){const e=ctx(c,true);return docs(await e.api.getDocsFromServer(col(e,"campaigns",c,"campaignCreatures")));}
async function readCampaignModelRecord(c,id){const e=ctx(c,true),d=required(await e.api.getDocFromServer(ref(e,"campaigns",c,"campaignCreatures",id)));return {model:C.normalizeCreature(d.model),revision:d.revision,visibility:"public"};}
async function saveCampaignModel(c,id,model,expected=0){const e=ctx(c,true),i=id||C.uid();model=C.normalizeCreature(model);if(!model.name)err("Informe o nome.");C.ensureSize(model);await e.api.runTransaction(e.db,async tx=>{const r=ref(e,"campaigns",c,"campaignCreatures",i),old=await tx.get(r),v=old.exists()?old.data().revision:0;if(v!==expected)err("Modelo da Campanha alterado.");tx.set(r,{model,revision:v+1,updatedAt:e.api.serverTimestamp()});});return i;}
async function deleteCampaignModel(c,id,expected){const e=ctx(c,true);await e.api.runTransaction(e.db,async tx=>{const r=ref(e,"campaigns",c,"campaignCreatures",id);if(required(await tx.get(r)).revision!==expected)err("Modelo alterado.");tx.delete(r);});}
return Object.freeze({campaignModels,readCampaignModelRecord,saveCampaignModel,deleteCampaignModel,grantBestiary,watchBestiary,listCards,readCreature,readCreatureRecord,saveCreature,deleteCreature,watchList,watchConflict,create,makePC,campaignSheetLinks,mutate,playerTurn,rollRecord,isAdmin:()=>!!env().admin,context:()=>{const e=env();return{uid:e.user?.uid||"",campaignId:e.campaign?.id||"",master:!!e.user&&e.campaign?.ownerUid===e.user.uid,hideRolls:e.hideRolls};}});
}
