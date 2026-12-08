/**
 * dealer-contacts — contact persons by department (source: mydealer "Ihre Ansprechpartner").
 * Rows, classified by content:
 * - hotline: [phone link paragraph] (before the first department)
 * - department: [department name paragraph] → a tab
 * - person: [optional photo, name paragraph (bold), role paragraph, phone link, e-mail link] → a
 *   card in the preceding department's panel (no photo: the default avatar)
 * Tabs switch panels (restoreAtDelivery); each panel is a swipe slider with dots below 960px.
 * Decode tier: reconstructive (repeat groups = departments, persons).
 */

const AVATAR = '<svg aria-hidden="true" fill="none" viewBox="0 0 170 170"><circle cx="85" cy="85" r="85" fill="#DFE4E8"/><path fill-rule="evenodd" clip-rule="evenodd" d="M84.9999 86.025C72.0583 86.025 62.6624 76.6292 62.6624 63.6875C62.6624 50.7458 72.0583 41.3458 84.9999 41.3458C97.9416 41.3458 107.337 50.7417 107.337 63.6833C107.337 76.625 97.9416 86.025 84.9999 86.025ZM84.9999 46.8875C75.2666 46.8875 68.2041 53.95 68.2041 63.6833C68.2041 73.4167 75.2666 80.4833 84.9999 80.4833C94.7332 80.4833 101.796 73.4208 101.796 63.6875C101.796 53.9542 94.7332 46.8875 84.9999 46.8875ZM120.312 90.2833C124.2 92.5 126.183 95.525 126.992 100.229L130.4 121.133C130.654 122.642 130.287 124.129 129.371 125.308C128.471 126.458 127.167 127.158 125.692 127.283C118.167 127.904 99.0582 128.575 86.9916 128.65C86.9332 128.654 86.8832 128.654 86.8249 128.654H83.1707C71.0791 128.587 51.8374 127.904 44.3124 127.287C42.8207 127.154 41.5166 126.45 40.6249 125.3C39.7082 124.133 39.3416 122.646 39.5957 121.125L42.9999 100.254C43.8082 95.5208 45.8457 92.4708 49.5916 90.3292L63.4624 84.0875L65.7332 89.1417L52.0999 95.2667C50.0457 96.4542 48.9957 98.0875 48.4666 101.171L45.0666 122.029C47.1082 122.129 50.1499 122.254 53.7041 122.383L59.2916 122.579C67.2041 122.837 76.3457 123.075 83.1874 123.112H86.6666C86.7124 123.108 86.7541 123.108 86.7999 123.108C93.6332 123.071 102.771 122.837 110.746 122.529L116.329 122.287C119.771 122.129 122.762 121.954 124.892 121.787L121.525 101.15C120.921 97.6458 119.65 96.2792 117.804 95.2208L104.142 89.1458L106.396 84.0833L120.312 90.2833Z" fill="#fff"/></svg>';
const CHEV = '<svg viewBox="0 0 12 12" aria-hidden="true" fill="currentColor"><path d="M9 6a1.7 1.7 0 0 1-.47 1.18L3.93 12 3 11.06l4.61-4.82a.36.36 0 0 0 0-.48L3 .94 3.93 0l4.6 4.82A1.72 1.72 0 0 1 9 6"/></svg>';

function el(tag, className, attrs = {}) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  Object.entries(attrs).forEach(([k, v]) => node.setAttribute(k, v));
  return node;
}

function linkKind(p) {
  const a = p.querySelector('a[href]');
  if (!a) return '';
  const h = a.getAttribute('href');
  if (h.startsWith('tel:')) return 'is-tel';
  if (h.startsWith('mailto:')) return 'is-mail';
  return 'is-link';
}

function slider(track, items, panel) {
  if (items.length < 2) {
    const dots = el('div', 'dealer-contacts-dots');
    dots.append(el('span', 'is-on'));
    panel.append(dots);
    return;
  }
  const dots = el('div', 'dealer-contacts-dots');
  const buttons = items.map((item, i) => {
    const b = el('button', i === 0 ? 'is-on' : '', {
      type: 'button', role: 'radio', 'aria-checked': i === 0 ? 'true' : 'false', 'aria-label': `carousel slide ${i + 1}`,
    });
    b.addEventListener('click', () => track.scrollTo({ left: item.offsetLeft - items[0].offsetLeft, behavior: 'smooth' }));
    dots.append(b);
    return b;
  });
  panel.append(dots);
  track.addEventListener('scroll', () => {
    let cur = 0;
    items.forEach((item, i) => {
      if (item.offsetLeft - items[0].offsetLeft <= track.scrollLeft + item.offsetWidth / 2) cur = i;
    });
    buttons.forEach((b, i) => {
      b.classList.toggle('is-on', i === cur);
      b.setAttribute('aria-checked', i === cur ? 'true' : 'false');
    });
  }, { passive: true });
}

export default function decorate(block) {
  if (block.querySelector(':scope > .dealer-contacts-tabs')) return; // re-entrant
  const uid = Math.random().toString(36).slice(2, 8);
  const hotline = el('div', 'dealer-contacts-hotline');
  const tabs = el('div', 'dealer-contacts-tabs');
  const tablist = el('div', 'dealer-contacts-tablist', { role: 'tablist' });
  const more = el('button', 'dealer-contacts-more', { type: 'button', 'aria-label': 'Scroll forward' });
  more.innerHTML = CHEV;
  tabs.append(tablist, more);
  const panels = [];
  let current = null;

  [...block.children].forEach((row) => {
    const nodes = [...row.querySelectorAll(':scope > div > *')];
    const links = nodes.filter((n) => n.querySelector('a[href]'));
    if (!nodes.length) {
      // empty row
    } else if (links.length === nodes.length && !current) {
      links.forEach((n) => {
        n.classList.add('dealer-contacts-link', linkKind(n));
        hotline.append(n);
      });
    } else if (!links.length && nodes.length === 1) {
      const i = panels.length;
      const tab = el('div', 'dealer-contacts-tab', {
        role: 'tab', id: `dc-${uid}-tab-${i}`, 'aria-controls': `dc-${uid}-panel-${i}`, tabindex: i ? '-1' : '0', 'aria-selected': i ? 'false' : 'true',
      });
      tab.append(nodes[0]);
      tablist.append(tab);
      const panel = el('div', 'dealer-contacts-panel', { role: 'tabpanel', id: `dc-${uid}-panel-${i}`, 'aria-labelledby': tab.id });
      if (i) panel.hidden = true;
      const track = el('ul', 'dealer-contacts-track');
      panel.append(track);
      current = {
        tab, panel, track, items: [],
      };
      panels.push(current);
    } else {
      if (!current) {
        const panel = el('div', 'dealer-contacts-panel');
        const track = el('ul', 'dealer-contacts-track');
        panel.append(track);
        current = {
          tab: null, panel, track, items: [],
        };
        panels.push(current);
      }
      const li = el('li', 'dealer-contacts-person');
      const av = el('div', 'dealer-contacts-avatar');
      av.innerHTML = AVATAR;
      const id = el('div', 'dealer-contacts-id');
      const acts = el('div', 'dealer-contacts-actions');
      nodes.forEach((n) => {
        if (n.matches('picture, img') || (n.matches('p') && n.querySelector('picture, img'))) {
          av.textContent = '';
          av.classList.add('has-photo');
          av.append(n);
        } else if (n.querySelector('a[href]')) {
          n.classList.add('dealer-contacts-link', linkKind(n));
          acts.append(n);
        } else id.append(n);
      });
      li.append(av, id, acts);
      current.track.append(li);
      current.items.push(li);
    }
    row.remove();
  });

  if (hotline.children.length) block.append(hotline);
  if (tablist.children.length) block.append(tabs);
  panels.forEach((p) => {
    block.append(p.panel);
    slider(p.track, p.items, p.panel);
  });

  const select = (i) => {
    panels.forEach((p, j) => {
      if (!p.tab) return;
      p.tab.setAttribute('aria-selected', i === j ? 'true' : 'false');
      p.tab.setAttribute('tabindex', i === j ? '0' : '-1');
      p.panel.hidden = i !== j;
    });
  };
  panels.forEach((p, i) => {
    if (!p.tab) return;
    p.tab.addEventListener('click', () => select(i));
    p.tab.addEventListener('keydown', (e) => {
      if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
      const n = (i + (e.key === 'ArrowRight' ? 1 : -1) + panels.length) % panels.length;
      select(n);
      panels[n].tab.focus();
    });
  });
  more.addEventListener('click', () => tablist.scrollBy({ left: tablist.clientWidth / 2, behavior: 'smooth' }));
}
