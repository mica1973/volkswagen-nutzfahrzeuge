/**
 * table — data table (source: richtext table, cookie list).
 * One row per table row, one cell per column; the first row is the header row.
 * Cells keep their authored paragraphs (moved into th / td). Narrow viewports scroll the table
 * sideways with ~153px columns, as the source does (it pages them; here the wrap scrolls).
 * Decode tier: reconstructive (repeat group = one table row per block row).
 */

function el(tag, className, attrs = {}) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  Object.entries(attrs).forEach(([k, v]) => node.setAttribute(k, v));
  return node;
}

export default function decorate(block) {
  if (block.querySelector(':scope > .table-wrap')) return; // re-entrant
  const wrap = el('div', 'table-wrap');
  const table = el('table');
  const thead = el('thead');
  const tbody = el('tbody');
  [...block.children].forEach((row, i) => {
    const tr = el('tr');
    [...row.children].forEach((cell) => {
      const c = el(i === 0 ? 'th' : 'td', '', i === 0 ? { scope: 'col' } : {});
      c.append(...cell.childNodes);
      tr.append(c);
    });
    (i === 0 ? thead : tbody).append(tr);
    row.remove();
  });
  // column count drives the narrow-viewport min-width (source: the table scrolls sideways at 360)
  table.style.setProperty('--cols', thead.querySelector('tr')?.children.length || 1);
  table.append(thead, tbody);
  wrap.append(table);
  block.append(wrap);
}
