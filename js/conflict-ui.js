(function(){
"use strict";
const C=window.AbyssConflictCore,R=window.AbyssConflictRules;
let app,head,content,notice,quickDock,nativeMain,mainAnchor,quickId="",selected="",campaignId="",conflictId="",state=null,turns={},publicRolls=[],privateRolls=[],stops=[],bestStop=null,busy=false,mode="",libraryMode="global",cards=[],localModels=[],editor=null,pickCallback=null,privateRoll=true,targetId="",targetPart="",targetArmed=false,quickSection="profile",listData=[],bestFilters={query:"",classFilter:"",affFilter:"",sizeFilter:"",visibility:""},battleTab="actions",battleSide="turn",ownId="",battleDraft={skill:"",zone:"medium",sense:"ver",formula:"",number:1,resource:"pv"},quickMode="resources",quickFormula="";
const cloud=()=>window.AbyssCloud?.conflict,$=id=>document.getElementById(id);
function el(tag,cls="",txt){const e=document.createElement(tag);if(cls)e.className=cls;if(txt!==undefined)e.textContent=String(txt);return e;}
function add(parent,...nodes){parent.append(...nodes.filter(Boolean));return parent;}
function button(txt,fn,cls="",disabled=false){const b=el("button","cc-button "+cls,txt);b.type="button";b.disabled=disabled;b.addEventListener("click",()=>run(fn));return b;}
function heading(txt,extras=[]){return add(el("div","cc-section-head"),el("h3","",txt),...extras);}
function msg(text,warn=false){if(notice){notice.textContent=text||"";notice.classList.toggle("is-error",warn);notice.hidden=!text;}}
async function run(fn){if(busy)return;busy=true;try{msg("");await fn();}catch(e){msg(e?.message||"Não foi possível concluir.",true);console.warn("Abyss conflito:",e);}finally{busy=false;}}
function input(label,value,onChange,{type="text",min,max,placeholder="",options=null,textarea=false,optional=false}={}){
 const l=el("label","cc-field"),title=el("span","",label),v=options?el("select"):textarea?el("textarea"):el("input");
 if(options){for(const opt of options){const o=el("option","",Array.isArray(opt)?opt[1]:opt);o.value=Array.isArray(opt)?opt[0]:opt;v.append(o);}}else if(!textarea){v.type=type;if(min!=null)v.min=min;if(max!=null)v.max=max;v.placeholder=placeholder;}
 if(type==="checkbox")v.checked=!!value;else v.value=value??"";
 v.addEventListener(options||type==="checkbox"?"change":"input",()=>onChange(type==="checkbox"?v.checked:type==="number"?(optional&&v.value===""?null:Number(v.value)):v.value,v));
 return add(l,title,v);
}
function changeField(label,val,cb,options){const f=input(label,val,()=>{},options);const v=f.querySelector("input,select,textarea");v.addEventListener("change",()=>run(()=>cb(v.type==="checkbox"?v.checked:v.type==="number"?(v.value===""?null:Number(v.value)):v.value)));return f;}
function section(title,children,open=false){const d=el("details","cc-detail");d.open=open;return add(d,el("summary","",title),...children);}
function image(url,name,cls="cc-portrait"){const box=el("div",cls);if(typeof url==="string"&&/^(https:\/\/|data:image\/(png|jpeg|webp);base64,)/i.test(url)){const img=el("img");img.src=url;img.alt="";img.referrerPolicy="no-referrer";img.onerror=()=>{img.remove();box.textContent=String(name||"?").slice(0,1);};box.append(img);}else box.textContent=String(name||"?").slice(0,1).toUpperCase();return box;}
function tag(t){return el("span","cc-tag",t);}
function grid(...children){return add(el("div","cc-fields"),...children);}
function clickConfirm(title,message){return window.showAbyssConfirm?window.showAbyssConfirm({title,message,eyebrow:"Abyss RPG",confirmLabel:"Confirmar"}):Promise.resolve(confirm(message));}
function stop(){stops.forEach(f=>f());stops=[];bestStop?.();bestStop=null;}
function mount(){
 if(app)return;app=el("section","cc-app");app.id="abyss-conflict-app";app.hidden=true;
 head=el("header","cc-header");notice=el("p","cc-notice");notice.role="status";notice.hidden=true;content=el("main","cc-content");quickDock=el("section","cc-native-dock");quickDock.hidden=true;
 add(app,head,notice,content,quickDock);document.body.append(app);
 const gr=$("minerva-button");if(gr){const b=button("Bestiário",()=>openBestiary(""),"cc-top-button");b.id="bestiary-button";gr.insertAdjacentElement("afterend",b);}
 const campaign=$("campaign-shield-button");if(campaign){const b=button("Conflitos",openCampaign,"cc-campaign-button campaign-primary-button");b.id="campaign-conflicts-button";campaign.insertAdjacentElement("afterend",b);campaign.insertAdjacentElement("afterend",button("Bestiário",()=>openBestiary(cloud().context().campaignId),"cc-campaign-button campaign-ghost-button"));}
 const hist=$("campaign-shield-history");if(hist)hist.insertAdjacentElement("afterend",button("Conflitos",openCampaign,"cc-campaign-button"));
 window.addEventListener("abyss:account-changed",()=>{if(!app.hidden){stop();detachNative();app.hidden=true;document.body.classList.remove("cc-open","cc-native");mode="";quickId="";state=null;campaignId="";conflictId="";}});
}
function show(){mount();app.hidden=false;document.body.classList.add("cc-open");}
function pageMode(kind){app.dataset.page=kind;}
function title(name,sub="",controls=[]){head.replaceChildren(add(el("div","cc-title"),el("h2","",name),sub?el("small","",sub):null),add(el("div","cc-toolbar"),...controls,button("Fechar",closeApp,"cc-quiet")));}
async function closeApp(){if(!await canLeaveEditor())return;if(!await closeQuick())return;stop();app.hidden=true;document.body.classList.remove("cc-open");mode="";state=null;conflictId="";editor=null;}
function exportModel(model){const blob=new Blob([JSON.stringify({schema:"abyss-creature-v1",model},null,2)],{type:"application/json"}),url=URL.createObjectURL(blob),a=el("a");a.href=url;a.download=(model.name||"criatura").replace(/[^\p{L}\p{N} _-]/gu,"")+".json";a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);}
function importModel(cb){const f=el("input");f.type="file";f.accept=".json,application/json";f.addEventListener("change",()=>run(async()=>{const file=f.files[0];if(!file||file.size>900000)throw Error("Arquivo JSON inválido ou muito grande.");const x=JSON.parse(await file.text());if(x.schema!=="abyss-creature-v1"||!x.model)throw Error("Use um arquivo exportado pelo Bestiário.");const m=C.normalizeCreature(x.model);if(!m.name)throw Error("Nome ausente.");await cb(m);}));f.click();}
async function openBestiary(cid="",callback=null){
 mount();if(!cloud()?.context().uid){show();pageMode("bestiary");title("Bestiário");content.replaceChildren(el("p","cc-empty","Entre na sua conta para usar o Bestiário."));return;}if(!await closeQuick())return;bestStop?.();bestStop=null;
 if(!callback){stop();state=null;conflictId="";}campaignId=cid;mode="bestiary";pickCallback=callback;editor=null;libraryMode="global";show();
 bestFilters={query:"",classFilter:"",affFilter:"",sizeFilter:"",visibility:""};cards=await cloud().listCards(cid);localModels=cid&&cloud().context().master?await cloud().campaignModels(cid):[];
 bestStop=cloud().watchBestiary(value=>{cards=value;if(mode==="bestiary"&&!editor)renderBestiary();},e=>msg(e.message,true));renderBestiary();
}
function affiliation(affinity){const span=tag(affinity||"Sem afinidade");if(affinity){const icons={"Éter":"eter","Umbra":"umbra","Nexus":"nexus","Khaos":"khaos","Lumen":"lumen"};span.dataset.affinity=icons[affinity]||"";if(icons[affinity]){const icon=el("img","cc-affinity-icon");icon.src="assets/images/"+icons[affinity]+".png";icon.alt="";span.prepend(icon);}}return span;}
const searchable=s=>String(s).normalize("NFD").replace(/\p{M}/gu,"").toLowerCase();
function renderBestiary(){
 if(mode!=="bestiary")return;pageMode(editor?(editor.editing?"beast-edit":"beast-read"):"bestiary");
 const admin=cloud().isAdmin(),master=campaignId&&cloud().context().master,canEdit=libraryMode==="global"?admin:master;
 const controls=[...(pickCallback?[button("Voltar ao conflito",async()=>{if(await canLeaveEditor())await returnFromBestiary();})]:[]),...(!editor&&master?[button("Oficial",()=>{libraryMode="global";bestFilters.visibility="";editor=null;renderBestiary();},libraryMode==="global"?"is-active":""),button("Da Campanha",()=>{libraryMode="campaign";bestFilters.visibility="";editor=null;renderBestiary();},libraryMode==="campaign"?"is-active":"")]:[])];
 title(editor?editor.model.name||"Nova criatura":"Bestiário",editor?(editor.editing?"Edição de ficha":libraryMode==="campaign"?"Acervo da Campanha":editor.visibility==="private"?"Ficha privada · Administração":"Bestiário de Abyss"):libraryMode==="campaign"?"Criaturas da Campanha":"Catálogo de criaturas de Abyss",controls);
 if(editor){renderEditorPage();return;}
 const filter=el("div","cc-filter"),list=el("div","cc-beast-grid"),count=el("span","cc-muted"),source=libraryMode==="global"?cards:localModels.map(r=>({id:r.id,revision:r.revision,...C.card(r.model),model:r.model}));
 function repaint(){const {query,classFilter,affFilter,sizeFilter,visibility}=bestFilters,filtered=source.filter(x=>(!query||searchable(x.name).includes(searchable(query)))&&(!classFilter||x.classes?.includes(classFilter))&&(!affFilter||(affFilter==="none"?!x.affinity:x.affinity===affFilter))&&(!sizeFilter||x.size===sizeFilter)&&(!visibility||(x.visibility||"public")===visibility));list.replaceChildren();count.textContent=filtered.length+" "+(filtered.length===1?"criatura":"criaturas");
  for(const x of filtered){const b=button("",async()=>{const record=libraryMode==="campaign"?await cloud().readCampaignModelRecord(campaignId,x.id):(admin||master)?await cloud().readCreatureRecord(x.id,master?campaignId:""):null;openEditor(record?.model||x,{id:x.id,revision:record?.revision??x.revision,editable:canEdit,editing:false,publicOnly:!record,templateId:x.id,visibility:record?.visibility||x.visibility||"public"});},"cc-beast-card");
   add(b,image(x.image,x.name,"cc-beast-photo"),add(el("div","cc-card-copy"),el("h3","",x.name),el("p","cc-beast-class",(x.classes||[]).join(" · ")||"Sem classe definida"),add(el("div","cc-tags"),affiliation(x.affinity),x.size?tag(x.size):null,x.visibility==="private"?el("span","cc-private-tag","Privada"):null)),el("span","cc-card-link","Consultar →"));list.append(b);}
  if(!filtered.length)list.append(add(el("div","cc-library-empty"),el("h3","","Nenhuma criatura encontrada"),el("p","cc-muted",source.length?"Experimente outro filtro.":"O Bestiário ainda está vazio."),canEdit&&!source.length?button("Cadastrar criatura",()=>openEditor({},{editable:true,editing:true,revision:0}),"cc-primary"):null));}
 add(filter,input("Pesquisar",bestFilters.query,v=>{bestFilters.query=v;repaint();},{placeholder:"Nome da criatura"}),input("Classe",bestFilters.classFilter,v=>{bestFilters.classFilter=v;repaint();},{options:[["","Todas"],...C.classes]}),input("Afinidade",bestFilters.affFilter,v=>{bestFilters.affFilter=v;repaint();},{options:[["","Todas"],["none","Sem afinidade"],...C.affinities]}),input("Tamanho",bestFilters.sizeFilter,v=>{bestFilters.sizeFilter=v;repaint();},{options:[["","Todos"],...new Set(source.map(s=>s.size).filter(Boolean))]}),admin&&libraryMode==="global"?input("Visibilidade",bestFilters.visibility,v=>{bestFilters.visibility=v;repaint();},{options:[["","Todas"],["public","Públicas"],["private","Privadas"]]}):null);
 const actions=el("div","cc-toolbar");if(canEdit)add(actions,button("+ Criar criatura",()=>openEditor({}, {editable:true,editing:true,revision:0}),"cc-primary"),button("Importar ficha",()=>importModel(m=>openEditor(m,{editable:true,editing:true,revision:0}))));
 content.replaceChildren(add(el("div","cc-library"),filter,add(el("div","cc-library-line"),count,actions),list));repaint();
}
function openEditor(model,opts){editor={model:C.normalizeCreature(model),visibility:"public",consultTab:"overview",formTab:"Identidade",...opts};if(editor.editing===undefined)editor.editing=!editor.id&&!!editor.editable;renderBestiary();}

function editorDirty(e=editor){return !!(e?.editing&&(!e.original||e.visibility!==e.original.visibility||JSON.stringify(C.normalizeCreature(e.model))!==JSON.stringify(C.normalizeCreature(e.original.model))));}
async function canLeaveEditor(){return !editorDirty()||await clickConfirm("Descartar alterações?","As alterações ainda não salvas serão descartadas.");}
function commitCreature(e,id,model,revision,visibility){
 e.id=id;e.templateId=id;e.revision=revision;e.visibility=visibility;e.original={model:C.clone(model),visibility};
 if(libraryMode==="global"){const item={id,...C.card(model),revision,visibility};const i=cards.findIndex(x=>x.id===id);if(i<0)cards.push(item);else if((cards[i].revision??0)<=revision)cards[i]=item;}
 else{const item={id,model:C.clone(model),revision};const i=localModels.findIndex(x=>x.id===id);if(i<0)localModels.push(item);else if((localModels[i].revision??0)<=revision)localModels[i]=item;}
}
async function refreshModels(){cards=await cloud().listCards(campaignId);if(campaignId&&cloud().context().master)localModels=await cloud().campaignModels(campaignId);}
async function returnFromBestiary(){bestStop?.();bestStop=null;editor=null;mode="conflict";pickCallback=null;renderConflict();}
function returnCatalogue(){if(editor.onSave)return returnFromBestiary();editor=null;renderBestiary();}
function renderEditorPage(){
 const e=editor,m=e.model;if(!e.editing&&!e.onSave){renderCreatureConsult(e);return;}
 pageMode("beast-edit");
 const tools=el("div","cc-toolbar"),sidebar=el("aside","cc-editor-sidebar"),sidebarName=el("h3","",m.name||"Nova criatura"),status=el("span","cc-editor-status",e.id?"Editar ficha":e.onSave?"Instância desta Campanha":"Nova criatura");
 let sidebarPhoto=image(m.image,m.name,"cc-edit-photo");
 function identityChanged(){sidebarName.textContent=m.name||"Nova criatura";const h=head.querySelector(".cc-title h2");if(h&&!e.onSave)h.textContent=m.name||"Nova criatura";const next=image(m.image,m.name,"cc-edit-photo");sidebarPhoto.replaceWith(next);sidebarPhoto=next;}
 const form=creatureForm(m,true,identityChanged);
 const save=async()=>{
  const normal=C.normalizeCreature(m);if(!normal.name)throw Error("Informe o nome.");
  if(e.onSave){await e.onSave(normal);editor=null;returnFromBestiary();return;}
  const expected=e.revision??0,visibility=e.visibility,lib=libraryMode,previousFocus=document.activeElement;
  const controls=[...app.querySelectorAll("button,input,select,textarea")].filter(n=>!n.disabled);
  for(const n of controls)n.disabled=true;
  form.setAttribute("aria-busy","true");status.textContent="Salvando…";saveButton.textContent="Salvando…";
  try{
   const id=lib==="global"?await cloud().saveCreature(e.id,normal,expected,visibility):await cloud().saveCampaignModel(campaignId,e.id,normal,expected);
   // The successful transaction is the authoritative revision. A stale list or a failed
   // catalogue refresh must never undo the new ID/revision or replace the open draft.
   if(editor!==e||app.hidden)return;
   commitCreature(e,id,normal,expected+1,visibility);
   status.textContent="Ficha salva";consultButton.hidden=false;reloadButton.hidden=true;
   cancelButton.textContent="Descartar alterações";msg("Criatura salva. Você pode continuar editando.");
  }catch(error){
   status.textContent="Alterações não salvas";
   if(e.id&&/alterad|mudou/i.test(error?.message||""))reloadButton.hidden=false;
   throw error;
  }finally{
   for(const n of controls)n.disabled=false;
   form.removeAttribute("aria-busy");saveButton.textContent="Salvar ficha";
   if(previousFocus?.isConnected)previousFocus.focus({preventScroll:true});
  }
 };
 const cancelButton=button(e.id?"Descartar alterações":"Cancelar",async()=>{if(!await canLeaveEditor())return;if(e.original){e.model=C.clone(e.original.model);e.visibility=e.original.visibility;e.editing=false;e.original=null;renderBestiary();}else returnCatalogue();},"cc-quiet");
 const consultButton=button("Consultar ficha",async()=>{if(!await canLeaveEditor())return;e.model=C.clone(e.original.model);e.visibility=e.original.visibility;e.editing=false;e.original=null;renderBestiary();},"cc-quiet");consultButton.hidden=!e.id||!!e.onSave;
 const reloadButton=button("Recarregar do servidor",async()=>{if(!await canLeaveEditor())return;const record=libraryMode==="global"?await cloud().readCreatureRecord(e.id,campaignId):await cloud().readCampaignModelRecord(campaignId,e.id);e.model=record.model;e.revision=record.revision;e.visibility=record.visibility;e.original={model:C.clone(record.model),visibility:record.visibility};renderEditorPage();msg("Ficha atualizada.");},"cc-quiet");reloadButton.hidden=true;
 const saveButton=button("Salvar ficha",save,"cc-primary");
 add(tools,cancelButton,consultButton,reloadButton,saveButton);
 const nav=el("nav","cc-editor-tabs"),groups=[...form.children];for(const g of groups){const label=g.querySelector("summary")?.textContent||"Informações";const b=button(label,()=>{e.formTab=label;selectGroup();softenPanel(form);});nav.append(b);}function selectGroup(){if(!groups.some(g=>g.querySelector("summary")?.textContent===e.formTab))e.formTab=groups[0]?.querySelector("summary")?.textContent;
  groups.forEach((g,i)=>{const active=g.querySelector("summary")?.textContent===e.formTab;g.hidden=!active;g.open=active;nav.children[i].classList.toggle("is-active",active);nav.children[i].setAttribute("aria-pressed",String(active));});}
 selectGroup();const privacy=!e.onSave&&libraryMode==="global"&&cloud().isAdmin()?input("Visibilidade da ficha",e.visibility,v=>e.visibility=v,{options:[["public","Pública · catálogo"],["private","Privada · somente administração"]]}):null;
 content.replaceChildren(add(el("div","cc-editor-layout"),add(sidebar,sidebarPhoto,sidebarName,privacy,nav),add(el("section","cc-editor-workspace"),add(el("div","cc-editor-actions"),status,tools),form)));
}
function readField(label,value){if(value===null||value===undefined||value==="")return null;return add(el("div","cc-read-stat"),el("span","",label),el("strong","",value));}
function textBlock(label,value){if(!value)return null;return add(el("section","cc-read-text"),el("h4","",label),el("p","",value));}
function defenseLine(d){const zone=el("span","cc-defense-zone",R.zoneLabel(d.zone)),grade=el("span","cc-defense-margin",R.marginLabel(d.margin));zone.dataset.zone=d.zone||"";grade.dataset.grade=d.margin||"";return add(el("div","cc-defense-line"),d.value==null?null:el("strong","cc-defense-value",d.value),zone,grade);}
function partTable(parts,opts={}){const table=el("div","cc-part-table");if(!parts?.length)return el("p","cc-empty","Nenhuma parte configurada.");
 for(const b of parts){const d=opts.model?C.partDefense(opts.model,b.id):b.defense,detail=el("details","cc-part-row");const name=el("strong","",b.name),summary=add(el("summary"),name,d?defenseLine(d):el("span","cc-muted",opts.model||Object.hasOwn(b,"defense")?"Sem Defesa configurada":"Defesa não revelada"));const body=el("div","cc-part-description");
  add(body,textBlock("Descrição",b.description),textBlock("Resistências",b.resistances),textBlock("Vulnerabilidades",b.vulnerabilities),textBlock("Consequências",b.effects),textBlock("Condições",b.conditions),...(opts.effects||[]).filter(e=>e.partId===b.id).map(e=>tag(e.name)),opts.edit?button("Editar instância",opts.edit):null,opts.target?button("Selecionar como alvo",()=>opts.target(b.id),"cc-primary"):null);
  if(!body.children.length)body.append(el("small","cc-muted","Sem informações adicionais."));add(detail,summary,body);table.append(detail);}
 return table;}
function renderCreatureConsult(e){
 const m=e.model,tools=el("div","cc-toolbar"),isOfficial=libraryMode==="global",admin=cloud().isAdmin(),isMaster=campaignId&&cloud().context().master;
 add(tools,button("← Catálogo",returnCatalogue,"cc-quiet"));
 if(e.editable){add(tools,button("Editar ficha",()=>{e.original={model:C.clone(m),visibility:e.visibility};e.editing=true;renderBestiary();},"cc-primary"),button("Duplicar",()=>openEditor({...C.clone(m),name:m.name+" (cópia)"},{editable:true,editing:true,revision:0,visibility:e.visibility})),button("Excluir",async()=>{if(await clickConfirm("Excluir criatura?","O modelo será removido; as instâncias existentes não serão afetadas.")){if(isOfficial)await cloud().deleteCreature(e.id,e.revision);else await cloud().deleteCampaignModel(campaignId,e.id,e.revision);editor=null;await refreshModels();renderBestiary();}},"cc-danger"));
 if(isOfficial&&admin)add(tools,button(e.visibility==="private"?"Tornar pública":"Privar ficha",async()=>{const next=e.visibility==="private"?"public":"private";if(!await clickConfirm(next==="private"?"Privar criatura?":"Publicar criatura?",next==="private"?"A ficha deixará de aparecer no catálogo dos jogadores e Mestres. Cópias já existentes permanecem independentes.":"A criatura ficará acessível no catálogo. Mestres poderão consultar o modelo completo."))return;const expected=e.revision??0;await cloud().saveCreature(e.id,m,expected,next);commitCreature(e,e.id,m,expected+1,next);e.original=null;renderBestiary();msg(next==="private"?"Ficha privada.":"Ficha pública.");},e.visibility==="private"?"cc-primary":"cc-quiet"));}
 if(!e.publicOnly)add(tools,button("Exportar JSON",()=>exportModel(m)));
 if(isOfficial&&isMaster&&e.id&&!e.publicOnly)add(tools,button("Copiar para Campanha",async()=>{await cloud().saveCampaignModel(campaignId,"",m,0);await refreshModels();msg("Cópia independente salva.");}));
 if(pickCallback&&e.id&&!e.publicOnly){let qty=1;add(tools,input("Quantidade",1,v=>qty=C.int(v,1,1,30),{type:"number",min:1,max:30}),button("Adicionar ao Conflito",async()=>{await pickCallback(m,qty,e.templateId||e.id);await returnFromBestiary();},"cc-primary"));}
 const hero=add(el("div","cc-creature-hero"),image(m.image,m.name,"cc-creature-cover"),add(el("div","cc-creature-identity"),el("div","cc-tags",(m.classes||[]).join(" · ")),el("h2","",m.name||"Criatura"),add(el("div","cc-tags"),affiliation(m.affinity),m.size?tag(m.size):null,e.visibility==="private"?el("span","cc-private-tag","Privada"):null),m.description?el("p","cc-creature-intro",m.description):null));
 const article=el("article","cc-creature-read"),tabs=el("nav","cc-read-tabs"),body=el("div","cc-read-body");
 if(e.publicOnly){body.append(el("p","cc-muted","A ficha completa é reservada à administração e aos Mestres."));}
 else{
 const categories=[["overview","Visão geral"],["combat","Combate"],["skills","Perícias e Sentidos"],["abilities","Habilidades"],["partnership","Parceria e Materiais"],["notes","Anotações"]];
 function draw(){body.replaceChildren();for(const b of tabs.children){const active=b.dataset.tab===e.consultTab;b.classList.toggle("is-active",active);b.setAttribute("aria-pressed",String(active));}
 switch(e.consultTab){
 case "overview":add(body,add(el("div","cc-read-stats"),...C.attrs.map(k=>readField(k,m.attributes[k])),readField("Iniciativa",m.initiative)),add(el("div","cc-read-stats"),...m.movements.map(r=>readField(r.name,r.value+" Q"))),add(el("div","cc-ecology"),...[[ "Habitat",m.habitat],["Comportamento",m.behavior],["Alimentação",m.diet],["Expectativa de vida",m.lifespan],["Reprodução",m.reproduction],["Raridade",m.rarity],["Informações adicionais",m.additional]].map(([k,v])=>textBlock(k,v))));break;
 case "combat":add(body,add(el("div","cc-read-resources"),...["pv","pa","sa","pg"].map(k=>damageBar(m.resources[k],k))),add(el("div","cc-read-stats"),readField("Bloqueio",C.blockValue(m)),readField("Limite de PA",m.paLimit),readField("DT de Feitiçaria",m.spellDT),readField("DT de Habilidades",m.abilityDT)),creatureDefenseSummary(m,"cc-definitions"),el("h3","","Partes do Corpo"),partTable(m.parts,{model:m}),textBlock("Resistências",m.resistances),textBlock("Imunidades",m.immunities),textBlock("Vulnerabilidades",m.vulnerabilities));break;
 case "skills":add(body,el("h3","","Sentidos"),add(el("div","cc-read-stats"),...C.senses.map(k=>readField(k[0].toUpperCase()+k.slice(1),m.senses[k]))),el("h3","","Perícias"),add(el("div","cc-skill-table"),...R.skillOptions().sort(R.sortSkill).map(sk=>{const r=m.skills[sk.key];if(!r)return null;return add(el("div","cc-skill-read-row"),el("strong","",sk.name),el("span","",r.attribute),el("span","",r.training==="leigo"?"Leigo · d8":r.training==="adepto"?"Adepto · d12":"Treinado · d20"),el("span","",[r.mainDiceCount?"Vant. "+r.mainDiceCount:"",r.diceModifier,r.fixedModifier||""].filter(Boolean).join(" · ")));})));break;
 case "abilities":add(body,...m.abilities.map(a=>add(el("article","cc-read-ability"),el("h3","",a.name),el("div","cc-ability-meta",[a.type,a.pa!=null?a.pa+" PA":"",a.range,a.target,a.duration,a.dt,a.skill?R.skillOptions().find(x=>x.key===a.skill)?.name:"",a.damage,a.damageType,a.uses!=null?a.uses+" usos":"",a.recharge].filter(Boolean).join(" · ")),el("p","",a.description))));break;
 case "partnership":add(body,textBlock("Parceria",m.partnership),textBlock("Materiais",m.materials));break;
 case "notes":add(body,textBlock("Anotações privadas",m.notes));break;
 }if(!body.textContent.trim())body.append(el("p","cc-empty","Sem informações cadastradas."));}
 categories.forEach(([key,label])=>{const b=button(label,()=>{e.consultTab=key;draw();});b.dataset.tab=key;tabs.append(b);});draw();}
 add(article,hero,tabs,body);content.replaceChildren(add(el("div","cc-consult"),add(el("div","cc-consult-tools"),tools),article));
}

function creatureForm(m,editable,repaint){
 const wrap=el("div","cc-form"),bind=(o,k,label,options={})=>input(label,o[k],v=>o[k]=v,options),text=(o,k,label)=>bind(o,k,label,{textarea:true}),number=(o,k,label,optional=false,min=0)=>bind(o,k,label,{type:"number",min,optional});
 const general=grid(bind(m,"name","Nome"),bind(m,"size","Tamanho",{placeholder:"Ex.: Médio"}),bind(m,"affinity","Afinidade",{options:[["","Sem Afinidade"],...C.affinities]}),bind(m,"image","Imagem (URL HTTPS)"));
 let portrait=image(m.image,m.name);function refreshIdentity(){const next=image(m.image,m.name);portrait.replaceWith(next);portrait=next;repaint();}
 general.children[0].querySelector("input").addEventListener("input",refreshIdentity);general.children[3].querySelector("input").addEventListener("change",refreshIdentity);
 const imageField=el("label","cc-field");add(imageField,el("span","","Enviar imagem"));const f=el("input");f.type="file";f.accept="image/png,image/jpeg,image/webp";f.addEventListener("change",()=>run(async()=>{const file=f.files[0];if(!file)return;const url=URL.createObjectURL(file);try{const img=new Image();img.src=url;await img.decode();const scale=Math.min(1,480/Math.max(img.width,img.height)),canvas=el("canvas");canvas.width=Math.max(1,Math.round(img.width*scale));canvas.height=Math.max(1,Math.round(img.height*scale));canvas.getContext("2d").drawImage(img,0,0,canvas.width,canvas.height);m.image=canvas.toDataURL("image/webp",.7);general.children[3].querySelector("input").value=m.image;refreshIdentity();}finally{URL.revokeObjectURL(url);}}));imageField.append(f);general.append(imageField);
 const classgrid=el("div","cc-tags");for(const k of C.classes){const l=el("label","cc-check"),i=el("input");i.type="checkbox";i.checked=m.classes.includes(k);i.addEventListener("change",()=>{m.classes=i.checked?[...new Set([...m.classes,k])]:m.classes.filter(x=>x!==k);});classgrid.append(add(l,i,el("span","",k)));}
 add(wrap,section("Identidade",[add(el("div","cc-beast-head"),portrait,general),classgrid,text(m,"description","Descrição")],true));
 add(wrap,section("Ecologia e anotações",[grid(...[["habitat","Habitat"],["behavior","Comportamento"],["diet","Alimentação"],["lifespan","Expectativa de vida"],["reproduction","Reprodução"],["rarity","Raridade"]].map(([k,l])=>bind(m,k,l))),text(m,"additional","Informações adicionais"),text(m,"notes","Anotações privadas")]));
 const resources=el("div","cc-fields");for(const k of ["pv","pa","sa","pg"]){const r=m.resources[k];resources.append(add(el("fieldset","cc-mini-fieldset"),el("legend","",k.toUpperCase()),bind(r,"enabled","Usar recurso",{type:"checkbox"}),grid(number(r,"current","Atual"),number(r,"max","Máximo"))));}
 const defs=(d,inherit=false)=>grid(number(d,"value","Defesa numérica",true),bind(d,"zone","Zona",{options:[...(inherit?[["","Usar Geral (se houver)"]]:[]),["easy","Fácil"],["medium","Normal"],["hard","Difícil"]]}),bind(d,"margin","Margem",{options:[...(inherit?[["","Usar Geral (se houver)"]]:[]),...C.margins.map(k=>[k,R.marginLabel(k)])]}));
 function optionalDefense(key,label,enabled,fields){const body=el("div","cc-optional-defense-fields"),toggle=el("input");toggle.type="checkbox";toggle.checked=enabled;toggle.disabled=!editable;const field=add(el("label","cc-optional-defense-toggle"),toggle,el("strong","",label));body.id="cc-opt-defense-"+key;toggle.setAttribute("aria-controls",body.id);const sync=()=>{body.hidden=!toggle.checked;};toggle.addEventListener("change",()=>{m[key]=toggle.checked;sync();});body.append(fields);sync();return add(el("div","cc-optional-defense"),field,body);}
 const optionalDefenses=add(el("div","cc-optional-defenses"),optionalDefense("defenseEnabled","Usar Defesa Geral",C.hasDefense(m),defs(m.defense)),optionalDefense("evasionEnabled","Usar Esquiva",C.hasEvasion(m),defs(m.evasion,true)),optionalDefense("blockEnabled","Usar Bloqueio",C.hasBlock(m),grid(number(m,"block","Bloqueio",true))));
 add(wrap,section("Recursos e estatísticas",[resources,grid(...C.attrs.map(k=>number(m.attributes,k,k,false,-999999)),number(m,"initiative","Iniciativa",false,-999999),number(m,"paLimit","Limite de PA por Turno",true),bind(m,"spellDT","DT Feitiçaria"),bind(m,"abilityDT","DT Habilidades")),optionalDefenses,grid(text(m,"resistances","Resistências"),text(m,"immunities","Imunidades"),text(m,"vulnerabilities","Vulnerabilidades"))],true));
 function repeated(title,arr,blank,renderer){
  const group=section(title,[],true),items=el("div","cc-repeat-list");
  function row(r,opened=false){const d=section(r.name||"Novo registro",[renderer(r)],opened||!r.name);d.classList.add("cc-repeat-row");
   const nameField=d.querySelector("input");if(nameField)nameField.addEventListener("input",()=>{d.firstElementChild.textContent=r.name.trim()||"Novo registro";});
   if(editable)d.append(button("Remover",()=>{const i=arr.indexOf(r);if(i>=0)arr.splice(i,1);d.remove();},"cc-danger"));return d;}
  for(const r of arr)items.append(row(r));group.append(items);
  if(editable)group.append(button("+ Adicionar",()=>{const r=blank();arr.push(r);const d=row(r,true);items.append(d);d.querySelector("input,select,textarea")?.focus();},"cc-primary"));
  return group;
 }
 add(wrap,repeated("Deslocamentos",m.movements,()=>({id:C.uid(),name:"",value:0}),r=>grid(bind(r,"name","Modalidade",{placeholder:"Terrestre, Aéreo…"}),number(r,"value","Quadrados"))));
 add(wrap,repeated("Partes do Corpo",m.parts,()=>({id:C.uid(),name:"",defense:{value:null,zone:"",margin:""},resistances:"",vulnerabilities:"",description:"",effects:"",conditions:""}),r=>add(el("div","cc-stack"),bind(r,"name","Parte"),defs(r.defense,true),grid(text(r,"resistances","Resistências específicas"),text(r,"vulnerabilities","Vulnerabilidades específicas")),text(r,"description","Descrição"),text(r,"effects","Consequências particulares"),text(r,"conditions","Condições / lesões (manual)"))));
 add(wrap,section("Sentidos",[grid(...C.senses.map(k=>number(m.senses,k,k[0].toUpperCase()+k.slice(1),true)))]));
 const skillRows=R.skillOptions().sort(R.sortSkill);
 const skills=el("div","cc-monster-skill-list"),skillHead=add(el("div","cc-monster-skill-heading"),...["Perícia","Atributo","Treinamento","Ajustes"].map(t=>el("span","",t)));
 const skillTools=el("div","cc-monster-skill-tools"),skillCount=el("span","cc-muted");let query="",trainedOnly=false;
 const rendered=[];
 function filterSkills(){let count=0;for(const item of rendered){const yes=(!query||searchable(item.name).includes(searchable(query)))&&(!trainedOnly||item.record.training!=="leigo");item.node.hidden=!yes;if(yes)count++;}skillCount.textContent=count+" de "+rendered.length+" perícias";}
 const trainingLabels=[["leigo","Leigo · d8"],["adepto","Adepto · d12"],["treinado","Treinado · d20"]];
 for(const s of skillRows){
  const r=m.skills[s.key]||{attribute:C.attrs.includes(s.attribute)?s.attribute:"INT",training:"leigo",mainDiceCount:0,diceModifier:"",fixedModifier:0};
  const cell=(k,label,options={})=>input(label,r[k],(v)=>{r[k]=v;m.skills[s.key]=r;update();if(k==="training")filterSkills();},options);
  const row=el("div","cc-monster-skill-entry"),name=el("strong","cc-monster-skill-name",s.name);
  const attr=cell("attribute","Atributo de "+s.name,{options:C.attrs}),level=cell("training","Treinamento de "+s.name,{options:trainingLabels});
  attr.classList.add("cc-monster-skill-cell");level.classList.add("cc-monster-skill-cell","cc-monster-training");
  const advanced=add(el("div","cc-monster-skill-advanced"),cell("mainDiceCount","Vantagem / desvantagem",{type:"number",min:-20,max:20}),cell("diceModifier","Dados extras",{placeholder:"1d6 - 1d4"}),cell("fixedModifier","Modificador",{type:"number",min:-999999}));advanced.hidden=true;
  const adjust=button("≡",()=>{advanced.hidden=!advanced.hidden;adjust.setAttribute("aria-expanded",String(!advanced.hidden));row.classList.toggle("is-expanded",!advanced.hidden);},"cc-skill-settings");
  adjust.setAttribute("aria-label","Ajustes de "+s.name);adjust.setAttribute("aria-expanded","false");
  function update(){row.dataset.training=r.training;const modified=!!(r.mainDiceCount||r.diceModifier||r.fixedModifier);adjust.classList.toggle("has-modifiers",modified);adjust.title="Ajustes de "+s.name+(modified?" (modificadores ativos)":"");}
  update();add(row,add(el("div","cc-monster-skill-line"),name,attr,level,adjust),advanced);skills.append(row);rendered.push({node:row,name:s.name,record:r});
 }
 add(skillTools,input("Pesquisar perícia","",v=>{query=v;filterSkills();},{placeholder:"Nome da perícia"}),input("Exibir","all",v=>{trainedOnly=v==="trained";filterSkills();},{options:[["all","Todas"],["trained","Adeptas e treinadas"]]}),skillCount);
 filterSkills();add(wrap,section("Perícias",[skillTools,skillHead,skills]));
 add(wrap,repeated("Habilidades e Ataques",m.abilities,()=>({id:C.uid(),name:"",description:"",type:"",pa:null,range:"",target:"",duration:"",dt:"",skill:"",damage:"",damageType:"",uses:null,recharge:""}),r=>add(el("div","cc-stack"),grid(bind(r,"name","Nome"),bind(r,"type","Tipo"),number(r,"pa","Custo de PA",true),bind(r,"range","Alcance"),bind(r,"target","Alvo / Área"),bind(r,"duration","Duração"),bind(r,"dt","DT"),bind(r,"skill","Teste associado",{options:[["","Nenhum"],...skillRows.map(s=>[s.key,s.name])]}),bind(r,"damage","Fórmula de Dano"),bind(r,"damageType","Tipo de Dano"),number(r,"uses","Limite de usos",true),bind(r,"recharge","Recarga")),text(r,"description","Descrição"))));
 add(wrap,section("Parceria e Materiais",[text(m,"partnership","Parceria"),text(m,"materials","Materiais")]));
 if(!editable)wrap.querySelectorAll("input,select,textarea").forEach(x=>x.disabled=true);return wrap;
}
async function openCampaign(){
 mount();const x=cloud()?.context();if(!x?.campaignId)throw Error("Abra uma Campanha primeiro.");if(!await closeQuick())return;stop();campaignId=x.campaignId;conflictId="";state=null;editor=null;mode="list";show();pageMode("list");title("Conflitos","Conflitos da Campanha");content.replaceChildren(el("p","cc-empty","Carregando…"));
 stops.push(cloud().watchList(campaignId,items=>{listData=items;if(mode==="list")renderList();},e=>msg(e.message,true)));
}
function renderList(){
 if(mode!=="list")return;const master=cloud().context().master;title("Conflitos","Campanha",master?[button("Bestiário",()=>openBestiary(campaignId))]:[]);
 const panel=el("div","cc-panel"),list=el("div","cc-conflict-list");let name="";
 if(master)add(panel,add(el("div","cc-toolbar"),input("Nome do Conflito","",v=>name=v,{placeholder:"Floresta de Viridis"}),button("+ Preparar",async()=>{const id=await cloud().create(campaignId,name);await openConflict(id);},"cc-primary")));
 for(const s of [...listData].sort((a,b)=>(b.updated||0)-(a.updated||0))){const status={prepared:"Preparado",active:"Em curso",paused:"Pausado",ended:"Encerrado"}[s.status]||s.status;add(list,add(el("article","cc-list-row"),add(el("div"),el("strong","",s.name),el("small","",status+(s.round?" · Rodada "+s.round:""))),button("Abrir",()=>openConflict(s.id),"cc-primary"),master&&s.status==="ended"?button("Preparar nova cena",async()=>openConflict(await cloud().create(campaignId,s.name+" (nova cena)",s.id))):null));}
 if(!listData.length)list.append(el("p","cc-empty","Nenhum conflito preparado."));panel.append(list);content.replaceChildren(panel);
}
async function openConflict(id){if(!await closeQuick())return;stop();mode="conflict";state=null;conflictId=id;selected="";turns={};publicRolls=[];privateRolls=[];targetId="";targetPart="";targetArmed=false;battleTab="actions";battleSide="turn";ownId="";show();pageMode("conflict");title("Conflito","Carregando…",[button("Voltar",openCampaign)]);content.replaceChildren(el("p","cc-empty","Consultando Firebase…"));
 stops.push(cloud().watchConflict(campaignId,id,{state:v=>{if(!v)return;if(state&&v.revision<state.revision)return;state=v;if(mode==="conflict")renderConflict();},turns:rows=>{turns=Object.fromEntries(rows.map(r=>[r.id,r]));if(mode==="conflict")renderConflict();},turn:(v,id)=>{if(v)turns[id]=v;else delete turns[id];if(mode==="conflict")renderConflict();},rolls:(rows,priv)=>{if(priv)privateRolls=rows;else publicRolls=rows;if(mode==="conflict")renderHistoryOnly();},error:e=>msg(e.message,true)}));
}
function master(){return cloud()?.context().master===true;}
function participant(id){return state?.participants?.find(p=>p.id===id)||null;}
function pturn(p){return p.type==="pc"?turns[p.id]?.turn||p.turn:p.turn;}
async function command(cmd){if(!state)throw Error("Conflito não carregado.");const next=await cloud().mutate(campaignId,conflictId,state.revision,cmd);state={id:conflictId,...next};for(const p of next.participants.filter(p=>p.type==="pc"))turns[p.id]={...(turns[p.id]||{}),id:p.id,name:p.name,ownerUid:p.ownerUid,active:next.status==="active",current:next.current===p.id,round:next.round,turn:p.turn};if(mode==="conflict")renderConflict();}
async function useTurn(p,cmd){if(master())return command({type:"turn",pid:p.id,command:cmd});const t=turns[p.id];if(!t)throw Error("Seu personagem não está no conflito.");const next=await cloud().playerTurn(campaignId,conflictId,p.id,t.turn.version,cmd);turns[p.id]={...t,turn:next};renderConflict();}
function damageBar(r,key="pv"){if(!r||r.enabled===false)return null;const bar=el("div","cc-resource "+key),fill=el("i");fill.style.width=(r.max>0?Math.min(100,Math.max(0,100*r.current/r.max)):0)+"%";return add(bar,fill,el("span","",key.toUpperCase()),el("strong","",r.current+" / "+r.max));}
function currentTarget(){const p=participant(targetId);if(!p)return null;if(p.creature)return C.partDefense(p.creature,targetPart);if(targetPart)return p.parts?.find(b=>b.id===targetPart)?.defense||null;if(p.defense)return p.defense;if(p.type==="pc"&&master()){const q=window.AbyssCloud.getCampaignEffectContext()?.sheets?.find(q=>q.id===p.id);return q?.profile?.combat?.defense||null;}return null;}
function targetControls(){const row=el("div","cc-target"),p=participant(targetId),parts=p?.creature?.parts||p?.parts||[];
 add(row,input("Alvo de ataque",targetId,v=>{targetId=v;targetPart="";targetArmed=!!v;renderConflict();},{options:[["","Sem alvo"],...state.participants.map(p=>[p.id,p.name])]}));
 if(parts.length)add(row,input("Parte do Corpo",targetPart,v=>{targetPart=v;targetArmed=true;renderConflict();},{options:[["",p?.creature&&!C.hasDefense(p.creature)||p&&Object.hasOwn(p,"defense")&&!p.defense?"Sem parte selecionada":"Defesa Geral"],...parts.map(p=>[p.id,p.name])]}));
 if(targetId){const d=currentTarget(),known=!!p?.creature||!!(p&&(targetPart?Object.hasOwn(p.parts?.find(b=>b.id===targetPart)||{},"defense"):Object.hasOwn(p,"defense")));row.append(el("small","",d?R.zoneLabel(d.zone)+" × "+R.marginLabel(d.margin):known?"Sem Defesa configurada para este alvo; resolução manual pelo Mestre.":"Defesa reservada ao Mestre; a resolução final será feita por ele."));}return row;
}
function turnPanel(p,t){
 const box=el("div","cc-turn-panel");if(!t){box.append(el("p","cc-empty","Recursos de Turno ainda não carregados."));return box;}
 const current=master()?state.current===p.id:turns[p.id]?.current,active=state.status==="active",canAct=(master()||current)&&active;
 const metric=(label,value,extra=null)=>add(el("div","cc-turn-metric"),el("span","",label),el("strong","",value),extra);
 add(box,add(el("div","cc-turn-metrics"),metric("Atos",t.acts),metric("Reações",t.reactions),metric("PA gasto",t.paSpent+(t.paLimit==null?"":" / "+t.paLimit))),
  add(el("div","cc-turn-label"),el("h4","","Escolher Ato"),current?el("small","cc-current-label","Turno atual"):el("small","cc-muted","Fora do Turno")),
  add(el("div","cc-act-grid"),...Object.entries(C.acts).map(([k,v])=>add(el("div","cc-act-slot"),button(v,()=>useTurn(p,{type:"act",key:k}),"cc-act",!canAct||t.acts<1),add(el("div","cc-act-remaining"),el("span","",C.actionNames[k]),el("strong","",t.actions[k]||0),button("Usar",()=>useTurn(p,{type:"action",key:k}),"cc-quiet",!canAct||!t.actions[k]))))));
 add(box,add(el("div","cc-turn-move"),el("strong","","Reação de Combate"),button("Consumir · "+t.reactions,()=>useTurn(p,{type:"reaction"}),"",!active||!t.reactions)));
 for(const [k,v] of Object.entries(t.move||{})){const label=p.creature?.movements?.find(m=>m.id===k)?.name||"Deslocamento";let n=1;const f=input("Q",1,x=>n=C.int(x,1,1),{type:"number",min:1});box.append(add(el("div","cc-turn-move"),add(el("div","cc-move-info"),el("strong","",label),el("small","",v.left+" / "+v.max+" Q")),f,button("Mover",()=>useTurn(p,{type:"move",key:k,amount:n}),"",!canAct||!v.left)));}
 let usage="",round=false;box.append(section("Usos registrados",[grid(input("Nome da capacidade","",v=>usage=v),input("Por Rodada",false,v=>round=v,{type:"checkbox"})),button("Registrar uso",()=>useTurn(p,{type:round?"roundUse":"use",key:usage}),"",!active),...Object.entries(t.uses||{}).map(([k,v])=>tag(k+" · "+v+" / Turno")),...Object.entries(t.roundUses||{}).map(([k,v])=>tag(k+" · "+v+" / Rodada"))]));
 if(master()&&state.status!=="ended"){let field="acts",amount=1;box.append(section("Ajustes do Mestre",[grid(input("Recurso",field,v=>field=v,{options:[["acts","Atos"],["reactions","Reações"],["paSpent","PA gasto"],...Object.entries(C.actionNames),...Object.keys(t.move||{}).map(k=>[k,p.creature?.movements?.find(m=>m.id===k)?.name||"Deslocamento"])]}),input("Adicionar / remover",amount,v=>amount=v,{type:"number"})),button("Aplicar",()=>useTurn(p,{type:"grant",key:field,amount})),changeField("Limite de PA",t.paLimit,v=>command({type:"participant",pid:p.id,patch:{paLimit:v}}),{type:"number",optional:true,min:0})]));}
 return box;
}
function resourceAdjust(p){const c=p.creature,options=(c?["pv","pa","sa","pg"].filter(k=>c.resources[k]?.enabled!==false):["pv","pa","sa"]).map(k=>[k,k.toUpperCase()]);let val=battleDraft.number,k=options.some(x=>x[0]===battleDraft.resource)?battleDraft.resource:options[0]?.[0]||"pv";
 return add(el("div","cc-resource-adjust"),input("Recurso",k,v=>{k=v;battleDraft.resource=v;},{options}),input("Valor final",val,v=>{val=C.int(v,1,0);battleDraft.number=val;},{type:"number",min:0}),button("− Aplicar",()=>command({type:"resource",pid:p.id,key:k,delta:-val}),"cc-danger",state.status==="ended"),button("+ Restaurar",()=>command({type:"resource",pid:p.id,key:k,delta:val}),"",state.status==="ended"));
}
function creatureDefenseSummary(c,cls,includeBlock=false){
 const g=C.generalDefense(c),e=C.evasionDefense(c),b=C.blockValue(c),headingTag=cls==="cc-definitions"?"h4":"small";
 const items=[g?add(el("div"),el(headingTag,"cc-muted","Defesa Geral"),defenseLine(g)):null,e?add(el("div"),el(headingTag,"cc-muted","Esquiva"),defenseLine(e)):null,includeBlock&&b!=null?readField("Bloqueio",b):null].filter(Boolean);
 return items.length?add(el("div",cls),...items):null;
}
function creatureOverview(p){const c=p.creature;return add(el("div","cc-resource-summary"),add(el("div","cc-read-resources"),...["pv","pa","sa","pg"].map(k=>damageBar(c.resources[k],k))),creatureDefenseSummary(c,"cc-summary-defense",true));}
function chooseTarget(p,part=""){targetId=p.id;targetPart=part;targetArmed=true;renderConflict();}
function creatureDefensePanel(p){
 const c=p.creature;return add(el("div","cc-work-stack"),resourceAdjust(p),add(el("div","cc-section-head"),el("h3","","Partes do Corpo"),button("Editar instância",()=>editInstance(p),"cc-quiet",state.status==="ended")),partTable(c.parts,{model:c,effects:p.effects,edit:state.status!=="ended"?()=>editInstance(p):null,target:id=>chooseTarget(p,id)}),textBlock("Resistências",c.resistances),textBlock("Imunidades",c.immunities),textBlock("Vulnerabilidades",c.vulnerabilities));
}
function creatureActionPanel(p){
 const c=p.creature,panel=el("div","cc-work-stack"),draft=battleDraft,live=["active","paused"].includes(state.status),options=R.skillOptions().sort(R.sortSkill);
 if(!options.some(x=>x.key===draft.skill))draft.skill=options[0]?.key||"";
 const attackTarget=()=>targetArmed&&targetId?{id:targetId,partId:targetPart}:null,zone=()=>targetArmed?currentTarget()?.zone||draft.zone:draft.zone;
 add(panel,add(el("div","cc-target-row"),targetControls(),input("Usar alvo",targetArmed,v=>targetArmed=v,{type:"checkbox"}),input("Rolagem privada",privateRoll,v=>privateRoll=v,{type:"checkbox"})));
 add(panel,heading("Ataques e Habilidades"));
 if(!c.abilities.length)panel.append(el("p","cc-empty","Nenhuma habilidade cadastrada."));
 for(const a of c.abilities){const card=el("article","cc-combat-ability"),detail=el("details","cc-action-description"),actions=el("div","cc-toolbar");
  add(detail,add(el("summary"),el("strong","",a.name),el("small","",[a.type,a.pa!=null?a.pa+" PA":"",a.damage,a.range].filter(Boolean).join(" · "))),el("p","",a.description),el("small","cc-muted",[a.target,a.duration,a.dt,a.damageType,a.uses!=null?a.uses+" usos":"",a.recharge].filter(Boolean).join(" · ")));
  add(actions,a.skill?button("Teste",()=>creatureRoll(p,R.test(p,a.skill,zone(),a.name,attackTarget())),"cc-primary",!live):null,a.damage?button("Dano",()=>creatureRoll(p,R.damage(a.damage,p,a.name+" · Dano")),"",!live):null,a.pa!=null?button("−"+a.pa+" PA",()=>command({type:"resource",pid:p.id,key:"pa",delta:-a.pa}),"cc-quiet",state.status==="ended"):null);
  add(card,detail,actions);panel.append(card);}
 add(panel,heading("Testes e Dados"),add(el("div","cc-roll-tool"),input("Perícia / Resistência",draft.skill,v=>draft.skill=v,{options:options.map(s=>[s.key,s.name])}),input("Zona",draft.zone,v=>draft.zone=v,{options:[["easy","Fácil"],["medium","Normal"],["hard","Difícil"]]}),button("Rolar",()=>creatureRoll(p,R.test(p,draft.skill,zone(),"",attackTarget())),"cc-primary",!live)),
  add(el("div","cc-roll-tool"),input("Sentido",draft.sense,v=>draft.sense=v,{options:C.senses.map(k=>[k,k[0].toUpperCase()+k.slice(1)])}),button("Testar Sentido",()=>creatureRoll(p,R.sense(p,draft.sense)),"",!live)),
  add(el("div","cc-roll-tool"),input("Dados livres",draft.formula,v=>draft.formula=v,{placeholder:"2d6 + FOR"}),button("Rolar",()=>creatureRoll(p,R.damage(draft.formula,p,"Dados livres")),"",!live)));
 return panel;
}

async function creatureRoll(p,result){if(!["active","paused"].includes(state.status))throw Error("Inicie o conflito para registrar rolagens.");const target=result.target||null,def=target?currentTarget():null,judged=def?R.evaluateTarget(result,def):null;
 abyssRollPopup.show({name:p.name+" · "+result.title,total:result.total,margin:judged?judged.label+(judged.hit?" · Atinge":" · Não atinge"):result.outcomeLabel||"",zone:result.difficulty||"",outcomeKey:result.outcome||"",calculation:result.breakdown});
 await cloud().rollRecord({campaignId,conflictId,participantId:p.id,characterName:p.name,privateRoll,creature:true,target},result);
}
function effectsPanel(p){const box=el("div","cc-stack");for(const e of p.effects||[]){box.append(add(el("div","cc-effect-row"),add(el("div"),el("strong","",e.name),el("small","",C.durations[e.duration]+(e.source?" · "+e.source:"")+(e.notes?" · "+e.notes:""))),button("Remover",()=>command({type:"removeEffect",pid:p.id,effectId:e.id}),"cc-danger")));}
 let k="",name="",source="",anchor=p.id,duration="permanent",rounds=1,notes="",partId="";
 add(box,grid(input("Condição",k,v=>{k=v;},{options:[["","Efeito personalizado"],...R.conditionOptions().map(c=>[c.key,c.name])]}),input("Nome (personalizado)","",v=>name=v),input("Origem","",v=>source=v),input("Duração",duration,v=>duration=v,{options:Object.entries(C.durations)}),input("Turno de referência",anchor,v=>anchor=v,{options:state.participants.map(p=>[p.id,p.name])}),input("Rodadas",1,v=>rounds=v,{type:"number",min:1}),p.creature?input("Parte do Corpo",partId,v=>partId=v,{options:[["","Criatura inteira"],...p.creature.parts.map(b=>[b.id,b.name])]}):null),input("Lembrete / consequência","",v=>notes=v,{textarea:true}),button("+ Aplicar efeito",()=>command({type:"effect",pid:p.id,effect:{name:k?R.conditionOptions().find(c=>c.key===k)?.name:name,key:k,source,anchor,duration,rounds,notes,partId}}),"cc-primary"));return box;
}
async function editInstance(p){if(!await closeQuick())return;mode="bestiary";libraryMode="campaign";pickCallback=null;editor={model:C.normalizeCreature(p.creature),editable:true,editing:true,formTab:"Identidade",onSave:model=>command({type:"creature",pid:p.id,model})};title("Ficha de Criatura","Instância independente",[button("Voltar ao Conflito",returnFromBestiary)]);renderEditorPage();}
async function addCreatures(model,qty,templateId="",type="creature"){const p=[];for(let i=0;i<qty;i++){const instance=C.makeCreature(model,{name:qty>1?model.name+" "+(i+1):model.name,templateId,type});instance.initialCreature=C.clone(instance.creature);p.push(instance);}await command({type:"add",participants:p});}
function prepPanel(){const box=el("div","cc-stack");let sheet="";const field=input("Ficha vinculada","",v=>sheet=v,{options:[["","Selecione…"]]});cloud().campaignSheetLinks(campaignId).then(links=>{const sel=field.querySelector("select");for(const l of links.filter(x=>!state?.participants?.some(p=>p.id===x.id))){const o=el("option","",l.name);o.value=l.id;sel.append(o);}}).catch(e=>msg(e.message,true));add(box,add(el("div","cc-toolbar"),field,button("+ Personagem",async()=>{if(!sheet)throw Error("Selecione uma ficha.");await command({type:"add",participants:[await cloud().makePC(campaignId,sheet)]});}),button("+ Criaturas do Bestiário",()=>openBestiary(campaignId,addCreatures),"cc-primary"),button("+ NPC / Personalizado",()=>{mode="bestiary";libraryMode="campaign";editor={model:C.normalizeCreature({name:"NPC"}),editable:true,editing:true,formTab:"Identidade",onSave:model=>addCreatures(model,1,"","npc")};renderEditorPage();}),button("Ordenar Iniciativa",()=>command({type:"sort"}))));return box;}
function participantSettings(p){const controls=grid(changeField("Nome",p.name,v=>command({type:"participant",pid:p.id,patch:{name:v}})),changeField("Iniciativa",p.initiative,v=>command({type:"participant",pid:p.id,patch:{initiative:C.int(v,0,-999999)}}),{type:"number"}),changeField("Relação",p.relation,v=>command({type:"participant",pid:p.id,patch:{relation:v}}),{options:[["ally","Aliado"],["hostile","Hostil"],["neutral","Neutro"]]}),changeField("Oculto",p.hidden,v=>command({type:"participant",pid:p.id,patch:{hidden:v}}),{type:"checkbox"}),changeField("Ignorar Turno",p.skip,v=>command({type:"participant",pid:p.id,patch:{skip:v}}),{type:"checkbox"}));
 const reveal=el("div","cc-fields");for(const [k,label] of Object.entries({identity:"Aparência / Classe",description:"Descrição",parts:"Partes do Corpo",defense:"Defesa e Zonas",hp:"PV exatos",resources:"Outros recursos",conditions:"Condições",abilities:"Habilidades conhecidas",resistances:"Resistências / vulnerabilidades"})){if(!p.creature)continue;reveal.append(changeField(label,p.reveal[k],v=>command({type:"participant",pid:p.id,patch:{reveal:{...p.reveal,[k]:v}}}),{type:"checkbox"}));}
 return add(el("div","cc-work-stack"),controls,el("h4","","Visibilidade"),reveal,add(el("div","cc-toolbar"),button("↑ Ordem",()=>command({type:"order",pid:p.id,delta:-1})),button("↓ Ordem",()=>command({type:"order",pid:p.id,delta:1})),p.creature?button("Editar ficha desta instância",()=>editInstance(p)):null,state.status==="prepared"?button("Remover",()=>command({type:"remove",pid:p.id}),"cc-danger"):null));
}
function sheetInfo(p){return window.AbyssCloud.getCampaignEffectContext()?.sheets?.find(s=>s.id===p.id);}
function pcOverview(p){const info=sheetInfo(p),profile=info?.profile;if(!profile||!master()&&p.ownerUid!==cloud().context().uid)return null;
 return add(el("div","cc-resource-summary"),add(el("div","cc-read-resources"),...["pv","pa","sa"].map(k=>damageBar(profile.resources?.[k],k))),add(el("div","cc-summary-defense"),profile.combat?.defense?add(el("div"),el("small","cc-muted","Defesa"),defenseLine(profile.combat.defense)):null,readField("PG",profile.combat?.block??"—"),readField("Deslocamento",profile.combat?.movement!=null?profile.combat.movement+" Q":null)),info.status?.effects?.length?add(el("div","cc-tags"),...info.status.effects.map(e=>tag(e.name))):null);
}
function quickLinks(p){const items=[["Ataques","attacks"],["Perícias","skills"],["Sentidos","senses"],["Poderes","powers"],["Feitiçaria","spells"],["Truques","tricks"],["Itens","inventory"],["Reações","reactions"],["Recursos","resources"],["Eco","echo"]];return add(el("div","cc-quick-links"),...items.map(([label,key])=>button(label,async()=>{await openQuick(p.id,key);},"cc-quick-link")));}
function pcSummary(p){return add(el("div","cc-work-stack"),pcOverview(p),master()?resourceAdjust(p):null,quickLinks(p));}
function revealedCreature(p){const panel=el("div","cc-work-stack");add(panel,p.description?el("p","cc-creature-intro",p.description):null,add(el("div","cc-read-resources"),damageBar(p.pv,"pv"),...(p.resources?["pa","sa","pg"].map(k=>damageBar(p.resources[k],k)):[])),p.defense?add(el("div","cc-summary-defense"),el("small","cc-muted","Defesa"),defenseLine(p.defense)):null,p.parts?.length?el("h3","","Partes do Corpo"):null,p.parts?.length?partTable(p.parts,{target:id=>chooseTarget(p,id)}):null,p.abilities?add(el("div","cc-work-stack"),el("h3","","Habilidades conhecidas"),...p.abilities.map(a=>section(a.name,[el("p","",a.description)]))):null,textBlock("Resistências",p.resistances),textBlock("Vulnerabilidades",p.vulnerabilities),p.conditions?.length?add(el("div","cc-tags"),...p.conditions.map(tag)):null,button(targetId===p.id?"Alvo selecionado":"Selecionar como alvo",()=>chooseTarget(p),"cc-primary"));return panel;}
function softenPanel(node){if(!node||window.matchMedia("(prefers-reduced-motion: reduce)").matches)return;node.classList.remove("cc-ux-enter");void node.offsetWidth;node.classList.add("cc-ux-enter");node.addEventListener("animationend",()=>node.classList.remove("cc-ux-enter"),{once:true});}
function battleTabs(tabs,active,callback,cls="cc-battle-tabs"){const nav=el("nav",cls);for(const [k,v] of tabs){const b=button(v,()=>{if(k===active)return;callback(k);softenPanel(content.querySelector(cls==="cc-side-tabs"?".cc-side-work:not([hidden])":".cc-battle-main"));},k===active?"is-active":"");b.setAttribute("aria-pressed",String(k===active));nav.append(b);}return nav;}
function renderConflict(){
 if(mode!=="conflict"||!state)return;pageMode("conflict");
 const opened=new Set([...content.querySelectorAll("details[open] > summary")].map(e=>e.textContent)),scroll=content.scrollTop,m=master(),s=state,active=s.status==="active";
 const controls=[button("← Conflitos",openCampaign,"cc-quiet")];
 if(m){if(s.status==="prepared")controls.push(button("Iniciar Conflito",()=>command({type:"start"}),"cc-primary"));if(active)controls.push(button("← Voltar Turno",async()=>{if(await clickConfirm("Voltar um Turno?","Restaurar o estado anterior. Se uma ficha ou recurso mudou, a reversão será recusada."))await command({type:"undo"});},"cc-quiet",!s.undoId),button("Pausar",()=>command({type:"pause"}),"cc-quiet"));if(s.status==="paused")controls.push(button("Retomar",()=>command({type:"resume"}),"cc-primary"));if(s.status!=="ended")controls.push(button("Encerrar",async()=>{const pending=s.participants.flatMap(p=>(p.effects||[]).filter(e=>e.duration==="scene").map(e=>p.name+": "+e.name));if(await clickConfirm("Encerrar Conflito?",(pending.length?"Efeitos de Cena que expiram: "+pending.join("; ")+". ":"")+"Recursos não serão restaurados; o registro será arquivado."))await command({type:"end"});},"cc-danger"));}
 title(s.name,({prepared:"Preparação",active:"Em curso",paused:"Pausado",ended:"Arquivado"}[s.status]||s.status),controls);
 if(!selected||!participant(selected))selected=s.current||s.participants[0]?.id||"";
 const now=participant(s.current),stage=el("div","cc-turn-banner");
 add(stage,add(el("div","cc-round"),el("small","","Rodada"),el("strong","",s.round||"—")),now?image(now.creature?.image||now.image,now.name,"cc-current-portrait"):null,add(el("div","cc-turn-identity"),el("small","",active?"Turno atual":s.status==="paused"?"Turno pausado":s.status==="prepared"?"Preparação":"Conflito encerrado"),el("h3","",now?.name|| (s.status==="prepared"?"Prepare os participantes":s.status==="ended"?"Arquivado":"Participante não revelado")),now?el("span","cc-muted","Iniciativa "+now.initiative):null),m&&active?button("Próximo Turno →",()=>command({type:"next"}),"cc-primary cc-next"):null);
 const order=el("div","cc-order"),orderHeading=heading("Iniciativa");for(const p of s.participants){const current=s.current===p.id,b=button("",()=>{selected=p.id;battleTab="actions";renderConflict();},"cc-initiative"+(current?" is-current":"")+(p.id===selected?" is-selected":"")+(p.skip?" is-skipped":""));b.setAttribute("aria-pressed",String(p.id===selected));const c=p.creature;
 add(b,el("span","cc-init-score",p.initiative),image(c?.image||p.image,p.name),add(el("div","cc-initiative-copy"),el("strong","",p.name),el("small","",current?"Turno atual":p.hidden?"Oculto":p.skip?"Ignorado":p.relation==="hostile"?"Hostil":p.relation==="ally"?"Aliado":"Neutro")),damageBar(c?.resources.pv||p.pv||(m&&p.type==="pc"?sheetInfo(p)?.profile?.resources?.pv:null),"pv"),(m?(p.effects||[]).length:!!p.conditions?.length)?el("small","cc-init-effects",m?(p.effects||[]).length+" efeito(s)":p.conditions.join(" · ")):null);order.append(b);}
 if(!s.participants.length)order.append(el("p","cc-empty","Nenhum participante revelado."));
 const left=add(el("aside","cc-initiative-rail"),orderHeading,order),middle=el("section","cc-battle-main"),side=el("aside","cc-battle-side"),p=participant(selected);
 if(p){const selectedHeader=add(el("div","cc-selected-head"),image(p.creature?.image||p.image,p.name),add(el("div","cc-selected-identity"),el("h3","",p.name),el("small","",(p.creature?.classes||p.classes||[]).join(" · ")|| (p.type==="pc"?"Personagem":p.relation==="hostile"?"Criatura hostil":"Criatura"))),p.id===s.current?el("span","cc-current-label","Em Turno"):null);
 add(middle,selectedHeader,m&&p.creature?creatureOverview(p):p.type==="pc"?pcOverview({...p,...(turns[p.id]||{})}):null);
 if(m){const tabs=[["actions",p.creature?"Ataques e Testes":"Menu rápido"],["defense","Defesa e Recursos"],["effects","Condições"],["settings","Ajustes"]];
  add(middle,battleTabs(tabs,battleTab,k=>{battleTab=k;renderConflict();}));
  if(battleTab==="actions")middle.append(p.creature?creatureActionPanel(p):quickLinks(p));
  else if(battleTab==="defense")middle.append(p.creature?creatureDefensePanel(p):add(el("div","cc-work-stack"),resourceAdjust(p),button("Abrir Reações",()=>openQuick(p.id,"reactions"),"cc-primary"),button("Ajustar PG e Recursos",()=>openQuick(p.id,"resources"))));
  else if(battleTab==="effects")middle.append(effectsPanel(p));else middle.append(participantSettings(p));
 }else if(p.type==="pc"&&turns[p.id]){middle.append(quickLinks({...p,...turns[p.id]}));}else middle.append(revealedCreature(p));
 }else middle.append(el("p","cc-empty","Selecione um participante."));
 let own=Object.values(turns).filter(t=>!m&&t.ownerUid===cloud().context().uid);if(!own.some(t=>t.id===ownId))ownId=own[0]?.id||"";const t=m&&p?pturn(p):turns[ownId]?.turn,actor=m?p:own.find(t=>t.id===ownId);
 if(!m&&own.length>1)side.append(input("Seu personagem",ownId,v=>{ownId=v;renderConflict();},{options:own.map(t=>[t.id,t.name])}));
 if(actor){add(side,add(el("div","cc-side-person"),el("h3","",m?"Controle de Turno":actor.name),!m?button("Menu rápido",()=>openQuick(actor.id,"attacks"),"cc-primary"):null));}
 add(side,battleTabs([["turn","Turno"],["history","Histórico"]],battleSide,k=>{battleSide=k;renderConflict();},"cc-side-tabs"));
 const turn=el("div","cc-side-work"),history=el("div","cc-side-work");history.id="cc-history";turn.hidden=battleSide!=="turn";history.hidden=battleSide!=="history";
 if(actor)turn.append(turnPanel(actor,t));else turn.append(el("p","cc-empty",m?"Selecione um participante.":"Seu personagem ainda não foi incluído."));
 if(!m&&actor)add(turn,heading("Menu rápido"),quickLinks(actor));
 if((m&&p?.type==="pc")||!m&&actor)add(turn,add(el("div","cc-side-target"),heading("Ataque direcionado"),targetControls(),input("Usar alvo",targetArmed,v=>targetArmed=v,{type:"checkbox"}),m?input("Rolagens privadas do Mestre",privateRoll,v=>privateRoll=v,{type:"checkbox"}):null));
 if(m&&s.notes?.length)turn.append(section("Registros de efeitos",s.notes.slice(-15).reverse().map(n=>el("p","cc-muted",n))));
 add(side,turn,history);
 const panel=el("div","cc-battle");if(m&&s.status==="prepared")panel.append(add(el("div","cc-prep"),prepPanel()));add(panel,stage,add(el("div","cc-battle-layout"),left,middle,side));content.replaceChildren(panel);content.scrollTop=scroll;for(const d of content.querySelectorAll("details"))if(opened.has(d.querySelector("summary")?.textContent))d.open=true;renderHistoryOnly();if(quickId)refreshQuickHeader();
}

function renderHistoryOnly(){const h=$("cc-history");if(!h)return;const list=[...publicRolls.map(x=>({...x,priv:false})),...privateRolls.map(x=>({...x,priv:true}))].sort((a,b)=>(b.createdAt?.seconds||0)-(a.createdAt?.seconds||0)||(b.createdAt?.nanoseconds||0)-(a.createdAt?.nanoseconds||0));h.replaceChildren(add(el("div","cc-history-heading"),el("h4","","Rolagens do conflito"),el("small","cc-muted",list.length+" registros")));if(!list.length)h.append(el("p","cc-empty","Nenhuma rolagem registrada."));
 for(const r of list){const row=el("details","cc-roll"),summary=el("summary");add(summary,add(el("div"),el("strong","",r.name+" · "+r.title),el("small","",r.kind+(r.priv?" · Privada":""))),add(el("span","cc-roll-result"),el("strong","",r.total),el("small","",r.outcomeLabel||"")));const details=el("div","cc-roll-details");add(details,el("p","",r.formula),el("small","",r.breakdown));if(master()&&r.target){const target=participant(r.target.id),d=target?.creature?C.partDefense(target.creature,r.target.partId):target?.defense;const result=R.evaluateTarget(r,d);if(result)add(details,el("strong","cc-defense","Resolução pela defesa atual de "+target.name+": "+result.label+" · "+(result.hit?"Atinge":"Não atinge")));}add(row,summary,details);h.append(row);}}
function attachNative(){nativeMain=$("main-content");if(!nativeMain)return;mainAnchor=document.createComment("abyss-native-sheet");nativeMain.before(mainAnchor);quickDock.append(nativeMain);quickDock.hidden=false;document.body.classList.add("cc-native");}
function detachNative(){if(nativeMain)delete nativeMain.dataset.quickMode;if(mainAnchor&&nativeMain&&mainAnchor.isConnected){mainAnchor.replaceWith(nativeMain);}mainAnchor=null;nativeMain=null;quickDock?.replaceChildren();if(quickDock)quickDock.hidden=true;document.body.classList.remove("cc-native");}
async function openQuick(id,destination="attacks"){if(!state||!["prepared","active","paused","ended"].includes(state.status))throw Error("Abra o Conflito.");if(quickId===id){quickSwitch(destination);return;}if(!await closeQuick())return;const ok=await window.AbyssCloud.openConflictQuick(id,conflictId);if(!ok)throw Error("Não foi possível abrir a ficha vinculada.");quickId=id;quickMode=destination;quickFormula="";attachNative();quickSwitch(destination);renderConflict();}
async function closeQuick(){if(!quickId)return true;detachNative();const ok=await window.AbyssCloud.closeConflictQuick();if(!ok){attachNative();quickSwitch(quickMode);return false;}quickId="";return true;}
const QUICK_DESTINATIONS=[["attacks","Ataques","abilities","attacks"],["skills","Perícias","skills"],["senses","Sentidos","skills"],["features","Competências","skills"],["powers","Poderes","abilities","powers"],["spells","Feitiçaria","abilities","spells"],["tricks","Truques","abilities","tricks"],["backgrounds","Antecedências","abilities","backgrounds"],["styles","Estilos","abilities","styles"],["classes","Classes","abilities","classes"],["echoes","Poderes de Eco","abilities","echoes"],["inventory","Itens","inventory"],["reactions","Reações","profile"],["resources","Recursos","profile"],["echo","Eco","profile"],["full","Perfil","profile"]];
function quickSwitch(key){const d=QUICK_DESTINATIONS.find(x=>x[0]===key)||QUICK_DESTINATIONS[0];quickMode=d[0];quickSection=d[2];if(nativeMain)nativeMain.dataset.quickMode=quickMode;document.querySelector('[data-view-target="'+d[2]+'"]')?.click();if(d[3])document.querySelector('[data-ability-section="'+d[3]+'"]')?.click();refreshQuickHeader();quickDock.scrollTop=0;softenPanel(nativeMain?.querySelector(".view:not([hidden])"));}
function refreshQuickHeader(){if(!quickId||!nativeMain)return;let bar=$("cc-quick-head");
 if(!bar){bar=el("div","cc-quick-head");bar.id="cc-quick-head";quickDock.prepend(bar);const summary=el("div","cc-quick-summary");summary.id="cc-quick-summary";const quickTitle=el("h3");quickTitle.id="cc-quick-title";
  const tools=add(el("div","cc-toolbar"),button("Recarregar",async()=>{if(await clickConfirm("Recarregar ficha?","Mudanças locais ainda não salvas serão descartadas para carregar a versão mais recente.")){await window.AbyssCloud.refreshConflictQuick({discard:true});refreshQuickHeader();}},"cc-quiet"),button("Fechar ficha",async()=>{await closeQuick();renderConflict();},"cc-quiet"));
  const nav=el("nav","cc-quick-nav");for(const [k,label] of QUICK_DESTINATIONS){const b=button(label,()=>quickSwitch(k));b.dataset.quickKey=k;nav.append(b);}
  const free=section("Dados livres",[add(el("div","cc-roll-tool"),input("Fórmula",quickFormula,v=>quickFormula=v,{placeholder:"1d100 + 2"}),button("Rolar",async()=>{const result=R.damage(quickFormula);abyssRollPopup.show({name:result.title,total:result.total,calculation:result.breakdown});window.AbyssCloud.recordRoll({...result,context:window.AbyssCloud.getRollContext()});},"cc-primary"))]);free.classList.add("cc-free-roll");
  add(bar,add(el("div","cc-quick-title-line"),quickTitle,tools),summary,nav,free);
 }
 const stats=R.currentStats(),summary=$("cc-quick-summary"),t=turns[quickId]?.turn; $("cc-quick-title").textContent=stats.name||"Personagem";
 summary.replaceChildren(add(el("div","cc-quick-resources"),...["pv","pa","sa"].map(k=>damageBar(stats.resources?.[k],k)),damageBar(stats.pg,"pg")),add(el("div","cc-quick-indicators"),stats.combat?.defense?defenseLine(stats.combat.defense):null,t?el("span","cc-muted","Atos "+t.acts+" · Reações "+t.reactions+" · PA gasto "+t.paSpent):null));
 bar.querySelectorAll("[data-quick-key]").forEach(b=>{b.classList.toggle("is-active",b.dataset.quickKey===quickMode);b.setAttribute("aria-pressed",String(b.dataset.quickKey===quickMode));});
}
function rollContext(){if(mode!=="conflict"||!state||!quickId)return{};return{privateRoll:master()&&privateRoll,target:targetArmed&&targetId?{id:targetId,partId:targetPart}:null};}
function isTargetAttack(skill,options){return !!(targetArmed&&targetId&&quickId&&mode==="conflict"&&(options?.weapon||["Luta","Pontaria"].some(n=>skillNamesMatch(skill.name,n))));}function attackZone(skill,options){return isTargetAttack(skill,options)?currentTarget()?.zone||null:null;}function targetOutcome(event,skill,options){return isTargetAttack(skill,options)?R.evaluateTarget(event,currentTarget()):null;}
window.AbyssConflictUI=Object.freeze({rollContext,attackZone,isTargetAttack,targetOutcome,openCampaign,openBestiary});
let headerTimer=0;function refreshLater(){if(quickId&&!app.hidden){clearTimeout(headerTimer);headerTimer=setTimeout(refreshQuickHeader,100);}}
window.addEventListener("abyss:sheet-changed",refreshLater);
window.addEventListener("abyss:status-sheet-rendered",refreshLater);
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",mount);else mount();
})();
