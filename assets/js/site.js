/* 全站通用交互：移动菜单、滚动显现、返回顶部、星野画布、求真轨道仪 */
(function () {
  'use strict';

  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- 移动菜单 ---------- */
  var menuToggle = document.querySelector('[data-menu-toggle]');
  var mobileMenu = document.getElementById('mobileMenu');
  if (menuToggle && mobileMenu) {
    var setMenu = function (open) {
      document.body.classList.toggle('menu-open', open);
      mobileMenu.classList.toggle('is-open', open);
      mobileMenu.setAttribute('aria-hidden', open ? 'false' : 'true');
      menuToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      menuToggle.setAttribute('aria-label', open ? '关闭菜单' : '打开菜单');
    };
    menuToggle.addEventListener('click', function () {
      setMenu(!mobileMenu.classList.contains('is-open'));
    });
    mobileMenu.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () { setMenu(false); });
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && mobileMenu.classList.contains('is-open')) {
        setMenu(false);
        menuToggle.focus();
      }
    });
    window.addEventListener('resize', function () {
      if (window.innerWidth > 1020 && mobileMenu.classList.contains('is-open')) setMenu(false);
    });
  }

  /* ---------- 滚动显现 ---------- */
  var revealObserver = null;
  if ('IntersectionObserver' in window) {
    revealObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-in');
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -6% 0px' });
  }
  function observeReveal(root) {
    var scope = root || document;
    var items = scope.querySelectorAll('.reveal:not(.is-in)');
    items.forEach(function (el, i) {
      if (!el.style.getPropertyValue('--d') && i < 6) {
        el.style.setProperty('--d', (i * 70) + 'ms');
      }
      if (revealObserver) revealObserver.observe(el);
      else el.classList.add('is-in');
    });
  }
  window.PS_observeReveal = observeReveal;
  observeReveal(document);

  /* ---------- 返回顶部 ---------- */
  var toTop = document.createElement('button');
  toTop.type = 'button';
  toTop.className = 'to-top';
  toTop.setAttribute('aria-label', '返回顶部');
  toTop.innerHTML = '↑';
  document.body.appendChild(toTop);
  var onScroll = function () {
    toTop.classList.toggle('is-show', window.scrollY > 640);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
  toTop.addEventListener('click', function () {
    window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
  });

  /* ---------- 求真轨道仪 SVG ---------- */
  function buildOrrery() {
    var cx = 310, cy = 310;
    var gold = '#c9a86a', goldLight = '#e8d5a8', ivory = '#f2ede2', blue = '#9cc4e4', dim = 'rgba(201,168,106,0.38)';
    var s = '';
    s += '<defs>' +
      '<radialGradient id="orreryCore" cx="50%" cy="50%" r="50%">' +
        '<stop offset="0%" stop-color="#f4e9d2" stop-opacity="0.95"/>' +
        '<stop offset="38%" stop-color="#c9a86a" stop-opacity="0.45"/>' +
        '<stop offset="100%" stop-color="#c9a86a" stop-opacity="0"/>' +
      '</radialGradient>' +
      '<radialGradient id="orreryPlanet" cx="35%" cy="35%" r="70%">' +
        '<stop offset="0%" stop-color="#f4e9d2"/>' +
        '<stop offset="100%" stop-color="#c9a86a"/>' +
      '</radialGradient>' +
    '</defs>';

    // 背景十字与微星
    s += '<g opacity="0.5">';
    s += '<path d="M310 16V604M16 310H604" stroke="' + dim + '" stroke-width="0.8" stroke-dasharray="2 9"/>';
    s += '</g>';

    // 外圈刻度环
    s += '<g class="orbit-spin orbit-spin--slow">';
    s += '<circle cx="310" cy="310" r="286" fill="none" stroke="' + gold + '" stroke-width="0.9" opacity="0.55"/>';
    s += '<circle cx="310" cy="310" r="274" fill="none" stroke="' + gold + '" stroke-width="0.6" opacity="0.28"/>';
    for (var i = 0; i < 72; i++) {
      var a = (i * 5 - 90) * Math.PI / 180;
      var major = i % 6 === 0;
      var r1 = major ? 268 : 276;
      var r2 = 286;
      s += '<line x1="' + (cx + r1 * Math.cos(a)).toFixed(2) + '" y1="' + (cy + r1 * Math.sin(a)).toFixed(2) +
        '" x2="' + (cx + r2 * Math.cos(a)).toFixed(2) + '" y2="' + (cy + r2 * Math.sin(a)).toFixed(2) +
        '" stroke="' + gold + '" stroke-width="' + (major ? 1.1 : 0.7) + '" opacity="' + (major ? 0.7 : 0.4) + '"/>';
    }
    s += '</g>';

    // 内虚线环（反向）
    s += '<g class="orbit-spin orbit-spin--rev">';
    s += '<circle cx="310" cy="310" r="238" fill="none" stroke="' + gold + '" stroke-width="0.8" stroke-dasharray="1 8" opacity="0.55"/>';
    s += '<path d="M310 72 A238 238 0 0 1 516 192" fill="none" stroke="' + goldLight + '" stroke-width="1.1" opacity="0.6"/>';
    s += '<path d="M104 428 A238 238 0 0 1 310 548" fill="none" stroke="' + blue + '" stroke-width="1" opacity="0.45"/>';
    s += '</g>';

    // 椭圆轨道
    s += '<g opacity="0.62">';
    s += '<ellipse cx="310" cy="310" rx="252" ry="120" transform="rotate(-24 310 310)" fill="none" stroke="' + gold + '" stroke-width="0.9"/>';
    s += '<ellipse cx="310" cy="310" rx="206" ry="78" transform="rotate(32 310 310)" fill="none" stroke="' + ivory + '" stroke-width="0.7" opacity="0.55"/>';
    s += '<ellipse cx="310" cy="310" rx="158" ry="158" fill="none" stroke="' + gold + '" stroke-width="0.8" stroke-dasharray="3 7"/>';
    s += '<ellipse cx="310" cy="310" rx="292" ry="54" transform="rotate(8 310 310)" fill="none" stroke="' + blue + '" stroke-width="0.7" opacity="0.45"/>';
    s += '</g>';

    // 行星位置
    function ellipsePoint(rx, ry, rotDeg, tDeg) {
      var t = tDeg * Math.PI / 180, r = rotDeg * Math.PI / 180;
      var x0 = rx * Math.cos(t), y0 = ry * Math.sin(t);
      return { x: cx + x0 * Math.cos(r) - y0 * Math.sin(r), y: cy + x0 * Math.sin(r) + y0 * Math.cos(r) };
    }
    var planets = [
      { rx: 252, ry: 120, rot: -24, t: 26, r: 6.5, fill: 'url(#orreryPlanet)' },
      { rx: 252, ry: 120, rot: -24, t: 208, r: 3.2, fill: ivory },
      { rx: 206, ry: 78, rot: 32, t: 78, r: 4.6, fill: blue },
      { rx: 206, ry: 78, rot: 32, t: 258, r: 2.8, fill: goldLight },
      { rx: 292, ry: 54, rot: 8, t: 150, r: 3.4, fill: goldLight },
      { rx: 158, ry: 158, rot: 0, t: 300, r: 4, fill: 'url(#orreryPlanet)' }
    ];
    planets.forEach(function (p) {
      var pt = ellipsePoint(p.rx, p.ry, p.rot, p.t);
      s += '<circle cx="' + pt.x.toFixed(2) + '" cy="' + pt.y.toFixed(2) + '" r="' + (p.r + 6) + '" fill="' + gold + '" opacity="0.12"/>';
      s += '<circle cx="' + pt.x.toFixed(2) + '" cy="' + pt.y.toFixed(2) + '" r="' + p.r + '" fill="' + p.fill + '"/>';
    });

    // 中心核
    s += '<circle cx="310" cy="310" r="92" fill="url(#orreryCore)" opacity="0.55"/>';
    s += '<circle cx="310" cy="310" r="58" fill="none" stroke="' + gold + '" stroke-width="0.8" opacity="0.55" stroke-dasharray="1 5"/>';
    s += '<circle cx="310" cy="310" r="40" fill="none" stroke="' + goldLight + '" stroke-width="1" opacity="0.75"/>';
    s += '<circle cx="310" cy="310" r="24" fill="none" stroke="' + gold + '" stroke-width="0.8" opacity="0.6"/>';
    s += '<g class="pulse-star">';
    s += '<path d="M310 286 L316 304 L334 310 L316 316 L310 334 L304 316 L286 310 L304 304 Z" fill="' + goldLight + '" opacity="0.92"/>';
    s += '<circle cx="310" cy="310" r="3.2" fill="#fffdf7"/>';
    s += '</g>';

    // 散落微星
    var stars = [[112, 134, 1.4], [506, 150, 1.1], [548, 366, 1.6], [92, 412, 1.2], [430, 534, 1.3], [166, 522, 1.0], [472, 86, 1.0], [210, 78, 1.2], [566, 254, 0.9], [54, 268, 0.9]];
    stars.forEach(function (st) {
      s += '<circle cx="' + st[0] + '" cy="' + st[1] + '" r="' + st[2] + '" fill="' + ivory + '" opacity="0.55"/>';
    });
    // 小十字星
    [[150, 178], [488, 452], [466, 128], [120, 478]].forEach(function (p) {
      s += '<path d="M' + p[0] + ' ' + (p[1] - 5) + 'V' + (p[1] + 5) + 'M' + (p[0] - 5) + ' ' + p[1] + 'H' + (p[0] + 5) + '" stroke="' + goldLight + '" stroke-width="0.9" opacity="0.65"/>';
    });
    // 四个方位标注
    var labels = [['0°', 310, 44], ['90°', 580, 314], ['180°', 310, 588], ['270°', 40, 314]];
    labels.forEach(function (lb) {
      s += '<text x="' + lb[1] + '" y="' + lb[2] + '" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="9" fill="' + gold + '" opacity="0.6">' + lb[0] + '</text>';
    });

    return '<svg viewBox="0 0 620 620" role="img" aria-label="求真轨道仪：同心刻度环、椭圆轨道与行星构成的星图仪器">' + s + '</svg>';
  }

  var orrery = document.querySelector('[data-orrery]');
  if (orrery) {
    var inner = document.createElement('div');
    inner.className = 'orrery__inner';
    inner.innerHTML = buildOrrery();
    orrery.appendChild(inner);

    if (!reduceMotion) {
      var hero = orrery.closest('.hero') || orrery;
      hero.addEventListener('pointermove', function (e) {
        var rect = hero.getBoundingClientRect();
        var px = (e.clientX - rect.left) / rect.width - 0.5;
        var py = (e.clientY - rect.top) / rect.height - 0.5;
        inner.style.transform = 'rotateX(' + (-py * 7).toFixed(2) + 'deg) rotateY(' + (px * 9).toFixed(2) + 'deg)';
      });
      hero.addEventListener('pointerleave', function () {
        inner.style.transform = 'rotateX(0deg) rotateY(0deg)';
      });
    }
  }

  /* ---------- 星野画布 ---------- */
  var canvas = document.getElementById('starCanvas');
  if (canvas && canvas.getContext) {
    var ctx = canvas.getContext('2d');
    if (!ctx) return;
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    var w = 0, h = 0;
    var stars = [];
    var links = [];
    var pointer = { x: -9999, y: -9999, active: false };
    var tilt = { x: 0, y: 0, tx: 0, ty: 0 };
    var raf = null;
    var running = false;
    var visible = true;
    var t = 0;

    function makeStars() {
      var count = Math.round(Math.min(190, Math.max(90, (w * h) / 9000)));
      stars = [];
      for (var i = 0; i < count; i++) {
        var layer = 0.35 + Math.random() * 0.65;
        stars.push({
          x: Math.random() * w,
          y: Math.random() * h,
          r: 0.35 + Math.random() * 1.15,
          layer: layer,
          alpha: 0.25 + Math.random() * 0.65,
          speed: 0.25 + Math.random() * 1.1,
          phase: Math.random() * Math.PI * 2,
          color: Math.random() < 0.2 ? '201,168,106' : (Math.random() < 0.15 ? '160,196,235' : '242,237,226'),
          drift: (Math.random() - 0.5) * 0.04,
          sparkle: Math.random() < 0.07
        });
      }
      // 预计算较近的星点连线
      links = [];
      var maxDist = Math.min(150, Math.max(90, w * 0.085));
      for (var a = 0; a < stars.length; a++) {
        for (var b = a + 1; b < stars.length; b++) {
          var dx = stars[a].x - stars[b].x, dy = stars[a].y - stars[b].y;
          if (dx * dx + dy * dy < maxDist * maxDist) {
            if (Math.random() < 0.55) links.push([a, b]);
          }
        }
      }
      links = links.slice(0, 90);
    }

    function resize() {
      var rect = canvas.getBoundingClientRect();
      w = Math.max(300, rect.width);
      h = Math.max(300, rect.height);
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      makeStars();
      if (!running) drawFrame();
    }

    function drawFrame() {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);
      tilt.x += (tilt.tx - tilt.x) * 0.06;
      tilt.y += (tilt.ty - tilt.y) * 0.06;

      var px = new Array(stars.length), py = new Array(stars.length);
      for (var i = 0; i < stars.length; i++) {
        var s = stars[i];
        if (!reduceMotion) {
          s.x += s.drift;
          if (s.x < -4) s.x = w + 4;
          if (s.x > w + 4) s.x = -4;
        }
        var ox = tilt.x * 16 * s.layer, oy = tilt.y * 10 * s.layer;
        px[i] = s.x + ox;
        py[i] = s.y + oy;
      }

      // 星点之间的细线
      ctx.lineWidth = 0.6;
      for (var l = 0; l < links.length; l++) {
        var a = links[l][0], b = links[l][1];
        var dx = px[a] - px[b], dy = py[a] - py[b];
        var d = Math.sqrt(dx * dx + dy * dy);
        var maxD = 150;
        if (d > maxD) continue;
        var alpha = (1 - d / maxD) * 0.2;
        ctx.strokeStyle = 'rgba(201,168,106,' + alpha.toFixed(3) + ')';
        ctx.beginPath();
        ctx.moveTo(px[a], py[a]);
        ctx.lineTo(px[b], py[b]);
        ctx.stroke();
      }

      // 指针附近的星座连线
      if (pointer.active) {
        var mx = pointer.x + tilt.x * 10, my = pointer.y + tilt.y * 8;
        var near = [];
        for (var n = 0; n < stars.length; n++) {
          var ddx = px[n] - mx, ddy = py[n] - my;
          var dist = Math.sqrt(ddx * ddx + ddy * ddy);
          if (dist < 190) near.push({ i: n, d: dist });
        }
        near.sort(function (u, v) { return u.d - v.d; });
        near.slice(0, 6).forEach(function (item) {
          var al = (1 - item.d / 190) * 0.42;
          ctx.strokeStyle = 'rgba(232,213,168,' + al.toFixed(3) + ')';
          ctx.lineWidth = 0.7;
          ctx.beginPath();
          ctx.moveTo(mx, my);
          ctx.lineTo(px[item.i], py[item.i]);
          ctx.stroke();
          ctx.beginPath();
          ctx.arc(px[item.i], py[item.i], 2, 0, Math.PI * 2);
          ctx.strokeStyle = 'rgba(232,213,168,' + (al + 0.2).toFixed(3) + ')';
          ctx.stroke();
        });
      }

      // 星星
      for (var k = 0; k < stars.length; k++) {
        var st = stars[k];
        var tw = reduceMotion ? 0.85 : 0.62 + 0.38 * Math.sin(t * st.speed + st.phase);
        var al = st.alpha * tw;
        ctx.beginPath();
        ctx.arc(px[k], py[k], st.r, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(' + st.color + ',' + al.toFixed(3) + ')';
        ctx.fill();
        if (st.sparkle) {
          var len = st.r * 4.2;
          ctx.strokeStyle = 'rgba(' + st.color + ',' + (al * 0.55).toFixed(3) + ')';
          ctx.lineWidth = 0.7;
          ctx.beginPath();
          ctx.moveTo(px[k] - len, py[k]);
          ctx.lineTo(px[k] + len, py[k]);
          ctx.moveTo(px[k], py[k] - len);
          ctx.lineTo(px[k], py[k] + len);
          ctx.stroke();
        }
      }
    }

    function loop(now) {
      if (!running) return;
      t = now / 1000;
      drawFrame();
      raf = requestAnimationFrame(loop);
    }
    function start() {
      if (reduceMotion || running || !visible || document.hidden) return;
      running = true;
      raf = requestAnimationFrame(loop);
    }
    function stop() {
      running = false;
      if (raf) cancelAnimationFrame(raf);
      raf = null;
    }

    var heroEl = canvas.closest('.hero') || canvas.parentElement;
    heroEl.addEventListener('pointermove', function (e) {
      var rect = canvas.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
      pointer.active = true;
      tilt.tx = (pointer.x / w - 0.5) * 2;
      tilt.ty = (pointer.y / h - 0.5) * 2;
      if (reduceMotion) drawFrame();
    });
    heroEl.addEventListener('pointerleave', function () {
      pointer.active = false;
      tilt.tx = 0;
      tilt.ty = 0;
      if (reduceMotion) drawFrame();
    });

    if ('ResizeObserver' in window) {
      new ResizeObserver(function () { resize(); }).observe(canvas);
    } else {
      window.addEventListener('resize', resize);
    }
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (entries) {
        visible = entries[0].isIntersecting;
        if (visible) start(); else stop();
      }, { threshold: 0.02 }).observe(heroEl);
    }
    document.addEventListener('visibilitychange', function () {
      if (document.hidden) stop(); else start();
    });

    resize();
    if (reduceMotion) drawFrame();
    else start();
  }
})();
