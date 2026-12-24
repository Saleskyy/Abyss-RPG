/* Dice tokens are presentation-only: underlying text, formulas and stored data stay unchanged. */
function createAbyssDiceIcon(faces, originalToken = `d${faces}`, displayValue = faces) {
  const icon = document.createElement("span");
  icon.className = `abyss-die abyss-die-${faces}`;
  icon.title = `d${faces}`;
  if (originalToken !== null) {
    const original = document.createElement("span");
    original.className = "abyss-die-original";
    original.textContent = originalToken;
    icon.append(original);
  }
  const shape = document.createElement("span");
  shape.className = "abyss-die-shape";
  shape.dataset.face = displayValue === null ? "" : String(displayValue);
  shape.setAttribute("aria-hidden", "true");
  icon.append(shape);
  return icon;
}

(() => {
  // Accept both :d6: and d6, including the dice component of formulas such as 2d6.
  const pattern = /(?<![\p{L}_])(?::d(100|4|6|8|10|12|20):|d(100|4|6|8|10|12|20))(?![\p{L}\d_])/giu;
  const excluded = "script,style,textarea,input,select,option,pre,code,[contenteditable]:not([contenteditable='false']),.abyss-die,[data-no-dice-icons]";
  function renderText(node) {
    if (!node.parentElement || node.parentElement.closest(excluded)) return;
    // Ignore text serving as hidden sizing clones; their original measurements must remain accurate.
    if (node.parentElement.closest(".identity-width-sizer,.sr-only")) return;
    const original = node.nodeValue;
    const matches = [...original.matchAll(pattern)];
    if (!matches.length) return;
    const fragment = document.createDocumentFragment();
    let last = 0;
    for (const match of matches) {
      fragment.append(document.createTextNode(original.slice(last, match.index)), createAbyssDiceIcon(Number(match[1] || match[2]), match[0]));
      last = match.index + match[0].length;
    }
    fragment.append(document.createTextNode(original.slice(last)));
    node.replaceWith(fragment);
  }
  function scan(root) {
    if (root.nodeType === Node.TEXT_NODE) { renderText(root); return; }
    if (root.nodeType !== Node.ELEMENT_NODE || root.closest(excluded)) return;
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    const nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);
    nodes.forEach(renderText);
  }
  // New and updated descriptions, ability cards, notifications and roll receipts use the same notation.
  const observer = new MutationObserver(records => {
    const pending = new Set();
    for (const record of records) {
      if (record.type === "characterData") pending.add(record.target);
      else for (const node of record.addedNodes) pending.add(node);
    }
    for (const node of pending) if (node.isConnected) scan(node);
  });
  function init() { scan(document.body); observer.observe(document.body, {subtree:true, childList:true, characterData:true}); }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init, { once: true });
  else init();
})();
