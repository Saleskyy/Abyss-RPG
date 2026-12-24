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

  let activeClose = null;
  function show({ name, margin, zone, total, calculation = [], color, compactCalculation = false, outcomeKey }) {
    if (total == null || total === "") return;
    if (activeClose) activeClose(false);
    feed.replaceChildren();
    const card = document.createElement("article");
    card.className = "abyss-roll-popup abyss-roll-folio";
    if (outcomeKey === "critical" || ["Sucesso Crítico","Sucesso Extremo (Crítico)"].includes(margin)) card.classList.add("abyss-critical-roll");
    card.setAttribute("aria-label", name || "Rolagem");
    if (validColor(color)) card.style.setProperty("--roll-ink", color);
    applyInk(addText(card, "h3", "abyss-roll-title", name || "Rolagem"), color);
    const outcome = [margin, zone].filter(Boolean).join(" · ");
    if (outcome) addText(card, "p", "abyss-roll-outcome", outcome);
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
  return { show, validColor, applyInk, setDamageColors, readDamageColors, modifierLines };
})();
