var MapScenes = (function () {

  var SWEEP_MS = 1100;                     // time the beam needs to reach the new bearing
  var now = function () { return performance.now(); };

  var V = { id: '', from: 0, to: 0, turn: null, since: 0, shown: 0 };
  var cam = { z: 1, x: 0, y: 0, last: 0, w: 0, h: 0 };     // camera on the map
  var alerts = [], nextAlert = 0;                           // game view

  var clamp = function (v) { return v < 0 ? 0 : v > 1 ? 1 : v; };
  var easeOut = function (t) { return 1 - Math.pow(1 - t, 3); };

  var LIKE = { about: 'group', backup360: 'services', consulting: 'approach', operations: 'references', sentinel: 'approach' };

  function view(id, bearing) {
    id = LIKE[id] || id;
    if (id === V.id && bearing === V.to) return;
    var first = !V.id;
    V.from = first ? bearing : V.shown;                      // from where the beam points now
    V.turn = first ? 0 : null;                               // aimed at the first drawing
    V.to = bearing;
    V.id = id;
    V.since = first ? now() - 10000 : now();                 // no sweep when the page opens
    alerts = [];
    nextAlert = 0;
  }

  function settings(cfg) { return ((cfg || {}).map || {}).scenes || {}; }

  function focused(cfg, cities) {
    var names = String(settings(cfg).focus || '').toLowerCase().split(',').map(function (n) { return n.trim(); });
    return (cities || []).filter(function (c) { return c.name && names.indexOf(String(c.name).toLowerCase()) >= 0; });
  }

  function bearingTo(hub, list) {
    var x = 0, y = 0;
    list.forEach(function (c) {
      var d = Math.hypot(c.x - hub.x, c.y - hub.y) || 1;
      x += (c.x - hub.x) / d; y += (c.y - hub.y) / d;
    });
    return (Math.atan2(x, -y) * 180 / Math.PI + 360) % 360;
  }

  function camera(w, h, hub, cfg, still, cities) {
    var S = settings(cfg);
    var z = 1, x = w / 2, y = h / 2;
    if (S.react && hub) {
      var target = V.id === 'contact' ? Number(S.zoom) || 2 : V.id === 'group' ? 1.45 : 1;
      if (target > 1) {
        z = target;
        x = hub.x;
        y = hub.y;
      }
      var f = V.id === 'services' ? focused(cfg, cities) : [];
      if (f.length) {
        var xs = f.concat(hub).map(function (c) { return c.x; }), ys = f.concat(hub).map(function (c) { return c.y; });
        var x0 = Math.min.apply(null, xs), x1 = Math.max.apply(null, xs), y0 = Math.min.apply(null, ys), y1 = Math.max.apply(null, ys);
        z = Math.max(1, Math.min(2.6, w * 0.7 / Math.max(1, x1 - x0), h * 0.6 / Math.max(1, y1 - y0)));
        x = (x0 + x1) / 2;
        y = (y0 + y1) / 2;
      }
    }
    var t = now(), dt = Math.min(100, t - cam.last);
    var jump = still || !cam.last || cam.w !== w || cam.h !== h;
    var k = jump ? 1 : 1 - Math.exp(-dt / 260);
    cam.z += (z - cam.z) * k;
    cam.x += (x - cam.x) * k;
    cam.y += (y - cam.y) * k;
    cam.last = t; cam.w = w; cam.h = h;
    return { z: cam.z, x: cam.x, y: cam.y };
  }

  var rad = function (deg) { return (deg - 90) * Math.PI / 180; };

  function wedge(ctx, hub, r, a, b, style) {
    ctx.fillStyle = style;
    ctx.beginPath();
    ctx.moveTo(hub.x, hub.y);
    ctx.arc(hub.x, hub.y, r, rad(a), rad(b));
    ctx.closePath();
    ctx.fill();
  }

  function fading(ctx, e, alpha) {
    var g = ctx.createRadialGradient(e.hub.x, e.hub.y, 0, e.hub.x, e.hub.y, Math.max(1, e.h * 1.15 / e.z));
    g.addColorStop(0, e.rgba(e.col.sweep, alpha));
    g.addColorStop(0.55, e.rgba(e.col.sweep, alpha * 0.65));
    g.addColorStop(1, e.rgba(e.col.sweep, 0));
    return g;
  }

  function sweep(ctx, e, age, strength) {
    if (V.turn === null) {
      var f = V.id === 'services' && settings(e.cfg).react ? focused(e.cfg, e.cities) : [];
      var target = f.length ? bearingTo(e.hub, f) : V.to;
      V.turn = ((target - V.from) % 360 + 540) % 360 - 180;  // shortest way, like the dial
    }
    var p = e.still ? 1 : clamp(age / SWEEP_MS), lead = V.from + V.turn * easeOut(p);
    V.shown = lead;
    var dir = V.turn < 0 ? -1 : 1, r = Math.hypot(e.w, e.h);
    var fade = e.still ? 0 : 1 - clamp((age - SWEEP_MS) / 900);
    if (fade > 0 && V.turn) {
      var trail = 70 * fade, steps = 18;
      for (var i = 0; i < steps; i++) {
        var near = lead - dir * trail * i / steps, far = lead - dir * trail * (i + 1) / steps;
        wedge(ctx, e.hub, r, Math.min(near, far), Math.max(near, far), fading(ctx, e, 0.24 * strength * fade * (1 - i / steps)));
      }
    }
    var rest = V.id === 'hero' ? fade : 1;
    if (!rest) return;
    var settle = clamp((age - SWEEP_MS * 0.7) / 600);
    if (e.still) settle = 1;
    wedge(ctx, e.hub, r, lead - 18, lead + 18, fading(ctx, e, 0.12 * strength * settle * rest));
    ctx.strokeStyle = fading(ctx, e, Math.min(1, (0.45 + 0.5 * fade) * strength * rest));
    ctx.lineWidth = 1.2 / e.z;
    ctx.beginPath();
    ctx.moveTo(e.hub.x, e.hub.y);
    ctx.lineTo(e.hub.x + Math.cos(rad(lead)) * r, e.hub.y + Math.sin(rad(lead)) * r);
    ctx.stroke();
  }

  function ring(ctx, x, y, r, style, width) {
    ctx.strokeStyle = style;
    ctx.lineWidth = width;
    ctx.beginPath();
    ctx.arc(x, y, Math.max(0, r), 0, 6.283);
    ctx.stroke();
  }

  var REACT = {
    services: function (ctx, e, age, a) {
      var grow = e.still ? 1 : easeOut(clamp((age - 500) / 1200));
      var names = focused(e.cfg, e.cities).map(function (c) { return c.name; });
      e.routes.filter(function (rt) { return !names.length || names.indexOf(rt.name) >= 0; }).forEach(function (rt) {
        ctx.strokeStyle = e.rgba(e.col.line, 0.75 * a);
        ctx.lineWidth = 1.6 / e.z;
        ctx.beginPath();
        var n = Math.round(48 * grow);
        for (var i = 0; i <= n; i++) {
          var q = e.onRoute(rt, i / 48);
          if (i) ctx.lineTo(q.x, q.y); else ctx.moveTo(q.x, q.y);
        }
        ctx.stroke();
        if (grow >= 1) ring(ctx, rt.to.x, rt.to.y, 6 / e.z, e.rgba(e.col.line, 0.7 * a), 1.2 / e.z);
      });
      if (!e.still) {
        var k = (age % 3200) / 3200;
        ring(ctx, e.hub.x, e.hub.y, k * e.w * 0.55, e.rgba(e.col.sweep, 0.5 * (1 - k) * a), 1.5 / e.z);
      }
    },

    approach: function (ctx, e, age, a) {
      var grow = e.still ? 1 : easeOut(clamp((age - 300) / 1100));
      ctx.setLineDash([3 / e.z, 7 / e.z]);
      for (var i = 1; i <= 4; i++) {
        ctx.lineDashOffset = e.still ? 0 : (i % 2 ? 1 : -1) * age / 90 / e.z;
        ring(ctx, e.hub.x, e.hub.y, i * e.h * 0.2 * grow, e.rgba(e.col.line, (0.62 - i * 0.09) * a), 1.2 / e.z);
      }
      ctx.setLineDash([]);
      ctx.lineDashOffset = 0;
    },

    group: function (ctx, e, age, a) {
      var t = e.still ? 0 : age / 1000;
      [[17, 1, e.col.sweep], [27, -0.7, e.col.line]].forEach(function (c) {
        ctx.strokeStyle = e.rgba(c[2], 0.85 * a);
        ctx.lineWidth = 2.2 / e.z;
        ctx.beginPath();
        ctx.arc(e.hub.x, e.hub.y, c[0] / e.z * 1.45, t * c[1] * 1.6, t * c[1] * 1.6 + Math.PI * 1.1);
        ctx.stroke();
      });
    },

    references: function (ctx, e, age, a) {
      if (!e.cities.length) return;
      var STEP = 700, list = e.cities, turn = Math.floor(age / STEP) % list.length;
      list.forEach(function (c, i) {
        var lit = e.still ? 1 : i === turn ? 1 : 0;
        ctx.fillStyle = e.rgba(e.col.sweep, (0.45 + 0.55 * lit) * a);
        ctx.beginPath();
        ctx.arc(c.x, c.y, (2.6 + lit * 1.4) / e.z, 0, 6.283);
        ctx.fill();
        if (lit && !e.still) {
          var k = (age % STEP) / STEP;
          ring(ctx, c.x, c.y, (6 + 22 * k) / e.z, e.rgba(e.col.sweep, 0.9 * (1 - k) * a), 1.5 / e.z);
        }
      });
    },

    game: function (ctx, e, age, a) {
      if (e.still || !e.points.length) return;
      var t = now();
      if (t > nextAlert && alerts.length < 4) {
        var p = e.points[Math.floor(Math.random() * e.points.length)];
        alerts.push({ x: p.hx, y: p.hy, born: t });
        nextAlert = t + 1100;
      }
      alerts = alerts.filter(function (al) { return t - al.born < 2600; });
      alerts.forEach(function (al) {
        var life = t - al.born, reach = clamp((life - 800) / 600), done = reach >= 1;
        var fade = 1 - clamp((life - 2000) / 600);
        var color = done ? e.col.sweep : '#e5484d';
        ctx.fillStyle = e.rgba(color, fade * a);
        ctx.beginPath(); ctx.arc(al.x, al.y, 3.4 / e.z, 0, 6.283); ctx.fill();
        ring(ctx, al.x, al.y, (done ? 9 : 5 + (life % 500) / 500 * 12) / e.z, e.rgba(color, 0.8 * fade * a), 1.4 / e.z);
        if (reach > 0) {
          ctx.strokeStyle = e.rgba(e.col.sweep, 0.7 * fade * a);
          ctx.lineWidth = 1.2 / e.z;
          ctx.beginPath();
          ctx.moveTo(e.hub.x, e.hub.y);
          ctx.lineTo(e.hub.x + (al.x - e.hub.x) * easeOut(reach), e.hub.y + (al.y - e.hub.y) * easeOut(reach));
          ctx.stroke();
        }
      });
    },

    contact: function (ctx, e, age, a) {
      for (var i = 0; i < 3; i++) {
        var k = e.still ? (i + 1) / 4 : ((age / 2400) + i / 3) % 1;
        ring(ctx, e.hub.x, e.hub.y, (8 + 52 * k) / e.z, e.rgba(e.col.sweep, 0.85 * (1 - k) * a), 1.6 / e.z);
      }
    }
  };

  function draw(ctx, e) {
    var S = settings(e.cfg);
    if (!e.hub || !V.id) return;
    var strength = S.strength == null ? 1 : Number(S.strength), age = now() - V.since;
    ctx.save();
    if (S.sweep) sweep(ctx, e, age, strength); else V.shown = V.to;
    if (S.react && REACT[V.id]) REACT[V.id](ctx, e, age, Math.min(1, strength));
    ctx.restore();
  }

  return { view: view, camera: camera, draw: draw };
})();
