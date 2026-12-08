/**
 * accordion — expandable items.
 * Default / `media`: one row per item [title | (picture + disclaimer paragraphs) | body].
 *   One item open at a time (first open); with `media` the open item's picture sits sticky in
 *   the left half on wide screens (source: highlight feature).
 * `teasers`: one row per item [picture (+ disclaimer paragraphs) | heading | body] — the
 *   expand-collapse teaser grid: body previewed under a fade, a round button expands it.
 * `faq` (look `flat`: article rows without item padding, turning chevron): one row per question
 *   [question heading | answer]. Single-open list; the first four
 *   rows show, a "Mehr anzeigen (n)" control reveals the rest (source: accordion section).
 * Decode tier: reconstructive (repeat group = one item per row).
 */

const SVG_CHEVRON = '<svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true" fill="currentColor"><path d="M12 18.999c-.45 0-.873-.178-1.189-.5L1.025 8.502l.95-.93 9.785 9.996a.34.34 0 0 0 .48-.001l9.784-9.995.951.93-9.785 9.996c-.317.324-.74.501-1.19.501"/></svg>';
const SVG_CLOSE = '<svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true" fill="currentColor"><path d="m21.474 3.467-.942-.941L12 11.059 3.466 2.526l-.94.941L11.059 12l-8.533 8.532.94.942L12 12.941l8.532 8.533.942-.942L12.941 12z"/></svg>';

let uid = 0;

function el(tag, className, attrs = {}) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  Object.entries(attrs).forEach(([k, v]) => node.setAttribute(k, v));
  return node;
}

const isMedia = (n) => n.matches('picture, img') || (n.matches('p') && !!n.querySelector('picture, img'));
const isLinkRow = (n) => n.matches('p') && !n.matches('.button-wrapper') && n.querySelector('a')
  && n.textContent.trim() === n.querySelector('a').textContent.trim();

/** presentational clone: no ids, no instrumentation attributes */
function stripInstrumentation(node) {
  [node, ...node.querySelectorAll('*')].forEach((n) => {
    [...n.attributes].forEach((a) => {
      if (a.name === 'id' || a.name.startsWith('data-')) n.removeAttribute(a.name);
    });
  });
  return node;
}

function buildMedia(nodes, className) {
  const box = el('div', `${className} media`);
  const notes = [];
  let refs = null;
  nodes.forEach((n) => {
    if (isMedia(n)) box.append(n);
    else if (!refs && n.querySelector('sup') && /^[\d\s,]+$/.test(n.textContent)) refs = n;
    else notes.push(n);
  });
  if (refs) {
    const badge = el('div', 'media-refs');
    badge.append(refs);
    box.append(badge);
  }
  if (notes.length) {
    const discl = el('div', 'discl');
    const scroll = el('div', 'discl-scroll');
    const body = el('div', 'discl-body');
    const ol = el('ol');
    notes.forEach((n) => {
      const li = el('li');
      li.append(n);
      ol.append(li);
    });
    body.append(ol);
    scroll.append(body);
    const close = el('button', 'discl-close', { type: 'button', 'aria-label': 'Fußnote schließen' });
    close.innerHTML = SVG_CLOSE;
    close.addEventListener('click', () => { discl.hidden = true; });
    discl.append(scroll, close);
    box.append(discl);
  }
  return box;
}

function buildCopy(nodes) {
  const copy = el('div', 'accordion-copy rt');
  let buttons = null;
  nodes.forEach((n) => {
    if (isLinkRow(n)) {
      const wrap = el('div', 'accordion-link tlink-wrap');
      wrap.append(n);
      copy.append(wrap);
    } else if (n.matches('.button-wrapper')) {
      if (!buttons) {
        buttons = el('div', 'accordion-buttons');
        copy.append(buttons);
      }
      buttons.append(n);
    } else copy.append(n);
  });
  return copy;
}

function decorateTeasers(block, rows) {
  const list = el('ul', 'accordion-list');
  rows.forEach((row) => {
    const li = el('li', 'accordion-item');
    const cells = [...row.children];
    const mediaCell = cells.find((c) => c.querySelector('picture, img'));
    const rest = cells.filter((c) => c !== mediaCell);
    if (mediaCell) li.append(buildMedia([...mediaCell.children], 'accordion-media'));
    const head = el('div', 'accordion-head');
    const bodyNodes = [];
    rest.forEach((c, i) => {
      if (i === 0) head.append(...c.children);
      else bodyNodes.push(...c.children);
    });
    li.append(head);
    const area = el('div', 'accordion-area');
    const btnbox = el('div', 'accordion-btnbox');
    const btn = el('button', 'accordion-btn', {
      type: 'button', 'aria-label': 'Inhalt ausklappen', 'aria-expanded': 'false',
    });
    const ring = el('span');
    ring.innerHTML = SVG_CHEVRON;
    btn.append(ring);
    btnbox.append(el('div', 'accordion-fade'), el('div', 'accordion-line'), btn);
    const content = el('div', 'accordion-content');
    content.append(buildCopy(bodyNodes));
    area.append(btnbox, content);
    li.append(area);
    btn.addEventListener('click', () => {
      const open = !area.classList.contains('is-open');
      if (open) {
        area.classList.add('is-open');
        area.style.height = `${area.scrollHeight}px`;
      } else {
        area.style.height = `${area.scrollHeight}px`;
        // eslint-disable-next-line no-unused-expressions
        area.offsetHeight;
        area.style.height = '';
        area.classList.remove('is-open');
      }
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
      btn.setAttribute('aria-label', open ? 'Inhalt einklappen' : 'Inhalt ausklappen');
    });
    list.append(li);
  });
  rows.forEach((r) => r.remove());
  block.append(list);
}

function decorateList(block, rows) {
  const list = el('div', 'accordion-list');
  const mobgal = el('div', 'accordion-mobgal', { 'aria-hidden': 'true' });
  const items = rows.map((row, i) => {
    uid += 1;
    const id = `accordion-${uid}`;
    const item = el('div', 'accordion-item');
    const cells = [...row.children];
    const mediaCell = cells.find((c) => c.querySelector('picture, img'));
    const [titleCell, ...rest] = cells.filter((c) => c !== mediaCell);
    const head = el('div', 'accordion-head', {
      role: 'button', tabindex: '0', 'aria-expanded': 'false', 'aria-controls': id,
    });
    const label = el('div', 'accordion-label');
    if (titleCell) label.append(...titleCell.children);
    const chev = el('span', 'accordion-chev');
    chev.innerHTML = SVG_CHEVRON;
    head.append(label, chev);
    const body = el('div', 'accordion-body', { id, role: 'region' });
    const inner = el('div', 'accordion-inner');
    if (mediaCell) {
      const img = el('div', 'accordion-img');
      img.append(buildMedia([...mediaCell.children], 'accordion-sticky'));
      inner.append(img);
    }
    const bodyNodes = rest.flatMap((c) => [...c.children]);
    const heading = bodyNodes.find((n) => /^H[1-6]$/.test(n.tagName));
    if (heading) inner.append(heading);
    inner.append(buildCopy(bodyNodes.filter((n) => n !== heading)));
    body.append(inner);
    body.hidden = true;
    item.append(head, body);
    list.append(item);
    const open = () => {
      items.forEach((o) => {
        o.item.classList.remove('is-open');
        o.body.hidden = true;
        o.head.setAttribute('aria-expanded', 'false');
      });
      item.classList.add('is-open');
      body.hidden = false;
      head.setAttribute('aria-expanded', 'true');
      const pic = body.querySelector('picture, img');
      if (pic) mobgal.replaceChildren(stripInstrumentation(pic.cloneNode(true)));
    };
    head.addEventListener('click', () => { if (!item.classList.contains('is-open')) open(); });
    head.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        head.click();
      }
    });
    return {
      item, head, body, open, i,
    };
  });
  rows.forEach((r) => r.remove());
  if (list.querySelector('.accordion-img')) {
    block.classList.add('has-media');
    block.append(mobgal, el('div', 'accordion-spacer'));
  }
  block.append(list);
  if (items[0]) items[0].open();
}

const SVG_PLUS = '<svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true" fill="currentColor"><path d="M11 5.3H6.7V1H5.3v4.3H1v1.4h4.3V11h1.4V6.7H11z"/></svg>';
const FAQ_SHOWN = 4;

function decorateFaq(block, rows) {
  const list = el('ul', 'accordion-list');
  rows.forEach((row) => {
    uid += 1;
    const id = `accordion-${uid}`;
    const item = el('li', 'accordion-item');
    const [qCell, ...rest] = [...row.children];
    const head = el('div', 'accordion-head', {
      role: 'button', tabindex: '0', 'aria-expanded': 'false', 'aria-controls': id,
    });
    const label = el('div', 'accordion-label');
    if (qCell) label.append(...qCell.children);
    const chev = el('span', 'accordion-chev');
    chev.innerHTML = SVG_CHEVRON;
    head.append(label, chev);
    const body = el('div', 'accordion-body', { id, role: 'region' });
    body.append(buildCopy(rest.flatMap((c) => [...c.children])));
    body.hidden = true;
    item.append(head, body);
    head.addEventListener('click', () => {
      const open = !item.classList.contains('is-open');
      item.classList.toggle('is-open', open);
      body.hidden = !open;
      head.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    head.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        head.click();
      }
    });
    list.append(item);
  });
  rows.forEach((r) => r.remove());
  block.append(list);
  const hidden = list.children.length - FAQ_SHOWN;
  if (hidden > 0) {
    const more = el('div', 'accordion-more');
    const btn = el('button', 'accordion-morebtn tlink', { type: 'button', 'aria-expanded': 'false' });
    const plus = el('span', 'accordion-plus');
    plus.innerHTML = SVG_PLUS;
    btn.append(plus, document.createTextNode(`Mehr anzeigen (${hidden})`));
    btn.addEventListener('click', () => {
      block.classList.add('is-all');
      more.remove();
    });
    more.append(btn);
    block.append(more);
  }
}

const BLOCK_TAGS = /^(P|H[1-6]|UL|OL|PICTURE|DIV|BLOCKQUOTE|PRE|TABLE|IMG)$/;
/** the delivery pipeline unwraps a cell's single paragraph: re-wrap bare inline content */
function wrapBareCells(block) {
  block.querySelectorAll(':scope > div > div').forEach((cell) => {
    const nodes = [...cell.childNodes];
    const bare = nodes.some((n) => n.nodeType === 3 && n.textContent.trim());
    if (!bare || [...cell.children].some((c) => BLOCK_TAGS.test(c.tagName))) return;
    const p = document.createElement('p');
    p.append(...nodes);
    cell.append(p);
  });
}

export default function decorate(block) {
  if (block.querySelector(':scope > .accordion-list')) return; // re-entrant
  wrapBareCells(block);
  const rows = [...block.children];
  if (block.classList.contains('teasers')) decorateTeasers(block, rows);
  else if (block.classList.contains('faq')) decorateFaq(block, rows);
  else decorateList(block, rows);
}
