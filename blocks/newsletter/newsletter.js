/**
 * newsletter — dark sign-up band (source: newsletter signup section).
 * One cell: heading, copy, CTA paragraph (bold link = light button on dark).
 * Variant `cta`: heading + button only — keeps the source's empty copy slot height.
 * Decode tier: template-slotted.
 */

function el(tag, className) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  return node;
}

export default function decorate(block) {
  if (block.querySelector(':scope > .newsletter-inner')) return; // re-entrant
  const inner = el('div', 'newsletter-inner');
  const head = el('div', 'newsletter-head');
  const copy = el('div', 'newsletter-copy rt');
  const cta = el('div', 'newsletter-cta');
  [...block.querySelectorAll(':scope > div > div > *')].forEach((n) => {
    if (/^H[1-6]$/.test(n.tagName)) head.append(n);
    else if (n.matches('.button-wrapper')) cta.append(n);
    else copy.append(n);
  });
  [...block.children].forEach((r) => r.remove());
  block.classList.add('on-dark');
  inner.append(head);
  if (copy.children.length) inner.append(copy);
  if (cta.children.length) inner.append(cta);
  block.append(inner);
}
