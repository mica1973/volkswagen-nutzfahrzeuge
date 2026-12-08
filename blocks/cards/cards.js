/**
 * cards — editorial teaser cards (source: editorial teaser, "Das könnte Sie auch interessieren").
 * One row per card: [picture (+ footnote-reference paragraph of <sup> numbers, + disclaimer
 * paragraphs) | kicker link paragraph, heading link].
 * The picture links to the heading's target. 3 columns from 960px; a swipe slider with dots
 * below.
 * Variant `grid` (source: magazine teaser grid): every card shows, wrapping rows (1 / 2 / 3
 *   columns), 16:9 images, the title link paragraph under the image; no slider.
 * Decode tier: reconstructive (repeat group = one card per row).
 */

const SVG_CLOSE = '<svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true" fill="currentColor"><path d="m21.474 3.467-.942-.941L12 11.059 3.466 2.526l-.94.941L11.059 12l-8.533 8.532.94.942L12 12.941l8.532 8.533.942-.942L12.941 12z"/></svg>';

function el(tag, className, attrs = {}) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  Object.entries(attrs).forEach(([k, v]) => node.setAttribute(k, v));
  return node;
}

const isMedia = (n) => n.matches('picture, img') || (n.matches('p') && !!n.querySelector('picture, img'));

function buildCard(row, kickerInCard = false) {
  const li = el('li', 'cards-card');
  const media = el('div', 'cards-img media');
  const kicker = el('div', 'cards-kicker tlink-wrap');
  const title = el('div', 'cards-title');
  const notes = [];
  let refs = null;
  let pic = null;
  [...row.querySelectorAll(':scope > div > *')].forEach((n) => {
    if (isMedia(n)) pic = n;
    else if (/^H[1-6]$/.test(n.tagName)) title.append(n);
    else if (pic && n.querySelector('sup') && /^[\d\s,]+$/.test(n.textContent)) refs = n;
    else if (pic && !n.querySelector('a') && !title.children.length && !kicker.children.length) {
      notes.push(n);
    } else if (!title.children.length) kicker.append(n);
    else title.append(n);
  });
  const target = title.querySelector('a[href]') || kicker.querySelector('a[href]');
  if (pic) {
    const link = el(target ? 'a' : 'div', 'cards-img-link');
    if (target) {
      link.href = target.getAttribute('href');
      if (!notes.length) {
        link.setAttribute('tabindex', '-1');
        link.setAttribute('aria-hidden', 'true');
      }
    }
    link.append(pic);
    media.append(link);
    if (refs) {
      const badge = el('div', 'media-refs');
      badge.append(refs);
      link.append(badge);
    }
    if (notes.length) {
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
      const close = el('button', 'discl-close', { type: 'button', 'aria-label': 'Fußnote schließen' });
      close.innerHTML = SVG_CLOSE;
      close.addEventListener('click', (e) => {
        e.preventDefault();
        discl.hidden = true;
      });
      discl.append(scroll, close);
      link.append(discl);
    }
    li.append(media);
  }
  // text-only teaser (`text-teasers`, not `offer`): the eyebrow paragraph is the source's white
  // pill on the card's top edge (inside the white card, positioned in CSS)
  if (kickerInCard && !pic && kicker.children.length) {
    [...kicker.children].forEach((k) => k.classList.add('cards-eyebrow'));
    title.prepend(...kicker.children);
    li.classList.add('eyebrow');
  }
  if (kicker.children.length) li.append(kicker);
  li.append(title);
  return li;
}

export default function decorate(block) {
  if (block.querySelector(':scope > .cards-list')) return; // re-entrant
  const rows = [...block.children];
  const list = el('ul', 'cards-list');
  const kickerInCard = block.classList.contains('text-teasers') && !block.classList.contains('offer');
  const cards = rows.map((r) => buildCard(r, kickerInCard));
  cards.forEach((c) => list.append(c));
  rows.forEach((r) => r.remove());
  const lentils = el('div', 'cards-lentils lentils');
  const pill = el('div', 'lentils-pill');
  const lrow = el('div', 'lentils-row');
  const dots = cards.map((card, i) => {
    const dot = el('button', 'lentil', {
      type: 'button',
      role: 'radio',
      'aria-checked': i === 0 ? 'true' : 'false',
      'aria-label': `Seiten der Mediengalerie ${i + 1}`,
    });
    dot.addEventListener('click', () => {
      list.scrollTo({ left: card.offsetLeft - cards[0].offsetLeft, behavior: 'smooth' });
    });
    lrow.append(dot);
    return dot;
  });
  pill.append(lrow);
  lentils.append(pill);
  block.append(list, lentils);
  const update = () => {
    const box = list.getBoundingClientRect();
    let current = 0;
    cards.forEach((c, i) => {
      if (c.getBoundingClientRect().left <= box.left + c.offsetWidth / 2) current = i;
    });
    cards.forEach((c, i) => c.classList.toggle('is-current', i === current));
    dots.forEach((d, i) => d.setAttribute('aria-checked', i === current ? 'true' : 'false'));
  };
  list.addEventListener('scroll', update, { passive: true });
  update();
}
