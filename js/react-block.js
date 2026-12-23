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

function guardModifierPool() {
  const bonus = getActiveModifierTotal("pd");
  const max = Math.max(0, bonus);
  return { max, current: Math.max(0, max - guardModifierWear), penalty: Math.min(0, bonus) };
}

function guardTotal(maximum = false) {
  const pool = guardModifierPool();
  return Math.max(0, guardSources().reduce((sum, item) => sum + (item.defenseEquipped ? (maximum ? item.defenseMax : item.defenseCurrent) : 0), 0)
    + (maximum ? pool.max : pool.current) + pool.penalty);
}

// Adjust the current pool without changing any item's maximum or modifier formula.
function setGuardCurrent(desired) {
  const old = guardTotal();
  const target = clampInteger(desired, 0, guardTotal(true), old);
  const pool = guardModifierPool();
  // Negative modifiers may hide part of the current equipment pool at zero.
  // Restore enough underlying PD to actually reach the requested visible value.
  const rawCurrent = guardSources().reduce((sum, item) => sum + (item.defenseEquipped ? item.defenseCurrent : 0), 0) + pool.current + pool.penalty;
  let delta = target === old ? 0 : target - rawCurrent;
  for (const item of guardSources().filter(i => i.defenseEquipped)) {
    if (!delta) break;
    const change = delta > 0 ? Math.min(delta, item.defenseMax - item.defenseCurrent) : -Math.min(-delta, item.defenseCurrent);
    item.defenseCurrent += change;
    delta -= change;
  }
  if (delta) guardModifierWear = Math.max(0, Math.min(pool.max, pool.max - pool.current - delta));
  return guardTotal();
}

// One segment per PD for smaller pools; group larger pools without losing precision.
function guardMeterFills(current, max) {
  const count = Math.max(1, Math.min(24, max));
  const filled = max > 0 ? Math.max(0, Math.min(count, current / max * count)) : 0;
  return Array.from({length: count}, (_, index) => Math.max(0, Math.min(1, filled - index)) * 100);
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
  const pdRange = byId("guard-pd-range");
  const pdSegments = byId("guard-pd-segments");
  const pdCurrent = byId("guard-pd-current");
  const rdToggle = byId("guard-use-rd");
  const bonusId = "modifier-pd";
  function paintMeter(current, max) {
    const fills = guardMeterFills(current, max);
    if (pdSegments.children.length !== fills.length) {
      pdSegments.replaceChildren(...fills.map(() => {
        const segment = document.createElement("span");
        segment.className = "guard-pd-segment";
        return segment;
      }));
    }
    pdSegments.style.setProperty("--pd-segment-count", fills.length);
    fills.forEach((fill, index) => pdSegments.children[index].style.setProperty("--pd-segment-fill", `${fill}%`));
    pdRange.setAttribute("aria-valuetext", `${current} de ${max} PD`);
    byId("block-base-value").textContent = `${current} / ${max} PD`;
    byId("guard-pd-max").textContent = `Máx. ${max}`;
    if (document.activeElement !== pdCurrent) pdCurrent.value = String(current);
  }
  function updatePool(value) {
    if (isNotebookReadOnly() || !Number.isFinite(value)) { refresh(); return; }
    setGuardCurrent(value);
    renderInventory(); renderResourceState(); updateDerivedCombatStats();
    refresh(); notifySheetChanged("block-pd-adjustment");
  }
  pdRange.addEventListener("input", () => paintMeter(pdRange.valueAsNumber, guardTotal(true)));
  pdRange.addEventListener("change", () => updatePool(pdRange.valueAsNumber));
  pdCurrent.addEventListener("change", () => updatePool(pdCurrent.valueAsNumber));
  pdCurrent.addEventListener("blur", () => { pdCurrent.value = String(guardTotal()); });
  byId("guard-pd-minus").addEventListener("click", () => updatePool(guardTotal() - 1));
  byId("guard-pd-plus").addEventListener("click", () => updatePool(guardTotal() + 1));
  rdToggle.addEventListener("change", () => refresh());
  byId("guard-kind").addEventListener("change", () => refresh());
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
      rdToggle.checked = true;
      error.textContent = "";
      items.replaceChildren();
      objectChoice.replaceChildren();
      panel.querySelector("details").open = false;
    }
    const sources = guardSources();
    const pd = guardTotal();
    const maxPD = guardTotal(true);
    const bonus = guardModifierPool();
    const needed = wearLimit(rawDamage.valueAsNumber, pd);
    const available = inventoryItems.filter(item => getInventoryItemUnits(item) > 0);
    const locked = isNotebookReadOnly();
    const fingerprint = JSON.stringify([sources.map(i => [i.id,i.name,i.defenseCurrent,i.defenseMax,i.defenseEquipped]), !pd && available.map(i => [i.id,i.name]), locked, bonus]);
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
      if (bonus.max) {
        const row = element("div", {className:"guard-source guard-modifier-source"});
        const label = element("span", {textContent:`Poderes e modificadores · ${bonus.current}/${bonus.max} PD`});
        const wearLabel = document.createElement("label");
        const wear = element("input",{type:"number",min:"0",max:String(bonus.current),step:"1",value:previous.get(bonusId) || "0",disabled:locked || !bonus.current});
        wear.setAttribute("aria-label", "Desgaste nos PD de modificadores");
        wear.dataset.guardWear = bonusId;
        wearLabel.append(document.createTextNode("Perder"),wear);
        row.append(label,wearLabel); items.append(row);
      }
      if (!sources.length && !bonus.max) items.append(element("p",{textContent:"Nenhum equipamento com PD no inventário."}));
      objectChoice.replaceChildren(new Option("Escolha um objeto",""),...(!pd ? available.map(i => new Option(i.name,i.id)) : []));
      if (available.some(i => i.id === oldChoice)) objectChoice.value = oldChoice;
    }
    const eligible = sources.filter(i => i.defenseEquipped && i.defenseCurrent > 0);
    const eligibleIds = eligible.map(i => i.id);
    if (bonus.current > 0) eligibleIds.push(bonusId);
    if (eligibleIds.length === 1) {
      const input = Array.from(items.querySelectorAll("[data-guard-wear]")).find(el => el.dataset.guardWear === eligibleIds[0]);
      if (input) input.value = String(needed);
    }
    pdRange.max = pdCurrent.max = String(maxPD);
    pdRange.value = String(pd);
    paintMeter(pd, maxPD);
    pdRange.disabled = pdCurrent.disabled = locked || maxPD === 0;
    byId("guard-pd-minus").disabled = locked || pd <= 0;
    byId("guard-pd-plus").disabled = locked || pd >= maxPD;
    rdToggle.disabled = locked;
    const rd = getActiveProtection("pv", { ...getSheetStatusRollContext(), incomingAttack:true, damageType: byId("guard-kind").value });
    byId("guard-rd-preview").textContent = `(${rdToggle.checked ? rd : 0} RD)`;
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
    const bonus = guardModifierPool();
    let bonusWear = 0;
    for (const input of items.querySelectorAll("[data-guard-wear]")) {
      if (input.dataset.guardWear === bonusId) {
        bonusWear = input.value === "" ? 0 : input.valueAsNumber;
        if (!Number.isInteger(bonusWear) || bonusWear < 0 || bonusWear > bonus.current) {
          error.textContent = "O desgaste deve caber nos PD dos modificadores."; return;
        }
        continue;
      }
      const item = sources.find(source=>source.id === input.dataset.guardWear);
      if (!item) continue;
      const amount = input.value === "" ? 0 : input.valueAsNumber;
      if (!Number.isInteger(amount) || amount < 0 || amount > item.defenseCurrent) {
        error.textContent = "O desgaste deve caber nos PD atuais de cada equipamento."; return;
      }
      assignments.set(item,amount);
    }
    const needed = wearLimit(damage,pd);
    if ([...assignments.values()].reduce((sum,n)=>sum+n,bonusWear) !== needed) {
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
    const rd = rdToggle.checked ? getActiveProtection("pv", context) : 0;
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
      const contributions = sources.map(i=>i.name + " (" + i.defenseCurrent + " PD)");
      if (bonus.current) contributions.push(`Modificadores (${bonus.current} PD)`);
      if (bonus.penalty) contributions.push(`Penalidade (${bonus.penalty} PD)`);
      const contributing = contributions.join(" + ");
      detail.push(contributing + " = " + pd + " PD");
      detail.push(con ? "CON · " + con.breakdown + " = " + con.total : "Guarda comprometida · sem dado de CON");
      if (modifiers) detail.push("Modificadores de Bloqueio " + formatSigned(modifiers));
      if (bonusWear) {
        guardModifierWear = bonus.max - bonus.current + bonusWear;
        detail.push(`Poderes e modificadores perdem ${bonusWear} PD`);
      }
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
    detail.unshift(
      physical && status.flags?.physicalDamageImmune
        ? `Dano bruto ${damage} · imunidade física → 0`
        : `Dano bruto ${damage} − ${protection} de redução → ${remaining}`,
      `Redução: ${block} de Bloqueio + ${rd} de RD = ${protection}`
    );
    detail.push(`PV ${before} → ${after}`);
    rawDamage.value = ""; ruling.value = ""; error.textContent = "";
    items.querySelectorAll("[data-guard-wear]").forEach(input=>{input.value="0";});
    renderInventory(); renderResourceState(); updateDerivedCombatStats();
    refresh();
    notifySheetChanged("block-resolved");
    abyssRollPopup.show({ name:"Bloqueio", total:remaining, calculation:detail, margin:"Dano recebido", compactCalculation:true });
  });
  window.addEventListener("abyss:sheet-changed",() => refresh());
  window.addEventListener("abyss:sheet-ready",() => refresh());
  window.addEventListener("abyss:status-sheet-rendered",event => refresh(false,event.detail?.summary));
})();
