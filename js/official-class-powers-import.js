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
    if (!entry || entry.name !== seed.name || entry.section !== seed.section || (seed.section === "classes" && entry.classKey !== seed.classKey) || (seed.origin !== undefined && entry.origin !== seed.origin) || entry.shopListed || (seed.icon && !hasMedia(entry))) return false;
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
      if (sameName.length) return {seed, action:"conflict", reason:"Nome já utilizado em outra categoria ou Classe; não será alterado"};
      if (archive.some(entry => entry.deleted && (entry.id === seed.id || (entry.kind !== "item" && titleKey(entry.name) === titleKey(seed.name))))) return {seed, action:"conflict", reason:"Registro correspondente na lixeira; revise antes de restaurar"};
      return {seed, action:"create"};
    });
  }
  function buildOfficialContent(item, media) {
    const {seed, existing} = item;
    return sanitizeAbility({
      ...(existing || {}), id:existing?.id || seed.id, section:seed.section, classKey:seed.section==="classes"?seed.classKey:"",
      name:seed.name, description:seed.description, descriptionHtml:seed.descriptionHtml,
      origin:seed.origin ?? existing?.origin ?? "", shopListed:false, shopPrice:0, initialVertente:false, vertenteKey:"", formationGrant:false,
      ...(media ? {mediaUrl:media.url, mediaRefId:media.refId, mediaOwner:"minerva"} : {}),
    });
  }
  async function iconFile(seed) {
    const canvas = document.createElement("canvas"); canvas.width = canvas.height = 128;
    const context = canvas.getContext("2d");
    if (!context) throw new Error("Não foi possível preparar o ícone de " + seed.name + ".");
    context.clearRect(0, 0, 128, 128);
    context.font = '88px "Segoe UI Emoji", "Apple Color Emoji", "Noto Color Emoji", sans-serif';
    context.textAlign = "center"; context.textBaseline = "middle";
    context.fillText(seed.icon, 64, 65, 112);
    const blob = await new Promise(resolve => canvas.toBlob(resolve, "image/png"));
    if (!blob || !blob.size) throw new Error("Não foi possível gerar o ícone de " + seed.name + ".");
    return new File([blob], seed.id + ".png", {type:"image/png"});
  }
  const button = document.getElementById("minerva-import-class-powers");
  let busy = false;
  const summary = plan => Object.fromEntries(["create", "update", "skip", "conflict"].map(action => [action, plan.filter(item => item.action === action).length]));
  const conflicts = plan => plan.filter(item => item.action === "conflict").map(item => item.seed.name + ": " + item.reason);
  function accountChanged() { button.hidden = !window.AbyssCloud?.isMinervaAdmin(); }
  async function runImport() {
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
      const totals = summary(plan), pending = plan.filter(item => item.action === "create" || item.action === "update");
      if (!pending.length) {
        await showAbyssAlert({title:"Cadastro conferido", message:`${totals.skip} dos ${seeds.length} registros já estão no formato correto. ${totals.conflict} exigem revisão manual. ${conflicts(plan).join("; ")}`, trigger:button});
        return;
      }
      const changes = plan.filter(item => item.action === "update").map(item => item.seed.name).join(", ");
      const confirmed = await showAbyssConfirm({title:"Publicar conteúdo oficial?", eyebrow:"Grimório de Minerva", message:`${distributionText}. ${totals.create} novos; ${totals.update} atualizações; ${totals.skip} já corretos; ${totals.conflict} conflitos que serão ignorados. ${changes ? "Atualizar: " + changes + ". " : ""}${conflicts(plan).join("; ")} Nenhum outro conteúdo será removido. As versões anteriores ficam no histórico.`, confirmLabel:"Publicar no Grimório", trigger:button});
      if (!confirmed) return;
      assertAccount();
      for (const item of pending) {
        assertAccount(); setLabel(`Publicando ${done + 1}/${pending.length}…`);
        let media;
        if (item.seed.icon && !hasMedia(item.existing)) {
          const file = await iconFile(item.seed); assertAccount();
          media = await api.uploadAbilityMedia({scope:"minerva", abilityId:item.existing?.id || item.seed.id, file}); assertAccount();
        }
        const power = buildOfficialContent(item, media);
        if (!power || power.name !== item.seed.name || power.section !== item.seed.section || (item.seed.section==="classes" && power.classKey !== item.seed.classKey)) throw new Error("Registro inválido: " + item.seed.name);
        await api.saveMinervaAbility(power, item.existing ? item.existing.catalogVersion : "missing");
        assertAccount(); done++;
      }
      setLabel("Verificando gravação…");
      const result = planOfficialContent(await api.readClassPowerImportCatalog()); assertAccount();
      const coverage = distribution.map(({label,total})=>result.filter(item=>groupLabel(item.seed)===label&&item.action==="skip").length+"/"+total+" "+label).join("; ");
      await api.loadGrimoire(); assertAccount();
      await showAbyssAlert({title:"Publicação conferida", message:`${coverage} conferidos no Firebase. ${done} registros publicados nesta operação. ${conflicts(result).join("; ") || "Nenhum conflito de nome foi detectado."}`, trigger:button});
    } catch (error) {
      await showAbyssAlert({title:"Publicação interrompida", message:`${done} gravações concluídas antes da interrupção. ${error?.message || "Não foi possível acessar o acervo."} Você pode tentar novamente: os registros já corretos serão ignorados.`, trigger:button});
    } finally { busy = false; button.disabled = false; setLabel("Cadastrar conteúdo oficial"); accountChanged(); }
  }
  button.addEventListener("click", runImport);
  window.addEventListener("abyss:account-changed", accountChanged);
  accountChanged();
  window.AbyssOfficialContentImport = Object.freeze({planOfficialContent, buildOfficialContent});
})();
