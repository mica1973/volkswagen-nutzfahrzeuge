/**
 * model-tiles — model recommendation slider (source: model-recommendations feature app, settled).
 * Optional first row without a picture: [heading, link] = the slider head.
 * Then one row per model: [picture | tag paragraph(s), heading, price paragraphs, CTA paragraphs].
 * A tag paragraph in bold renders as the highlighted ("Neu") tag. CTAs: bold link = primary,
 * italic link = secondary. Arrows scroll one tile; dots ("lentils") below 1280px.
 * Decode tier: reconstructive (repeat group = one tile per row).
 */

const CHEVRON_RIGHT = '<svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true" fill="currentColor"><path d="M19 12a1.73 1.73 0 0 1-.47 1.18l-9.1 9.32-.93-.94 9.09-9.32a.34.34 0 0 0 0-.48L8.5 2.44l.93-.94 9.1 9.32A1.7 1.7 0 0 1 19 12"/></svg>';
const CHEVRON_LEFT = '<svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true" fill="currentColor"><path d="m15.54 21.56-.93.94-9.1-9.32a1.71 1.71 0 0 1 0-2.36l9.1-9.32.93.94-9.09 9.32a.34.34 0 0 0 0 .48z"/></svg>';

function el(tag, className, attrs = {}) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  Object.entries(attrs).forEach(([k, v]) => node.setAttribute(k, v));
  return node;
}

/* icons missing from /icons (foundation request: electric): presentational, replaces the img */
const ICONS = {
  electric: '<svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true" fill="currentColor"><path d="M9.334 6.997h5.332V2h1.33v4.997H18l.102.005a1 1 0 0 1 .898.995v3.5l-.009.36a7 7 0 0 1-6.326 6.609v3.548h-1.33v-3.55A7 7 0 0 1 5 11.499v-3.5a1 1 0 0 1 1-1h2.004V2h1.33zm-3.004 4.5a5.67 5.67 0 1 0 11.34 0v-3.17H6.33zm8.338.166H9.332v-1.33h5.336z"/></svg>',
};

const isHeading = (n) => /^H[1-6]$/.test(n.tagName);
const isMedia = (n) => n.matches('picture, img') || (n.matches('p') && !!n.querySelector('picture, img'));

const isIcon = (n) => n.matches('p') && !!n.querySelector('.icon') && !n.textContent.trim();
const isPlainLink = (n) => n.matches('p') && !n.matches('.button-wrapper')
  && !!n.querySelector('a') && !n.querySelector('strong a, em a');

function fillIcon(p) {
  p.querySelectorAll('.icon').forEach((span) => {
    const name = [...span.classList].find((c) => c.startsWith('icon-'))?.slice(5);
    if (name && ICONS[name] && !span.querySelector('svg')) span.innerHTML = ICONS[name];
  });
}

function buildHead(row) {
  const head = el('div', 'model-tiles-head');
  [...row.querySelectorAll(':scope > div > *')].forEach((n) => {
    if (n.matches('p') && n.querySelector('a') && !n.matches('.button-wrapper')) {
      const wrap = el('div', 'model-tiles-all tlink-wrap');
      wrap.append(n);
      head.append(wrap);
    } else head.append(n);
  });
  return head;
}

function buildTile(row) {
  const li = el('li', 'model-tiles-slide');
  const tile = el('div', 'model-tile');
  const top = el('div', 'model-tile-top');
  const tags = el('div', 'model-tile-tags');
  const img = el('div', 'model-tile-img');
  const body = el('div', 'model-tile-body');
  const info = el('div', 'model-tile-info');
  const prices = el('div', 'model-tile-prices');
  const ctas = el('div', 'model-tile-ctas');
  const icon = el('div', 'model-tile-icon');
  const cons = el('div', 'model-tile-cons');
  let seenHeading = false;
  [...row.querySelectorAll(':scope > div > *')].forEach((n) => {
    if (isIcon(n)) {
      fillIcon(n);
      icon.append(n);
    } else if (isMedia(n)) img.append(n);
    else if (isHeading(n) && !seenHeading) {
      seenHeading = true;
      info.prepend(n);
    } else if (!seenHeading) {
      let cls = 'tag';
      if (n.querySelector('strong')) cls = 'tag tag-new';
      else if (n.querySelector('em')) cls = 'tag tag-promo';
      const tag = el('div', cls);
      tag.append(n);
      tags.append(tag);
    } else if (n.matches('.button-wrapper')) ctas.append(n);
    else if (n.matches('ul, ol')) cons.append(n);
    else prices.append(n);
  });
  const name = info.querySelector('h1, h2, h3, h4, h5, h6');
  if (name) tile.setAttribute('aria-label', name.textContent.trim());
  if (tags.children.length || icon.children.length) {
    top.append(tags);
    if (icon.children.length) top.append(icon);
    tile.append(top);
  }
  if (prices.children.length) info.append(prices);
  body.append(info);
  if (cons.children.length) body.append(cons);
  if (ctas.children.length) body.append(ctas);
  tile.append(img, body);
  li.append(tile);
  return li;
}

/** promo teaser row (grid variant): [picture | tags, heading, copy, plain link] */
function buildPromo(row) {
  const li = el('li', 'model-tiles-slide model-tiles-promo');
  const promo = el('div', 'model-promo');
  const media = el('div', 'model-promo-media');
  const top = el('div', 'model-promo-top');
  const tags = el('div', 'model-tile-tags');
  const title = el('div', 'model-promo-title');
  const bottom = el('div', 'model-promo-bottom');
  const copy = el('div', 'model-promo-copy');
  const link = el('div', 'model-promo-link');
  let seenHeading = false;
  [...row.querySelectorAll(':scope > div > *')].forEach((n) => {
    if (isMedia(n)) media.append(n);
    else if (isHeading(n) && !seenHeading) {
      seenHeading = true;
      title.append(n);
    } else if (!seenHeading) {
      const tag = el('div', n.querySelector('strong') ? 'tag tag-new' : 'tag');
      tag.append(n);
      tags.append(tag);
    } else if (isPlainLink(n)) link.append(n);
    else copy.append(n);
  });
  if (tags.children.length) top.append(tags);
  top.append(title);
  if (copy.children.length) bottom.append(copy);
  if (link.children.length) bottom.append(link);
  promo.append(media, top, bottom);
  li.append(promo);
  return li;
}

function decorateGrid(block, head, tileRows) {
  const list = el('ul', 'model-tiles-list');
  tileRows.forEach((r) => {
    const isPromo = [...r.querySelectorAll(':scope > div > p')].some(isPlainLink);
    list.append(isPromo ? buildPromo(r) : buildTile(r));
  });
  [...block.children].forEach((r) => r.remove());
  if (head) block.append(head);
  block.append(list);
}

export default function decorate(block) {
  // re-entrant
  if (block.querySelector(':scope > .model-tiles-slider, :scope > .model-tiles-list')) return;
  const rows = [...block.children];
  let head = null;
  const first = rows[0];
  if (first && !first.querySelector('picture, img') && first.querySelector('h1, h2, h3, h4, h5, h6')) {
    head = buildHead(first);
  }
  const tileRows = head ? rows.slice(1) : rows;
  if (block.classList.contains('grid')) {
    decorateGrid(block, head, tileRows);
    return;
  }
  const list = el('ul', 'model-tiles-list');
  const slides = tileRows.map((r) => buildTile(r));
  slides.forEach((s) => list.append(s));
  rows.forEach((r) => r.remove());

  const slider = el('div', 'model-tiles-slider');
  const arrows = el('div', 'model-tiles-arrows');
  const prev = el('button', 'model-tiles-prev', { type: 'button', 'aria-label': 'Zurück' });
  const next = el('button', 'model-tiles-next', { type: 'button', 'aria-label': 'Weiter' });
  prev.innerHTML = CHEVRON_LEFT;
  next.innerHTML = CHEVRON_RIGHT;
  arrows.append(prev, next);
  slider.append(arrows, list);

  const lentils = el('div', 'model-tiles-lentils lentils');
  const pill = el('div', 'lentils-pill');
  const lrow = el('div', 'lentils-row');
  const dots = slides.map((s, i) => {
    const dot = el('button', 'lentil', {
      type: 'button', role: 'radio', 'aria-checked': i === 0 ? 'true' : 'false', 'aria-label': `Schaltfläche "Navigation" ${i + 1}`,
    });
    dot.addEventListener('click', () => list.scrollTo({ left: s.offsetLeft - list.offsetLeft - parseFloat(getComputedStyle(list).paddingLeft), behavior: 'smooth' }));
    lrow.append(dot);
    return dot;
  });
  pill.append(lrow);
  lentils.append(pill);

  if (head) block.append(head);
  block.append(slider, lentils);

  const step = () => (slides[0] ? slides[0].getBoundingClientRect().width + 8 : list.clientWidth);
  prev.addEventListener('click', () => list.scrollBy({ left: -step(), behavior: 'smooth' }));
  next.addEventListener('click', () => list.scrollBy({ left: step(), behavior: 'smooth' }));
  const update = () => {
    const box = list.getBoundingClientRect();
    let current = 0;
    let best = Infinity;
    slides.forEach((s, i) => {
      const r = s.getBoundingClientRect();
      const visible = r.left >= box.left - 2 && r.right <= box.right + 2;
      s.classList.toggle('is-off', !visible);
      const d = Math.abs(r.left - box.left);
      if (d < best) {
        best = d;
        current = i;
      }
    });
    dots.forEach((d, i) => d.setAttribute('aria-checked', i === current ? 'true' : 'false'));
    prev.disabled = list.scrollLeft <= 2;
    next.disabled = list.scrollLeft + list.clientWidth >= list.scrollWidth - 2;
  };
  list.addEventListener('scroll', update, { passive: true });
  window.addEventListener('resize', update);
  if ('ResizeObserver' in window) new ResizeObserver(update).observe(list);
  requestAnimationFrame(update);
}
