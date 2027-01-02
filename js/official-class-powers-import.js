/* Imports official content via Minerva's normal editor persistence. */
(() => {
  "use strict";
  const seeds = [...ABYSS_CLASS_POWER_CATALOG.map(seed=>({...seed,section:"classes"})), ...ABYSS_TRICK_CATALOG, ...ABYSS_GENERAL_CONTENT_CATALOG];
  const groupLabel = seed => seed.section === "classes" ? "Poderes de " + ({vanguardista:"Vanguardista",especialista:"Especialista",arcanista:"Arcanista"}[seed.classKey] || seed.classKey) : ({tricks:"Truques",styles:"Estilos de Luta",powers:"Poderes Gerais",backgrounds:"Antecedências"}[seed.section] || seed.section);
  const distribution = [...new Set(seeds.map(groupLabel))].map(label=>({label,total:seeds.filter(seed=>groupLabel(seed)===label).length}));
  const distributionText = distribution.map(({label,total})=>total+" "+label).join("; ");
  const titleKey = name => String(name || "").normalize("NFD").replace(/\p{M}/gu, "").toLocaleLowerCase("pt-BR").replace(/[^\p{L}\p{N}]+/gu, " ").trim().replace(/^(?:\d+\s+)+/u, "");
  function hasMedia(entry) { return Boolean(entry?.mediaRefId || entry?.mediaUrl); }
  function isContentMatch(entry, seed) {
    if (entry.kind === "item" || entry.initialVertente || entry.vertenteKey) return false;
    if (seed.section === "powers") return entry.section === "powers" && getAbilityEntityKey(entry) === "general" && !["vanguardista", "especialista", "arcanista"].some(key => titleKey(entry.origin).split(" ").includes(key));
    if (seed.section !== "classes") return entry.section === seed.section;
    return (entry.section === "classes" && entry.classKey === seed.classKey) ||
      (entry.section === "powers" && titleKey(entry.origin).split(" ").includes(seed.classKey));
  }
  function hasCurrentContent(entry, seed) {
    if (!entry || entry.name !== seed.name || entry.section !== seed.section || (seed.section === "classes" && (entry.classKey !== seed.classKey || hasMedia(entry))) || (seed.origin !== undefined && entry.origin !== seed.origin) || entry.shopListed) return false;
    const a = sanitizeCreationDescription(entry), b = sanitizeCreationDescription(seed);
    return a.description === b.description && a.descriptionHtml === b.descriptionHtml;
  }
  function planOfficialContent(catalog) {
    const entries = catalog.entries || [], archive = catalog.archive || [];
    return seeds.map(seed => {
      const sameName = entries.filter(entry => entry.kind !== "item" && titleKey(entry.name) === titleKey(seed.name));
      const eligible = sameName.filter(entry => isContentMatch(entry, seed));
      const stableId = entries.find(entry => entry.id === seed.id);
      if (eligible.length > 1 || (stableId && !eligible.includes(stableId))) return {seed, action:"conflict", reason:"Mais de um registro ou identificador incompatível"};
      if (eligible.length === 1) {
        const existing = eligible[0];
        if (seed.adminNote && (existing.grantsModifiers || existing.modifiersActive || existing.modifiers?.length || existing.rolls?.length || existing.skillGrants?.length || existing.costs?.length || existing.hasDamage)) return {seed,existing,action:"conflict",reason:"Redação antiga com automatização existente; confira manualmente antes de alterar"};
        return {seed, existing, action:hasCurrentContent(existing, seed) ? "skip" : "update"};
      }
      // Antecedências têm identidade própria: Arte, um Poder, um Eco etc. podem ter o mesmo nome.
      // Nunca reclassificar ou sobrescrever uma criação de outra categoria por coincidência de nome.
      if (sameName.length && seed.section !== "backgrounds") return {seed, action:"conflict", reason:"Nome já utilizado em outra categoria ou Classe; não será alterado"};
      const tombstones = archive.filter(entry => entry.deleted && (entry.id === seed.id || (entry.kind !== "item" && titleKey(entry.name) === titleKey(seed.name) && (!entry.section || entry.section === seed.section))));
      if (tombstones.length) {
        // A restauração em lote é intencional, mas somente para as Antecedências oficiais.
        // Correspondências únicas voltam com seu identificador antigo e o texto oficial atualizado.
        if (seed.section === "backgrounds") {
          const candidates = tombstones.filter(head => head.kind !== "item" && head.entry && head.entry.kind !== "item" && titleKey(head.name) === titleKey(seed.name) && titleKey(head.entry.name) === titleKey(seed.name) && (head.section === "backgrounds" || (head.id === seed.id && !head.section)) && !entries.some(entry=>entry.id===head.id));
          const exact = candidates.find(head=>head.id===seed.id);
          const target = exact || (candidates.length===1 && tombstones.length===1 ? candidates[0] : null);
          if (target) {
            return {seed, action:"restore", existing:{...target.entry,id:target.id}, archiveHead:target};
          }
          return {seed, action:"conflict", reason:"Mais de um registro na lixeira ou categoria/versão de origem desconhecida; restauração ambígua"};
        }
        return {seed, action:"conflict", reason:"Registro correspondente na lixeira; revise antes de restaurar"};
      }
      return {seed, action:"create"};
    });
  }
  function buildOfficialContent(item) {
    const {seed, existing} = item;
    return sanitizeAbility({
      ...(existing || {}), id:existing?.id || seed.id, section:seed.section, classKey:seed.section==="classes"?seed.classKey:"",
      name:seed.name, description:seed.description, descriptionHtml:seed.descriptionHtml,
      origin:seed.origin ?? existing?.origin ?? "", shopListed:false, shopPrice:0, initialVertente:false, vertenteKey:"", formationGrant:false,
      // Remove os ícones anexados pela publicação anterior dos 30 Poderes.
      // Os arquivos de mídia e as versões antigas ficam no histórico; outras criações não são afetadas.
      ...(seed.section === "classes" ? {mediaUrl:"", mediaRefId:"", mediaOwner:"link"} : {}),
    });
  }
  const button = document.getElementById("minerva-import-class-powers");
  let busy = false;
  const summary = plan => Object.fromEntries(["create", "update", "restore", "skip", "conflict"].map(action => [action, plan.filter(item => item.action === action).length]));
  const conflicts = plan => plan.filter(item => item.action === "conflict").map(item => item.seed.name + ": " + item.reason);
  const coverageText = plan => distribution.map(({label,total})=>plan.filter(item=>groupLabel(item.seed)===label&&item.action==="skip").length+"/"+total+" "+label).join("; ");
  const pendingText = plan => plan.filter(item=>item.action!=="skip").map(item=>item.seed.name+" ("+groupLabel(item.seed)+")"+(item.reason?": "+item.reason:"")).join("; ");
  // Concluir primeiro as Antecedências faltantes e qualquer outro registro ausente.
  const priority = item => item.action==="restore" ? -1 : item.action==="create" ? (item.seed.section==="backgrounds"?0:1) : (item.seed.section==="backgrounds"?2:3);
  function accountChanged() { button.hidden = !window.AbyssCloud?.isMinervaAdmin(); }
  async function runImport() {
    // A aba de Itens publica somente o catálogo de Itens; as outras abas mantêm o fluxo anterior.
    if(typeof activeMinervaSection !== "undefined" && activeMinervaSection === "inventory" && window.AbyssOfficialItemImport) {
      if(!busy)await window.AbyssOfficialItemImport.run(button);
      return;
    }
    if (busy || !window.AbyssCloud?.isMinervaAdmin()) return;
    const api = window.AbyssCloud, account = api.getMinervaAccountKey();
    if (!account) return;
    const assertAccount = () => { if (window.AbyssCloud !== api || api.getMinervaAccountKey() !== account || !api.isMinervaAdmin()) throw new Error("A conta mudou. Entre novamente e confira o acervo."); };
    const setLabel = label => { button.textContent = label; };
    busy = true; button.disabled = true;
    let done = 0;
    try {
      setLabel("Conferindo acervo…");
      const plan = planOfficialContent(await api.readClassPowerImportCatalog()); assertAccount();
      const totals = summary(plan), pending = plan.filter(item => ["create","update","restore"].includes(item.action)).sort((a,b)=>priority(a)-priority(b));
      if (!pending.length) {
        await showAbyssAlert({title:totals.conflict ? "Cadastro com pendências" : "Cadastro conferido", message:`${coverageText(plan)}. ${totals.skip} dos ${seeds.length} registros já estão no formato correto. ${totals.conflict} exigem revisão manual. ${pendingText(plan)}`, trigger:button});
        return;
      }
      const changes = plan.filter(item => item.action === "update").map(item => item.seed.name).join(", ");
      const restores = plan.filter(item => item.action === "restore").map(item=>item.seed.name).join(", ");
      const confirmed = await showAbyssConfirm({title:"Publicar conteúdo oficial?", eyebrow:"Grimório de Minerva", message:`${distributionText}. ${totals.create} novos; ${totals.update} atualizações; ${totals.restore} restaurações da lixeira; ${totals.skip} já corretos; ${totals.conflict} conflitos que serão ignorados. ${restores ? "Restaurar Antecedências com o texto oficial, mantendo os IDs antigos: " + restores + ". " : ""}${changes ? "Atualizar: " + changes + ". " : ""}${conflicts(plan).join("; ")} As Antecedências faltantes terão prioridade; os 30 Poderes de Classe ficarão sem imagens. Nenhuma outra criação será removida. As versões anteriores ficam no histórico.`, confirmLabel:totals.restore ? "Restaurar e publicar" : "Publicar no Grimório", trigger:button});
      if (!confirmed) return;
      assertAccount();
      const errors = new Map();
      let attempted = 0;
      for (const item of pending) {
        assertAccount(); setLabel(`Publicando ${++attempted}/${pending.length}…`);
        try {
          const power = buildOfficialContent(item);
          if (!power || power.name !== item.seed.name || power.section !== item.seed.section || (item.seed.section==="classes" && power.classKey !== item.seed.classKey)) throw new Error("Registro inválido");
          if (item.action === "restore") {
            const head = item.archiveHead;
            await api.restoreOfficialMinervaBackground(power, {revision:head.revision, name:head.name, entryName:head.entry.name, section:head.section});
          } else {
            await api.saveMinervaAbility(power, item.existing ? item.existing.catalogVersion : "missing");
          }
          assertAccount(); done++;
        } catch (error) {
          assertAccount(); // jamais continuar com outra conta
          errors.set(item.seed.id, error?.message || "Falha na gravação");
          // Uma falha isolada (inclusive concorrência) não deve impedir as próximas criações.
          // O próximo clique recalcula o plano no servidor antes de tentar de novo.
          if (/unauthenticated|resource-exhausted/.test(String(error?.code || ""))) break;
        }
      }
      setLabel("Verificando gravação…");
      const result = planOfficialContent(await api.readClassPowerImportCatalog()); assertAccount();
      const coverage = coverageText(result);
      const remaining = result.filter(item=>item.action!=="skip");
      await api.loadGrimoire(); assertAccount();
      await showAbyssAlert({title:remaining.length ? "Publicação com pendências" : "Publicação concluída", message:`${coverage} conferidos no Firebase. ${done} registros publicados nesta operação. ${remaining.length ? "Pendentes: "+remaining.map(item=>item.seed.name+" ("+groupLabel(item.seed)+"): "+(item.reason||errors.get(item.seed.id)||"aguardando gravação")).join("; ")+". Clique novamente para retomar as gravações faltantes." : "Todos os 134 conteúdos conferidos; nenhum registro faltante."}`, trigger:button});
    } catch (error) {
      await showAbyssAlert({title:"Publicação interrompida", message:`${done} gravações concluídas antes da interrupção. ${error?.message || "Não foi possível acessar o acervo."} Você pode tentar novamente: os registros já corretos serão ignorados.`, trigger:button});
    } finally { busy = false; button.disabled = false; setLabel("Cadastrar conteúdo oficial"); accountChanged(); }
  }
  button.addEventListener("click", runImport);
  window.addEventListener("abyss:account-changed", accountChanged);
  accountChanged();
  window.AbyssOfficialContentImport = Object.freeze({planOfficialContent, buildOfficialContent});
})();
