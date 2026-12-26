/* Os números chegam prontos do motor da ficha. Exibir ou fechar um resultado nunca lança os dados. */
const abyssRollPopup = (() => {
  const feed = document.createElement("section");
  feed.className = "abyss-roll-feed";
  feed.setAttribute("aria-label", "Resultados de rolagem");
  feed.setAttribute("aria-live", "polite");
  feed.setAttribute("aria-relevant", "additions");
  document.body.append(feed);

  function addText(parent, tag, className, value) {
    const element = document.createElement(tag);
    element.className = className;
    element.textContent = String(value);
    parent.append(element);
    return element;
  }

  function validColor(value) {
    return typeof value === "string" && /^#[0-9a-f]{6}$/i.test(value) ? value : "";
  }

  function applyInk(element, color) {
    if (!validColor(color)) return;
    const rgb = color.slice(1).match(/../g).map(pair => {
      const channel = parseInt(pair, 16) / 255;
      return channel <= .04045 ? channel / 12.92 : ((channel + .055) / 1.055) ** 2.4;
    });
    const luminance = .2126 * rgb[0] + .7152 * rgb[1] + .0722 * rgb[2];
    element.style.color = color;
    if (luminance < .23) element.classList.add("abyss-dark-ink");
  }

  const damageFields = {
    ability: ["ability-damage", "ability-additional-damage", "ability-critical-bonus"],
    item: ["item-primary-damage", "item-additional-damage", "item-critical-bonus"],
  };
  const damageColors = [
    ["primaryColor", "dano principal"],
    ["additionalColor", "dano adicional"],
    ["criticalColor", "dano crítico"],
  ];
  for (const ids of Object.values(damageFields)) {
    ids.forEach((id, index) => {
      const field = document.getElementById(id).closest("label");
      const pair = document.createElement("div");
      pair.className = "abyss-damage-fields";
      field.before(pair);
      pair.append(field);
      const label = document.createElement("label");
      label.className = "builder-field roll-color-field";
      addText(label, "span", "", "Cor");
      const picker = document.createElement("input");
      picker.type = "color";
      picker.id = id + "-color";
      picker.setAttribute("aria-label", "Cor do " + damageColors[index][1]);
      label.append(picker);
      pair.append(label);
    });
  }

  function setDamageColors(prefix, profile) {
    damageFields[prefix].forEach((id, index) => {
      document.getElementById(id + "-color").value = validColor(profile[damageColors[index][0]]) || "#edd9ac";
    });
  }

  function readDamageColors(prefix) {
    return Object.fromEntries(damageFields[prefix].map((id, index) => [
      damageColors[index][0], document.getElementById(id + "-color").value,
    ]));
  }

  function modifierLines(result) {
    return result.breakdown.map((text, index) => result.contributions?.[index]?.text === text
      ? result.contributions[index] : text);
  }

  function normalizeRollLabel(value) {
    return String(value ?? "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();
  }

  function getGradeKey(key, label) {
    const aliases = {
      "critical-failure": "critical-failure", criticalfailure: "critical-failure", "falha critica": "critical-failure",
      failure: "failure", falha: "failure", partial: "partial", "sucesso parcial": "partial",
      normal: "normal", "sucesso normal": "normal", good: "good", "sucesso bom": "good",
      extreme: "extreme", "sucesso extremo": "extreme", critical: "critical", "extreme-critical": "critical",
      extremecritical: "critical", "sucesso critico": "critical", "sucesso extremo (critico)": "critical", "sucesso extremo (20)": "critical",
    };
    const k = normalizeRollLabel(key), l = normalizeRollLabel(label);
    return Object.hasOwn(aliases, k) ? aliases[k] : Object.hasOwn(aliases, l) ? aliases[l] : "";
  }

  function getZoneKey(value) {
    const key = normalizeRollLabel(value).replace(/^zona\s+/, "");
    const zones = { easy: "easy", facil: "easy", medium: "medium", normal: "medium", hard: "hard", dificil: "hard" };
    return Object.hasOwn(zones, key) ? zones[key] : "";
  }

  let activeClose = null;
  function show({ name, margin, zone, total, calculation = [], color, compactCalculation = false, outcomeKey }) {
    if (total == null || total === "") return;
    if (activeClose) activeClose(false);
    feed.replaceChildren();
    const card = document.createElement("article");
    card.className = "abyss-roll-popup abyss-roll-folio";
    const gradeKey = getGradeKey(outcomeKey, margin);
    const zoneKey = getZoneKey(zone);
    if (gradeKey === "critical") card.classList.add("abyss-critical-roll");
    card.setAttribute("aria-label", name || "Rolagem");
    if (validColor(color)) card.style.setProperty("--roll-ink", color);
    applyInk(addText(card, "h3", "abyss-roll-title", name || "Rolagem"), color);
    if (margin || zone) {
      const outcome = document.createElement("p");
      outcome.className = "abyss-roll-outcome";
      if (margin) {
        const grade = addText(outcome, "span", gradeKey ? "abyss-roll-grade" : "abyss-roll-caption", margin);
        if (gradeKey) grade.dataset.grade = gradeKey;
      }
      if (zone) {
        if (margin) {
          const separator = addText(outcome, "span", "abyss-roll-separator", "·");
          separator.setAttribute("aria-hidden", "true");
        }
        const difficulty = addText(outcome, "span", zoneKey ? "abyss-roll-zone" : "abyss-roll-caption", zone);
        if (zoneKey) difficulty.dataset.zone = zoneKey;
      }
      if (gradeKey) outcome.classList.add("has-grade");
      card.append(outcome);
    }
    const result = addText(card, "strong", "abyss-roll-total", total);
    applyInk(result, color);
    result.setAttribute("aria-label", "Total " + total);
    const lines = (Array.isArray(calculation) ? calculation : [calculation])
      .filter(value => value != null && String(value).trim() !== "");
    if (lines.length) {
      const details = document.createElement("div");
      details.className = "abyss-roll-calculation";
      if (compactCalculation) details.classList.add("abyss-roll-calculation-compact");
      details.setAttribute("aria-label", "Cálculo da rolagem");
      lines.forEach(line => {
        if (typeof line === "object") applyInk(addText(details, "p", "", line.text), line.color);
        else addText(details, "p", "", line);
      });
      card.append(details);
    }
    const dismiss = addText(card, "button", "abyss-roll-close", "×");
    dismiss.type = "button";
    dismiss.setAttribute("aria-label", "Fechar resultado de " + (name || "rolagem"));
    const trigger = document.activeElement;
    let timer;
    function cancelTimer() { window.clearTimeout(timer); }
    function close(restoreFocus = true) {
      cancelTimer();
      const hadFocus = card.contains(document.activeElement);
      card.remove();
      if(activeClose===close) activeClose=null;
      if (restoreFocus && hadFocus && trigger?.isConnected) trigger.focus({ preventScroll: true });
    }
    function startTimer() {
      cancelTimer();
      if (!card.matches(":hover, :focus-within")) timer = window.setTimeout(close, 24000);
    }
    dismiss.addEventListener("click", close);
    card.addEventListener("pointerenter", cancelTimer);
    card.addEventListener("pointerleave", startTimer);
    card.addEventListener("focusin", cancelTimer);
    card.addEventListener("focusout", () => queueMicrotask(startTimer));
    activeClose=close;
    feed.append(card);
    feed.scrollTop = feed.scrollHeight;
    startTimer();
  }
  return { show, validColor, applyInk, setDamageColors, readDamageColors, modifierLines, getGradeKey, getZoneKey };
})();
