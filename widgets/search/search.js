/**
 * Search results widget (stardust:dynamics, pattern search-index-backed).
 * Mounted on /search by the authored link `/widgets/search/search.html?q=`.
 * Reads `?q=` (the source's `query` too) and answers from /query-index.json:
 * title matches first, then description, then h1-h3 headings; deduped by
 * title + description; paged client-side. Chrome, noindex rows and the search
 * page itself never surface (they are also excluded by helix-query.yaml).
 */

const INDEX = '/query-index.json';
const PAGE_SIZE = 20;
let indexRows;

async function loadIndex() {
  if (indexRows) return indexRows;
  const rows = [];
  try {
    for (let offset = 0; offset < 10000; offset += 500) {
      // eslint-disable-next-line no-await-in-loop
      const resp = await fetch(`${INDEX}?offset=${offset}&limit=500`);
      if (!resp.ok) break;
      // eslint-disable-next-line no-await-in-loop
      const json = await resp.json();
      rows.push(...(json.data || []));
      if (offset + 500 >= (json.total || 0)) break;
    }
  } catch (e) {
    // no index yet: the widget answers "no results" rather than failing
  }
  indexRows = rows.filter((r) => r.path && r.path !== '/search'
    && !String(r.robots || '').toLowerCase().includes('noindex'));
  return indexRows;
}

export function rank(rows, query) {
  const terms = query.toLowerCase().split(/\s+/).filter((t) => t.length > 1);
  if (!terms.length) return [];
  const has = (v) => {
    const s = String(v || '').toLowerCase();
    return terms.every((t) => s.includes(t));
  };
  const title = rows.filter((r) => has(r.title));
  const desc = rows.filter((r) => !has(r.title) && has(r.description));
  const heads = rows.filter((r) => !has(r.title) && !has(r.description) && has(r.headings));
  const seen = new Set();
  return [...title, ...desc, ...heads].filter((r) => {
    const key = `${r.title}|${r.description}`.toLowerCase();
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

function crumbs(path) {
  return path.split('/').filter(Boolean)
    .map((s) => s.replace(/-/g, ' '))
    .join(' › ');
}

function renderItem(row) {
  const li = document.createElement('li');
  li.className = 'search-result';
  const h = document.createElement('h3');
  h.className = 'search-result-title';
  const a = document.createElement('a');
  a.href = row.path;
  a.textContent = row.title || row.path;
  h.append(a);
  li.append(h);
  if (row.description) {
    const p = document.createElement('p');
    p.className = 'search-result-description';
    p.textContent = row.description;
    li.append(p);
  }
  const c = document.createElement('p');
  c.className = 'search-result-path';
  c.textContent = crumbs(row.path);
  li.append(c);
  return li;
}

export default async function decorate(widget) {
  const params = new URLSearchParams(window.location.search);
  const query = (params.get('q') || params.get('query') || widget.dataset.q || '').trim();
  const input = widget.querySelector('.search-input');
  const summary = widget.querySelector('.search-summary');
  const list = widget.querySelector('.search-results');
  const more = widget.querySelector('.search-more');
  if (!input || !list) return;
  input.value = query;
  if (!query) {
    summary.textContent = '';
    return;
  }
  widget.setAttribute('aria-busy', 'true');
  const hits = rank(await loadIndex(), query);
  widget.removeAttribute('aria-busy');
  summary.textContent = `${hits.length} ${hits.length === 1 ? 'Ergebnis' : 'Ergebnisse'}`
    + ` „${query}“`;
  let shown = 0;
  const showMore = () => {
    hits.slice(shown, shown + PAGE_SIZE).forEach((r) => list.append(renderItem(r)));
    shown = Math.min(hits.length, shown + PAGE_SIZE);
    more.hidden = shown >= hits.length;
  };
  more.addEventListener('click', showMore);
  showMore();
}
