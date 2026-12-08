/**
 * action-bar — floating bottom action bar (source: horizontalNbab).
 * One row per action: a link paragraph (bold = the main action). Hidden at rest; it slides in
 * once the page is scrolled past the stage (800 px, the header's scrolled threshold) and hides
 * again at the top. Below 960px only the main action shows, the others sit behind "Mehr".
 * Variant `release` (source: article nbab): the bar sits in a visually-hidden wrapper at rest and
 * is released past 350 px (fade + slide up 104 px, 400 ms); main action rightmost, the other
 * actions as text links; leading `:login:` / `:profile:` tokens render the source icons.
 * Variant `pinned` (with `release`; source: nbab on a page without a stage, e.g. the order portal):
 * the release bar visible at rest (no scroll threshold); `:car:` / `:contact:` tokens render the
 * source icons.
 * @ew-exempt "Mehr" toggle label: UI chrome of the bar, not authored text.
 * Decode tier: template-slotted.
 */

const SVG_MORE = '<svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true" fill="currentColor"><path d="M3 17a1 1 0 1 1 0 2 1 1 0 0 1 0-2m18.5.335v1.33H6v-1.33zM3 11a1 1 0 1 1 0 2 1 1 0 0 1 0-2m18.5.335v1.33H6v-1.33zM3 5a1 1 0 1 1 0 2 1 1 0 0 1 0-2m18.5.335v1.33H6v-1.33z"/></svg>';
const THRESHOLD = 800;
const RELEASE_AT = 350;
/* icons missing from /icons (frozen; foundation request): presentational inline SVG */
const ICONS = {
  login: '<svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true" fill="currentColor"><path d="m12.22 6.86-1 .95c1.32 1.24 2.34 2.22 3.09 3 .21.22.41.41.57.59H1v1.32h13.9l-.54.55c-.75.74-1.77 1.72-3.09 3l1 .95C15.59 14 17 12.57 17 12s-1.41-2-4.78-5.14"/><path d="M12 1A11 11 0 0 0 1.77 8h1.44a9.67 9.67 0 1 1 0 8H1.77A11 11 0 1 0 12 1"/></svg>',
  profile: '<svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true" fill="currentColor"><path fill-rule="evenodd" d="M15.67 7c0 2.232-1.599 3.67-3.67 3.67S8.33 9.232 8.33 7 9.93 3.33 12 3.33c2.071 0 3.67 1.438 3.67 3.67M17 7c0 3.01-2.239 5-5 5s-5-1.99-5-5 2.239-5 5-5 5 1.99 5 5m-.76 6.263 3.023 1.395c.413.19.7.578.763 1.028l.664 4.76c-1.667.067-5.808.221-8.69.221-2.866 0-7.008-.154-8.682-.222l.712-4.772c.066-.443.35-.824.755-1.013l2.992-1.396-.562-1.205-2.992 1.396a2.67 2.67 0 0 0-1.509 2.022l-.739 4.955a1.164 1.164 0 0 0 1.103 1.335c1.53.062 5.913.23 8.922.23 3.026 0 7.406-.168 8.928-.23a1.163 1.163 0 0 0 1.104-1.324l-.689-4.94a2.67 2.67 0 0 0-1.523-2.053l-3.024-1.394z" clip-rule="evenodd"/></svg>',
  car: '<svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true" fill="currentColor"><circle cx="12" cy="15.61" r="1"/><path d="m23.78 9.21-.12-1.33-2.16.18-.23-1.4A6.8 6.8 0 0 0 20 3.74L18.36 1.5a1.25 1.25 0 0 0-1-.5H6.64a1.25 1.25 0 0 0-1 .46l-1.51 1.9a6.74 6.74 0 0 0-1.41 3.18l-.24 1.54-2.13-.16H.29l-.07.66v.67l2.05.16L2 11.1v10.28A1.62 1.62 0 0 0 3.61 23h3a1.64 1.64 0 0 0 1.62-1.64v-.48h7.56v.5A1.63 1.63 0 0 0 17.4 23h3a1.62 1.62 0 0 0 1.6-1.62V11.1l-.28-1.73zM4 6.75A5.37 5.37 0 0 1 5.17 4.2l1.51-1.87h10.64L19 4.53a5.5 5.5 0 0 1 1 2.35l.21 1.27a133 133 0 0 1-16.36 0zm16.64 4.46v2.89c-1.54.22-3.13.4-4.76.52l.1 1.32c1.59-.12 3.15-.29 4.66-.5v5.94a.29.29 0 0 1-.28.29h-3a.29.29 0 0 1-.29-.29v-1.83H6.89v1.81a.31.31 0 0 1-.29.31h-3a.29.29 0 0 1-.28-.29v-5.92a64 64 0 0 0 4.77.5l.09-1.32c-1.67-.12-3.3-.3-4.86-.52v-2.91l.28-1.72q4.1.26 8.21.26c2.86 0 5.72-.1 8.57-.28z"/></svg>',
  contact: '<svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true" fill="currentColor"><path d="M9.9 4.8h-.12a4.37 4.37 0 1 1 5.74 4.73 6 6 0 0 0-.37-1.27 3.06 3.06 0 1 0-4.05-3.33 6 6 0 0 0-1.2-.13M23 16.08l-.76-3.84a3.17 3.17 0 0 0-2-2.36l-1.88-.71-.46 1.25 1.87.7a1.83 1.83 0 0 1 1.13 1.38l.76 3.86c-.7 0-1.77.07-2.55.09a3.6 3.6 0 0 1 .19.66l.14.66 2.28-.08a1.4 1.4 0 0 0 1-.51 1.35 1.35 0 0 0 .28-1.1M5.5 10.52a4.39 4.39 0 1 1 4.39 4.4 4.4 4.4 0 0 1-4.39-4.4m1.33 0a3.06 3.06 0 1 0 3.06-3.06 3.06 3.06 0 0 0-3.06 3.06m7 11.1c-2.63.06-5.27.06-7.9 0l-1.34-.05c-.74 0-1.49 0-2.23-.09l.77-3.84a1.85 1.85 0 0 1 1.17-1.38l1.87-.71-.5-1.25-1.88.7a3.2 3.2 0 0 0-2 2.37L1 21.21a1.32 1.32 0 0 0 .26 1.09 1.34 1.34 0 0 0 1 .52q3.81.18 7.63.18c2.54 0 5.09-.06 7.61-.18a1.35 1.35 0 0 0 1.26-1.61L18 17.37A3.19 3.19 0 0 0 16 15l-1.87-.7-.47 1.24 1.88.71a1.87 1.87 0 0 1 1.17 1.38l.75 3.86c-.77 0-1.54.06-2.32.08z"/></svg>',
};

function el(tag, className, attrs = {}) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  Object.entries(attrs).forEach(([k, v]) => node.setAttribute(k, v));
  return node;
}

/**
 * pinned: the delivery pipeline unwraps a cell's single paragraph, so the bold main action
 * arrives as a bare <strong><a> the page's button pass never sees — give it the button-wrapper
 * paragraph and the primary button classes, moving the authored nodes (EW1)
 */
function wrapBareActions(block) {
  block.querySelectorAll(':scope > div > div').forEach((cell) => {
    // bare <strong> in the cell, or the <p> the block loader wraps around it
    const strong = cell.querySelector(':scope > strong, :scope > p:not(.button-wrapper) > strong');
    const a = strong && strong.querySelector(':scope > a[href]');
    if (!a || strong.parentElement.textContent.trim() !== a.textContent.trim()) return;
    const p = strong.parentElement.matches('p') ? strong.parentElement : el('p');
    p.classList.add('button-wrapper');
    a.classList.add('button', 'primary');
    a.title = a.title || a.textContent.trim();
    strong.replaceWith(a);
    if (!p.parentElement) {
      a.replaceWith(p);
      p.append(a);
    }
  });
}

export default function decorate(block) {
  if (block.querySelector(':scope > .action-bar-inner')) return; // re-entrant
  if (block.classList.contains('pinned')) wrapBareActions(block);
  const inner = el('div', 'action-bar-inner');
  const subs = el('div', 'action-bar-subs');
  [...block.querySelectorAll(':scope > div > div > *')].forEach((n) => {
    const wrap = el('div', n.matches('.button-wrapper') ? 'action-bar-main' : 'action-bar-sub');
    wrap.append(n);
    if (wrap.classList.contains('action-bar-main')) inner.prepend(wrap);
    else subs.append(wrap);
  });
  [...block.children].forEach((r) => r.remove());
  if (subs.children.length) {
    const more = el('button', 'action-bar-more', { type: 'button', 'aria-expanded': 'false' });
    more.innerHTML = `${SVG_MORE}<span>Mehr</span>`;
    more.addEventListener('click', () => {
      const open = more.getAttribute('aria-expanded') !== 'true';
      more.setAttribute('aria-expanded', open ? 'true' : 'false');
      block.classList.toggle('is-more', open);
    });
    inner.append(subs, more);
  }
  block.append(inner);
  block.querySelectorAll('span.icon').forEach((span) => {
    const name = [...span.classList].find((c) => c.startsWith('icon-'))?.slice(5);
    if (ICONS[name]) span.innerHTML = ICONS[name];
  });
  if (block.classList.contains('pinned')) {
    block.classList.add('is-visible');
    return;
  }
  const at = block.classList.contains('release') ? RELEASE_AT : THRESHOLD;
  const onScroll = () => block.classList.toggle('is-visible', window.scrollY > at);
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}
