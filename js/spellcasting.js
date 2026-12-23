"use strict";
const MAGIC_FACES = {leigo:4, adepto:6, treinado:10};
const MAGIC_MODES = {normal:"Convencional", dedicated:"Dedicada", wild:"Selvagem", economic:"Econômica", ritual:"Ritualística"};
const MAGIC_RETAIN = {none:"Não reter", prolong:"Prolongar Efeito", prepare:"Preparar Feitiço"};
let spellcastingState = {attempts:[], retained:[]};
const magicDrafts = new Map();
function resetSpellcastingDrafts(){magicDrafts.clear()}
function sanitizeSpellConjuration(raw = {}) {
  raw=raw && typeof raw==="object"?raw:{};
  const n=Number(raw.dt);
  return {dt:Number.isInteger(n)&&n>=1&&n<=999999?n:null,duration:raw.duration==="scene"?"scene":"other",ritualOnly:raw.ritualOnly===true};
}
function validMagicId(value){return typeof value==="string"&&value.length>0&&value.length<=120}
function cleanMagicCosts(raw){
  return (Array.isArray(raw)?raw:[]).filter(c=>c&&["pa","sa","pv"].includes(c.resource)&&["current","max"].includes(c.pool)&&Number.isInteger(Number(c.value))&&Number(c.value)>0).slice(0,50).map(c=>({resource:c.resource,pool:c.pool,value:Math.min(999999,Number(c.value))}));
}
function sanitizeSpellcastingState(raw){
  raw=raw&&typeof raw==="object"?raw:{};
  const attempts=[],retained=[],ids=new Set(),retIds=new Set();
  for(const a of Array.isArray(raw.attempts)?raw.attempts:[]){
    if(!a||!validMagicId(a.spellId)||ids.has(a.spellId)||!Object.hasOwn(MAGIC_MODES,a.mode)||!["success","failed","ritual"].includes(a.status)||![4,6,10].includes(a.faces))continue;
    ids.add(a.spellId);
    attempts.push({spellId:a.spellId,mode:a.mode,status:a.status,dt:clampInteger(a.dt,1,999999,1),faces:a.faces,count:clampInteger(a.count,1,12,1),keep:clampInteger(a.keep,0,10,0),rolls:(Array.isArray(a.rolls)?a.rolls:[]).slice(0,12).map(v=>clampInteger(v,1,a.faces,1)),total:clampInteger(a.total,0,9999999,0),turns:clampInteger(a.turns,1,999999,1),forced:a.forced===true,retention:Object.hasOwn(MAGIC_RETAIN,a.retention)?a.retention:"none",wildReady:a.wildReady===true,prepared:a.prepared===true,originalPA:clampInteger(a.originalPA,0,999999,0),costs:cleanMagicCosts(a.costs)});
    if(attempts.length>=200)break;
  }
  for(const r of Array.isArray(raw.retained)?raw.retained:[]){
    if(!r||!validMagicId(r.id)||!validMagicId(r.spellId)||retIds.has(r.id)||!["prepare","prolong"].includes(r.mode))continue;
    retIds.add(r.id);
    retained.push({id:r.id,spellId:r.spellId,name:String(r.name||"Feitiço").slice(0,160),mode:r.mode,wildReady:r.wildReady===true});
    if(retained.length>=10)break;
  }
  return {attempts,retained};
}
function spellMagicPool(){
  const power=Math.max(0,Math.min(10,getAttributeValue("POD")));
  const row=skillFilterEntries.find(({row})=>normalizeSearchTerm(SKILLS[Number(row.dataset.skillIndex)]?.name||"")==="arcanismo")?.row;
  const training=row?getEffectiveSkillTraining(row):"leigo";
  const base=1+power,held=spellcastingState.retained.length;
  return {power,base,held,available:Math.max(0,base-held),training,faces:MAGIC_FACES[training]||4};
}
function magicRollPlan(pool,mode){
  const count=pool.available+(mode==="dedicated"?1:["wild","economic"].includes(mode)?-1:0);
  return {count,keep:Math.min(pool.power,Math.max(0,count)),faces:pool.faces};
}
function rollMagicDice(plan,rng=Math.random){
  const rolls=Array.from({length:Math.max(0,plan.count)},()=>Math.floor(rng()*plan.faces)+1);
  const keep=rolls.map((v,i)=>({v,i})).sort((a,b)=>b.v-a.v||a.i-b.i).slice(0,plan.keep);
  return {rolls,kept:keep.map(k=>k.v),total:keep.reduce((n,k)=>n+k.v,0)};
}
function magicCosts(ability,mode){
  const base=cleanMagicCosts(ability.costs),originalPA=base.filter(c=>c.resource==="pa").reduce((n,c)=>n+c.value,0);
  let costs=base;
  if(mode==="economic"){
    const current=base.filter(c=>c.resource==="pa"&&c.pool==="current").reduce((n,c)=>n+c.value,0);
    if(current>0)costs=[...base.filter(c=>!(c.resource==="pa"&&c.pool==="current")),{resource:"pa",pool:"current",value:Math.max(1,current-2)}];
  }
  return {costs,originalPA};
}
function magicCostLabel(costs){return costs?.length?costs.map(c=>costDisplayLabel(c)).join(" + "):"Sem custo cadastrado"}
function magicAttempt(id){return spellcastingState.attempts.find(a=>a.spellId===id)}
function putMagicAttempt(attempt){
  spellcastingState.attempts=[attempt,...spellcastingState.attempts.filter(a=>a.spellId!==attempt.spellId)].slice(0,200);
}
function magicError(message,local){
  const global=document.getElementById("magic-status");
  if(global)global.textContent=message;
  if(local)local.textContent=message;
  return false;
}
function magicCommitCosts(costs){
  const totals=summarizeCreationCosts(costs);
  if(findInsufficientCreationCosts(totals).length)return false;
  for(const [resource,cost] of Object.entries(totals)){
    if(!cost.current&&!cost.max)continue;
    const inputs=getResourceInputs(resource),maximum=clampInteger(inputs.maximum.value,0,999999,0)-cost.max;
    const current=clampInteger(inputs.current.value,0,999999,0)-cost.current;
    inputs.maximum.value=String(maximum);inputs.current.value=String(resource==="sa"?Math.min(current,maximum):current);
    if(cost.max)resourceMaxManual[resource]=true;
  }
  return true;
}
function magicCheckCosts(costs){return !findInsufficientCreationCosts(summarizeCreationCosts(costs)).length}
function magicCanRetain(ability,mode,retention,pool){
  if(retention==="none")return "";
  if(pool.available<2)return "É necessário manter pelo menos um Dado de Magia disponível.";
  if(retention==="prolong"&&sanitizeSpellConjuration(ability.conjuration).duration!=="scene")return "Prolongar Efeito exige duração de Cena.";
  if(retention==="prepare"&&(mode==="ritual"||sanitizeSpellConjuration(ability.conjuration).ritualOnly))return "Conjurações Ritualísticas não podem ser preparadas.";
  return "";
}
function magicSuccess(ability,attempt){
  attempt.status="success";
  attempt.wildReady=attempt.mode==="wild";
  if(attempt.retention!=="none"){
    const prepared=attempt.retention==="prepare";
    spellcastingState.retained.push({id:createAbilityId("ret"),spellId:ability.id,name:ability.name,mode:attempt.retention,wildReady:prepared&&attempt.wildReady});
    attempt.prepared=prepared;
    if(prepared)attempt.wildReady=false;
  }
}
function showMagicOutcome(ability,attempt,result,modeDetail){
  const success=attempt.status==="success",ritual=attempt.status==="ritual";
  const outcome=success?(attempt.prepared?"Feitiço preparado":"Conjuração bem-sucedida"):ritual?"Ritual em andamento":"Conjuração falhou";
  const lines=[modeDetail,`${attempt.count}d${attempt.faces}: [${result.rolls.join(", ")}]`,`Guardados (${attempt.keep}): [${result.kept.join(", ")}] = ${result.total}`,`DT ${attempt.dt} · ${attempt.total}/${attempt.dt}`];
  if(ritual)lines.push(`Turno ${attempt.turns} · continue no começo do próximo turno.`);
  if(attempt.mode==="dedicated")lines.push("Ação de Movimento utilizada.");
  if(success)lines.push(attempt.prepared?"Manifestação armazenada; libere por Reação.":attempt.retention==="prolong"?"Duração: até dissipar.":"Feitiço executado; resolva os efeitos descritos.");
  else if(!ritual&&!attempt.forced)lines.push("Ação consumida; nenhum custo normal de PA/SA.");
  if(attempt.forced)lines.push(`PA investidos: ${attempt.originalPA}.`);
  abyssRollPopup.show({name:ability.name,total:attempt.total,margin:outcome,calculation:lines,compactCalculation:true});
  playRollSound();
  window.AbyssCloud?.recordRoll?.({kind:"creation",title:ability.name+" · Conjuração",total:attempt.total,formula:`${attempt.count}d${attempt.faces} (guardar ${attempt.keep})`,breakdown:lines.join(" · "),outcomeLabel:outcome,context:window.AbyssCloud?.getRollContext?.()});
}
function magicFinish(ability,attempt,result,detail){
  putMagicAttempt(attempt);magicDrafts.delete(ability.id);
  renderResourceState();renderAbilities();notifySheetChanged("spellcasting");
  showMagicOutcome(ability,attempt,result,detail);
}
function castSpell(ability,mode,retention,local){
  if(isNotebookReadOnly()||!abilities.some(a=>a.id===ability.id&&a.section==="spells"))return false;
  const settings=sanitizeSpellConjuration(ability.conjuration),pool=spellMagicPool(),previous=magicAttempt(ability.id);
  if(previous?.status==="ritual"){mode="ritual";retention=previous.retention}
  if(!settings.dt)return magicError("Defina a DT de Conjuração no editor do Feitiço.",local);
  if(settings.ritualOnly&&mode!=="ritual")return magicError("Este Feitiço exige Conjuração Ritualística.",local);
  if(mode==="wild"&&!ability.hasDamage)return magicError("Conjuração Selvagem exige um Feitiço que cause dano.",local);
  const retainError=magicCanRetain(ability,mode,retention,pool);if(retainError)return magicError(retainError,local);
  const plan=magicRollPlan(pool,mode);
  if(plan.count<1||pool.available<1)return magicError("Dados de Magia insuficientes para esta Conjuração.",local);
  const priorRitual=previous?.status==="ritual";
  const snapshot=priorRitual?{costs:previous.costs,originalPA:previous.originalPA}:magicCosts(ability,mode);
  const action=recordSheetStatusAction(getSheetStatusRollContext("Arcanismo",{actionName:ability.name,magic:true,paCost:snapshot.costs.filter(c=>c.resource==="pa").reduce((n,c)=>n+c.value,0)}),{checkOnly:true,chargeSurcharge:false});
  if(!action.ok)return false;
  const payable=[...snapshot.costs,...(action.extraPA?[{resource:"pa",pool:"current",value:action.extraPA}]:[])];
  if(!magicCheckCosts(payable))return magicError("Recursos insuficientes para o custo do Feitiço.",local);
  const result=rollMagicDice(plan),dt=priorRitual?previous.dt:settings.dt,total=result.total+(priorRitual?previous.total:0);
  const attempt={spellId:ability.id,mode,dt,...plan,rolls:result.rolls,total,turns:priorRitual?previous.turns+1:1,forced:false,retention,wildReady:false,prepared:false,originalPA:snapshot.originalPA,costs:snapshot.costs,status:total>=dt?"success":mode==="ritual"?"ritual":"failed"};
  if(attempt.status==="success"){
    if(!magicCommitCosts(payable))return magicError("Recursos insuficientes.",local);
    magicSuccess(ability,attempt);
  }
  magicFinish(ability,attempt,result,`Conjuração ${MAGIC_MODES[mode]} · ${attempt.status==="success"?magicCostLabel(payable):"sem custo normal"}`);
  return true;
}
function forceSpell(ability,local){
  const previous=magicAttempt(ability.id);
  if(isNotebookReadOnly()||!previous||previous.status!=="failed"||previous.forced||previous.mode==="ritual")return false;
  const pool=spellMagicPool();
  const error=magicCanRetain(ability,previous.mode,previous.retention,pool);if(error)return magicError(error,local);
  if(previous.count>magicRollPlan(pool,previous.mode).count||pool.available<1)return magicError("Os Dados de Magia originais já não estão disponíveis.",local);
  const forcedCost=previous.originalPA?[{resource:"pa",pool:"current",value:previous.originalPA}]:[];
  // The original PA paid to force the spell counts as its PA cost; other resources are paid on success.
  const otherCosts=previous.costs.filter(c=>c.resource!=="pa"||c.pool==="max");
  if(!magicCheckCosts([...forcedCost,...otherCosts]))return magicError("Recursos insuficientes para a tentativa forçada.",local);
  const plan={count:previous.count,keep:previous.keep,faces:previous.faces},result=rollMagicDice(plan);
  const attempt={...previous,rolls:result.rolls,total:result.total,forced:true,wildReady:false,prepared:false,status:result.total>=previous.dt?"success":"failed"};
  if(!magicCommitCosts(attempt.status==="success"?[...forcedCost,...otherCosts]:forcedCost))return false;
  if(attempt.status==="success")magicSuccess(ability,attempt);
  magicFinish(ability,attempt,result,`Conjuração Forçada · ${MAGIC_MODES[attempt.mode]} · ${attempt.originalPA} PA investidos`);
  return true;
}
function spellWildPending(id){const a=magicAttempt(id);return !!(a?.status==="success"&&a.wildReady&&!a.prepared)}
function spellWildDamageParsed(parsed){
  if(parsed.error||!parsed.tokens?.length)return null;
  const index=parsed.tokens.findIndex(t=>t.type==="dice"&&t.sign>0);
  if(index<0)return null;
  const tokens=parsed.tokens.map((t,i)=>i===index?{...t,count:t.count+1}:t);
  return {...parsed,tokens,formula:tokens.map((t,i)=>(t.sign<0?"−":i?"+":"")+(t.type==="dice"?`${t.count}d${t.faces}`:t.type==="attribute"?t.attribute:t.value)).join("")};
}
function consumeSpellWild(id){
  const a=magicAttempt(id);if(a?.wildReady){a.wildReady=false;renderAbilities();notifySheetChanged("spell-wild-damage");}
}
function spellEffectsAvailable(creation,scope,trigger){
  if(scope!=="sheet"||creation?.section!=="spells"||!sanitizeSpellConjuration(creation.conjuration).dt)return true;
  const a=magicAttempt(creation.id);
  if(a?.status==="success"&&!a.prepared)return true;
  showAbyssAlert({eyebrow:"Feitiçaria",title:"Conjure o Feitiço primeiro",message:a?.prepared?"Libere o Feitiço preparado na seção Feitiçaria para manifestar seus efeitos.":"Conclua uma Conjuração bem-sucedida para resolver os efeitos deste Feitiço.",trigger});
  return false;
}
function releaseSpellRetention(id,release){
  if(isNotebookReadOnly())return;
  const r=spellcastingState.retained.find(x=>x.id===id);if(!r)return;
  const ability=abilities.find(a=>a.id===r.spellId&&a.section==="spells");
  if(release&&(!ability||r.mode!=="prepare"))return;
  spellcastingState.retained=spellcastingState.retained.filter(x=>x.id!==id);
  if(release){
    const old=magicAttempt(r.spellId);
    putMagicAttempt({...old,spellId:r.spellId,mode:old?.mode||"normal",status:"success",dt:old?.dt||sanitizeSpellConjuration(ability.conjuration).dt||1,faces:old?.faces||spellMagicPool().faces,count:old?.count||1,keep:old?.keep||0,rolls:old?.rolls||[],total:old?.total||0,turns:old?.turns||1,forced:old?.forced||false,retention:"none",wildReady:r.wildReady,prepared:false,originalPA:old?.originalPA||0,costs:old?.costs||[]});
    abyssRollPopup.show({name:r.name,total:"Liberado",margin:"Reação · sem novo custo",calculation:["Resolva os efeitos e respeite o alcance, alvos e requisitos do Feitiço.","Dado de Magia devolvido."]});
  }
  renderAbilities();notifySheetChanged("spell-retention");
}
function cancelMagicRitual(id){if(isNotebookReadOnly())return;spellcastingState.attempts=spellcastingState.attempts.filter(a=>a.spellId!==id||a.status!=="ritual");magicDrafts.delete(id);renderAbilities();notifySheetChanged("spell-ritual-cancel")}
function magicEl(tag,props={},children=[]){const el=Object.assign(document.createElement(tag),props);el.append(...children);return el}
function magicButton(label,fn,disabled=false){const b=magicEl("button",{type:"button",className:"magic-button",textContent:label,disabled});b.addEventListener("click",fn);return b}
function magicSelect(entries,value,change){const el=magicEl("select");for(const [v,l] of entries){el.append(new Option(l,v))}el.value=value;el.addEventListener("change",()=>change(el.value));return el}
function createSpellcastingControls(ability){
  const cfg=sanitizeSpellConjuration(ability.conjuration),a=magicAttempt(ability.id),activeRitual=a?.status==="ritual",locked=isNotebookReadOnly();
  const draft=magicDrafts.get(ability.id)||{mode:cfg.ritualOnly?"ritual":"normal",retention:"none",open:false};
  if(activeRitual){draft.mode="ritual";draft.retention=a.retention}
  magicDrafts.set(ability.id,draft);
  const root=magicEl("div",{className:"spell-casting-controls"});root.dataset.spellControls=ability.id;
  const title=magicEl("strong",{textContent:cfg.dt?`DT de Conjuração · ${cfg.dt}`:"DT de Conjuração não definida"});
  const preview=magicEl("p",{className:"magic-preview"}),local=magicEl("p",{className:"magic-result",role:"status"});
  const modes=Object.entries(MAGIC_MODES).filter(([m])=>(!cfg.ritualOnly||m==="ritual")&&(m!=="wild"||ability.hasDamage));
  if(!modes.some(([m])=>m===draft.mode))draft.mode=modes[0][0];
  if(!activeRitual&&((draft.retention==="prolong"&&cfg.duration!=="scene")||(draft.retention==="prepare"&&draft.mode==="ritual")))draft.retention="none";
  const type=magicSelect(modes.map(([value,label])=>[value,"Conjuração "+label]),draft.mode,v=>{draft.mode=v;if(v==="ritual"&&draft.retention==="prepare")draft.retention="none";refresh()});
  type.disabled=locked||activeRitual;type.setAttribute("aria-label","Tipo de Conjuração");
  const retainSelect=magicSelect(Object.entries(MAGIC_RETAIN).filter(([v])=>v!=="prolong"||cfg.duration==="scene"),draft.retention,v=>{draft.retention=v;refresh()});
  retainSelect.setAttribute("aria-label","Modalidade de Retenção");
  const retain=magicButton("Reter",()=>{draft.open=!draft.open;refresh()});retain.setAttribute("aria-label","Opções para Reter Feitiço");
  const cast=magicButton(activeRitual?"Avançar ritual (novo turno)":"Conjurar",()=>castSpell(ability,draft.mode,draft.retention,local));
  const actions=magicEl("div",{className:"magic-cast-actions"},[type,cast,retain]);
  const force=magicButton("Conjuração Forçada",()=>forceSpell(ability,local),locked);
  const cancel=magicButton("Cancelar ritual",()=>cancelMagicRitual(ability.id),locked);
  function refresh(){
    const pool=spellMagicPool(),plan=magicRollPlan(pool,draft.mode),cost=magicCosts(ability,draft.mode);
    retainSelect.hidden=!draft.open&&!activeRitual;
    retainSelect.disabled=locked||activeRitual;
    retainSelect.querySelector('option[value="prepare"]').disabled=draft.mode==="ritual"||cfg.ritualOnly;
    retainSelect.value=draft.retention;
    retain.disabled=locked||activeRitual||pool.available<2;
    retain.setAttribute("aria-expanded",String(!retainSelect.hidden));
    preview.textContent=`${Math.max(0,plan.count)}d${plan.faces} · guardar ${plan.keep} · ${magicCostLabel(cost.costs)}`+(draft.mode==="dedicated"?" · Ação de Movimento":draft.mode==="ritual"?" · 1 Ação por turno":"");
    const warning=!cfg.dt?"Defina a DT no editor do Feitiço.":pool.available<1||plan.count<1?"Dados de Magia insuficientes para esta Conjuração.":magicCanRetain(ability,draft.mode,draft.retention,pool);
    cast.disabled=locked||!!warning;
    const result=a?(a.status==="ritual"?`Ritual: ${a.total}/${a.dt} · ${a.turns} turno(s)`:`Última Conjuração: ${a.total}/${a.dt} · ${a.status==="success"?(a.prepared?"Preparado":"Sucesso"):"Falha"}`+(a.forced?" · Forçada":"")+(a.wildReady?" · +1 dado de dano disponível":"")):"";
    local.textContent=[result,warning].filter(Boolean).join(" · ");
    force.hidden=!(a?.status==="failed"&&!a.forced&&a.mode!=="ritual");
    cancel.hidden=!activeRitual;
  }
  root.append(title,preview,actions,retainSelect,local,force,cancel);
  root.refreshMagic = refresh;
  refresh();return root;
}
function renderSpellcastingPanel(){
  const panel=document.getElementById("spellcasting-panel");if(!panel)return;
  panel.hidden=activeAbilitySection!=="spells";
  document.querySelectorAll("[data-spell-controls]").forEach(el=>el.refreshMagic?.());
  const pool=spellMagicPool(),locked=isNotebookReadOnly();
  document.getElementById("magic-training-label").textContent=`Arcanismo: ${TRAINING[pool.training]?.label||"Leigo"} · POD ${pool.power} · Dado de Magia d${pool.faces}`;
  document.getElementById("magic-pool-count").textContent=`${pool.available} / ${pool.base} disponíveis`;
  const dice=document.getElementById("magic-dice-pool");dice.replaceChildren();
  for(let i=0;i<Math.max(pool.base,pool.held);i++){const icon=createAbyssDiceIcon(pool.faces);icon.classList.toggle("is-retained",i>=pool.available);icon.title=i>=pool.available?"Dado comprometido":"Dado disponível";dice.append(icon)}
  document.getElementById("magic-retained-count").textContent=`${pool.held} retidos`;
  const list=document.getElementById("magic-retentions");list.replaceChildren();
  if(!spellcastingState.retained.length)list.append(magicEl("p",{className:"magic-empty",textContent:"Nenhum Feitiço retido."}));
  for(const r of spellcastingState.retained){
    const ability=abilities.find(a=>a.id===r.spellId&&a.section==="spells");
    const text=magicEl("div",{},[magicEl("strong",{textContent:ability?.name||r.name}),magicEl("small",{textContent:r.mode==="prepare"?"Preparado · liberar por Reação":"Prolongado · até dissipar"})]);
    const buttons=magicEl("div",{className:"magic-row-actions"});
    if(r.mode==="prepare"&&ability)buttons.append(magicButton("Liberar",()=>releaseSpellRetention(r.id,true),locked));
    buttons.append(magicButton("Dissipar",()=>releaseSpellRetention(r.id,false),locked));
    list.append(magicEl("article",{className:"magic-retention-row"},[createAbyssDiceIcon(pool.faces),text,buttons]));
  }
  const rituals=document.getElementById("magic-rituals");rituals.replaceChildren();
  const active=spellcastingState.attempts.filter(a=>a.status==="ritual");
  if(!active.length)rituals.append(magicEl("p",{className:"magic-empty",textContent:"Nenhum ritual em andamento."}));
  for(const a of active){
    const ability=abilities.find(x=>x.id===a.spellId&&x.section==="spells");
    const text=magicEl("div",{},[magicEl("strong",{textContent:ability?.name||"Feitiço removido"}),magicEl("small",{textContent:`${a.total}/${a.dt} · ${a.turns} turno(s)`})]);
    const buttons=magicEl("div",{className:"magic-row-actions"});
    if(ability)buttons.append(magicButton("Avançar turno",()=>castSpell(ability,"ritual",a.retention,document.getElementById("magic-status")),locked));
    buttons.append(magicButton("Cancelar",()=>cancelMagicRitual(a.spellId),locked));
    rituals.append(magicEl("article",{className:"magic-retention-row"},[createAbyssDiceIcon(a.faces),text,buttons]));
  }
}
window.addEventListener("abyss:sheet-changed",()=>{renderSpellcastingPanel();if(trainingFilter.value==="trained")filterSkills()});
window.addEventListener("abyss:status-sheet-rendered",()=>{if(trainingFilter.value==="trained")filterSkills();renderSpellcastingPanel()});

