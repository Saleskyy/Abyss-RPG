/* Abyss: model of creatures and conflict-only state. No Firebase or DOM dependency. */
(function(global){
"use strict";
const classes=["Leviatã","Impetuoso","Mortífero","Bastião","Sentinela","Maré","Natural","Flagelo","Espectro","Arcano","Aberração"];
const affinities=["Umbra","Lumen","Khaos","Nexus","Éter"], attrs=["FOR","AGI","INT","CON","POD"], senses=["ver","ouvir","farejar","tatear","degustar","pressentir"];
const acts={combat:"Combater",cast:"Conjurar",prepare:"Se Organizar",feat:"Realizar Façanha"};
const actionNames={combat:"Combate",cast:"Conjuração",prepare:"Preparação",feat:"Prolongada"};
const durations={permanent:"Até remoção manual",start:"Início do próximo Turno",end:"Final do próximo Turno",rounds:"Por Rodadas",scene:"Até o final da Cena",occurrence:"Até ocorrência específica",test:"Até remoção por Teste"};
const zones=["easy","medium","hard"], margins=["partial","normal","good","extreme","critical"];
const clone=x=>JSON.parse(JSON.stringify(x??null));
const str=(x,max=12000)=>String(x??"").slice(0,max);
const int=(x,fallback=0,min=0,max=999999)=>Number.isFinite(Number(x))&&x!==""&&x!==null&&x!==undefined?Math.max(min,Math.min(max,Math.trunc(Number(x)))):fallback;
const opt=(x,min=0)=>x===""||x==null?null:int(x,0,min);
const uid=()=>global.crypto?.randomUUID?.()||Date.now().toString(36)+"-"+Math.random().toString(36).slice(2);
const id=x=>typeof x==="string"&&/^[\w-]{1,140}$/.test(x)?x:uid();
const list=(v,n=100)=>Array.isArray(v)?v.slice(0,n):[];
const keys=(a,choices)=>list(a).filter((v,i,arr)=>choices.includes(v)&&arr.indexOf(v)===i);
const image=x=>{x=str(x,120000);return /^(https:\/\/[^\s]+|data:image\/(?:png|jpeg|webp);base64,[A-Za-z0-9+/=]+)$/i.test(x)?x:"";};
const resource=(r,enabled)=>{const max=int(r?.max,0);return{enabled:r?.enabled??enabled,max,current:int(r?.current,max,0,max)};};
const defense=(r,inherit=false)=>({value:opt(r?.value),zone:zones.includes(r?.zone)?r.zone:(inherit?"":"medium"),margin:margins.includes(r?.margin)?r.margin:(inherit?"":"partial")});
// Existing records may predate the switches. Infer their status from the saved
// configuration, never erase a value simply because the switch is turned off.
const hasDefenseData=d=>!!d&&(opt(d.value)!=null||zones.includes(d.zone)||margins.includes(d.margin));
const configured=(flag,legacy)=>typeof flag==="boolean"?flag:!!legacy;
const hasDefense=c=>configured(c.defenseEnabled,hasDefenseData(c.defense));
const hasEvasion=c=>configured(c.evasionEnabled,hasDefenseData(c.evasion));
const hasBlock=c=>configured(c.blockEnabled,opt(c.block)!=null);
function generalDefense(c){return hasDefense(c)?defense(c.defense):null;}
function evasionDefense(c){if(!hasEvasion(c))return null;const d=defense(c.evasion,true),g=generalDefense(c);return{value:d.value,zone:d.zone||g?.zone||"",margin:d.margin||g?.margin||""};}
function blockValue(c){return hasBlock(c)?opt(c.block):null;}
const texts=["description","habitat","behavior","diet","lifespan","reproduction","rarity","additional","resistances","immunities","vulnerabilities","partnership","materials"];
function normalizeCreature(raw={}){
 const x={version:1,name:str(raw.name,100).trim(),image:image(raw.image),classes:keys(raw.classes,classes),affinity:affinities.includes(raw.affinity)?raw.affinity:"",size:str(raw.size,60),resources:{},attributes:{},senses:{},skills:{},initiative:int(raw.initiative,0,-999999),defenseEnabled:hasDefense(raw),defense:defense(raw.defense),evasionEnabled:hasEvasion(raw),evasion:defense(raw.evasion,true),blockEnabled:hasBlock(raw),block:opt(raw.block),paLimit:opt(raw.paLimit),spellDT:str(raw.spellDT,100),abilityDT:str(raw.abilityDT,100),movements:[],parts:[],abilities:[],notes:str(raw.notes)};
 for(const k of texts)x[k]=str(raw[k]);for(const k of ["pv","pa","sa","pg"])x.resources[k]=resource(raw.resources?.[k],k==="pv");
 for(const k of attrs)x.attributes[k]=int(raw.attributes?.[k],0,-999999,10);for(const k of senses)x.senses[k]=opt(raw.senses?.[k]);
 for(const [k,r] of Object.entries(raw.skills||{}).slice(0,120)){if(!r||typeof r!=="object")continue;x.skills[str(k,140)]={attribute:attrs.includes(r.attribute)?r.attribute:"INT",training:["leigo","adepto","treinado"].includes(r.training)?r.training:"leigo",mainDiceCount:int(r.mainDiceCount,0,-20,20),diceModifier:str(r.diceModifier,300),fixedModifier:int(r.fixedModifier,0,-999999)};}
 x.movements=list(raw.movements,40).map(r=>({id:id(r.id),name:str(r.name,70).trim(),value:int(r.value,0)})).filter(r=>r.name);
 x.parts=list(raw.parts,50).map(r=>({id:id(r.id),name:str(r.name,70).trim(),defense:defense(r.defense,true),resistances:str(r.resistances),vulnerabilities:str(r.vulnerabilities),description:str(r.description),effects:str(r.effects),conditions:str(r.conditions)})).filter(r=>r.name);
 x.abilities=list(raw.abilities,100).map(r=>({id:id(r.id),name:str(r.name,100).trim(),description:str(r.description),type:str(r.type,70),pa:opt(r.pa),range:str(r.range,100),target:str(r.target,100),duration:str(r.duration,100),dt:str(r.dt,100),skill:str(r.skill,140),damage:str(r.damage,300),damageType:str(r.damageType,100),uses:opt(r.uses),recharge:str(r.recharge,100)})).filter(r=>r.name);
 return x;
}
function card(model){return {name:model.name,image:model.image,classes:clone(model.classes),affinity:model.affinity,size:model.size};}
function partDefense(c,partId){
 const general=generalDefense(c),p=c.parts?.find(p=>p.id===partId);if(!p)return general;
 const d=p.defense||{},derived=d.value!=null?globalThis.AbyssConflictRules?.defensePhrase(d.value):null;
 const zone=d.zone||derived?.zone||general?.zone,margin=d.margin||derived?.margin||general?.margin;
 // A missing general defense must not fabricate a Normal/Partial defense for a
 // part without its own complete configuration.
 if(!zones.includes(zone)||!margins.includes(margin))return null;
 return{value:d.value??general?.value??null,zone,margin};
}
function turnBlank(p){const moves=p.type==="pc"?[{id:"base",name:"Deslocamento",value:int(p.movement,0)}]:p.creature.movements;
 return{acts:0,actions:{combat:0,cast:0,prepare:0,feat:0},reactions:1,move:Object.fromEntries(moves.map(m=>[m.id,{max:m.value,left:m.value}])),paSpent:0,paLimit:p.type==="pc"?(p.paLimit??null):p.creature.paLimit,uses:{},roundUses:{},version:0,turnNumber:0,token:""};}
function makeCreature(model,{name,templateId="",type="creature"}={}){
 const c=normalizeCreature(model);if(name)c.name=name;const p={id:uid(),type,name:str(name||c.name,110),creature:c,templateId,initiative:c.initiative,agi:c.attributes.AGI,relation:"hostile",hidden:true,skip:false,reveal:{identity:true,parts:false,defense:false,hp:false,resources:false,conditions:false,abilities:false,resistances:false,description:false},effects:[],runtime:{},turn:null};
 p.turn=turnBlank(p);return p;
}
function makePC(link,stats){const p={id:link.id,type:"pc",sheetId:link.id,ownerUid:link.ownerUid,slotId:link.slotId,name:str(link.characterName||link.slotName||"Personagem",110),image:image(link.portrait),initiative:int(stats.initiative,0,-999999),agi:int(stats.agi,0,-999999,10),movement:int(stats.movement,0),paLimit:stats.paLimit??null,relation:"ally",hidden:false,skip:false,reveal:{identity:true,hp:false,conditions:false},effects:[],turn:null};p.turn=turnBlank(p);return p;}
function blank(name){return{version:1,name:str(name,100).trim(),status:"prepared",round:0,current:"",participants:[],revision:0,undoId:"",notes:[],sequence:0,updated:Date.now()};}
function sort(state){state.participants.sort((a,b)=>b.initiative-a.initiative||b.agi-a.agi);}
function moveOrder(state,pid,d){const i=state.participants.findIndex(p=>p.id===pid),j=i+d;if(i>=0&&j>=0&&j<state.participants.length)[state.participants[i],state.participants[j]]=[state.participants[j],state.participants[i]];}
function get(state,pid){const p=state.participants.find(p=>p.id===pid);if(!p)throw Error("Participante não encontrado.");return p;}
function resetRound(p){p.turn.reactions=1;p.turn.roundUses={};p.turn.version++;p.runtime={...(p.runtime||{}),firstDamageThisRoundPending:true};}
function resetTurn(p,token,movement=null){
 const t=p.turn, base=turnBlank(p);t.acts=1;t.actions=base.actions;t.move=base.move;t.paLimit=base.paLimit;t.paSpent=0;t.uses={};t.version++;t.turnNumber++;t.token=token;
 if(movement)for(const [k,value] of Object.entries(movement))if(t.move[k]){t.move[k].max=int(value);t.move[k].left=int(value);}
}
function expiration(state,phase,pid){
 const out=[];for(const p of state.participants){p.effects=(p.effects||[]).filter(e=>{
  let expire=false;
  if(phase==="scene")expire=e.duration==="scene";
  else if(phase==="round")expire=e.duration==="rounds"&&state.round>=e.expiresRound;
  else if(e.duration===phase&&e.anchor===pid){
   // End of the next turn means the next actual start after the effect was applied.
   expire=get(state,pid).turn.turnNumber>=e.expiresTurn;
  }
  if(expire)out.push({target:p.id,effect:e});return !expire;
 });}return out;
}
function effectRecord(state,target,{name,key="",source="",anchor=target,duration="permanent",rounds=1,notes="",partId="",nativeId=""}){
 const a=get(state,anchor||target);return{id:uid(),name:str(name,140),key:str(key,100),source:str(source,140),anchor:a.id,duration:Object.hasOwn(durations,duration)?duration:"permanent",expiresRound:Math.max(1,state.round)+int(rounds,1,1),expiresTurn:a.turn.turnNumber+1,notes:str(notes),partId:str(partId,140),nativeId:str(nativeId,140)};
}
// Lifecycle phases are handed to the adapter, which executes the existing condition engine
// on slot resources and status within the SAME transaction as the revision and public projection.
function advance(state,mode,phase=()=>{}){
 if(mode==="start"){if(state.status!=="prepared")throw Error("O conflito já começou.");if(!state.participants.some(p=>!p.skip))throw Error("Inclua pelo menos um participante ativo.");state.status="active";state.round=1;for(const p of state.participants)resetRound(p);phase("round",null,[]);state.current=state.participants.find(p=>!p.skip).id;}
 else {if(state.status!=="active")throw Error("Retome o conflito antes de avançar.");const ordered=state.participants,old=get(state,state.current);phase("end",old,[]);phase("expire",null,expiration(state,"end",old.id));const index=ordered.indexOf(old);let next=ordered.slice(index+1).find(p=>!p.skip);if(!next){next=ordered.find(p=>!p.skip);if(!next)throw Error("Nenhum participante elegível. Altere a ordem ou encerre.");state.round++;const gone=expiration(state,"round","");for(const p of ordered)resetRound(p);phase("round",null,gone);}state.current=next.id;}
 state.sequence++;const next=get(state,state.current);resetTurn(next,String(state.sequence));const gone=expiration(state,"start",next.id);phase("start",next,gone);return state;
}
function turnCommand(t,command,{master=false,current=false,active=true}={}){
 const x=clone(t);if(!active&&!master)throw Error("Conflito não está ativo.");
 const n=int(command.amount,1,1,999999);
 switch(command.type){
 case "act":if(!current&&!master)throw Error("Escolha o Ato no seu Turno.");if(x.acts<1||!Object.hasOwn(acts,command.key))throw Error("Ato indisponível.");x.acts--;x.actions[command.key]+=command.key==="prepare"?2:1;break;
 case "action":if((!current&&!master)||!Object.hasOwn(acts,command.key)||x.actions[command.key]<n)throw Error("Ação indisponível.");x.actions[command.key]-=n;break;
 case "reaction":if(x.reactions<n)throw Error("Reação indisponível.");x.reactions-=n;break;
 case "move":if((!current&&!master)||!x.move[command.key]||x.move[command.key].left<n)throw Error("Deslocamento indisponível.");x.move[command.key].left-=n;break;
 case "pa":x.paSpent=int(x.paSpent+n);break;
 case "use":case "roundUse":{const m=command.type==="use"?x.uses:x.roundUses,k=str(command.key,80);if(!k)throw Error("Informe o nome da utilização.");m[k]=int((m[k]||0)+n);break;}
 case "grant":if(!master)throw Error("Somente o Mestre.");{const val=int(command.amount,0,-999999);if(command.key==="acts"||command.key==="reactions"||command.key==="paSpent")x[command.key]=int(x[command.key]+val);else if(Object.hasOwn(acts,command.key))x.actions[command.key]=int(x.actions[command.key]+val);else if(x.move[command.key])x.move[command.key].left=int(x.move[command.key].left+val);else if(command.key==="paLimit")x.paLimit=command.amount===""?null:int(command.amount);break;}
 default:throw Error("Operação de turno inválida.");
 }x.version++;return x;
}
function projection(s){
 const participants=s.status==="prepared"?[]:s.participants.filter(p=>!p.hidden).map(p=>{
 const c=p.creature,r=p.reveal||{},v={id:p.id,type:p.type,name:p.name,initiative:p.initiative,relation:p.relation,skip:p.skip,image:p.type==="pc"?p.image:(r.identity?c.image:"")};
 if(c){if(r.identity){v.classes=clone(c.classes);v.affinity=c.affinity;v.size=c.size;}if(r.description)v.description=c.description;if(r.hp)v.pv=clone(c.resources.pv);if(r.resources)v.resources=clone(c.resources);if(r.defense)v.defense=clone(generalDefense(c));
 if(r.parts)v.parts=c.parts.map(b=>({id:b.id,name:b.name,...(r.defense?{defense:partDefense(c,b.id)}:{}),...(r.resistances?{resistances:b.resistances,vulnerabilities:b.vulnerabilities}:{}),...(r.conditions?{conditions:[b.conditions,...(p.effects||[]).filter(e=>e.partId===b.id).map(e=>e.name)].filter(Boolean).join(" · "),effects:b.effects}:{})}));
 if(r.resistances){v.resistances=c.resistances;v.immunities=c.immunities;v.vulnerabilities=c.vulnerabilities;}if(r.abilities)v.abilities=c.abilities.map(a=>({name:a.name,description:a.description}));}
 if(r.conditions)v.conditions=(p.effects||[]).filter(e=>!e.partId).map(e=>e.name);
 return v;});return{version:1,name:s.name,status:s.status,round:s.round,current:participants.some(p=>p.id===s.current)?s.current:"",revision:s.revision,participants,updated:s.updated};
}
function strip(s){const x=clone(s);for(const p of x.participants)if(p.type==="pc")delete p.turn;return x;}
function ensureSize(x,max=760000){if(new TextEncoder().encode(JSON.stringify(x)).length>max)throw Error("Registro muito grande para o Firebase. Reduza imagens ou participantes.");}
global.AbyssConflictCore=Object.freeze({classes,affinities,attrs,senses,acts,actionNames,durations,zones,margins,clone,str,int,opt,uid,id,normalizeCreature,card,hasDefense,hasEvasion,hasBlock,generalDefense,evasionDefense,blockValue,partDefense,makeCreature,makePC,blank,sort,moveOrder,get,turnBlank,resetTurn,resetRound,expiration,effectRecord,advance,turnCommand,projection,strip,ensureSize});
})(typeof window!=="undefined"?window:globalThis);
