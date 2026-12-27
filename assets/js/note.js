/* 统一笔记展示页：读取 notes/index.json 与各笔记目录中的 intro.json / note.md / images，
   缺失任一文件时只展示已有内容，不抛出可见错误。 */
(function () {
  'use strict';

  var app = document.getElementById('noteApp') || document.getElementById('main');
  if (!app) return;
  var loading = document.getElementById('noteLoading');
  var content = document.getElementById('noteContent');

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function pad2(n) {
    n = Number(n) || 0;
    return n < 10 ? '0' + n : String(n);
  }
  function catInfo(manifest, name) {
    var list = (manifest && manifest.categories) || [];
    for (var i = 0; i < list.length; i++) if (list[i].name === name) return list[i];
    return { name: name || '物理', en: 'PHYSICS', color: '#2440FF', ink: '#FFFDF7' };
  }

  /* ---------- 数据读取 ---------- */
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
  function loadAsset(slug, file, fallbackKey) {
    var fb = window.PS_FALLBACK && window.PS_FALLBACK.notes && window.PS_FALLBACK.notes[slug];
    if (location.protocol === 'file:') {
      return Promise.resolve(fb && fb[fallbackKey] != null ? fb[fallbackKey] : null);
    }
    return fetch('notes/' + encodeURIComponent(slug) + '/' + file, { cache: 'no-store' })
      .then(function (res) {
        // 线上明确缺失（404）时按“未提供该文件”处理；仅网络异常时回退离线包
        if (res.status === 404) return null;
        if (!res.ok) throw new Error('http');
        return file.slice(-5) === '.json' ? res.json() : res.text();
      })
      .catch(function () {
        return fb && fb[fallbackKey] != null ? fb[fallbackKey] : null;
      });
  }

  /* ---------- Markdown + KaTeX（浏览器端渲染） ---------- */
  var mdInstance = null;

  function renderTex(tex, displayMode) {
    try {
      if (window.katex && typeof window.katex.renderToString === 'function') {
        return window.katex.renderToString(tex, {
          displayMode: displayMode,
          throwOnError: false,
          strict: 'ignore',
          trust: true,
          output: 'htmlAndMathml'
        });
      }
    } catch (err) {}
    return '<code>' + esc(tex) + '</code>';
  }

  function mathInline(state, silent) {
    var src = state.src;
    var start = state.pos;
    if (src[start] !== '$' || src[start + 1] === '$') return false;
    var end = Math.min(state.posMax, start + 2000);
    var first = src[start + 1];
    if (!first || first === ' ' || first === '\t' || first === '\n') return false;
    var pos = start + 1;
    while (pos < end) {
      var ch = src[pos];
      if (ch === '\n') return false;
      if (ch === '\\') { pos += 2; continue; }
      if (ch === '$') {
        var inner = src.slice(start + 1, pos);
        if (!inner || /\s$/.test(inner)) return false;
        if (silent) return true;
        var token = state.push('math_inline', 'math', 0);
        token.markup = '$';
        token.content = inner;
        state.pos = pos + 1;
        return true;
      }
      pos++;
    }
    return false;
  }

  function mathBlock(state, startLine, endLine, silent) {
    var pos = state.bMarks[startLine] + state.tShift[startLine];
    var max = state.eMarks[startLine];
    var line = state.src.slice(pos, max);
    if (line.slice(0, 2) !== '$$') return false;
    var rest = line.slice(2);
    var inner = '';
    var lastLine = startLine;
    var sameClose = rest.indexOf('$$');
    if (sameClose !== -1) {
      if (rest.slice(sameClose + 2).trim() !== '') return false;
      inner = rest.slice(0, sameClose);
      if (silent) return true;
    } else {
      var buf = rest;
      var found = false;
      for (var next = startLine + 1; next < endLine; next++) {
        var p = state.bMarks[next] + state.tShift[next];
        var m = state.eMarks[next];
        var l = state.src.slice(p, m);
        var idx = l.lastIndexOf('$$');
        if (idx !== -1 && l.slice(idx + 2).trim() === '') {
          buf += '\n' + l.slice(0, idx);
          lastLine = next;
          found = true;
          break;
        }
        buf += '\n' + l;
      }
      if (!found) return false;
      if (silent) return true;
      inner = buf;
    }
    state.line = lastLine + 1;
    var token = state.push('math_block', 'math', 0);
    token.block = true;
    token.content = inner.trim();
    token.markup = '$$';
    token.map = [startLine, lastLine + 1];
    return true;
  }

  function plainHeading(raw) {
    var s = raw;
    s = s.replace(/\$([^$]+)\$/g, function (_, tex) {
      var t = tex;
      t = t.replace(/\\mathrm\{([^{}]*)\}/g, '$1')
        .replace(/\\mathrm\s+([a-zA-Z])/g, '$1')
        .replace(/\\text\{([^{}]*)\}/g, '$1')
        .replace(/\\[a-zA-Z]+\{([^{}]*)\}/g, '$1')
        .replace(/\\[a-zA-Z]+/g, '')
        .replace(/[{}]/g, '');
      var map = { alpha: 'α', beta: 'β', gamma: 'γ', delta: 'δ', Delta: 'Δ', theta: 'θ', lambda: 'λ', mu: 'μ', nu: 'ν', pi: 'π', sigma: 'σ', tau: 'τ', phi: 'φ', varphi: 'φ', omega: 'ω', Omega: 'Ω', varepsilon: 'ε', epsilon: 'ε', eta: 'η', rho: 'ρ', xi: 'ξ', zeta: 'ζ', chi: 'χ', psi: 'ψ', Psi: 'Ψ', hbar: 'ħ' };
      t = t.replace(/\\?([a-zA-Z]+)/g, function (m, w) { return map[w] || w; });
      return t;
    });
    s = s.replace(/`([^`]*)`/g, '$1').replace(/\*\*([^*]+)\*\*/g, '$1').replace(/[*_]/g, '');
    return s.replace(/\s+/g, ' ').trim();
  }

  function createMd() {
    var md = window.markdownit({ html: false, linkify: false, typographer: false, breaks: false });
    md.inline.ruler.before('escape', 'math_inline', mathInline);
    md.block.ruler.before('fence', 'math_block', mathBlock, { alt: ['paragraph', 'reference', 'blockquote', 'list'] });
    md.renderer.rules.math_inline = function (tokens, idx) {
      return renderTex(tokens[idx].content, false);
    };
    md.renderer.rules.math_block = function (tokens, idx) {
      return '<div class="math-block">' + renderTex(tokens[idx].content, true) + '</div>\n';
    };
    md.core.ruler.push('headings_and_ids', function (state) {
      var env = state.env || {};
      var tokens = state.tokens;
      env.headings = env.headings || [];
      env.counter = env.counter || 0;
      for (var i = 0; i < tokens.length; i++) {
        var tok = tokens[i];
        if (tok.type === 'heading_open' && /^h[1-4]$/.test(tok.tag)) {
          var inline = tokens[i + 1];
          var raw = inline && inline.type === 'inline' ? inline.content : '';
          var level = Number(tok.tag[1]);
          var id = (env.prefix || 'sec') + '-h-' + (++env.counter);
          tok.attrSet('id', id);
          if (level === 2 || level === 3) {
            var label = plainHeading(raw);
            if (level === 2 && !label) {
              label = '第 ' + (env.headings.filter(function (h) { return h.level === 2; }).length + 1) + ' 节';
            }
            env.headings.push({ level: level, id: id, label: label });
          }
        }
      }
    });
    var defaultLinkOpen = md.renderer.rules.link_open || function (tokens, idx, options, env, self) {
      return self.renderToken(tokens, idx, options);
    };
    md.renderer.rules.link_open = function (tokens, idx, options, env, self) {
      var token = tokens[idx];
      var href = token.attrGet('href') || '';
      if (/^https?:/i.test(href)) {
        token.attrSet('target', '_blank');
        token.attrSet('rel', 'noopener noreferrer');
      } else if (/\.md(#.*)?$/i.test(href)) {
        token.attrSet('href', '#transcript');
      }
      return defaultLinkOpen(tokens, idx, options, env, self);
    };
    md.renderer.rules.table_open = function () { return '<div class="table-wrap"><table>\n'; };
    md.renderer.rules.table_close = function () { return '</table></div>\n'; };
    return md;
  }

  function renderNoteMarkdown(rawText) {
    if (!mdInstance) mdInstance = createMd();
    var text = rawText.replace(/\r\n/g, '\n').replace(/^\uFEFF/, '');
    var lines = text.split('\n');
    var h1Index = -1;
    for (var k = 0; k < lines.length; k++) {
      if (/^#\s+/.test(lines[k].trim())) { h1Index = k; break; }
    }
    if (h1Index !== -1) lines.splice(h1Index, 1);
    var i = 0;
    while (i < lines.length && lines[i].trim() === '') i++;
    var noteHtml = '';
    if (i < lines.length && /^>\s?/.test(lines[i])) {
      var quoteLines = [];
      while (i < lines.length && /^>\s?/.test(lines[i])) {
        quoteLines.push(lines[i].replace(/^>\s?/, ''));
        i++;
      }
      var normalized = [];
      var prevKind = '';
      quoteLines.forEach(function (line) {
        var trimmed = line.trim();
        if (!trimmed) { normalized.push(''); prevKind = ''; return; }
        var isList = /^(\d+\.|[-*+])\s+/.test(trimmed);
        var isCont = /^\s{2,}\S/.test(line) && prevKind === 'list';
        if (!isList && !isCont) {
          if (prevKind === 'para' || prevKind === 'list') normalized.push('');
          normalized.push(trimmed);
          prevKind = 'para';
        } else {
          if (isList && prevKind === 'para') normalized.push('');
          normalized.push(isCont ? line : trimmed);
          prevKind = 'list';
        }
      });
      var innerText = normalized.join('\n').trim();
      if (innerText) {
        var quoteHtml = mdInstance.render(innerText, { prefix: 'note', headings: [], counter: 0 });
        noteHtml = '<aside class="editor-note"><div class="editor-note__label">整理说明 / EDITOR\'S NOTE</div>' + quoteHtml + '</aside>\n';
      }
    }
    var body = lines.slice(i).join('\n');
    var env = { prefix: 'sec', headings: [], counter: 0 };
    var html = mdInstance.render(body, env);
    return { html: noteHtml + html, noteHtml: noteHtml, bodyHtml: html, headings: env.headings };
  }

  /* ---------- 渲染页面 ---------- */
  function showError(title, message, code) {
    if (loading) loading.hidden = true;
    content.hidden = false;
    content.innerHTML =
      '<section class="note-error"><div class="wrap">' +
        '<div class="note-error__code">' + esc(code || '404') + '</div>' +
        '<h1>' + esc(title) + '</h1>' +
        '<p>' + esc(message) + '</p>' +
        '<div class="note-error__actions">' +
          '<a class="btn btn--gold" href="notes.html">返回笔记馆 <span class="arr">↗</span></a>' +
          '<a class="btn" href="index.html">回到首页</a>' +
        '</div>' +
      '</div></section>';
    document.title = title + ' · 物理求真学会';
  }

  function buildIntroHtml(overview, highlights, excerpt) {
    var paras = String(overview || '').split(/\n{2,}/).map(function (p) { return p.trim(); }).filter(Boolean);
    var overviewHtml = '';
    if (paras.length) {
      overviewHtml = paras.map(function (p) { return '<p>' + esc(p).replace(/\n/g, '<br>') + '</p>'; }).join('');
    } else if (excerpt) {
      overviewHtml = '<p>' + esc(excerpt) + '</p>';
    }
    var hlHtml = '';
    if (highlights && highlights.length) {
      hlHtml = '<div class="note-highlights">' + highlights.map(function (h, i) {
        return '<div class="hl-card"><div class="hl-card__no">0' + (i + 1) + '</div><p>' + esc(h) + '</p></div>';
      }).join('') + '</div>';
    }
    var fallback = '';
    if (!paras.length && !hlHtml) {
      fallback = '<div class="note-intro__fallback">这份笔记暂时没有单独的简介，先直接读原稿吧。' + (excerpt ? '' : '') + '</div>';
    }
    return overviewHtml + hlHtml + fallback;
  }

  function renderNote(note, intro, mdRaw, manifest, cat, allNotes) {
    var title = note.title || (intro && intro.title) || '未命名笔记';
    var subtitle = (intro && intro.subtitle) || note.subtitle || '';
    var author = note.author || (intro && intro.author) || '物理求真学会';
    var category = note.category || (intro && intro.category) || '物理';
    var no = note.no || (intro && intro.no) || '—';
    var excerpt = note.excerpt || (intro && intro.excerpt) || '';
    var overview = (intro && intro.overview) || note.overview || '';
    var highlights = (intro && Array.isArray(intro.highlights) && intro.highlights.length ? intro.highlights : (note.highlights || []));
    var keywords = (note.keywords && note.keywords.length ? note.keywords : ((intro && intro.keywords) || []));
    var images = (note.images && note.images.length ? note.images : ((intro && intro.images) || [])).slice();
    var pages = images.length || note.pages || (intro && intro.pages) || 0;
    var basePath = 'notes/' + encodeURIComponent(note.slug) + '/';

    var hasMd = false;
    var rendered = null;
    if (mdRaw) {
      try {
        rendered = renderNoteMarkdown(mdRaw);
        hasMd = !!(rendered && rendered.bodyHtml && rendered.bodyHtml.trim());
      } catch (err) {
        hasMd = false;
        rendered = null;
      }
    }

    document.title = title + ' · 物理求真学会';
    var descMeta = document.querySelector('meta[name="description"]');
    if (descMeta && excerpt) descMeta.setAttribute('content', excerpt);

    // 侧栏目录
    var tocHtml = '';
    if (hasMd && rendered.headings && rendered.headings.length) {
      tocHtml = rendered.headings.map(function (h) {
        return '<a href="#' + esc(h.id) + '" class="' + (h.level === 3 ? 'is-sub' : '') + '" data-toc-link="' + esc(h.id) + '">' + esc(h.label) + '</a>';
      }).join('');
    }
    var hasGuide = !!(overview || (highlights && highlights.length) || excerpt);
    var tabDefs = [];
    if (hasMd) tabDefs.push({ id: 'transcript', label: '原文整理' });
    tabDefs.push({ id: 'manuscripts', label: '原稿影像' });
    var sideNav =
      '<div class="side-tabs" id="sideTabs" role="tablist" aria-orientation="horizontal" aria-label="笔记内容选择">' +
        tabDefs.map(function (t, i) {
          return '<button type="button" class="side-tab' + (i === 0 ? ' is-active' : '') + '" id="tab-' + t.id + '" role="tab" aria-selected="' + (i === 0 ? 'true' : 'false') + '" aria-controls="panel-' + t.id + '" tabindex="' + (i === 0 ? '0' : '-1') + '" data-tab="' + t.id + '"><span class="side-tab__label">' + t.label + '</span><span class="side-tab__no">0' + (i + 1) + '</span></button>';
        }).join('') +
      '</div>';

    // 笔记导读：独立放在 body 最前方；没有导读内容时整块不显示
    var guideHtml = hasGuide
      ? '<section class="note-guide" id="guide" aria-label="笔记导读">' +
          '<div class="note-sec-head">' +
            '<div><span class="eyebrow">ABOUT THIS NOTE / 笔记导读</span><h2>笔记导读</h2></div>' +
            '<span class="meta">NO.' + esc(no) + '</span>' +
          '</div>' +
          '<div class="note-intro"><div class="note-intro__overview">' + buildIntroHtml(overview, highlights, excerpt) + '</div></div>' +
        '</section>'
      : '';

    // 左侧栏：上方目录（原文目录 / 影像目录），最下方笔记信息
    var msDirHtml = images.map(function (img, i) {
      return '<a href="#ms-' + (i + 1) + '" class="dir-ms-link" data-ms-link="ms-' + (i + 1) + '"><span class="dir-ms-no">PAGE ' + pad2(i + 1) + '</span><span class="dir-ms-text">第 ' + (i + 1) + ' 页</span></a>';
    }).join('');
    var sideHtml =
      '<aside class="note-side" aria-label="目录与笔记信息">' +
        '<div class="side-dir">' +
          '<div class="side-card__label" id="sideDirLabel">' + (hasMd ? 'ON THIS PAGE / 原文目录' : 'PAGES / 影像目录') + '</div>' +
          '<div class="side-toc" id="sideToc"' + (tocHtml ? '' : ' hidden') + '>' + tocHtml + '</div>' +
          '<div class="side-toc side-ms-dir" id="sideMsDir" hidden>' + msDirHtml + '</div>' +
          '<div class="side-dir-empty" id="sideDirEmpty" hidden></div>' +
        '</div>' +
        '<div class="side-info">' +
          '<div class="side-card__label">INFO / 笔记信息</div>' +
          '<dl class="side-meta">' +
            '<div class="side-meta__row"><dt>编号</dt><dd>NO.' + esc(no) + '</dd></div>' +
            '<div class="side-meta__row"><dt>作者</dt><dd>' + esc(author) + '</dd></div>' +
            '<div class="side-meta__row"><dt>分类</dt><dd>' + esc(category) + '</dd></div>' +
            '<div class="side-meta__row"><dt>手稿</dt><dd>' + pages + ' 页</dd></div>' +
            '<div class="side-meta__row"><dt>原文</dt><dd>' + (hasMd ? '<span class="ok">已整理</span>' : '<span class="wait">仅手稿</span>') + '</dd></div>' +
          '</dl>' +
        '</div>' +
      '</aside>';

    var tagsHtml = keywords.length ? '<div class="note-hero__tags">' + keywords.map(function (k) { return '<span>#' + esc(k) + '</span>'; }).join('') + '</div>' : '';
    var metaChips =
      '<span class="note-chip note-chip--solid">作者 ' + esc(author) + '</span>' +
      '<span class="note-chip">' + esc(category) + ' · ' + esc(cat.en) + '</span>' +
      '<span class="note-chip">' + pages + ' 页手稿</span>' +
      '<span class="note-chip">' + (hasMd ? '有原文整理' : '仅手稿原件') + '</span>';

    // 原稿影像（按行文顺序大图陈列）
    var msHtml;
    if (images.length) {
      msHtml = '<div class="ms-stack" id="msStack">' + images.map(function (img, i) {
        var src = basePath + String(img).replace(/^\/+/, '');
        return (
          '<figure class="ms-figure" id="ms-' + (i + 1) + '" data-index="' + i + '">' +
            '<figcaption class="ms-figure__bar">' +
              '<span class="ms-figure__label"><b>PAGE ' + pad2(i + 1) + '</b>第 ' + (i + 1) + ' 页 / 共 ' + images.length + ' 页</span>' +
              '<span class="ms-figure__hint">点击大图放大 · 按行文顺序排列</span>' +
            '</figcaption>' +
            '<button type="button" class="ms-figure__btn" data-lightbox-index="' + i + '" aria-label="放大查看《' + esc(title) + '》第 ' + (i + 1) + ' 页手稿">' +
              '<img src="' + esc(src) + '" alt="《' + esc(title) + '》手稿第 ' + (i + 1) + ' 页" loading="' + (i === 0 ? 'eager' : 'lazy') + '" decoding="async" data-ms-img="' + i + '">' +
            '</button>' +
          '</figure>'
        );
      }).join('') + '</div>';
    } else {
      msHtml = '<div class="ms-empty">这份笔记的原稿影像还在整理中，稍后会补充到这里。</div>';
    }

    // 原文整理（没有原文整理时不生成该标签与面板）
    var transcriptPanel = '';
    if (hasMd) {
      transcriptPanel =
        '<section class="note-section note-panel" id="transcript" data-panel="transcript" role="tabpanel" aria-labelledby="tab-transcript">' +
          '<div class="note-sec-head">' +
            '<div><span class="eyebrow">TRANSCRIPT / 原文整理</span><h2>文字版原文</h2></div>' +
            '<span class="meta">由手稿识别整理</span>' +
          '</div>' +
          '<div class="transcript-card"><div class="prose">' + rendered.html + '</div></div>' +
        '</section>';
    }
    var msPanel =
      '<section class="note-section note-panel" id="manuscripts" data-panel="manuscripts" role="tabpanel" aria-labelledby="tab-manuscripts"' + (hasMd ? ' hidden' : '') + '>' +
        '<div class="note-sec-head">' +
          '<div><span class="eyebrow">MANUSCRIPTS / 原稿影像</span><h2>手稿原件</h2></div>' +
          '<span class="meta">' + (images.length ? '按行文顺序 · 共 ' + images.length + ' 页' : '整理中') + '</span>' +
        '</div>' +
        msHtml +
      '</section>';

    // 上下篇
    var idx = allNotes.findIndex(function (n) { return n.slug === note.slug; });
    var prev = idx > 0 ? allNotes[idx - 1] : null;
    var next = idx >= 0 && idx < allNotes.length - 1 ? allNotes[idx + 1] : null;
    function pagerCard(n, dir) {
      if (!n) return '<div class="pager-card is-empty" aria-hidden="true"></div>';
      var c = catInfo(manifest, n.category);
      var label = dir === 'prev' ? '← 上一份 / PREV' : '下一份 / NEXT →';
      return (
        '<a class="pager-card pager-card--' + dir + '" href="note.html?note=' + encodeURIComponent(n.slug) + '" style="--cat:' + c.color + ';--cat-ink:' + c.ink + '">' +
          '<span class="pager-card__label">' + label + ' · NO.' + esc(n.no) + '</span>' +
          '<h3>' + esc(n.title) + '</h3>' +
          '<span class="pager-card__foot"><span>' + esc(n.category) + ' · ' + esc(n.author) + '</span><span aria-hidden="true">↗</span></span>' +
        '</a>'
      );
    }

    content.innerHTML =
      '<article class="note-article" style="--cat:' + cat.color + ';--cat-ink:' + cat.ink + '">' +
        '<header class="note-hero" data-ghost="' + esc(no) + '">' +
          '<div class="wrap note-hero__inner">' +
            '<div class="note-hero__top">' +
              '<a class="back-link" href="notes.html">← 返回笔记馆</a>' +
              '<span class="note-hero__crumb">NOTE ' + esc(no) + ' / ' + esc(cat.en) + '</span>' +
            '</div>' +
            '<div class="note-hero__grid">' +
              '<div>' +
                '<div class="note-hero__no">NO.' + esc(no) + '</div>' +
                '<h1>' + esc(title) + '</h1>' +
                (subtitle ? '<p class="note-hero__sub">' + esc(subtitle) + '</p>' : '') +
              '</div>' +
              '<div class="note-hero__meta">' + metaChips + '</div>' +
            '</div>' +
            tagsHtml +
          '</div>' +
        '</header>' +
        '<div class="note-body">' +
          '<div class="wrap">' +
            guideHtml +
            '<div class="note-tabsbar">' +
              '<div class="note-tabsbar__label">CONTENTS / 内容选择</div>' +
              sideNav +
            '</div>' +
            '<div class="note-layout">' +
              sideHtml +
              '<div class="note-main">' +
                transcriptPanel +
                msPanel +
                '<nav class="note-pager" aria-label="上一篇与下一篇">' +
                  pagerCard(prev, 'prev') + pagerCard(next, 'next') +
                '</nav>' +
              '</div>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</article>';

    if (loading) loading.hidden = true;
    content.hidden = false;
    if (window.PS_observeReveal) window.PS_observeReveal(content);

    initImageFallback(title);
    initTabs();
    initLightbox(title, no);
  }

  function initImageFallback(title) {
    content.querySelectorAll('img[data-ms-img]').forEach(function (img) {
      img.addEventListener('error', function () {
        var fig = img.closest('.ms-figure');
        if (!fig || fig.classList.contains('is-missing')) return;
        fig.classList.add('is-missing');
        var btn = fig.querySelector('.ms-figure__btn');
        var i = Number(fig.getAttribute('data-index')) || 0;
        if (btn) {
          btn.removeAttribute('data-lightbox-index');
          btn.setAttribute('aria-label', '第 ' + (i + 1) + ' 页影像暂缺');
          btn.innerHTML = '<span class="ms-placeholder">第 ' + (i + 1) + ' 页影像暂缺<br>待补充 · ' + esc(title) + '</span>';
        }
      }, { once: true });
    });
  }

  function initTabs() {
    var tablist = document.getElementById('sideTabs');
    if (!tablist) return;
    var tabs = Array.prototype.slice.call(tablist.querySelectorAll('[data-tab]'));
    var panels = {};
    content.querySelectorAll('[data-panel]').forEach(function (p) {
      panels[p.getAttribute('data-panel')] = p;
    });
    var defaultTab = tabs.length ? tabs[0].getAttribute('data-tab') : 'manuscripts';
    var toc = document.getElementById('sideToc');
    var tocLinks = toc ? Array.prototype.slice.call(toc.querySelectorAll('[data-toc-link]')) : [];
    var msDir = document.getElementById('sideMsDir');
    var msDirLinks = msDir ? Array.prototype.slice.call(msDir.querySelectorAll('[data-ms-link]')) : [];
    var dirLabel = document.getElementById('sideDirLabel');
    var dirEmpty = document.getElementById('sideDirEmpty');
    var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    function setTocActive(id) {
      tocLinks.forEach(function (a) {
        a.classList.toggle('is-active', a.getAttribute('data-toc-link') === id);
      });
    }
    function setMsActive(id) {
      msDirLinks.forEach(function (a) {
        a.classList.toggle('is-active', a.getAttribute('data-ms-link') === id);
      });
    }
    function activate(id, opts) {
      if (!panels[id]) id = defaultTab;
      tabs.forEach(function (t) {
        var on = t.getAttribute('data-tab') === id;
        t.classList.toggle('is-active', on);
        t.setAttribute('aria-selected', on ? 'true' : 'false');
        t.setAttribute('tabindex', on ? '0' : '-1');
      });
      Object.keys(panels).forEach(function (k) {
        panels[k].hidden = k !== id;
      });
      var isTranscript = id === 'transcript';
      if (dirLabel) dirLabel.textContent = isTranscript ? 'ON THIS PAGE / 原文目录' : 'PAGES / 影像目录';
      if (isTranscript) {
        if (toc) toc.hidden = !tocLinks.length;
        if (msDir) msDir.hidden = true;
        if (dirEmpty) {
          dirEmpty.hidden = tocLinks.length > 0;
          dirEmpty.textContent = '原文暂无小标题';
        }
        if (tocLinks.length && !tocLinks.some(function (a) { return a.classList.contains('is-active'); })) {
          setTocActive(tocLinks[0].getAttribute('data-toc-link'));
        }
      } else {
        if (toc) toc.hidden = true;
        if (msDir) msDir.hidden = !msDirLinks.length;
        if (dirEmpty) {
          dirEmpty.hidden = msDirLinks.length > 0;
          dirEmpty.textContent = '原稿影像整理中';
        }
        if (panels.manuscripts) {
          panels.manuscripts.querySelectorAll('img[data-ms-img]').forEach(function (img) {
            if (img.loading === 'lazy') img.loading = 'eager';
          });
        }
        if (msDirLinks.length && !msDirLinks.some(function (a) { return a.classList.contains('is-active'); })) {
          setMsActive(msDirLinks[0].getAttribute('data-ms-link'));
        }
      }
      if (opts && opts.updateHash) {
        try { history.replaceState(null, '', location.pathname + location.search + '#' + id); } catch (err) {}
      }
      if (opts && opts.scroll && panels[id]) {
        var header = document.querySelector('.site-header');
        var tabsbar = document.querySelector('.note-tabsbar');
        var narrow = window.innerWidth <= 900;
        var anchor = narrow ? (content.querySelector('.note-side') || panels[id]) : panels[id];
        var offset = (header ? header.offsetHeight : 76) + (tabsbar ? tabsbar.offsetHeight : 58) + (narrow ? 14 : 20);
        var top = anchor.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top: Math.max(0, top), behavior: reduceMotion ? 'auto' : 'smooth' });
      }
    }

    tabs.forEach(function (t, i) {
      t.addEventListener('click', function () {
        activate(t.getAttribute('data-tab'), { updateHash: true, scroll: true });
      });
      t.addEventListener('keydown', function (e) {
        var next = null;
        if (e.key === 'ArrowDown' || e.key === 'ArrowRight') next = (i + 1) % tabs.length;
        else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') next = (i - 1 + tabs.length) % tabs.length;
        else if (e.key === 'Home') next = 0;
        else if (e.key === 'End') next = tabs.length - 1;
        if (next !== null) {
          e.preventDefault();
          tabs[next].focus();
          activate(tabs[next].getAttribute('data-tab'), { updateHash: true, scroll: true });
        }
      });
    });

    tocLinks.forEach(function (a) {
      a.addEventListener('click', function () {
        setTocActive(a.getAttribute('data-toc-link'));
      });
    });
    msDirLinks.forEach(function (a) {
      a.addEventListener('click', function () {
        setMsActive(a.getAttribute('data-ms-link'));
      });
    });

    if ('IntersectionObserver' in window) {
      if (tocLinks.length) {
        var tocObs = new IntersectionObserver(function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting && panels.transcript && !panels.transcript.hidden) setTocActive(entry.target.id);
          });
        }, { rootMargin: '-16% 0px -74% 0px', threshold: 0 });
        content.querySelectorAll('.prose h2, .prose h3').forEach(function (el) { tocObs.observe(el); });
      }
      if (msDirLinks.length) {
        var msObs = new IntersectionObserver(function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting && panels.manuscripts && !panels.manuscripts.hidden) setMsActive(entry.target.id);
          });
        }, { rootMargin: '-18% 0px -70% 0px', threshold: 0 });
        content.querySelectorAll('.ms-figure').forEach(function (el) { msObs.observe(el); });
      }
    }

    function fromHash() {
      var h = (location.hash || '').replace(/^#/, '');
      if (h.indexOf('sec-h-') === 0) return panels.transcript ? 'transcript' : '';
      if (/^ms-\d+$/.test(h)) return panels.manuscripts ? 'manuscripts' : '';
      return panels[h] ? h : '';
    }
    var initial = fromHash();
    activate(initial || defaultTab, { updateHash: false });
    var startHash = (location.hash || '').replace(/^#/, '');
    if (startHash && (startHash.indexOf('sec-h-') === 0 || /^ms-\d+$/.test(startHash))) {
      var startTarget = document.getElementById(startHash);
      if (startTarget) setTimeout(function () { startTarget.scrollIntoView(); }, 60);
    }
    window.addEventListener('hashchange', function () {
      var id = fromHash();
      if (id) activate(id, { updateHash: false });
    });
  }

  /* ---------- 灯箱 ---------- */
  function initLightbox(title, no) {
    var lb = document.getElementById('lightbox');
    if (!lb) return;
    var lbImg = document.getElementById('lbImg');
    var lbTitle = document.getElementById('lbTitle');
    var lbFoot = document.getElementById('lbFoot');
    var lbClose = document.getElementById('lbClose');
    var lbPrev = document.getElementById('lbPrev');
    var lbNext = document.getElementById('lbNext');
    var items = [];
    var index = 0;
    var lastFocus = null;

    function collect() {
      items = Array.from(content.querySelectorAll('.ms-figure:not(.is-missing)'));
    }
    function show(i) {
      if (!items.length) return;
      index = (i + items.length) % items.length;
      var fig = items[index];
      var img = fig.querySelector('img');
      if (!img) return;
      lbImg.src = img.currentSrc || img.src;
      lbImg.alt = img.alt || (title + ' 手稿');
      var total = items.length;
      var pageNo = Number(fig.getAttribute('data-index')) + 1;
      lbTitle.textContent = 'NO.' + no + ' · ' + title + ' / PAGE ' + pad2(pageNo);
      lbFoot.textContent = '第 ' + pageNo + ' 页 · 灯箱内 ' + (index + 1) + ' / ' + total + ' · ← → 切换 · ESC 关闭';
      lbPrev.hidden = total <= 1;
      lbNext.hidden = total <= 1;
    }
    function open(figIndex) {
      collect();
      var pos = items.findIndex(function (f) { return Number(f.getAttribute('data-index')) === figIndex; });
      if (pos === -1) return;
      lastFocus = document.activeElement;
      show(pos);
      lb.classList.add('is-open');
      lb.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
      if (lbClose) lbClose.focus();
    }
    function close() {
      lb.classList.remove('is-open');
      lb.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
      lbImg.removeAttribute('src');
      if (lastFocus && typeof lastFocus.focus === 'function') lastFocus.focus();
    }

    content.querySelectorAll('[data-lightbox-index]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        open(Number(btn.getAttribute('data-lightbox-index')));
      });
    });
    if (lbClose) lbClose.addEventListener('click', close);
    if (lbPrev) lbPrev.addEventListener('click', function () { show(index - 1); });
    if (lbNext) lbNext.addEventListener('click', function () { show(index + 1); });
    lb.addEventListener('click', function (e) {
      if (e.target === lb || e.target.classList.contains('lightbox__stage')) close();
    });
    document.addEventListener('keydown', function (e) {
      if (!lb.classList.contains('is-open')) return;
      if (e.key === 'Escape') { e.preventDefault(); close(); }
      else if (e.key === 'ArrowLeft') { e.preventDefault(); show(index - 1); }
      else if (e.key === 'ArrowRight') { e.preventDefault(); show(index + 1); }
    });
  }

  /* ---------- 启动 ---------- */
  function boot() {
    loadManifest().then(function (manifest) {
      var notes = (manifest && manifest.notes) || [];
      if (!notes.length) {
        showError('笔记馆还在整理中', '暂时还没有可以展示的笔记，欢迎稍后再来看看。', '···');
        return;
      }
      var slug = new URLSearchParams(location.search).get('note');
      var note = null;
      if (!slug) {
        note = notes[0];
        try { history.replaceState(null, '', 'note.html?note=' + encodeURIComponent(note.slug)); } catch (err) {}
      } else {
        note = notes.filter(function (n) { return n.slug === slug; })[0] || null;
      }
      if (!note) {
        showError('没有找到这份笔记', '它可能已经改名或移走了。去笔记馆看看其他笔记吧。', '404');
        return;
      }
      var cat = catInfo(manifest, note.category);
      var tasks = [];
      tasks.push(note.hasIntro === true ? loadAsset(note.slug, 'intro.json', 'intro') : Promise.resolve(null));
      tasks.push(note.hasMarkdown === true ? loadAsset(note.slug, 'note.md', 'md') : Promise.resolve(null));
      return Promise.all(tasks).then(function (res) {
        var intro = res[0] && typeof res[0] === 'object' ? res[0] : null;
        var mdRaw = typeof res[1] === 'string' && res[1].trim() ? res[1] : null;
        renderNote(note, intro, mdRaw, manifest, cat, notes);
      });
    }).catch(function () {
      showError('笔记数据暂时无法读取', '请刷新页面重试；如果正在本地预览，建议通过本地服务器打开，或直接查看离线数据。', '···');
    });
  }

  boot();
})();
