/**
 * dealer-profile — dealer stage + contact card (source: mydealer stage feature app, settled).
 * Rows are classified by content, never by index:
 * - stage: [picture | kicker paragraph, h1 dealer name,
 *   rating paragraph "4.7 | <a>n Bewertungen</a>"]
 * - logo: [picture | responsibility paragraph (impressum link)]
 * - departments: [label paragraph | list of department names] → listbox (switchable)
 * - contact: [address link (maps), phone link]
 * - contact may also carry an e-mail link (mailto:)
 * - opening hours (any number): [days | times "07:00 - 18:00 Uhr"]; a one-cell text row after
 *   them is the hours note (e.g. the sales scope line under the hours)
 * - actions: [link paragraphs] → pill buttons
 * - any other text row (e.g. the responsibility note of a dealer without a logo) → the note
 * Opening state ("Jetzt geöffnet - 18:00 Uhr") is computed from the authored hours (Europe/Berlin).
 * The page's sections with `id` section metadata get that id (anchor targets such as
 * #mydealer-reviews).
 * Template overrides for `template: dealer` pages (section rhythm) live in dealer-profile.css.
 * Decode tier: template-slotted.
 * @ew-exempt opening-state line: computed from the authored hours, not authored text.
 */

const STAR = '<svg viewBox="0 0 12 12" aria-hidden="true" fill="currentColor"><path d="m11.93 5.04-.39-1.2-3.68-.07L6.65.3H5.4L4.19 3.77l-3.68.07-.39 1.2 2.93 2.22-1.06 3.51 1.01.74 3.02-2.1 3.02 2.1 1.01-.74-1.06-3.51z"/></svg>';
const INFO = '<svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor"><path d="M20.67 11.999c0-4.841-3.339-8.67-8.67-8.669S3.33 7.159 3.33 12s3.339 8.67 8.67 8.67 8.67-3.83 8.67-8.671m-7.767 3.669H16v1.33H7.997v-1.33h3.576v-4.33h-2.07v-1.33h3.4zM12 6a1 1 0 1 1 0 2 1 1 0 0 1 0-2m10 5.999c0 5.523-3.882 10-10 10.001S2 17.523 2 12 5.882 2 12 2s10 4.476 10 9.999"/></svg>';
const CHEVRON = '<svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor"><path d="M12 18.999c-.45 0-.873-.178-1.189-.5L1.025 8.502l.95-.93 9.785 9.996a.34.34 0 0 0 .48-.001l9.784-9.995.951.93-9.786 9.997c-.316.322-.739.5-1.189.5"/></svg>';
const DAYS = ['sonntag', 'montag', 'dienstag', 'mittwoch', 'donnerstag', 'freitag', 'samstag'];

function el(tag, className, attrs = {}) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  Object.entries(attrs).forEach(([k, v]) => node.setAttribute(k, v));
  return node;
}

const isMedia = (n) => n.matches('picture, img') || (n.matches('p') && !!n.querySelector('picture, img'));
const TIME = /\d{1,2}[:.]\d{2}/;

/** day set of an authored label such as "Montag - Freitag", "Samstag", "Mo, Mi" */
function daysOf(label) {
  const words = label.toLowerCase().match(/[a-zäöü]+/g) || [];
  const idx = words.map((w) => DAYS.findIndex((d) => d.startsWith(w.slice(0, 2))))
    .filter((i) => i >= 0);
  if (!idx.length) return [];
  if (/[-–]/.test(label) && idx.length === 2) {
    const out = [];
    for (let d = idx[0]; ; d = (d + 1) % 7) {
      out.push(d);
      if (d === idx[1] || out.length > 7) break;
    }
    return out;
  }
  return idx;
}

/** [[openMin, closeMin, closeLabel]] of an authored time cell such as "07:00 - 18:00 Uhr" */
function spansOf(text) {
  const t = (text.match(/\d{1,2}[:.]\d{2}/g) || []).map((s) => {
    const [h, m] = s.split(/[:.]/).map(Number);
    return [h * 60 + m, `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`];
  });
  const out = [];
  for (let i = 0; i + 1 < t.length; i += 2) out.push([t[i][0], t[i + 1][0], t[i + 1][1]]);
  return out;
}

function berlinNow() {
  const parts = new Intl.DateTimeFormat('de-DE', {
    timeZone: 'Europe/Berlin', weekday: 'long', hour: '2-digit', minute: '2-digit', hourCycle: 'h23',
  }).formatToParts(new Date());
  const get = (k) => (parts.find((p) => p.type === k) || {}).value || '';
  return { day: DAYS.indexOf(get('weekday').toLowerCase()), min: Number(get('hour')) * 60 + Number(get('minute')) };
}

function openingState(hours) {
  const now = berlinNow();
  const today = hours.filter((h) => h.days.includes(now.day)).flatMap((h) => h.spans);
  const span = today.find(([o, c]) => now.min >= o && now.min < c);
  return span ? ['Jetzt geöffnet', `- ${span[2]} Uhr`] : ['Jetzt geschlossen', ''];
}

/** a listbox of the authored department list items (closed: the selected item only) */
function listbox(label, list) {
  const box = el('div', 'dealer-profile-select');
  const items = [...list.querySelectorAll(':scope > li')];
  const id = `dealer-profile-dept-${Math.random().toString(36).slice(2, 8)}`;
  if (label) {
    label.id = `${id}-label`;
    box.append(label);
  }
  list.setAttribute('role', 'listbox');
  list.setAttribute('tabindex', '0');
  if (label) list.setAttribute('aria-labelledby', label.id);
  items.forEach((li, i) => {
    li.setAttribute('role', 'option');
    li.id = `${id}-${i}`;
    li.setAttribute('aria-selected', i === 0 ? 'true' : 'false');
  });
  const chev = el('span', 'dealer-profile-chev', { 'aria-hidden': 'true' });
  chev.innerHTML = CHEVRON;
  box.append(list, chev);
  let active = 0;
  const select = (i) => {
    active = (i + items.length) % items.length;
    items.forEach((li, j) => li.setAttribute('aria-selected', j === active ? 'true' : 'false'));
    list.setAttribute('aria-activedescendant', items[active].id);
  };
  const toggle = (open) => {
    box.classList.toggle('is-open', open);
    list.setAttribute('aria-expanded', open ? 'true' : 'false');
  };
  toggle(false);
  box.addEventListener('click', (e) => {
    const li = e.target.closest('[role="option"]');
    if (li && box.classList.contains('is-open')) {
      select(items.indexOf(li));
      toggle(false);
    } else toggle(!box.classList.contains('is-open'));
  });
  list.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault();
      select(active + (e.key === 'ArrowDown' ? 1 : -1));
    } else if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      toggle(!box.classList.contains('is-open'));
    } else if (e.key === 'Escape') toggle(false);
  });
  document.addEventListener('click', (e) => {
    if (!box.contains(e.target)) toggle(false);
  });
  return box;
}

export default function decorate(block) {
  if (block.querySelector(':scope > .dealer-profile-stage')) return; // re-entrant

  // sections with `id` section metadata become anchor targets
  document.querySelectorAll('main .section[data-id]').forEach((s) => {
    if (!s.id) s.id = s.dataset.id;
  });

  const bg = el('div', 'dealer-profile-bg');
  const stage = el('div', 'dealer-profile-stage');
  const head = el('div', 'dealer-profile-head');
  const media = el('div', 'dealer-profile-media');
  const resp = el('div', 'dealer-profile-resp');
  const card = el('div', 'dealer-profile-card');
  const logo = el('div', 'dealer-profile-logo');
  const contact = el('div', 'dealer-profile-contact');
  const hoursBox = el('div', 'dealer-profile-hours');
  const now = el('div', 'dealer-profile-now');
  const tab = el('div', 'dealer-profile-hours-tab');
  const ctas = el('div', 'dealer-profile-ctas');
  const notes = el('div', 'dealer-profile-hours-note');
  const hours = [];
  let select = null;

  [...block.children].forEach((row) => {
    const cells = [...row.children];
    const nodes = cells.flatMap((c) => [...c.children]);
    const text = row.textContent;
    if (nodes.some((n) => n.matches('h1, h2'))) {
      // stage row
      nodes.forEach((n) => {
        if (isMedia(n)) media.append(n);
        else head.append(n);
      });
      const rating = [...head.querySelectorAll(':scope > p')].find((p) => /\d[.,]\d\s*\|/.test(p.textContent));
      if (rating) {
        const wrap = el('div', 'dealer-profile-rating');
        const stars = el('div', 'dealer-profile-stars', { 'aria-hidden': 'true' });
        stars.innerHTML = STAR.repeat(5);
        const info = el('button', 'dealer-profile-info', {
          type: 'button', 'aria-label': 'Mehr Informationen zu den Bewertungen',
        });
        info.innerHTML = INFO;
        const next = rating.nextElementSibling;
        wrap.append(stars, rating, info);
        head.insertBefore(wrap, next);
      }
    } else if (nodes.some(isMedia)) {
      nodes.forEach((n) => {
        if (isMedia(n)) logo.append(n);
        else resp.append(n);
      });
    } else if (row.querySelector('ul, ol')) {
      const list = row.querySelector('ul, ol');
      const label = nodes.find((n) => n !== list && n.textContent.trim());
      select = listbox(label, list);
    } else if (cells.length >= 2 && TIME.test(cells[cells.length - 1].textContent)) {
      const daysCell = cells[0];
      const timesCell = cells[cells.length - 1];
      hours.push({ days: daysOf(daysCell.textContent), spans: spansOf(timesCell.textContent) });
      tab.append(...daysCell.children, ...timesCell.children);
    } else if (hours.length && cells.length === 1 && !row.querySelector('a[href]') && text.trim()) {
      notes.append(...nodes);
    } else if (row.querySelector('a[href^="tel:"], a[href^="mailto:"], a[href*="maps"]')) {
      nodes.forEach((n) => {
        const a = n.querySelector('a[href]');
        let kind = 'dealer-profile-link';
        if (a && a.getAttribute('href').startsWith('tel:')) kind += ' is-tel';
        else if (a && a.getAttribute('href').startsWith('mailto:')) kind += ' is-mail';
        else if (a && /maps/.test(a.getAttribute('href'))) kind += ' is-addr';
        const wrap = el('div', kind);
        wrap.append(n);
        contact.append(wrap);
      });
    } else if (text.trim() && nodes.every((n) => {
      const a = n.querySelector('a[href]');
      return a && a.textContent.trim() === n.textContent.trim();
    })) {
      nodes.forEach((n) => ctas.append(n));
    } else {
      nodes.forEach((n) => resp.append(n));
    }
    row.remove();
  });

  if (hours.length) {
    const [a, b] = openingState(hours);
    const s1 = el('div');
    const s2 = el('div');
    s1.textContent = a;
    s2.textContent = b;
    now.append(s1, s2);
    hoursBox.append(now, tab);
    if (notes.children.length) hoursBox.append(notes);
  }

  // contact column: select, address, phone (mobile order via CSS: select, address, hours, phone)
  if (select) contact.prepend(select);
  stage.append(head, media);
  if (resp.children.length) stage.append(resp);
  // the source keeps the logo box (and the stage image box) when its asset is missing
  card.append(logo);
  card.append(contact);
  if (hours.length) card.append(hoursBox);
  if (ctas.children.length) card.append(ctas);
  block.append(bg, stage, card);

  // responsibility note: under the stage head ≥960, under the logo below
  const mq = window.matchMedia('(width >= 960px)');
  const place = () => {
    if (!resp.children.length) return;
    if (mq.matches) stage.append(resp);
    else logo.after(resp);
  };
  place();
  mq.addEventListener('change', place);
}
