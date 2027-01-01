(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const el = (tag, props = {}, ...kids) => { const n = Object.assign(document.createElement(tag), props); n.append(...kids); return n; };
  // Storage can be blocked (private windows), so fall back to memory.
  const memory = {};
  const load = (k) => { try { return JSON.parse(localStorage.getItem(k)) || []; } catch { return memory[k] || []; } };
  const save = (k, v) => { memory[k] = v; try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* memory only */ } };

  // Menu
  const menu = $('.menu'), nav = $('#nav');
  const toggle = (open) => { nav.classList.toggle('open', open); menu.setAttribute('aria-expanded', open); menu.textContent = open ? 'Close' : 'Menu'; };
  menu.onclick = () => toggle(!nav.classList.contains('open'));
  addEventListener('keydown', (e) => { if (e.key === 'Escape' && nav.classList.contains('open')) { toggle(false); menu.focus(); } });

  // Cart
  const PRICES = { jersey: 199.99, name: 29.99, helmet: 39.99, bears: 6.49 };
  const NAMES = { helmet: 'FNFL official helmet', bears: 'Football Crazy Gummy Bears' };
  const money = (n) => n.toLocaleString('en-US', { style: 'currency', currency: 'USD' });
  const cart = () => load('fnfl-cart').filter((i) => i && i.label && i.price > 0 && i.qty > 0);
  const setCart = (items) => { save('fnfl-cart', items); count(); };
  const count = () => { const n = cart().reduce((s, i) => s + i.qty, 0); $('#count').textContent = n || ''; };
  const add = (label, price, button) => {
    const items = cart(), same = items.find((i) => i.label === label);
    if (same) same.qty++; else items.push({ label, price, qty: 1 });
    setCart(items);
    const was = button.dataset.was ||= button.textContent;
    button.textContent = 'Added';
    clearTimeout(button.timer); button.timer = setTimeout(() => { button.textContent = was; }, 1400);
  };
  count();
  $$('[data-add]').forEach((b) => { b.onclick = () => add(NAMES[b.dataset.add], PRICES[b.dataset.add], b); });

  // Jersey builder
  const form = $('#jersey-form');
  if (form) {
    const teams = JSON.parse($('#teams-data').textContent);
    const team = $('#j-team'), text = $('#j-text'), no = $('#j-no'), svg = $('#jersey');
    const draw = () => {
      const t = teams.find((x) => x.id === team.value) || teams[0], name = text.value.trim();
      no.value = no.value.replace(/\D/g, '');
      svg.style.setProperty('--j', t.shell); svg.style.setProperty('--k', t.stripe);
      const label = $('#j-name');
      label.textContent = name.toUpperCase() || (document.activeElement === text ? '' : 'YOUR NAME');
      label.style.opacity = name ? 1 : 0.45;
      label.removeAttribute('textLength');
      if (label.getComputedTextLength() > 168) { label.setAttribute('textLength', 168); label.setAttribute('lengthAdjust', 'spacingAndGlyphs'); }
      $('#j-num').textContent = no.value;
      $('#j-price').textContent = money(PRICES.jersey + (name ? PRICES.name : 0));
    };
    form.oninput = draw; text.onfocus = text.onblur = draw; draw();
    document.fonts?.ready.then(draw);
    form.onsubmit = (e) => {
      e.preventDefault();
      const name = text.value.trim();
      const extra = [name.toUpperCase(), no.value && '#' + no.value].filter(Boolean).join(' ');
      add(`${team.selectedOptions[0].text} jersey${extra ? ', ' + extra : ''}`, PRICES.jersey + (name ? PRICES.name : 0), $('button', form));
    };
  }

  // Cart page
  const box = $('#cart');
  if (box) {
    const sure = $('#sure');
    const change = (i, by) => { const items = cart(); items[i].qty += by; setCart(items.filter((x) => x.qty > 0)); draw(); };
    const draw = () => {
      const items = cart();
      if (!items.length) { box.replaceChildren(el('p', { className: 'lead', textContent: 'Nothing in here. Not even a gummy bear.' }), el('a', { className: 'btn', href: 'shop.html', textContent: 'Go to the shop' })); box.lastChild.style.marginTop = '24px'; return; }
      const list = el('ul', { className: 'cart' }, ...items.map((it, i) => el('li', {},
        el('h3', { textContent: it.label }),
        el('div', { className: 'qty' },
          el('button', { type: 'button', textContent: '\u2212', ariaLabel: `One less ${it.label}`, onclick: () => change(i, -1) }),
          el('span', { textContent: it.qty }),
          el('button', { type: 'button', textContent: '+', ariaLabel: `One more ${it.label}`, onclick: () => change(i, 1) })),
        el('b', { textContent: money(it.price * it.qty) }))));
      const total = el('div', { className: 'total' }, el('h2', { textContent: 'Total' }), el('span', { className: 'price', textContent: money(items.reduce((s, x) => s + x.price * x.qty, 0)) }));
      box.replaceChildren(list, total, el('button', { className: 'btn', type: 'button', textContent: 'Place order', onclick: () => sure.showModal() }));
    };
    $('#no').onclick = () => sure.close();
    $('#yes').onclick = () => { sure.close(); setCart([]); $('#cart-view').hidden = true; $('#done').hidden = false; scrollTo(0, 0); };
    draw();
  }

  // Countdown: only shows when the date is still ahead
  $$('[data-countdown]').forEach((n) => {
    const [y, m, d] = n.dataset.countdown.split('-').map(Number), at = new Date(y, m - 1, d, 12, 30);
    const tick = () => {
      const s = Math.floor((at - Date.now()) / 1000);
      n.hidden = s <= 0;
      if (s <= 0) return;
      const parts = [['days', s / 86400], ['hours', (s / 3600) % 24], ['minutes', (s / 60) % 60], ['seconds', s % 60]];
      n.replaceChildren(...parts.map(([w, v]) => el('div', {}, el('b', { textContent: Math.floor(v) }), w)));
      setTimeout(tick, 1000);
    };
    tick();
  });

  // Teams page
  const find = $('#find');
  if (find) {
    const rows = $$('#roster li');
    find.oninput = () => {
      const q = find.value.trim().toLowerCase(); let n = 0;
      rows.forEach((r) => { r.hidden = !r.textContent.toLowerCase().includes(q); n += !r.hidden; });
      $('#none').hidden = n > 0;
    };
    const pick = (id) => {
      const row = document.getElementById(id); if (!row) return;
      $$('.pin').forEach((p) => p.classList.toggle('on', p.dataset.team === id));
      const pin = $(`.pin[data-team="${id}"]`); pin.parentNode.append(pin);
      $('#picked').replaceChildren($('svg', row).cloneNode(true), el('h3', { textContent: $('h3', row).textContent }), $('p', row).cloneNode(true));
    };
    $$('.pin').forEach((p) => { p.onpointerenter = p.onclick = () => pick(p.dataset.team); });
    rows.forEach((r) => { r.onpointerenter = () => pick(r.id); });
    const fromHash = () => pick(location.hash.slice(1) || 'miami-orcas');
    addEventListener('hashchange', fromHash); fromHash();
    if (!$('.pin.on')) pick('miami-orcas');
  }

  // Front office
  const log = $('#log');
  if (log) {
    const draw = () => {
      const items = load('fnfl-moves');
      $('#log-empty').hidden = items.length > 0;
      log.replaceChildren(...items.map((m, i) => el('li', {}, m.text, el('button', { type: 'button', textContent: 'Undo', ariaLabel: `Undo: ${m.text}`, onclick: () => { const all = load('fnfl-moves'); all.splice(i, 1); save('fnfl-moves', all); draw(); } }))));
      $$('[data-sign]').forEach((b) => { const done = items.some((m) => m.player === b.dataset.sign); b.disabled = done; b.textContent = done ? 'Signed' : 'Sign'; $('select', b.closest('tr')).disabled = done; });
    };
    const push = (m) => { save('fnfl-moves', [m, ...load('fnfl-moves')].slice(0, 50)); draw(); };
    $$('[data-sign]').forEach((b) => { b.onclick = () => push({ player: b.dataset.sign, text: `${b.dataset.sign} signs with the ${$('select', b.closest('tr')).value}` }); });
    $('#move-form').onsubmit = (e) => {
      e.preventDefault();
      const who = $('#m-who').value.trim(); if (!who) return;
      push({ text: `${who} ${$('#m-dir').value === 'Promote' ? 'promoted' : 'demoted'} to ${$('#m-league').value}` });
      $('#m-who').value = '';
    };
    draw();
  }

  // Gallery
  const light = $('.lightbox');
  if (light) {
    const pics = $$('#photos button'); let at = 0;
    const show = (i) => { at = (i + pics.length) % pics.length; const im = $('img', pics[at]); $('#big').src = im.src; $('#big').alt = im.alt; $('#cap').textContent = $('figcaption', pics[at].parentNode)?.textContent || ''; };
    pics.forEach((b, i) => { b.onclick = () => { show(i); light.showModal(); }; });
    $('#prev').onclick = () => show(at - 1); $('#nxt').onclick = () => show(at + 1); $('#shut').onclick = () => light.close();
    light.onclick = (e) => { if (e.target === light) light.close(); };
    light.onkeydown = (e) => { if (e.key === 'ArrowLeft') show(at - 1); if (e.key === 'ArrowRight') show(at + 1); };
  }

  // Video and live calendar load only when asked for
  const video = $('[data-video]');
  if (video) $('button', video).onclick = () => video.replaceChildren(el('iframe', { src: `https://www.youtube-nocookie.com/embed/${video.dataset.video}?autoplay=1`, title: 'Sign-up video', allow: 'autoplay; fullscreen' }));
  const live = $('[data-frame]');
  if (live) $('button', live).onclick = (e) => { live.append(el('iframe', { src: live.dataset.frame, title: 'FNFL Google Calendar' })); e.target.remove(); };
})();
