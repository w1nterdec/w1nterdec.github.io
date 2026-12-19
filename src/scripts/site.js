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
  var themeColors = { light: '#a5d6f2', paper: '#f7f3e8', dark: '#22262b' };
  function showTheme() {
    var cur = root.dataset.theme || 'light';
    var tc = document.getElementById('theme-color');
    if (tc) tc.content = themeColors[cur] || themeColors.light;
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
  // Until a theme is chosen explicitly, follow live OS changes too.
  var osDark = matchMedia('(prefers-color-scheme: dark)');
  if (osDark.addEventListener) osDark.addEventListener('change', function (e) {
    var saved = null;
    try { saved = localStorage.getItem('theme'); } catch (err) {}
    if (saved) return;
    if (e.matches) root.dataset.theme = 'dark'; else delete root.dataset.theme;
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
  function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text);
    }
    return new Promise(function (resolve, reject) {
      var ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      try {
        if (document.execCommand('copy')) resolve(); else reject(new Error('copy'));
      } catch (e) { reject(e); }
      ta.remove();
    });
  }
  document.querySelectorAll('[data-copy]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var old = btn.textContent;
      copyText(btn.dataset.copy).then(
        function () { btn.textContent = 'Copied ✓'; },
        function () { btn.textContent = 'Copy failed'; }
      ).then(function () {
        setTimeout(function () { btn.textContent = old; }, 1600);
      });
    });
  });

  // Ctrl+K search overlay over the static index (fetched on first use)
  var overlay = document.getElementById('search-overlay');
  var input = document.getElementById('search-input');
  var list = document.getElementById('search-results');
  var empty = document.getElementById('search-empty');
  var status = document.getElementById('search-status');
  var closeBtn = document.getElementById('search-close');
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
            status.textContent = empty.textContent;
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
      status.textContent = 'Loading search index.';
      input.setAttribute('aria-expanded', 'false');
      input.removeAttribute('aria-activedescendant');
      return;
    }
    var q = input.value.trim().toLowerCase();
    var tokens = q ? q.split(/\s+/) : [];
    results = searchIndex.map(function (it, order) {
      var title = it.t.toLowerCase();
      var hay = (it.t + ' ' + it.d + ' ' + it.k + ' ' + (it.s || '')).toLowerCase();
      var score = 0;
      for (var i = 0; i < tokens.length; i++) {
        if (hay.indexOf(tokens[i]) === -1) return null;
        if (title === tokens[i]) score += 8;
        else if (title.indexOf(tokens[i]) === 0) score += 5;
        else if (title.indexOf(tokens[i]) !== -1) score += 3;
        else score += 1;
      }
      return { it: it, score: score, order: order };
    }).filter(Boolean)
      .sort(function (a, b) { return b.score - a.score || a.order - b.order; })
      .slice(0, 12)
      .map(function (r) { return r.it; });
    sel = 0;
    list.innerHTML = results.map(function (it, i) {
      return '<li id="search-result-' + i + '" role="option" aria-selected="' + (i === sel) + '"' + (i === sel ? ' class="selected"' : '') + '><a href="' + it.u + '" tabindex="-1">' +
        '<span class="r-main"><span class="r-title"></span><span class="r-desc"></span></span>' +
        '<span class="r-type">' + it.k + '</span></a></li>';
    }).join('');
    // Fill via text nodes (no HTML injection); wrap token matches in <mark>.
    var fill = function (el, text) {
      if (!tokens.length) { el.textContent = text; return; }
      var lower = text.toLowerCase();
      var pos = 0;
      while (pos < text.length) {
        var next = -1, len = 0;
        tokens.forEach(function (tok) {
          var at = lower.indexOf(tok, pos);
          if (at !== -1 && (next === -1 || at < next)) { next = at; len = tok.length; }
        });
        if (next === -1) { el.appendChild(document.createTextNode(text.slice(pos))); break; }
        if (next > pos) el.appendChild(document.createTextNode(text.slice(pos, next)));
        var mark = document.createElement('mark');
        mark.textContent = text.slice(next, next + len);
        el.appendChild(mark);
        pos = next + len;
      }
    };
    list.querySelectorAll('li').forEach(function (li, i) {
      fill(li.querySelector('.r-title'), results[i].t);
      fill(li.querySelector('.r-desc'), results[i].d);
      li.addEventListener('mouseenter', function () { select(i); });
    });
    empty.textContent = q ? 'No results for \u201c' + input.value.trim() + '\u201d. Try fewer or different keywords.' : 'No results. Try another keyword.';
    empty.hidden = results.length > 0;
    status.textContent = results.length
      ? results.length + (results.length === 1 ? ' result' : ' results') + (q ? ' for \u201c' + input.value.trim() + '\u201d' : '') + '.'
      : empty.textContent;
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
    document.body.classList.add('search-locked');
    searchBtn.setAttribute('aria-expanded', 'true');
    input.value = '';
    loadIndex();
    render();
    input.focus();
  }
  function close() {
    overlay.hidden = true;
    document.body.classList.remove('search-locked');
    searchBtn.setAttribute('aria-expanded', 'false');
    input.setAttribute('aria-expanded', 'false');
    input.removeAttribute('aria-activedescendant');
    status.textContent = '';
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
  closeBtn.addEventListener('click', close);
  input.addEventListener('input', render);
  document.addEventListener('keydown', function (e) {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      overlay.hidden ? open() : close();
    } else if (!overlay.hidden) {
      if (e.key === 'Escape') close();
      else if (e.key === 'Tab') {
        e.preventDefault();
        var closeVisible = closeBtn.offsetParent !== null;
        if (closeVisible && document.activeElement === input && !e.shiftKey) closeBtn.focus();
        else input.focus();
      }
      else if (e.key === 'ArrowDown') { e.preventDefault(); if (results.length) select((sel + 1) % results.length); }
      else if (e.key === 'ArrowUp') { e.preventDefault(); if (results.length) select((sel - 1 + results.length) % results.length); }
      // isComposing: Enter confirming an IME candidate must not navigate.
      else if (e.key === 'Enter' && !e.isComposing && results[sel]) location.href = results[sel].u;
    }
  });
  // --- Article reading enhancements (no-ops on non-article pages) ---
  var articleBody = document.querySelector('.article-body');

  // Heading permalinks
  if (articleBody) articleBody.querySelectorAll('h2[id], h3[id], h4[id]').forEach(function (h) {
    var a = document.createElement('a');
    a.className = 'heading-anchor';
    a.href = '#' + h.id;
    a.textContent = '#';
    a.setAttribute('aria-label', 'Link to section: ' + h.textContent);
    h.appendChild(a);
  });

  // Code blocks: language label + copy button
  if (articleBody) articleBody.querySelectorAll('pre').forEach(function (pre) {
    var wrap = document.createElement('div');
    wrap.className = 'code-wrap';
    pre.parentNode.insertBefore(wrap, pre);
    wrap.appendChild(pre);
    var bar = document.createElement('div');
    bar.className = 'code-bar';
    var lang = document.createElement('span');
    lang.textContent = pre.dataset.language || '';
    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'code-copy';
    btn.textContent = 'Copy';
    btn.setAttribute('aria-label', 'Copy code');
    btn.addEventListener('click', function () {
      copyText(pre.textContent.replace(/\n$/, '')).then(
        function () { btn.textContent = 'Copied \u2713'; },
        function () { btn.textContent = 'Copy failed'; }
      ).then(function () {
        setTimeout(function () { btn.textContent = 'Copy'; }, 1600);
      });
    });
    bar.appendChild(lang);
    bar.appendChild(btn);
    wrap.appendChild(bar);
  });

  // TOC active section
  var tocLinks = document.querySelectorAll('.toc a[href^="#"]');
  if (tocLinks.length && 'IntersectionObserver' in window) {
    var byId = {};
    tocLinks.forEach(function (a) { byId[a.getAttribute('href').slice(1)] = a; });
    var tocObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        tocLinks.forEach(function (a) {
          a.classList.toggle('active', a === byId[entry.target.id]);
          if (a === byId[entry.target.id]) a.setAttribute('aria-current', 'true');
          else a.removeAttribute('aria-current');
        });
      });
    }, { rootMargin: '-15% 0px -70% 0px' });
    Object.keys(byId).forEach(function (id) {
      var h = document.getElementById(id);
      if (h) tocObserver.observe(h);
    });
  }

  // Reading progress bar (article pages render #read-progress)
  var progress = document.getElementById('read-progress');
  if (progress && articleBody) {
    var ticking = false;
    var updateProgress = function () {
      ticking = false;
      var rect = articleBody.getBoundingClientRect();
      var total = rect.height - window.innerHeight;
      var done = total > 0 ? Math.min(1, Math.max(0, -rect.top / total)) : 0;
      progress.style.width = (done * 100).toFixed(2) + '%';
    };
    var queueProgress = function () {
      if (!ticking) { ticking = true; requestAnimationFrame(updateProgress); }
    };
    addEventListener('scroll', queueProgress, { passive: true });
    addEventListener('resize', queueProgress);
    updateProgress();
  }
})();
