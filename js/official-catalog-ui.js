/* Shared, versioned rules content. Player training/selection is never written by this editor. */
(() => {
  "use strict";
  const clone = value => JSON.parse(JSON.stringify(value));
  const norm = value => String(value || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").trim().toLowerCase();
  const seed = new Map(OFFICIAL_SKILL_SEED.map(skill => [skill.id, clone(skill)]));
  let definitions = new Map(seed), heads = new Map(), ready = false, signature = "", currentId = "", draft = null, baseRevision = 0, dirty = false, busy = false;
  const uid = prefix => prefix + crypto.randomUUID().replace(/-/g, "");
  const name = value => String(value || "").trim();
  function validate(raw, id = raw?.id) {
    const fail = () => { throw new Error("Preencha os nomes, textos e identificadores válidos do catálogo."); };
    const str = (value, max=12000, required=false) => {
      if (typeof value !== "string" || value.length > max || (required && !value.trim())) fail();
      return normalizeEntityNames(value.trim());
    };
    const list = (value, limit, map) => { if (!Array.isArray(value) || value.length > limit) fail(); return value.map(map); };
    const ids = new Set();
    const featureId = value => {
      if (typeof value !== "string" || !/^[a-z0-9_-]{1,500}$/i.test(value) || ids.has(value)) fail();
      ids.add(value); return value;
    };
    const uses = value => list(value, 100, u => ({name:str(u.name,160,true),text:str(u.text)}));
    if (!raw || raw.id !== id || !/^core:[a-z0-9_-]{1,150}$/.test(id) || !["FOR","AGI","INT","CON","POD"].includes(raw.attribute)) fail();
    const skillName = str(raw.name,100,true);
    if (["__proto__","constructor","prototype"].includes(norm(skillName))) fail();
    const result = {id,name:skillName,attribute:raw.attribute,description:str(raw.description),uses:uses(raw.uses),
      aliases:list(raw.aliases || [],100,a=>str(a,100,true)),
      competencies:list(raw.competencies,60,c=>({id:featureId(c.id),name:str(c.name,160,true),description:str(c.description),uses:uses(c.uses),
        specializations:list(c.specializations,100,s=>({id:featureId(s.id),name:str(s.name,160,true),ability:str(s.ability,160,true),text:str(s.text)}))}))};
    if (new TextEncoder().encode(JSON.stringify(result)).length > 300000) throw new Error("A perícia está grande demais para um registro. Divida o conteúdo.");
    return result;
  }
  function findKey(value) {
    const n = norm(value);
    for (const def of definitions.values()) if (norm(def.name) === n || (def.aliases || []).some(a=>norm(a)===n)) return def.id;
    return null;
  }
  function receive(records, authoritative) {
    if (!authoritative) return;
    const next = new Map(seed), nextHeads = new Map();
    for (const record of records) {
      try {
        const payload = validate(record.payload, record.skillId);
        if (!Number.isSafeInteger(record.revision) || record.revision < 1) continue;
        next.set(payload.id,payload); nextHeads.set(payload.id,record);
      } catch (error) { console.warn("Registro de perícia inválido, preservando a base.", error.message); }
    }
    const names = new Set();
    for (const def of next.values()) {
      const key = norm(def.name);
      if (names.has(key)) { setStatus("Há nomes repetidos na nuvem. O catálogo anterior foi preservado.",true); return; }
      names.add(key);
    }
    const nextSignature = JSON.stringify([...next.values()]);
    heads = nextHeads; ready = true;
    if (nextSignature !== signature) {
      const rows = captureSkillRowState(), customs = clone(getCustomSkillsForCloud());
      for (const old of definitions.values()) {
        const row = rows.get(old.id), replacement = next.get(old.id);
        if (row && replacement && row.attribute === old.attribute) row.attribute = replacement.attribute;
      }
      // Retain selected feature descriptions for entries retired while this page is open.
      const officialNames=new Set([...definitions.values()].map(d=>d.name));
      for (const feature of FEATURE_BY_ID.values()) if (officialNames.has(feature.skillName)&&!LEGACY_SKILL_FEATURES.some(f=>f.id===feature.id)) LEGACY_SKILL_FEATURES.push({...feature,legacy:true});
      for (const key of Object.keys(SKILL_DETAILS)) delete SKILL_DETAILS[key];
      for (const key of Object.keys(COMPETENCY_TREES)) delete COMPETENCY_TREES[key];
      SKILLS.splice(0, SKILLS.length, ...[...next.values()].map(({id,name,attribute})=>({id,name,attribute})));
      for (const def of next.values()) {
        SKILL_DETAILS[def.name] = {description:def.description,uses:def.uses};
        COMPETENCY_TREES[def.name] = def.competencies;
      }
      definitions=next; signature=nextSignature;
      replaceCustomSkills(customs); sortSkillsAlphabetically(); rebuildFeatureCatalog(); renderSkills(rows); renderSelectedFeatures(); filterSkills();
      if (!featureDetailModal.hidden) closeFeatureDetail();
      if (!constellationModal.hidden) closeConstellation();
      if (!skillInfoModal.hidden) closeSkillInfo();
    }
    refreshOptions();
    if (dialog.open && !busy) {
      if (!dirty) load(currentId || selector.value || [...definitions.keys()][0]);
      else if ((heads.get(currentId)?.revision || 0) !== baseRevision) setStatus("Uma revisão nova foi publicada. Reabra a perícia antes de publicar.",true);
    }
  }
  window.AbyssOfficialCatalog = { receive, validate, findKey, definitions:()=>clone([...definitions.values()]) };
  const el=(tag,cls,txt)=>{const node=document.createElement(tag);if(cls)node.className=cls;if(txt!=null)node.textContent=txt;return node;};
  const button=(label,fn,cls="dialog-button")=>{const b=el("button",cls,label);b.type="button";b.addEventListener("click",fn);return b;};
  function field(parent,label,obj,key,multiline=false) {
    const wrap=el("label","oc-field"), input=el(multiline?"textarea":"input");
    wrap.append(el("span","",label),input); input.value=obj[key]||"";
    if(multiline)input.rows=3; else input.type="text";
    input.addEventListener("input",()=>{obj[key]=input.value;dirty=true;});
    parent.append(wrap); return input;
  }
  function remove(list,index) { list.splice(index,1); dirty=true; render(); }
  function group(title,parent,list,make,draw) {
    const section=el("section","oc-group"), header=el("div","oc-group-heading");
    header.append(el("h3","",title),button("+ Adicionar",()=>{list.push(make());dirty=true;render();}));
    section.append(header);
    if(!list.length)section.append(el("p","oc-muted","Nenhum registro."));
    list.forEach((item,i)=>{
      const row=el("article","oc-record");
      row.append(button("Remover",()=>remove(list,i),"dialog-button oc-remove")); draw(row,item); section.append(row);
    });
    parent.append(section);
  }
  function drawUses(parent,list,title="Usos") {
    group(title,parent,list,()=>({name:"",text:""}),(row,item)=>{field(row,"Nome do uso",item,"name");field(row,"Descrição",item,"text",true);});
  }
  const dialog=el("dialog","oc-dialog"); dialog.id="official-catalog-modal";
  const header=el("header","oc-header"), sub=el("div"); sub.append(el("h2","","Catálogo de Abyss"),el("p","oc-muted","Perícias, competências e especializações oficiais • alterações compartilhadas."));
  header.append(sub,button("Fechar ×",()=>{if(!busy&&(!dirty||confirm("Descartar as alterações não publicadas?")))dialog.close();}));
  const toolbar=el("div","oc-toolbar"), selector=el("select","oc-select"); selector.setAttribute("aria-label","Perícia oficial");
  toolbar.append(selector,button("+ Nova perícia",()=>{if(!canSwitch())return;currentId=uid("core:skill-");baseRevision=0;draft={id:currentId,name:"",attribute:"INT",description:"",uses:[],competencies:[],aliases:[]};dirty=true;refreshOptions();render();}),
    button("Antecedências ↗",()=>{if(!canSwitch())return;dialog.close();document.querySelector('[data-minerva-section="backgrounds"]')?.click();}));
  const body=el("div","oc-body"), status=el("p","oc-status"), footer=el("footer","oc-footer");
  const history=button("Histórico",showHistory), publishButton=button("Publicar no site",publish,"dialog-button oc-primary");
  footer.append(status,history,publishButton); dialog.append(header,toolbar,body,footer);document.body.append(dialog);
  function setStatus(msg,error=false){status.textContent=msg;status.classList.toggle("oc-error",error);}
  function refreshOptions(){
    const selected=currentId||selector.value; selector.replaceChildren();
    [...definitions.values()].sort((a,b)=>a.name.localeCompare(b.name,"pt-BR")).forEach(d=>{const o=el("option","",d.name);o.value=d.id;selector.append(o);});
    if(currentId&&!definitions.has(currentId)){const o=el("option","","Nova perícia (rascunho)");o.value=currentId;selector.append(o);}
    if(selected)selector.value=selected;
  }
  function canSwitch(){return !busy&&(!dirty||confirm("Descartar as alterações não publicadas?"));}
  function load(id){
    if(!definitions.has(id))return;
    currentId=id;draft=clone(definitions.get(id));draft.aliases ||= [];
    baseRevision=heads.get(id)?.revision||0;dirty=false;refreshOptions();render();
    setStatus(ready?(baseRevision?"Revisão "+baseRevision:"Conteúdo original do site"):"Aguardando sincronização com o catálogo.");
  }
  selector.addEventListener("change",()=>{const id=selector.value;if(canSwitch())load(id);else selector.value=currentId;});
  function render(){
    body.replaceChildren();if(!draft)return;
    const top=el("section","oc-group"), fields=el("div","oc-name-row");
    field(fields,"Nome da perícia",draft,"name");
    const label=el("label","oc-field"), attribute=el("select");
    for(const [key,txt] of Object.entries(ATTRIBUTES)){const o=el("option","",key+" · "+txt);o.value=key;attribute.append(o);}
    attribute.value=draft.attribute;attribute.addEventListener("change",()=>{draft.attribute=attribute.value;dirty=true;});label.append(el("span","","Atributo"),attribute);fields.append(label);
    top.append(fields);field(top,"Descrição",draft,"description",true);body.append(top);drawUses(body,draft.uses,"Usos da perícia");
    group("Competências",body,draft.competencies,()=>({id:uid("competency--"),name:"",description:"",uses:[],specializations:[]}),(row,c)=>{
      field(row,"Nome da competência",c,"name");field(row,"Descrição",c,"description",true);drawUses(row,c.uses);
      group("Especializações",row,c.specializations,()=>({id:uid("specialization--"),name:"",ability:"",text:""}),(s,entry)=>{
        field(s,"Nome da especialização",entry,"name");field(s,"Nome da habilidade",entry,"ability");field(s,"Efeito",entry,"text",true);
      });
    });
  }
  async function publish(){
    if(busy||!draft)return;
    if(!ready){setStatus("O catálogo ainda não foi confirmado pelo Firebase. Verifique as regras e a conexão.",true);return;}
    try{
      const previous=definitions.get(currentId);
      if(previous&&norm(previous.name)!==norm(draft.name))draft.aliases=[...new Set([...(draft.aliases||[]),previous.name])];
      const payload=validate(draft,currentId);
      if([...definitions.values()].some(d=>d.id!==currentId&&[d.name,...(d.aliases||[])].some(a=>norm(a)===norm(payload.name))))throw new Error("Já existe uma perícia com esse nome ou nome anterior.");
      busy=true;publishButton.disabled=true;setStatus("Publicando e guardando revisão...");
      const record=await window.AbyssCloud.publishOfficialSkill(payload,baseRevision);
      baseRevision=record.revision;dirty=false;
      if((heads.get(record.skillId)?.revision||0)<=record.revision) receive([...heads.values()].filter(h=>h.skillId!==record.skillId).concat(record),true);
      setStatus("Publicado • revisão "+baseRevision+". Todas as fichas conectadas recebem a atualização.");
    }catch(error){setStatus(error.message||"Não foi possível publicar.",true);}
    finally{busy=false;publishButton.disabled=false;}
  }
  async function showHistory(){
    if(busy||!definitions.has(currentId))return;
    try {
      busy=true;setStatus("Carregando revisões...");
      const versions=await window.AbyssCloud.listOfficialSkillVersions(currentId);
      const pane=el("section","oc-history");pane.append(el("h3","","Revisões guardadas"));
      const entries=[...(seed.has(currentId)?[{revision:0,payload:seed.get(currentId)}]:[]),...versions].sort((a,b)=>b.revision-a.revision);
      entries.forEach(v=>pane.append(button((v.revision?"Revisão "+v.revision:"Original do site")+" · "+v.payload.name,()=>{
        if(dirty&&!confirm("Substituir o rascunho pela revisão escolhida?"))return;
        draft=clone(v.payload);draft.aliases ||= [];dirty=true;render();setStatus("Revisão carregada no editor. Publique para restaurá-la sem apagar o histórico.");
      })));
      body.prepend(pane);setStatus("Selecione uma revisão para carregar no editor.");
    }catch(e){setStatus(e.message,true);}finally{busy=false;}
  }
  const open=button("Perícias e especializações",()=>{
    if(!window.AbyssCloud?.isMinervaAdmin())return;
    dirty=false;load(currentId&&definitions.has(currentId)?currentId:[...definitions.keys()][0]);dialog.showModal();
  });
  const protect=button("Proteger acervo",async()=>{
    if(protect.disabled)return;protect.disabled=true;const original=protect.textContent;
    try{
      if(!ready)throw new Error("Aguarde a conexão com o catálogo oficial e confira se as regras V8 foram publicadas.");
      let done=0;
      // Save every untouched original entry in the database once. Existing revisions win.
      for(const def of seed.values()){
        protect.textContent=`Catálogo ${++done}/${seed.size}`;
        if(!heads.has(def.id))await window.AbyssCloud.publishOfficialSkill(validate(def),0,true);
      }
      const result=await window.AbyssCloud.checkpointMinervaCatalog((n,total)=>protect.textContent=`Grimório ${n}/${total}`);
      alert(`Catálogo e Grimório protegidos: ${seed.size} perícias-base e ${result} criações conferidas. As versões permanecem no histórico.`);
    }
    catch(e){alert(e.message||"Não foi possível concluir. Você pode tentar novamente.");}
    finally{protect.disabled=false;protect.textContent=original;}
  });
  document.querySelector(".minerva-head-actions")?.prepend(open,protect);
  function accountChanged(){const admin=Boolean(window.AbyssCloud?.isMinervaAdmin());open.hidden=!admin;protect.hidden=!admin;ready=false;if(dialog.open)dialog.close();dirty=false;busy=false;}
  dialog.addEventListener("cancel",e=>{if(busy||(dirty&&!confirm("Descartar as alterações não publicadas?")))e.preventDefault();});
  window.addEventListener("abyss:account-changed",accountChanged);accountChanged();
})();
