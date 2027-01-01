/* Publicação do catálogo de Itens e revisão textual conservadora dos registros já existentes. */
(() => {
  "use strict";
  const seeds=ABYSS_OFFICIAL_ITEM_CATALOG;
  const key=value=>String(value||"").normalize("NFD").replace(/\p{M}/gu,"").toLocaleLowerCase("pt-BR").replace(/[^\p{L}\p{N}]+/gu," ").trim().replace(/^(?:\d+\s+)+/u,"");
  const compact=value=>String(value||"").replace(/\s+/g," ").trim();
  const escape=value=>String(value).replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;");
  const rxEscape=value=>String(value).replace(/[.*+?^${}()|[\]\\]/g,"\\$&");
  const masks={STRONG:1,B:1,EM:2,I:2,U:4,S:8,STRIKE:8,DEL:8};
  const blocks=new Set(["P","DIV","BR","H2","H3","H4","UL","OL","LI","BLOCKQUOTE"]);
  const ignored=new Set(["SCRIPT","STYLE","IFRAME","OBJECT","EMBED","SVG","MATH","FORM","INPUT","TEMPLATE"]);
  class RichText {
    constructor(text="",style=[]){this.text=text;this.style=style;}
    append(text,mask=0){this.text+=text;this.style.push(...Array(text.length).fill(mask));}
    replace(regex,fn){
      const before=this.text, styles=this.style, matches=[...before.matchAll(regex)];let text="", next=[], cursor=0;
      const copy=(from,to)=>{text+=before.slice(from,to);next.push(...styles.slice(from,to));};
      for(const m of matches){const i=m.index,end=i+m[0].length;copy(cursor,i);const value=fn(m,before);
        if(value===undefined||value===m[0])copy(i,end);
        else{const mask=styles.slice(i,end).reduce((a,b)=>a|b,0);text+=value;next.push(...Array(value.length).fill(mask));}cursor=end;}
      copy(cursor,before.length);this.text=text;this.style=next;return this;
    }
    bold(regex){for(const m of this.text.matchAll(regex))for(let i=m.index;i<m.index+m[0].length;i++)this.style[i]|=1;return this;}
    html(){let html="",cursor=0;while(cursor<this.text.length){const mask=this.style[cursor]||0;let end=cursor+1;while(end<this.text.length&&(this.style[end]||0)===mask)end++;let word=escape(this.text.slice(cursor,end));for(const [bit,tag] of [[8,"s"],[4,"u"],[2,"em"],[1,"strong"]])if(mask&bit)word=`<${tag}>${word}</${tag}>`;html+=word;cursor=end;}return `<p>${html}</p>`;}
  }
  function extractRich(raw){
    const rich=new RichText();
    const template=document.createElement("template");
    // A sanitização dos itens não renomeia palavras narrativas (por exemplo, "caos").
    template.innerHTML=raw.descriptionHtml?sanitizeCreationDescriptionHtml(raw.descriptionHtml,false):renderCreationDescriptionText(raw.description||"").html;
    const visit=(node,mask=0,allowMarkdown=true)=>{
      if(node.nodeType===3){const value=node.textContent||"";if(allowMarkdown&&/\*\*|\*[^*]+\*/.test(value)){const result=renderCreationDescriptionText(value);if(result.formatted){const indirect=document.createElement("template");indirect.innerHTML=result.html;for(const child of indirect.content.childNodes)visit(child,mask,false);return;}}rich.append(value,mask);return;}
      if(node.nodeType!==1||ignored.has(node.tagName))return;
      const tag=node.tagName, next=mask|(masks[tag]||0);
      if(tag==="BR"){rich.append("\n");return;}
      if(blocks.has(tag)&&rich.text&&!rich.text.endsWith("\n"))rich.append("\n");
      if(tag==="LI")rich.append("• ",0);
      for(const child of node.childNodes)visit(child,next,allowMarkdown);
      if(blocks.has(tag)&&rich.text&&!rich.text.endsWith("\n"))rich.append("\n");
    };
    for(const node of template.content.childNodes)visit(node);
    if(!rich.text.trim()&&raw.description)rich.append(raw.description);
    return rich;
  }
  // A transformação atua apenas no texto, nunca nos campos mecânicos. Em caso de dúvida,
  // conserva a expressão de origem e devolve uma observação para o administrador.
  function reviewText(raw,rich){
    const warnings=new Set();let blocked=false;
    rich.replace(/<a?:([\w-]+):\d+>/g,m=>{
      const label=m[1], lower=label.toLowerCase();
      if(/^d(?:4|6|8|10|12|20|100)$/.test(lower))return lower;
      const known={pv:"PV",pa:"PA",sa:"SA",rd:"RD",pd:"PG",pg:"PG",eter:"Éter",umbra:"Umbra",nexus:"Nexus",ley:"Nexus",khaos:"Khaos",caos:"Khaos",lumen:"Lumen"};
      if(known[lower])return known[lower];
      blocked=true;warnings.add(`Emoji de Discord não identificado (${label}); conferir significado antes de remover.`);return undefined;
    });
    // Remove duplicação de metadados somente se os valores coincidirem com os campos reais.
    rich.replace(/^[ \t]*(Categoria|Peso|Preço)\s*:\s*([^\n]+)$/gim,m=>{
      const kind=key(m[1]),value=m[2].trim().replace(/[.\\]+$/,"").trim();let matches=false;
      if(kind==="categoria")matches=key(value)===key(ITEM_TYPES[raw.itemType]);
      else if(kind==="peso")matches=/^\d+(?:[.,]\d+)?(?:\s+espaços?)?$/i.test(value)&&Number(value.match(/^\d+(?:[.,]\d+)?/)[0].replace(",","."))===Number(raw.weight);
      else matches=/^\d+(?:\s+verdeons?)?$/i.test(value)&&Number(value.match(/^\d+/)[0])===Number(raw.shopPrice);
      if(matches)return "";warnings.add(`${m[1]} na descrição não coincide com o campo cadastrado; mantido.`);return undefined;
    });
    const itemUse=/\b(?:us[ao]r?|utiliz\w+|consum\w+|inger\w+|aplic\w+|beb\w+|administr\w+|arremess\w+|empunh\w+|equip\w+|sac\w+|recarreg\w+|vest\w+|retir\w+|coloc\w+|ativ\w+|acend\w+|abr\w+|manuse\w+)\b/i;
    rich.replace(/\bAç(ão|ões) Padr(ão|ões)\b/gi,(m,text)=>{
      const left=text.slice(Math.max(0,m.index-55),m.index), right=text.slice(m.index+m[0].length,m.index+m[0].length+170).split(/[.!?\n]/)[0];
      if(/^ação padrão$/i.test(m[0])&&(/como\s+uma\s+$/i.test(left)||(/(?:com|gastar|gaste|gastando|consumir|consuma|consumindo|utilizar|utilizando|usar|usando|exige|custa|requer)\s+(?:uma\s+)?$/i.test(left)&&(itemUse.test(right)||itemUse.test(left)))))return "Ação";
      warnings.add(`${m[0]}: custo/efeito diferente de uso convencional; preservado para revisão.`);return undefined;
    });
    rich.replace(/\bAção de (Interferência|Movimento|Combate)\b/gi,(m,text)=>{
      const left=text.slice(Math.max(0,m.index-55),m.index), right=text.slice(m.index+m[0].length,m.index+m[0].length+170).split(/[.!?\n]/)[0];
      const explicit=/(?:como|com|gastar|gaste|gastando|consumir|consuma|consumindo|utilizar|utilizando|usar|usando|exige|custa|requer)\s+(?:uma\s+)?$/i.test(left);
      if(explicit&&(itemUse.test(right)||itemUse.test(left)))return "Ação";
      warnings.add(`${m[0]}: custo/efeito ambíguo; preservado.`);return undefined;
    });
    if(/\bAção Completa\b/i.test(rich.text))warnings.add("Ação Completa: limitação preservada; confirmar equivalência atual.");
    if(/\bAções de (?:Interferência|Movimento|Combate)\b/i.test(rich.text))warnings.add("Custo em múltiplas Ações antigas: mantido para revisão.");
    rich.replace(/\b(?:Diplomacia|Enganação)\b/g,(m,text)=>{
      const sentence=text.slice(Math.max(0,m.index-110),m.index+100).split(/[.!?\n]/);
      if(sentence.some(s=>s.includes(m[0])&&/\b(?:Perícias?|Testes?|Rolagens?|bônus|Valor Final|Adepto|Treinado|Leigo)\b/i.test(s)))return m[0]==="Diplomacia"?"Lábia":"Trapaça";
      warnings.add(`${m[0]}: contexto possivelmente narrativo; mantido.`);return undefined;
    });
    rich.replace(/\b(Teste|Testes|Rolagem|Rolagens)\s+de\s+Percepção\b/g,(m,text)=>{
      const rest=text.slice(m.index+m[0].length);
      if(/^\s*(?:,|e\s+|ou\s+)\s*[\p{Lu}]/u.test(rest)){warnings.add("Percepção em lista de Perícias: confirmar a separação dos Testes; mantida.");return undefined;}
      return /s$/.test(m[1])?"Testes Especiais de Sentidos":"Teste Especial de Sentidos";
    });
    if(/\bPercepção\b/.test(rich.text))warnings.add("Percepção: não é possível identificar com segurança qual Teste Especial/Sentido se aplica; mantido.");
    rich.replace(/\bPontos de Defesa\b/gi,()=>"Pontos de Guarda");
    rich.replace(/\bPD(s?)\b/g,m=>"PG"+m[1]);
    rich.replace(/\bLey\b/g,()=>"Nexus");
    rich.replace(/\bCaos\b/g,(m,text)=>{
      const left=text.slice(Math.max(0,m.index-80),m.index);
      if(/\b(?:Entidade|Poder|Feitiço|Afinidade|energia|magia|Dano)\s*(?:de|do|com|ao|à|da Entidade)?\s*$/i.test(left))return "Khaos";
      // Não modificar o conceito narrativo de caos ou um nome próprio ambíguo.
      warnings.add("Caos: referência não explicitamente à Entidade; mantida.");return undefined;
    });
    rich.replace(/[\s\u00a0]+/g,()=>" ");
    rich.replace(/^\s+|\s+$/g,()=>"");
    // Mantém a ênfase original e destaca apenas termos/valores reconhecíveis.
    rich.bold(/(?<![\p{L}\p{N}])(?:[+−-]\s*)?(?:\d+\s*d\s*\d+(?:\s*[+−-]\s*\d+(?:\s*d\s*\d+)?)?|\d+(?:[.,]\d+)?)(?:\s*(?:%|PV|PA|SA|PG|RD|Q|metros?|Cenas?|Turnos?|Rodadas?|Usos?|Ações?|Ação|Verdeons?))?(?![\p{L}\p{N}])/giu);
    const terms=["Ação","Ações","Teste Especial de Sentidos","Sentidos","Lábia","Trapaça","Atletismo","Acrobacia","Fortitude","Reflexos","Investigação","Pontaria","Luta","Alquimia","Medicina","Vontade","Arcanismo","Furtividade","Sangrando","Queimando","Agarrado","Caído","Lento","Contido","Machucado","Perturbado","Atordoado","Cego","Surdo","Envenenado","Alcance Curto","Alcance Médio","Alcance Longo","Alcance Extremo","Adjacente","Dano Flamejante","Dano Mental","Dano Mágico","Dano Perfurante","Dano de Impacto","RD Física","Pontos de Guarda","Zona de Dificuldade","Margem Necessária","Sucesso Parcial","Sucesso Normal","Sucesso Extremo","Sucesso Crítico","DT","RD","PV","PA","SA","PG","FOR","AGI","CON","INT","POD"];
    if(typeof SKILLS!=="undefined")for(const skill of SKILLS)if(skill?.name)terms.push(skill.name);
    rich.bold(new RegExp(`(?<![\\p{L}\\p{N}])(?:${[...new Set(terms)].sort((a,b)=>b.length-a.length).map(rxEscape).join("|")})(?![\\p{L}\\p{N}])`,"gu"));
    if(!rich.text)warnings.add("Descrição vazia; nada foi alterado.");
    const description=rich.text, descriptionHtml=rich.html();
    return {description,descriptionHtml,warnings:[...warnings],blocked:blocked||!description};
  }
  function reviewLegacyItem(raw){
    const review=reviewText(raw,extractRich(raw));
    const before=sanitizeCreationDescription(raw,false);
    const next=sanitizeCreationDescription({kind:"item",description:review.description,descriptionHtml:review.descriptionHtml},false);
    return {...review,...next,changed:!review.blocked&&(before.description!==next.description||before.descriptionHtml!==next.descriptionHtml||raw.description!==next.description)};
  }
  const normalizeItem=raw=>sanitizeInventoryItem(raw);
  function sameStats(raw,seed){
    const a=normalizeItem(raw), b=normalizeItem(seed);if(!a||!b||a.itemType!==b.itemType||a.weight!==b.weight||a.shopPrice!==b.shopPrice||a.isWeapon!==b.isWeapon)return false;
    if(!b.isWeapon)return true;
    return a.damageProfile.primary===b.damageProfile.primary&&a.damageProfile.criticalThreshold===b.damageProfile.criticalThreshold&&a.damageProfile.criticalBonus===b.damageProfile.criticalBonus&&b.weaponProperties.every(prop=>a.weaponProperties.includes(prop));
  }
  function sameText(raw,seed){return compact(sanitizeCreationDescription(raw,false).description)===compact(sanitizeCreationDescription(seed,false).description);}
  function officialDataMatch(raw,seed){return raw?.kind==="item"&&sameStats(raw,seed)&&sameText(raw,seed)&&raw.name===seed.name&&raw.shopListed===true&&raw.shopDestination==="inventory";}
  function officialMatch(raw,seed){return officialDataMatch(raw,seed)&&sanitizeCreationDescription(raw,false).descriptionHtml===sanitizeCreationDescription(seed,false).descriptionHtml;}
  function planItems(catalog){
    const items=(catalog.entries||[]).filter(e=>e.kind==="item"),archive=catalog.archive||[],official=[],claimed=new Set(),formatOnly=[];
    for(const seed of seeds){
      const matches=items.filter(e=>key(e.name)===key(seed.name));const stable=(catalog.entries||[]).find(e=>e.id===seed.id);
      if(matches.length>1||(stable&&!matches.includes(stable))){official.push({seed,action:"conflict",reason:"Duplicata ou identificador incompatível; preservados."});continue;}
      if(matches.length===1){const existing=matches[0];if(officialMatch(existing,seed)){claimed.add(existing.id);official.push({seed,existing,action:"skip"});}else if(officialDataMatch(existing,seed)){claimed.add(existing.id);official.push({seed,existing,action:"format"});formatOnly.push({item:existing,...sanitizeCreationDescription(seed,false),changed:true,warnings:[]});}else{official.push({seed,existing,action:"conflict",reason:"Item existente: dados, redação ou disponibilidade diferentes do material oficial; não sobrescrito."});}continue;}
      const archived=archive.filter(h=>h.deleted&&h.kind==="item"&&key(h.name)===key(seed.name));
      const exact=archived.find(h=>h.id===seed.id);const head=exact||(archived.length===1?archived[0]:null);
      if(archived.length){if(head?.entry&&head.entry.kind==="item"&&sameStats(head.entry,seed)&&!(catalog.entries||[]).some(e=>e.id===head.id))official.push({seed,action:"restore",head});else official.push({seed,action:"conflict",reason:"Registro arquivado ambíguo ou com estatísticas diferentes; preservado."});continue;}
      if(archive.some(h=>h.deleted&&h.id===seed.id)){official.push({seed,action:"conflict",reason:"Identificador de outro conteúdo arquivado; preservado."});continue;}
      official.push({seed,action:"create"});
    }
    const legacy=[...items.filter(item=>!claimed.has(item.id)).map(item=>({item,...reviewLegacyItem(item)})),...formatOnly];
    return {official,legacy,items};
  }
  let busy=false;
  async function run(button){
    const api=window.AbyssCloud;if(busy||!api?.isMinervaAdmin())return;
    const account=api.getMinervaAccountKey();if(!account)return;
    const assertAccount=()=>{if(window.AbyssCloud!==api||api.getMinervaAccountKey()!==account||!api.isMinervaAdmin())throw new Error("A conta mudou. Confira o catálogo novamente.");};
    const alert=(title,message)=>showAbyssAlert({title,message,trigger:button});
    const setLabel=label=>{button.textContent=label;};busy=true;button.disabled=true;
    let attempted=0;const receipts=[],errors=[];
    try{
      setLabel("Conferindo itens…");const initial=planItems(await api.readClassPowerImportCatalog());assertAccount();
      const newWork=initial.official.filter(i=>i.action==="create"||i.action==="restore"),revisionWork=initial.legacy.filter(i=>i.changed);
      const conflicts=initial.official.filter(i=>i.action==="conflict"),warnings=initial.legacy.filter(i=>i.warnings.length).map(i=>`${i.item.name}: ${i.warnings.join(" ")}`);
      const complete=initial.official.filter(i=>i.action==="skip").length;
      if(newWork.length||revisionWork.length){
        const confirmed=await showAbyssConfirm({title:"Publicar catálogo oficial de itens?",eyebrow:"Grimório de Minerva",message:`${initial.items.length} itens ativos no servidor; ${newWork.filter(i=>i.action==="create").length} novos, ${newWork.filter(i=>i.action==="restore").length} restaurações, ${revisionWork.length} revisões apenas de texto, ${complete}/24 oficiais já corretos, ${conflicts.length} conflitos. ${warnings.length} itens antigos têm pontos para revisão manual. Preços, pesos, imagens, IDs, mecânicas e demais campos dos itens antigos serão mantidos. Nenhum item será excluído.`,confirmLabel:"Publicar itens",trigger:button});
        if(!confirmed)return;assertAccount();
      }
      const total=newWork.length+revisionWork.length;
      for(const task of [...newWork,...revisionWork]){
        assertAccount();setLabel(`Publicando itens ${++attempted}/${total}…`);
        try{
          if(task.seed){
            const {seed,head}=task;const candidate=normalizeItem({...seed,id:head?.id||seed.id});if(!candidate||!sameStats(candidate,seed))throw new Error("Item inválido no editor existente.");
            if(task.action==="restore")await api.restoreOfficialMinervaItem(candidate,{revision:head.revision,name:head.name,entryName:head.entry.name});else await api.saveMinervaItem(candidate,"missing");
            receipts.push({id:candidate.id,seed,action:task.action,name:seed.name});
          }else{
            await api.reviseOfficialMinervaItem(task.item.id,{description:task.description,descriptionHtml:task.descriptionHtml},task.item.catalogVersion);
            receipts.push({id:task.item.id,action:"revise",name:task.item.name,description:task.description,descriptionHtml:task.descriptionHtml});
          }
          assertAccount();
        }catch(error){assertAccount();errors.push(`${task.seed?.name||task.item?.name}: ${error?.message||"Falha de gravação"}`);if(/unauthenticated|resource-exhausted/.test(String(error?.code||"")))break;}
      }
      setLabel("Verificando no Firebase…");const after=await api.readClassPowerImportCatalog();assertAccount();
      const active=(after.entries||[]).filter(e=>e.kind==="item"),distinct=new Set(active.map(e=>key(e.name))).size;
      const verified=receipts.filter(r=>{const found=active.find(e=>e.id===r.id);return r.seed?officialMatch(found,r.seed):found?.description===r.description&&found?.descriptionHtml===r.descriptionHtml;});
      const counts={created:verified.filter(r=>r.action==="create").length,restored:verified.filter(r=>r.action==="restore").length,revised:verified.filter(r=>r.action==="revise").length};
      const coverage=seeds.filter(seed=>{const matches=active.filter(e=>key(e.name)===key(seed.name));return matches.length===1&&officialMatch(matches[0],seed);});
      const missing=seeds.filter(s=>!coverage.includes(s)).map(s=>s.name),unverified=receipts.filter(r=>!verified.includes(r)).map(r=>`${r.name}: gravação não confirmada no servidor.`);
      const lastPlan=planItems(after), pendingRevisions=lastPlan.legacy.filter(i=>i.changed).map(i=>i.item.name);
      const additional=lastPlan.official.filter(i=>i.action==="conflict").map(i=>`${i.seed.name}: ${i.reason}`);
      const manual=[...new Set([...warnings,...lastPlan.legacy.filter(i=>i.warnings.length).map(i=>`${i.item.name}: ${i.warnings.join(" ")}`),...additional,...errors,...unverified])];
      await api.loadGrimoire();assertAccount();
      const report={active:active.length,distinct,official:coverage.length,...counts,manual,missing,pendingRevisions};window.AbyssOfficialItemImport.lastReport=report;
      const successful=coverage.length===seeds.length&&!pendingRevisions.length&&!manual.length&&distinct===active.length;
      await alert(successful?"Catálogo conferido":"Catálogo com observações",`${active.length} itens ativos (${distinct} nomes distintos) confirmados no Firebase. ${coverage.length}/24 itens oficiais com dados e disponibilidade conferidos. Nesta operação: ${counts.created} novos, ${counts.restored} restaurados, ${counts.revised} descrições antigas revisadas; ${initial.legacy.length} itens antigos examinados. ${active.length===43&&distinct===43?"Total esperado de 43 atingido.":"Total de referência: 43, se havia exatamente 19 itens anteriores."} ${missing.length?"Oficiais ainda pendentes: "+missing.join(", ")+". ":""}${pendingRevisions.length?"Revisões seguras ainda pendentes: "+pendingRevisions.join(", ")+". ":""}${manual.length?"As observações serão exibidas a seguir.":"Nenhuma inconsistência textual encontrada."}`);
      // Relatórios longos são repartidos para evitar cortar a lista na caixa de diálogo.
      let batch="";for(const line of manual){if(batch&&batch.length+line.length>850){await alert("Revisão manual de itens",batch);batch="";}batch+=(batch?"\n":"")+line;}
      if(batch)await alert("Revisão manual de itens",batch);
    }catch(error){await alert("Publicação interrompida",`${receipts.length} operações receberam confirmação do servidor antes da interrupção. A contagem final ainda precisa ser conferida. ${error?.message||"Não foi possível consultar o catálogo."} Você pode tentar novamente sem duplicar itens.`);}
    finally{busy=false;button.disabled=false;setLabel("Cadastrar conteúdo oficial");button.hidden=!window.AbyssCloud?.isMinervaAdmin();}
  }
  window.AbyssOfficialItemImport={run,planItems,reviewLegacyItem,reviewText,RichText,sameStats,officialMatch,lastReport:null};
})();
