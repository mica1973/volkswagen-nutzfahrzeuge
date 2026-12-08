/**
 * single-column — editorial single column (source: single-column section).
 * One row per slot, in reading order:
 * - text: headline (h2 / h3), paragraphs, lists, link paragraphs;
 * - quote: a blockquote (large pull quote with the source's quote mark and rule);
 * - media: a picture, or a paragraph with an .mp4 link (+ optional disclaimer paragraphs
 *   "<sup>n</sup>" / "n. text"). A plain link = muted looping inline video (cinemagraph,
 *   plays while visible); an italic link = video player (paused, round play control).
 *   A link paragraph to a transcript file (.txt / .pdf) becomes the player's
 *   "Transkript herunterladen" control (icon button in the control bar, bottom right).
 * Variants size the media: default 50vw, `large` 80vw, `wide` 66vw, `full` full bleed,
 *   `medium` 80vw (< 560) / 66vw with rounded corners (source layout MEDIUM, article template).
 * Variant `toolbar`: the player shows the source's control bar (play / pause, progress track,
 *   remaining time, sound, fullscreen) wired to the native video; the bar fades while playing idle.
 * Variant `copy`: copy-only section (static template), wider content pads from 1600; h3–h6 stay
 *   in the rich-text column and lists carry the source dash markers.
 * Variant `numbered`: ordered lists count with the source's decimal-leading-zero counter.
 * @ew-exempt video link text: rendered as the video's aria-label (accessible description).
 * Decode tier: template-slotted (authored nodes move into slot wrappers by role).
 */

const SVG_PAUSE = '<svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true" fill="currentColor"><path d="M6.835 4.5h1.33v15h-1.33zM15.835 4.5h1.33v15h-1.33z"/></svg>';
const SVG_SOUND_OFF = '<svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true" fill="currentColor"><path d="M13.994 3.212a1 1 0 0 0-.49.124l-6.33 3.426a2.06 2.06 0 0 1-.979.248H2.033a1.014 1.014 0 0 0-1.02 1.008v7.964a1.014 1.014 0 0 0 1.02 1.008h4.163a2.06 2.06 0 0 1 .979.248l6.33 3.426a1.026 1.026 0 0 0 1.383-.4 1 1 0 0 0 .126-.484V4.22a1.014 1.014 0 0 0-1.02-1.008M2.344 8.34H5.71v7.32H2.343zM13.683 12v7.249l-5.876-3.181a3.4 3.4 0 0 0-.768-.3V8.232a3.4 3.4 0 0 0 .768-.3l5.875-3.18zM23.012 9.952l-.942-.939-2.046 2.047-2.046-2.047-.942.939L19.084 12l-2.048 2.048.942.939 2.046-2.047 2.046 2.047.942-.939L20.964 12z"/></svg>';
const SVG_SOUND_ON = '<svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true" fill="currentColor"><path d="M13.994 3.212a1 1 0 0 0-.49.124l-6.33 3.426a2.06 2.06 0 0 1-.979.248H2.033a1.014 1.014 0 0 0-1.02 1.008v7.964a1.014 1.014 0 0 0 1.02 1.008h4.163a2.06 2.06 0 0 1 .979.248l6.33 3.426a1.026 1.026 0 0 0 1.383-.4 1 1 0 0 0 .126-.484V4.22a1.014 1.014 0 0 0-1.02-1.008M2.344 8.34H5.71v7.32H2.343zM13.683 12v7.249l-5.876-3.181a3.4 3.4 0 0 0-.768-.3V8.232a3.4 3.4 0 0 0 .768-.3l5.875-3.18zM17.2 7.4l.9-.9a7.8 7.8 0 0 1 0 11l-.9-.9a6.5 6.5 0 0 0 0-9.2"/></svg>';
const SVG_FULL = '<svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true" fill="currentColor"><path d="M23.2 8.5h-1.4V2.2h-6.3V.9h6.9c.5 0 .8.3.8.8zM8.5 23.2H1.6c-.5 0-.8-.3-.8-.8v-6.9h1.4v6.3h6.3zM2.2 8.5H.9V1.6c0-.5.3-.8.8-.8h6.8v1.3H2.2zM22.4 23.2h-6.9v-1.3h6.3v-6.4h1.3v6.9c.1.5-.2.8-.7.8"/></svg>';
const SVG_PLAY = '<svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true" fill="currentColor"><path d="M7.613 4.159C7.797 4.053 7.999 4 8.2 4c.206 0 .412.055.6.165l11.606 6.816c.38.223.597.594.597 1.019s-.218.796-.598 1.019L8.803 19.836a1.184 1.184 0 0 1-1.189.006 1.2 1.2 0 0 1-.608-1.054V5.212c0-.443.227-.837.608-1.053m11.907 7.84L8.334 5.43v13.14z"/></svg>';

function el(tag, className, attrs = {}) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  Object.entries(attrs).forEach(([k, v]) => node.setAttribute(k, v));
  return node;
}

const videoHref = (a) => /\.(mp4|webm|m4v)(\?|#|$)/i.test(a.getAttribute('href') || '');
const videoLink = (n) => n.matches('p') && [...n.querySelectorAll('a[href]')].find(videoHref);
const isPicture = (n) => n.matches('picture, img') || (n.matches('p') && !!n.querySelector('picture, img'));
const transcriptLink = (n) => n.matches('p') && n.querySelectorAll('a').length === 1
  && /\.(txt|pdf)(\?|#|$)/i.test(n.querySelector('a').getAttribute('href') || '')
  && n.textContent.trim() === n.querySelector('a').textContent.trim();
const isLinkRow = (n) => n.matches('p') && n.querySelector('a') && !n.querySelector('sup')
  && n.textContent.trim() === n.querySelector('a').textContent.trim();

const clock = (s) => {
  const t = Math.max(0, Math.round(s || 0));
  return { text: `${Math.floor(t / 60)}:${String(t % 60).padStart(2, '0')}`, said: `${Math.floor(t / 60)} ${t % 60}` };
};

/** source control bar for the player (variant `toolbar`): UI chrome, labels are not authored */
function buildToolbar(box, video) {
  box.classList.add('has-toolbar');
  const shade = el('div', 'single-column-shade');
  const bar = el('div', 'single-column-bar');
  const play = el('button', 'single-column-btn', { type: 'button', 'aria-label': 'Video starten' });
  play.innerHTML = SVG_PLAY;
  const track = el('div', 'single-column-track');
  const knob = el('button', '', { type: 'button', 'aria-label': 'Zeitfortschritt' });
  track.append(knob);
  const time = el('div', 'single-column-time');
  const shown = el('div', 'single-column-time-text');
  const said = el('span', 'single-column-vh');
  time.append(shown, said);
  const sound = el('div', 'single-column-sound');
  const mute = el('button', 'single-column-btn', { type: 'button', 'aria-label': 'Lautstärke regeln Ton einschalten' });
  mute.innerHTML = SVG_SOUND_OFF;
  const vol = el('div', 'single-column-vol');
  vol.append(el('button', '', { type: 'button', 'aria-label': 'Tonfortschritt' }));
  sound.append(mute, vol);
  const full = el('button', 'single-column-btn', { type: 'button', 'aria-label': 'Video im Vollbild anzeigen' });
  full.innerHTML = SVG_FULL;
  bar.append(play, track, time, sound, full);
  box.append(shade, bar);

  const update = () => {
    const d = video.duration || 0;
    const left = clock(d - (video.currentTime || 0));
    shown.textContent = left.text;
    said.textContent = `Verbleibende Zeit, ${left.said}`;
    box.style.setProperty('--progress', d ? `${(100 * video.currentTime) / d}%` : '0%');
  };
  let idle = null;
  const wake = () => {
    box.classList.remove('is-idle');
    clearTimeout(idle);
    if (!video.paused) idle = setTimeout(() => box.classList.add('is-idle'), 2000);
  };
  const toggle = () => {
    if (video.paused) video.play().catch(() => {});
    else video.pause();
  };
  play.addEventListener('click', toggle);
  shade.addEventListener('click', toggle);
  video.addEventListener('play', () => {
    play.innerHTML = SVG_PAUSE;
    play.setAttribute('aria-label', 'Video pausieren');
    wake();
  });
  video.addEventListener('pause', () => {
    play.innerHTML = SVG_PLAY;
    play.setAttribute('aria-label', 'Video starten');
    wake();
  });
  video.addEventListener('ended', () => { video.currentTime = 0; });
  video.addEventListener('timeupdate', update);
  video.addEventListener('loadedmetadata', update);
  video.addEventListener('durationchange', update);
  track.addEventListener('click', (e) => {
    const r = track.getBoundingClientRect();
    if (!video.duration || !r.width) return;
    video.currentTime = ((e.clientX - r.left) / r.width) * video.duration;
  });
  mute.addEventListener('click', () => {
    video.muted = !video.muted;
    mute.innerHTML = video.muted ? SVG_SOUND_OFF : SVG_SOUND_ON;
    mute.setAttribute('aria-label', `Lautstärke regeln Ton ${video.muted ? 'einschalten' : 'ausschalten'}`);
  });
  full.addEventListener('click', () => {
    if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
    else if (box.requestFullscreen) box.requestFullscreen().catch(() => {});
  });
  box.addEventListener('pointermove', wake);
  update();
}

function buildVideo(link, toolbar = false) {
  const player = !!(link.closest('em') || link.classList.contains('button'));
  const box = el('div', `single-column-video${player ? ' is-player' : ''}`);
  const video = el('video', '', {
    src: link.getAttribute('href'),
    'aria-label': link.textContent.trim(),
    preload: 'metadata',
    playsinline: '',
  });
  video.playsInline = true;
  box.append(video);
  if (player && toolbar) {
    video.muted = true;
    video.setAttribute('muted', '');
    buildToolbar(box, video);
    return box;
  }
  if (player) {
    const btn = el('button', 'single-column-play', { type: 'button', 'aria-label': 'Video abspielen' });
    btn.innerHTML = SVG_PLAY;
    btn.addEventListener('click', () => {
      video.controls = true;
      btn.remove();
      video.play().catch(() => {});
    });
    box.append(btn);
    return box;
  }
  video.muted = true;
  video.loop = true;
  video.setAttribute('muted', '');
  video.setAttribute('loop', '');
  if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches && 'IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) video.play().catch(() => {});
        else video.pause();
      });
    }, { threshold: 0.25 });
    io.observe(box);
  }
  return box;
}

function buildMedia(nodes, toolbar = false) {
  const media = el('div', 'single-column-media media');
  const notes = [];
  let refs = null;
  let transcript = null;
  nodes.forEach((n) => {
    const link = videoLink(n);
    if (link) {
      media.prepend(buildVideo(link, toolbar));
      n.remove();
    } else if (!transcript && transcriptLink(n)) {
      transcript = el('div', 'single-column-transcript');
      n.querySelector('a').setAttribute('download', '');
      transcript.append(n);
    } else if (isPicture(n)) media.prepend(n);
    else if (!refs && n.querySelector('sup') && /^[\d\s,]+$/.test(n.textContent)) refs = n;
    else notes.push(n);
  });
  if (refs) {
    const badge = el('div', 'media-refs');
    badge.append(refs);
    media.append(badge);
  }
  if (transcript) media.append(transcript);
  if (notes.length) {
    const discl = el('div', 'single-column-discl');
    const ol = el('ol');
    notes.forEach((n) => {
      const li = el('li');
      li.append(n);
      ol.append(li);
    });
    discl.append(ol);
    media.append(discl);
  }
  return media;
}

/** inlineSub: h3–h6 stay in the rich-text column (variant `copy`: source Richtext h3) */
function buildText(nodes, inlineSub = false) {
  const frag = [];
  let text = null;
  nodes.forEach((n) => {
    if (/^H[1-6]$/.test(n.tagName) && !(inlineSub && /^H[3-6]$/.test(n.tagName))) {
      const head = el('div', 'single-column-headline');
      head.append(n);
      frag.push(head);
      text = null;
      return;
    }
    if (!text) {
      text = el('div', 'single-column-text rt');
      frag.push(text);
    }
    if (isLinkRow(n) && !n.matches('.button-wrapper')) {
      const wrap = el('div', 'single-column-link tlink-wrap');
      wrap.append(n);
      text.append(wrap);
    } else text.append(n);
  });
  return frag;
}

const BLOCK_TAGS = /^(P|H[1-6]|UL|OL|PICTURE|DIV|BLOCKQUOTE|PRE|TABLE|IMG)$/;
/** the delivery pipeline unwraps a cell's single paragraph: re-wrap bare inline content */
function wrapBareCells(block) {
  block.querySelectorAll(':scope > div > div').forEach((cell) => {
    const nodes = [...cell.childNodes];
    const bare = nodes.some((n) => n.nodeType === 3 && n.textContent.trim());
    if (!bare || [...cell.children].some((c) => BLOCK_TAGS.test(c.tagName))) return;
    const p = document.createElement('p');
    p.append(...nodes);
    cell.append(p);
  });
}

export default function decorate(block) {
  if (block.querySelector(':scope > .single-column-slot')) return; // re-entrant
  wrapBareCells(block);
  const rows = [...block.children];
  rows.forEach((row) => {
    const nodes = [...row.querySelectorAll(':scope > div > *')];
    const slot = el('div', 'single-column-slot');
    if (nodes.some((n) => videoLink(n) || isPicture(n))) {
      slot.classList.add('is-media');
      slot.append(buildMedia(nodes, block.classList.contains('toolbar')));
    } else if (nodes.length === 1 && nodes[0].matches('blockquote')) {
      slot.classList.add('is-quote');
      const q = el('div', 'single-column-quote');
      q.append(nodes[0]);
      slot.append(q);
    } else {
      slot.classList.add('is-text');
      slot.append(...buildText(nodes, block.classList.contains('copy')));
    }
    row.replaceWith(slot);
  });
}
