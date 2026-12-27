/* 星夜典藏版 · 笔记卡片图形（纯手写 SVG，细线星图风格） */
(function () {
  var GOLD = '#c9a86a';
  var GOLD_L = '#e8d5a8';
  var IVORY = '#f2ede2';
  var DIM = 'rgba(242,237,226,0.28)';
  var ACC = 'currentColor';

  function svg(inner) {
    return '<svg class="motif" viewBox="0 0 640 400" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">' + inner + '</svg>';
  }

  function hexPoints(cx, cy, r) {
    var pts = [];
    for (var i = 0; i < 6; i++) {
      var a = (Math.PI / 180) * (60 * i - 90);
      pts.push((cx + r * Math.cos(a)).toFixed(1) + ',' + (cy + r * Math.sin(a)).toFixed(1));
    }
    return pts.join(' ');
  }

  function springPath(x1, y1, x2, y2, coils, amp) {
    var dx = x2 - x1, dy = y2 - y1;
    var len = Math.sqrt(dx * dx + dy * dy);
    var ux = dx / len, uy = dy / len;
    var px = -uy, py = ux;
    var lead = 12;
    var body = len - lead * 2;
    var pts = [[x1, y1], [x1 + ux * lead, y1 + uy * lead]];
    for (var i = 0; i < coils * 2; i++) {
      var t = lead + (body * (i + 0.5)) / (coils * 2);
      var side = i % 2 === 0 ? 1 : -1;
      pts.push([x1 + ux * t + px * amp * side, y1 + uy * t + py * amp * side]);
    }
    pts.push([x2 - ux * lead, y2 - uy * lead], [x2, y2]);
    return 'M' + pts.map(function (p) { return p[0].toFixed(1) + ' ' + p[1].toFixed(1); }).join(' L');
  }

  function dust(points) {
    return points.map(function (p) {
      return '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="' + (p[2] || 1.2) + '" fill="' + IVORY + '" opacity="' + (p[3] || 0.45) + '"/>';
    }).join('');
  }

  function mechanics() {
    var cx = 320, cy = 204;
    var s = '';
    s += '<circle cx="320" cy="204" r="156" fill="none" stroke="' + GOLD + '" stroke-width="0.9" opacity="0.45" stroke-dasharray="2 8"/>';
    s += '<circle cx="320" cy="204" r="120" fill="none" stroke="' + ACC + '" stroke-width="0.8" opacity="0.4"/>';
    for (var i = 0; i < 6; i++) {
      var a = (Math.PI / 180) * (60 * i - 90);
      var hx = cx + 78 * Math.cos(a), hy = cy + 78 * Math.sin(a);
      var ax = cx + 166 * Math.cos(a), ay = cy + 166 * Math.sin(a);
      s += '<path d="' + springPath(ax, ay, hx, hy, 7, 8) + '" fill="none" stroke="' + GOLD_L + '" stroke-width="1.2" stroke-linejoin="round" opacity="0.85"/>';
      s += '<circle cx="' + ax.toFixed(1) + '" cy="' + ay.toFixed(1) + '" r="4.5" fill="none" stroke="' + ACC + '" stroke-width="1.2"/>';
      s += '<circle cx="' + ax.toFixed(1) + '" cy="' + ay.toFixed(1) + '" r="1.4" fill="' + ACC + '"/>';
    }
    s += '<polygon points="' + hexPoints(cx, cy, 82) + '" fill="rgba(232,213,168,0.07)" stroke="' + IVORY + '" stroke-width="1.5" stroke-linejoin="round"/>';
    s += '<polygon points="' + hexPoints(cx, cy, 50) + '" fill="none" stroke="' + ACC + '" stroke-width="1.2" stroke-dasharray="4 4"/>';
    s += '<circle cx="' + cx + '" cy="' + cy + '" r="10" fill="none" stroke="' + GOLD_L + '" stroke-width="1.2"/>';
    s += '<circle cx="' + cx + '" cy="' + cy + '" r="2.4" fill="' + GOLD_L + '"/>';
    s += '<text x="50" y="66" font-family="JetBrains Mono, monospace" font-size="11" fill="' + GOLD + '">σ_ij</text>';
    s += '<text x="522" y="352" font-family="JetBrains Mono, monospace" font-size="11" fill="' + GOLD + '">ε_ij</text>';
    s += dust([[72, 320, 1.3], [566, 78, 1.1], [546, 300, 1.4], [96, 110, 1.0], [596, 190, 0.9]]);
    return svg(s);
  }

  function coax() {
    var s = '';
    var cx = 404, cy = 204;
    s += '<path d="M26 204 C58 158 90 158 122 204 S186 250 218 204 S258 172 280 192" fill="none" stroke="' + ACC + '" stroke-width="1.8" stroke-linecap="round" opacity="0.85"/>';
    s += '<circle cx="' + cx + '" cy="' + cy + '" r="126" fill="rgba(232,213,168,0.04)" stroke="' + IVORY + '" stroke-width="1.4"/>';
    s += '<circle cx="' + cx + '" cy="' + cy + '" r="104" fill="none" stroke="' + ACC + '" stroke-width="3.2" opacity="0.9"/>';
    s += '<circle cx="' + cx + '" cy="' + cy + '" r="95" fill="none" stroke="' + GOLD + '" stroke-width="0.8" stroke-dasharray="2 6" opacity="0.65"/>';
    s += '<circle cx="' + cx + '" cy="' + cy + '" r="30" fill="' + IVORY + '" opacity="0.9"/>';
    s += '<circle cx="' + cx + '" cy="' + cy + '" r="12" fill="none" stroke="' + GOLD + '" stroke-width="1"/>';
    for (var i = 0; i < 4; i++) {
      var a = (Math.PI / 180) * (45 + i * 90);
      var x1 = cx + 42 * Math.cos(a), y1 = cy + 42 * Math.sin(a);
      var x2 = cx + 82 * Math.cos(a), y2 = cy + 82 * Math.sin(a);
      s += '<path d="M' + x1.toFixed(1) + ' ' + y1.toFixed(1) + ' L' + x2.toFixed(1) + ' ' + y2.toFixed(1) + '" stroke="' + GOLD_L + '" stroke-width="1" opacity="0.75"/>';
      s += '<circle cx="' + x2.toFixed(1) + '" cy="' + y2.toFixed(1) + '" r="2.4" fill="' + GOLD_L + '"/>';
    }
    s += '<path d="M556 120 V288" stroke="' + GOLD + '" stroke-width="0.9" opacity="0.7"/>';
    s += '<path d="M549 120 H563 M549 288 H563" stroke="' + GOLD + '" stroke-width="0.9" opacity="0.7"/>';
    s += '<text x="568" y="210" font-family="Cormorant Garamond, serif" font-style="italic" font-size="17" fill="' + GOLD_L + '">δ</text>';
    s += '<text x="36" y="74" font-family="JetBrains Mono, monospace" font-size="10" fill="' + GOLD + '">100 MHz / Cu</text>';
    s += '<text x="36" y="344" font-family="JetBrains Mono, monospace" font-size="10" fill="' + GOLD + '">SKIN DEPTH</text>';
    s += dust([[76, 140], [312, 84], [548, 344], [308, 340], [592, 96]]);
    return svg(s);
  }

  function optics() {
    var s = '';
    s += '<path d="M30 200 H610" stroke="' + GOLD + '" stroke-width="0.8" stroke-dasharray="6 8" opacity="0.55"/>';
    for (var i = 0; i < 3; i++) {
      var x = 54 + i * 48;
      s += '<path d="M' + x + ' 104 Q' + (x + 48) + ' 200 ' + x + ' 296" fill="none" stroke="' + ACC + '" stroke-width="1.6" stroke-linecap="round" opacity="0.8"/>';
    }
    s += '<path d="M320 68 Q390 200 320 332 Q250 200 320 68 Z" fill="rgba(232,213,168,0.07)" stroke="' + IVORY + '" stroke-width="1.6" stroke-linejoin="round"/>';
    s += '<path d="M320 92 Q372 200 320 308 Q268 200 320 92 Z" fill="none" stroke="' + GOLD + '" stroke-width="0.7" opacity="0.5"/>';
    s += '<path d="M30 140 L320 140 L476 200" fill="none" stroke="' + GOLD_L + '" stroke-width="1.2" stroke-linejoin="round" opacity="0.9"/>';
    s += '<path d="M30 260 L320 260 L476 200" fill="none" stroke="' + GOLD_L + '" stroke-width="1.2" stroke-linejoin="round" opacity="0.9"/>';
    s += '<circle cx="194" cy="200" r="5" fill="' + ACC + '"/>';
    s += '<circle cx="476" cy="200" r="5" fill="' + ACC + '"/>';
    s += '<path d="M476 200 V322" stroke="' + GOLD + '" stroke-width="0.8" stroke-dasharray="4 7" opacity="0.6"/>';
    s += '<path d="M508 112 Q552 200 508 288 M552 94 Q602 200 552 306" fill="none" stroke="' + ACC + '" stroke-width="1.4" stroke-linecap="round" opacity="0.75"/>';
    s += '<rect x="488" y="40" width="118" height="30" rx="15" fill="rgba(7,11,20,0.45)" stroke="' + GOLD + '" stroke-width="0.9"/>';
    s += '<text x="547" y="60" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="11" fill="' + GOLD_L + '">φ(x,y)</text>';
    s += '<text x="252" y="352" font-family="Cormorant Garamond, serif" font-style="italic" font-size="18" fill="' + IVORY + '">u</text>';
    s += '<text x="390" y="352" font-family="Cormorant Garamond, serif" font-style="italic" font-size="18" fill="' + IVORY + '">v</text>';
    s += dust([[74, 78], [560, 338], [238, 102], [582, 250], [104, 328]]);
    return svg(s);
  }

  function charged() {
    var s = '';
    s += '<ellipse cx="320" cy="200" rx="188" ry="118" fill="none" stroke="' + IVORY + '" stroke-width="1.3" opacity="0.85"/>';
    s += '<ellipse cx="320" cy="200" rx="150" ry="93" fill="none" stroke="' + GOLD + '" stroke-width="0.9" opacity="0.75"/>';
    s += '<ellipse cx="320" cy="200" rx="112" ry="69" fill="none" stroke="' + GOLD + '" stroke-width="0.8" opacity="0.6"/>';
    s += '<ellipse cx="320" cy="200" rx="74" ry="45" fill="none" stroke="' + GOLD + '" stroke-width="0.7" opacity="0.5" stroke-dasharray="3 5"/>';
    s += '<path d="M246 200 H394" stroke="' + GOLD_L + '" stroke-width="2.4" stroke-linecap="round"/>';
    for (var i = 0; i < 5; i++) {
      var x = 262 + i * 29;
      s += '<circle cx="' + x + '" cy="200" r="6" fill="rgba(7,11,20,0.7)" stroke="' + ACC + '" stroke-width="1.1"/>';
      s += '<path d="M' + (x - 2.6) + ' 200 H' + (x + 2.6) + ' M' + x + ' 197.4 V202.6" stroke="' + ACC + '" stroke-width="1"/>';
    }
    s += '<circle cx="246" cy="200" r="4.5" fill="' + IVORY + '"/>';
    s += '<circle cx="394" cy="200" r="4.5" fill="' + IVORY + '"/>';
    s += '<rect x="438" y="42" width="162" height="32" rx="16" fill="rgba(7,11,20,0.45)" stroke="' + GOLD + '" stroke-width="0.9"/>';
    s += '<text x="519" y="63" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="11" fill="' + GOLD_L + '">R₁ + R₂ = 2a</text>';
    s += '<text x="38" y="346" font-family="JetBrains Mono, monospace" font-size="10" fill="' + GOLD + '">CONFOCAL ELLIPSES</text>';
    s += dust([[76, 88], [564, 330], [100, 300], [558, 110], [320, 52]]);
    return svg(s);
  }

  function stat() {
    var s = '';
    var levels = [112, 164, 216, 268];
    var dots = [2, 3, 2, 1];
    for (var i = 0; i < levels.length; i++) {
      var y = levels[i];
      s += '<path d="M52 ' + y + ' H250" stroke="' + IVORY + '" stroke-width="1.2" opacity="0.8"/>';
      for (var j = 0; j < dots[i]; j++) {
        var cx = 88 + j * 44;
        s += '<circle cx="' + cx + '" cy="' + (y - 13) + '" r="6" fill="rgba(7,11,20,0.6)" stroke="' + (i === 1 && j === 1 ? GOLD_L : ACC) + '" stroke-width="1.2"/>';
        s += '<circle cx="' + cx + '" cy="' + (y - 13) + '" r="2" fill="' + (i === 1 && j === 1 ? GOLD_L : ACC) + '"/>';
      }
    }
    s += '<rect x="354" y="78" width="208" height="246" rx="16" fill="rgba(232,213,168,0.04)" stroke="' + GOLD + '" stroke-width="1" opacity="0.9"/>';
    for (var r = 0; r < 5; r++) {
      for (var c = 0; c < 6; c++) {
        var idx = r * 6 + c;
        var fill = idx % 7 === 0 ? GOLD_L : (idx % 5 === 0 ? ACC : IVORY);
        s += '<circle cx="' + (392 + c * 26) + '" cy="' + (116 + r * 36) + '" r="' + (idx % 7 === 0 ? 3.2 : 2) + '" fill="' + fill + '" opacity="' + (idx % 5 === 0 || idx % 7 === 0 ? 0.95 : 0.5) + '"/>';
      }
    }
    s += '<path d="M272 200 H328 M318 194 L329 200 L318 206" fill="none" stroke="' + GOLD + '" stroke-width="1.1" stroke-linecap="round" stroke-linejoin="round"/>';
    s += '<circle cx="300" cy="150" r="17" fill="rgba(7,11,20,0.5)" stroke="' + GOLD + '" stroke-width="0.9"/>';
    s += '<text x="300" y="156" text-anchor="middle" font-family="Cormorant Garamond, serif" font-style="italic" font-size="18" fill="' + GOLD_L + '">Ω</text>';
    s += '<rect x="52" y="318" width="196" height="32" rx="16" fill="rgba(7,11,20,0.45)" stroke="' + GOLD + '" stroke-width="0.9"/>';
    s += '<text x="150" y="339" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="11" fill="' + GOLD_L + '">S = k ln Ω</text>';
    s += dust([[544, 56], [74, 66], [586, 354], [270, 348]]);
    return svg(s);
  }

  function theory() {
    var s = '';
    for (var i = 0; i < 6; i++) {
      var x = 68 + i * 101;
      var bend = (x - 320) * 0.16;
      s += '<path d="M' + x + ' 22 Q' + (x + bend) + ' 200 ' + x + ' 378" fill="none" stroke="' + ACC + '" stroke-width="0.8" opacity="0.36"/>';
    }
    for (var j = 0; j < 4; j++) {
      var y = 80 + j * 82;
      var by = (y - 200) * 0.16;
      s += '<path d="M22 ' + y + ' Q320 ' + (y + by) + ' 618 ' + y + '" fill="none" stroke="' + IVORY + '" stroke-width="0.7" opacity="0.16"/>';
    }
    s += '<path d="M112 316 L528 92" stroke="' + IVORY + '" stroke-width="1" stroke-dasharray="2 9" opacity="0.55"/>';
    s += '<path d="M112 316 C186 170, 388 338, 528 92" fill="none" stroke="' + GOLD + '" stroke-width="1.4" stroke-dasharray="7 8" opacity="0.85"/>';
    s += '<path d="M112 316 C176 206, 392 300, 528 92" fill="none" stroke="' + ACC + '" stroke-width="2.2" stroke-linecap="round"/>';
    s += '<circle cx="112" cy="316" r="7" fill="rgba(7,11,20,0.7)" stroke="' + GOLD_L + '" stroke-width="1.3"/>';
    s += '<circle cx="528" cy="92" r="7" fill="rgba(7,11,20,0.7)" stroke="' + ACC + '" stroke-width="1.3"/>';
    s += '<text x="88" y="348" font-family="JetBrains Mono, monospace" font-size="11" fill="' + GOLD + '">A</text>';
    s += '<text x="544" y="84" font-family="JetBrains Mono, monospace" font-size="11" fill="' + GOLD + '">B</text>';
    s += '<rect x="444" y="322" width="150" height="34" rx="17" fill="rgba(7,11,20,0.55)" stroke="' + GOLD + '" stroke-width="0.9"/>';
    s += '<text x="519" y="344" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="12" fill="' + GOLD_L + '">δS = 0</text>';
    s += dust([[64, 62], [548, 230], [330, 362], [570, 156], [210, 42]]);
    return svg(s);
  }

  var MAP = {
    'elasticity-continuum-mechanics': mechanics,
    'coaxial-skin-effect': coax,
    'optics-phase-function': optics,
    'charged-line-equipotential': charged,
    'boltzmann-entropy-chemical-equilibrium': stat,
    'variational-principle-relativity': theory
  };

  window.PS_MOTIFS = {
    get: function (slug) {
      var fn = MAP[slug];
      if (fn) return fn();
      return svg('<circle cx="320" cy="200" r="110" fill="none" stroke="' + GOLD + '" stroke-width="1" stroke-dasharray="3 7"/><circle cx="320" cy="200" r="44" fill="none" stroke="' + ACC + '" stroke-width="1.5"/><circle cx="320" cy="200" r="4" fill="' + GOLD_L + '"/>');
    }
  };
})();
