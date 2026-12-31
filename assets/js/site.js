/* Behaviour for the FNFL site: side menu, search, collapsible sections, image carousel.
   The class names come from the original Google Sites stylesheet. */
(function () {
  'use strict';

  var $ = function (sel, el) { return (el || document).querySelector(sel); };
  var $$ = function (sel, el) { return Array.prototype.slice.call((el || document).querySelectorAll(sel)); };
  var root = document.body.dataset.root || './';
  var WIDE = 1280;

  function onActivate(el, fn) {
    if (!el) return;
    el.addEventListener('click', fn);
    el.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); fn(e); }
    });
  }

  /* ---------- Side menu ---------- */

  var frame = $('.fktJzd');
  var nav = $('nav.JzO0Vc');
  var menuButton = $('.DXsoRd');
  var topBar = $('.VLoccc');
  var backdrop = $('.TxnWlb');
  var searchHolder = $('.RBEWZc');
  var menuOpen = false;
  var wide = null;

  function setMenu(open, animate) {
    menuOpen = open;
    var overlay = open && !wide;
    var apply = function () {
      frame.classList.toggle('WwqPKb', open);
      nav.classList.toggle('jsnVQ', open);
      backdrop.classList.toggle('XPSexb', overlay);
    };
    if (open) nav.style.display = '';
    if (open && animate) { void nav.offsetWidth; }
    apply();
    if (!open) {
      if (animate) setTimeout(function () { if (!menuOpen) nav.style.display = 'none'; }, 300);
      else nav.style.display = 'none';
    }
    menuButton.setAttribute('aria-expanded', String(overlay));
    menuButton.classList.toggle('oNsfjf', overlay);
    menuButton.classList.toggle('Mz8gvb', !overlay);
    menuButton.classList.toggle('YSH9J', !overlay);
    $('svg', menuButton).classList.toggle('o0iVae', open);
    topBar.style.opacity = open ? '0' : '';
    topBar.setAttribute('aria-hidden', String(open));
    $$('a', topBar).forEach(function (a) { a.tabIndex = open ? -1 : 0; });
  }

  function layout() {
    var nowWide = window.innerWidth >= WIDE;
    if (nowWide === wide) return;
    wide = nowWide;
    searchHolder.classList.toggle('fgIOnf', wide);
    setMenu(wide, false);
    onScroll();
  }

  function onScroll() {
    var atTop = window.pageYOffset <= 0;
    frame.classList.toggle('fOU46b', atTop);
    $('.vsGQBe', searchHolder).classList.toggle('fOU46b', atTop && wide);
    $('.TbNlJb').classList.toggle('vUSp5d', !atTop);
  }

  function setGroup(group, open) {
    group.style.display = open ? '' : 'none';
    group.classList.toggle('jymhMd', open);
    var row = group.previousElementSibling;
    $('.dvmRw', row).classList.toggle('FWGjId', open);
    $('a', row).setAttribute('aria-expanded', String(open));
  }

  if (frame) {
    onActivate(menuButton, function () { if (!wide) setMenu(!menuOpen, true); });
    backdrop.addEventListener('click', function () { if (!wide) setMenu(false, true); });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && menuOpen && !wide) setMenu(false, true);
    });
    $$('.oGuwee').forEach(function (group) {
      setGroup(group, !!$('[aria-current="true"]', group.parentNode));
      $('.j10yRb', group.previousElementSibling).addEventListener('click', function () {
        setGroup(group, !group.classList.contains('jymhMd'));
      });
    });
    window.addEventListener('resize', layout);
    window.addEventListener('scroll', onScroll, { passive: true });
    layout();
  }

  /* ---------- Collapsible sections ---------- */

  $$('.qUO6Ue').forEach(function (section) {
    var header = $('.oKdM2c', section);
    var toggle = function (e) {
      if (e && e.target.closest('a')) return;
      section.classList.toggle('vhaaFf');
    };
    header.addEventListener('click', toggle);
    $$('.zGbri, .amZmwc', header).forEach(function (button) {
      button.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggle(); }
      });
    });
  });

  /* ---------- Image carousel ---------- */

  $$('.mr3rhf').forEach(function (carousel) {
    var slides = $$('.nQBJnb', carousel);
    var captions = $$('.dVFkob', carousel);
    var dots = $$('.ZbQFKd', carousel);
    var current = 0;
    var timer = null;

    function show(i) {
      current = (i + slides.length) % slides.length;
      slides.forEach(function (s, k) { s.style.display = k === current ? '' : 'none'; });
      captions.forEach(function (c, k) { c.style.display = k === current ? '' : 'none'; });
      dots.forEach(function (d, k) { d.classList.toggle('CbiMKe', k === current); });
    }
    function stop() { clearInterval(timer); timer = null; }
    function start() {
      stop();
      if (carousel.dataset.autostart === 'true') {
        timer = setInterval(function () { show(current + 1); }, Number(carousel.dataset.transitionspeed) || 4000);
      }
    }
    function step(by) { return function () { show(current + by); }; }

    onActivate($('[aria-label="Previous"]', carousel), step(-1));
    onActivate($('[aria-label="Next"]', carousel), step(1));
    dots.forEach(function (d, k) { d.addEventListener('click', function () { show(k); }); });
    /* HSOwmd lets the arrows appear on hover; RDNzqc keeps them visible while focused. */
    $('.Ah1ayc', carousel).classList.add('HSOwmd');
    carousel.addEventListener('focusin', function () { carousel.classList.add('RDNzqc'); stop(); });
    carousel.addEventListener('focusout', function () { carousel.classList.remove('RDNzqc'); start(); });
    show(0);
    start();
  });

  /* ---------- "Copy heading link" icons ---------- */

  $$('.CjVfdc').forEach(function (heading) {
    var icon = $('.LRAOtb', heading);
    var link = icon && $('a', icon);
    if (!link) return;
    heading.addEventListener('mouseenter', function () { icon.classList.add('eB48Hf'); });
    heading.addEventListener('mouseleave', function () { icon.classList.remove('eB48Hf'); });
    link.addEventListener('focus', function () { icon.classList.add('u3bW4e'); });
    link.addEventListener('blur', function () { icon.classList.remove('u3bW4e'); });
    link.addEventListener('click', function () {
      if (navigator.clipboard) navigator.clipboard.writeText(link.href).catch(function () {});
    });
  });

  /* ---------- Search ---------- */

  var bar = $('.TbNlJb');
  var shade = $('.BuY5Fd');
  var input = $('input[type=search]', bar);
  var field = $('.rFrNMe', bar);
  var clear = $('[aria-label="Clear search"]', bar);
  var results = $('#search-results');

  function syncField() {
    field.classList.toggle('CDELXb', !!input.value);
    clear.style.display = input.value ? '' : 'none';
  }
  function centre(el) {
    var w = window.innerWidth;
    el.style.width = w >= 960 ? '640px' : '';
    el.style.marginLeft = w >= 960 ? (w - 640) / 2 + 'px' : '';
  }
  function openSearch(open) {
    bar.classList.toggle('upKXGe', open);
    shade.classList.toggle('upKXGe', open);
    if (open) { input.focus(); } else { input.value = ''; input.blur(); syncField(); }
  }
  function back() {
    if (!results) { openSearch(false); return; }
    if (document.referrer && history.length > 1) history.back();
    else location.href = root + 'index.html';
  }

  centre($('.E2UJ5', bar));
  window.addEventListener('resize', function () {
    centre($('.E2UJ5', bar));
    if (results) centre(results);
  });
  syncField();
  input.addEventListener('input', syncField);
  input.addEventListener('focus', function () { field.classList.add('u3bW4e'); });
  input.addEventListener('blur', function () { field.classList.remove('u3bW4e'); });
  input.addEventListener('keydown', function (e) {
    if (e.key === 'Enter') submit();
    if (e.key === 'Escape' && !results) openSearch(false);
  });
  onActivate($('[aria-label="Open search bar"]'), function () { openSearch(true); });
  $$('[aria-label="Back to site"]', bar).forEach(function (b) { onActivate(b, back); });
  onActivate($('[aria-label="Search"]', bar), function () { submit(); });
  onActivate(clear, function () { input.value = ''; syncField(); input.focus(); });
  shade.addEventListener('click', function () { openSearch(false); });

  function submit() {
    var q = input.value.trim();
    if (q) location.href = root + 'search.html?query=' + encodeURIComponent(q);
  }

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text) n.textContent = text;
    return n;
  }
  function highlight(node, text, re) {
    text.split(re).forEach(function (part, i) {
      if (part) node.appendChild(i % 2 ? el('b', '', part) : document.createTextNode(part));
    });
    return node;
  }

  function renderResults(query) {
    var words = query.toLowerCase().split(/\s+/).filter(Boolean);
    var escaped = words.map(function (w) { return w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); });
    var re = new RegExp('(' + escaped.join('|') + ')', 'gi');
    var hits = (window.SEARCH_INDEX || []).map(function (page) {
      var title = page.title.toLowerCase();
      var text = page.text.toLowerCase();
      var score = 0;
      var all = words.every(function (w) {
        var n = text.split(w).length - 1;
        var t = title.indexOf(w) >= 0;
        score += n + (t ? 100 : 0);
        return n || t;
      });
      return { page: page, score: all ? score : 0 };
    }).filter(function (h) { return h.score; }).sort(function (a, b) { return b.score - a.score; });

    var card = el('div', 'DLXGJd');
    card.appendChild(el('div', 'x8xhwb', 'Results from this site'));
    var list = card.appendChild(el('div', 'lZsZxe'));
    if (!hits.length) {
      var none = list.appendChild(el('div', 'Ge2BBc'));
      none.appendChild(el('div', 'QNEVYe', 'No results match your search'));
      none.appendChild(el('div', 'jnwyce', 'Check the spelling, or try a different search'));
    }
    hits.forEach(function (h) {
      var box = el('div', 'vH0yjd');
      var a = box.appendChild(highlight(el('a'), h.page.title, re));
      a.href = root + h.page.url;
      var at = Math.max(0, h.page.text.search(re));
      var from = at < 60 ? 0 : h.page.text.indexOf(' ', at - 50) + 1;
      var snippet = h.page.text.slice(from, from + 150);
      if (from + 150 < h.page.text.length) snippet = snippet.replace(/\s\S*$/, '') + ' ...';
      box.appendChild(highlight(el('div', 'yDWqEe'), (from ? '... ' : '') + snippet, re));
      var item = list.appendChild(el('div', 'gtazFe'));
      item.appendChild(el('div', 'n4tXt')).appendChild(box);
    });
    results.textContent = '';
    results.appendChild(card);
  }

  if (results) {
    bar.classList.add('upKXGe');
    centre(results);
    var query = (new URLSearchParams(location.search).get('query') || '').trim();
    input.value = query;
    syncField();
    if (query) {
      var s = document.createElement('script');
      s.src = root + 'assets/js/search-index.js';
      s.onload = function () { renderResults(query); };
      document.body.appendChild(s);
    }
  }
})();
