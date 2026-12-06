function readGuardItem(raw) {
  const max = clampInteger(raw?.defenseMax, 0, 999999, 0);
  const current = raw?.defenseCurrent == null ? max : clampInteger(raw.defenseCurrent, 0, max, max);
  const inUse = raw?.defenseEquipped ?? (raw?.isWeapon && raw?.equipped);
  return {defenseMax: max, defenseCurrent: current, defenseEquipped: max > 0 && Boolean(inUse)};
}

function guardPrimaryFormula(item, formula) {
  const parsed = parseDamageFormula(formula);
  if (parsed.error || !item?.isWeapon || !item.defenseMax || item.defenseCurrent !== 0) return parsed;
  const first = parsed.tokens.find(token => token.type === "dice" && token.sign > 0);
  if (!first) return parsed;
  first.count -= 1;
  const parts = parsed.tokens.filter(token => token !== first || token.count > 0).map((token, index) => {
    const prefix = token.sign < 0 ? "-" : index ? "+" : "";
    if (token.type === "dice") return prefix + token.count + "d" + token.faces;
    return prefix + (token.type === "attribute" ? token.attribute : token.value);
  });
  return parseDamageFormula(parts.join("") || "0");
}

function guardSources() {
  return inventoryItems.filter(item => item.defenseMax > 0 && getInventoryItemUnits(item) > 0);
}

function guardTotal() {
  return guardSources().reduce((sum, item) => sum + (item.defenseEquipped ? item.defenseCurrent : 0), 0);
}

(function setupGuard() {
  const byId = id => document.getElementById(id);
  const items = byId("guard-items");
  const rawDamage = byId("guard-damage");
  const improvise = byId("guard-improvised");
  const objectChoice = byId("guard-object");
  const ruling = byId("guard-ruling");
  const error = byId("guard-error");
  const panel = byId("guard-resolve").closest("article");
  let lastDisplay = "";
  let sheetEpoch;
  const button = byId("guard-resolve");
  const element = (tag, props) => Object.assign(document.createElement(tag), props);

  function wearLimit(damage, pd) {
    return Math.min(pd, Number.isInteger(damage) && damage > 0 ? Math.max(1, Math.floor(damage / 20)) : 0);
  }

  function refresh(reset = false, status = null) {
    if (sheetEpoch !== notesEpoch || reset) {
      sheetEpoch = notesEpoch;
      lastDisplay = "";
      rawDamage.value = "";
      ruling.value = "";
      byId("guard-kind").value = "other";
      error.textContent = "";
      items.replaceChildren();
      objectChoice.replaceChildren();
      panel.querySelector("details").open = false;
    }
    const sources = guardSources();
    const pd = guardTotal();
    const needed = wearLimit(rawDamage.valueAsNumber, pd);
    const available = inventoryItems.filter(item => getInventoryItemUnits(item) > 0);
    const locked = isNotebookReadOnly();
    const fingerprint = JSON.stringify([sources.map(i => [i.id,i.name,i.defenseCurrent,i.defenseMax,i.defenseEquipped]), !pd && available.map(i => [i.id,i.name]), locked]);
    if (fingerprint !== lastDisplay) {
      const previous = new Map(Array.from(items.querySelectorAll("[data-guard-wear]"), input => [input.dataset.guardWear,input.value]));
      const oldChoice = objectChoice.value;
      lastDisplay = fingerprint;
      items.replaceChildren();
      for (const item of sources) {
        const row = element("div", {className:"guard-source"});
        const useLabel = document.createElement("label");
        const equipped = element("input",{type:"checkbox",checked:item.defenseEquipped,disabled:locked});
        equipped.dataset.guardEquip = item.id;
        useLabel.append(equipped, document.createTextNode(item.name + " · " + item.defenseCurrent + "/" + item.defenseMax + " PD" + (item.defenseCurrent ? "" : " · Danificado")));
        const wearLabel = document.createElement("label");
        const wear = element("input",{type:"number",min:"0",max:String(item.defenseCurrent),step:"1",value:item.defenseEquipped ? previous.get(item.id) || "0" : "0",disabled:locked || !item.defenseEquipped || !item.defenseCurrent});
        wear.setAttribute("aria-label","Desgaste em " + item.name);
        wear.dataset.guardWear = item.id;
        wearLabel.append(document.createTextNode("Perder"),wear);
        row.append(useLabel,wearLabel);
        items.append(row);
      }
      if (!sources.length) items.append(element("p",{textContent:"Nenhum equipamento com PD no inventário."}));
      objectChoice.replaceChildren(new Option("Escolha um objeto",""),...(!pd ? available.map(i => new Option(i.name,i.id)) : []));
      if (available.some(i => i.id === oldChoice)) objectChoice.value = oldChoice;
    }
    const eligible = sources.filter(i => i.defenseEquipped && i.defenseCurrent > 0);
    if (eligible.length === 1) {
      const input = Array.from(items.querySelectorAll("[data-guard-wear]")).find(el => el.dataset.guardWear === eligible[0].id);
      if (input) input.value = String(needed);
    }
    byId("block-base-value").textContent = pd + " PD em uso";
    byId("block-value").value = pd;
    improvise.hidden = pd > 0;
    byId("guard-wear").textContent = pd ? (needed ? "Distribua " + needed + " PD de desgaste nos equipamentos em uso." : "Desgaste de 1 PD a cada 20 de dano bruto, com mínimo de 1.") : "Bloqueio improvisado · escolha o objeto e informe a redução autorizada.";
    if (status) button.dataset.unable = String(Boolean(status.flags?.noReactions || status.flags?.noCombatReactions));
    button.disabled = locked || button.dataset.unable === "true";
    button.title = button.dataset.unable === "true" ? "Uma condição impede reações de combate." : "";
    for (const control of [rawDamage,objectChoice,ruling,byId("guard-kind")]) control.disabled = locked;
  }

  rawDamage.addEventListener("input",() => { error.textContent = ""; refresh(); });
  items.addEventListener("change",event => {
    if (!event.target.matches("[data-guard-equip]") || isNotebookReadOnly()) return;
    const item = inventoryItems.find(it => it.id === event.target.dataset.guardEquip);
    if (!item) return;
    item.defenseEquipped = event.target.checked;
    refresh();
    notifySheetChanged("block-equipment");
  });
  button.addEventListener("click",() => {
    if (isNotebookReadOnly()) return;
    const damage = rawDamage.valueAsNumber;
    error.textContent = "";
    if (!rawDamage.value || !rawDamage.checkValidity() || !Number.isInteger(damage) || damage < 1) {
      error.textContent = "Informe o dano bruto do ataque."; rawDamage.focus(); return;
    }
    const pd = guardTotal();
    const sources = guardSources().filter(i=>i.defenseEquipped && i.defenseCurrent > 0);
    const assignments = new Map();
    for (const input of items.querySelectorAll("[data-guard-wear]")) {
      const item = sources.find(source=>source.id === input.dataset.guardWear);
      if (!item) continue;
      const amount = input.value === "" ? 0 : input.valueAsNumber;
      if (!Number.isInteger(amount) || amount < 0 || amount > item.defenseCurrent) {
        error.textContent = "O desgaste deve caber nos PD atuais de cada equipamento."; return;
      }
      assignments.set(item,amount);
    }
    const needed = wearLimit(damage,pd);
    if ([...assignments.values()].reduce((sum,n)=>sum+n,0) !== needed) {
      error.textContent = "Escolha onde perder " + needed + " PD."; panel.querySelector("details").open = true; return;
    }
    const object = pd ? null : inventoryItems.find(i=>i.id === objectChoice.value && getInventoryItemUnits(i)>0);
    if (!pd && (!object || !ruling.value || !ruling.checkValidity())) {
      error.textContent = "Escolha o objeto a destruir e informe a redução do bloqueio improvisado."; return;
    }
    const physical = byId("guard-kind").value === "physical";
    const context = {...getSheetStatusRollContext(),incomingAttack:true,damageType:physical ? "physical" : "other"};
    const status = summarizeStatusEffects(context);
    if (status.flags?.noReactions || status.flags?.noCombatReactions) {
      error.textContent = "Uma condição impede reações de combate."; return;
    }
    const con = pd && !status.adjustments?.blockConstitution ? rollAttributeDice("CON") : null;
    const modifiers = pd ? getActiveModifierTotal("block") : 0;
    const block = Math.max(0,pd ? pd + (con?.total || 0) + modifiers : ruling.valueAsNumber);
    const rd = getActiveProtection("pv", context);
    const protection = block + rd;
    const remaining = physical && status.flags?.physicalDamageImmune ? 0 : Math.max(0,damage-protection);
    const before = readResourceValues("pv").current;
    // Resolve the hit with the pre-wear values, then commit the player's chosen wear.
    const after = Math.max(0,before-remaining);
    getResourceInputs("pv").current.value = String(after);
    if (before > after) sheetStatusRuntime.afterDamage = true;
    if (before > after && "firstDamageThisRoundPending" in sheetStatusRuntime) sheetStatusRuntime.firstDamageThisRoundPending = false;
    const detail = [];
    if (pd) {
      const contributing = sources.map(i=>i.name + " (" + i.defenseCurrent + " PD)").join(" + ");
      detail.push(contributing + " = " + pd + " PD");
      detail.push(con ? "CON · " + con.breakdown + " = " + con.total : "Guarda comprometida · sem dado de CON");
      if (modifiers) detail.push("Modificadores de Bloqueio " + formatSigned(modifiers));
      for (const [item,amount] of assignments) if (amount) {
        item.defenseCurrent -= amount;
        detail.push(item.name + " perde " + amount + " PD" + (item.defenseCurrent ? "" : " · Danificado"));
      }
    } else {
      detail.push("Bloqueio improvisado · " + object.name + " destruído · redução " + block);
      if (getInventoryItemUnits(object) === 1) {
        if (object.modifiersActive) setCreationModifiersActive("inventory",object.id,false,{notify:false});
        inventoryItems = inventoryItems.filter(i=>i.id !== object.id);
      } else if (object.isPackage) object.packageRemaining -= 1;
      else object.quantity -= 1;
    }
    detail.push("Redução: " + block + " de Bloqueio + " + rd + " de RD = " + protection);
    detail.push((physical && status.flags?.physicalDamageImmune ? "Imunidade física" : "Dano bruto " + damage) + " · dano final " + remaining + " · PV " + before + " → " + after);
    rawDamage.value = ""; ruling.value = ""; error.textContent = "";
    items.querySelectorAll("[data-guard-wear]").forEach(input=>{input.value="0";});
    renderInventory(); renderResourceState(); updateDerivedCombatStats();
    refresh();
    notifySheetChanged("block-resolved");
    abyssRollPopup.show({ name:"Bloqueio", total:protection, calculation:detail, margin:"Redução de dano" });
  });
  window.addEventListener("abyss:sheet-changed",() => refresh());
  window.addEventListener("abyss:sheet-ready",() => refresh());
  window.addEventListener("abyss:status-sheet-rendered",event => refresh(false,event.detail?.summary));
})();
