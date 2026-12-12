var WorldMap = (function () {

  var S = {
    on: false, box: null, canvas: null, ctx: null, cfg: null, m: null,
    w: 0, h: 0, dpr: 1, raf: 0, visible: true,
    pts: [], links: [], byCountry: {},
    routes: [], hub: null,
    mouse: { x: -9999, y: -9999, on: false },
    start: 0, introDur: 0, hoverId: 0, spacing: 10,
    selectId: 0,
    glow: {},
    cam: { z: 1, x: 0, y: 0 }
  };

  var GRID = null;

  function decodeGrid() {
    if (GRID || typeof WORLD_DATA === 'undefined') return;
    var D = WORLD_DATA;
    GRID = new Uint8Array(D.cols * D.rows);
    D.grid.forEach(function (row, r) {
      var c = 0;
      row.split(' ').forEach(function (run) {
        var p = run.split('.'), id = parseInt(p[0], 36), n = parseInt(p[1], 36);
        if (id) GRID.fill(id, r * D.cols + c, r * D.cols + c + n);
        c += n;
      });
    });
  }

  function idAt(r, c) {
    var D = WORLD_DATA;
    if (r < 0 || r >= D.rows) return 0;
    c = ((c % D.cols) + D.cols) % D.cols;
    return GRID[r * D.cols + c];
  }

  var BOOST = 1;

  function rgba(hex, a) {
    if (!/^#[0-9a-f]{6}$/i.test(hex || '')) hex = '#ffffff';
    return 'rgba(' + parseInt(hex.slice(1, 3), 16) + ',' + parseInt(hex.slice(3, 5), 16) + ',' + parseInt(hex.slice(5, 7), 16) + ',' + Math.max(0, Math.min(1, a * BOOST)) + ')';
  }

  function rng(seed) {
    return function () {
      seed = (seed * 1664525 + 1013904223) >>> 0;
      return seed / 4294967296;
    };
  }

  function layout() {
    var D = WORLD_DATA, m = S.m;
    var fit = document.body.classList.contains('compact');
    var ratio = 360 / (D.rows * D.res), edge = fit ? 12 : 0;          // width : height of the world, free rim
    var most = fit ? Math.min(S.w - 2 * edge, (S.h - 2 * edge) * ratio) : 0;
    var mapW = fit ? Math.min(most * m.scale, most) : Math.max(S.w, S.h * 1.5) * m.scale;
    var degPx = mapW / 360;
    var mapH = (D.rows * D.res) * degPx;
    var x0 = S.w * (0.5 + m.offset_x) - mapW / 2, y0 = S.h * (0.5 + m.offset_y) - mapH / 2;
    if (fit) {                  // the offsets move the map only within the free room of its box
      x0 = Math.max(edge, Math.min(x0, S.w - edge - mapW));
      y0 = Math.max(edge, Math.min(y0, S.h - edge - mapH));
    }
    return { degPx: degPx, x0: x0, y0: y0 };
  }

  function project(L, lon, lat) {
    var D = WORLD_DATA;
    return { x: L.x0 + (lon - D.lon0) * L.degPx, y: L.y0 + (D.lat0 - lat) * L.degPx };
  }

  function build(intro) {
    var D = WORLD_DATA, m = S.m, L = layout();
    var step = Math.max(1, Math.round(m.density / D.res));
    var rand = rng(7);
    S.spacing = step * D.res * L.degPx;
    S.pts = []; S.links = []; S.byCountry = {};

    var hubAt = m.routes && m.routes.hub ? project(L, Number(m.routes.hub.lon) || 0, Number(m.routes.hub.lat) || 0) : { x: S.w / 2, y: S.h / 2 };
    var reach = Math.max(1, Math.hypot(Math.max(hubAt.x, S.w - hubAt.x), Math.max(hubAt.y, S.h - hubAt.y)));
    S.hubAt = hubAt; S.reach = reach;
    var surf = m.style === 'surface';
    S.surfBuilt = surf;       // the frame follows what was built (settings may change before the restart)
    S.base = null;
    if (!surf) {
    var index = {};
    for (var r = Math.floor(step / 2), row = 0; r < D.rows; r += step, row++) {
      var shift = m.hex && row % 2 ? Math.floor(step / 2) : 0;
      for (var c = Math.floor(step / 2) + shift, col = 0; c < D.cols; c += step, col++) {
        var id = idAt(r, c);
        if (!id) continue;
        var lon = D.lon0 + (c + 0.5) * D.res, lat = D.lat0 - (r + 0.5) * D.res;
        var home = project(L, lon, lat);
        if (home.x < -40 || home.x > S.w + 40 || home.y < -40 || home.y > S.h + 40) continue;

        var kind = 0;
        [[0, step], [0, -step], [step, 0], [-step, 0]].forEach(function (d) {
          var n = idAt(r + d[0], c + d[1]);
          if (!n) kind = Math.max(kind, 1);
          else if (n !== id) kind = 2;
        });

        var p = {
          hx: home.x, hy: home.y, x: home.x, y: home.y,
          id: id, kind: kind,
          ph1: rand() * 6.283, ph2: rand() * 6.283, amp: 0.4 + rand() * 0.6,
          sx: rand() * S.w, sy: rand() * S.h,
          delay: (home.x / Math.max(1, S.w)) * 0.45 + rand() * 0.35
        };
        var hd = Math.hypot(home.x - hubAt.x, home.y - hubAt.y);
        if (m.intro === 'ripple' || m.intro === 'burst') p.delay = Math.min(0.9, hd / reach * 0.9) + rand() * 0.04;
        else if (m.intro === 'sweep') p.delay = home.x / Math.max(1, S.w) * 0.9;
        else if (m.intro === 'radar') p.delay = (Math.atan2(home.y - hubAt.y, home.x - hubAt.x) + Math.PI) / 6.283 * 0.9;
        else if (m.intro === 'countries') p.delay = ((id * 7919) % 97) / 97 * 0.8;
        if (m.intro === 'burst') { p.sx = hubAt.x; p.sy = hubAt.y; }
        index[row + ',' + col] = S.pts.length;
        (S.byCountry[id] = S.byCountry[id] || []).push(S.pts.length);
        S.pts.push(p);
      }
    }

    var maxD = m.link_distance * S.spacing, cell = Math.max(4, maxD), hash = {};
    S.pts.forEach(function (p, i) {
      var k = Math.floor(p.hx / cell) + ',' + Math.floor(p.hy / cell);
      (hash[k] = hash[k] || []).push(i);
    });
    S.pts.forEach(function (p, i) {
      var gx = Math.floor(p.hx / cell), gy = Math.floor(p.hy / cell);
      for (var dx = -1; dx <= 1; dx++) for (var dy = -1; dy <= 1; dy++) {
        (hash[(gx + dx) + ',' + (gy + dy)] || []).forEach(function (j) {
          if (j <= i) return;
          var q = S.pts[j], d = Math.hypot(p.hx - q.hx, p.hy - q.hy);
          if (d <= maxD) S.links.push({ a: i, b: j, r: rand() });
        });
      }
    });

    }

    buildRoutes(L);
    if (surf) buildSurface(L);
    buildHeat();
    S.font = getComputedStyle(document.documentElement).getPropertyValue('--font-sans') || 'sans-serif';

    S.start = performance.now();
    S.introDur = intro && m.intro !== 'none' && !REDUCED_MOTION ? m.intro_duration * 1000 : 0;
  }

  function buildSurface(L) {
    var D = WORLD_DATA, cw = D.res * L.degPx;
    S.cw = cw; S.L = L;
    S.runs = {}; S.edges = {}; S.coastE = []; S.borderE = []; S.hl = S.hl || {};
    var edge = function (a, b, x1, y1, x2, y2) {
      if (a === b) return;
      var coast = !a || !b, list = coast ? S.coastE : S.borderE;
      list.push(x1, y1, x2, y2);
      [a, b].forEach(function (id) {
        if (!id) return;
        var e = S.edges[id] || (S.edges[id] = []);
        e.push(x1, y1, x2, y2);
      });
    };
    var at = function (r, c) { return r < 0 || r >= D.rows || c < 0 || c >= D.cols ? 0 : GRID[r * D.cols + c]; };
    for (var r = 0; r < D.rows; r++) {
      var y = L.y0 + r * cw, c = 0;
      while (c < D.cols) {
        var id = GRID[r * D.cols + c];
        if (!id) { c++; continue; }
        var c0 = c;
        while (c < D.cols && GRID[r * D.cols + c] === id) c++;
        var x = L.x0 + c0 * cw;
        if (x + (c - c0) * cw >= -4 && x <= S.w + 4 && y >= -4 && y <= S.h + 4) (S.runs[id] = S.runs[id] || []).push(x, y, (c - c0) * cw, r, c0, c - c0);
      }
      for (c = -1; c < D.cols; c++) {
        var A = at(r, c), B = at(r, c + 1);
        if (A !== B) edge(A, B, L.x0 + (c + 1) * cw, y, L.x0 + (c + 1) * cw, y + cw);
        var Dn = at(r + 1, c + 1), Cu = at(r, c + 1);
        if (c + 1 < D.cols && Cu !== Dn) edge(Cu, Dn, L.x0 + (c + 1) * cw, y + cw, L.x0 + (c + 2) * cw, y + cw);
      }
      if (r === 0) for (c = 0; c < D.cols; c++) { var T = at(0, c); if (T) edge(T, 0, L.x0 + c * cw, y, L.x0 + (c + 1) * cw, y); }
    }
    S.reached = {};
    var mark = function (lon, lat) {
      var rr = Math.floor((D.lat0 - lat) / D.res), cc = Math.floor((lon - D.lon0) / D.res);
      for (var d = 0; d < 4; d++) for (var dr = -d; dr <= d; dr++) for (var dc = -d; dc <= d; dc++) {
        var id = at(rr + dr, cc + dc);
        if (id) { S.reached[id] = 1; return; }
      }
    };
    var R = S.m.routes || {};
    if (R.hub) mark(Number(R.hub.lon) || 0, Number(R.hub.lat) || 0);
    (R.list || []).forEach(function (d) { if (d.on !== false && d.on !== 'off') mark(Number(d.lon) || 0, Number(d.lat) || 0); });
  }

  function shadeOf(sf, id, x, y) {
    var L = S.L, mapW = 360 * L.degPx, mapH = WORLD_DATA.rows * WORLD_DATA.res * L.degPx;
    var depth = Math.max(0, Math.min(1, Number(sf.shade_depth) == null ? 0.5 : Number(sf.shade_depth)));
    if (sf.shade === 'varied') return 1 - depth * (((id * 2654435761) >>> 0) % 1000) / 1000;
    if (sf.shade === 'vertical') return 1 - depth * Math.max(0, Math.min(1, (y - L.y0) / mapH));
    if (sf.shade === 'horizontal') return 1 - depth * Math.max(0, Math.min(1, (x - L.x0) / mapW));
    return 1;
  }

  function fillCountry(g, id, sf, alpha, color, shaded) {
    var runs = S.runs[id]; if (!runs) return;
    var tile = sf.mode === 'tiles', t = Math.max(1, Math.round(Number(sf.tile) || 2)), cw = S.cw;
    var gap = Math.min(0.9, Math.max(0, Number(sf.tile_gap) || 0.2)), round = sf.tile_shape === 'round';
    var last = -1;
    for (var i = 0; i < runs.length; i += 6) {
      var x = runs[i], y = runs[i + 1], w = runs[i + 2], row = runs[i + 3], c0 = runs[i + 4], n = runs[i + 5];
      var a = alpha * (shaded ? shadeOf(sf, id, x + w / 2, y) : 1);
      if (Math.abs(a - last) > 0.004) { g.fillStyle = rgba(color, a); last = a; }
      if (!tile) { // edges computed from the grid index (not by adding sizes), so neighbours share exactly the same pixel edge
        var fx = Math.floor(S.L.x0 + c0 * cw), fy = Math.floor(S.L.y0 + row * cw);
        g.fillRect(fx, fy, Math.floor(S.L.x0 + (c0 + n) * cw) - fx, Math.floor(S.L.y0 + (row + 1) * cw) - fy); continue; }
      if (row % t) continue;
      g.beginPath();
      for (var c = c0 + ((t - c0 % t) % t); c < c0 + n; c += t) {
        var px = S.L.x0 + c * cw + cw * t * gap / 2, py = y + cw * t * gap / 2, sz = cw * t * (1 - gap);
        if (round) { g.moveTo(px + sz, py + sz / 2); g.arc(px + sz / 2, py + sz / 2, sz / 2, 0, 6.283); } else g.rect(px, py, sz, sz);
      }
      g.fill();
    }
  }

  function strokeEdges(g, list, width, color, alpha) {
    if (!list || !list.length || alpha <= 0 || width <= 0) return;
    g.strokeStyle = rgba(color, alpha); g.lineWidth = width; g.lineCap = 'round';
    g.beginPath();
    for (var i = 0; i < list.length; i += 4) { g.moveTo(list[i], list[i + 1]); g.lineTo(list[i + 2], list[i + 3]); }
    g.stroke();
  }

  function paintSurface(col) {
    var sf = S.m.surface || {}, D = WORLD_DATA, L = S.L, g;
    if (!S.base) S.base = document.createElement('canvas');
    S.base.width = Math.round(S.w * S.dpr); S.base.height = Math.round(S.h * S.dpr);
    g = S.base.getContext('2d');
    g.setTransform(S.dpr, 0, 0, S.dpr, 0, 0);
    var mapW = 360 * L.degPx, mapH = D.rows * D.res * L.degPx;

    if (Number(sf.ocean_opacity) > 0) {
      g.fillStyle = rgba(col.ocean, sf.ocean_opacity);
      g.fillRect(L.x0, L.y0, mapW, mapH);
    }
    if (sf.graticule && Number(sf.graticule_opacity) > 0) {
      var st = Number(sf.graticule_step) || 30;
      g.strokeStyle = rgba(col.grat, sf.graticule_opacity); g.lineWidth = Number(sf.graticule_width) || 0.6;
      g.beginPath();
      for (var lon = Math.ceil(D.lon0 / st) * st; lon <= D.lon0 + 360; lon += st) { var gx = L.x0 + (lon - D.lon0) * L.degPx; g.moveTo(gx, L.y0); g.lineTo(gx, L.y0 + mapH); }
      var lat0 = D.lat0 - D.rows * D.res;
      for (var lat = Math.ceil(lat0 / st) * st; lat <= D.lat0; lat += st) { var gy = L.y0 + (D.lat0 - lat) * L.degPx; g.moveTo(L.x0, gy); g.lineTo(L.x0 + mapW, gy); }
      g.stroke();
    }
    var fillA = sf.mode === 'outline' ? 0 : (sf.fill_opacity == null ? 0.35 : Number(sf.fill_opacity));
    var reachA = Number(sf.reached_opacity) || 0;
    Object.keys(S.runs).forEach(function (k) {
      var id = Number(k), reached = reachA > 0 && S.reached[id];
      if (reached) fillCountry(g, id, sf, Math.max(reachA, fillA), col.reached, false);
      else if (fillA > 0) fillCountry(g, id, sf, fillA, (S.ccMap && S.ccMap[id]) || col.fill, true);
    });
    var bw = Number(sf.border_width); if (isNaN(bw)) bw = 0.8;
    var cwid = Number(sf.coast_width); if (isNaN(cwid)) cwid = 1;
    if (sf.mode !== 'tiles') {
      strokeEdges(g, S.borderE, bw, col.border, sf.border_opacity == null ? 0.7 : Number(sf.border_opacity));
      strokeEdges(g, S.coastE, cwid, col.coast, sf.coast_opacity == null ? 0.9 : Number(sf.coast_opacity));
    }
  }

  function drawSurface(ctx, now, col, introDone, mOn, mx, my) {
    var sf = S.m.surface || {}, D = WORLD_DATA;
    var key = [S.w, S.h, S.dpr, BOOST, col.fill, col.border, col.coast, col.ocean, col.grat, col.reached, JSON.stringify(sf), JSON.stringify(S.reached), S.ccKey].join('|');
    if (!S.base || S.baseKey !== key) { paintSurface(col); S.baseKey = key; }

    S.hoverId = 0;
    if (mOn && S.m.hover_country) {
      var L = S.L;
      S.hoverId = idAt(Math.floor((my - L.y0) / S.cw), Math.floor((mx - L.x0) / S.cw)) || 0;
    }
    var k = introDone || !S.introDur ? 1 : Math.max(0, Math.min(1, (now - S.start) / (S.introDur * 1.2))), style = S.m.intro;
    ctx.save();
    if (k < 1 && (style === 'ripple' || style === 'sweep' || style === 'radar')) {
      var h = S.hubAt, e = ease(k);
      ctx.beginPath();
      if (style === 'ripple') ctx.arc(h.x, h.y, e * S.reach * 1.05, 0, 6.283);
      else if (style === 'sweep') ctx.rect(0, 0, e * S.w, S.h);
      else { ctx.moveTo(h.x, h.y); ctx.arc(h.x, h.y, S.reach * 1.5, -Math.PI / 2, -Math.PI / 2 + e * 6.283); ctx.closePath(); }
      ctx.clip();
    } else ctx.globalAlpha = style === 'none' ? 1 : ease(k);
    ctx.drawImage(S.base, 0, 0, S.w, S.h);
    ctx.restore();

    var ids = [S.hoverId, S.selectId], fade = sf.hover_fade == null ? 0.18 : Number(sf.hover_fade);
    ids.forEach(function (id) { if (id && !S.hl[id]) S.hl[id] = 0.001; });
    Object.keys(S.hl).forEach(function (k2) {
      var id = Number(k2), on = id === S.hoverId || id === S.selectId, a = S.hl[id];
      a = fade <= 0 ? (on ? 1 : 0) : a + ((on ? 1 : 0) - a) * Math.min(1, fade);
      if (a < 0.01 && !on) { delete S.hl[id]; return; }
      S.hl[id] = a;
      var hoverA = sf.hover_opacity == null ? 0.55 : Number(sf.hover_opacity);
      ctx.save();
      if (Number(sf.hover_glow) > 0) { ctx.shadowColor = rgba(col.hover, a); ctx.shadowBlur = Number(sf.hover_glow); }
      fillCountry(ctx, id, sf.mode === 'tiles' ? sf : { mode: 'fill' }, hoverA * a, col.hover, false);
      strokeEdges(ctx, S.edges[id], Number(sf.hover_border) || 0, col.hover, a);
      ctx.restore();
    });
  }

  function drawLive(ctx, t, surf, col) {
    var Lv = S.m.live || {};
    if (REDUCED_MOTION || !S.hubAt) return;
    t = Math.max(0, t);
    var size = S.m.dot_size || 1.15;

    if (Lv.wave) {
      var sp = Number(Lv.wave_speed) || 0.35, W = Number(Lv.wave_width) || 70, strength = Number(Lv.wave_strength);
      if (isNaN(strength)) strength = 0.8;
      var ring = function (h, ph, reach) {
        var r = ph * reach, fade = Math.pow(1 - ph, 0.7);
        if (surf) {
          for (var q = 1; q <= 5; q++) {
            var wq = W * q / 5;
            ctx.save();
            ctx.beginPath(); ctx.arc(h.x, h.y, r + wq, 0, 6.283); ctx.arc(h.x, h.y, Math.max(0, r - wq), 0, 6.283, true);
            ctx.clip('evenodd');
            ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha = Math.min(1, strength * fade * 0.22);
            ctx.drawImage(S.base, 0, 0, S.w, S.h);
            ctx.restore();
          }
        } else {
          S.pts.forEach(function (p) {
            var k = 1 - Math.abs(Math.hypot(p.x - h.x, p.y - h.y) - r) / W;
            if (k <= 0.02) return;
            ctx.fillStyle = rgba(col.wave, k * strength * fade);
            ctx.beginPath(); ctx.arc(p.x, p.y, size * (1 + k * 1.6), 0, 6.283); ctx.fill();
          });
        }
        ctx.strokeStyle = rgba(col.wave, 0.35 * fade * strength); ctx.lineWidth = 1;
        ctx.beginPath(); ctx.arc(h.x, h.y, r, 0, 6.283); ctx.stroke();
      };
      if (Lv.wave_trigger === 'click') {
        S.waves = (S.waves || []).filter(function (w) { return (t - w.t0) * sp < 1; });
        S.waves.forEach(function (w) { ring(w, (t - w.t0) * sp, w.reach); });
      } else {
        var period = 1 / sp + (Number(Lv.wave_gap) || 2), ph = (t % period) * sp;
        if (ph < 1) ring(S.hubAt, ph, S.reach);
      }
    }

    if (Lv.scan) {
      var ss = Number(Lv.scan_speed) || 0.18, SW = Number(Lv.scan_width) || 80, sstr = Number(Lv.scan_strength);
      if (isNaN(sstr)) sstr = 0.6;
      var vert = Lv.scan_axis !== 'horizontal', span = vert ? S.w : S.h;
      var pos = ((t * ss) % 1.25) * span - SW;
      var at = function (x, y) { return vert ? x : y; };
      if (surf) {
        for (var q2 = 1; q2 <= 5; q2++) {
          var wq2 = SW * q2 / 5;
          ctx.save();
          ctx.beginPath();
          if (vert) ctx.rect(pos - wq2, 0, wq2 * 2, S.h); else ctx.rect(0, pos - wq2, S.w, wq2 * 2);
          ctx.clip();
          ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha = Math.min(1, sstr * 0.2);
          ctx.drawImage(S.base, 0, 0, S.w, S.h);
          ctx.restore();
        }
      } else {
        S.pts.forEach(function (p) {
          var k = 1 - Math.abs(at(p.x, p.y) - pos) / SW;
          if (k <= 0.02) return;
          ctx.fillStyle = rgba(col.scan, k * sstr);
          ctx.beginPath(); ctx.arc(p.x, p.y, size * (1 + k * 1.2), 0, 6.283); ctx.fill();
        });
      }
      ctx.strokeStyle = rgba(col.scan, 0.4 * sstr); ctx.lineWidth = 1;
      ctx.beginPath();
      if (vert) { ctx.moveTo(pos, 0); ctx.lineTo(pos, S.h); } else { ctx.moveTo(0, pos); ctx.lineTo(S.w, pos); }
      ctx.stroke();
    }
  }

  function buildHeat() {
    var H = S.m.heat || {}, D = WORLD_DATA;
    S.heat = [];
    if (!H.enable) return;
    var byName = {};
    D.names.forEach(function (n, id) {
      if (!id) return;
      byName[n.toLowerCase()] = id;
      if (D.iso3 && D.iso3[id]) byName[D.iso3[id].toLowerCase()] = id;
      if (D.iso2 && D.iso2[id]) byName[D.iso2[id].toLowerCase()] = id;
    });
    if (H.mode === 'reached') {
      Object.keys(S.reached || reachedIds()).forEach(function (id) { S.heat.push({ id: Number(id), level: 3 }); });
    } else if (H.mode === 'random') {
      var rand = rng(11), ids = [];
      for (var i = 1; i < D.names.length; i++) if (D.names[i]) ids.push(i);
      for (var n = 0; n < Math.max(1, Number(H.random_count) || 6); n++) S.heat.push({ id: ids[Math.floor(rand() * ids.length)], level: 1 + Math.floor(rand() * 5), jitter: rand() });
    } else {
      (H.list || []).forEach(function (it) {
        var id = byName[String(it.country || '').trim().toLowerCase()];
        if (id) S.heat.push({ id: id, level: Math.max(1, Math.min(5, Number(it.level) || 3)) });
      });
    }
  }

  function reachedIds() {
    var D = WORLD_DATA, R = S.m.routes || {}, out = {};
    var mark = function (lon, lat) {
      var rr = Math.floor((D.lat0 - lat) / D.res), cc = Math.floor((lon - D.lon0) / D.res);
      for (var d = 0; d < 4; d++) for (var dr = -d; dr <= d; dr++) for (var dc = -d; dc <= d; dc++) {
        var id = idAt(rr + dr, cc + dc);
        if (id) { out[id] = 1; return; }
      }
    };
    if (R.hub) mark(Number(R.hub.lon) || 0, Number(R.hub.lat) || 0);
    (R.list || []).forEach(function (d) { if (d.on !== false && d.on !== 'off') mark(Number(d.lon) || 0, Number(d.lat) || 0); });
    return out;
  }

  function drawHeat(ctx, t, surf, col) {
    var H = S.m.heat || {};
    if (!H.enable || !S.heat || !S.heat.length || REDUCED_MOTION) return;
    var sp = Number(H.speed) || 0.6, strength = H.strength == null ? 0.7 : Number(H.strength), spread = H.spread == null ? 0.6 : Number(H.spread);
    var light = typeof SITE !== 'undefined' && SITE.mode === 'light', P = (S.cfg && S.cfg.platform) || {};
    var ramp = (light ? P.colors_light : P.colors) || {}, keys = ['very_low', 'low', 'moderate', 'high', 'critical'];
    var size = S.m.dot_size || 1.15;
    S.heat.forEach(function (h, i) {
      var phase = t * sp * 6.283 + (h.jitter != null ? h.jitter * 6.283 : i * spread);
      var a = Math.pow(0.5 + 0.5 * Math.sin(phase), 1.6) * strength * (0.45 + 0.55 * h.level / 5);
      if (a < 0.02) return;
      var c = H.colors === 'risk' && ramp[keys[h.level - 1]] ? ramp[keys[h.level - 1]] : col.heat;
      if (surf) {
        ctx.save();
        if (Number(S.m.surface && S.m.surface.hover_glow) > 0) { ctx.shadowColor = rgba(c, a); ctx.shadowBlur = 10 * a; }
        fillCountry(ctx, h.id, { mode: S.m.surface && S.m.surface.mode === 'tiles' ? 'tiles' : 'fill', tile: S.m.surface && S.m.surface.tile, tile_gap: S.m.surface && S.m.surface.tile_gap, tile_shape: S.m.surface && S.m.surface.tile_shape }, a * 0.85, c, false);
        strokeEdges(ctx, S.edges[h.id], 1 + a * 1.4, c, a);
        ctx.restore();
      } else {
        (S.byCountry[h.id] || []).forEach(function (pi) {
          var p = S.pts[pi];
          ctx.fillStyle = rgba(c, a);
          ctx.beginPath(); ctx.arc(p.x, p.y, size * (1.2 + a * 1.6), 0, 6.283); ctx.fill();
        });
      }
    });
  }

  function buildRoutes(L) {
    var R = S.m.routes || {}, C = S.m.cities || {};
    S.routes = []; S.hub = null; S.cityList = [];
    if (!(R.enable || C.enable) || !R.hub) return;
    S.hub = project(L, Number(R.hub.lon) || 0, Number(R.hub.lat) || 0);
    S.hub.name = R.hub.name;
    var list = R.list || [], byName = {};
    var num = function (v) { return v === '' || v == null || isNaN(Number(v)) ? null : Number(v); };
    var points = list.map(function (d) { return project(L, Number(d.lon) || 0, Number(d.lat) || 0); });
    list.forEach(function (d, i) { if (d.name) byName[String(d.name).trim().toLowerCase()] = points[i]; });
    if (R.hub.name) byName[String(R.hub.name).trim().toLowerCase()] = S.hub;
    var stagger = num(R.stagger) == null ? 0.37 : num(R.stagger);
    list.forEach(function (d, i) {
      var to = points[i];
      S.cityList.push({ name: d.name, x: to.x, y: to.y, route: null });
      if (d.on === false || d.on === 'off') return;
      var from = d.from ? byName[String(d.from).trim().toLowerCase()] || S.hub : S.hub;
      if (from === to) return;
      var dist = Math.hypot(to.x - from.x, to.y - from.y);
      var lift = num(d.arc) == null ? (R.arc_height == null ? 0.3 : R.arc_height) : num(d.arc);
      var rt = {
        from: from, to: to, name: d.name,
        cx: (from.x + to.x) / 2, cy: (from.y + to.y) / 2 - dist * lift,
        off: i * stagger,
        spd: num(d.speed) > 0 ? num(d.speed) : 1
      };
      S.routes.push(rt);
      S.cityList[i].route = rt;
    });
  }

  function onRoute(rt, u) {
    var a = (1 - u) * (1 - u), b = 2 * (1 - u) * u, c = u * u;
    return { x: a * rt.from.x + b * rt.cx + c * rt.to.x, y: a * rt.from.y + b * rt.cy + c * rt.to.y };
  }

  function lonLat(x, y) {
    var D = WORLD_DATA, L = layout();
    return { lon: (x - L.x0) / L.degPx + D.lon0, lat: D.lat0 - (y - L.y0) / L.degPx };
  }

  var picking = null;
  function pick(done, ignore) {
    if (picking) { document.removeEventListener('click', picking.click, true); document.removeEventListener('keydown', picking.key, true); if (S.box) S.box.classList.remove('picking'); picking = null; }
    if (!done || !S.on || !S.box) return !!done && false;
    var stop = function () { pick(null); };
    picking = {
      click: function (ev) {
        var q = local(ev.clientX, ev.clientY);
        if (!q.inside || (ignore && ignore(ev.target))) return;
        ev.preventDefault(); ev.stopPropagation();
        var at = lonLat(q.x, q.y);
        stop();
        done(Math.round(at.lon * 100) / 100, Math.round(at.lat * 100) / 100);
      },
      key: function (ev) { if (ev.key === 'Escape') { ev.stopPropagation(); stop(); } }
    };
    document.addEventListener('click', picking.click, true);
    document.addEventListener('keydown', picking.key, true);
    S.box.classList.add('picking');
    return true;
  }

  var CC_PALETTES = {
    'Muted':  ['#5b8fb9', '#c98b5a', '#7aa874', '#b8667a', '#8d7ab8', '#c4b05c', '#5fa6a0', '#a07a62'],
    'Pastel': ['#9ec5e8', '#f0b99a', '#a9d8a4', '#e8a9bd', '#c3b3e6', '#ece09a', '#9fd9d2', '#d9bfa6'],
    'Warm':   ['#e0703a', '#d9a441', '#c4452e', '#e8895a', '#b8793a', '#f0c070', '#a8452a', '#d98c6a'],
    'Cool':   ['#3d82b4', '#5fa8d8', '#2f9c8c', '#7a8cd8', '#4a67a8', '#6fd3e8', '#2f7fc0', '#8aa6c9'],
    'Earth':  ['#8a6a3a', '#6f8a52', '#a8825a', '#5f7a6a', '#b09a6a', '#7a6a52', '#9a7a4a', '#6a8a7a']
  };

  function hexToHsl(hex) {
    var n = parseInt(hex.slice(1), 16), r = (n >> 16 & 255) / 255, g = (n >> 8 & 255) / 255, b = (n & 255) / 255;
    var mx = Math.max(r, g, b), mn = Math.min(r, g, b), l = (mx + mn) / 2, h = 0, sat = 0, d = mx - mn;
    if (d) {
      sat = l > 0.5 ? d / (2 - mx - mn) : d / (mx + mn);
      h = mx === r ? (g - b) / d + (g < b ? 6 : 0) : mx === g ? (b - r) / d + 2 : (r - g) / d + 4;
      h *= 60;
    }
    return [h, sat, l];
  }
  function hslToHex(h, sat, l) {
    h = ((h % 360) + 360) % 360;
    var a = sat * Math.min(l, 1 - l);
    var f = function (k) { var q = (k + h / 30) % 12; return Math.round(255 * (l - a * Math.max(-1, Math.min(q - 3, 9 - q, 1)))); };
    return '#' + [f(0), f(8), f(4)].map(function (v) { return (v < 16 ? '0' : '') + v.toString(16); }).join('');
  }

  function neighbours() {
    if (S.adj) return S.adj;
    var D = WORLD_DATA, adj = {};
    var link = function (a, b) { if (a && b && a !== b) { (adj[a] = adj[a] || {})[b] = 1; (adj[b] = adj[b] || {})[a] = 1; } };
    for (var r = 0; r < D.rows - 1; r += 1) for (var c = 0; c < D.cols - 1; c += 1) {
      var a = idAt(r, c);
      if (!a) continue;
      link(a, idAt(r, c + 1)); link(a, idAt(r + 1, c));
    }
    return (S.adj = adj);
  }

  function countryColorMap(pal) {
    var cc = S.m.country_colors || {};
    if (!cc.enable) return null;
    var D = WORLD_DATA, out = {};
    if (cc.mode === 'list') {
      if (!S.byName) {
        S.byName = {};
        D.names.forEach(function (n, id) {
          if (!id) return;
          S.byName[n.toLowerCase()] = id;
          if (D.iso3 && D.iso3[id]) S.byName[D.iso3[id].toLowerCase()] = id;
          if (D.iso2 && D.iso2[id]) S.byName[D.iso2[id].toLowerCase()] = id;
        });
      }
      (cc.list || []).forEach(function (it) {
        var id = S.byName[String(it.country || '').trim().toLowerCase()];
        if (id && /^#[0-9a-f]{6}$/i.test(it.color || '')) out[id] = it.color;
      });
      return out;
    }
    var colors = CC_PALETTES[cc.palette];
    if (!colors) {   // "Theme": the accent and shifted hues of it
      var h = hexToHsl(pal.accent);
      colors = [0, 28, -28, 56, -56, 90, -90, 150].map(function (d) { return hslToHex(h[0] + d, Math.max(0.35, h[1]), h[2]); });
    }
    var bgl = hexToHsl(pal.background)[2];
    if (bgl > 0.55) colors = colors.map(function (c) { var q = hexToHsl(c); return hslToHex(q[0], Math.max(q[1], 0.5), Math.min(q[2], 0.42)); });
    var adj = neighbours(), ids = [];
    for (var i = 1; i < D.names.length; i++) if (D.names[i]) ids.push(i);
    var used = {};
    ids.forEach(function (id) {
      var taken = {};
      Object.keys(adj[id] || {}).forEach(function (n) { if (used[n] != null) taken[used[n]] = 1; });
      var k = (id * 7) % colors.length, tries = 0;
      while (taken[k] && tries++ < colors.length) k = (k + 1) % colors.length;
      used[id] = k; out[id] = colors[k];
    });
    return out;
  }

  var ease = function (t) { return 1 - Math.pow(1 - t, 3); };

  function frame(now) {
    S.raf = 0;
    if (!S.on || !S.visible) return;
    var m = S.m, ctx = S.ctx, t = Math.max(0, (now - S.start) / 1000);
    var pal = activePalette(S.cfg);
    BOOST = lightBoost(S.cfg);
    var dotC = m.follow_accent ? pal.accent : m.dot_color;
    var borderC = m.follow_accent ? pal.accent2 : m.border_color;
    var routeC = m.follow_accent ? pal.accent2 : m.route_color;
    var OC = m.colors || {};
    if (typeof SITE !== 'undefined' && SITE.mode === 'light' && m.colors_light) {
      var CL = m.colors_light; OC = Object.assign({}, OC);
      Object.keys(CL).forEach(function (k) { if (CL[k]) OC[k] = CL[k]; });
    }
    var src = function (v) { return v === '@accent' ? pal.accent : v === '@accent2' ? pal.accent2 : v === '@text' ? pal.text : v; };
    var oc = function (k, d) { var v = src(OC[k]); return /^#[0-9a-f]{6}$/i.test(v || '') ? v : d; };
    var hoverC = oc('hover', borderC);
    dotC = oc('dots', dotC); borderC = oc('borders', borderC);
    var linkC = oc('links', dotC);
    var surf = !!S.surfBuilt;
    S.col = { wave: oc('wave', routeC), scan: oc('scan', routeC), heat: oc('heat', routeC), routes: oc('routes', routeC), sparks: oc('sparks', oc('routes', routeC)), hub: oc('hub', oc('routes', routeC)),
              names: oc('city_names', routeC), cdots: oc('city_dots', oc('city_names', routeC)), label: oc('country_label', hoverC),
              fill: oc('fill', dotC), ocean: oc('ocean', dotC), grat: oc('graticule', dotC), coast: oc('coast', borderC), reached: oc('reached', oc('routes', routeC)), hover: hoverC, border: borderC };
    var ccKey = JSON.stringify(m.country_colors || {}) + '|' + pal.accent + pal.background;
    if (S.ccKey !== ccKey) { S.ccKey = ccKey; S.ccMap = countryColorMap(pal); }
    var still = REDUCED_MOTION;

    ctx.setTransform(S.dpr, 0, 0, S.dpr, 0, 0);
    ctx.clearRect(0, 0, S.w, S.h);
    if (typeof MapScenes !== 'undefined') {
      S.cam = MapScenes.camera(S.w, S.h, S.hub, S.cfg, still, S.cityList);
      ctx.translate(S.w / 2 - S.cam.x * S.cam.z, S.h / 2 - S.cam.y * S.cam.z);
      ctx.scale(S.cam.z, S.cam.z);
    }

    var mx = S.mouse.x, my = S.mouse.y, mOn = S.mouse.on && m.mouse !== 'none';
    var R = m.mouse_radius, introDone = !S.introDur || now - S.start > S.introDur * 1.8;

    if (surf) drawSurface(ctx, now, S.col, introDone, S.mouse.on, mx, my);
    if (!surf) {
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
        if (m.intro === 'assemble' || m.intro === 'burst') { x = p.sx + (x - p.sx) * e; y = p.sy + (y - p.sy) * e; }
        else if (m.intro === 'rise') y += (1 - e) * 60;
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
    }

    S.hoverId = 0;
    if (S.mouse.on && m.hover_country) {      // works also with the pointer effect "none"
      var best = S.spacing * 1.6;
      for (i = 0; i < S.pts.length; i++) {
        var hp = S.pts[i], hd = Math.hypot(hp.x - mx, hp.y - my);
        if (hd < best) { best = hd; S.hoverId = hp.id; }
      }
    }

    ctx.lineWidth = m.link_width;
    if (m.links !== 'none' && m.link_opacity > 0) {
      ctx.strokeStyle = rgba(linkC, m.link_opacity);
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
        ctx.strokeStyle = rgba(hoverC, nn * m.mouse_links);
        ctx.beginPath(); ctx.moveTo(P.x, P.y); ctx.lineTo(Q.x, Q.y); ctx.stroke();
      }
    }

    var size = m.dot_size / Math.pow(S.cam.z, 0.6);   // zoomed in, dots grow only a little
    var batch = function (filter, color, alpha, s) {
      ctx.fillStyle = rgba(color, alpha);
      ctx.beginPath();
      for (var j = 0; j < S.pts.length; j++) {
        var d = S.pts[j];
        if (!filter(d)) continue;
        var r = s * (0.4 + 0.6 * d.a) * (1 + d.near * (m.mouse === 'bubble' ? 1.8 : 0.6));
        ctx.moveTo(d.x + r, d.y);
        ctx.arc(d.x, d.y, r, 0, 6.283);
      }
      ctx.fill();
    };
    var ccm = S.ccMap;   // own color per country (null = off)
    if (ccm) {
      var seen = {};
      Object.keys(ccm).forEach(function (id) { seen[ccm[id]] = 1; });
      Object.keys(seen).forEach(function (hex) {
        var own = function (d) { return ccm[d.id] === hex; };
        batch(function (d) { return d.kind === 0 && own(d); }, hex, m.dot_opacity * 0.75, size);
        batch(function (d) { return d.kind === 1 && own(d); }, hex, m.dot_opacity, size);
        batch(function (d) { return d.kind === 2 && own(d); }, hex, m.borders ? m.border_opacity : m.dot_opacity, size * (m.borders ? 1.15 : 1));
      });
    }
    var plain = function (d) { return !(ccm && ccm[d.id]); };
    batch(function (d) { return d.kind === 0 && plain(d); }, dotC, m.dot_opacity * 0.75, size);
    batch(function (d) { return d.kind === 1 && plain(d); }, dotC, m.dot_opacity, size);
    if (m.borders) batch(function (d) { return d.kind === 2 && plain(d); }, borderC, m.border_opacity, size * 1.15);
    else batch(function (d) { return d.kind === 2 && plain(d); }, dotC, m.dot_opacity, size);
    [S.hoverId, S.selectId].forEach(function (id) { if (id && !S.glow[id]) S.glow[id] = 0.001; });
    Object.keys(S.glow).forEach(function (key) {
      var id = Number(key), on = id === S.hoverId || id === S.selectId, a = S.glow[key];
      a = still ? (on ? 1 : 0) : a + ((on ? 1 : 0) - a) * 0.16;
      if (a < 0.02 && !on) { delete S.glow[key]; return; }
      S.glow[key] = a;
      batch(function (d) { return d.id === id; }, hoverC, a / BOOST, size * (1 + 0.25 * a));
    });

    if (mOn && m.mouse === 'grab' && m.grab_lines > 0) {
      var near = [];
      for (i = 0; i < S.pts.length; i++) if (S.pts[i].near > 0.25) near.push(S.pts[i]);
      near.sort(function (a, b) { return b.near - a.near; });
      near.slice(0, m.grab_lines).forEach(function (g) {
        ctx.strokeStyle = rgba(hoverC, g.near * 0.7);
        ctx.beginPath(); ctx.moveTo(mx, my); ctx.lineTo(g.x, g.y); ctx.stroke();
      });
    }

    }

    if (introDone) { drawHeat(ctx, t, surf, S.col); drawLive(ctx, t, surf, S.col); }

    if (S.hub && introDone && typeof MapScenes !== 'undefined') {
      MapScenes.draw(ctx, {
        w: S.w, h: S.h, z: S.cam.z, hub: S.hub, routes: S.routes, cities: [S.hub].concat(S.cityList), points: S.pts,
        onRoute: onRoute, rgba: rgba, cfg: S.cfg, still: still,
        col: { sweep: S.col.names, line: S.col.routes }
      });
    }

    if (S.hub && introDone) {
      if (m.routes.enable) drawRoutes(ctx, t, S.col.routes, still);
      drawCities(ctx, t, S.col.names, still);
    }

    if (S.hoverId && m.country_label && WORLD_DATA.names[S.hoverId]) {
      var label = WORLD_DATA.names[S.hoverId];
      ctx.font = '600 11px ' + S.font;
      var tw = ctx.measureText(label.toUpperCase()).width;
      var lx = Math.min(mx + 16, S.w - tw - 22), ly = my - 18;
      if (S.cam.z > 1.01) lx = mx + 16;   // zoomed: the map edge is not the box edge
      ctx.fillStyle = rgba(pal.surface, 0.85);
      ctx.strokeStyle = rgba(S.col.label, 0.45);
      ctx.beginPath(); ctx.rect(lx - 8, ly - 13, tw + 16, 22); ctx.fill(); ctx.stroke();
      ctx.fillStyle = rgba(S.col.label, 1);
      ctx.fillText(label.toUpperCase(), lx, ly + 2);
    }

    S.raf = requestAnimationFrame(frame);
  }

  function drawRoutes(ctx, t, color, still) {
    var R = S.m.routes, alpha = R.opacity;
    var dash = R.line_style === 'solid' ? [] : R.line_style === 'dotted' ? [1, 5] : [3, 5];
    var flow = R.flow == null ? 1 : Number(R.flow) || 0;
    var len = Math.max(2, Math.round(Number(R.spark_len) || 14)), size = Number(R.spark_size) || 2.2;
    ctx.lineWidth = Number(R.line_width) || 1;
    ctx.lineCap = R.line_style === 'dotted' ? 'round' : 'butt';

    var td = Math.max(0, t - (S.introDur * 1.8) / 1000), grow = !!R.draw_in && !still;
    var gdur = Math.max(0.3, Number(R.draw_time) || 1.6), gstep = Number(R.draw_stagger);
    if (isNaN(gstep)) gstep = 0.35;
    var hold = Number(R.draw_loop) || 0, fadeOut = 1;
    if (grow && hold > 0) {
      var period = gstep * Math.max(0, S.routes.length - 1) + gdur + hold;
      var tl = td % period;
      fadeOut = tl > period - 0.8 ? Math.max(0, (period - tl) / 0.8) : 1;
      td = tl;
    }

    S.routes.forEach(function (rt, ri) {
      var prog = grow ? Math.max(0, Math.min(1, (td - ri * gstep) / gdur)) : 1;
      rt.prog = prog;
      var eased = 1 - Math.pow(1 - prog, 3), fo = grow ? fadeOut : 1;
      if (prog <= 0 || fo <= 0) return;
      ctx.setLineDash(dash);
      ctx.lineDashOffset = still ? 0 : -t * 12 * flow;
      ctx.strokeStyle = rgba(color, alpha * 0.55 * fo);
      ctx.beginPath();
      ctx.moveTo(rt.from.x, rt.from.y);
      if (prog >= 1) ctx.quadraticCurveTo(rt.cx, rt.cy, rt.to.x, rt.to.y);
      else for (var gi = 1; gi <= 40; gi++) { var gp = onRoute(rt, eased * gi / 40); ctx.lineTo(gp.x, gp.y); }
      ctx.stroke();
      ctx.setLineDash([]);
      if (prog < 1) {
        var hp = onRoute(rt, eased);
        ctx.fillStyle = rgba(S.col.sparks, alpha);
        ctx.beginPath(); ctx.arc(hp.x, hp.y, Math.max(1.4, size), 0, 6.283); ctx.fill();
      }

      if (R.sparks && !still && prog >= 1) {
        var u = (t * R.speed * rt.spd + rt.off) % 1;
        for (var k = 0; k < len; k++) {
          var uu = u - k * 0.012;
          if (uu < 0) break;
          var q = onRoute(rt, R.direction === 'in' ? 1 - uu : uu);
          ctx.fillStyle = rgba(S.col.sparks, alpha * (1 - k / len));
          ctx.beginPath(); ctx.arc(q.x, q.y, Math.max(0.3, size * (1 - k / (len * 1.3))), 0, 6.283); ctx.fill();
        }
      }

      if (R.markers !== false && prog >= 1) {
        ctx.lineWidth = 1;
        ctx.fillStyle = rgba(color, alpha);
        ctx.beginPath(); ctx.arc(rt.to.x, rt.to.y, 2.4, 0, 6.283); ctx.fill();
        ctx.strokeStyle = rgba(color, alpha * 0.5);
        ctx.beginPath(); ctx.arc(rt.to.x, rt.to.y, 5.5, 0, 6.283); ctx.stroke();
        ctx.lineWidth = Number(R.line_width) || 1;
      }
    });
    ctx.lineCap = 'butt';
    ctx.lineWidth = 1;

    ctx.fillStyle = rgba(S.col.hub, 1);
    ctx.beginPath(); ctx.arc(S.hub.x, S.hub.y, 3.4, 0, 6.283); ctx.fill();
    for (var n = 0; R.hub_rings !== false && n < 2; n++) {
      var ph = still ? 0.5 : (t * 0.5 + n * 0.5) % 1;
      ctx.strokeStyle = rgba(S.col.hub, (1 - ph) * 0.8);
      ctx.beginPath(); ctx.arc(S.hub.x, S.hub.y, 4 + ph * 22, 0, 6.283); ctx.stroke();
    }
  }

  function drawCities(ctx, t, color, still) {
    var C = S.m.cities || {}, R = S.m.routes || {};
    if (!C.enable) return;
    var base = C.opacity == null ? 0.9 : Number(C.opacity);
    var sp = Number(C.speed) > 0 ? Number(C.speed) : 1;
    var anim = still ? 'none' : C.animation || 'none';
    var size = Number(C.size) || 10;
    var tt = Math.max(0, t - S.introDur / 1000);          // seconds since the map was assembled
    var routesDraw = R.enable;
    var dots = C.dots !== false && !(routesDraw && R.markers !== false);
    S.labels = [];

    var items = [];
    if (S.hub && S.hub.name && C.hub !== false) items.push({ name: S.hub.name, x: S.hub.x, y: S.hub.y, hub: true });
    S.cityList.forEach(function (c) { if (c.name) items.push(c); });

    items.forEach(function (c, i) {
      var a = base, text = String(c.name);
      if (dots && !c.hub) {
        ctx.fillStyle = rgba(S.col.cdots, base);
        ctx.beginPath(); ctx.arc(c.x, c.y, 2.2, 0, 6.283); ctx.fill();
      }
      if (!c.hub || anim === 'none') {
        if (anim === 'fade') a = base * Math.min(1, Math.max(0, (tt * sp - i * 0.35) / 0.8));
        else if (anim === 'type') text = text.slice(0, Math.max(0, Math.floor((tt * sp - i * 0.35) * 14)));
        else if (anim === 'pulse') a = base * (0.65 + 0.35 * Math.sin(t * sp * 2 + i));
        else if (anim === 'arrive') {
          if (c.route && R.enable && R.sparks) {
            var speed = R.speed * c.route.spd, u = (t * speed + c.route.off) % 1;
            var glow = Math.max(0, 1 - (u / speed) * sp / 1.6);
            a = base * (0.4 + 0.6 * glow);
          } else a = base * (0.65 + 0.35 * Math.sin(t * sp * 2 + i));
        }
      }
      if (c.route && c.route.prog != null && c.route.prog < 1) a *= Math.max(0, (c.route.prog - 0.6) / 0.4);   // drawn-in routes: the name follows the line
      if (a > 0.01 && text) label(ctx, text, c.x, c.y, color, a, size, C.case);
    });
    if (!routesDraw && C.dots !== false && S.hub) {
      ctx.fillStyle = rgba(S.col.hub, 1);
      ctx.beginPath(); ctx.arc(S.hub.x, S.hub.y, 3.4, 0, 6.283); ctx.fill();
    }
  }

  function label(ctx, text, x, y, color, alpha, size, mode) {
    var z = S.cam.z;                 // names keep their size when the map is zoomed
    size = (size || 10) / z;
    ctx.font = '600 ' + size + 'px ' + S.font;
    text = mode === 'normal' ? String(text) : String(text).toUpperCase();
    var w = ctx.measureText(text).width, h = size;
    var dx = 9 / z, up = 7 / z, down = 14 / z;
    var spots = [[x + dx, y - up], [x - dx - w, y - up], [x + dx, y + down], [x - dx - w, y + down]];
    for (var i = 0; i < spots.length; i++) {
      var lx = spots[i][0], ly = spots[i][1];
      var hit = S.labels.some(function (b) { return lx < b.x + b.w + 4 && lx + w + 4 > b.x && ly - h < b.y && ly > b.y - b.h - 2; });
      if (hit || (z < 1.01 && (lx < 2 || lx + w > S.w - 2))) continue;
      S.labels.push({ x: lx, y: ly, w: w, h: h });
      if ((S.m.cities || {}).halo) {
        ctx.save(); ctx.lineJoin = 'round'; ctx.lineWidth = 3.5 / z;
        ctx.strokeStyle = rgba(activePalette(S.cfg).background, Math.min(0.85, alpha));
        ctx.strokeText(text, lx, ly); ctx.restore();
      }
      ctx.fillStyle = rgba(color, alpha);
      ctx.fillText(text, lx, ly);
      return;
    }
  }

  function resize() {
    if (!S.on) return;
    S.dpr = Math.min(2, window.devicePixelRatio || 1);
    S.w = S.box.clientWidth || window.innerWidth;
    S.h = S.box.clientHeight || window.innerHeight;
    S.canvas.width = S.w * S.dpr;
    S.canvas.height = S.h * S.dpr;
    S.canvas.style.width = S.w + 'px';
    S.canvas.style.height = S.h + 'px';
    if (!S.w || !S.h) return;
    build(!!S.introLater); S.introLater = false;
    kick();
  }

  function kick() {
    if (S.on && S.visible && !S.raf) S.raf = requestAnimationFrame(frame);
  }

  function local(x, y) {
    var r = S.box ? S.box.getBoundingClientRect() : { left: 0, top: 0, width: 0, height: 0 };
    var c = S.cam;
    return { x: (x - r.left - S.w / 2) / c.z + (c.z === 1 ? S.w / 2 : c.x), y: (y - r.top - S.h / 2) / c.z + (c.z === 1 ? S.h / 2 : c.y), inside: x >= r.left && x <= r.left + r.width && y >= r.top && y <= r.top + r.height };
  }
  function onMove(ev) {
    var p = local(ev.clientX, ev.clientY);
    S.mouse.x = p.x; S.mouse.y = p.y; S.mouse.on = p.inside;
  }
  function onLeave() { S.mouse.on = false; }
  function onClick(ev) {
    var Lv = S.on && S.m && S.m.live;
    if (!Lv || !Lv.wave || Lv.wave_trigger !== 'click') return;
    if (ev.target.closest && ev.target.closest('a, button, input, select, textarea, label, summary, [role=button], .ed, #editor')) return;
    var p = local(ev.clientX, ev.clientY);
    if (!p.inside) return;
    var reach = Math.max(1, Math.hypot(Math.max(p.x, S.w - p.x), Math.max(p.y, S.h - p.y)));
    S.waves = (S.waves || []).slice(-4);
    S.waves.push({ x: p.x, y: p.y, reach: reach, t0: (performance.now() - S.start) / 1000 });
    if (!S.raf && S.on) S.raf = requestAnimationFrame(frame);
  }
  var listening = false;

  function start(box, cfg, opts) {
    decodeGrid();
    if (!GRID) return;
    stop();
    S.on = true; S.box = box; S.cfg = cfg; S.m = cfg.map;
    S.canvas = document.createElement('canvas');
    S.canvas.className = 'world-canvas';
    box.appendChild(S.canvas);
    S.ctx = S.canvas.getContext('2d');
    if (window.ResizeObserver) {
      if (!S.watch) S.watch = new ResizeObserver(function () {
        if (!S.on || !S.box || (S.box.clientWidth === S.w && S.box.clientHeight === S.h)) return;
        clearTimeout(S.rt); S.rt = setTimeout(resize, 150);
      });
      S.watch.disconnect();
      S.watch.observe(box);
    }
    if (!listening) {
      listening = true;
      window.addEventListener('resize', function () { clearTimeout(S.rt); S.rt = setTimeout(resize, 150); });
      window.addEventListener('pointermove', onMove, { passive: true });
      document.addEventListener('pointerleave', onLeave);
      window.addEventListener('blur', onLeave);
      window.addEventListener('pointerdown', onClick, { passive: true });
    }
    S.dpr = Math.min(2, window.devicePixelRatio || 1);
    S.w = box.clientWidth || window.innerWidth;
    S.h = box.clientHeight || window.innerHeight;
    S.canvas.width = S.w * S.dpr;
    S.canvas.height = S.h * S.dpr;
    S.canvas.style.width = S.w + 'px';
    S.canvas.style.height = S.h + 'px';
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

  function countryAt(x, y) {
    if (!S.on || !S.w || !GRID) return 0;
    var q = local(x, y);
    if (!q.inside) return 0;
    x = q.x; y = q.y;
    if (S.hoverId && S.mouse.on && Math.hypot(S.mouse.x - x, S.mouse.y - y) < 4) return S.hoverId;
    var D = WORLD_DATA, L = layout();
    var r = Math.floor((y - L.y0) / L.degPx / D.res), c = Math.floor((x - L.x0) / L.degPx / D.res);
    var id = idAt(r, c);
    if (id) return id;
    var best = S.spacing * 1.6;
    for (var i = 0; i < S.pts.length; i++) {
      var p = S.pts[i], d = Math.hypot(p.x - x, p.y - y);
      if (d < best) { best = d; id = p.id; }
    }
    return id;
  }

  function country(id) {
    var D = typeof WORLD_DATA !== 'undefined' ? WORLD_DATA : null;
    if (!D || !id || !D.names[id]) return null;
    return { name: D.names[id], iso3: (D.iso3 && D.iso3[id]) || '', iso2: (D.iso2 && D.iso2[id]) || '' };
  }

  function select(id) {
    S.selectId = id || 0;
    kick();
  }

  return {
    start: start, stop: stop, setVisible: setVisible, running: function () { return S.on; },
    countryAt: countryAt, country: country, select: select, pick: pick,
    hoverId: function () { return S.hoverId; }
  };
})();
