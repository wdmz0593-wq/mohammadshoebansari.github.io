(function () {
  'use strict';
  var root = document.documentElement;

  // ---- Light / dark theme ----------------------------------------------------
  function currentTheme() {
    var t = root.getAttribute('data-theme');
    if (t) return t;
    return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }
  document.querySelectorAll('.theme-toggle').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var next = currentTheme() === 'dark' ? 'light' : 'dark';
      root.setAttribute('data-theme', next);
      try { localStorage.setItem('theme', next); } catch (e) {}
    });
  });

  // ---- Mobile navigation -----------------------------------------------------
  var navToggle = document.querySelector('.nav-toggle');
  var nav = document.getElementById('site-nav');
  if (navToggle && nav) {
    navToggle.addEventListener('click', function () {
      var open = nav.classList.toggle('is-open');
      navToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      navToggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    });
  }

  // ---- Blog category filter --------------------------------------------------
  var filterBar = document.querySelector('[data-filter-bar]');
  if (filterBar) {
    var buttons = filterBar.querySelectorAll('.filter-btn');
    var items = document.querySelectorAll('[data-filter-target] .post-item');
    var status = document.querySelector('[data-filter-status]');
    var apply = function (cat) {
      var shown = 0;
      items.forEach(function (li) {
        var cats = (li.getAttribute('data-categories') || '').split(' ');
        var show = cat === 'all' || cats.indexOf(cat) !== -1;
        li.hidden = !show;
        if (show) shown++;
      });
      buttons.forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-filter') === cat ? 'true' : 'false'); });
      if (status) status.textContent = shown + (shown === 1 ? ' post' : ' posts');
    };
    buttons.forEach(function (b) {
      b.addEventListener('click', function () {
        var cat = b.getAttribute('data-filter');
        apply(cat);
        if (history.replaceState) history.replaceState(null, '', cat === 'all' ? location.pathname : '#' + cat);
      });
    });
    var initial = decodeURIComponent((location.hash || '').replace('#', ''));
    var valid = Array.prototype.some.call(buttons, function (b) { return b.getAttribute('data-filter') === initial; });
    apply(valid ? initial : 'all');
  }

  // ---- Copy buttons on code blocks ------------------------------------------
  document.querySelectorAll('div.highlighter-rouge').forEach(function (block) {
    var code = block.querySelector('pre');
    if (!code || !navigator.clipboard) return;
    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'copy-btn';
    btn.textContent = 'Copy';
    btn.addEventListener('click', function () {
      navigator.clipboard.writeText(code.innerText).then(function () {
        btn.textContent = 'Copied';
        setTimeout(function () { btn.textContent = 'Copy'; }, 1500);
      });
    });
    block.appendChild(btn);
  });
})();
