/**
 * content-slider — detail slider of the program pages (source content slider section).
 * Rows, classified by content:
 * - [copy paragraphs] — intro copy above the slider;
 * - [list] — filter chips ("Alle (8)", "Laderaum (2)", …; the first is selected);
 * - [picture | h3 with link] — one slide: square image card, title linking to the detail layer;
 *   link-free paragraphs after the picture in its cell are image footnotes (overlay on the image);
 *   further copy paragraphs (prices, shop CTA links) follow the title link box.
 * - [h2, copy] — section head above the slider (article siblings).
 * 1 / 2 / 3 slides per view (0 / 560 / 1280) with faded neighbours, prev/next arrows from 560px,
 * lentil pager below 560px, "n von n Details" count. Variant `no-chips`: no filter row.
 * Chip filtering is not wired: the slide categories are not part of the capture (dynamic surface).
 * @ew-exempt "n von n Details" count: generated slider status, not authored text.
 * Decode tier: reconstructive (repeat group = one slide per row).
 */

const ICON = {
  prev: '<svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true" fill="currentColor"><path d="m15.54 21.56-.93.94-9.1-9.32a1.71 1.71 0 0 1 0-2.36l9.1-9.32.93.94-9.09 9.32a.34.34 0 0 0 0 .48z"/></svg>',
  next: '<svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true" fill="currentColor"><path d="M19 12a1.73 1.73 0 0 1-.47 1.18l-9.1 9.32-.93-.94 9.09-9.32a.34.34 0 0 0 0-.48L8.5 2.44l.93-.94 9.1 9.32A1.7 1.7 0 0 1 19 12"/></svg>',
  open: '<svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true" fill="currentColor"><path d="M20.671 1.664H9.342a1.667 1.667 0 0 0-1.665 1.665v4.344H3.334A1.667 1.667 0 0 0 1.67 9.338v11.328a1.667 1.667 0 0 0 1.665 1.665h11.337a1.667 1.667 0 0 0 1.665-1.665V16.33h4.335a1.667 1.667 0 0 0 1.665-1.665V3.329a1.667 1.667 0 0 0-1.665-1.665m-5.665 19.002a.336.336 0 0 1-.335.335H3.334A.336.336 0 0 1 3 20.666V9.338a.336.336 0 0 1 .335-.335h4.343v5.662a1.667 1.667 0 0 0 1.665 1.665h5.664zm6-6a.336.336 0 0 1-.335.335H9.342a.336.336 0 0 1-.335-.335V3.329a.336.336 0 0 1 .335-.335h11.33a.336.336 0 0 1 .334.335z"/></svg>',
  check: '<svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true" fill="currentColor"><path d="M11.506 3.05 5.277 9.57a1.165 1.165 0 0 1-1.676.01L.528 6.43l.952-.929 2.954 3.027 6.11-6.396z"/></svg>',
  close: '<svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true" fill="currentColor"><path d="m21.474 3.467-.942-.941L12 11.059 3.466 2.526l-.94.941L11.059 12l-8.533 8.532.94.942L12 12.941l8.532 8.533.942-.942L12.941 12z"/></svg>',
  add: '<svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true" fill="currentColor"><path d="M11 5.3H6.7V1H5.3v4.3H1v1.4h4.3V11h1.4V6.7H11z"/></svg>',
};

function el(tag, className, attrs = {}) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  Object.entries(attrs).forEach(([k, v]) => node.setAttribute(k, v));
  return node;
}

const isMedia = (n) => n.matches('picture, img') || (n.matches('p') && !!n.querySelector('picture, img'));

function buildSlide(row, i) {
  const slide = el('div', 'content-slider-slide', { role: 'group', 'aria-roledescription': 'slide' });
  const card = el('div', 'content-slider-card');
  const media = el('div', 'content-slider-media');
  const title = el('div', 'content-slider-title');
  const nodes = [...row.querySelectorAll(':scope > div > *')];
  const h = nodes.find((n) => /^H[1-6]$/.test(n.tagName));
  const link = h && h.querySelector('a[href]');
  const href = link ? link.getAttribute('href') : null;
  // card-as-link: read the title link, then unwrap it (EW6); the title box becomes the link
  if (link) link.replaceWith(...link.childNodes);
  const tbox = href ? el('a', 'content-slider-title-link', { href }) : el('div', 'content-slider-title-link');
  // text-cell copy (prices) and copy links (shop CTAs) follow the card link: no nested anchors;
  // media-cell notes keep their place in the title box
  const extra = el('div', 'content-slider-extra');
  // image footnotes: link-free paragraphs in the picture's own cell (a "<sup>n</sup>" reference
  // line, "n. text" notes) — the source's disclaimer layer over the slide image
  const picCell = nodes.find(isMedia)?.parentElement;
  const notes = [];
  nodes.forEach((n) => {
    if (isMedia(n)) {
      const img = href ? el('a', 'content-slider-img', { href, 'aria-hidden': 'true', tabindex: '-1' })
        : el('div', 'content-slider-img');
      img.append(n);
      media.append(img);
    } else if (n !== h && n.parentElement === picCell && !n.querySelector('a')) {
      if (!(n.querySelector('sup') && /^[\d\s,]+$/.test(n.textContent))) notes.push(n);
    } else if (n !== h && n.parentElement !== row.firstElementChild) extra.append(n);
    else tbox.append(n);
  });
  if (notes.length && media.children.length) {
    const discl = el('div', 'discl');
    const scroll = el('div', 'discl-scroll');
    const body = el('div', 'discl-body');
    const ol = el('ol');
    notes.forEach((n) => {
      const item = el('li');
      item.append(n);
      ol.append(item);
    });
    body.append(ol);
    scroll.append(body);
    const close = el('button', 'discl-close', {
      type: 'button', 'aria-label': 'Fußnote schließen',
    });
    close.innerHTML = ICON.close;
    close.addEventListener('click', () => { discl.hidden = true; });
    discl.append(scroll, close);
    media.append(discl);
  }
  if (href && media.children.length) {
    const wrap = el('div', 'content-slider-btnwrap');
    const open = el('a', 'content-slider-open', { href, 'aria-hidden': 'true', tabindex: '-1' });
    open.innerHTML = ICON.open;
    wrap.append(open);
    media.prepend(wrap);
  }
  title.append(tbox);
  if (extra.children.length) title.append(extra);
  if (media.children.length) card.append(media);
  card.append(title);
  slide.append(card);
  slide.id = `content-slider-slide-${i}`;
  return slide;
}

export default function decorate(block) {
  if (block.querySelector(':scope > .content-slider-main')) return; // re-entrant
  const copy = el('div', 'content-slider-copy');
  const main = el('div', 'content-slider-main', { role: 'region', 'aria-roledescription': 'carousel', 'aria-label': 'Karussell' });
  const top = el('div', 'content-slider-top');
  const body = el('div', 'content-slider-body');
  const track = el('div', 'content-slider-track');
  let chips = null;
  const slides = [];
  [...block.children].forEach((row) => {
    const cells = [...row.children];
    // a slide carries a picture or a slide title (h3-h6); an h2 row is the section copy
    if (row.querySelector('h3, h4, h5, h6, picture, img')) {
      slides.push(buildSlide(row, slides.length));
    } else if (cells.length === 1 && row.querySelector('ul, ol') && !chips) {
      [chips] = row.querySelectorAll('ul, ol');
    } else {
      cells.forEach((c) => copy.append(...c.childNodes));
    }
    row.remove();
  });
  slides.forEach((s) => track.append(s));

  // filter chips: the authored list items carry the labels (role=button hosts, not <button>: EW7)
  if (chips) {
    chips.classList.add('content-slider-chips');
    chips.setAttribute('aria-label', 'Filter');
    [...chips.children].forEach((li, i) => {
      li.classList.add('content-slider-chip');
      li.classList.toggle('is-sel', i === 0);
      li.setAttribute('role', 'button');
      li.setAttribute('tabindex', '0');
      li.setAttribute('aria-pressed', i === 0 ? 'true' : 'false');
      const icon = el('span', 'content-slider-chip-icon');
      icon.innerHTML = i === 0 ? ICON.check : ICON.add;
      li.prepend(icon);
    });
    top.append(chips);
  }
  const count = el('span', 'content-slider-count', { 'aria-hidden': 'true' });
  const strong = el('strong');
  strong.textContent = `${slides.length} von ${slides.length}`;
  count.append(strong, ' Details');
  top.append(count);

  const arrows = el('div', 'content-slider-arrows');
  const prev = el('button', 'content-slider-arrow', { type: 'button', 'aria-label': 'Zum vorherigen Inhalt' });
  const next = el('button', 'content-slider-arrow', { type: 'button', 'aria-label': 'Zum nächsten Inhalt' });
  prev.innerHTML = ICON.prev;
  next.innerHTML = ICON.next;
  arrows.append(prev, next);

  const lentils = el('div', 'content-slider-lentils lentils');
  const pill = el('div', 'lentils-pill');
  const lrow = el('div', 'lentils-row');
  const dots = slides.map((s, i) => {
    const dot = el('button', 'lentil', {
      type: 'button', role: 'radio', 'aria-checked': i === 0 ? 'true' : 'false', 'aria-label': `carousel slide ${i + 1}`,
    });
    dot.addEventListener('click', () => track.scrollTo({ left: s.offsetLeft - slides[0].offsetLeft, behavior: 'smooth' }));
    lrow.append(dot);
    return dot;
  });
  pill.append(lrow);
  lentils.append(pill);
  body.append(lentils, track);
  main.append(arrows);
  if (chips) main.append(top);
  main.append(body);
  if (copy.children.length) block.append(copy);
  block.append(main);
  if (!chips) block.classList.add('no-chips');

  const step = () => (slides[1] ? slides[1].offsetLeft - slides[0].offsetLeft : track.clientWidth);
  const perView = () => Math.max(1, Math.round(track.clientWidth / step()));
  prev.addEventListener('click', () => track.scrollBy({ left: -step() * perView(), behavior: 'smooth' }));
  next.addEventListener('click', () => track.scrollBy({ left: step() * perView(), behavior: 'smooth' }));
  const update = () => {
    const box = track.getBoundingClientRect();
    let current = 0;
    slides.forEach((s, i) => {
      const card = s.firstElementChild.getBoundingClientRect();
      s.classList.toggle('is-dim', card.left < box.left - 2 || card.right > box.right + 2);
      if (card.left <= box.left + card.width / 2) current = i;
    });
    dots.forEach((d, i) => d.setAttribute('aria-checked', i === current ? 'true' : 'false'));
    prev.disabled = track.scrollLeft <= 2;
    next.disabled = track.scrollLeft + track.clientWidth >= track.scrollWidth - 2;
  };
  track.addEventListener('scroll', update, { passive: true });
  if ('ResizeObserver' in window) new ResizeObserver(update).observe(track);
  requestAnimationFrame(update);
  if (chips) {
    [...chips.children].forEach((li) => {
      const select = () => {
        [...chips.children].forEach((o) => {
          const on = o === li;
          o.classList.toggle('is-sel', on);
          o.setAttribute('aria-pressed', on ? 'true' : 'false');
          o.querySelector('.content-slider-chip-icon').innerHTML = on ? ICON.check : ICON.add;
        });
      };
      li.addEventListener('click', select);
      li.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          select();
        }
      });
    });
  }
}
