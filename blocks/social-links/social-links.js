/**
 * social-links — "Folgen Sie … auf Social Media" (source: mydealer social media links).
 * Rows, classified by content:
 * - head: [text paragraph] → the centred band head
 * - links: [list of links] → round icon buttons; the icon follows the link's host (Facebook,
 *   Instagram, TikTok, YouTube, LinkedIn, XING, X); the authored link text stays as the
 *   accessible name (visually hidden)
 * Decode tier: template-slotted.
 */

const NETWORKS = ['facebook', 'instagram', 'tiktok', 'youtube', 'linkedin', 'xing', 'twitter', 'x'];

function networkOf(href) {
  try {
    const host = new URL(href, window.location.href).hostname.replace(/^www\./, '');
    return NETWORKS.find((n) => host === `${n}.com` || host.startsWith(`${n}.`)) || 'web';
  } catch {
    return 'web';
  }
}

export default function decorate(block) {
  if (block.querySelector(':scope > .social-links-list')) return; // re-entrant
  const head = document.createElement('div');
  head.className = 'social-links-head';
  let list = null;
  [...block.children].forEach((row) => {
    const ul = row.querySelector('ul');
    if (ul && !list) list = ul;
    else head.append(...row.querySelectorAll(':scope > div > *'));
    row.remove();
  });
  if (head.children.length) block.append(head);
  if (list) {
    list.classList.add('social-links-list');
    list.querySelectorAll('a[href]').forEach((a) => {
      a.classList.add('social-links-link', `is-${networkOf(a.getAttribute('href'))}`);
      a.setAttribute('target', '_blank');
      a.setAttribute('rel', 'noopener');
    });
    block.append(list);
  }
}
