/**
 * teaser — editorial teaser.
 * Default (power teaser): one row [copy | media]. Copy: kicker paragraph(s) before the heading,
 * heading, body copy, CTA paragraphs. Media: picture, then optional disclaimer paragraphs that
 * render as the image's footnote overlay. Dark card (on-dark).
 * Variant `heading`: one cell [heading, lead copy] — the heading section (h3 + lead); a cell that
 * opens with copy is all copy (a later heading stays in the copy, source richtext h3).
 * Variant `split` (light): [copy | media] — media bleeds right from 960px, copy left (source:
 * dealer service appointment teaser). Variant `compact` (light): [media | copy] — small rounded
 * image beside the copy, centred band (source: dealer cross link).
 * Variant `rich` (source: program power teaser with several copy paragraphs): rich-text paragraph
 * rhythm; a closing text-link paragraph sits in the button row (source copy-item link).
 * Variant `light` (source: article power teaser): the power-teaser grid on the page background
 * (ink copy, no dark card); a list of icon rows (`:mail:` text) becomes the bullets slot.
 * Decode tier: template-slotted.
 */

const SVG_CLOSE = '<svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true" fill="currentColor"><path d="m21.474 3.467-.942-.941L12 11.059 3.466 2.526l-.94.941L11.059 12l-8.533 8.532.94.942L12 12.941l8.532 8.533.942-.942L12.941 12z"/></svg>';

function el(tag, className, attrs = {}) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  Object.entries(attrs).forEach(([k, v]) => node.setAttribute(k, v));
  return node;
}

/* bullet icons missing from /icons (frozen; foundation request): presentational inline SVG */
const ICONS = {
  mail: '<svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true" fill="currentColor"><path d="M22.08 4H1.92a.92.92 0 0 0-.92.92v14.16a.92.92 0 0 0 .92.92h20.16a.92.92 0 0 0 .92-.92V4.92a.92.92 0 0 0-.92-.92m-1.35 1.33-7.51 7.5h-2.44l-7.51-7.5zM2.33 18.67V6.27l7.89 7.9h3.56l7.89-7.9v12.4z"/></svg>',
  'customer-center': '<svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true" fill="currentColor"><path d="m22.61 21.71-.91-5.32a2.42 2.42 0 0 0-1.28-1.68l-2.21-1.06a8.3 8.3 0 0 0 1.53-2.77 2.8 2.8 0 0 0-.08-5.12 8.09 8.09 0 0 0-15.73 2.4h1.33a6.77 6.77 0 1 1 8.83 6.67.69.69 0 0 0-.58-.33h-2a.7.7 0 0 0-.7.7v.91a.7.7 0 0 0 .7.7h2a.69.69 0 0 0 .68-.62 8.2 8.2 0 0 0 3-1.59l2.62 1.25a1.12 1.12 0 0 1 .56.75l.92 5.3s-5.08.39-9.31.39c-4.86 0-9.26-.39-9.3-.39l.91-5.29a1.07 1.07 0 0 1 .54-.74l3.44-1.65a7 7 0 0 1-1.1-.95l-2.92 1.45a2.42 2.42 0 0 0-1.25 1.69l-.91 5.28a1.33 1.33 0 0 0 .25 1.06 1.3 1.3 0 0 0 .94.51s4.5.4 9.42.4c4.28 0 9.36-.39 9.4-.4a1.31 1.31 0 0 0 1.21-1.55"/><path d="M12 13.65a5.09 5.09 0 0 0 5.29-5.29A5.11 5.11 0 0 0 12 3.08a5.12 5.12 0 0 0-5.28 5.28A5.12 5.12 0 0 0 12 13.65m0-9.24a3.79 3.79 0 0 1 4 3.95 3.76 3.76 0 0 1-4 4 3.79 3.79 0 0 1-3.95-4A3.79 3.79 0 0 1 12 4.41"/></svg>',
  timer: '<svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true" fill="currentColor"><path d="M13.364 1.42a10.7 10.7 0 0 1 1.902.428 11 11 0 0 1 1.192.463l-.555 1.209a10 10 0 0 0-1.046-.406 9.4 9.4 0 0 0-1.665-.374zm4.943 1.978a10.6 10.6 0 0 1 2.266 2.26l-1.07.79a9.3 9.3 0 0 0-1.982-1.978zm3.369 4.12a10.7 10.7 0 0 1 .896 3.071l-1.318.177a9.4 9.4 0 0 0-.785-2.689zm-9.013-1.92v6.335l4.337.001v1.33l-5.666-.001V5.598zM12 1.335v1.33a9.335 9.335 0 1 0 9.331 9.605l.004-.27h1.33a10.665 10.665 0 1 1-10.95-10.661z"/></svg>',
};

function inlineIcons(scope) {
  scope.querySelectorAll('span.icon').forEach((span) => {
    const name = [...span.classList].find((c) => c.startsWith('icon-'))?.slice(5);
    if (ICONS[name]) span.innerHTML = ICONS[name];
  });
}

const isMedia = (n) => n.matches('picture, img') || (n.matches('p') && !!n.querySelector('picture, img'));
const isCta = (n) => n.matches('p.button-wrapper');

/** media box: picture + disclaimer overlay built from the paragraphs that follow it */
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
  if (block.querySelector(':scope > .teaser-heading')) return; // re-entrant
  wrapBareCells(block);
  const cells = [...block.querySelectorAll(':scope > div > div')];
  const heading = el('div', 'teaser-heading');
  const kicker = el('div', 'teaser-kicker');
  const copy = el('div', 'teaser-copy');
  const buttons = el('div', 'teaser-buttons');
  const bullets = el('div', 'teaser-bullets');
  const look = block.classList.contains('light') ? 'light' : '';
  let media = null;
  // heading variant without a heading (source heading section with lead copy only): all copy
  // or whose cell opens with copy (a later heading is an in-copy heading, source richtext h3)
  const first = block.querySelector(':scope > div > div > *');
  let seenHeading = block.classList.contains('heading')
    && (!block.querySelector('h1, h2, h3, h4, h5, h6') || !(first && /^H[1-6]$/.test(first.tagName)));
  cells.forEach((cell) => {
    const nodes = [...cell.children];
    if (nodes.some(isMedia)) {
      media = buildMedia(nodes, 'teaser-media');
      return;
    }
    nodes.forEach((n) => {
      if (/^H[1-6]$/.test(n.tagName) && !seenHeading) {
        seenHeading = true;
        heading.append(n);
      } else if (!seenHeading) {
        kicker.append(n);
      } else if (isCta(n)) buttons.append(n);
      else if (look && n.matches('ul') && n.querySelector('span.icon')) bullets.append(n);
      else copy.append(n);
    });
  });
  if (block.classList.contains('rich') && !buttons.children.length) {
    const last = copy.lastElementChild;
    const a = last && last.matches('p') && last.querySelector('a[href]');
    if (a && last.textContent.trim() === a.textContent.trim()) buttons.append(last);
  }
  [...block.children].forEach((row) => row.remove());
  const light = ['split', 'compact'].some((v) => block.classList.contains(v));
  if (light && media) {
    // light variants: the image links to the teaser's first link (source: linked teaser image)
    const target = [...kicker.querySelectorAll('a[href]'), ...heading.querySelectorAll('a[href]'),
      ...copy.querySelectorAll('a[href]'), ...buttons.querySelectorAll('a[href]')][0];
    // the link holds the whole media box — picture, reference badge and footnote overlay (source
    // linked teaser image wraps its disclaimer overlay); the overlay's close button stays a button
    if (target && media.querySelector('picture, img')) {
      // footnote numbers in the overlay (source: "1." before each note), from the reference badge
      const nums = [...media.querySelectorAll('.media-refs sup')].map((sup) => sup.textContent.trim());
      media.querySelectorAll('.discl li').forEach((li, i) => {
        li.prepend(el('span', 'discl-num'));
        li.firstChild.textContent = `${nums[i] || i + 1}.`;
      });
      const a = el('a', 'teaser-media-link', { href: target.getAttribute('href') });
      a.append(...media.childNodes);
      media.append(a);
      a.querySelector('.discl-close')?.addEventListener('click', (e) => e.preventDefault());
    }
  }
  if (!light && !look && !block.classList.contains('heading')) {
    block.classList.add('on-dark');
    block.append(el('div', 'teaser-bg'));
  }
  if (kicker.children.length) heading.prepend(kicker);
  block.append(heading);
  if (media) block.append(media);
  if (copy.children.length) block.append(copy);
  if (bullets.children.length) {
    inlineIcons(bullets);
    block.append(bullets);
  }
  if (buttons.children.length) block.append(buttons);
}
