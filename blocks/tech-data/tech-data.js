/**
 * tech-data — model key figures under the program stage (source car technical data strip).
 * Rows, classified by content:
 * - [label | value with a <strong> figure] — price ("Preis ab" | "<strong>31.511,20</strong> €…");
 * - [label | value] — key figure card (horizontally scrolling row);
 * - [link paragraph] — the technical data button (em = ghost button);
 * - [list of links] — breadcrumb (last item = current page), shown from 560px.
 * Decode tier: template-slotted (authored nodes are moved into empty slot wrappers).
 */

function el(tag, className, attrs = {}) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  Object.entries(attrs).forEach(([k, v]) => node.setAttribute(k, v));
  return node;
}

export default function decorate(block) {
  if (block.querySelector(':scope > .tech-data-grid')) return; // re-entrant
  const grid = el('div', 'tech-data-grid');
  const price = el('ul', 'tech-data-price');
  const list = el('ul', 'tech-data-list');
  const btn = el('div', 'tech-data-btn');
  const crumbs = el('nav', 'tech-data-crumbs', { 'aria-label': 'Breadcrumb-Navigation' });
  [...block.children].forEach((row) => {
    const cells = [...row.children];
    if (cells.length > 1) {
      const li = el('li');
      const label = el('div', 'tech-data-label');
      const value = el('div', 'tech-data-value');
      label.append(...cells[0].childNodes);
      value.append(...cells[1].childNodes);
      li.append(label, value);
      (value.querySelector('strong') && !list.children.length
        ? price : list).append(li);
    } else if (cells[0] && cells[0].querySelector('ul, ol')) {
      crumbs.append(...cells[0].childNodes);
    } else if (cells[0]) {
      btn.append(...cells[0].childNodes);
    }
    row.remove();
  });
  if (price.children.length) grid.append(price);
  if (list.children.length) {
    list.setAttribute('data-testid', 'technical-data');
    grid.append(list);
  }
  if (btn.children.length) grid.append(btn);
  block.append(grid);
  if (crumbs.children.length) block.append(crumbs);
}
