/**
 * dealer-services — the dealer's service overview (source: "Unsere Leistungen im Überblick").
 * One row per service: [service name]. Each renders with a check mark; the section's
 * default-content heading is the band head.
 * Variant `intro` (dealers with an introduction): a row [heading, copy] is the intro column and a
 * heading-only row the list head; the service rows follow (intro left, list right from 960px).
 * Decode tier: reconstructive (repeat group = one service per row).
 */

const CHECK = '<svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor"><path fill-rule="evenodd" d="M21.453 6.486 10.637 17.938c-.54.571-1.449.57-1.987-.002l-5.138-5.462.968-.911 5.139 5.462a.035.035 0 0 0 .05 0L20.487 5.572l.967.913Z" clip-rule="evenodd"/></svg>';

export default function decorate(block) {
  if (block.querySelector(':scope > .dealer-services-list')) return; // re-entrant
  const list = document.createElement('ul');
  list.className = 'dealer-services-list';
  const intro = document.createElement('div');
  intro.className = 'dealer-services-intro';
  const aside = document.createElement('div');
  aside.className = 'dealer-services-aside';
  [...block.children].forEach((row) => {
    const nodes = [...row.querySelectorAll(':scope > div > *')];
    if (!nodes.length) {
      row.remove();
      return;
    }
    const heads = nodes.filter((n) => /^H[1-6]$/.test(n.tagName));
    if (heads.length && !list.children.length) {
      (heads.length === nodes.length && intro.children.length ? aside : intro).append(...nodes);
      row.remove();
      return;
    }
    const li = document.createElement('li');
    li.className = 'dealer-services-item';
    const icon = document.createElement('span');
    icon.className = 'dealer-services-icon';
    icon.innerHTML = CHECK;
    li.append(icon, ...nodes);
    list.append(li);
    row.remove();
  });
  if (intro.children.length) {
    aside.append(list);
    block.append(intro, aside);
  } else block.append(list);
}
