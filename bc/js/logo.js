function makeLogoParticles() {

  var S = {
    on: false, box: null, canvas: null, ctx: null, cfg: null, m: null,
    w: 0, h: 0, dpr: 1, raf: 0, visible: true,
    pts: [], links: [], dust: [], outlineHash: null, cell: 40,
    mouse: { x: -9999, y: -9999, on: false },
    start: 0, introDur: 0, spacing: 6, box2: null, boost: 1, dscale: 1,
    fit: null
  };

  var LOGO_W = 220, LOGO_H = 126;

  function rgba(hex, a) {
    if (!/^#[0-9a-f]{6}$/i.test(hex || '')) hex = '#ffffff';
    return 'rgba(' + parseInt(hex.slice(1, 3), 16) + ',' + parseInt(hex.slice(3, 5), 16) + ',' +
      parseInt(hex.slice(5, 7), 16) + ',' + Math.max(0, Math.min(1, a * S.boost)) + ')';
  }

  function rng(seed) {
    return function () {
      seed = (seed * 1664525 + 1013904223) >>> 0;
      return seed / 4294967296;
    };
  }

  var ease = function (t) { return 1 - Math.pow(1 - t, 3); };

  function letterPaths() {
    var src = typeof LOGO_SVG === 'string' ? LOGO_SVG : '', out = [], re = /\sd="([^"]+)"/g, mt;
    while ((mt = re.exec(src))) out.push(new Path2D(mt[1]));
    return out;
  }

  function layout() {
    if (S.fit) {
      var fw = Math.min(S.w, S.h * LOGO_W / LOGO_H) * S.fit.size, fh = fw * LOGO_H / LOGO_W;
      return { x: (S.w - fw) / 2, y: (S.h - fh) / 2, s: fw / LOGO_W, w: fw, h: fh };
    }
    var m = S.m, narrow = S.w < 900;
    var hgt = S.h * m.size, wid = hgt * LOGO_W / LOGO_H;
    if (narrow) { wid = S.w * m.mobile_size; hgt = wid * LOGO_H / LOGO_W; }
    if (wid > S.w * 0.95) { wid = S.w * 0.95; hgt = wid * LOGO_H / LOGO_W; }
    var cx = narrow ? S.w / 2 : S.w * (0.5 + m.offset_x);
    var cy = S.h * (0.5 + (narrow ? m.mobile_offset_y : m.offset_y));
    if (!narrow && m.offset_x > 0) {
      var left = Math.max(S.w * 0.5, cx - wid / 2), right = S.w * 0.97;
      if (left + wid > right) { wid = right - left; hgt = wid * LOGO_H / LOGO_W; }
      cx = left + wid / 2;
    }
    return { x: cx - wid / 2, y: cy - hgt / 2, s: wid / LOGO_W, w: wid, h: hgt };
  }

  function build(intro) {
    var m = S.m, rand = rng(21), L = layout();
    S.box2 = L;
    var detail = S.fit ? Math.max(0.2, S.fit.detail) : 1;
    var sp = Math.max(S.fit ? 2 : 2.5, m.spacing * detail);
    S.spacing = sp;
    S.dscale = S.fit ? Math.max(0.45, Math.min(1, detail)) : 1;
    S.pts = []; S.links = [];

    var off = document.createElement('canvas');
    off.width = Math.ceil(S.w); off.height = Math.ceil(S.h);
    var c = off.getContext('2d');
    c.setTransform(L.s, 0, 0, L.s, L.x, L.y);
    letterPaths().forEach(function (p, i) {
      c.fillStyle = 'rgb(255,0,' + Math.min(2, i + 1) + ')';
      c.fill(p);
    });
    var img = c.getImageData(0, 0, off.width, off.height).data;
    var at = function (x, y) {
      x = Math.round(x); y = Math.round(y);
      if (x < 0 || y < 0 || x >= off.width || y >= off.height) return 0;
      var i = (y * off.width + x) * 4;
      return img[i + 3] > 140 ? img[i + 2] : 0;
    };

    var add = function (x, y, id, kind) {
      S.pts.push({
        hx: x, hy: y, x: x, y: y, id: id, kind: kind,
        ph1: rand() * 6.283, ph2: rand() * 6.283, amp: 0.4 + rand() * 0.6,
        sx: rand() * S.w, sy: rand() * S.h,
        delay: ((x - L.x) / Math.max(1, L.w)) * 0.4 + rand() * 0.35
      });
    };

    var osp = sp * Math.max(0.3, m.outline_spacing), ohash = {};
    var nearOutline = function (x, y, d) {
      var gx = Math.floor(x / osp), gy = Math.floor(y / osp), r = Math.ceil(d / osp);
      for (var ox = -r; ox <= r; ox++) for (var oy = -r; oy <= r; oy++) {
        var list = ohash[(gx + ox) + ',' + (gy + oy)];
        if (!list) continue;
        for (var k = 0; k < list.length; k++) if (Math.hypot(list[k][0] - x, list[k][1] - y) < d) return true;
      }
      return false;
    };

    var bx0 = Math.max(1, Math.floor(L.x) - 1), bx1 = Math.min(off.width - 2, Math.ceil(L.x + L.w) + 1);
    var by0 = Math.max(1, Math.floor(L.y) - 1), by1 = Math.min(off.height - 2, Math.ceil(L.y + L.h) + 1);
    if (m.outline !== 'none') {
      for (var py = by0; py <= by1; py++) {
        for (var px = bx0; px <= bx1; px++) {
          var pid = at(px, py);
          if (!pid) continue;
          if (at(px + 1, py) && at(px - 1, py) && at(px, py + 1) && at(px, py - 1)) continue;
          if (nearOutline(px, py, osp)) continue;
          add(px, py, pid, 1);
          var ok = Math.floor(px / osp) + ',' + Math.floor(py / osp);
          (ohash[ok] = ohash[ok] || []).push([px, py]);
        }
      }
    }

    if (m.fill !== false) {
      var gap = m.outline !== 'none' ? sp * 0.7 : 0;
      var y0 = Math.max(0, L.y - sp), y1 = Math.min(S.h, L.y + L.h + sp);
      var x0 = Math.max(0, L.x - sp), x1 = Math.min(S.w, L.x + L.w + sp);
      for (var y = y0, row = 0; y < y1; y += sp * (m.hex ? 0.866 : 1), row++) {
        var shift = m.hex && row % 2 ? sp / 2 : 0;
        for (var x = x0 + shift; x < x1; x += sp) {
          var id = at(x, y);
          if (!id || (gap && nearOutline(x, y, gap))) continue;
          add(x, y, id, 0);
        }
      }
    }

    var maxD = m.link_distance * sp, cell = Math.max(4, maxD), hash = {};
    S.pts.forEach(function (p, i) {
      var k = Math.floor(p.hx / cell) + ',' + Math.floor(p.hy / cell);
      (hash[k] = hash[k] || []).push(i);
    });
    S.pts.forEach(function (p, i) {
      var gx = Math.floor(p.hx / cell), gy = Math.floor(p.hy / cell);
      for (var dx = -1; dx <= 1; dx++) for (var dy = -1; dy <= 1; dy++) {
        (hash[(gx + dx) + ',' + (gy + dy)] || []).forEach(function (j) {
          if (j <= i) return;
          var q = S.pts[j];
          if (Math.hypot(p.hx - q.hx, p.hy - q.hy) <= maxD) S.links.push({ a: i, b: j, r: rand() });
        });
      }
    });

    S.cell = Math.max(20, m.dust_link_distance);
    S.outlineHash = {};
    S.pts.forEach(function (p, i) {
      if (p.kind !== 1) return;
      var k = Math.floor(p.hx / S.cell) + ',' + Math.floor(p.hy / S.cell);
      (S.outlineHash[k] = S.outlineHash[k] || []).push(i);
    });

    S.dust = [];
    var n = S.fit ? Math.round(S.fit.dust) : Math.round(m.dust * Math.min(2, (S.w * S.h) / (1440 * 900)));
    for (var d = 0; d < n; d++) {
      var ang = rand() * 6.283, sp2 = (0.15 + rand() * 0.35) * m.dust_speed;
      S.dust.push({ x: rand() * S.w, y: rand() * S.h, vx: Math.cos(ang) * sp2, vy: Math.sin(ang) * sp2, r: 0.6 + rand() * 1.2 });
    }

    S.start = performance.now();
    S.introDur = intro && m.intro !== 'none' && !REDUCED_MOTION ? m.intro_duration * 1000 : 0;
  }

  function frame(now) {
    S.raf = 0;
    if (!S.on || !S.visible) return;
    var m = S.m, ctx = S.ctx, t = (now - S.start) / 1000;
    S.boost = lightBoost(S.cfg);
    var pal = activePalette(S.cfg);
    var colB = m.follow_accent ? pal.accent : m.dot_color;
    var colC = m.two_tone ? (m.follow_accent ? pal.accent2 : m.outline_color) : colB;
    var lineC = m.follow_accent ? pal.accent2 : m.outline_color;
    var still = REDUCED_MOTION;

    ctx.setTransform(S.dpr, 0, 0, S.dpr, 0, 0);
    ctx.clearRect(0, 0, S.w, S.h);

    var mx = S.mouse.x, my = S.mouse.y, mOn = S.mouse.on && m.mouse !== 'none';
    var R = m.mouse_radius, introDone = !S.introDur || now - S.start > S.introDur * 1.8;

    var sweepX = -1e9, L = S.box2;
    if (m.sweep && !still && introDone) {
      var period = Math.max(2, m.sweep_every), ph = (t % period) / period;
      sweepX = L.x - L.h + ph * 1.8 * (L.w + L.h * 2);
    }

    for (var i = 0; i < S.pts.length; i++) {
      var p = S.pts[i], x = p.hx, y = p.hy;
      if (!still) {
        x += Math.sin(t * m.drift_speed + p.ph1) * m.drift * p.amp;
        y += Math.cos(t * m.drift_speed * 0.8 + p.ph2) * m.drift * p.amp;
      }
      p.a = 1;
      if (!introDone) {
        var k = Math.max(0, Math.min(1, ((now - S.start) / S.introDur - p.delay) / 0.8));
        var e = ease(k);
        if (m.intro === 'assemble') { x = p.sx + (x - p.sx) * e; y = p.sy + (y - p.sy) * e; }
        else if (m.intro === 'implode') {
          var cx = L.x + L.w / 2, cy = L.y + L.h / 2;
          x = cx + (x - cx) * (1 + (1 - e) * 2.2); y = cy + (y - cy) * (1 + (1 - e) * 2.2);
        }
        else if (m.intro === 'rise') y += (1 - e) * 70;
        p.a = e;
      }
      if (mOn && (m.mouse === 'repulse' || m.mouse === 'attract')) {
        var dx = x - mx, dy = y - my, d = Math.hypot(dx, dy);
        if (d < R && d > 0.01) {
          var f = Math.pow(1 - d / R, 2) * m.mouse_strength * R * 0.35 * (m.mouse === 'attract' ? -1 : 1);
          x += dx / d * f; y += dy / d * f;
        }
      }
      p.x = x; p.y = y;
      p.near = mOn ? Math.max(0, 1 - Math.hypot(x - mx, y - my) / R) : 0;
      var sd = Math.abs((p.hx + (p.hy - L.y) * 0.5) - sweepX);
      p.sw = sd < m.sweep_width ? 1 - sd / m.sweep_width : 0;
    }

    if (S.dust.length) drawDust(ctx, still, mx, my, mOn, colB, lineC, introDone);

    ctx.lineWidth = m.link_width * S.dscale;
    if (m.links !== 'none' && m.link_opacity > 0) {
      ctx.strokeStyle = rgba(colB, m.link_opacity);
      ctx.beginPath();
      for (i = 0; i < S.links.length; i++) {
        var l = S.links[i];
        if (m.links === 'constellation' && l.r > m.link_share) continue;
        var A = S.pts[l.a], B = S.pts[l.b];
        if (A.a < 0.98 || B.a < 0.98) continue;
        ctx.moveTo(A.x, A.y); ctx.lineTo(B.x, B.y);
      }
      ctx.stroke();
    }
    if (mOn && m.mouse_links > 0) {
      for (i = 0; i < S.links.length; i++) {
        var L2 = S.links[i], P = S.pts[L2.a], Q = S.pts[L2.b], nn = Math.min(P.near, Q.near);
        if (nn <= 0) continue;
        ctx.strokeStyle = rgba(lineC, nn * m.mouse_links);
        ctx.beginPath(); ctx.moveTo(P.x, P.y); ctx.lineTo(Q.x, Q.y); ctx.stroke();
      }
    }

    var size = m.dot_size * S.dscale, osize = size * m.outline_size, square = m.dot_shape === 'square';
    var batch = function (filter, color, alpha, s, extra) {
      ctx.fillStyle = rgba(color, alpha);
      ctx.beginPath();
      for (var j = 0; j < S.pts.length; j++) {
        var d = S.pts[j];
        if (!filter(d)) continue;
        var r = s * (0.4 + 0.6 * d.a) * (1 + d.near * (m.mouse === 'bubble' ? 1.8 : 0.5)) * (extra ? 1 + d.sw * 0.6 : 1);
        if (square) ctx.rect(d.x - r, d.y - r, r * 2, r * 2);
        else { ctx.moveTo(d.x + r, d.y); ctx.arc(d.x, d.y, r, 0, 6.283); }
      }
      ctx.fill();
    };
    batch(function (d) { return d.kind === 0 && d.id === 1; }, colB, m.dot_opacity * 0.75, size);
    batch(function (d) { return d.kind === 0 && d.id === 2; }, colC, m.dot_opacity * 0.75, size);
    batch(function (d) { return d.kind === 1 && d.id === 1; }, m.two_tone ? colB : lineC, m.outline_opacity, osize);
    batch(function (d) { return d.kind === 1 && d.id === 2; }, m.two_tone ? colC : lineC, m.outline_opacity, osize);
    if (m.sweep) batch(function (d) { return d.sw > 0.05; }, lineC, m.sweep_strength, Math.max(size, osize) * 1.1, true);

    if (mOn && m.mouse === 'grab' && m.grab_lines > 0) {
      var near = [];
      for (i = 0; i < S.pts.length; i++) if (S.pts[i].near > 0.25) near.push(S.pts[i]);
      near.sort(function (a, b) { return b.near - a.near; });
      ctx.lineWidth = 0.8;
      near.slice(0, m.grab_lines).forEach(function (g) {
        ctx.strokeStyle = rgba(lineC, g.near * 0.7);
        ctx.beginPath(); ctx.moveTo(mx, my); ctx.lineTo(g.x, g.y); ctx.stroke();
      });
    }

    S.raf = requestAnimationFrame(frame);
  }

  function drawDust(ctx, still, mx, my, mOn, col, lineC, introDone) {
    var m = S.m, D = S.dust, maxD = m.dust_link_distance, i, j;
    for (i = 0; i < D.length; i++) {
      var q = D[i];
      if (!still) {
        q.x += q.vx; q.y += q.vy;
        if (q.x < -20) q.x = S.w + 20; else if (q.x > S.w + 20) q.x = -20;
        if (q.y < -20) q.y = S.h + 20; else if (q.y > S.h + 20) q.y = -20;
      }
      if (mOn && m.mouse !== 'none') {
        var dx = q.x - mx, dy = q.y - my, d = Math.hypot(dx, dy);
        if (d < m.mouse_radius && d > 0.01) { q.x += dx / d * 0.8; q.y += dy / d * 0.8; }
      }
    }
    if (m.dust_links) {
      ctx.lineWidth = 0.6;
      for (i = 0; i < D.length; i++) for (j = i + 1; j < D.length; j++) {
        var a = D[i], b = D[j], dd = Math.hypot(a.x - b.x, a.y - b.y);
        if (dd > maxD) continue;
        ctx.strokeStyle = rgba(col, m.dust_opacity * 0.5 * (1 - dd / maxD));
        ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
      }
      if (introDone) {
        for (i = 0; i < D.length; i++) {
          var p = D[i], gx = Math.floor(p.x / S.cell), gy = Math.floor(p.y / S.cell), best = null, bd = maxD;
          for (var ox = -1; ox <= 1; ox++) for (var oy = -1; oy <= 1; oy++) {
            (S.outlineHash[(gx + ox) + ',' + (gy + oy)] || []).forEach(function (k) {
              var o = S.pts[k], d2 = Math.hypot(o.x - p.x, o.y - p.y);
              if (d2 < bd) { bd = d2; best = o; }
            });
          }
          if (!best) continue;
          ctx.strokeStyle = rgba(lineC, m.dust_opacity * 0.8 * (1 - bd / maxD));
          ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(best.x, best.y); ctx.stroke();
        }
      }
    }
    ctx.fillStyle = rgba(col, m.dust_opacity);
    ctx.beginPath();
    for (i = 0; i < D.length; i++) { ctx.moveTo(D[i].x + D[i].r, D[i].y); ctx.arc(D[i].x, D[i].y, D[i].r, 0, 6.283); }
    ctx.fill();
  }

  function size() {
    S.dpr = Math.min(2, window.devicePixelRatio || 1);
    S.w = S.box.clientWidth || window.innerWidth;
    S.h = S.box.clientHeight || window.innerHeight;
    S.canvas.width = S.w * S.dpr;
    S.canvas.height = S.h * S.dpr;
    S.canvas.style.width = S.w + 'px';
    S.canvas.style.height = S.h + 'px';
  }

  function kick() {
    if (S.on && S.visible && !S.raf) S.raf = requestAnimationFrame(frame);
  }

  function onMove(ev) {
    if (!S.on || !S.box) return;
    var r = S.box.getBoundingClientRect();
    S.mouse.x = ev.clientX - r.left; S.mouse.y = ev.clientY - r.top; S.mouse.on = true;
  }
  function onLeave() { S.mouse.on = false; }
  function onResize() {
    clearTimeout(S.rt);
    S.rt = setTimeout(function () {
      if (!S.on) return;
      size();
      if (!S.w || !S.h) return;
      build(S.introLater); S.introLater = false; kick();
    }, 150);
  }
  var listening = false;

  function start(box, cfg, opts) {
    stop();
    S.on = true; S.box = box; S.cfg = cfg; S.m = cfg.logo_fx; S.visible = true;
    S.fit = (opts && opts.emblem) || null;
    S.canvas = document.createElement('canvas');
    S.canvas.className = 'logo-canvas';
    box.appendChild(S.canvas);
    S.ctx = S.canvas.getContext('2d');
    if (!listening) {
      listening = true;
      window.addEventListener('resize', onResize);
      window.addEventListener('pointermove', onMove, { passive: true });
      document.addEventListener('pointerleave', onLeave);
      window.addEventListener('blur', onLeave);
    }
    size();
    if (!S.w || !S.h) { S.introLater = !!(opts && opts.intro); return; }
    build(!!(opts && opts.intro));
    kick();
  }

  function stop() {
    S.on = false;
    if (S.raf) cancelAnimationFrame(S.raf);
    S.raf = 0;
    if (S.canvas && S.canvas.parentNode) S.canvas.parentNode.removeChild(S.canvas);
    S.canvas = null;
  }

  function setVisible(v) {
    S.visible = !!v;
    if (S.visible) kick();
  }

  return { start: start, stop: stop, setVisible: setVisible, running: function () { return S.on; } };
}

var LogoParticles = makeLogoParticles();
LogoParticles.create = makeLogoParticles;
