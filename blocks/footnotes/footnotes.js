/**
 * footnotes — the page's numbered disclaimers. One row per note: [number | text].
 * Renders the footer's disclaimer list markup (ol > li > span number + div text); the footer
 * block moves this block into its disclaimer band.
 * Decode tier: reconstructive (one note per row).
 */

function el(tag, className) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  return node;
}

export default function decorate(block) {
  if (block.querySelector(':scope > ol')) return; // re-entrant
  const ol = el('ol');
  [...block.children].forEach((row) => {
    const [num, text] = [...row.children];
    const li = el('li');
    const n = el('span');
    const d = el('div');
    if (num) n.append(...num.childNodes);
    if (text) d.append(...text.childNodes);
    li.append(n, d);
    ol.append(li);
    row.remove();
  });
  block.append(ol);
}
