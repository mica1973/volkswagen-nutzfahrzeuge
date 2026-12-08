/**
 * mood-gallery — image / cinemagraph mosaic (source: mood gallery section).
 * One row per item: [picture | paragraph with an .mp4 link (muted looping video; the link text
 * is its accessible description)] + optional disclaimer paragraphs ("<sup>n</sup>", "n. text").
 * Items are authored in reading order (row 1 left to right, then row 2); the mosaic shape
 * follows the item count (2, 3, 4 or 5) from 960px; below, a swipe slider with dots.
 * An image item opens the source's gallery layer: a full-cover button (labelled by the image
 * alt) shows a presentational enlargement in a modal <dialog>.
 * @ew-exempt video link text: rendered as the video's aria-label (accessible description).
 * Decode tier: reconstructive (repeat group = one item per row).
 */

function el(tag, className, attrs = {}) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  Object.entries(attrs).forEach(([k, v]) => node.setAttribute(k, v));
  return node;
}

const videoHref = (a) => /\.(mp4|webm|m4v)(\?|#|$)/i.test(a.getAttribute('href') || '');
const videoLink = (n) => n.matches('p') && [...n.querySelectorAll('a[href]')].find(videoHref);
const isPicture = (n) => n.matches('picture, img') || (n.matches('p') && !!n.querySelector('picture, img'));

function buildVideo(link) {
  const video = el('video', '', {
    src: link.getAttribute('href'),
    'aria-label': link.textContent.trim(),
    preload: 'metadata',
    muted: '',
    loop: '',
    playsinline: '',
  });
  video.muted = true;
  video.loop = true;
  video.playsInline = true;
  if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches && 'IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) video.play().catch(() => {});
        else video.pause();
      });
    }, { threshold: 0.25 });
    io.observe(video);
  }
  return video;
}

function openLayer(block, img) {
  let layer = block.querySelector(':scope > .mood-gallery-layer');
  if (!layer) {
    layer = el('dialog', 'mood-gallery-layer', { 'aria-label': 'Mediengalerie' });
    const close = el('button', 'mood-gallery-layer-close', { type: 'button', 'aria-label': 'Schließen' });
    close.addEventListener('click', () => layer.close());
    layer.addEventListener('click', (e) => { if (e.target === layer) layer.close(); });
    layer.append(close, el('div', 'mood-gallery-layer-media'));
    block.append(layer);
  }
  const box = layer.querySelector('.mood-gallery-layer-media');
  const big = el('img', '', { src: img.currentSrc || img.src, alt: img.alt });
  box.replaceChildren(big);
  layer.showModal();
}

function buildItem(block, row) {
  const li = el('li', 'mood-gallery-item');
  const media = el('div', 'mood-gallery-media media');
  const notes = [];
  let refs = null;
  [...row.querySelectorAll(':scope > div > *')].forEach((n) => {
    const link = videoLink(n);
    if (link) {
      media.prepend(buildVideo(link));
      n.remove();
      li.classList.add('is-video');
    } else if (isPicture(n)) media.prepend(n);
    else if (!refs && n.querySelector('sup') && /^[\d\s,]+$/.test(n.textContent)) refs = n;
    else notes.push(n);
  });
  if (refs) {
    const badge = el('div', 'media-refs');
    badge.append(refs);
    media.append(badge);
  }
  if (notes.length) {
    const discl = el('div', 'mood-gallery-discl');
    const ol = el('ol');
    notes.forEach((n) => {
      const item = el('li');
      item.append(n);
      ol.append(item);
    });
    discl.append(ol);
    media.append(discl);
  }
  const img = !li.classList.contains('is-video') && media.querySelector('img');
  if (img) {
    const zoom = el('button', 'mood-gallery-zoom', { type: 'button', 'aria-label': img.alt || 'Bild vergrößern' });
    zoom.addEventListener('click', () => openLayer(block, img));
    media.append(zoom);
  }
  li.append(media);
  return li;
}

export default function decorate(block) {
  if (block.querySelector(':scope > .mood-gallery-list')) return; // re-entrant
  const rows = [...block.children];
  const list = el('ul', 'mood-gallery-list');
  const items = rows.map((r) => buildItem(block, r));
  items.forEach((i) => list.append(i));
  rows.forEach((r) => r.remove());
  block.classList.add(`mg-${Math.min(Math.max(items.length, 2), 5)}`);
  const lentils = el('div', 'mood-gallery-lentils lentils');
  const pill = el('div', 'lentils-pill');
  const lrow = el('div', 'lentils-row');
  const dots = items.map((item, i) => {
    const dot = el('button', 'lentil', {
      type: 'button',
      role: 'radio',
      'aria-checked': i === 0 ? 'true' : 'false',
      'aria-label': `Seiten der Mediengalerie ${i + 1}`,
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
