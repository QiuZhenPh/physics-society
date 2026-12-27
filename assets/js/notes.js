/* 笔记数据加载、首页精选卡片、笔记馆筛选与搜索 */
(function () {
  'use strict';

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  function loadManifest() {
    if (location.protocol === 'file:' && window.PS_FALLBACK && window.PS_FALLBACK.manifest) {
      return Promise.resolve(window.PS_FALLBACK.manifest);
    }
    return fetch('notes/index.json', { cache: 'no-store' })
      .then(function (res) {
        if (!res.ok) throw new Error('manifest');
        return res.json();
      })
      .catch(function () {
        if (window.PS_FALLBACK && window.PS_FALLBACK.manifest) return window.PS_FALLBACK.manifest;
        throw new Error('manifest');
      });
  }
  window.PS_loadManifest = loadManifest;

  function applyStats(manifest) {
    var nodes = document.querySelectorAll('[data-stat]');
    if (!nodes.length) return;
    var notes = (manifest && manifest.notes) || [];
    var cats = {};
    var pages = 0;
    notes.forEach(function (n) {
      if (n.category && n.category !== '未分类') cats[n.category] = true;
      pages += Number(n.pages) || (n.images ? n.images.length : 0);
    });
    var values = { notes: notes.length, categories: Object.keys(cats).length, pages: pages };
    Array.prototype.forEach.call(nodes, function (el) {
      var key = el.getAttribute('data-stat');
      if (!Object.prototype.hasOwnProperty.call(values, key)) return;
      var v = values[key];
      el.textContent = (v < 10 ? '0' : '') + v;
    });
  }

  function catInfo(manifest, name) {
    var list = (manifest && manifest.categories) || [];
    for (var i = 0; i < list.length; i++) {
      if (list[i].name === name) return list[i];
    }
    return { name: name || '物理', en: 'PHYSICS', color: '#2440FF', ink: '#FFFDF7' };
  }

  function noteCardHTML(note, manifest) {
    var cat = catInfo(manifest, note.category);
    var pages = note.pages || (note.images ? note.images.length : 0);
    var keywords = (note.keywords || []).slice(0, 3);
    var search = [
      note.no, note.title, note.subtitle, note.author, note.category, cat.en,
      note.excerpt, (note.keywords || []).join(' ')
    ].filter(Boolean).join(' ').toLowerCase();
    var badge = note.authorBadge ? '<span class="badge-role">' + esc(note.authorBadge) + '</span>' : '';
    var mdLabel = note.hasMarkdown ? '原文整理' : '仅手稿原件';
    var art = window.PS_MOTIFS ? window.PS_MOTIFS.get(note.slug) : '';
    return (
      '<a class="note-card reveal" href="note.html?note=' + encodeURIComponent(note.slug) + '"' +
      ' data-category="' + esc(note.category) + '" data-search="' + esc(search) + '"' +
      ' style="--cat:' + cat.color + ';--cat-ink:' + cat.ink + '" aria-label="' + esc(note.title) + '">' +
        '<div class="note-card__art">' +
          '<span class="note-card__no">' + esc(note.no) + '</span>' +
          '<span class="note-card__pages">' + pages + ' 页手稿</span>' +
          art +
          '<span class="note-card__cat">' + esc(cat.name) + ' / ' + esc(cat.en) + '</span>' +
        '</div>' +
        '<div class="note-card__body">' +
          '<div class="note-card__meta"><span>作者 ' + esc(note.author) + '</span>' + badge +
            '<span class="sep"></span><span>' + mdLabel + '</span></div>' +
          '<h3>' + esc(note.title) + '</h3>' +
          '<p class="note-card__excerpt">' + esc(note.excerpt || '') + '</p>' +
          (keywords.length ? '<div class="note-card__tags">' + keywords.map(function (k) { return '<span>' + esc(k) + '</span>'; }).join('') + '</div>' : '') +
          '<div class="note-card__foot"><span class="index">NO.' + esc(note.no) + ' / ' + pages + ' PAGES</span><span class="note-card__arrow" aria-hidden="true">↗</span></div>' +
        '</div>' +
      '</a>'
    );
  }

  /* ---------- 首页精选笔记 ---------- */
  var featuredGrid = document.getElementById('featuredGrid');
  if (featuredGrid) {
    loadManifest().then(function (manifest) {
      var notes = manifest.notes || [];
      var featured = notes.filter(function (n) { return n.featured; }).slice(0, 3);
      if (!featured.length) featured = notes.slice(0, 3);
      var cats = (manifest.categories || []).map(function (c) { return '<span>' + esc(c.name) + '</span>'; }).join('');
      var rest = Math.max(0, notes.length - featured.length);
      var tile =
        '<a class="browse-tile reveal" href="notes.html">' +
          '<div><span class="browse-tile__label">ALL NOTES / 笔记馆</span>' +
          '<h3>' + (rest > 0 ? '还有 ' + rest + ' 份笔记，等你来翻。' : '笔记馆持续更新，等你来翻。') + '</h3>' +
          '<p>按方向筛选，或直接搜索你好奇的关键词。</p>' +
          '<div class="browse-tile__cats">' + cats + '</div></div>' +
          '<span class="browse-tile__foot">查看全部 ' + notes.length + ' 篇笔记 ↗</span>' +
        '</a>';
      featuredGrid.innerHTML = featured.map(function (n) { return noteCardHTML(n, manifest); }).join('') + tile;
      applyStats(manifest);
      if (window.PS_observeReveal) window.PS_observeReveal(featuredGrid);
    }).catch(function () {
      featuredGrid.innerHTML = '<div class="notes-load-fail is-show"><strong>笔记列表暂时没有加载出来</strong>可以刷新重试，或直接打开 <a href="notes.html" style="color:var(--gold);text-decoration:underline">笔记馆</a>。</div>';
    });
  }

  /* ---------- 笔记馆 ---------- */
  var grid = document.getElementById('notesGrid');
  if (!grid) return;

  var chipsWrap = document.getElementById('filterChips');
  var searchInput = document.getElementById('noteSearch');
  var searchClear = document.getElementById('searchClear');
  var resultCount = document.getElementById('resultCount');
  var resultHint = document.getElementById('resultHint');
  var emptyBox = document.getElementById('notesEmpty');
  var emptyReset = document.getElementById('emptyReset');
  var failBox = document.getElementById('notesFail');
  var skeleton = document.getElementById('notesSkeleton');

  var manifest = null;
  var notes = [];
  var state = { cat: '全部', q: '' };
  var searchTimer = null;

  function readUrl() {
    var p = new URLSearchParams(location.search);
    state.cat = p.get('cat') || '全部';
    state.q = p.get('q') || '';
    if (searchInput) searchInput.value = state.q;
  }

  function syncUrl() {
    var p = new URLSearchParams();
    if (state.cat && state.cat !== '全部') p.set('cat', state.cat);
    if (state.q) p.set('q', state.q);
    var qs = p.toString();
    var url = location.pathname + (qs ? '?' + qs : '');
    try { history.replaceState(null, '', url); } catch (err) {}
  }

  function renderChips() {
    if (!chipsWrap) return;
    var cats = (manifest.categories || []).slice();
    var catNames = cats.map(function (c) { return c.name; });
    notes.forEach(function (n) {
      if (n.category && catNames.indexOf(n.category) === -1) catNames.push(n.category);
    });
    var names = ['全部'].concat(catNames);
    chipsWrap.innerHTML = names.map(function (name) {
      var count = name === '全部' ? notes.length : notes.filter(function (n) { return n.category === name; }).length;
      return '<button type="button" class="chip' + (state.cat === name ? ' is-active' : '') + '" data-filter="' + esc(name) + '" aria-pressed="' + (state.cat === name ? 'true' : 'false') + '">' +
        esc(name === '全部' ? '全部' : name) + '<span class="count">' + count + '</span></button>';
    }).join('');
  }

  function matches(note) {
    if (state.cat !== '全部' && note.category !== state.cat) return false;
    var q = state.q.trim().toLowerCase();
    if (!q) return true;
    var cat = catInfo(manifest, note.category);
    var hay = [
      note.no, note.title, note.subtitle, note.author, note.category, cat.en,
      note.excerpt, (note.keywords || []).join(' ')
    ].filter(Boolean).join(' ').toLowerCase();
    return q.split(/\s+/).every(function (w) { return hay.indexOf(w) !== -1; });
  }

  function render() {
    if (!manifest) return;
    var list = notes.filter(matches);
    renderChips();
    if (resultCount) resultCount.innerHTML = '显示 <b>' + list.length + '</b> / ' + notes.length + ' 份笔记';
    if (resultHint) {
      resultHint.textContent = (state.cat !== '全部' || state.q.trim()) ? '筛选结果' : '按编号排序 · 点击卡片进入阅读';
    }
    if (searchClear) searchClear.classList.toggle('is-show', state.q.length > 0);
    if (emptyBox) emptyBox.classList.toggle('is-show', list.length === 0);
    grid.hidden = list.length === 0;
    grid.innerHTML = list.map(function (n) { return noteCardHTML(n, manifest); }).join('');
    if (window.PS_observeReveal) window.PS_observeReveal(grid);
    syncUrl();
  }

  function resetAll() {
    state.cat = '全部';
    state.q = '';
    if (searchInput) searchInput.value = '';
    render();
  }

  if (chipsWrap) {
    chipsWrap.addEventListener('click', function (e) {
      var btn = e.target.closest('[data-filter]');
      if (!btn) return;
      state.cat = btn.getAttribute('data-filter');
      render();
    });
  }
  if (searchInput) {
    searchInput.addEventListener('input', function () {
      if (searchTimer) clearTimeout(searchTimer);
      searchTimer = setTimeout(function () {
        state.q = searchInput.value;
        render();
      }, 80);
    });
    searchInput.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        searchInput.value = '';
        state.q = '';
        render();
      }
    });
  }
  if (searchClear) {
    searchClear.addEventListener('click', function () {
      if (searchInput) { searchInput.value = ''; searchInput.focus(); }
      state.q = '';
      render();
    });
  }
  if (emptyReset) emptyReset.addEventListener('click', resetAll);
  window.addEventListener('popstate', function () {
    readUrl();
    if (!manifest) return;
    render();
  });

  readUrl();
  loadManifest().then(function (data) {
    manifest = data;
    notes = (data.notes || []).slice();
    // 若 URL 中的分类不存在，回退到全部
    var validCats = ['全部'].concat((data.categories || []).map(function (c) { return c.name; }));
    if (validCats.indexOf(state.cat) === -1) state.cat = '全部';
    if (skeleton) skeleton.remove();
    if (failBox) failBox.classList.remove('is-show');
    applyStats(data);
    render();
  }).catch(function () {
    if (skeleton) skeleton.remove();
    if (failBox) failBox.classList.add('is-show');
    if (resultCount) resultCount.textContent = '笔记列表未能加载';
  });
})();
