/* Poderes Iniciais de Vertente — redação fornecida por Salesky. */
const VERTENTE_POWERS = {
 "corpo-indomavel": {secondary:"vanguardista",pvPerLevel:1,description:"Você recebe +1 PV Máximo por Nível, incluindo os Níveis anteriores. Além disso, uma vez por Rodada, você pode consumir até 2 PA para adicionar ao Valor Final de uma Rolagem que utilize Força, Agilidade ou Constituição, ou ao Dano de um Ataque em que possa somar sua Força ou Agilidade, 1 dado para cada PA gasto. Utilize o maior Dado de Atributo entre sua Força, Agilidade e Constituição, limitado a d10.\n\nVocê pode, por exemplo, gastar 2 PA para adicionar +2d10 a um Teste de Fortitude, mesmo que seu maior Atributo seja Força. Esse bônus não integra o Dano Base do armamento."},
 "mente-indomavel":{secondary:"especialista",skills:2,description:"Você escolhe duas Perícias adicionais para se tornar Adepto e passa a ter acesso aos Poderes de Especialista.\n\nAlém disso, uma vez por Rodada, você pode gastar até 2 PA para somar sua Inteligência ao Valor Final de um Teste de Luta ou Pontaria para cada PA gasto.\n\nPor fim, uma vez por Rodada, quando um aliado em Alcance Médio realizar um Teste de Ataque, você pode gastar 1 PA para auxiliá-lo através de orientações, instruções ou outras intervenções narrativamente plausíveis, adicionando o valor da sua própria Inteligência (INT) ao Valor Final do Teste de Ataque do aliado."},
 "espirito-indomavel":{secondary:"arcanista",spells:2,enchantment:true,description:"Você passa a ter acesso aos Poderes de Arcanista. Além disso, começa o jogo com 2 Feitiços e uma arma com um Encantamento.\n\nUma vez por Rodada, ao utilizar um Feitiço ou Poder de Entidade que fortaleça diretamente seu Corpo, armamento ou capacidades de combate, reduza seu custo em 1 PA, até o mínimo de 1 PA.\n\nApós utilizar esse efeito, você adiciona seu Poder (POD) ao Valor Final do Teste e ao Dano do próximo Ataque que realizar até o final do seu próximo Turno.\n\nEsse bônus pode ser acumulado com os benefícios concedidos pelo próprio Feitiço ou Poder, mas não consigo mesmo."},
 "expertise-saber":{secondary:"especialista",skills:2,competencies:2,description:"Você aprende duas Competências adicionais e escolhe outras duas Perícias para se tornar Adepto.\n\nAdicionalmente, quando realizar um Teste diretamente beneficiado por uma de suas Competências ou Especializações, você pode gastar 1 PA para reduzir a Margem Necessária em uma categoria. Se você precisava de um Sucesso Parcial, pode escolher passar automaticamente no Teste com resultados medianos. Você pode utilizar esse benefício uma vez por Teste.\n\nGastando 2 PA, você pode somar uma Rolagem do seu Dado de Intelecto ao Valor Final de um Teste de Perícia em que seja, no mínimo, Adepto."},
 "expertise-lutar":{secondary:"vanguardista",styles:1,description:"Você passa a ter acesso aos Poderes de Vanguardista e aprende 1 Estilo de Luta à sua escolha.\n\nAlém disso, uma vez por Rodada, você pode gastar 1 PA para analisar um Ser que consiga perceber, identificando uma informação taticamente relevante sobre ele, desde que seja possível obtê-la através de sua observação.\n\nAté o final do seu próximo Turno, ao realizar um Ataque contra o Ser analisado, você pode reduzir a Margem Necessária de sua Defesa em 1 Grau de Sucesso, até Sucesso Parcial, ou ignorar uma quantidade de RD do alvo igual à sua Inteligência (INT).\n\nEscolha um desses benefícios antes de realizar o Ataque, podendo aplicá-lo apenas uma vez por análise. Após tirar proveito desse efeito, ele se encerra."},
 "expertise-misterios":{secondary:"arcanista",spells:2,arcaneSpecializations:1,pressentir:10,description:"Você passa a ter acesso aos Poderes de Arcanista, aprende 2 Feitiços e uma Especialização de Arcanismo à sua escolha. Além disso, recebe permanentemente +10 em Pressentir.\n\nUma vez por Rodada, ao realizar um Teste de Arcanismo, você pode gastar 2 PA para adicionar sua Inteligência (INT) ao Valor Final da Rolagem.\n\nVocê também pode utilizar INT no lugar de POD para calcular sua DT de Arcanismo.\n\nPor fim, uma vez por Teste de Conjuração, você pode rerrolar gratuitamente um dado cujo resultado natural seja 1, mantendo o novo resultado."},
 "ressonancia-espiritual":{secondary:"arcanista",spells:2,paPerLevel:1,pressentir:15,description:"Você aprende 2 Feitiços adicionais, recebe +1 PA Máximo por Nível, incluindo os Níveis anteriores, e recebe permanentemente +15 em Pressentir.\n\nAlém disso, uma vez por Rodada, você pode gastar até 2 PA ao realizar um Teste de Arcanismo ou Vontade, adicionando seu Poder (POD) ao Valor Final da Rolagem para cada PA gasto."},
 "ressonancia-corporal":{secondary:"vanguardista",styles:1,prof:1,meleePower:true,description:"Você passa a ter acesso aos Poderes de Vanguardista, aprende 1 Estilo de Luta e recebe 1 Proficiência adicional à sua escolha.\n\nVocê pode utilizar seu Dado de Poder no lugar do Dado de Força ou Agilidade em Testes de Ataques Corpo a Corpo, assim como utilizar seu Poder (POD) no lugar desses Atributos no cálculo de Dano desses Ataques.\n\nAlém disso, uma vez por Rodada, ao acertar um Ataque Corpo a Corpo, você pode gastar 1 PA para adicionar seu Dado de Poder ao Dano causado, limitado a d10. Esse dado adicional não integra o Dano Base do armamento."},
 "ressonancia-mental":{secondary:"especialista",skills:2,arcaneSpecializations:1,description:"Você passa a ter acesso aos Poderes de Especialista, escolhe duas Perícias adicionais para se tornar Adepto e aprende uma Especialização de Arcanismo à sua escolha.\n\nAlém disso, uma vez por Rodada, ao conjurar um Feitiço, você pode escolher entre reduzir seu custo em PA ou aumentar sua DT em um valor igual à metade de sua Inteligência (INT), arredondada para baixo.\n\nA redução de custo respeita o mínimo de 1 PA."}
};
function activeVertentePower(){return validVertente(characterClassSelect.value,selectedVertente)?VERTENTE_POWERS[selectedVertente]:null;}
function vertenteResourceBonus(resource, level){return Math.max(0,level)*(activeVertentePower()?.[resource+"PerLevel"]||0);}
function vertenteSenseBonus(key){return key==="pressentir"?(activeVertentePower()?.pressentir||0):0;}
function vertenteMeleePower(weapon){return Boolean(weapon?.isWeapon&&weapon.weaponCategory==="melee"&&activeVertentePower()?.meleePower&&classFormation.vertenteChoices?.meleePower);}
function permittedPowerClasses(){
 const primary=characterClassSelect.value, secondary=activeVertentePower()?.secondary;
 return new Set([primary,secondary].filter(Boolean));
}
function powerRequiredClass(creation){
 if(creation?.section==="classes")return creation.classKey||"";
 if(creation?.section==="powers"){
   const origin=normalizeSearchTerm(creation.origin||"");
   return Object.keys(CHARACTER_CLASSES).find(key=>new RegExp("\\b"+key+"\\b").test(origin))||"";
 }
 return "";
}
function canAcquireClassPower(creation){
 if(creation?.initialVertente)return false;
 if(creation?.vertenteKey&&creation.vertenteKey!==selectedVertente)return false;
 const required=powerRequiredClass(creation);
 return !required||permittedPowerClasses().has(required);
}
function normalizeVertenteChoices(raw,key){
 const config=VERTENTE_POWERS[key]||{},source=raw?.key===key?raw:{};
 return {key:key||"",skills:uniqueSlots(source.skills,config.skills||0),
  competencies:uniqueSlots(source.competencies,config.competencies||0),
  specializations:uniqueSlots(source.specializations,config.arcaneSpecializations||0),
  proficiencies:uniqueSlots(source.proficiencies,config.prof||0,"proficiency"),
  spells:uniqueSlots(source.spells,config.spells||0),styles:uniqueSlots(source.styles,config.styles||0),
  meleePower:Boolean(config.meleePower&&source.meleePower),enchantedWeapon:config.enchantment?String(source.enchantedWeapon||"").slice(0,120):""};
}
function effectiveFeatureIds(){
 return new Set([...selectedFeatureIds,...(classFormation.competencies||[]),...(classFormation.specializations||[]),...(classFormation.vertenteChoices?.competencies||[]),...(classFormation.vertenteChoices?.specializations||[])].filter(Boolean));
}
function featureGrantedByFormation(id){
 return [...(classFormation.competencies||[]),...(classFormation.specializations||[]),...(classFormation.vertenteChoices?.competencies||[]),...(classFormation.vertenteChoices?.specializations||[])].includes(id);
}
function syncVertentePower(){
 const config=activeVertentePower();
 // Remove only our generated records; untouched manually learned or legacy copies remain.
 abilities=abilities.filter(a=>!a.initialVertente);
 if(config){
  const name=CLASS_FORMATIONS[characterClassSelect.value].vertentes[selectedVertente];
  const power=sanitizeAbility({id:"vertente-inicial-"+selectedVertente,section:"classes",classKey:characterClassSelect.value,vertenteKey:selectedVertente,initialVertente:true,name,description:config.description,origin:"Poder Inicial de Vertente"});
  abilities.push(power);
 }
}
function formationAbilityOptions(section){
 const learned=abilities.filter(a=>a.section===section&&!a.formationGrant);
 const options=learned.map(a=>[a.id,a.name+" · na ficha"]);
 const known=new Set(learned.map(a=>a.sourceId).filter(Boolean));
 for(const source of grimoireAbilities.filter(a=>a.section===section&&!a.shopListed&&!known.has(a.id)))options.push(["minerva:"+source.id,source.name+" · Grimório"]);
 for(const a of abilities.filter(a=>a.section===section&&a.formationGrant&&a.sourceId&&!known.has(a.sourceId))){
   const ref="minerva:"+a.sourceId;if(!options.some(([id])=>id===ref))options.push([ref,a.name+" · concedido"]);
 }
 return options;
}
function syncFormationAbilities(){
 const config=CLASS_FORMATIONS[characterClassSelect.value],choices=classFormation.vertenteChoices||{};
 const requested=[...(classFormation.abilities||[]).map(ref=>[ref,config?.abilitySection]),...(choices.spells||[]).map(ref=>[ref,"spells"]),...(choices.styles||[]).map(ref=>[ref,"styles"])];
 const sources=new Map(requested.filter(([ref,section])=>ref?.startsWith("minerva:")&&section).map(([ref,section])=>[ref.slice(8),section]));
 const previous=abilities.filter(a=>a.formationGrant);
 for(const old of previous)if(old.modifiersActive&&(!sources.has(old.sourceId)||abilities.some(a=>!a.formationGrant&&a.sourceId===old.sourceId&&a.section===old.section)))setCreationModifiersActive("sheet",old.id,false,{notify:false});
 abilities=abilities.filter(a=>!a.formationGrant);
 for(const [id,section] of sources){
   if(abilities.some(a=>a.sourceId===id&&a.section===section))continue;
   const existing=previous.find(a=>a.sourceId===id&&a.section===section);
   const source=grimoireAbilities.find(a=>a.id===id&&a.section===section&&!a.shopListed);
   if(existing){abilities.push(existing);continue;}
   if(!source)continue;
   const granted=sanitizeAbility({...source,id:createAbilityId("formation-v9"),sourceId:id,sourceVersion:source.catalogVersion||"",mediaOwner:source.mediaRefId?"minerva":"link",formationGrant:true,modifiersActive:false,shopListed:false,shopPrice:0});
   if(granted)abilities.push(granted);
 }
}
function updateFormationBenefits(){
 syncVertentePower();syncFormationAbilities();refreshSkillGrants();applyClassCalculations();renderSelectedFeatures();renderAbilities();
}
