/* Adapters around the existing Abbey sheet rules; no second skill/outcome table. */
(function(){
const C=window.AbyssConflictCore;
function pcStats(raw,status={}){
 const p=raw.profile||{},combat=p.combat||{},key=getSkillKey(SKILLS.find(s=>skillNamesMatch(s.name,"Reflexos"))||{name:"Reflexos"}),rows=raw.sheet?.skillRows||{};
 let die=getSkillTrainingDie(rows[key]?.training);
 const formation=p.classFormation||{};
 if([...(formation.mandatory||[]).map(k=>canonicalSkillKey("core:"+k)),...(formation.vertenteChoices?.skills||[])].includes(key))die=Math.max(die,getSkillTrainingDie("adepto"));
 for(const a of raw.abilities||[])for(const g of a.skillGrants||[])if(canonicalSkillKey(g.skill)===key)die=Math.max(die,getSkillTrainingDie(g.training));
 const creations=[...(raw.abilities||[]).filter(a=>a.section!=="upgrades"),...(raw.inventory||[]).map(getEffectiveInventoryItem)].filter(Boolean);
 const initiative=(combat.baseOverrides?.initiative??initiativeBaseFromTraining(die,Number(p.attributes?.AGI)||0))+sumCreationModifiers(creations,"initiative");
 const model=window.AbyssStatusEffects,base=Number(combat.movement??6),summary=model.summarize(status.effects||[],p.resources||{},{runtime:status.runtime||{},inventoryLoad:p.inventoryLoad,movement:base,skillName:"Iniciativa"});
 return{initiative:initiative+summary.testPenalty,agi:Number(p.attributes?.AGI)||0,movement:base,paLimit:null};
}
function creatureStatus(p,skill="",extra={}){const c=p.creature,effects=(p.effects||[]).filter(e=>e.key&&!e.partId).map(e=>window.AbyssStatusEffects.createCondition(e.key)).filter(Boolean);
 return window.AbyssStatusEffects.summarize(effects,c.resources,{runtime:p.runtime||{},skillName:skill,constitution:c.attributes.CON,...extra});}
function test(p,key,zone="medium",title="",target=null){
 const c=p.creature,skill=SKILLS.find(s=>getSkillKey(s)===key),name=skill?.name||key||"Teste",r=c.skills[key]||{training:"leigo",attribute:skill?.attribute||"INT",mainDiceCount:0,fixedModifier:0,diceModifier:""},status=creatureStatus(p,name);
 const parsed=parseDiceModifier(r.diceModifier);if(parsed.error)throw Error(parsed.error);
 const faces=getSkillTrainingDie(r.training),train=rollTrainingDice(r.mainDiceCount,faces,{statusAdjustment:-status.disadvantage}),a=rollAttributeDice(c.attributes[r.attribute]??0,{maximize:faces===20&&train.result===20}),extra=rollDiceModifier(parsed);
 const total=train.result+a.total+extra.total+Number(r.fixedModifier||0)+status.testPenalty,chosen=DIFFICULTIES[zone]?zone:"medium",out=evaluateOutcome(faces,train.result,total,chosen);
 const formula=[train.formula,a.formula,parsed.formula,r.fixedModifier?formatSigned(r.fixedModifier):"",status.testPenalty?formatSigned(status.testPenalty):""].filter(Boolean).join(" + ").replace(/\+ -/g,"- ");
 const breakdown=[train.formula+" ["+train.results.join(", ")+"] → "+train.result,r.attribute+": "+a.breakdown,extra.breakdown,r.fixedModifier?"Fixo "+formatSigned(r.fixedModifier):"",status.testPenalty?"Condições "+formatSigned(status.testPenalty):""].filter(Boolean);
 return{kind:"skill",title:title||name,total,natural:train.result,trainingFaces:faces,outcome:out.key,outcomeLabel:out.label,difficulty:DIFFICULTIES[chosen].label,formula,breakdown,zone:chosen,target};
}
function sense(p,key){const value=p.creature.senses[key];if(value==null)throw Error("Configure o valor do Sentido.");const title=SENSE_DEFINITIONS[key]?.name||key,status=creatureStatus(p,title,{senses:true,perception:true,sense:key}),rolled=rollDice(1,100)[0],out=classifyPercentileTest(rolled,Math.max(0,value+status.testPenalty),{automaticFailure:status.automaticFailure});return{kind:"special",title,total:rolled,natural:rolled,formula:"1d100",breakdown:["Resultado: "+rolled,"Limite: "+Math.max(0,value+status.testPenalty)],outcome:out.key,outcomeLabel:out.label};}
function damage(formula,p=null,title="Dados livres"){const parsed=parseDamageFormula(formula);if(parsed.error||!parsed.tokens.length)throw Error(parsed.error||"Informe uma fórmula.");const result=evaluateDamageFormulaDetailed(parsed,{attributeValue:p?key=>p.creature.attributes[key]??0:undefined});return{kind:p?"damage":"free",title,total:result.total,formula:parsed.formula,breakdown:[result.breakdown]};}
function evaluateTarget(record,defense){if(!record.trainingFaces||record.natural==null||!defense?.zone)return null;const outcome=evaluateOutcome(record.trainingFaces,record.natural,record.total,defense.zone);const ranks=["critical-failure","failure","partial","normal","good","extreme","critical"];return{label:outcome.label,hit:ranks.indexOf(outcome.key==="extreme-critical"?"critical":outcome.key)>=ranks.indexOf(defense.margin)};}
function currentStats(){const state=window.AbyssSheet.captureState(),status=window.AbyssSheet.getStatusSummary();return{...state.profile,initiative:Number(initiativeValue.textContent)||0,pg:{current:guardTotal(),max:guardTotal(true)},movement:status?.effectiveMovement??state.profile.combat.movement,conditions:window.AbyssSheet.getStatusEffects()};}
window.AbyssConflictRules=Object.freeze({pcStats,test,sense,damage,evaluateTarget,defensePhrase:defensePhraseForValue,currentStats,creatureStatus,skillOptions:()=>SKILLS.map(s=>({key:getSkillKey(s),name:s.name,attribute:s.attribute||"INT"})),sortSkill:(a,b)=>a.name.localeCompare(b.name,"pt-BR"),conditionOptions:()=>window.AbyssStatusEffects.getCatalog().conditions.filter(c=>!["machucado","perturbado","enlouquecido","exausto","sobrepeso","sobrepeso-extremo"].includes(c.key)),zoneLabel:key=>DIFFICULTIES[key]?.label||"—",marginLabel:key=>OUTCOMES[key]?.label||"—"});
})();
