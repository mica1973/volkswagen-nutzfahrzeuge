/**
 * usp — dark highlight card with three media + copy items (source: usp section).
 * One row per item: [picture (+ optional disclaimer paragraphs "<sup>n</sup>", "n. text") |
 * heading, copy paragraphs, link paragraph]. From 960px the first item sits on the dark card
 * (media left, copy right), items two and three below it; narrower, a swipe slider of dark
 * panels with dots. A media cell holding an .mp4 link paragraph plays it as a muted looping
 * inline video (source usp loop video) with a pause / play control.
 * @ew-exempt video link text: rendered as the video's aria-label.
 * Decode tier: reconstructive (repeat group = one item per row).
 */

function el(tag, className, attrs = {}) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  Object.entries(attrs).forEach(([k, v]) => node.setAttribute(k, v));
  return node;
}

const PAUSE = '<svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true" fill="currentColor"><path d="M6.835 4.5h1.33v15h-1.33zM15.835 4.5h1.33v15h-1.33z"/></svg>';
const PLAY = '<svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true" fill="currentColor"><path d="M6.5 3.5v17l14-8.5z"/></svg>';

const isVideoLink = (n) => n.matches('p') && !!n.querySelector('a[href*=".mp4"]')
  && n.textContent.trim() === n.querySelector('a').textContent.trim();

/** muted looping inline video from the authored .mp4 link (link text = accessible name) */
function loopVideo(p) {
  const a = p.querySelector('a');
  const box = el('div', 'usp-video');
  const video = el('video', '', {
    src: a.getAttribute('href'), 'aria-label': a.textContent.trim(), preload: 'metadata', muted: '', loop: '', playsinline: '',
  });
  video.muted = true;
  video.loop = true;
  video.playsInline = true;
  const btn = el('button', 'usp-play', { type: 'button', 'aria-label': 'Pause' });
  btn.innerHTML = PAUSE;
  btn.addEventListener('click', () => {
    if (video.paused) video.play().catch(() => {});
    else video.pause();
  });
  video.addEventListener('play', () => { btn.innerHTML = PAUSE; btn.setAttribute('aria-label', 'Pause'); });
  video.addEventListener('pause', () => { btn.innerHTML = PLAY; btn.setAttribute('aria-label', 'Play'); });
  if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    video.autoplay = true;
    video.play().catch(() => {});
  }
  box.append(video, btn);
  p.remove();
  return box;
}

const isPicture = (n) => n.matches('picture, img') || (n.matches('p') && !!n.querySelector('picture, img'));
const isLinkRow = (n) => n.matches('p') && n.querySelector('a')
  && n.textContent.trim() === n.querySelector('a').textContent.trim();

function buildItem(row) {
  const li = el('li', 'usp-item');
  const media = el('div', 'usp-media media');
  const text = el('div', 'usp-text');
  const notes = [];
  let refs = null;
  let pic = null;
  [...row.querySelectorAll(':scope > div > *')].forEach((n) => {
    if (isPicture(n)) pic = n;
    else if (!pic && !text.children.length && isVideoLink(n)) pic = loopVideo(n);
    else if (pic && !text.children.length && n.querySelector('sup') && /^[\d\s,]+$/.test(n.textContent)) refs = n;
    else if (pic && !text.children.length && !/^H[1-6]$/.test(n.tagName)) notes.push(n);
    else if (isLinkRow(n)) {
      const wrap = el('div', 'usp-link tlink-wrap');
      wrap.append(n);
      text.append(wrap);
    } else text.append(n);
  });
  if (pic) media.append(pic);
  if (refs) {
    const badge = el('div', 'media-refs');
    badge.append(refs);
    media.append(badge);
  }
  if (notes.length) {
    const discl = el('div', 'usp-discl');
    const ol = el('ol');
    notes.forEach((n) => {
      const item = el('li');
      item.append(n);
      ol.append(item);
    });
    discl.append(ol);
    media.append(discl);
  }
  li.append(media, text);
  return li;
}

export default function decorate(block) {
  if (block.querySelector(':scope > .usp-list')) return; // re-entrant
  const rows = [...block.children];
  const list = el('ul', 'usp-list');
  const items = rows.map((r) => buildItem(r));
  list.append(el('li', 'usp-bg', { 'aria-hidden': 'true' }), ...items);
  rows.forEach((r) => r.remove());
  const lentils = el('div', 'usp-lentils lentils');
  const pill = el('div', 'lentils-pill');
  const lrow = el('div', 'lentils-row');
  const dots = items.map((item, i) => {
    const dot = el('button', 'lentil', {
      type: 'button',
      role: 'radio',
      'aria-checked': i === 0 ? 'true' : 'false',
      'aria-label': `Seite ${i + 1}`,
    });
    dot.addEventListener('click', () => {
      list.scrollTo({ left: item.offsetLeft - items[0].offsetLeft, behavior: 'smooth' });
    });
    lrow.append(dot);
    return dot;
  });
  pill.append(lrow);
  lentils.append(pill);
  block.append(list, lentils);
  list.addEventListener('scroll', () => {
    const box = list.getBoundingClientRect();
    let current = 0;
    items.forEach((it, i) => {
      if (it.getBoundingClientRect().left <= box.left + it.offsetWidth / 2) current = i;
    });
    dots.forEach((d, i) => d.setAttribute('aria-checked', i === current ? 'true' : 'false'));
  }, { passive: true });
}
