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

/* Presentation-only #text# markers, preserving raw textContent for copies and storage. */
function splitAbyssHighlightText(value) {
  const text = String(value);
  const segments = [];
  const pattern = /(?<![#\\])#(?![#\s])([^#\r\n]*?[^\s#])(?<!\\)#(?!#)/gu;
  let last = 0;
  for (const match of text.matchAll(pattern)) {
    const prefix = text.slice(0, match.index).match(/[^\s]*$/u)?.[0] || "";
    // A URL fragment is ordinary text, even if another hash follows it.
    if (/^(?:(?:https?|ftp):\/\/|www\.)/i.test(prefix)) continue;
    if (match.index > last) segments.push({ text: text.slice(last, match.index), highlighted: false });
    segments.push({ text: match[1], highlighted: true });
    last = match.index + match[0].length;
  }
  if (last < text.length) segments.push({ text: text.slice(last), highlighted: false });
  return segments;
}

(() => {
  // Accept both :d6: and d6, including the dice component of formulas such as 2d6.
  const pattern = /(?<![\p{L}_])(?::d(100|4|6|8|10|12|20):|d(100|4|6|8|10|12|20))(?![\p{L}\d_])/giu;
  const excluded = "script,style,textarea,input,select,option,pre,code,[contenteditable]:not([contenteditable='false']),.abyss-die,.abyss-highlight-marker,[data-no-dice-icons]";
  function appendDiceText(parent, original) {
    const matches = [...original.matchAll(pattern)];
    let last = 0;
    for (const match of matches) {
      parent.append(document.createTextNode(original.slice(last, match.index)), createAbyssDiceIcon(Number(match[1] || match[2]), match[0]));
      last = match.index + match[0].length;
    }
    parent.append(document.createTextNode(original.slice(last)));
    return matches.length > 0;
  }
  function marker() {
    const span = document.createElement("span");
    span.className = "abyss-highlight-marker";
    span.setAttribute("aria-hidden", "true");
    span.textContent = "#";
    return span;
  }
  function renderText(node) {
    if (!node.parentElement || node.parentElement.closest(excluded)) return;
    // Ignore text serving as hidden sizing clones; their original measurements must remain accurate.
    if (node.parentElement.closest(".identity-width-sizer,.sr-only")) return;
    const original = node.nodeValue;
    if (!original || (!original.includes("#") && original.search(pattern) < 0)) return;
    const alreadyParsed = node.parentElement.closest(".abyss-highlight,[data-abyss-highlight-parsed],[data-no-highlight]");
    const segments = alreadyParsed ? [{ text: original, highlighted: false }] : splitAbyssHighlightText(original);
    const fragment = document.createDocumentFragment();
    let changed = false;
    for (const segment of segments) {
      if (segment.highlighted) {
        const span = document.createElement("span");
        span.className = "abyss-highlight";
        span.append(marker());
        appendDiceText(span, segment.text);
        span.append(marker());
        fragment.append(span);
        changed = true;
      } else {
        changed = appendDiceText(fragment, segment.text) || changed;
      }
    }
    if (!changed) return;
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
