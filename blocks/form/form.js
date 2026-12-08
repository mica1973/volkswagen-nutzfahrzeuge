/**
 * form — request form surface of the source form feature app (test drive, quote, contact).
 * Submission is not wired (stardust/dynamic-features.md rows 8 and 16: no backend, no captcha);
 * the UI ships with a "no backend connected" status on submit.
 * Variant `test-drive`: the four-step test-drive request wizard. Rows, classified by content:
 * - [<ol> step labels] — the step navigation (one item per step).
 * - [h2] — starts an authored step panel (step 1 = the first h2, and so on).
 * - [label | <ul> option labels] — a select field; the first one is required.
 * - [label | select] — a dependent select, enabled once the previous select has a value.
 * - [label | button] — the step's next button label ("zu Schritt 2/4").
 * Steps without an authored panel get the app's own controls (dealer search, date, contact),
 * picked by the step label (Händler / Termin / Kontakt), so 3-step forms (quote) fit too.
 * Variant `accordion` (quote request, accordion layout): numbered collapsible steps. Rows:
 * - [h5] — starts a step (its title); the first step is open, later ones unlock in order.
 * - [h2] — a heading inside the step; [label | <ul>] / [label | select] as above.
 * - [label | input | search (| placeholder)] — a text field (required when the label ends in *).
 * - [paragraph] — a note line; [label | button] — the step's next button label.
 *   A `search` field gets the source dealer-selector controls (locate, suggestion list,
 *   List / Map switch, zoom buttons; the dealer service is not wired — dynamic-features row 3).
 * @ew-exempt kind cells (select / input / search / button) and placeholder cells: control
 *   configuration, rendered as the control type and the placeholder attribute.
 * @ew-exempt dealer-selector app controls (Standort ermitteln, List, Map, zoom labels): integration
 *   UI of the source app, not authored body text.
 * @ew-exempt option list items: rendered as the native <option>s of the select (a select cannot
 *   host authored nodes); app controls of steps 2-4 and the generated next/back labels.
 * Decode tier: reconstructive (rows classified by content, authored nodes moved into slots).
 */

const ICON = {
  arrow: '<svg width="12" height="12" viewBox="0 0 12 12" fill="currentColor" aria-hidden="true"><path d="m7.783 2.418-.888.99c.802.718 1.472 1.37 1.98 1.885H1.01v1.33h7.878a49 49 0 0 1-1.992 1.886l.887.99c3.272-2.93 3.272-3.349 3.272-3.528 0-.515-1.78-2.217-3.272-3.553"/></svg>',
  chevron: '<svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 18.999c-.45 0-.873-.178-1.189-.5L1.025 8.502l.95-.93 9.785 9.996a.34.34 0 0 0 .48-.001l9.784-9.995.951.93-9.785 9.996c-.317.324-.74.501-1.19.501"/></svg>',
};

/* app controls of the steps the page does not author (source app, settled labels), picked by
   the step tab's label: the quote form has no date step, so steps are not matched by index */
const APP_STEPS = {
  dealer: {
    title: 'Wählen Sie einen Händler*',
    fields: [{
      kind: 'input', label: 'Postleitzahl oder Ort*', name: 'dealer', required: true,
    }],
  },
  date: {
    title: 'Wählen Sie einen Wunschtermin*',
    fields: [
      {
        kind: 'input', type: 'date', label: 'Wunschtermin*', name: 'date', required: true,
      },
      { kind: 'select', label: 'Uhrzeit', options: ['Vormittag', 'Nachmittag'] },
    ],
  },
  contact: {
    title: 'Ihre Kontaktdaten',
    fields: [
      { kind: 'select', label: 'Anrede', options: ['Frau', 'Herr', 'Divers'] },
      {
        kind: 'input', label: 'Vorname*', name: 'given-name', required: true,
      },
      {
        kind: 'input', label: 'Nachname*', name: 'family-name', required: true,
      },
      {
        kind: 'input', type: 'email', label: 'E-Mail*', name: 'email', required: true,
      },
      {
        kind: 'input', type: 'tel', label: 'Telefon', name: 'tel',
      },
    ],
  },
};
const STEP_ORDER = [null, 'dealer', 'date', 'contact'];

function appStep(tab, index) {
  const label = tab ? tab.textContent : '';
  if (/händler/i.test(label)) return APP_STEPS.dealer;
  if (/termin/i.test(label)) return APP_STEPS.date;
  if (/kontakt/i.test(label)) return APP_STEPS.contact;
  return APP_STEPS[STEP_ORDER[index] || 'contact'];
}
const NOT_WIRED = 'Ihre Anfrage kann derzeit nicht übermittelt werden: kein Formular-Backend verbunden.';

function el(tag, className, attrs = {}) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  Object.entries(attrs).forEach(([k, v]) => node.setAttribute(k, v));
  return node;
}

function text(tag, className, value) {
  const node = el(tag, className);
  node.textContent = value;
  return node;
}

/** select field; `label` is the authored paragraph (moved) or a string (app control) */
function selectField(label, options, opts = {}) {
  const labelText = typeof label === 'string' ? label : label.textContent;
  const wrap = el('label', 'form-select', { title: labelText });
  const float = el('span', 'form-float');
  const inner = el('div', 'form-select-in');
  const sel = el('select');
  if (opts.required) sel.required = true;
  if (opts.name) sel.name = opts.name;
  const empty = new Option('', '', true, true);
  empty.hidden = true;
  const head = new Option(labelText, '');
  head.disabled = true;
  sel.append(empty, head);
  options.forEach((o) => sel.append(new Option(o, o)));
  const ph = el('div', 'form-ph');
  if (typeof label === 'string') ph.textContent = label;
  else ph.append(label);
  inner.append(sel, ph);
  const chev = el('span', 'form-chev');
  chev.innerHTML = ICON.chevron;
  wrap.append(float, inner, chev);
  const sync = () => {
    wrap.classList.toggle('has-value', !!sel.value);
    if (sel.value) wrap.classList.remove('is-invalid');
  };
  sel.addEventListener('change', sync);
  if (opts.disabled) {
    sel.disabled = true;
    wrap.classList.add('is-disabled');
  }
  return wrap;
}

/** input field; `f.label` is a string (app control) or the authored paragraph (moved) */
function inputField(f) {
  const labelText = typeof f.label === 'string' ? f.label : f.label.textContent;
  const wrap = el('label', 'form-input', { title: labelText });
  const input = el('input', '', {
    type: f.type || 'text', name: f.name || '', placeholder: f.placeholder || ' ',
  });
  if (f.required) input.required = true;
  if (f.name && f.type !== 'date') input.autocomplete = f.name === 'dealer' ? 'postal-code' : f.name;
  const ph = el('span', 'form-ph');
  if (typeof f.label === 'string') ph.textContent = f.label;
  else ph.append(f.label);
  if (f.placeholder) wrap.classList.add('has-placeholder');
  wrap.append(input, ph);
  input.addEventListener('input', () => {
    wrap.classList.toggle('has-value', !!input.value);
    if (input.value) wrap.classList.remove('is-invalid');
  });
  return wrap;
}

function appPanel(step) {
  const fields = el('div', 'form-fields');
  fields.append(text('h2', 'form-app-title', step.title));
  step.fields.forEach((f) => {
    fields.append(f.kind === 'select'
      ? selectField(f.label, f.options, { name: f.label.toLowerCase() })
      : inputField(f));
  });
  return fields;
}

/** the cell's paragraph; a single-paragraph cell the pipeline unwrapped is re-wrapped */
function para(cell) {
  if (!cell) return null;
  const p = cell.querySelector('p');
  if (p || cell.children.length || !cell.textContent.trim()) return p;
  const wrap = el('p');
  wrap.append(...cell.childNodes);
  cell.append(wrap);
  return wrap;
}

function valid(panel) {
  let ok = true;
  panel.querySelectorAll('select[required], input[required]').forEach((c) => {
    if (!c.value) {
      c.closest('label')?.classList.add('is-invalid');
      if (ok) c.focus();
      ok = false;
    }
  });
  return ok;
}

function testDrive(block) {
  const rows = [...block.children];
  const wiz = el('div', 'form-wiz');
  const steps = el('header', 'form-steps');
  const bar = el('div', 'form-steps-bar');
  const stepsIn = el('div', 'form-steps-in');
  bar.append(stepsIn);
  steps.append(bar);
  const body = el('div', 'form-body');
  const panelWrap = el('div', 'form-panel');
  const form = el('form', 'form-form', { novalidate: '', action: '#' });
  panelWrap.append(form);
  const actions = el('div', 'form-bar');
  const rule = el('div', 'form-bar-rule');
  const barIn = el('div', 'form-bar-in');
  const backSlot = el('div', 'form-back-slot');
  const nextSlot = el('div', 'form-next-slot');
  barIn.append(backSlot, nextSlot);
  rule.append(barIn);
  actions.append(rule);
  body.append(panelWrap, actions);
  wiz.append(steps, body);

  let list = null;
  const panels = [];
  const nextLabels = [];
  let fields = null;
  let lastSelect = null;
  rows.forEach((row) => {
    const cells = [...row.children];
    const kind = (cells[1]?.textContent || '').trim().toLowerCase();
    const first = cells[0];
    const ol = first?.querySelector('ol');
    const heading = first?.querySelector('h2, h3, h4');
    const label = heading || ol ? null : para(first);
    if (ol && !list) {
      list = ol;
    } else if (heading && !kind) {
      fields = el('div', 'form-fields');
      fields.append(...first.childNodes);
      panels.push(fields);
      lastSelect = null;
    } else if (label && kind === 'button') {
      nextLabels[Math.max(panels.length - 1, 0)] = label;
    } else if (label && (cells[1]?.querySelector('ul, ol') || kind === 'select')) {
      if (!fields) {
        fields = el('div', 'form-fields');
        panels.push(fields);
      }
      const opts = [...(cells[1].querySelectorAll('li'))].map((li) => li.textContent.trim());
      const dependent = !opts.length;
      const field = selectField(label, opts, { required: !lastSelect, disabled: dependent });
      if (dependent && lastSelect) {
        const parentSel = lastSelect.querySelector('select');
        const childSel = field.querySelector('select');
        parentSel.addEventListener('change', () => {
          childSel.querySelectorAll('option:not([disabled]):not([hidden])').forEach((o) => o.remove());
          if (parentSel.value) childSel.append(new Option('Keine Präferenz', 'Keine Präferenz'));
          childSel.disabled = !parentSel.value;
          field.classList.toggle('is-disabled', !parentSel.value);
        });
      }
      fields.append(field);
      lastSelect = field;
    }
    row.remove();
  });

  /* step navigation */
  const tabs = list ? [...list.children] : [];
  const total = Math.max(tabs.length, panels.length, 1);
  if (list) {
    list.classList.add('form-tabs');
    list.setAttribute('role', 'tablist');
    tabs.forEach((li, i) => {
      const tab = el('span', 'form-tab');
      const pill = el('span', 'form-pill');
      pill.append(...li.childNodes);
      tab.append(pill);
      li.append(tab);
      li.setAttribute('role', 'tab');
      li.id = `form-step-tab-${i}`;
    });
    const scroll = el('button', 'form-scroll', { type: 'button', 'aria-label': 'Scroll forward', tabindex: '-1' });
    scroll.innerHTML = ICON.arrow;
    scroll.addEventListener('click', () => list.scrollBy({ left: 160, behavior: 'smooth' }));
    stepsIn.append(list, scroll);
  }

  /* step panels: authored first, app controls for the rest */
  const stepEls = [];
  for (let i = 0; i < total; i += 1) {
    const cols = el('div', 'form-cols', { 'data-step': String(i + 1), role: 'tabpanel' });
    if (tabs[i]) cols.setAttribute('aria-labelledby', tabs[i].id);
    cols.append(panels[i] || appPanel(appStep(tabs[i], i)));
    if (i === 0) {
      const visual = el('div', 'form-visual');
      visual.append(el('div', 'form-car'));
      cols.append(visual);
    }
    form.append(cols);
    stepEls.push(cols);
  }
  const status = el('p', 'form-status', { role: 'status' });
  form.append(status);

  const next = el('div', 'form-next', { role: 'button', tabindex: '0' });
  const nextGen = text('span', 'form-next-l', '');
  const nextIcon = el('span', 'form-next-i');
  nextIcon.innerHTML = ICON.arrow;
  const back = el('div', 'form-back', { role: 'button', tabindex: '0' });
  back.append(text('span', '', 'zurück'));
  backSlot.append(back);
  nextSlot.append(next);

  let current = 0;
  const show = (n) => {
    current = n;
    stepEls.forEach((s, i) => { s.hidden = i !== n; });
    tabs.forEach((li, i) => {
      li.toggleAttribute('aria-current', i === n);
      if (i === n) li.setAttribute('aria-current', 'step');
      li.setAttribute('aria-disabled', String(i > n));
      li.classList.toggle('is-done', i < n);
    });
    back.hidden = n === 0;
    next.replaceChildren();
    if (nextLabels[n]) next.append(nextLabels[n]);
    else {
      nextGen.textContent = n < total - 1 ? `zu Schritt ${n + 2}/${total}` : 'Anfrage senden';
      next.append(nextGen);
    }
    next.append(nextIcon);
    status.textContent = '';
  };
  const advance = () => {
    if (!valid(stepEls[current])) return;
    if (current < total - 1) {
      show(current + 1);
      steps.scrollIntoView({ block: 'nearest' });
    } else {
      status.textContent = NOT_WIRED;
    }
  };
  const key = (fn) => (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      fn();
    }
  };
  next.addEventListener('click', advance);
  next.addEventListener('keydown', key(advance));
  const goBack = () => { if (current > 0) show(current - 1); };
  back.addEventListener('click', goBack);
  back.addEventListener('keydown', key(goBack));
  tabs.forEach((li, i) => li.addEventListener('click', () => { if (i < current) show(i); }));
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    advance();
  });
  show(0);
  block.append(wiz);
}

/** a select row [label | option list | select]; a select without options depends on `parent` */
function rowSelect(label, cell, parent) {
  const opts = [...cell.querySelectorAll('li')].map((li) => li.textContent.trim());
  const dependent = !opts.length;
  const field = selectField(label, opts, { required: !parent, disabled: dependent });
  if (dependent && parent) {
    const parentSel = parent.querySelector('select');
    const childSel = field.querySelector('select');
    parentSel.addEventListener('change', () => {
      childSel.querySelectorAll('option:not([disabled]):not([hidden])').forEach((o) => o.remove());
      if (parentSel.value) childSel.append(new Option('Keine Präferenz', 'Keine Präferenz'));
      childSel.disabled = !parentSel.value;
      field.classList.toggle('is-disabled', !parentSel.value);
    });
  }
  return field;
}

/** svg referencing a block icon file (source app icons: <use> of the file's #main group) */
function useIcon(name, label) {
  const attrs = label ? `role="img" aria-label="${label}"` : 'aria-hidden="true"';
  const base = window.hlx?.codeBasePath || '';
  return `<svg ${attrs} width="24" height="24" viewBox="0 0 24 24" fill="currentColor">`
    + `<use href="${base}/blocks/form/icons/${name}.svg#main"></use></svg>`;
}

/** dealer search controls around an authored search field (source dealer selector app) */
function dealerSearch(field) {
  const wrap = el('div', 'form-dealer');
  const search = el('div', 'form-dealer-search', { role: 'search' });
  const locate = el('button', 'form-icon-btn form-locate', { type: 'button' });
  locate.innerHTML = useIcon('locate', 'Standort ermitteln');
  const list = el('ul', 'form-suggest', { role: 'listbox' });
  list.hidden = true;
  const li = el('li');
  const group = el('div', '', { role: 'group', 'aria-label': 'list' });
  const opt = el('button', 'form-suggest-opt', {
    type: 'button', 'aria-label': 'Standort ermitteln, suggestion 1 of 1',
  });
  const optIcon = el('span', 'form-suggest-icon');
  optIcon.innerHTML = useIcon('locate');
  opt.append(optIcon, text('span', '', 'Standort ermitteln'));
  group.append(opt);
  li.append(group);
  list.append(li);
  search.append(field, locate, list);
  const input = field.querySelector('input');
  input.setAttribute('role', 'combobox');
  input.setAttribute('aria-expanded', 'false');
  input.addEventListener('focus', () => {
    list.hidden = false;
    input.setAttribute('aria-expanded', 'true');
  });
  input.addEventListener('blur', () => {
    list.hidden = true;
    input.setAttribute('aria-expanded', 'false');
  });
  const modes = el('div', 'form-dealer-modes');
  ['List', 'Map'].forEach((m, i) => {
    const b = el('button', `form-mode${i === 0 ? ' is-active' : ''}`, {
      type: 'button', 'aria-label': m,
    });
    b.append(text('span', '', m));
    b.addEventListener('click', () => modes.querySelectorAll('button')
      .forEach((x) => x.classList.toggle('is-active', x === b)));
    modes.append(b);
  });
  const map = el('div', 'form-dealer-map');
  const zoom = el('div', 'form-zoom');
  [['magnifier-plus', 'einzoomen'], ['magnifier-minus', 'auszoomen']].forEach(([icon, label]) => {
    const b = el('button', 'form-icon-btn', { type: 'button' });
    b.innerHTML = useIcon(icon, label);
    zoom.append(b);
  });
  map.append(zoom);
  wrap.append(search, modes, map);
  return wrap;
}

/** variant `accordion`: the quote request as collapsible numbered steps */
function accordion(block) {
  const items = [];
  let cur = null;
  let lastSelect = null;
  [...block.children].forEach((row) => {
    const cells = [...row.children];
    const first = cells[0];
    const kind = (cells[1]?.textContent || '').trim().toLowerCase();
    const title = first?.querySelector('h5, h6');
    const heading = first?.querySelector('h2, h3, h4');
    if (title && !kind) {
      cur = {
        title, fields: el('div', 'form-fields'), next: null, hasSelect: false,
      };
      items.push(cur);
      lastSelect = null;
    } else if (cur && heading && !kind) {
      cur.fields.append(...first.childNodes);
    } else if (cur) {
      const label = para(first);
      if (!label) {
        row.remove();
        return;
      }
      if (kind === 'button') {
        cur.next = label;
      } else if (cells[1]?.querySelector('ul, ol') || kind === 'select') {
        lastSelect = rowSelect(label, cells[1], lastSelect);
        cur.fields.append(lastSelect);
        cur.hasSelect = true;
      } else if (kind) {
        const req = /\*\s*$/.test(label.textContent);
        const input = inputField({
          label,
          type: 'text',
          required: req,
          placeholder: (cells[2]?.textContent || '').trim(),
        });
        cur.fields.append(kind === 'search' ? dealerSearch(input) : input);
      } else {
        const note = el('div', 'form-note');
        note.append(label);
        cur.fields.append(note);
      }
    }
    row.remove();
  });

  const top = el('div', 'form-acc-top');
  const panelWrap = el('div', 'form-panel');
  const form = el('form', 'form-form', { novalidate: '', action: '#' });
  panelWrap.append(form);
  const status = el('p', 'form-status', { role: 'status' });
  const itemEls = items.map((item, i) => {
    const box = el('div', 'form-acc-item');
    const head = el('div', 'form-acc-head', {
      role: 'button', tabindex: '0', 'aria-controls': `form-acc-region-${i}`,
    });
    const num = text('span', 'form-acc-num', String(i + 1));
    const ttl = el('div', 'form-acc-title');
    ttl.append(item.title);
    const chev = el('span', 'form-acc-chev');
    chev.innerHTML = ICON.chevron;
    head.append(num, ttl, chev);
    const region = el('div', 'form-acc-region', { role: 'region', id: `form-acc-region-${i}` });
    const cols = el('div', 'form-cols');
    cols.append(item.fields);
    if (item.hasSelect) {
      const visual = el('div', 'form-visual');
      visual.append(el('div', 'form-car'));
      cols.append(visual);
    }
    region.append(cols);
    const actions = el('div', 'form-acc-actions');
    const next = el('div', 'form-next', { role: 'button', tabindex: '0' });
    if (item.next) next.append(item.next);
    actions.append(next);
    region.append(actions);
    box.append(head, region);
    form.append(box);
    return {
      box, head, region, next,
    };
  });
  form.append(status);

  let open = 0;
  let reached = 0;
  const ready = (n) => [...itemEls[n].region.querySelectorAll('select[required], input[required]')]
    .every((c) => !!c.value);
  const sync = () => {
    itemEls.forEach((it, i) => {
      const isOpen = i === open;
      it.box.classList.toggle('is-open', isOpen);
      it.box.classList.toggle('is-disabled', i > reached);
      it.head.setAttribute('aria-expanded', String(isOpen));
      it.head.setAttribute('aria-disabled', String(i > reached));
      it.region.hidden = !isOpen;
      it.next.setAttribute('aria-disabled', String(!ready(i)));
    });
  };
  itemEls.forEach((it, i) => {
    const toggle = () => {
      if (i > reached) return;
      open = open === i ? -1 : i;
      status.textContent = '';
      sync();
    };
    it.head.addEventListener('click', toggle);
    it.head.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        toggle();
      }
    });
    it.region.addEventListener('input', sync);
    it.region.addEventListener('change', sync);
    const go = () => {
      if (!valid(it.region)) return;
      if (i < itemEls.length - 1) {
        reached = Math.max(reached, i + 1);
        open = i + 1;
        sync();
      } else {
        status.textContent = NOT_WIRED;
      }
    };
    it.next.addEventListener('click', go);
    it.next.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        go();
      }
    });
  });
  form.addEventListener('submit', (e) => e.preventDefault());
  sync();
  const wrap = el('div', 'form-acc');
  wrap.append(top, panelWrap);
  block.append(wrap);
}

export default function decorate(block) {
  if (block.querySelector(':scope > .form-wiz, :scope > .form-acc')) return; // re-entrant
  if (block.classList.contains('test-drive')) testDrive(block);
  else if (block.classList.contains('accordion')) accordion(block);
}
