/**
 * breadcrumb — page trail (source: breadcrumb navigation, shown from 960px).
 * One cell holding a list: one item per level, a link for each ancestor, plain text for the
 * current page (the last item, marked aria-current).
 * Decode tier: template-slotted (the authored list moves into a nav landmark).
 */

export default function decorate(block) {
  if (block.querySelector(':scope > nav')) return; // re-entrant
  const nav = document.createElement('nav');
  nav.setAttribute('aria-label', 'Breadcrumb-Navigation');
  const list = block.querySelector('ul, ol');
  if (list) {
    const items = [...list.children];
    const current = items[items.length - 1];
    if (current && !current.querySelector('a')) current.setAttribute('aria-current', 'page');
    nav.append(list);
  }
  [...block.children].forEach((row) => row.remove());
  block.append(nav);
}
