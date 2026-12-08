/**
 * steps — numbered step-by-step list (source: step-by-step section, order confirmation).
 * One row per step: [number | title paragraph or heading, copy paragraphs].
 * The number sits in a tile on the left, the title and copy on the right; a rule joins the tiles.
 * Decode tier: reconstructive (repeat group = one step per row).
 */

function el(tag, className) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  return node;
}

export default function decorate(block) {
  if (block.querySelector(':scope > ol.steps-list')) return; // re-entrant
  const list = el('ol', 'steps-list');
  [...block.children].forEach((row) => {
    const cells = [...row.children];
    const item = el('li', 'steps-item');
    const num = el('div', 'steps-num');
    const body = el('div', 'steps-body');
    if (cells.length > 1) {
      num.append(...cells[0].childNodes);
      cells.slice(1).forEach((c) => body.append(...c.childNodes));
    } else if (cells[0]) {
      body.append(...cells[0].childNodes);
    }
    item.append(num, body);
    list.append(item);
    row.remove();
  });
  block.append(list);
}
