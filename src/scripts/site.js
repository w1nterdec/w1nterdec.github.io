// Site-wide client logic: theme toggle, reading-font toggle, copy-link
// buttons, and the Ctrl+K search overlay. Bundled by Astro into one hashed,
// cacheable external file instead of being inlined into every page.
// The search index lives at /search-index.json (generated at build time)
// and is fetched lazily on first use, so pages that never search pay
// nothing for it. The tiny anti-flash theme/font script stays inline in
// Base.astro because it must run before first paint.
(function () {
  var root = document.documentElement;
  function store(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }

  // Theme: light -> paper -> dark
  var themes = ['light', 'paper', 'dark'];
  var themeBtn = document.getElementById('theme-toggle');
  function showTheme() {
    var cur = root.dataset.theme || 'light';
    var next = themes[(themes.indexOf(cur) + 1) % themes.length];
    themeBtn.setAttribute('aria-label', 'Theme: ' + cur + '. Switch to ' + next);
  }
  showTheme();
  themeBtn.addEventListener('click', function () {
    var cur = root.dataset.theme || 'light';
    var next = themes[(themes.indexOf(cur) + 1) % themes.length];
    if (next === 'light') delete root.dataset.theme; else root.dataset.theme = next;
    store('theme', next);
    showTheme();
  });

  // Reading font: serif -> sans -> mono (article pages only)
  var fontBtn = document.getElementById('font-toggle');
  if (fontBtn) {
    var fonts = ['serif', 'sans', 'mono'];
    var label = document.getElementById('font-name');
    var show = function () {
      var f = root.dataset.font || 'serif';
      label.textContent = f.charAt(0).toUpperCase() + f.slice(1);
      var next = fonts[(fonts.indexOf(f) + 1) % fonts.length];
      fontBtn.setAttribute('aria-label', 'Reading font: ' + f + '. Switch to ' + next);
    };
    show();
    fontBtn.addEventListener('click', function () {
      var cur = root.dataset.font || 'serif';
      var next = fonts[(fonts.indexOf(cur) + 1) % fonts.length];
      if (next === 'serif') delete root.dataset.font; else root.dataset.font = next;
      store('font', next);
      show();
    });
  }

  // Copy-link buttons (article share row)
  document.querySelectorAll('[data-copy]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var done = function () {
        var old = btn.textContent;
        btn.textContent = 'Copied ✓';
        setTimeout(function () { btn.textContent = old; }, 1600);
      };
      if (navigator.clipboard) navigator.clipboard.writeText(btn.dataset.copy).then(done, done);
      else done();
    });
  });

  // Ctrl+K search overlay over the static index (fetched on first use)
  var overlay = document.getElementById('search-overlay');
  var input = document.getElementById('search-input');
  var list = document.getElementById('search-results');
  var empty = document.getElementById('search-empty');
  var results = [];
  var sel = 0;
  var searchIndex = null;
  var indexPromise = null;

  function loadIndex() {
    if (!indexPromise) {
      indexPromise = fetch('/search-index.json')
        .then(function (r) {
          if (!r.ok) throw new Error('search index: ' + r.status);
          return r.json();
        })
        .then(function (data) {
          searchIndex = data;
          if (!overlay.hidden) render();
        })
        .catch(function () {
          indexPromise = null; // allow a retry on next open
          if (!overlay.hidden) {
            empty.textContent = 'Search index failed to load. Close and try again.';
            empty.hidden = false;
          }
        });
    }
    return indexPromise;
  }

  function render() {
    if (!searchIndex) {
      results = [];
      list.innerHTML = '';
      empty.textContent = 'Loading search index…';
      empty.hidden = false;
      input.setAttribute('aria-expanded', 'false');
      input.removeAttribute('aria-activedescendant');
      return;
    }
    var q = input.value.trim().toLowerCase();
    results = searchIndex.filter(function (it) {
      return !q || (it.t + ' ' + it.d + ' ' + it.k).toLowerCase().indexOf(q) !== -1;
    }).slice(0, 12);
    sel = 0;
    list.innerHTML = results.map(function (it, i) {
      return '<li id="search-result-' + i + '" role="option" aria-selected="' + (i === sel) + '"' + (i === sel ? ' class="selected"' : '') + '><a href="' + it.u + '" tabindex="-1">' +
        '<span class="r-main"><span class="r-title"></span><span class="r-desc"></span></span>' +
        '<span class="r-type">' + it.k + '</span></a></li>';
    }).join('');
    // Fill text via textContent to avoid HTML injection from titles.
    list.querySelectorAll('li').forEach(function (li, i) {
      li.querySelector('.r-title').textContent = results[i].t;
      li.querySelector('.r-desc').textContent = results[i].d;
      li.addEventListener('mouseenter', function () { select(i); });
    });
    empty.textContent = 'No results. Try another keyword.';
    empty.hidden = results.length > 0;
    input.setAttribute('aria-expanded', results.length > 0 ? 'true' : 'false');
    if (results.length) input.setAttribute('aria-activedescendant', 'search-result-' + sel);
    else input.removeAttribute('aria-activedescendant');
  }
  function select(i) {
    sel = Math.max(0, Math.min(i, results.length - 1));
    list.querySelectorAll('li').forEach(function (li, j) {
      li.classList.toggle('selected', j === sel);
      li.setAttribute('aria-selected', j === sel ? 'true' : 'false');
    });
    if (results.length) input.setAttribute('aria-activedescendant', 'search-result-' + sel);
    var el = list.children[sel];
    if (el) el.scrollIntoView({ block: 'nearest' });
  }
  var searchBtn = document.getElementById('search-open');
  var lastFocused = null;
  function open() {
    lastFocused = document.activeElement;
    overlay.hidden = false;
    searchBtn.setAttribute('aria-expanded', 'true');
    input.value = '';
    loadIndex();
    render();
    input.focus();
  }
  function close() {
    overlay.hidden = true;
    searchBtn.setAttribute('aria-expanded', 'false');
    if (lastFocused && lastFocused.focus) lastFocused.focus();
  }

  searchBtn.addEventListener('click', open);
  // Prefetch the index when the reader shows intent, so opening feels instant.
  searchBtn.addEventListener('pointerenter', loadIndex);
  searchBtn.addEventListener('focus', loadIndex);
  // Extra in-page triggers (e.g. the 404 page's search button).
  document.querySelectorAll('[data-search-open]').forEach(function (btn) {
    btn.addEventListener('click', open);
  });
  overlay.addEventListener('click', function (e) { if (e.target === overlay) close(); });
  input.addEventListener('input', render);
  document.addEventListener('keydown', function (e) {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      overlay.hidden ? open() : close();
    } else if (!overlay.hidden) {
      if (e.key === 'Escape') close();
      else if (e.key === 'Tab') { e.preventDefault(); input.focus(); }
      else if (e.key === 'ArrowDown') { e.preventDefault(); select(sel + 1); }
      else if (e.key === 'ArrowUp') { e.preventDefault(); select(sel - 1); }
      else if (e.key === 'Enter' && results[sel]) location.href = results[sel].u;
    }
  });
})();
