/**
 * focus-teaser — media beside a teaser text (source: focus teaser section).
 * One row: [picture | kicker paragraph (optional, before the heading), heading, copy
 * paragraphs, link paragraph (after the copy)]. The picture links to the link's target.
 * Variant `media-left`: picture on the left from 960px (default right).
 * Image footnotes: paragraphs right after the picture — a reference line ("<sup>n</sup>") and
 * note paragraphs ("n. text") — become the footnote overlay on the picture (source disclaimer
 * layer, open on load, closable).
 * Decode tier: template-slotted.
 */

function el(tag, className, attrs = {}) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  Object.entries(attrs).forEach(([k, v]) => node.setAttribute(k, v));
  return node;
}

const SVG_CLOSE = '<svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true" fill="currentColor"><path d="m21.474 3.467-.942-.941L12 11.059 3.466 2.526l-.94.941L11.059 12l-8.533 8.532.94.942L12 12.941l8.532 8.533.942-.942L12.941 12z"/></svg>';

const isPicture = (n) => n.matches('picture, img') || (n.matches('p') && !!n.querySelector('picture, img'));
const isLinkRow = (n) => n.matches('p') && n.querySelector('a')
  && n.textContent.trim() === n.querySelector('a').textContent.trim();

export default function decorate(block) {
  if (block.querySelector(':scope > .focus-teaser-inner')) return; // re-entrant
  const inner = el('div', 'focus-teaser-inner');
  const media = el('div', 'focus-teaser-media media');
  const text = el('div', 'focus-teaser-text');
  const kicker = el('div', 'focus-teaser-kicker tlink-wrap');
  const head = el('div', 'focus-teaser-heading');
  const copy = el('div', 'focus-teaser-copy rt');
  const link = el('div', 'focus-teaser-link tlink-wrap');
  let pic = null;
  let refs = null;
  const notes = [];
  // a paragraph in the picture's own cell, before any text
  const inMediaCell = (n) => pic && !head.children.length && !kicker.children.length
    && n.parentElement === pic.parentElement;
  [...block.querySelectorAll(':scope > div > div > *')].forEach((n) => {
    if (isPicture(n)) pic = n;
    else if (inMediaCell(n) && n.querySelector('sup') && /^[\d\s,]+$/.test(n.textContent)) refs = n;
    else if (inMediaCell(n) && !n.querySelector('a')) notes.push(n);
    else if (/^H[1-6]$/.test(n.tagName)) head.append(n);
    else if (!head.children.length) kicker.append(n);
    else if (isLinkRow(n) && !n.nextElementSibling) link.append(n);
    else copy.append(n);
  });
  const target = link.querySelector('a[href]') || head.querySelector('a[href]');
  if (pic) {
    const box = el(target ? 'a' : 'div', 'focus-teaser-img');
    if (target) {
      box.href = target.getAttribute('href');
      box.setAttribute('tabindex', '-1');
      box.setAttribute('aria-hidden', 'true');
    }
    box.append(pic);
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
        const item = el('li');
        item.append(n);
        ol.append(item);
      });
      body.append(ol);
      scroll.append(body);
      const close = el('button', 'discl-close', {
        type: 'button', 'aria-label': 'Fußnote schließen',
      });
      close.innerHTML = SVG_CLOSE;
      close.addEventListener('click', (e) => {
        e.preventDefault();
        discl.hidden = true;
      });
      discl.append(scroll, close);
      box.append(discl);
    }
    media.append(box);
    inner.append(media);
  }
  [kicker, head, copy, link].forEach((part) => { if (part.children.length) text.append(part); });
  inner.append(text);
  [...block.children].forEach((r) => r.remove());
  block.append(inner);
}
