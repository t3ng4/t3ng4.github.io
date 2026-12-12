var PageEffects = (function () {

  var JS = {
    particles: ['js/lib/particles.min.js', 'js/network.js'],
    fx: ['js/fx.js'],
    map: ['js/world-data.js', 'js/world.js'],
    skyline: ['js/skyline.js'],
    logo: ['js/icons.js', 'js/logo.js']
  };

  var LIST = [
    { id: 'skyline_band', name: 'Skyline band (above the footer)', kind: 'layer', js: ['fx', 'skyline'] },
    { id: 'map', name: 'Background: world map', kind: 'background', js: ['particles', 'fx', 'map'] },
    { id: 'skyline', name: 'Background: skyline', kind: 'background', js: ['particles', 'fx', 'skyline'] },
    { id: 'logo', name: 'Background: logo particles', kind: 'background', js: ['particles', 'fx', 'logo'] },
    { id: 'particles', name: 'Background: particle network', kind: 'background', js: ['particles', 'fx'] },
    { id: 'ambient', name: 'Floating particles', kind: 'layer', js: ['particles', 'fx'] },
    { id: 'grid', name: 'Grid', kind: 'css' },
    { id: 'top_glow', name: 'Top glow', kind: 'css' },
    { id: 'cursor_glow', name: 'Cursor glow', kind: 'css' },
    { id: 'noise', name: 'Overlay: noise', kind: 'css' },
    { id: 'scanlines', name: 'Overlay: scanlines', kind: 'css' }
  ];
  var BY_ID = {};
  LIST.forEach(function (e) { BY_ID[e.id] = e; });

  function pageName() {
    var f = location.pathname.split('/').pop();
    return f || 'index.html';
  }

  function effectsOf(cfg, page) {
    var list = ((cfg.pages || {})[page] || {}).effects || [];
    var out = [], bg = null;
    list.forEach(function (id) { if (BY_ID[id] && out.indexOf(id) < 0) out.push(id); });
    out.forEach(function (id) { if (BY_ID[id].kind === 'background') bg = id; });
    return out.filter(function (id) { return BY_ID[id].kind !== 'background' || id === bg; });
  }

  function load(srcs) {
    return srcs.reduce(function (p, src) {
      return p.then(function () {
        if (document.querySelector('script[src="' + src + '"]')) return;
        return new Promise(function (ok, fail) {
          var s = document.createElement('script');
          s.src = src; s.onload = ok; s.onerror = function () { fail(new Error('could not load ' + src)); };
          document.head.appendChild(s);
        });
      });
    }, Promise.resolve());
  }

  function css(cfg, on) {
    var e = cfg.effects || {}, root = document.documentElement.style, b = document.body.classList;
    root.setProperty('--grid-opacity', on.grid ? (e.grid_opacity != null ? e.grid_opacity : 0.035) : 0);
    root.setProperty('--top-glow', on.top_glow ? (e.top_glow_strength != null ? e.top_glow_strength : 0.3) : 0);
    root.setProperty('--overlay-opacity', e.overlay_opacity != null ? e.overlay_opacity : 0.12);
    root.setProperty('--cursor-size', ((e.cursor_glow_size | 0) || 560) + 'px');
    b.toggle('fx-noise', !!on.noise);
    b.toggle('fx-scanlines', !!on.scanlines && !on.noise);
    b.toggle('fx-cursor', !!on.cursor_glow);
    if (on.cursor_glow) {
      var glow = document.getElementById('cursor-glow');
      if (glow) window.addEventListener('pointermove', function (ev) {
        glow.style.transform = 'translate(' + ev.clientX + 'px,' + ev.clientY + 'px)';
      }, { passive: true });
    }
  }

  function start(cfg, mode) {
    var ids = effectsOf(cfg, pageName());
    var on = {};
    ids.forEach(function (id) { on[id] = true; });
    css(cfg, on);
    window.SITE = window.SITE || {};
    SITE.mode = mode;
    SITE.cfg = SITE.cfg || cfg;

    var groups = [];
    ids.forEach(function (id) { (BY_ID[id].js || []).forEach(function (g) { if (groups.indexOf(g) < 0) groups.push(g); }); });
    if (!groups.length) return Promise.resolve(ids);
    var order = ['particles', 'map', 'skyline', 'logo', 'fx'].filter(function (g) { return groups.indexOf(g) >= 0; });
    var srcs = [];
    order.forEach(function (g) { srcs = srcs.concat(JS[g]); });

    return load(srcs).then(function () {
      var c = JSON.parse(JSON.stringify(cfg)), bg = null;
      ids.forEach(function (id) { if (BY_ID[id].kind === 'background') bg = id; });
      c.effects = c.effects || {};
      c.effects.background = bg || 'none';
      c.effects.ambient = !!on.ambient;
      c.effects.particles_scope = 'page';   // no start section here: the background stays while scrolling
      c.skyline = c.skyline || {};
      c.skyline.band = !!on.skyline_band;
      FX.cfg = c;
      if (bg) startParticles(c, { intro: true });
      else { startAmbient(c); startSkylineBand(c, true); }
      var box = document.getElementById('particles-js');
      if (box) box.style.opacity = bg ? (c.effects.particles_opacity != null ? c.effects.particles_opacity : 1) : 0;
      return ids;
    }).catch(function (err) {
      if (window.console) console.warn('page effects:', err.message);
      return ids;
    });
  }

  return { start: start, LIST: LIST, effectsOf: effectsOf };
})();
