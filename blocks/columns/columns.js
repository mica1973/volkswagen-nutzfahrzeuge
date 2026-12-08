/**
 * columns — two-column section (source: two-columns).
 * Each row: [cell | cell]; a cell holds a picture and/or rich text and trailing text links.
 * Variants: default 12|12, `wide-first` 16|8, `wide-last` 8|16, `cards` (each column an
 * image card: picture, heading, link), `links` (link band: heading | one link per paragraph,
 * each row with an arrow, on the dark gradient), `copy` (two text columns from 560, static
 * template). External links get the external-link glyph
 * (not in `links`).
 * Decode tier: template-slotted.
 */

const SVG_ARROW = '<svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true" fill="currentColor"><path d="m15.99 5.377-.887.99a81 81 0 0 1 4.782 4.635H1.991v1.33h17.877a88 88 0 0 1-4.764 4.583l.886.99c.06-.054 6-5.386 6-6.239 0-.876-5.94-6.235-6-6.289"/></svg>';
const SVG_EXT = '<svg width="14" height="14" viewBox="0 0 24 24" aria-hidden="true" fill="currentColor"><path d="M23.489.483c-.621-.611-.728-.645-10.934-.085l.184 3.39c2.268-.123 4.02-.338 5.427-.39L7.635 13.866l2.398 2.408L20.562 5.777c-.061 1.34-.265 3.162-.404 5.404l3.394.21c.623-10.06.591-10.237-.063-10.908"/><path d="M19.6 15.014h3.398V24H0V1h9v3.395H3.399v16.21H19.6Z"/></svg>';

function el(tag, className, attrs = {}) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  Object.entries(attrs).forEach(([k, v]) => node.setAttribute(k, v));
  return node;
}

const isMedia = (n) => n.matches('picture, img') || (n.matches('p') && !!n.querySelector('picture, img'));
const isLinkRow = (n) => n.matches('p') && !n.matches('.button-wrapper') && n.querySelector('a')
  && n.textContent.trim() === n.querySelector('a').textContent.trim();

function external(a) {
  try {
    return new URL(a.href, window.location.href).origin !== window.location.origin
      && !/volkswagen-nutzfahrzeuge\.de$/.test(new URL(a.href).hostname);
  } catch {
    return false;
  }
}

// a cell that is only an .mp4 link (the delivery pipeline unwraps its paragraph): the source's
// muted looping inline video; the link text is its accessible description
const isVideoLink = (n) => {
  const a = n.matches('a[href]') ? n : n.matches('p') && n.querySelector('a[href]');
  return !!a && /\.mp4(\?|$)/.test(a.getAttribute('href'))
    && n.textContent.trim() === a.textContent.trim();
};

function inlineVideo(n) {
  const a = n.matches('a') ? n : n.querySelector('a[href]');
  const video = el('video', '', {
    src: a.getAttribute('href'),
    'aria-label': a.textContent.trim(),
    preload: 'metadata',
    muted: '',
    loop: '',
    playsinline: '',
  });
  video.muted = true;
  video.loop = true;
  video.playsInline = true;
  if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    video.autoplay = true;
    video.play().catch(() => {});
  }
  return video;
}

function buildCol(cell, side, linkBand) {
  const col = el('div', `columns-col columns-${side}`);
  let text = null;
  [...cell.children].forEach((n) => {
    if (isVideoLink(n)) {
      const media = el('div', 'columns-media media');
      media.append(inlineVideo(n));
      n.remove();
      col.append(media);
      text = null;
    } else if (isMedia(n)) {
      const media = el('div', 'columns-media media');
      media.append(n);
      col.append(media);
      text = null;
    } else if (isLinkRow(n)) {
      const wrap = el('div', 'columns-link tlink-wrap');
      wrap.append(n);
      const a = n.querySelector('a');
      if (linkBand) {
        const arrow = el('span', 'columns-arrow');
        arrow.innerHTML = SVG_ARROW;
        wrap.append(arrow);
      } else if (external(a)) {
        const ext = el('span', 'columns-ext');
        ext.innerHTML = SVG_EXT;
        wrap.append(ext);
      }
      col.append(wrap);
      text = null;
    } else {
      if (!text) {
        text = el('div', 'columns-text rt');
        col.append(text);
      }
      text.append(n);
    }
  });
  return col;
}

export default function decorate(block) {
  if (block.querySelector(':scope > .columns-row')) return; // re-entrant
  const linkBand = block.classList.contains('links');
  [...block.children].forEach((row) => {
    const grid = el('div', 'columns-row');
    const cells = [...row.children];
    cells.forEach((cell, i) => grid.append(buildCol(cell, i === 0 ? 'a' : 'b', linkBand)));
    grid.classList.add(`columns-${cells.length}-cols`);
    row.replaceWith(grid);
  });
}
