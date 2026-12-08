/**
 * header — the source topbar: transparent over the stage, solid/scrolled states, in-page
 * anchor row, menu drawer (nested levels), dealer / search / account panels.
 * Contract: design/components/header.json
 * @ew-exempt search placeholder: read from the authored `panel-search` paragraph (an
 *   attribute cannot host an editable node); the paragraph stays in the DOM, hidden.
 * @ew-exempt anchor-row labels: page section metadata (`anchor`), not authored body text.
 */
import { getMetadata } from '../../scripts/aem.js';
import { loadFragment } from '../fragment/fragment.js';

const ROLES = [
  'brand', 'quicklinks', 'tools', 'menu', 'menu-legal',
  'panel-dealer', 'panel-search', 'panel-account',
];
const SCROLL_THRESHOLD = 800;
const isDesktop = window.matchMedia('(width >= 960px)');

function el(tag, className, attrs = {}) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  Object.entries(attrs).forEach(([k, v]) => node.setAttribute(k, v));
  return node;
}

function iconButton(className, label, paths) {
  const btn = el('button', className, { type: 'button', 'aria-label': label });
  const ns = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(ns, 'svg');
  svg.setAttribute('viewBox', '0 0 24 24');
  svg.setAttribute('aria-hidden', 'true');
  paths.forEach((d) => {
    const p = document.createElementNS(ns, 'path');
    p.setAttribute('d', d);
    svg.append(p);
  });
  btn.append(svg);
  return btn;
}

const CLOSE = ['M4.4 3.3 12 10.9l7.6-7.6 1.1 1.1-7.6 7.6 7.6 7.6-1.1 1.1-7.6-7.6-7.6 7.6-1.1-1.1'
  + ' 7.6-7.6-7.6-7.6z'];
const BACK = ['M8.5 4.4 9.6 5.5 5.9 9.2H15a6 6 0 0 1 0 12h-3v-1.5h3a4.5 4.5 0 0 0 0-9H5.9l3.7'
  + ' 3.7-1.1 1.1L2.9 10z'];

/** sorts the fragment's sections by role (section style class, else document order) */
function sectionsByRole(fragment) {
  const sections = [...fragment.querySelectorAll(':scope > .section')];
  const byRole = {};
  sections.forEach((section, i) => {
    const role = ROLES.find((r) => section.classList.contains(r)) || ROLES[i];
    if (role && !byRole[role]) byRole[role] = section;
  });
  return byRole;
}

/** the authored content nodes of a section (default-content wrappers flattened) */
function contentOf(section) {
  if (!section) return [];
  const wrappers = section.querySelectorAll(':scope > .default-content-wrapper');
  if (wrappers.length) return [...wrappers].flatMap((w) => [...w.children]);
  return [...section.children];
}

/** wraps the trailing text of a tool link in a label span (node moved, not rebuilt) */
function labelTool(a) {
  const label = el(a.getAttribute('href') === '#dealer' ? 'div' : 'span', 'topbar-label');
  [...a.childNodes].filter((n) => !(n.nodeType === 1 && n.classList.contains('icon')))
    .forEach((n) => label.append(n));
  a.append(label);
  return label;
}

const iconCache = {};

/** replaces each decorated icon with its inline SVG (paints in currentColor) */
async function inlineIcons(block, roots) {
  const spans = roots.flatMap((r) => [...r.querySelectorAll('span.icon')]);
  await Promise.all(spans.map(async (span) => {
    const name = [...span.classList].find((c) => c.startsWith('icon-'))?.slice(5);
    if (!name) return;
    if (!iconCache[name]) {
      iconCache[name] = fetch(`${window.hlx.codeBasePath}/icons/${name}.svg`)
        .then((r) => (r.ok ? r.text() : ''))
        .catch(() => '');
    }
    const text = await iconCache[name];
    if (!text) return;
    const svg = new DOMParser().parseFromString(text, 'image/svg+xml').documentElement;
    if (svg.nodeName.toLowerCase() !== 'svg') return;
    svg.setAttribute('aria-hidden', 'true');
    svg.setAttribute('focusable', 'false');
    span.replaceChildren(document.importNode(svg, true));
  }));
}

function lockScroll(on) {
  document.body.classList.toggle('nav-locked', on);
}

export default async function decorate(block) {
  const navMeta = getMetadata('nav');
  const navPath = navMeta ? new URL(navMeta, window.location).pathname : '/nav';
  const fragment = await loadFragment(navPath);
  if (!fragment) return;
  const s = sectionsByRole(fragment);

  block.textContent = '';
  const solid = getMetadata('header-style') === 'solid';
  block.classList.toggle('is-solid', solid);
  block.classList.toggle('is-scrolled', solid);

  const topbar = el('div', 'topbar');
  const shim = el('div', 'topbar-shim');
  const nav = el('nav', 'topbar-nav', { 'aria-label': 'Topbar Menü', id: 'nav' });
  const left = el('div', 'topbar-left');
  const brand = el('div', 'topbar-brand');
  const menu = el('div', 'topbar-menu');
  const actions = el('div', 'topbar-actions');

  // brand: logo link + wordmark paragraph
  contentOf(s.brand).forEach((node, i) => {
    node.classList.add(i === 0 ? 'topbar-logo' : 'topbar-wordmark');
    brand.append(node);
  });
  brand.querySelectorAll('.topbar-wordmark').forEach((p) => {
    const word = el('span');
    word.append(...p.childNodes);
    p.append(word);
  });
  const logoLink = brand.querySelector('.topbar-logo a');
  if (logoLink) {
    logoLink.setAttribute('aria-label', logoLink.textContent.trim());
    labelTool(logoLink);
    logoLink.prepend(el('span', 'icon icon-vw-logo'));
  }
  contentOf(s.quicklinks).forEach((node) => menu.append(node));
  contentOf(s.tools).forEach((node) => actions.append(node));
  left.append(brand, menu);
  nav.append(left, actions);
  topbar.append(shim, nav);

  // ---------- overlays: backdrop, drawer, panels ----------
  const backdrop = el('div', 'nav-backdrop', { hidden: '' });
  const drawer = el('div', 'nav-drawer', {
    id: 'nav-drawer', role: 'dialog', 'aria-label': 'Menü', hidden: '',
  });
  const drawerHead = el('div', 'nav-drawer-head');
  const back = iconButton('nav-back', 'Zurück', BACK);
  const title = el('p', 'nav-drawer-title', { 'aria-hidden': 'true' });
  const closeDrawer = iconButton('nav-close', 'Menü schließen', CLOSE);
  drawerHead.append(back, title, closeDrawer);
  const drawerBody = el('div', 'nav-drawer-body');
  contentOf(s.menu).forEach((node) => drawerBody.append(node));
  const legal = el('div', 'nav-drawer-legal');
  contentOf(s['menu-legal']).forEach((node) => legal.append(node));
  drawerBody.append(legal);
  drawer.append(drawerHead, drawerBody);
  const lists = drawerBody.querySelectorAll(':scope > ul');
  if (lists[0]) lists[0].classList.add('nav-primary');
  if (lists[1]) lists[1].classList.add('nav-secondary');

  const panels = {};
  ['dealer', 'search', 'account'].forEach((name) => {
    const section = s[`panel-${name}`];
    if (!section) return;
    const panel = el('div', `nav-panel nav-panel-${name}`, {
      id: `nav-panel-${name}`, role: 'dialog', hidden: '',
    });
    const close = iconButton('nav-close', 'Schließen', CLOSE);
    const body = el('div', 'nav-panel-body');
    contentOf(section).forEach((node) => body.append(node));
    const heading = body.querySelector('h2');
    if (heading) {
      heading.id = heading.id || `nav-panel-${name}-title`;
      panel.setAttribute('aria-labelledby', heading.id);
    }
    panel.append(close, body);
    panels[name] = panel;
  });

  // search panel: form + typeahead over /query-index.json (degrades silently without one)
  if (panels.search) {
    const body = panels.search.querySelector('.nav-panel-body');
    const hint = body.querySelector('p');
    const form = el('form', 'nav-search', { role: 'search', action: '/search' });
    const input = el('input', 'nav-search-input', {
      type: 'search', name: 'q', autocomplete: 'off', 'aria-label': 'Suche',
    });
    if (hint) {
      input.placeholder = hint.textContent.trim();
      hint.classList.add('nav-search-hint');
    }
    const submit = iconButton('nav-search-submit', 'Schaltfläche, um Suchbegriff abzusenden', [
      'M22.771 21.601l-5.591-5.979a9.06 9.06 0 001.837-5.624 8.723 8.723 0 00-9-9 8.699 8.699 0'
      + ' 00-9 9 8.69 8.69 0 009 9 9.18 9.18 0 005.764-1.944l5.53 5.913zm-12.754-4.603a6.697'
      + ' 6.697 0 01-7-7 6.697 6.697 0 017-7 6.697 6.697 0 017 7 6.697 6.697 0 01-7 7z',
    ]);
    submit.type = 'submit';
    const results = el('ul', 'nav-search-results');
    form.append(input, submit);
    body.append(form, results);
    let index;
    const search = async () => {
      const q = input.value.trim().toLowerCase();
      results.textContent = '';
      if (q.length < 2) return [];
      if (!index) {
        try {
          const resp = await fetch('/query-index.json');
          index = resp.ok ? (await resp.json()).data || [] : [];
        } catch (e) {
          index = [];
        }
      }
      const hits = index.filter((r) => `${r.title} ${r.description}`.toLowerCase().includes(q))
        .slice(0, 8);
      hits.forEach((r) => {
        const li = el('li');
        const a = el('a', '', { href: r.path });
        a.textContent = r.title;
        li.append(a);
        results.append(li);
      });
      return hits;
    };
    input.addEventListener('input', search);
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const q = input.value.trim();
      if (q) window.location.href = `/search?q=${encodeURIComponent(q)}`;
    });
  }

  // ---------- open / close ----------
  let openState = null; // { kind, trigger, surface }

  function resetLevels() {
    drawer.querySelectorAll('li.is-open').forEach((li) => li.classList.remove('is-open'));
    drawer.classList.remove('is-deep');
    title.textContent = '';
  }

  function closeAll(returnFocus = true) {
    if (!openState) return;
    const { trigger, surface } = openState;
    surface.hidden = true;
    surface.removeAttribute('aria-modal'); // modal only while open
    backdrop.hidden = true;
    block.classList.remove('is-open');
    lockScroll(false);
    resetLevels();
    [actions, menu, drawerBody].forEach((scope) => {
      scope.querySelectorAll('.topbar-trigger[aria-expanded="true"]')
        .forEach((t) => t.setAttribute('aria-expanded', 'false'));
    });
    openState = null;
    if (returnFocus && trigger) trigger.focus();
  }

  function openSurface(kind, trigger) {
    const surface = kind === 'menu' ? drawer : panels[kind];
    if (!surface) return;
    const same = openState && openState.kind === kind;
    closeAll(false);
    if (same) {
      trigger.focus();
      return;
    }
    surface.hidden = false;
    surface.setAttribute('aria-modal', 'true');
    backdrop.hidden = false;
    block.classList.add('is-open');
    lockScroll(true);
    if (trigger) trigger.setAttribute('aria-expanded', 'true');
    openState = { kind, trigger, surface };
    // first rendered focusable (the drawer's Zurück button is display:none at the top level)
    const focusTarget = [...surface.querySelectorAll('input, a[href], button')]
      .find((f) => f.getClientRects().length);
    if (focusTarget) focusTarget.focus();
  }

  // every authored `#menu` / `#dealer` / `#search` / `#account` link is a trigger
  const wire = (a) => {
    const kind = a.getAttribute('href').slice(1);
    if (!['menu', 'dealer', 'search', 'account'].includes(kind)) return;
    a.classList.add('topbar-trigger', `topbar-${kind}`);
    a.setAttribute('role', 'button');
    a.setAttribute('aria-haspopup', 'dialog');
    a.setAttribute('aria-expanded', 'false');
    a.setAttribute('aria-controls', kind === 'menu' ? 'nav-drawer' : `nav-panel-${kind}`);
    a.addEventListener('click', (e) => {
      e.preventDefault();
      openSurface(kind, a);
    });
    a.addEventListener('keydown', (e) => {
      if (e.key === ' ') {
        e.preventDefault();
        openSurface(kind, a);
      }
    });
  };
  actions.querySelectorAll('a[href^="#"]').forEach((a) => {
    const label = labelTool(a);
    a.setAttribute('aria-label', a.title || label.textContent.trim());
    a.removeAttribute('title');
    a.closest('li')?.classList.add(`topbar-tool-${a.getAttribute('href').slice(1)}`);
    wire(a);
  });
  menu.querySelectorAll('a[href^="#"]').forEach((a) => {
    const label = el('span');
    label.append(...a.childNodes);
    a.append(label);
    wire(a);
  });
  drawerBody.querySelectorAll('a[href^="#"]').forEach(wire);

  // drawer levels: a link with a nested list opens it as the next level
  drawerBody.querySelectorAll('li').forEach((li) => {
    const sub = li.querySelector(':scope > ul');
    const a = li.querySelector(':scope > a, :scope > p > a');
    if (!sub || !a) return;
    li.classList.add('has-sub');
    sub.dataset.title = a.textContent.trim();
    a.setAttribute('aria-expanded', 'false');
    a.addEventListener('click', (e) => {
      e.preventDefault();
      li.parentElement.querySelectorAll(':scope > li.is-open').forEach((o) => {
        o.classList.remove('is-open');
        o.querySelector(':scope > a, :scope > p > a')?.setAttribute('aria-expanded', 'false');
      });
      li.classList.add('is-open');
      a.setAttribute('aria-expanded', 'true');
      drawer.classList.add('is-deep');
      title.textContent = sub.dataset.title;
      sub.querySelector('a')?.focus();
    });
  });
  back.addEventListener('click', () => {
    const open = [...drawer.querySelectorAll('li.is-open')];
    const last = open[open.length - 1];
    if (!last) return;
    last.classList.remove('is-open');
    const trigger = last.querySelector(':scope > a, :scope > p > a');
    trigger?.setAttribute('aria-expanded', 'false');
    const parentOpen = last.parentElement.closest('li.is-open');
    title.textContent = parentOpen ? parentOpen.querySelector(':scope > ul').dataset.title : '';
    drawer.classList.toggle('is-deep', !!parentOpen);
    trigger?.focus();
  });

  closeDrawer.addEventListener('click', () => closeAll());
  Object.values(panels).forEach((p) => {
    p.querySelector('.nav-close').addEventListener('click', () => closeAll());
  });
  backdrop.addEventListener('click', () => closeAll());
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && openState) closeAll();
  });

  // ---------- in-page anchor row (sections with `anchor` section metadata) ----------
  const anchorSections = [...document.querySelectorAll('main .section[data-anchor]')];
  let spy = () => {};
  if (anchorSections.length) {
    const row = el('div', 'topbar-anchors');
    const list = el('ul', '', { id: 'topbar-anchor-list' });
    const mob = el('button', 'topbar-anchors-mob', {
      type: 'button', 'aria-expanded': 'false', 'aria-controls': 'topbar-anchor-list',
    });
    const cur = el('span', 'topbar-anchors-cur');
    mob.append(cur, el('span', 'icon icon-chevron-down'));
    const links = anchorSections.map((section) => {
      const label = section.dataset.anchor;
      const id = section.dataset.id || section.id
        || label.toLowerCase().replace(/[^a-z0-9äöüß]+/g, '-').replace(/^-|-$/g, '');
      section.id = id;
      const li = el('li');
      const a = el('a', '', { href: `#${id}`, 'aria-current': 'false' });
      a.textContent = label;
      li.append(a);
      list.append(li);
      a.addEventListener('click', () => {
        row.classList.remove('is-open');
        mob.setAttribute('aria-expanded', 'false');
      });
      return { a, section };
    });
    cur.textContent = links[0].a.textContent;
    mob.addEventListener('click', () => {
      const open = !row.classList.contains('is-open');
      row.classList.toggle('is-open', open);
      mob.setAttribute('aria-expanded', open);
    });
    row.append(list, mob);
    topbar.append(row);
    spy = () => {
      const y = window.scrollY + 120;
      let on = null;
      links.forEach((l) => {
        if (l.section.getBoundingClientRect().top + window.scrollY <= y) on = l;
      });
      links.forEach((l) => l.a.setAttribute('aria-current', l === on ? 'true' : 'false'));
      if (on) cur.textContent = on.a.textContent;
    };
  }

  // ---------- scroll state machine (source: top <= 800px, then hide down / show up) ----------
  let last = window.scrollY;
  const onScroll = () => {
    const y = window.scrollY;
    if (openState) return;
    if (y <= SCROLL_THRESHOLD) {
      block.classList.toggle('is-scrolled', solid);
      block.classList.remove('is-hidden');
    } else {
      block.classList.add('is-scrolled');
      if (y > last) block.classList.add('is-hidden');
      else if (y < last) block.classList.remove('is-hidden');
      spy();
    }
    last = y;
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  isDesktop.addEventListener('change', () => closeAll(false));

  await inlineIcons(block, [topbar, drawer, ...Object.values(panels)]);
  block.append(topbar, backdrop, drawer, ...Object.values(panels));
  onScroll();
}
