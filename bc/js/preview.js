var CountryPreview = (function () {

  var SCHEMA = 'gcip-website-preview/1';
  var LEVELS = ['very_low', 'low', 'moderate', 'high', 'critical'];
  var TREND_ICON = { improving: '↗', stable: '→', deteriorating: '↘', rapidly_deteriorating: '⇊' };

  var S = {
    cfg: null, data: null, loadedFrom: '', error: '',
    card: null, id: 0, x: 0, y: 0, lastFocus: null, listening: false
  };

  function validate(doc) {
    if (!doc || typeof doc !== 'object') throw new Error('not a JSON object');
    if (String(doc.schema || '').indexOf(SCHEMA) !== 0) throw new Error('unknown schema ' + doc.schema);
    if (!doc.countries || typeof doc.countries !== 'object') throw new Error('no countries');
    var countries = {};
    Object.keys(doc.countries).forEach(function (iso3) {
      var c = doc.countries[iso3];
      if (!/^[A-Z]{3}$/.test(iso3) || !c || typeof c !== 'object') return;
      var valid = c.status === 'valid' && LEVELS.indexOf(c.level) >= 0;
      countries[iso3] = {
        name: typeof c.name === 'string' ? c.name : '',
        valid: valid,
        level: valid ? c.level : null,
        trend: valid && TREND_ICON[c.trend] ? c.trend : null,
        period: /^\d{4}-\d{2}-\d{2}/.test(c.period || '') ? c.period.slice(0, 10) : ''
      };
    });
    return {
      provisional: doc.provisional !== false,
      model: doc.model && typeof doc.model === 'object' ? doc.model : {},
      topic: doc.dimension && typeof doc.dimension === 'object' ? doc.dimension : {},
      as_of: /^\d{4}-\d{2}-\d{2}/.test(doc.as_of || '') ? doc.as_of.slice(0, 10) : '',
      countries: countries,
      count: Object.keys(countries).length
    };
  }

  async function load(cfg) {
    var P = cfg.platform || {}, file = String(P.data_file || '').trim();
    S.data = null; S.loadedFrom = ''; S.error = '';
    if (!P.preview) { S.error = 'preview switched off'; return; }
    if (!file) { S.error = 'no data file set'; return; }
    try {
      var r = await fetch(file, { cache: 'no-cache' });
      if (!r.ok) { S.error = file + ': HTTP ' + r.status; return; }
      S.data = validate(await r.json());
      S.loadedFrom = file;
    } catch (err) {
      S.error = file + ': ' + (err && err.message ? err.message : 'not loaded');
    }
  }

  function active() {
    if (typeof SITE !== 'undefined' && SITE.cfg) S.cfg = SITE.cfg;
    return !!(S.data && S.cfg && S.cfg.platform && S.cfg.platform.preview &&
      S.cfg.effects.background === 'map' && typeof WorldMap !== 'undefined' && WorldMap.running());
  }

  function texts() {
    var c = S.cfg.content || {};
    var builtIn = (DEFAULT_CONFIG.content.en || {}).preview || {};
    var def = (c[S.cfg.i18n.default] || {}).preview || {};
    return deepMerge(deepMerge(builtIn, def), (c[SITE.lang] || {}).preview || {});
  }

  function platformName() {
    return String((S.cfg.platform || {}).name || '').trim();
  }

  function fill(text) {
    var name = platformName();
    text = String(text || '');
    if (!name) text = text.replace(/\s*\{name\}\s*·\s*/g, '').replace(/\s*·\s*\{name\}\s*/g, '');
    return text.replace(/\{name\}/g, name);
  }

  function countryName(info, entry) {
    if (info.iso2 && typeof Intl !== 'undefined' && Intl.DisplayNames) {
      try {
        var n = new Intl.DisplayNames([SITE.lang, 'en'], { type: 'region' }).of(info.iso2);
        if (n && n !== info.iso2) return n;
      } catch (e) {}
    }
    return (entry && entry.name) || info.name;
  }

  function formatDate(iso) {
    if (!iso) return '';
    var p = iso.split('-').map(Number);
    try {
      return new Intl.DateTimeFormat(SITE.lang, { dateStyle: 'medium', timeZone: 'UTC' }).format(new Date(Date.UTC(p[0], p[1] - 1, p[2])));
    } catch (e) { return iso; }
  }

  function loginUrl(iso3) {
    var P = S.cfg.platform || {}, base = String(P.base_url || '').trim().replace('{host}', (typeof location !== 'undefined' && location.hostname) || 'localhost');
    if (!base || !/^[A-Z]{3}$/.test(iso3 || '')) return '';
    try {
      var root = new URL(base);
      if (root.protocol !== 'https:' && root.protocol !== 'http:') return '';
      var path = String(P.login_path || '/login').trim() || '/login';
      var url = new URL(root.pathname.replace(/\/$/, '') + '/' + path.replace(/^\//, ''), root);
      url.searchParams.set(String(P.return_param || 'next').trim() || 'next', '/countries/' + iso3);
      if (SITE.lang === 'en' || SITE.lang === 'de') url.searchParams.set('lang', SITE.lang);
      return url.href;
    } catch (e) { return ''; }
  }

  function cardParticles(card) {
    var canvas = document.createElement('canvas');
    canvas.className = 'gp-particles';
    canvas.setAttribute('aria-hidden', 'true');
    card.prepend(canvas);
    var ctx = canvas.getContext('2d');
    if (!ctx) return function () {};
    var rgb = (getComputedStyle(document.documentElement).getPropertyValue('--accent-rgb') || '96, 165, 250').trim();
    var dpr = Math.min(window.devicePixelRatio || 1, 2), w = 0, h = 0, dots = [], frame = 0, last = 0, stopped = false;
    function size() {
      w = canvas.clientWidth; h = canvas.clientHeight;
      canvas.width = w * dpr; canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      var n = Math.max(14, Math.round(w * h / 6500));
      dots = [];
      for (var i = 0; i < n; i++) {
        dots.push({ x: Math.random() * w, y: Math.random() * h, vx: (Math.random() - .5) * .3, vy: (Math.random() - .5) * .3, r: .6 + Math.random() * 1.1 });
      }
    }
    function draw() {
      ctx.clearRect(0, 0, w, h);
      for (var i = 0; i < dots.length; i++) {
        var a = dots[i];
        for (var j = i + 1; j < dots.length; j++) {
          var b = dots[j], d = Math.hypot(a.x - b.x, a.y - b.y);
          if (d < 90) {
            ctx.strokeStyle = 'rgba(' + rgb + ',' + (0.34 * (1 - d / 90)).toFixed(3) + ')';
            ctx.lineWidth = .6;
            ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
          }
        }
        ctx.fillStyle = 'rgba(' + rgb + ',.8)';
        ctx.beginPath(); ctx.arc(a.x, a.y, a.r, 0, Math.PI * 2); ctx.fill();
      }
    }
    function step(now) {
      if (stopped) return;
      frame = requestAnimationFrame(step);
      if (now - last < 32) return;                       // ~30 frames per second
      var dt = last ? Math.min(100, now - last) / 16.7 : 1;
      last = now;
      for (var i = 0; i < dots.length; i++) {
        var d = dots[i];
        d.x += d.vx * dt; d.y += d.vy * dt;
        if (d.x < 0 || d.x > w) d.vx *= -1;
        if (d.y < 0 || d.y > h) d.vy *= -1;
      }
      draw();
    }
    requestAnimationFrame(function () {
      if (stopped) return;
      size(); draw();
      if (!REDUCED_MOTION) frame = requestAnimationFrame(step);
    });
    return function () { stopped = true; cancelAnimationFrame(frame); };
  }

  function el(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    return e;
  }

  function levelColor(level) {
    var P = S.cfg.platform || {};
    var set = (SITE.mode === 'light' ? P.colors_light : P.colors) || {};
    return /^#[0-9a-f]{6}$/i.test(set[level] || '') ? set[level] : '';
  }

  function row(label, value) {
    var r = el('div', 'gp-row');
    r.append(el('dt', '', label));
    var dd = el('dd');
    if (typeof value === 'string') dd.textContent = value; else dd.append(value);
    r.append(dd);
    return r;
  }

  function render() {
    var t = texts(), info = WorldMap.country(S.id);
    if (!info) { close(); return; }
    var entry = info.iso3 ? S.data.countries[info.iso3] : null;
    var card = S.card, P = S.cfg.platform || {};
    if (S.stopParticles) S.stopParticles();
    card.innerHTML = '';
    S.stopParticles = cardParticles(card);

    var head = el('div', 'gp-head');
    var brand = el('div', 'gp-brand');
    var logo = String(P.logo || '').replace(/["'()\\\s]/g, '');
    if (logo) {
      var img = el('img', 'gp-logo');
      img.src = logo; img.alt = ''; img.decoding = 'async';
      img.onerror = function () { img.remove(); };
      brand.append(img);
    }
    brand.append(el('p', 'gp-eyebrow', fill(t.eyebrow)));
    var x = el('button', 'gp-close');
    x.type = 'button';
    x.setAttribute('aria-label', t.close);
    x.title = t.close;
    x.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>';
    x.onclick = function () { close(true); };
    head.append(brand, x);

    var title = el('h2', 'gp-title', countryName(info, entry));
    title.id = 'gp-title';

    var rows = el('dl', 'gp-rows');
    var topic = (t.topics || {})[S.data.topic.code] || S.data.topic.name;
    if (topic) rows.append(row(t.topic, el('span', 'gp-topic', topic)));
    var cls = el('span', 'gp-class');
    if (entry && entry.valid) {
      var dot = el('span', 'gp-dot');
      dot.setAttribute('aria-hidden', 'true');
      var col = levelColor(entry.level);
      if (col) dot.style.setProperty('--gp-level', col);
      var steps = el('span', 'gp-steps');
      steps.setAttribute('aria-hidden', 'true');
      LEVELS.forEach(function (lv, i) {
        var s = el('i');
        if (i <= LEVELS.indexOf(entry.level)) { s.className = 'on'; if (col) s.style.background = col; }
        steps.append(s);
      });
      cls.append(dot, el('span', 'gp-class-text', (t.levels || {})[entry.level] || entry.level), steps);
    } else {
      cls.classList.add('none');
      var none = el('span', 'gp-dot none');
      none.setAttribute('aria-hidden', 'true');
      cls.append(none, el('span', 'gp-class-text', t.insufficient));
    }
    rows.append(row(t.risk, cls));
    if (entry && entry.valid && entry.trend) {
      var tr = el('span', 'gp-trend t-' + entry.trend);
      var ic = el('span', 'gp-trend-icon', TREND_ICON[entry.trend]);
      ic.setAttribute('aria-hidden', 'true');
      var trends = t.trends || {};
      var label = (entry.trend === 'stable' && trends['stable_' + entry.level]) || trends[entry.trend] || entry.trend;
      tr.append(ic, el('span', '', label));
      rows.append(row(t.trend, tr));
    }
    var date = formatDate((entry && entry.period) || S.data.as_of);
    if (date) rows.append(row(t.as_of, date));

    card.append(head, title);
    if (S.data.provisional) {
      var prov = el('p', 'gp-provisional');
      prov.append(el('span', 'gp-badge', t.provisional), el('span', '', t.provisional_note));
      card.append(prov);
    }
    card.append(rows);

    var href = loginUrl(info.iso3);
    if (href) {
      var foot = el('div', 'gp-foot');
      var a = el('a', 'btn btn-primary btn-sm gp-more');
      a.href = href;
      a.target = '_blank';
      a.rel = 'noopener noreferrer';
      a.append(el('span', '', t.see_more));
      a.insertAdjacentHTML('beforeend', iconSvg('arrow', 'btn-icon'));
      foot.append(a, el('span', 'gp-login-note', fill(t.login_note)));
      card.append(foot);
    }
    card.setAttribute('aria-labelledby', 'gp-title');
    place();
  }

  function pageRight() {
    var vw = document.documentElement.clientWidth;
    var ed = document.body.classList.contains('editing') && document.querySelector('.ed');
    var left = ed ? ed.getBoundingClientRect().left : vw;
    return left > 200 ? Math.min(vw, left) : vw;
  }

  function place() {
    var c = S.card;
    if (!c) return;
    if (window.innerWidth <= 560) { c.style.left = c.style.top = ''; return; }
    var w = c.offsetWidth, h = c.offsetHeight, gap = 18, m = 12;
    var vw = pageRight(), vh = window.innerHeight;
    var left = S.x + gap + w > vw - m ? S.x - gap - w : S.x + gap;
    var top = S.y - 24;
    left = Math.max(m, Math.min(left, vw - w - m));
    top = Math.max(84, Math.min(top, vh - h - m));
    c.style.left = left + 'px';
    c.style.top = top + 'px';
  }

  function open(id, x, y) {
    if (!id || !S.data) return;
    S.id = id; S.x = x; S.y = y;
    var fresh = !S.card;
    if (fresh) {
      if (document.activeElement && document.activeElement !== document.body) S.lastFocus = document.activeElement;
      S.card = el('section', 'gcip-card spot');
      S.card.setAttribute('role', 'dialog');
      S.card.tabIndex = -1;
      document.body.append(S.card);
    }
    render();
    if (!S.card) return;
    WorldMap.select(id);
    if (fresh) {
      requestAnimationFrame(function () { if (S.card) S.card.classList.add('in'); });
      S.card.focus({ preventScroll: true });
    }
  }

  function close(restoreFocus) {
    if (!S.card) return;
    var c = S.card;
    S.card = null; S.id = 0;
    if (S.stopParticles) { S.stopParticles(); S.stopParticles = null; }
    if (typeof WorldMap !== 'undefined') WorldMap.select(0);
    c.classList.remove('in');
    if (REDUCED_MOTION) c.remove(); else setTimeout(function () { c.remove(); }, 220);
    if (restoreFocus && S.lastFocus && document.contains(S.lastFocus)) S.lastFocus.focus({ preventScroll: true });
    S.lastFocus = null;
  }

  var NOT_MAP = 'a, button, input, select, textarea, label, summary, [role="button"], [contenteditable], ' +
    '.gcip-card, .ed, #nav, #footer, .card, .group-card, .ref-card, .stat, .principle, .step, .badge, ' +
    '.status-pill, .feature-visual, .contact-panel, .skyline-band, ' +
    'p, h1, h2, h3, h4, h5, h6, li, dt, dd, blockquote, figure, img, svg, video';

  var PASS_THROUGH = '.skyline-band';

  function overPassThrough(x, y) {
    var parts = document.querySelectorAll(PASS_THROUGH);
    for (var i = 0; i < parts.length; i++) {
      if (parts[i].hidden) continue;
      var r = parts[i].getBoundingClientRect();
      if (r.width && r.height && x >= r.left && x <= r.right && y >= r.top && y <= r.bottom) return true;
    }
    return false;
  }

  function mapVisible() {
    var box = document.getElementById('particles-js');
    return !box || Number(box.style.opacity || 1) >= 0.2;
  }

  function onMap(target, x, y) {
    return mapVisible() && !(target && target.closest && target.closest(NOT_MAP)) && !overPassThrough(x, y);
  }

  function onClick(ev) {
    if (!active() || ev.button !== 0 || ev.ctrlKey || ev.metaKey || ev.shiftKey || ev.altKey) return;
    var inCard = S.card && S.card.contains(ev.target);
    if (inCard || (ev.target.closest && ev.target.closest('.ed'))) return;
    var sel = window.getSelection && window.getSelection();
    var selecting = sel && !sel.isCollapsed && String(sel).trim();
    var id = !selecting && onMap(ev.target, ev.clientX, ev.clientY) ? WorldMap.countryAt(ev.clientX, ev.clientY) : 0;
    if (id) open(id, ev.clientX, ev.clientY);
    else close(false);
  }

  function onMove(ev) {
    var on = active() && ev.pointerType === 'mouse' && WorldMap.hoverId() && onMap(ev.target, ev.clientX, ev.clientY);
    document.documentElement.classList.toggle('gcip-pointer', !!on);
  }

  function onKey(ev) {
    if (ev.key === 'Escape' && S.card) {
      ev.stopImmediatePropagation();
      close(true);
    }
  }

  function onScroll() {
    if (!S.card) return;
    var box = document.getElementById('particles-js');
    if (box && Number(box.style.opacity || 1) < 0.2) close(false);
    else place();
  }

  function listen() {
    if (S.listening) return;
    S.listening = true;
    document.addEventListener('click', onClick);
    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('keydown', onKey, true);
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', function () { if (S.card) place(); });
  }

  async function init(cfg) {
    S.cfg = cfg;
    await load(cfg);
    if (S.data) listen();
    var note = document.getElementById('ed-preview-status');
    if (note) note.textContent = status();
  }

  function refresh() {
    if (!S.card) return;
    S.cfg = SITE.cfg;
    if (!active()) { close(false); return; }
    render();
  }

  async function configure(cfg) {
    S.cfg = cfg;
    var P = cfg.platform || {};
    var want = P.preview ? String(P.data_file || '').trim() : '';
    if (want !== S.loadedFrom || !S.data) {
      await load(cfg);
      if (S.data) listen();
    }
    if (!S.data) close(false); else refresh();
    document.documentElement.classList.remove('gcip-pointer');
  }

  function openIso(iso3) {
    if (!active() || typeof WORLD_DATA === 'undefined' || !WORLD_DATA.iso3) return false;
    var id = WORLD_DATA.iso3.indexOf(String(iso3 || '').toUpperCase());
    if (id <= 0) return false;
    open(id, pageRight() * 0.45, window.innerHeight * 0.35);
    return true;
  }

  function status() {
    if (!S.data) return 'No preview data (' + (S.error || 'not loaded') + '). The map works without it.';
    var m = S.data.model || {};
    return 'Loaded ' + S.loadedFrom + ': ' + S.data.count + ' countries, as of ' + (S.data.as_of || '?') +
      ', model ' + (m.version || '?') + ' (' + (m.status || '?') + ')' + (S.data.provisional ? ', shown as provisional.' : '.');
  }

  return { init: init, refresh: refresh, configure: configure, openIso: openIso, status: status, close: close };
})();
