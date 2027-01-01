/* V9 — campos opcionais de formação. Nenhum conteúdo oficial é criado aqui. */
const CLASS_FORMATIONS = {
  vanguardista: { mandatory:[["luta","pontaria"],["reflexos","fortitude"]], prof:3, abilitySection:"styles", abilityCount:1, abilityLabel:"Estilo de Luta", vertentes:{"corpo-indomavel":"Corpo Indomável","mente-indomavel":"Mente Indomável","espirito-indomavel":"Espírito Indomável"} },
  especialista: { mandatory:[["investigacao","ciencias"],["medicina","linguistica"]], prof:2, competencies:2, specializations:1, vertentes:{"expertise-saber":"Expertise em Saber","expertise-lutar":"Expertise em Lutar","expertise-misterios":"Expertise em Mistérios"} },
  arcanista: { mandatory:[["arcanismo","vontade"],["monstrologia","alquimia"]], prof:1, abilitySection:"spells", abilityCount:3, abilityLabel:"Feitiço", vertentes:{"ressonancia-espiritual":"Ressonância Espiritual","ressonancia-corporal":"Ressonância Corporal","ressonancia-mental":"Ressonância Mental"} }
};
const DEFAULT_PROFICIENCIES = ["Armas Pesadas","Equipamentos Pesados"];
let classFormation = {}, selectedVertente = "", proficiencyState = {categories:[], selected:[], ignoreWeaponPenalty:false};
const proficiencyKey = name => String(name || "").trim().normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLocaleLowerCase("pt-BR").replace(/\s+/g," ");
function normalizeProficiencyNames(raw) {
  if (!Array.isArray(raw)) return [];
  const names = new Map();
  for (const value of raw.slice(0,100)) {
    if (typeof value !== "string") continue;
    const label=value.trim().replace(/\s+/g," ").slice(0,80);
    if (label && !names.has(proficiencyKey(label))) names.set(proficiencyKey(label),label);
  }
  return [...names.values()];
}
function validVertente(classKey, key) {
  return Boolean(key && Object.hasOwn(CLASS_FORMATIONS[classKey]?.vertentes || {}, key));
}
function uniqueSlots(raw, count, allowed = null) {
  const seen=new Set();
  return Array.from({length:count},(_,i)=>{
    const value=typeof raw?.[i]==="string"?raw[i].slice(0,300):"";
    const key=allowed=== "proficiency" ? proficiencyKey(value) : value;
    if (!key||seen.has(key)||(Array.isArray(allowed)&&!allowed.includes(value))) return "";
    seen.add(key);return value;
  });
}
function normalizeClassFormation(raw, classKey) {
  const config=CLASS_FORMATIONS[classKey];
  if(!config) return {};
  const source=raw && raw.classKey===classKey ? raw : {};
  return {classKey, mandatory:config.mandatory.map((options,i)=>options.includes(source.mandatory?.[i])?source.mandatory[i]:""),
    initialProficiencies:uniqueSlots(source.initialProficiencies,config.prof,"proficiency"),
    competencies:uniqueSlots(source.competencies,config.competencies||0),
    specializations:uniqueSlots(source.specializations,config.specializations||0),
    abilities:uniqueSlots(source.abilities,config.abilityCount||0),vertenteChoices:normalizeVertenteChoices(source.vertenteChoices,validVertente(classKey,source.vertenteChoices?.key)?source.vertenteChoices.key:"")};
}
function loadClassMechanics(profile) {
  const key=characterClassSelect.value;
  classFormation=normalizeClassFormation(profile.classFormation,key);
  selectedVertente=validVertente(key,profile.vertente)?profile.vertente:"";
  if(CLASS_FORMATIONS[key])classFormation.vertenteChoices=normalizeVertenteChoices(classFormation.vertenteChoices,selectedVertente);
  const raw=profile.proficiencies||{};
  proficiencyState={categories:normalizeProficiencyNames(raw.categories),selected:normalizeProficiencyNames(raw.selected),ignoreWeaponPenalty:raw.ignoreWeaponPenalty===true};
}
function captureClassMechanics(){
  return {classFormation:normalizeClassFormation(classFormation,characterClassSelect.value),vertente:validVertente(characterClassSelect.value,selectedVertente)?selectedVertente:"",proficiencies:{categories:normalizeProficiencyNames(proficiencyState.categories),selected:normalizeProficiencyNames(proficiencyState.selected),ignoreWeaponPenalty:proficiencyState.ignoreWeaponPenalty===true}};
}
function formationSkillGrants(map) {
  if(classFormation.classKey!==characterClassSelect.value) return;
  for(const name of classFormation.mandatory||[]){
    if(!name)continue;
    const key=canonicalSkillKey("core:"+name);
    if(!SKILLS.some(skill=>getSkillKey(skill)===key))continue;
    map.set(key,{training:"adepto",sources:new Set(["Formação da Classe (Adepto)"])});
  }
  if(activeVertentePower())for(const key of classFormation.vertenteChoices?.skills||[]){
    if(!key||!SKILLS.some(skill=>getSkillKey(skill)===key))continue;
    const grant=map.get(key)||{training:"adepto",sources:new Set()};grant.sources.add(CLASS_FORMATIONS[characterClassSelect.value].vertentes[selectedVertente]+" (Adepto)");map.set(key,grant);
  }
}
function allProficiencyCategories(){
  return normalizeProficiencyNames([...DEFAULT_PROFICIENCIES,...proficiencyState.categories,...proficiencyState.selected,...(classFormation.initialProficiencies||[]),...(classFormation.vertenteChoices?.proficiencies||[]),...inventoryItems.flatMap(item=>item.requiredProficiencies||[]),...grimoireItems.flatMap(item=>item.requiredProficiencies||[])]);
}
function weaponLacksProficiency(weapon){
  if(!weapon?.isWeapon||proficiencyState.ignoreWeaponPenalty) return false;
  const required=normalizeProficiencyNames(weapon.requiredProficiencies);
  const held=new Set([...proficiencyState.selected,...(classFormation.initialProficiencies||[]),...(classFormation.vertenteChoices?.proficiencies||[])].map(proficiencyKey));
  return required.some(name=>!held.has(proficiencyKey(name)));
}
function canDefineOfficialProficiencies(){
  return itemEditorScope==="minerva" && Boolean(window.AbyssCloud?.isMinervaAdmin());
}
function renderItemProficiencyOptions(saved=[]){
  const options=document.getElementById("item-proficiency-options"), adminField=document.getElementById("item-proficiency-admin-field"),input=document.getElementById("item-required-proficiencies");
  const admin=canDefineOfficialProficiencies();
  const known=normalizeProficiencyNames(saved);
  input.value=known.join(", ");input.disabled=!admin;adminField.hidden=!admin;options.hidden=admin;
  options.replaceChildren();
  for(const name of normalizeProficiencyNames([...allProficiencyCategories(),...known])){
    const label=document.createElement("label"),check=document.createElement("input"),text=document.createElement("span");
    check.type="checkbox";check.value=name;check.dataset.requiredProficiency="";check.checked=known.some(n=>proficiencyKey(n)===proficiencyKey(name));text.textContent=name;
    label.append(check,text);options.append(label);
  }
}
function readItemProficiencyOptions(){
  if(canDefineOfficialProficiencies())return normalizeProficiencyNames(document.getElementById("item-required-proficiencies").value.split(","));
  return normalizeProficiencyNames([...document.querySelectorAll("#item-proficiency-options input[data-required-proficiency]:checked")].map(input=>input.value));
}
function updateAbilityVertente(preferred){
  const field=document.getElementById("ability-vertente-field"),select=document.getElementById("ability-vertente");
  const key=abilityClassSelect.value,active=abilitySectionSelect.value==="classes";
  const old=preferred??select.value;
  field.hidden=!active;select.disabled=!active;
  select.replaceChildren(new Option("Geral da Classe",""),...Object.entries(CLASS_FORMATIONS[key]?.vertentes||{}).map(([id,name])=>new Option(name,id)));
  select.value=validVertente(key,old)?old:"";
}
function onFormationClassChange() {
  if(classFormation.classKey===characterClassSelect.value)return;
  classFormation=normalizeClassFormation({},characterClassSelect.value);
  selectedVertente="";
  updateFormationBenefits();
  renderClassMechanics();
}
function renderClassMechanics(){
  const panel=document.getElementById("class-formation"), list=document.getElementById("proficiency-list"), vertentePanel=document.getElementById("vertente-choice"),status=document.getElementById("v9-formation-status");
  const config=CLASS_FORMATIONS[characterClassSelect.value], blocked=isNotebookReadOnly();
  const options=allProficiencyCategories();
  panel.replaceChildren();list.replaceChildren();vertentePanel.replaceChildren();
  status.textContent=selectedVertente&&config?config.vertentes[selectedVertente]:(config?CHARACTER_CLASSES[characterClassSelect.value]?.label:"Escolher Classe");
  function selectField(label,current,choices,onChange){
    const wrap=document.createElement("label");wrap.className="v9-choice";
    const title=document.createElement("span");title.textContent=label;
    const select=document.createElement("select");select.add(new Option("Escolher…",""));
    for(const [key,name] of choices)select.add(new Option(name,key));
    if(current&&!choices.some(([id])=>id===current))select.add(new Option("Registro indisponível (preservado)",current));
    select.value=current||"";select.disabled=blocked;
    select.addEventListener("change",()=>{if(isNotebookReadOnly())return;onChange(select.value);renderClassMechanics();notifySheetChanged("class-mechanics");});
    wrap.append(title,select);panel.append(wrap);
  }
  function slotFields(field,label,count,choices,extra,container=classFormation){
    const values=container[field];
    for(let i=0;i<count;i++)selectField(label+" "+(i+1),values[i],choices.filter(([key])=>!values.some((id,j)=>j!==i&&(["initialProficiencies","proficiencies"].includes(field)?proficiencyKey(id)===proficiencyKey(key):id===key))),value=>{values[i]=value;extra?.(value);});
  }
  const registerFeature=()=>{renderSelectedFeatures();refreshConstellationSelectionStates();};
  if(!config)vertentePanel.append(document.createTextNode("Escolha uma Classe no perfil para definir a formação inicial."));
  else{
    if(classFormation.classKey!==characterClassSelect.value)classFormation=normalizeClassFormation({},characterClassSelect.value);
    const heading=document.createElement("h3");heading.textContent="Vertente";
    const cards=document.createElement("div");cards.className="v91-vertente-cards";
    const previews=document.createElement("section");previews.className="v91-vertente-detail";
    const name=document.createElement("h4"),preview=document.createElement("div");preview.className="v9-vertente-preview";
    const access=document.createElement("small");access.className="v91-power-access";
    const footer=document.createElement("div");footer.className="v91-vertente-actions";
    const confirm=document.createElement("button");confirm.className="dialog-button v91-choose-vertente";confirm.type="button";
    const remove=document.createElement("button");remove.className="dt-auto-button";remove.type="button";remove.textContent="Remover Vertente";remove.disabled=blocked||!selectedVertente;
    let pending=selectedVertente||Object.keys(config.vertentes)[0];
    const buttons=[];
    for(const [id,label] of Object.entries(config.vertentes)){
      const b=document.createElement("button");b.type="button";b.className="v91-vertente-card";b.disabled=blocked;
      const title=document.createElement("strong");title.textContent=label;
      const sub=document.createElement("small");sub.textContent=id===selectedVertente?"Escolhida":CHARACTER_CLASSES[VERTENTE_POWERS[id].secondary]?.label||"";
      b.append(title,sub);b.addEventListener("click",()=>{pending=id;previewSelection();});cards.append(b);buttons.push([id,b]);
    }
    function previewSelection(){
      const power=VERTENTE_POWERS[pending];name.textContent=config.vertentes[pending]||"Vertente";
      preview.textContent=power?.description||"";
      const classes=new Set([characterClassSelect.value,power?.secondary].filter(Boolean));
      access.textContent="Acesso aos Poderes: "+[...classes].map(key=>CHARACTER_CLASSES[key]?.label||key).join(" • ");
      confirm.textContent=pending===selectedVertente?"Vertente selecionada":"Escolher Vertente";confirm.disabled=blocked||pending===selectedVertente;
      buttons.forEach(([id,b])=>{b.classList.toggle("is-active",id===pending);b.classList.toggle("is-chosen",id===selectedVertente);b.setAttribute("aria-pressed",String(id===pending));});
    }
    function choose(id){if(isNotebookReadOnly()||id===selectedVertente)return;selectedVertente=id;classFormation.vertenteChoices=normalizeVertenteChoices({},selectedVertente);updateFormationBenefits();renderClassMechanics();notifySheetChanged("vertente");}
    confirm.addEventListener("click",()=>choose(pending));remove.addEventListener("click",()=>choose(""));
    footer.append(access,confirm,remove);previews.append(name,preview,footer);vertentePanel.append(heading,cards,previews);previewSelection();
    config.mandatory.forEach((group,i)=>selectField("Adepto adicional "+(i+1),classFormation.mandatory[i],group.filter(key=>!(classFormation.vertenteChoices?.skills||[]).includes(canonicalSkillKey("core:"+key))).map(key=>{
      const skill=SKILLS.find(s=>getSkillKey(s)===canonicalSkillKey("core:"+key));
      return [key,skill?.name||key+" (indisponível no catálogo)"];
    }),value=>{classFormation.mandatory[i]=value;refreshSkillGrants();}));
    const note=document.createElement("small");note.id="class-free-skills";note.textContent=(getTrainingLimit()??0)+" escolhas livres de Perícias, além dos dois treinamentos acima. Use os controles da aba Perícias.";panel.append(note);
    slotFields("initialProficiencies","Proficiência inicial",config.prof,options.filter(name=>!(classFormation.vertenteChoices?.proficiencies||[]).some(n=>proficiencyKey(n)===proficiencyKey(name))).map(name=>[name,name]));
    if(config.competencies)slotFields("competencies","Competência",config.competencies,FEATURE_CATALOG.filter(f=>f.type==="competency"&&!(classFormation.vertenteChoices?.competencies||[]).includes(f.id)).map(f=>[f.id,f.skillName+" · "+f.name]),registerFeature);
    if(config.specializations)slotFields("specializations","Especialização",config.specializations,FEATURE_CATALOG.filter(f=>f.type==="specialization"&&!(classFormation.vertenteChoices?.specializations||[]).includes(f.id)).map(f=>[f.id,f.skillName+" · "+f.name]),registerFeature);
    if(config.abilityCount){
      slotFields("abilities",config.abilityLabel,config.abilityCount,formationAbilityOptions(config.abilitySection).filter(([id])=>!(classFormation.vertenteChoices?.[config.abilitySection]||[]).includes(id)),updateFormationBenefits);
      const hint=document.createElement("small");hint.textContent="Escolha do Grimório ou indique um registro já adquirido. Apenas registros concedidos automaticamente pela formação podem ser removidos ao alterar esta escolha.";panel.append(hint);
    }
  }
  const vertente=activeVertentePower();
  if(config&&vertente){
    const extra=classFormation.vertenteChoices;
    const title=document.createElement("h4");title.className="v91-benefits-heading";title.textContent="Benefícios da Vertente";panel.append(title);
    const mandatory=new Set((classFormation.mandatory||[]).map(key=>canonicalSkillKey("core:"+key)));
    if(vertente.skills)slotFields("skills","Adepto adicional",vertente.skills,SKILLS.filter(skill=>!mandatory.has(getSkillKey(skill))).map(skill=>[getSkillKey(skill),skill.name]),updateFormationBenefits,extra);
    if(vertente.competencies)slotFields("competencies","Competência adicional",vertente.competencies,FEATURE_CATALOG.filter(f=>f.type==="competency"&&!(classFormation.competencies||[]).includes(f.id)).map(f=>[f.id,f.skillName+" · "+f.name]),registerFeature,extra);
    if(vertente.arcaneSpecializations)slotFields("specializations","Especialização de Arcanismo",vertente.arcaneSpecializations,FEATURE_CATALOG.filter(f=>f.type==="specialization"&&skillNamesMatch(f.skillName,"Arcanismo")&&!(classFormation.specializations||[]).includes(f.id)).map(f=>[f.id,f.name+" · "+f.ability]),registerFeature,extra);
    if(vertente.prof)slotFields("proficiencies","Proficiência adicional",vertente.prof,options.filter(name=>!(classFormation.initialProficiencies||[]).some(n=>proficiencyKey(n)===proficiencyKey(name))).map(name=>[name,name]),null,extra);
    if(vertente.spells)slotFields("spells","Feitiço adicional",vertente.spells,formationAbilityOptions("spells").filter(([id])=>!(classFormation.abilities||[]).includes(id)),updateFormationBenefits,extra);
    if(vertente.styles)slotFields("styles","Estilo de Luta adicional",vertente.styles,formationAbilityOptions("styles").filter(([id])=>!(classFormation.abilities||[]).includes(id)),updateFormationBenefits,extra);
    if(vertente.enchantment){selectField("Arma a encantar",extra.enchantedWeapon,inventoryItems.filter(i=>i.isWeapon).map(i=>[i.id,i.name]),value=>extra.enchantedWeapon=value);const hint=document.createElement("small");hint.textContent="Registre o Encantamento no equipamento conforme a regra definida na mesa.";panel.append(hint);}
    if(vertente.meleePower){const label=document.createElement("label");label.className="v9-check";const input=document.createElement("input");input.type="checkbox";input.checked=extra.meleePower;input.disabled=blocked;input.addEventListener("change",()=>{if(!isNotebookReadOnly()){extra.meleePower=input.checked;notifySheetChanged("vertente-melee");}});label.append(input,document.createTextNode("Usar POD no lugar de FOR/AGI em ataques corpo a corpo com arma"));panel.append(label);}
  }
  const initial=new Set([...(classFormation.initialProficiencies||[]),...(classFormation.vertenteChoices?.proficiencies||[])].map(proficiencyKey).filter(Boolean));
  for(const name of options){
    const row=document.createElement("label");row.className="v9-check v91-proficiency-row";
    const check=document.createElement("input");check.type="checkbox";check.checked=initial.has(proficiencyKey(name))||proficiencyState.selected.some(n=>proficiencyKey(n)===proficiencyKey(name));check.disabled=blocked||initial.has(proficiencyKey(name));
    check.addEventListener("change",()=>{if(isNotebookReadOnly())return;proficiencyState.selected=proficiencyState.selected.filter(n=>proficiencyKey(n)!==proficiencyKey(name));if(check.checked)proficiencyState.selected.push(name);notifySheetChanged("proficiencies");});
    row.append(check,document.createTextNode(name+(initial.has(proficiencyKey(name))?" · inicial":"")));list.append(row);
  }
  const ignore=document.getElementById("proficiency-ignore");ignore.checked=proficiencyState.ignoreWeaponPenalty;ignore.disabled=blocked;
}
document.getElementById("proficiency-ignore").addEventListener("change",e=>{if(!isNotebookReadOnly()){proficiencyState.ignoreWeaponPenalty=e.target.checked;notifySheetChanged("proficiencies");}});
abilityClassSelect.addEventListener("change",()=>updateAbilityVertente());
document.getElementById("class-mechanics-panel").addEventListener("toggle",e=>{if(e.currentTarget.open)renderClassMechanics();});
window.addEventListener("abyss:sheet-changed",()=>{const note=document.getElementById("class-free-skills");if(note)note.textContent=(getTrainingLimit()??0)+" escolhas livres de Perícias, além dos dois treinamentos acima. Use os controles da aba Perícias.";});
