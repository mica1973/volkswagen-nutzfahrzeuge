/**
 * dealer-search — dealer map + dealer list (source: mydealer Google map feature app; also the
 * dealer search page's app). Rows, classified by content:
 * - map: [one link to a Google Maps URL carrying ll=<lat>,<lng> (or @lat,lng) and z=<zoom>]
 *   → the live Google map (embed, loaded when near the viewport), a pin with the first dealer's
 *   name, the authored link kept as the "open in Google Maps" link
 * - dealer (any number): [name paragraph (bold), list of tags | address paragraph, route link,
 *   phone link, website link] → a dealer card in the list panel (first = selected)
 * - any other row (e.g. a search head on the dealer search page) → the panel head, as authored
 * Below 960px a List / Map switch toggles the views (List first); from 960px the map fills the
 * band with the list panel on top (collapsible).
 * Variant `app` (the dealer search page, app shell under the solid bar): the head row is
 * [heading (page title), field label paragraph, suggestion paragraph, filter paragraph] in that
 * order → title, search field, suggestion list, filter chip, then the List / Map switch; dealer
 * rows also take, classified by content: an opening-hours paragraph, a score paragraph (a bare
 * number) with a reviews paragraph (…Bewertung…), and a link paragraph (contact CTA). The map
 * is the live embed at every width ≥ 960px (and in the Map view below).
 * Variant `details` (the dealer detail page's app): one row [page heading] — the app's settled
 * state without a dealer in the session is empty (information column + map aside); the heading
 * moves into the information column, visually hidden (the page's one h1).
 * Decode tier: reconstructive (repeat group = one dealer per row).
 * @ew-exempt List / Map switch labels and the pin label: UI chrome and a presentational copy of
 * the authored dealer name (aria-hidden), not authored text; the app search field's value is a
 * presentational copy of the selected dealer's name.
 */

const MARKER = '<svg aria-hidden="true" viewBox="0 0 32 44"><path d="M16 44C16 44 32 26.0254 32 16.2838C32 6.54216 25.6508 0 16 0C6.34921 0 0 6.54216 0 16.2838C0 26.0254 16 44 16 44Z"/><g fill="#fff"><path fill-rule="evenodd" clip-rule="evenodd" d="M15.4533 8.88669H22.48C23.0139 8.88669 23.4467 9.31939 23.4467 9.85329V20.2733C23.4467 20.8072 23.0139 21.24 22.48 21.24H20.2L20.4 22.2533C20.4508 22.5083 20.3879 22.7728 20.2278 22.9777C20.0678 23.1825 19.8264 23.3075 19.5667 23.32C17.88 23.4 16.18 23.44 14.4867 23.44C12.7933 23.44 11.0933 23.4 9.40667 23.32C9.14697 23.3075 8.90559 23.1825 8.74552 22.9777C8.58546 22.7728 8.52259 22.5083 8.57334 22.2533L9.08667 19.7133C9.22889 18.9935 9.73323 18.3984 10.42 18.14L11.6733 17.6667L12 18.4733L10.7333 18.94C10.3332 19.0932 10.039 19.4402 9.95334 19.86L9.44667 22.4267C9.94001 22.48 10.4333 22.48 10.9333 22.48L11.1333 20.94L12 21.06L11.84 22.5267C13.5933 22.5667 15.3533 22.5667 17.1067 22.5267L16.9133 21.06L17.7933 20.94L18 22.4933L19.56 22.4667L19.0533 19.8867C18.9701 19.4657 18.675 19.1177 18.2733 18.9667L17.02 18.5L17.3333 17.6667L18.5333 18.1133C19.2232 18.3673 19.7293 18.9645 19.8667 19.6867L20 20.3533H22.48C22.5216 20.3498 22.5535 20.315 22.5533 20.2733V9.85329C22.5533 9.81279 22.5205 9.77999 22.48 9.77999H15.4533C15.4328 9.77809 15.4124 9.78499 15.3971 9.79899C15.3819 9.81289 15.3733 9.83269 15.3733 9.85329V12.3333C16.8623 12.8061 17.7353 14.3464 17.3761 15.8667C17.0169 17.3871 15.5468 18.3737 14.0037 18.1301C12.4606 17.8864 11.366 16.4948 11.4927 14.9378C11.6193 13.3807 12.9245 12.1843 14.4867 12.1933V9.85329C14.4867 9.31939 14.9195 8.88669 15.4533 8.88669ZM14.4822 17.16C15.608 17.1624 16.523 16.2524 16.5267 15.1267C16.5267 13.9989 15.6144 13.0837 14.4867 13.08C13.3609 13.08 12.4479 13.992 12.4467 15.1178C12.4455 16.2436 13.3565 17.1575 14.4822 17.16Z"/><path d="M18.3333 11.2466H21.32V12.1333H18.3333V11.2466Z"/><path d="M18.3333 13.2733H21.32V14.16H18.3333V13.2733Z"/></g></svg>';
const CHECK = '<svg viewBox="0 0 12 12" aria-hidden="true" fill="currentColor"><path fill-rule="evenodd" d="M11.506 3.05 5.277 9.57a1.165 1.165 0 0 1-1.676.01L.528 6.43l.952-.929 2.954 3.027 6.11-6.396z" clip-rule="evenodd"/></svg>';
const BOOKMARK = '<svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor"><path d="m18.996 22.67-6.992-3.867-6.991 3.868V3.974A1.966 1.966 0 0 1 6.976 2.01l10.087.002a1.935 1.935 0 0 1 1.933 1.934zm-6.992-5.387 5.662 3.132V3.945a.604.604 0 0 0-.603-.603L6.976 3.34a.634.634 0 0 0-.633.634v16.441z"/></svg>';
const CHEV_LEFT = '<svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor"><path d="m15.54 21.56-.93.94-9.1-9.32a1.71 1.71 0 0 1 0-2.36l9.1-9.32.93.94-9.09 9.32a.34.34 0 0 0 0 .48z"/></svg>';

const STAR = '<svg viewBox="0 0 12 12" aria-hidden="true" fill="currentColor"><path d="m11.93 5.04-.39-1.2-3.68-.07L6.65.3H5.4L4.19 3.77l-3.68.07-.39 1.2 2.93 2.22-1.06 3.51 1.01.74 3.02-2.1 3.02 2.1 1.02-.74-1.07-3.51z"/></svg>';
const INFO = '<svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor"><path d="M20.67 11.999c0-4.841-3.339-8.67-8.67-8.669S3.33 7.159 3.33 12s3.339 8.67 8.67 8.67 8.67-3.83 8.67-8.671m-7.767 3.669H16v1.33H7.997v-1.33h3.576v-4.33h-2.07v-1.33h3.4zM12 6a1 1 0 1 1 0 2 1 1 0 0 1 0-2m10 5.999c0 5.523-3.882 10-10 10.001S2 17.523 2 12 5.882 2 12 2s10 4.476 10 9.999"/></svg>';
const FILTER = '<svg viewBox="0 0 12 12" aria-hidden="true" fill="currentColor"><path d="M8.63 2v1.335h2.335v1.33H8.63V6H7.3V2zM6 3.335v1.33H1v-1.33zm5 4v1.33H6v-1.33zM4.665 6v4h-1.33V8.665H1v-1.33h2.335V6z"/></svg>';
const LOCATE = '<svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor"><path d="M23 11.45h-2a9 9 0 0 0-8.3-8.31v-2h-1.37v2A9 9 0 0 0 3 11.45H1v1.33h2a9 9 0 0 0 8.3 8.3v2h1.34v-2a9 9 0 0 0 8.3-8.3h2zm-10.33 8.3v-2.64h-1.34v2.64a7.69 7.69 0 0 1-7-7H7v-1.3H4.36a7.69 7.69 0 0 1 7-7v2.66h1.34V4.47a7.69 7.69 0 0 1 7 7H17v1.33h2.64a7.69 7.69 0 0 1-6.97 6.95"/></svg>';

function el(tag, className, attrs = {}) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  Object.entries(attrs).forEach(([k, v]) => node.setAttribute(k, v));
  return node;
}

const MAPS = /(^https?:\/\/(maps\.google\.|www\.google\.[a-z.]+\/maps|google\.[a-z.]+\/maps))/;

/** lat, lng, zoom of a Google Maps link (ll= / q= / @lat,lng,zoomz) */
function mapCenter(href) {
  try {
    const u = new URL(href);
    const ll = u.searchParams.get('ll') || u.searchParams.get('q') || '';
    let m = ll.match(/(-?\d+(?:\.\d+)?),\s*(-?\d+(?:\.\d+)?)/);
    let z = Number(u.searchParams.get('z')) || 0;
    if (!m) {
      m = u.pathname.match(/@(-?\d+(?:\.\d+)?),(-?\d+(?:\.\d+)?)(?:,(\d+(?:\.\d+)?)z)?/);
      if (m && m[3]) z = Number(m[3]);
    }
    if (!m) return null;
    return { lat: m[1], lng: m[2], z: z || 15 };
  } catch {
    return null;
  }
}

function linkClass(p) {
  const a = p.querySelector('a[href]');
  const h = a ? a.getAttribute('href') : '';
  if (h.startsWith('tel:')) return 'is-tel';
  if (h.startsWith('mailto:')) return 'is-mail';
  if (MAPS.test(h) || /\/maps\//.test(h)) return 'is-route';
  return 'is-web';
}

function buildCard(cells, selected) {
  const li = el('li', 'dealer-search-card', selected ? { 'aria-current': 'true' } : {});
  const head = el('div', 'dealer-search-card-head');
  const name = el('div', 'dealer-search-name');
  const tags = el('div', 'dealer-search-tags');
  const addr = el('div', 'dealer-search-addr');
  const links = el('div', 'dealer-search-links');
  const more = el('div', 'dealer-search-more');
  cells.flatMap((c) => [...c.children]).forEach((n) => {
    if (n.matches('ul, ol')) tags.append(n);
    else if (!name.children.length && !n.querySelector('a[href]')) name.append(n);
    else if (n.querySelector('a[href]')) {
      const kind = linkClass(n);
      n.classList.add('dealer-search-link', kind);
      if (kind === 'is-route') addr.append(n);
      else links.append(n);
    } else if (!links.children.length) addr.append(n);
    else more.append(n);
  });
  head.append(name);
  if (selected) {
    const sel = el('span', 'dealer-search-sel', { 'aria-hidden': 'true' });
    sel.innerHTML = CHECK;
    head.append(sel);
  }
  li.append(head);
  if (tags.children.length) li.append(tags);
  if (addr.children.length) {
    const bm = el('button', 'dealer-search-bookmark', { type: 'button', 'aria-label': 'bookmark' });
    bm.innerHTML = BOOKMARK;
    addr.append(bm);
    li.append(addr);
  }
  if (links.children.length) li.append(links);
  if (more.children.length) li.append(more);
  return li;
}

/** app variant: one card section (top rule) */
function sec(li, kind, ...nodes) {
  const box = el('div', `dealer-search-sec ${kind}`);
  box.append(...nodes);
  li.append(box);
  return box;
}

function buildAppCard(cells, selected) {
  const li = el('li', 'dealer-search-card', selected ? { 'aria-current': 'true' } : {});
  const head = el('div', 'dealer-search-card-head');
  const name = el('div', 'dealer-search-name');
  const tags = el('div', 'dealer-search-tags');
  const addr = [];
  const open = [];
  const score = [];
  const reviews = [];
  const cta = [];
  cells.flatMap((c) => [...c.children]).forEach((n) => {
    const a = n.querySelector('a[href]');
    const text = n.textContent;
    if (n.matches('ul, ol')) tags.append(n);
    else if (!name.children.length && !a) name.append(n);
    else if (a && linkClass(n) === 'is-route') {
      n.classList.add('dealer-search-link', 'is-route');
      addr.push(n);
    } else if (a) {
      n.classList.add('dealer-search-link', linkClass(n));
      cta.push(n);
    } else if (/^\s*\d+(?:[.,]\d+)?\s*$/.test(text)) score.push(n);
    else if (/bewertung/i.test(text)) reviews.push(n);
    else if (!addr.length) addr.push(n);
    else open.push(n);
  });
  head.append(name);
  if (selected) {
    const sel = el('span', 'dealer-search-sel', { 'aria-hidden': 'true' });
    sel.innerHTML = CHECK;
    head.append(sel);
  }
  li.append(head);
  if (tags.children.length) li.append(tags);
  if (addr.length) sec(li, 'is-addr', ...addr);
  if (open.length) {
    const dot = el('span', 'dealer-search-dot', { 'aria-hidden': 'true' });
    sec(li, 'is-open', dot, ...open);
  }
  if (score.length || reviews.length) {
    const stars = el('div', 'dealer-search-stars');
    const row = el('span', 'dealer-search-stars-row', { 'aria-hidden': 'true' });
    const n = Math.round(parseFloat((score[0]?.textContent || '0').replace(',', '.')) || 0);
    row.innerHTML = STAR.repeat(Math.min(5, Math.max(0, n)));
    stars.append(row, ...score);
    const rev = el('div', 'dealer-search-reviews');
    const info = el('span', 'dealer-search-info', { 'aria-hidden': 'true' });
    info.innerHTML = INFO;
    rev.append(...reviews, info);
    sec(li, 'is-rating', stars, rev);
  }
  if (cta.length) {
    const fav = el('button', 'dealer-search-bookmark', { type: 'button', 'aria-label': 'bookmark' });
    fav.innerHTML = BOOKMARK;
    sec(li, 'is-cta', fav, ...cta);
  }
  return li;
}

/** app variant: title, search field (+ suggestion list), filter chip from the head row */
function buildAppHead(head, nodes, firstName) {
  const title = el('div', 'dealer-search-title');
  const search = el('div', 'dealer-search-searchbox', { role: 'search' });
  const field = el('label', 'dealer-search-field');
  const input = el('input', '', {
    type: 'text', name: 'search-input', autocomplete: 'off', role: 'combobox', 'aria-expanded': 'true',
  });
  input.value = firstName;
  const suggest = el('ul', 'dealer-search-suggest', { role: 'listbox' });
  const filters = el('div', 'dealer-search-filters');
  const paras = [];
  nodes.forEach((n) => {
    if (n.matches('h1, h2, h3, h4, h5, h6') && !title.children.length) title.append(n);
    else paras.push(n);
  });
  const [label, ...rest] = paras;
  const filter = rest.length > 1 ? rest.pop() : null;
  if (label) field.append(label);
  field.append(input);
  search.append(field);
  rest.forEach((p) => {
    const li = el('li', 'dealer-search-option', { role: 'option' });
    const ico = el('span', 'dealer-search-icon', { 'aria-hidden': 'true' });
    ico.innerHTML = LOCATE;
    li.append(ico, p);
    suggest.append(li);
  });
  if (suggest.children.length) search.append(suggest);
  head.append(title, search);
  if (filter) {
    const chip = el('div', 'dealer-search-filter', { role: 'button', tabindex: '0' });
    const ico = el('span', 'dealer-search-icon', { 'aria-hidden': 'true' });
    ico.innerHTML = FILTER;
    chip.append(ico, filter);
    filters.append(chip);
    head.append(filters);
  }
}

function loadMap(canvas, center) {
  if (!center || canvas.querySelector('iframe')) return;
  const src = `https://maps.google.com/maps?ll=${center.lat},${center.lng}&z=${Math.round(center.z)}&t=m&hl=de&output=embed`;
  const frame = el('iframe', 'dealer-search-frame', {
    src, title: 'Karte', loading: 'lazy', referrerpolicy: 'no-referrer-when-downgrade', tabindex: '-1',
  });
  canvas.prepend(frame);
}

/** details variant: the settled empty detail app (information column, map aside); an authored
 * heading (the page title) moves into the information column, visually hidden */
function decorateDetails(block) {
  if (block.querySelector(':scope > .dealer-search-info')) return; // re-entrant
  const info = el('div', 'dealer-search-info');
  const aside = el('div', 'dealer-search-aside', { 'aria-hidden': 'true' });
  [...block.children].forEach((row) => {
    info.append(...row.querySelectorAll(':scope > div > *'));
    row.remove();
  });
  block.append(info, aside);
}

export default function decorate(block) {
  if (block.classList.contains('details')) {
    decorateDetails(block);
    return;
  }
  if (block.querySelector(':scope > .dealer-search-panel')) return; // re-entrant
  const canvas = el('div', 'dealer-search-canvas', { role: 'region', 'aria-label': 'Karte' });
  const panel = el('div', 'dealer-search-panel', { 'aria-label': 'Händlerliste' });
  const head = el('div', 'dealer-search-head');
  const list = el('ul', 'dealer-search-list');
  const app = block.classList.contains('app');
  let center = null;
  let mapLink = null;
  const headNodes = [];

  [...block.children].forEach((row) => {
    const cells = [...row.children];
    const nodes = cells.flatMap((c) => [...c.children]);
    const a = row.querySelector('a[href]');
    if (nodes.length === 1 && a && MAPS.test(a.href) && mapCenter(a.href) && !mapLink) {
      center = mapCenter(a.href);
      [mapLink] = nodes;
      mapLink.classList.add('dealer-search-open');
    } else if (row.querySelector('a[href^="tel:"], ul, ol') || (a && /\/maps\//.test(a.href))) {
      list.append((app ? buildAppCard : buildCard)(cells, !list.children.length));
    } else if (nodes.length) {
      headNodes.push(...nodes);
    }
    row.remove();
  });

  // pin: a presentational copy of the first dealer's name
  const first = list.querySelector('.dealer-search-name');
  if (app) buildAppHead(head, headNodes, first ? first.textContent.trim() : '');
  else head.append(...headNodes);
  if (center) {
    const pin = el('div', 'dealer-search-pin', { 'aria-hidden': 'true' });
    const label = el('span', 'dealer-search-pin-label');
    label.dataset.label = first ? first.textContent.trim() : '';
    const mk = el('span', 'dealer-search-marker');
    mk.innerHTML = MARKER;
    pin.append(label, mk);
    canvas.append(pin);
  }
  if (mapLink) canvas.append(mapLink);

  // List / Map switch (below 960px)
  const sw = el('div', 'dealer-search-switch', { role: 'group' });
  const bList = el('button', 'is-on', { type: 'button', 'aria-pressed': 'true' });
  const bMap = el('button', '', { type: 'button', 'aria-pressed': 'false' });
  bList.textContent = 'List';
  bMap.textContent = 'Map';
  sw.append(bList, bMap);
  const view = (mapView) => {
    block.classList.toggle('is-map-view', mapView);
    bList.classList.toggle('is-on', !mapView);
    bMap.classList.toggle('is-on', mapView);
    bList.setAttribute('aria-pressed', mapView ? 'false' : 'true');
    bMap.setAttribute('aria-pressed', mapView ? 'true' : 'false');
    if (mapView) loadMap(canvas, center);
  };
  bList.addEventListener('click', () => view(false));
  bMap.addEventListener('click', () => view(true));

  const fold = el('button', 'dealer-search-fold', { type: 'button', 'aria-label': 'List Tools', 'aria-expanded': 'true' });
  fold.innerHTML = CHEV_LEFT;
  fold.addEventListener('click', () => {
    const folded = block.classList.toggle('is-folded');
    fold.setAttribute('aria-expanded', folded ? 'false' : 'true');
  });

  if (app) head.append(sw);
  if (head.children.length) panel.append(head);
  panel.append(list, fold);
  if (app) block.append(canvas, panel);
  else block.append(sw, canvas, panel);

  // the live map loads when the band nears the viewport (desktop shows it at once)
  const mq = window.matchMedia('(width >= 960px)');
  const io = new IntersectionObserver((entries) => {
    if (entries.some((e) => e.isIntersecting) && (mq.matches || block.classList.contains('is-map-view'))) {
      loadMap(canvas, center);
    }
  }, { rootMargin: '400px 0px' });
  io.observe(block);
  mq.addEventListener('change', () => {
    if (mq.matches) loadMap(canvas, center);
  });
}
