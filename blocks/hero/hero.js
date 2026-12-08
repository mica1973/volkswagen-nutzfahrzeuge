/**
 * hero — stage. One row = one slide: [image | heading, lead, CTA paragraphs].
 * Several rows become the auto-advancing stage carousel (5 s per slide, active-bullet fill,
 * pause button, bullets select). One row is a static stage.
 * Variant `basic` (source basic stage): one row [media | h1, CTA paragraphs, breadcrumb list].
 *   Media is a picture or an .mp4 link (muted looping inline video; the link text is its
 *   accessible description) plus optional disclaimer paragraphs ("<sup>n</sup>", "n. text").
 *   Media band 65/70/75vh, title bar below, the breadcrumb list under the bar (hidden < 560).
 *   A second picture is the portrait art direction: it becomes the first picture's source for
 *   viewports up to 9:16 (source basic stage portrait crop).
 *   `basic notes-below` (source program basic stage, section-based disclaimers): the footnote list
 *   sits under the title bar (the reference badge stays on the media), rule below the list.
 *   `basic notes-layer` (program stage with the source's open disclaimer layer): the notes
 *   become the shared footnote overlay (.discl) over the media, closable; the badge is hidden.
 * Variant `editorial` (source editorial stage, newsletter form page): one row [picture | h1,
 *   copy paragraphs, link paragraph] — picture in the left 11/24 at full viewport height from
 *   960px (text column centred beside it), stacked below 960 (picture 65vh, text under it); the
 *   stage starts under the solid 64px bar like the source. External links get the source glyph.
 * Variant `headline` (source headline-only stage, static template): one cell [h1, optional lead
 *   paragraphs], centred
 *   on the page background, no media.
 * @ew-exempt portrait picture: moved into the stage picture as its portrait <source>.
 * @ew-exempt video link text: rendered as the basic stage video's aria-label.
 * @ew-exempt external-link glyph title (editorial link): the source icon's accessible name.
 * Decode tier: template-slotted (authored nodes are moved into empty slot wrappers).
 */

const AUTOPLAY_MS = 5000;
const SVG_PAUSE = '<svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true" fill="currentColor"><path d="M6.835 4.5h1.33v15h-1.33zM15.835 4.5h1.33v15h-1.33z"/></svg>';
const SVG_PLAY = '<svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true" fill="currentColor"><path d="M7.613 4.159C7.797 4.053 7.999 4 8.2 4c.206 0 .412.055.6.165l11.606 6.816c.38.223.597.594.597 1.019s-.218.796-.598 1.019L8.803 19.836a1.184 1.184 0 0 1-1.189.006 1.2 1.2 0 0 1-.608-1.054V5.212c0-.443.227-.837.608-1.053m11.907 7.84L8.334 5.43v13.14z"/></svg>';
const SVG_CLOSE = '<svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true" fill="currentColor"><path d="m21.474 3.467-.942-.941L12 11.059 3.466 2.526l-.94.941L11.059 12l-8.533 8.532.94.942L12 12.941l8.532 8.533.942-.942L12.941 12z"/></svg>';

function el(tag, className, attrs = {}) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  Object.entries(attrs).forEach(([k, v]) => node.setAttribute(k, v));
  return node;
}

function buildSlide(row, index) {
  const slide = el('div', 'hero-slide', { role: 'tabpanel', id: `hero-slide-${index}` });
  const mediaBox = el('div', 'hero-media');
  const content = el('div', 'hero-content');
  const text = el('div', 'hero-text');
  const ctas = el('div', 'hero-ctas');
  const nodes = [...row.querySelectorAll(':scope > div > *')];
  nodes.forEach((node) => {
    if (node.matches('picture, img') || (node.matches('p') && node.querySelector('picture, img'))) {
      mediaBox.append(node);
    } else if (node.matches('p.button-wrapper') || (node.matches('p') && node.querySelector('a')
      && node.textContent.trim() === node.querySelector('a').textContent.trim())) {
      ctas.append(node);
    } else {
      text.append(node);
    }
  });
  content.append(text);
  if (ctas.children.length) content.append(ctas);
  slide.append(mediaBox, content);
  return slide;
}

const isVideoLink = (n) => n.matches('p') && [...n.querySelectorAll('a[href]')]
  .some((a) => /\.(mp4|webm|m4v)(\?|#|$)/i.test(a.getAttribute('href')));

function basicVideo(p) {
  const link = p.querySelector('a[href]');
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
  if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    video.autoplay = true;
    video.play().catch(() => {});
  }
  return video;
}

function decorateBasic(block) {
  const nodes = [...block.querySelectorAll(':scope > div > div > *')];
  const media = el('div', 'hero-band media');
  const bar = el('div', 'hero-bar');
  const title = el('div', 'hero-title');
  const ctas = el('div', 'hero-ctas');
  const crumbs = el('nav', 'hero-breadcrumb', { 'aria-label': 'Breadcrumb' });
  const notes = [];
  let notesBelow = null;
  let refs = null;
  let hasMedia = false;
  nodes.forEach((n) => {
    if (n.matches('picture, img') || (n.matches('p') && n.querySelector('picture, img'))) {
      media.prepend(n);
      hasMedia = true;
    } else if (isVideoLink(n)) {
      media.prepend(basicVideo(n));
      n.remove();
      hasMedia = true;
    } else if (/^H[1-6]$/.test(n.tagName)) title.append(n);
    else if (n.matches('ul, ol')) crumbs.append(n);
    else if (n.matches('p.button-wrapper')) ctas.append(n);
    else if (hasMedia && !title.children.length && n.querySelector('sup')
      && /^[\d\s,]+$/.test(n.textContent)) refs = n;
    else if (hasMedia && !title.children.length) notes.push(n);
    else title.append(n);
  });
  if (refs) {
    const badge = el('div', 'media-refs');
    badge.append(refs);
    media.append(badge);
  }
  if (notes.length && block.classList.contains('notes-layer')) {
    // program stage whose source opens its disclaimer layer over the media: the shared overlay
    // (one note reads without its number, like the source)
    if (notes.length === 1) {
      const first = notes[0].firstChild;
      if (first && first.nodeType === 3) first.nodeValue = first.nodeValue.replace(/^\s*\d+\.\s*/, '');
    }
    const layer = el('div', 'discl');
    const scroll = el('div', 'discl-scroll');
    const body = el('div', 'discl-body');
    const ol = el('ol');
    notes.forEach((n) => {
      const li = el('li');
      li.append(n);
      ol.append(li);
    });
    body.append(ol);
    scroll.append(body);
    const close = el('button', 'discl-close', { type: 'button', 'aria-label': 'Fußnote schließen' });
    close.innerHTML = SVG_CLOSE;
    close.addEventListener('click', () => { layer.hidden = true; });
    layer.append(scroll, close);
    media.append(layer);
  } else if (notes.length) {
    const discl = el('div', 'hero-discl');
    const ol = el('ol');
    notes.forEach((n) => {
      // leading "n." number in its own column: split the authored text node (moved)
      const first = n.firstChild;
      const num = first && first.nodeType === 3 && first.nodeValue.match(/^\s*\d+\.\s*/);
      if (num && block.classList.contains('notes-below')) {
        first.splitText(num[0].length);
        const fn = el('span', 'hero-fn');
        n.insertBefore(fn, first);
        fn.append(first);
      }
      const li = el('li');
      li.append(n);
      ol.append(li);
    });
    discl.append(ol);
    if (block.classList.contains('notes-below')) notesBelow = discl;
    else media.append(discl);
  }
  const pics = [...media.querySelectorAll('picture')];
  if (pics.length > 1) {
    // media.prepend reversed the authored order: the last picture is the authored first
    const [portrait, main] = pics.slice(-2);
    const img = portrait.querySelector('img');
    const src = img.getAttribute('src').replace(/width=\d+/, 'width=1125');
    const source = el('source', '', { media: '(max-aspect-ratio: 9/16)', srcset: src });
    main.prepend(source);
    const holder = portrait.closest('p');
    if (holder && holder.querySelectorAll('picture').length === 1) holder.remove();
    else portrait.remove();
  }
  bar.append(title);
  if (ctas.children.length) bar.append(ctas);
  [...block.children].forEach((row) => row.remove());
  block.append(media, bar);
  if (notesBelow) block.append(notesBelow);
  if (crumbs.children.length) block.append(crumbs);
  const img = media.querySelector('img');
  if (img) {
    img.loading = 'eager';
    img.fetchPriority = 'high';
  }
}

const SVG_EXT = '<svg width="14" height="11" viewBox="0 0 24 24" role="img" fill="currentColor"><title>Öffnet einen externen Link</title><path d="M23.489.483c-.621-.611-.728-.645-10.934-.085l.184 3.39c2.268-.123 4.02-.338 5.427-.39L7.635 13.866l2.398 2.408L20.562 5.777c-.061 1.34-.265 3.162-.404 5.404l3.394.21c.623-10.06.591-10.237-.063-10.908"/><path d="M19.6 15.014h3.398V24H0V1h9v3.395H3.399v16.21H19.6Z"/></svg>';

function decorateEditorial(block) {
  const media = el('div', 'hero-ed-media media');
  const text = el('div', 'hero-ed-text');
  const copy = el('div', 'hero-ed-copy');
  const links = el('div', 'hero-ed-links');
  [...block.querySelectorAll(':scope > div > div > *')].forEach((n) => {
    if (n.matches('picture, img') || (n.matches('p') && n.querySelector('picture, img'))) {
      media.append(n);
    } else if (/^H[1-6]$/.test(n.tagName)) {
      text.append(n);
    } else if (n.matches('p') && n.querySelector('a')
      && n.textContent.trim() === n.querySelector('a').textContent.trim()) {
      const a = n.querySelector('a');
      if (/^https?:/.test(a.getAttribute('href') || '')
        && !/volkswagen-nutzfahrzeuge\.de$/.test(new URL(a.href).hostname)
        && new URL(a.href).origin !== window.location.origin) {
        const icon = el('span', 'hero-ed-ext');
        icon.innerHTML = SVG_EXT;
        a.append(icon);
      }
      links.append(n);
    } else {
      copy.append(n);
    }
  });
  if (copy.children.length) text.append(copy);
  if (links.children.length) text.append(links);
  [...block.children].forEach((row) => row.remove());
  block.append(media, text);
  const img = media.querySelector('img');
  if (img) {
    img.loading = 'eager';
    img.fetchPriority = 'high';
  }
}

function decorateHeadline(block) {
  const inner = el('div', 'hero-headline');
  const rows = [...block.children];
  rows.forEach((row) => row.querySelectorAll(':scope > div').forEach((cell) => {
    inner.append(...cell.childNodes);
  }));
  rows.forEach((row) => row.remove());
  block.append(inner);
}

export default function decorate(block) {
  const done = ':scope > :is(.hero-viewport, .hero-bar, .hero-headline, .hero-ed-text)';
  if (block.querySelector(done)) {
    return; // re-entrant
  }
  if (block.classList.contains('headline')) {
    decorateHeadline(block);
    return;
  }
  if (block.classList.contains('editorial')) {
    decorateEditorial(block);
    return;
  }
  if (block.classList.contains('basic')) {
    decorateBasic(block);
    return;
  }
  const rows = [...block.children];
  const viewport = el('div', 'hero-viewport');
  const track = el('div', 'hero-track');
  const slides = rows.map((row, i) => buildSlide(row, i));
  slides.forEach((s) => track.append(s));
  viewport.append(track);
  rows.forEach((row) => row.remove());
  block.classList.add('on-dark');
  block.append(viewport);

  const first = slides[0]?.querySelector('img');
  if (first) {
    first.loading = 'eager';
    first.fetchPriority = 'high';
  }
  if (slides.length < 2) return;

  block.classList.add('is-carousel');
  block.setAttribute('role', 'region');
  block.setAttribute('aria-roledescription', 'carousel');
  block.setAttribute('aria-label', 'Carousel');
  const nav = el('div', 'hero-nav');
  const controls = el('div', 'hero-controls');
  const pauseBox = el('div', 'hero-pause');
  const pause = el('button', '', { type: 'button', 'aria-label': 'Pause slide auto advancing' });
  pause.innerHTML = SVG_PAUSE;
  pauseBox.append(pause);
  const bullets = el('div', 'hero-bullets', { role: 'tablist', 'aria-label': 'Seiten der Mediengalerie' });
  const dots = slides.map((slide, i) => {
    const heading = slide.querySelector('h1, h2, h3');
    const dot = el('button', '', {
      type: 'button',
      role: 'tab',
      'aria-label': heading ? heading.textContent.trim() : `${i + 1}`,
      'aria-controls': slide.id,
    });
    bullets.append(dot);
    return dot;
  });
  controls.append(pauseBox, bullets);
  nav.append(controls);
  block.prepend(nav);

  let index = 0;
  let timer = null;
  const show = (n) => {
    index = (n + slides.length) % slides.length;
    track.style.transform = `translateX(${-100 * index}%)`;
    slides.forEach((s, k) => s.setAttribute('aria-hidden', k === index ? 'false' : 'true'));
    dots.forEach((d, k) => {
      d.classList.toggle('is-current', k === index);
      d.setAttribute('aria-selected', k === index ? 'true' : 'false');
    });
    // restart the fill animation of the active bullet
    const dot = dots[index];
    dot.classList.remove('is-current');
    // eslint-disable-next-line no-unused-expressions
    dot.offsetWidth;
    dot.classList.add('is-current');
  };
  const play = () => {
    clearInterval(timer);
    block.classList.add('is-playing');
    block.classList.remove('is-paused');
    timer = setInterval(() => show(index + 1), AUTOPLAY_MS);
    show(index);
  };
  const stop = () => {
    clearInterval(timer);
    block.classList.remove('is-playing');
    block.classList.add('is-paused');
  };
  pause.addEventListener('click', () => {
    if (block.classList.contains('is-paused')) {
      pause.setAttribute('aria-label', 'Pause slide auto advancing');
      pause.innerHTML = SVG_PAUSE;
      play();
    } else {
      pause.setAttribute('aria-label', 'Play slide auto advancing');
      pause.innerHTML = SVG_PLAY;
      stop();
    }
  });
  dots.forEach((d, k) => d.addEventListener('click', () => {
    show(k);
    if (!block.classList.contains('is-paused')) play();
  }));
  show(0);
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    pause.setAttribute('aria-label', 'Play slide auto advancing');
    pause.innerHTML = SVG_PLAY;
    block.classList.add('is-paused');
  } else {
    play();
  }
}
