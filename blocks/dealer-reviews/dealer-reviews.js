/**
 * dealer-reviews — customer reviews (source: car.advisor reviews feature app, settled).
 * Rows, classified by content:
 * - head: [heading]
 * - score: [average "4.7" | count paragraph "7 Bewertungen"]
 * - category (any number): [category name | average]
 * - distribution (any number): [label "5 Sterne" | share "85.7%"]
 * - powered by: [text | picture]
 * - filters: [list of categories (first = all) | list of star options (first = all)]
 * - review (any number): [stars 1–5 | date | category | text]
 * Filters switch the shown reviews by category and stars (restoreAtDelivery).
 * Decode tier: reconstructive (repeat groups = categories, distribution bars, reviews).
 */

const STAR_S = '<svg viewBox="0 0 12 12" aria-hidden="true" fill="currentColor"><path d="m11.93 5.04-.39-1.2-3.68-.07L6.65.3H5.4L4.19 3.77l-3.68.07-.39 1.2 2.93 2.22-1.06 3.51 1.01.74 3.02-2.1 3.02 2.1 1.02-.74-1.07-3.51z"/></svg>';
const STAR = '<svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor"><path d="m23.4 10.17-.39-1.19-7.8-.12-2.58-7.43h-1.26L8.86 8.81l-7.87.17-.39 1.19 6.24 4.68-2.27 7.53 1.01.74 6.38-4.5 6.46 4.5 1.01-.74-2.3-7.45z"/></svg>';
const INFO = '<svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor"><path d="M20.67 11.999c0-4.841-3.339-8.67-8.67-8.669S3.33 7.159 3.33 12s3.339 8.67 8.67 8.67 8.67-3.83 8.67-8.671m-7.767 3.669H16v1.33H7.997v-1.33h3.576v-4.33h-2.07v-1.33h3.4zM12 6a1 1 0 1 1 0 2 1 1 0 0 1 0-2m10 5.999c0 5.523-3.882 10-10 10.001S2 17.523 2 12 5.882 2 12 2s10 4.476 10 9.999"/></svg>';
const CHEVRON = '<svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor"><path d="M12 18.999c-.45 0-.873-.178-1.189-.5L1.025 8.502l.95-.93 9.785 9.996a.34.34 0 0 0 .48-.001l9.784-9.995.951.93-9.786 9.997c-.316.322-.739.5-1.189.5"/></svg>';

function el(tag, className, attrs = {}) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  Object.entries(attrs).forEach(([k, v]) => node.setAttribute(k, v));
  return node;
}

const NUM = /^\s*\d+(?:[.,]\d+)?\s*$/;
const PCT = /^\s*\d+(?:[.,]\d+)?\s*%\s*$/;
const isMedia = (n) => n.matches('picture, img') || (n.matches('p') && !!n.querySelector('picture, img'));
const norm = (s) => s.trim().toLowerCase();

/** single-choice list: radios (category) or a listbox styled as a select (stars) */
function choices(list, kind, onChange) {
  const items = [...list.querySelectorAll(':scope > li')];
  let active = 0;
  const box = kind === 'select' ? el('div', 'dealer-reviews-select') : el('div', 'dealer-reviews-radios');
  list.setAttribute('role', kind === 'select' ? 'listbox' : 'radiogroup');
  const sel = kind === 'select' ? 'aria-selected' : 'aria-checked';
  items.forEach((li, i) => {
    li.setAttribute('role', kind === 'select' ? 'option' : 'radio');
    li.setAttribute(sel, i === 0 ? 'true' : 'false');
    if (kind !== 'select') li.setAttribute('tabindex', i === 0 ? '0' : '-1');
  });
  const pick = (i) => {
    active = (i + items.length) % items.length;
    items.forEach((li, j) => {
      li.setAttribute(sel, j === active ? 'true' : 'false');
      if (kind !== 'select') li.setAttribute('tabindex', j === active ? '0' : '-1');
    });
    onChange(active, items[active].textContent);
  };
  box.append(list);
  if (kind === 'select') {
    list.setAttribute('tabindex', '0');
    const chev = el('span', 'dealer-reviews-chev', { 'aria-hidden': 'true' });
    chev.innerHTML = CHEVRON;
    box.append(chev);
    const toggle = (open) => {
      box.classList.toggle('is-open', open);
      list.setAttribute('aria-expanded', open ? 'true' : 'false');
    };
    toggle(false);
    box.addEventListener('click', (e) => {
      const li = e.target.closest('[role="option"]');
      if (li && box.classList.contains('is-open')) {
        pick(items.indexOf(li));
        toggle(false);
      } else toggle(!box.classList.contains('is-open'));
    });
    list.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
        e.preventDefault();
        pick(active + (e.key === 'ArrowDown' ? 1 : -1));
      } else if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        toggle(!box.classList.contains('is-open'));
      } else if (e.key === 'Escape') toggle(false);
    });
    document.addEventListener('click', (e) => {
      if (!box.contains(e.target)) toggle(false);
    });
  } else {
    items.forEach((li, i) => {
      li.addEventListener('click', () => pick(i));
      li.addEventListener('keydown', (e) => {
        if (e.key === ' ' || e.key === 'Enter') {
          e.preventDefault();
          pick(i);
        } else if (/^Arrow/.test(e.key)) {
          e.preventDefault();
          pick(active + (e.key === 'ArrowDown' || e.key === 'ArrowRight' ? 1 : -1));
          items[active].focus();
        }
      });
    });
  }
  return box;
}

export default function decorate(block) {
  if (block.querySelector(':scope > .dealer-reviews-head')) return; // re-entrant
  const head = el('div', 'dealer-reviews-head');
  const score = el('div', 'dealer-reviews-score');
  const count = el('div', 'dealer-reviews-count');
  const cats = el('div', 'dealer-reviews-cats');
  const bars = el('div', 'dealer-reviews-bars');
  const pow = el('div', 'dealer-reviews-powered');
  const filters = el('div', 'dealer-reviews-filters');
  const list = el('div', 'dealer-reviews-list');
  const reviews = [];
  const state = { cat: '', stars: 0 };
  const apply = () => reviews.forEach((r) => {
    r.node.hidden = (state.cat && r.cat !== state.cat) || (state.stars && r.stars !== state.stars);
  });

  [...block.children].forEach((row) => {
    const cells = [...row.children];
    const nodes = cells.flatMap((c) => [...c.children]);
    const t = cells.map((c) => c.textContent.trim());
    if (nodes.some((n) => /^H[1-6]$/.test(n.tagName))) {
      head.append(...nodes);
    } else if (nodes.some(isMedia)) {
      pow.append(...nodes);
    } else if (row.querySelector('ul, ol')) {
      const [catList, starList] = [...row.querySelectorAll('ul, ol')];
      if (catList) {
        filters.append(choices(catList, 'radio', (i, text) => {
          state.cat = i ? norm(text) : '';
          apply();
        }));
      }
      if (starList) {
        filters.append(choices(starList, 'select', (i, text) => {
          state.stars = i ? parseInt(text, 10) || 0 : 0;
          apply();
        }));
      }
    } else if (cells.length >= 4) {
      const stars = Math.max(0, Math.min(5, Math.round(parseFloat(t[0].replace(',', '.')) || 0)));
      const item = el('div', 'dealer-reviews-item');
      const top = el('div', 'dealer-reviews-top');
      const rating = el('div', 'dealer-reviews-rating');
      rating.append(...cells[0].children);
      const icons = el('span', 'dealer-reviews-stars', { 'aria-hidden': 'true' });
      icons.innerHTML = STAR_S.repeat(stars);
      rating.prepend(icons);
      const date = el('div', 'dealer-reviews-date');
      date.append(...cells[1].children);
      const tag = el('div', 'dealer-reviews-tag');
      tag.append(...cells[2].children);
      top.append(rating, date, tag);
      const body = el('div', 'dealer-reviews-text');
      cells.slice(3).forEach((c) => body.append(...c.children));
      item.append(top, body);
      list.append(item);
      reviews.push({ node: item, stars, cat: norm(t[2]) });
    } else if (cells.length >= 2 && PCT.test(t[1])) {
      const bar = el('div', 'dealer-reviews-bar');
      const label = el('div', 'dealer-reviews-bar-label');
      label.append(...cells[0].children);
      const pct = el('div', 'dealer-reviews-bar-pct');
      pct.append(...cells[1].children);
      const track = el('div', 'dealer-reviews-bar-track', { 'aria-hidden': 'true' });
      const fill = el('div');
      fill.style.width = `${parseFloat(t[1].replace(',', '.'))}%`;
      track.append(fill);
      bar.append(label, pct, track);
      bars.append(bar);
    } else if (cells.length >= 2 && NUM.test(t[0]) && !score.children.length) {
      score.append(...cells[0].children);
      const star = el('span', 'dealer-reviews-star', { 'aria-hidden': 'true' });
      star.innerHTML = STAR;
      score.append(star);
      count.append(...cells[1].children);
      const info = el('button', 'dealer-reviews-info', { type: 'button', 'aria-label': 'Mehr Informationen zu den Bewertungen' });
      info.innerHTML = INFO;
      count.append(info);
    } else if (cells.length >= 2 && NUM.test(t[1])) {
      const cat = el('div', 'dealer-reviews-cat');
      const name = el('div', 'dealer-reviews-cat-name');
      name.append(...cells[0].children);
      const val = el('div', 'dealer-reviews-cat-value');
      val.append(...cells[1].children);
      const star = el('span', 'dealer-reviews-cat-star', { 'aria-hidden': 'true' });
      star.innerHTML = STAR_S;
      val.append(star);
      cat.append(name, val);
      cats.append(cat);
    } else {
      head.append(...nodes);
    }
    row.remove();
  });

  [head, score, count, cats, bars, pow, filters, list].forEach((part) => {
    if (part.children.length) block.append(part);
  });
}
