/**
 * carousel — horizontal card gallery (source: lifestyle category filter gallery).
 * One row per card: [picture | heading (linked = whole card links there), text paragraph,
 * optional action paragraph(s)]. A plain action paragraph renders as the card's (disabled)
 * result-count button; an action link renders as a button.
 * 1 / 2 / 4 cards per view (0 / 560 / 1280); next arrow; dots below 560px.
 * Variant `offers` (dealer service offers): image cards with a text link, fixed card widths,
 * next arrow only from 960px, dots below 960px. Variant `offers single` (one dealer highlight):
 * image beside the copy from 960px, no arrows or dots.
 * Variant `stock` (dealer used-car stock, source GSL product slider — a settled snapshot of live
 * inventory): dark band. A row without a picture that holds a heading is the band head
 * [heading, lead heading, note]; a row without a picture or heading is the foot [label]
 * (outlined pill). Vehicle rows: [picture | kind paragraph, heading (linked: the link covers
 * the card), price paragraph, net-price paragraph (label + <strong>value</strong>), rate and
 * financing paragraphs, spec list (fuel, registration, mileage, power), consumption paragraph,
 * location paragraph (<strong>dealer</strong><br>place)].
 * Decode tier: reconstructive (repeat group = one card per row).
 * @ew-exempt spec-list icons: presentational glyphs prepended to the authored spec items.
 */

const CHEVRON_RIGHT = '<svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true" fill="currentColor"><path d="M9 6a1.7 1.7 0 0 1-.47 1.18L3.93 12 3 11.06l4.61-4.82a.36.36 0 0 0 0-.48L3 .94 3.93 0l4.6 4.82A1.72 1.72 0 0 1 9 6"/></svg>';
const CHEVRON_LEFT = '<svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true" fill="currentColor"><path d="M3 6a1.7 1.7 0 0 0 .47 1.18L8.07 12 9 11.06 4.39 6.24a.36.36 0 0 1 0-.48L9 .94 8.07 0l-4.6 4.82A1.72 1.72 0 0 0 3 6"/></svg>';

function el(tag, className, attrs = {}) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  Object.entries(attrs).forEach(([k, v]) => node.setAttribute(k, v));
  return node;
}

const isMedia = (n) => n.matches('picture, img') || (n.matches('p') && !!n.querySelector('picture, img'));

function buildCard(row) {
  const li = el('li', 'carousel-item');
  const card = el('div', 'carousel-card');
  const img = el('div', 'carousel-img');
  const body = el('div', 'carousel-body');
  const actions = el('div', 'carousel-actions');
  let heading = null;
  let textSeen = false;
  [...row.querySelectorAll(':scope > div > *')].forEach((n) => {
    if (isMedia(n)) img.append(n);
    else if (/^H[1-6]$/.test(n.tagName) && !heading) {
      heading = n;
      body.append(n);
    } else if (!textSeen && heading) {
      textSeen = true;
      body.append(n);
    } else if (heading) {
      const live = n.matches('.button-wrapper') || !!n.querySelector('a[href]');
      const action = el('div', live ? 'carousel-action' : 'carousel-action is-disabled');
      action.append(n);
      actions.append(action);
    } else body.append(n);
  });
  // card-as-link: read the heading link, then unwrap it (EW6)
  const link = heading && heading.querySelector('a[href]');
  let main;
  if (link) {
    main = el('a', 'carousel-link', { href: link.getAttribute('href') });
    link.replaceWith(...link.childNodes);
  } else {
    main = el('div', 'carousel-link');
  }
  // no card link: the image links to the card's action link (source: offer image links)
  const action = !link && actions.querySelector('a[href]');
  if (action && img.children.length) {
    const imgLink = el('a', 'carousel-img-link', { href: action.getAttribute('href') });
    imgLink.append(...img.childNodes);
    img.append(imgLink);
  }
  main.append(img, body);
  card.append(main);
  if (actions.children.length) card.append(actions);
  li.append(card);
  return li;
}

/* source spec icons (fuel, registration, mileage, power, consumption, location) — presentational */
const STOCK_ICONS = [
  '<svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor"><path d="M12 2.2 6.3 10.3a6.9 6.9 0 1 0 11.4 0zm0 18.5a5.6 5.6 0 0 1-4.6-8.8L12 4.5l4.6 7.4a5.6 5.6 0 0 1-4.6 8.8"/></svg>',
  '<svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor"><path d="M20 4h-3V2h-1.3v2H8.3V2H7v2H4a1 1 0 0 0-1 1v15a1 1 0 0 0 1 1h16a1 1 0 0 0 1-1V5a1 1 0 0 0-1-1m-.3 15.7H4.3V9h15.4zm0-12H4.3V5.3h15.4z"/></svg>',
  '<svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor"><path d="M12 3a10 10 0 0 0-7.1 17.1l.9-.9a8.7 8.7 0 1 1 12.4 0l.9.9A10 10 0 0 0 12 3m4.6 5.4-4 4a1.3 1.3 0 1 0 .9.9l4-4z"/></svg>',
  '<svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor"><path d="M20 9h-2V7h-4V5h3V3.7H9V5h3v2H7L5 9H3v6h2l2 3h13zm-1.3 7.7H7.7l-2-3H4.3v-3.4h1.4l2-2h9v2h2z"/></svg>',
  '<svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor"><path d="M3 5h11v1.3H3zm0 6h8v1.3H3zm0 6h5v1.3H3zm13-9 5 4-5 4z"/></svg>',
  '<svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor"><path d="M12 2a7 7 0 0 0-7 7c0 5 7 13 7 13s7-8 7-13a7 7 0 0 0-7-7m0 18c-2-2.6-5.7-7.6-5.7-11a5.7 5.7 0 0 1 11.4 0c0 3.4-3.7 8.4-5.7 11m0-14a3 3 0 1 0 0 6 3 3 0 0 0 0-6m0 4.7a1.7 1.7 0 1 1 0-3.4 1.7 1.7 0 0 1 0 3.4"/></svg>',
];

function icon(i) {
  const span = el('span', 'stock-icon');
  span.innerHTML = STOCK_ICONS[i];
  return span;
}

/** label + <strong>value</strong>: the paragraph's last non-blank node is a strong */
const endsWithStrong = (n) => {
  const nodes = [...n.childNodes].filter((c) => c.nodeType !== 3 || c.textContent.trim());
  return nodes.length > 1 && nodes[nodes.length - 1].nodeName === 'STRONG';
};

/** a `stock` vehicle card: every authored node is moved into a classed wrapper */
function buildStockCard(row) {
  const li = el('li', 'carousel-item');
  const card = el('div', 'carousel-card');
  const img = el('div', 'carousel-img');
  const body = el('div', 'carousel-body');
  let heading = null;
  let priced = false;
  const wrap = (n, cls) => {
    const w = el('div', cls);
    w.append(n);
    body.append(w);
    return w;
  };
  [...row.querySelectorAll(':scope > div > *')].forEach((n) => {
    if (isMedia(n)) img.append(n);
    else if (/^H[1-6]$/.test(n.tagName) && !heading) {
      heading = n;
      wrap(n, 'stock-title');
    } else if (!heading) wrap(n, 'stock-kind');
    else if (n.matches('ul, ol')) {
      wrap(n, 'stock-specs');
      [...n.children].forEach((item, i) => item.prepend(icon(Math.min(i, 3))));
    } else if (body.querySelector('.stock-specs')) {
      if (n.querySelector('strong') && n.querySelector('br')) wrap(n, 'stock-loc').prepend(icon(5));
      else wrap(n, 'stock-cons').prepend(icon(4));
    } else if (!priced) {
      priced = true;
      wrap(n, 'stock-price');
    } else if (!body.querySelector('.stock-rate') && endsWithStrong(n)) {
      wrap(n, 'stock-net');
    } else wrap(n, body.querySelector('.stock-rate') ? 'stock-fine' : 'stock-rate');
  });
  card.append(img, body);
  li.append(card);
  return li;
}

export default function decorate(block) {
  if (block.querySelector(':scope > .carousel-list')) return; // re-entrant
  const stock = block.classList.contains('stock');
  let rows = [...block.children];
  let head = null;
  let foot = null;
  if (stock) {
    // band head / foot: rows without a picture
    rows.filter((r) => !r.querySelector('picture, img')).forEach((r) => {
      const box = el('div', r.querySelector('h1, h2, h3, h4, h5, h6') ? 'stock-head' : 'stock-foot');
      box.append(...r.querySelectorAll(':scope > div > *'));
      if (box.classList.contains('stock-head')) head = box; else foot = box;
      r.remove();
    });
    rows = [...block.children];
  }
  const list = el('ul', 'carousel-list');
  const items = rows.map((r) => (stock ? buildStockCard(r) : buildCard(r)));
  items.forEach((i) => list.append(i));
  rows.forEach((r) => r.remove());

  const arrows = el('div', 'carousel-arrows');
  const prev = el('button', 'carousel-prev', { type: 'button', 'aria-label': 'Zurück' });
  const next = el('button', 'carousel-next', { type: 'button', 'aria-label': 'Weiter' });
  prev.innerHTML = CHEVRON_LEFT;
  next.innerHTML = CHEVRON_RIGHT;
  arrows.append(prev, next);

  const lentils = el('div', 'carousel-lentils lentils');
  const pill = el('div', 'lentils-pill');
  const lrow = el('div', 'lentils-row');
  const dots = items.map((item, i) => {
    const dot = el('button', 'lentil', {
      type: 'button',
      role: 'radio',
      'aria-checked': i === 0 ? 'true' : 'false',
      'aria-label': `carousel slide ${i + 1}`,
    });
    dot.addEventListener('click', () => {
      list.scrollTo({ left: item.offsetLeft - items[0].offsetLeft, behavior: 'smooth' });
    });
    lrow.append(dot);
    return dot;
  });
  pill.append(lrow);
  lentils.append(pill);

  block.setAttribute('role', 'region');
  block.setAttribute('aria-roledescription', 'carousel');
  if (head) block.append(head);
  block.append(list, arrows, lentils);
  if (foot) block.append(foot);

  const step = () => (items[1] ? items[1].offsetLeft - items[0].offsetLeft : list.clientWidth);
  prev.addEventListener('click', () => list.scrollBy({ left: -step(), behavior: 'smooth' }));
  next.addEventListener('click', () => list.scrollBy({ left: step(), behavior: 'smooth' }));
  const update = () => {
    const box = list.getBoundingClientRect();
    let current = 0;
    items.forEach((item, i) => {
      const r = item.getBoundingClientRect();
      item.classList.toggle('is-off', r.left < box.left - 2 || r.right > box.right + 2);
      if (r.left <= box.left + r.width / 2) current = i;
    });
    dots.forEach((d, i) => d.setAttribute('aria-checked', i === current ? 'true' : 'false'));
    prev.hidden = list.scrollLeft <= 2;
    next.hidden = list.scrollLeft + list.clientWidth >= list.scrollWidth - 2;
  };
  list.addEventListener('scroll', update, { passive: true });
  window.addEventListener('resize', update);
  if ('ResizeObserver' in window) new ResizeObserver(update).observe(list);
  requestAnimationFrame(update);
}
