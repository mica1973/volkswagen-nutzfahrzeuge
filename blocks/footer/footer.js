/**
 * footer — the source footer: three link columns, legal row, copyright, disclaimer band.
 * Contract: design/components/footer.json
 */
import { getMetadata } from '../../scripts/aem.js';
import { loadFragment } from '../fragment/fragment.js';

const ROLES = ['links', 'legal', 'copyright', 'disclaimer'];

function el(tag, className, attrs = {}) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  Object.entries(attrs).forEach(([k, v]) => node.setAttribute(k, v));
  return node;
}

function contentOf(section) {
  if (!section) return [];
  const wrappers = section.querySelectorAll(':scope > .default-content-wrapper');
  if (wrappers.length) return [...wrappers].flatMap((w) => [...w.children]);
  return [...section.children];
}

/**
 * loads and decorates the footer
 * @param {Element} block The footer block element
 */
export default async function decorate(block) {
  const footerMeta = getMetadata('footer');
  const footerPath = footerMeta ? new URL(footerMeta, window.location).pathname : '/footer';
  const fragment = await loadFragment(footerPath);
  if (!fragment) return;

  const sections = [...fragment.querySelectorAll(':scope > .section')];
  const s = {};
  sections.forEach((section, i) => {
    const role = ROLES.find((r) => section.classList.contains(r)) || ROLES[i];
    if (role && !s[role]) s[role] = section;
  });

  block.textContent = '';
  const wrap = el('div', 'footer-wrap');
  const body = el('div', 'footer-body');

  // link columns: each heading opens a column, the following nodes join it
  const main = el('div', 'footer-main');
  let col;
  contentOf(s.links).forEach((node) => {
    if (/^H[1-6]$/.test(node.tagName) || !col) {
      col = el('nav', 'footer-col');
      main.append(col);
    }
    col.append(node);
  });
  // the source sets each link label in an inner span (the link box carries the padding)
  main.querySelectorAll('.footer-col li a').forEach((link) => {
    const label = el('span');
    label.append(...link.childNodes);
    link.append(label);
  });
  main.querySelectorAll('.footer-col').forEach((c) => {
    const h = c.querySelector('h1, h2, h3, h4, h5, h6');
    if (h) {
      h.id = h.id || `footer-${Math.random().toString(36).slice(2, 8)}`;
      c.setAttribute('aria-labelledby', h.id);
    }
  });

  // legal row
  const bottom = el('nav', 'footer-bottom', {
    'aria-label': 'Zusätzliche Navigation im Seitenfuß',
  });
  const lang = el('div', 'footer-lang');
  lang.append(el('nav', '', { 'aria-label': 'Sprache wechseln' }));
  const legal = el('div', 'footer-legal');
  contentOf(s.legal).forEach((node) => legal.append(node));
  legal.querySelectorAll('a[href*="withdrawal"]').forEach((a) => {
    a.closest('li')?.classList.add('is-withdraw');
  });
  bottom.append(lang, legal);

  // copyright
  const copy = el('div', 'footer-copy');
  const copyIn = el('div');
  contentOf(s.copyright).forEach((node) => copyIn.append(node));
  copy.append(copyIn);
  body.append(main, bottom, copy);

  // disclaimer band: page footnotes (a `footnotes` block in main) first, then the generic text
  const discl = el('div', 'footer-discl');
  const disclSection = el('section');
  const list = el('div', 'footer-discl-list');
  const generic = el('div', 'footer-discl-generic');
  const genericText = el('div');
  contentOf(s.disclaimer).forEach((node) => {
    if (/^H[1-6]$/.test(node.tagName) && !disclSection.children.length) disclSection.append(node);
    else genericText.append(node);
  });
  generic.append(el('span'), genericText);
  // the source keeps "z. B." unbroken in its own span (DisclaimersWithSafewords)
  const walker = document.createTreeWalker(genericText, NodeFilter.SHOW_TEXT);
  const hits = [];
  while (walker.nextNode()) {
    if (walker.currentNode.nodeValue.includes('z.\u00a0B.')) hits.push(walker.currentNode);
  }
  hits.forEach((node) => {
    const at = node.nodeValue.indexOf('z.\u00a0B.');
    const word = node.splitText(at);
    word.splitText(5);
    const nb = el('span', 'nb');
    word.replaceWith(nb);
    nb.append(word);
  });
  document.querySelectorAll('main .footnotes').forEach((notes) => {
    const wrapper = notes.closest('.footnotes-wrapper') || notes;
    list.append(notes);
    if (wrapper !== notes && !wrapper.children.length) wrapper.remove();
  });
  list.append(generic);
  disclSection.append(list);
  discl.append(disclSection);

  wrap.append(body, discl);
  block.append(wrap);
}
