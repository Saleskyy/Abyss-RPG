/* Load after the sheet's skill functions and before its startup handlers. */
(() => {
  "use strict";
  const artwork = {"4":"assets/images/dice/d4.png","6":"assets/images/dice/d6.png","8":"assets/images/dice/d8.png","10":"assets/images/dice/d10.png","12":"assets/images/dice/d12.png"};

  function appendSymbol(parent, text, penalty = false) {
    const symbol = document.createElement("span");
    symbol.className = penalty ? "attribute-dice-sign is-penalty" : "attribute-dice-sign";
    symbol.textContent = text;
    parent.append(symbol);
  }

  updateAttributeDice = function updateAttributeIcons() {
    document.querySelectorAll("[data-roll-attribute]").forEach((button) => {
      const attribute = button.dataset.rollAttribute;
      const dice = getAttributeDice(attribute);
      const formula = formatAttributeDice(dice);
      const label = `Rolar dados de ${ATTRIBUTES[attribute]} (${formula})`;
      button.setAttribute("aria-label", label);
      button.title = label;
      const group = document.createElement("span");
      group.className = "attribute-dice-art";
      group.setAttribute("aria-hidden", "true");
      for (const [index, term] of dice.entries()) {
        if (term.sign < 0) appendSymbol(group, "−", true);
        else if (index) appendSymbol(group, "+");
        // An attribute can reach –999999, so compact only the longer penalties.
        const visibleCount = term.count <= 2 ? term.count : 1;
        if (visibleCount !== term.count) appendSymbol(group, `${term.count}×`);
        for (let n = 0; n < visibleCount; n++) {
          if (artwork[term.faces]) {
            const img = document.createElement("img");
            img.src = artwork[term.faces];
            img.alt = "";
            img.draggable = false;
            group.append(img);
          } else {
            appendSymbol(group, `d${term.faces}`);
          }
        }
      }
      button.replaceChildren(group);
    });
  };

  updateTrainingCapStatus = function updateSkillCount() {
    const selected = new Set(skillGrantsByKey.keys());
    for (const {row, trainingSelect} of skillFilterEntries) {
      if (getSkillTrainingDie(trainingSelect.value) > getSkillTrainingDie("leigo")) {
        selected.add(row.dataset.skillKey);
      }
    }
    const granted = skillGrantsByKey.size;
    const base = getTrainingLimit();
    const advancementSlots = getSkillAdvancementSlotTotal();
    const spentOnHigherDice = skillAdvancements.filter(entry => entry.kind === "upgrade").length;
    const cap = base === null ? null : base + Math.max(0, advancementSlots - spentOnHigherDice);
    trainingCapStatus.classList.remove("is-ready", "is-over");
    trainingCapStatus.textContent = cap === null
      ? `${selected.size} perícia${selected.size === 1 ? "" : "s"} · Escolha uma classe para calcular o limite`
      : `${selected.size} / ${cap + granted} perícias`;
    trainingCapStatus.title = cap === null ? "" : `${base} da classe + ${cap - base} de avanço + ${granted} de outras fontes`;
    trainingGrantsStatus.hidden = granted === 0;
    trainingGrantsStatus.textContent = granted ? `${granted} de outras fontes` : "";
    trainingGrantsStatus.title = "Já incluídas no contador e no limite";
  };

  // Slot loading, class changes and edits to INT all reach this entry point.
  auditTrainingLimit = updateTrainingCapStatus;

  const originalDisplay = updateSkillTrainingDisplay;
  updateSkillTrainingDisplay = function displaySkillRollDie(row) {
    originalDisplay(row);
    const input = row.querySelector("[data-training-index]");
    const skill = SKILLS[Number(row.dataset.skillIndex)];
    input.setAttribute("aria-label", `Dado de ${skill.name}`);
    const caption = input.closest("label")?.querySelector(".control-caption");
    if (caption) caption.textContent = "Dado da perícia";
    for (const option of input.options) {
      if (TRAINING[option.value]) option.textContent = `d${getSkillTrainingDie(option.value)}`;
    }
    const grant = skillGrantsByKey.get(row.dataset.skillKey);
    const source = row.querySelector("[data-skill-grant-source]");
    if (grant && source) {
      const names = [...grant.sources].map(label => {
        for (const tier of Object.values(TRAINING)) {
          const suffix = ` (${tier.label})`;
          if (label.endsWith(suffix)) return label.slice(0, -suffix.length);
        }
        return label;
      });
      source.textContent = `Concedido por ${[...new Set(names)].join(" · ")} (d${getSkillTrainingDie(grant.training)})`;
    }
  };

  const originalGrantRow = createAbilitySkillGrantRow;
  createAbilitySkillGrantRow = function createGrantWithDie(grant) {
    const row = originalGrantRow(grant);
    const input = row.querySelector("[data-skill-grant-training]");
    input.closest("label").querySelector("span").textContent = "Dado concedido";
    for (const option of input.options) {
      option.textContent = `d${getSkillTrainingDie(option.value)}`;
    }
    return row;
  };
})();

function applyIndividualSkillDie(select) {
  const row = select.closest(".skill-row");
  const key = row.dataset.skillKey;
  const previous = select.dataset.previousTraining || "leigo";
  const grant = skillGrantsByKey.get(key)?.training;
  const before = Math.max(getSkillTrainingDie(previous), getSkillTrainingDie(grant));
  const next = getEffectiveSkillTraining(row);
  const after = getSkillTrainingDie(next);
  if (after < before) {
    releaseSkillAdvancementsOnDowngrade(key, next);
  } else if (after > before && getCharacterLevel() >= 6) {
    const base = getTrainingLimit();
    const needsGain = before === getSkillTrainingDie("leigo") && base !== null &&
      getTrainedSkillEntries().length > base + getSkillAdvancementGainKeys().size;
    if (needsGain && !hasSkillAdvancement(key, "gain") && getSkillAdvancementSlotsRemaining() > 0) {
      skillAdvancements.push({ skillKey: key, kind: "gain" });
    }
    if (next === "treinado" && !hasSkillAdvancement(key, "upgrade") && getSkillAdvancementSlotsRemaining() > 0) {
      skillAdvancements.push({ skillKey: key, kind: "upgrade" });
    }
  }
  select.dataset.previousTraining = select.value;
  updateSkillTrainingDisplay(row);
  filterSkills();
  updateTrainingCapStatus();
  updateDerivedCombatStats();
}
