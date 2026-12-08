/**
 * video — looping brand video, optionally beside copy.
 * One row: [copy | video link] (copy first = 8|16 split) or a single [video link] cell.
 * The video link (an .mp4 href) becomes a muted, looping, inline <video>; its link text is the
 * accessible description. Autoplays while visible on wide screens (unless reduced motion);
 * the round control starts / stops the animation.
 * @ew-exempt video link text: rendered as the video's aria-label (accessible description).
 * Decode tier: template-slotted.
 */

const SVG_PLAY = '<svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true" fill="currentColor"><path d="M7.613 4.159C7.797 4.053 7.999 4 8.2 4c.206 0 .412.055.6.165l11.606 6.816c.38.223.597.594.597 1.019s-.218.796-.598 1.019L8.803 19.836a1.184 1.184 0 0 1-1.189.006 1.2 1.2 0 0 1-.608-1.054V5.212c0-.443.227-.837.608-1.053m11.907 7.84L8.334 5.43v13.14z"/></svg>';
const SVG_PAUSE = '<svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true" fill="currentColor"><path d="M6.835 4.5h1.33v15h-1.33zM15.835 4.5h1.33v15h-1.33z"/></svg>';

function el(tag, className, attrs = {}) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  Object.entries(attrs).forEach(([k, v]) => node.setAttribute(k, v));
  return node;
}

function buildPlayer(link) {
  const figure = el('figure', 'video-player media');
  const video = el('video', '', {
    src: link.getAttribute('href'),
    'aria-label': link.textContent.trim(),
    preload: 'metadata',
  });
  video.muted = true;
  video.loop = true;
  video.playsInline = true;
  video.setAttribute('muted', '');
  video.setAttribute('playsinline', '');
  video.setAttribute('loop', '');
  const bar = el('div', 'video-bar');
  const btn = el('button', '', { type: 'button', 'aria-label': 'Animation starten' });
  btn.innerHTML = SVG_PLAY;
  bar.append(btn);
  figure.append(video, bar);

  let userPaused = false;
  const sync = () => {
    const playing = !video.paused;
    btn.innerHTML = playing ? SVG_PAUSE : SVG_PLAY;
    btn.setAttribute('aria-label', playing ? 'Animation stoppen' : 'Animation starten');
  };
  video.addEventListener('play', sync);
  video.addEventListener('pause', sync);
  btn.addEventListener('click', () => {
    if (video.paused) {
      userPaused = false;
      video.play().catch(() => {});
    } else {
      userPaused = true;
      video.pause();
    }
  });
  const auto = window.matchMedia('(width >= 960px)').matches
    && !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (auto && 'IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting && !userPaused) video.play().catch(() => {});
        else if (!e.isIntersecting) video.pause();
      });
    }, { threshold: 0.25 });
    io.observe(figure);
  }
  return figure;
}

export default function decorate(block) {
  if (block.querySelector('.video-player')) return; // re-entrant
  const cells = [...block.querySelectorAll(':scope > div > div')];
  const layout = el('div', 'video-layout');
  cells.forEach((cell) => {
    const link = [...cell.querySelectorAll('a[href]')]
      .find((a) => /\.(mp4|webm|m4v)(\?|#|$)/i.test(a.getAttribute('href')));
    if (link) {
      const media = el('div', 'video-media');
      media.append(buildPlayer(link));
      layout.append(media);
      return;
    }
    const copy = el('div', 'video-copy');
    [...cell.children].forEach((n) => {
      if (n.matches('p') && n.querySelector('a') && !n.matches('.button-wrapper')
        && n.textContent.trim() === n.querySelector('a').textContent.trim()) {
        const wrap = el('div', 'video-link tlink-wrap');
        wrap.append(n);
        copy.append(wrap);
      } else copy.append(n);
    });
    layout.append(copy);
  });
  if (layout.children.length > 1) block.classList.add('has-copy');
  [...block.children].forEach((row) => row.remove());
  block.append(layout);
}
