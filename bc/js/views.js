var Views = (function () {

  var MENU = { dial: 'dial', atlas: 'tape', split: 'tape', compass: 'dial', horizon: 'tape', rail: 'rail', arc: 'arc', drawer: 'tape', classic: '' };
  var MODES = Object.keys(MENU);
  var built = '';                // what the menu was built from (to move it instead of rebuilding)
  var needle = 0;                // pointer angle, counted on so it always turns the short way
  var current = 'hero';          // id of the section on screen
  var open = {};                 // section id -> number of the open card
  var timer = 0;                 // clock refresh
  var fitted = '';               // window / layout / language the map height was fitted for

  function mode(cfg) {
    var asked = new URLSearchParams(location.search).get('layout');
    var m = MODES.indexOf(asked) >= 0 ? asked : (cfg.layout || {}).mode;
    return MODES.indexOf(m) >= 0 ? m : 'dial';
  }

  function position(cfg) {
    return ((cfg.layout || {}).positions || {})[mode(cfg)] || {};
  }

  var BESIDE = { dial: 1, atlas: 1, rail: 1 };

  function scaleScreen(on, cfg) {
    var b = document.body, root = document.documentElement;
    var editing = b.classList.contains('editing');
    var phone = window.matchMedia('(max-width: 899px)').matches;
    var upright = window.innerWidth / window.innerHeight < 1.2;
    var ui = on && !editing && !phone ? Math.max(1, Math.min(window.innerWidth / (upright ? 1000 : 1600), window.innerHeight / (upright ? 1000 : 860), 1.4)) : 1;
    root.style.setProperty('--ui', ui.toFixed(3));
    b.classList.toggle('wide', !!(on && !editing && !phone && BESIDE[mode(cfg)] && window.innerWidth / window.innerHeight >= 2.05));
  }

  function fitStage(on) {
    var b = document.body, root = document.documentElement, app = document.getElementById('app');
    var key = b.classList.contains('compact') ? [window.innerWidth, window.innerHeight, b.dataset.layout, SITE.lang, b.classList.contains('editing'), b.classList.contains('ed-bottom'), b.classList.contains('wide')].join() : '';
    if (key === fitted) return;
    fitted = key;
    root.style.removeProperty('--fit');
    root.style.removeProperty('--shrink');
    if (!key || !app) return;
    var map = document.getElementById('particles-js');
    var sections = [].slice.call(app.children).filter(function (s) { return s.tagName === 'SECTION'; });
    var wasOn = sections.map(function (s) { return s.classList.contains('on'); });
    var view = b.dataset.view, scrolled = app.scrollTop;
    var show = function (id) {
      b.dataset.view = id;
      sections.forEach(function (s) { s.classList.toggle('on', s.id === id || (id === 'hero' && s.id === 'stats')); });
    };
    var missing = function () {
      var y = 0, x = 0;
      ids(SITE.cfg).forEach(function (id) {
        show(id);
        y = Math.max(y, app.scrollHeight - app.clientHeight);
        x = Math.max(x, app.scrollWidth - app.clientWidth);
      });
      return { y: y > 1 ? y : 0, x: x > 1 ? x : 0 };
    };
    var lower = function (share) {
      root.style.removeProperty('--fit');
      show('hero');
      var m = map.getBoundingClientRect(), a = app.getBoundingClientRect();
      if (!on || !m.height || m.bottom > a.top + 2) return;      // only where the map sits above the text
      var need = missing().y, room = m.height - Math.max(150, window.innerHeight * share);
      if (need > 0 && room > 0) root.style.setProperty('--fit', Math.ceil(Math.min(need + 2, room)) + 'px');
    };
    lower(0.36);
    var smallest = window.matchMedia('(max-width: 899px)').matches ? 0.86 : 0.76;
    var shrink = 1, left = missing();
    while ((left.y || left.x) && shrink > smallest) {
      shrink = Math.max(smallest, shrink - 0.04);
      root.style.setProperty('--shrink', shrink.toFixed(2));
      left = missing();
    }
    if (left.y) lower(0.24);
    b.dataset.view = view;
    sections.forEach(function (s, i) { s.classList.toggle('on', wasOn[i]); });
    app.scrollTop = scrolled;
  }

  function shift(on, move) {
    [['views', 'views'], ['app', 'app'], ['particles-js', 'particles-js'], ['clocks', 'particles-js']].forEach(function (pair) {
      var el = document.getElementById(pair[0]), d = (on && move && move[pair[1]]) || null;
      if (!el) return;
      if (!d || (!d.x && !d.y)) { el.style.removeProperty('translate'); return; }
      var zoom = parseFloat(getComputedStyle(el).zoom) || 1;
      el.style.removeProperty('translate');
      var x = (d.x || 0) * window.innerWidth / 100, y = (d.y || 0) * window.innerHeight / 100;
      var r = visible(el);
      if (r) {
        x = Math.max(Math.min(0, -r.left), Math.min(x, Math.max(0, window.innerWidth - r.right)));
        y = Math.max(Math.min(0, -r.top), Math.min(y, Math.max(0, window.innerHeight - r.bottom)));
      }
      el.style.setProperty('translate', (x / zoom) + 'px ' + (y / zoom) + 'px');
    });
  }

  var unfolded = '';
  function unfoldKey() {
    var b = document.body;
    return [window.innerWidth, window.innerHeight, b.dataset.layout, SITE.lang, b.classList.contains('compact'),
      b.classList.contains('editing'), b.classList.contains('ed-bottom'), b.classList.contains('wide')].join();
  }

  function fold() {
    [].forEach.call(document.querySelectorAll('#app .more-text.auto'), function (d) {
      d.classList.remove('auto');
      d.open = false;
      [].forEach.call(d.querySelectorAll('.more-body p'), function (p) { p.classList.remove('lead'); });
    });
  }

  function unfold() {
    var b = document.body, app = document.getElementById('app');
    if (!app || !b.classList.contains('compact')) return;   // pages that scroll as a whole keep the button
    var texts = [].slice.call(app.querySelectorAll('section > .wrap .more-text')).filter(function (d) { return !d.open; });
    if (!texts.length) return;
    var sections = [].slice.call(app.children).filter(function (s) { return s.tagName === 'SECTION'; });
    var wasOn = sections.map(function (s) { return s.classList.contains('on'); });
    var view = b.dataset.view, scrolled = app.scrollTop;
    texts.forEach(function (d) {
      var sec = d.closest('section');
      b.dataset.view = sec.id;
      sections.forEach(function (s) { s.classList.toggle('on', s === sec); });
      d.open = true;
      d.classList.add('auto');
      [].forEach.call(d.querySelectorAll('.more-body p'), function (p) { p.classList.add('lead'); });
      var fits = app.scrollHeight - app.clientHeight <= 1 && app.scrollWidth - app.clientWidth <= 1;
      if (!fits) {
        d.open = false;
        d.classList.remove('auto');
        [].forEach.call(d.querySelectorAll('.more-body p'), function (p) { p.classList.remove('lead'); });
      }
    });
    b.dataset.view = view;
    sections.forEach(function (s, i) { s.classList.toggle('on', wasOn[i]); });
    app.scrollTop = scrolled;
  }

  function visible(el) {
    var parts = el.id === 'app' ? el.querySelectorAll('section.on :is(h1, h2, h3, p, li, .btn, .stat, .card, .ref-card, .answer, .qr)')
      : el.id === 'views' && el.querySelector('.dial') ? [el.querySelector('.dial')] : [el];
    var out = null;
    [].forEach.call(parts, function (p) {
      var r = p.getBoundingClientRect();
      if (!r.width || !r.height) return;
      if (!out) out = { left: r.left, top: r.top, right: r.right, bottom: r.bottom };
      out.left = Math.min(out.left, r.left); out.top = Math.min(out.top, r.top);
      out.right = Math.max(out.right, r.right); out.bottom = Math.max(out.bottom, r.bottom);
    });
    return out;
  }

  function arrange() {
    if (typeof SITE === 'undefined') return;   // app.js has not run yet (fonts or a resize came first)
    var cfg = SITE.cfg, b = document.body;
    if (!cfg) return;
    var p = position(cfg);
    var on = b.classList.contains('compact') && !window.matchMedia('(max-width: 899px)').matches;
    var boxes = ['views', 'particles-js', 'clocks', 'app'].map(function (id) { return document.getElementById(id); }).filter(Boolean);
    var PROPS = ['left', 'top', 'right', 'bottom', 'width', 'height'];
    boxes.forEach(function (el) { PROPS.forEach(function (x) { el.style.removeProperty(x); }); el.style.removeProperty('translate'); });
    scaleScreen(b.classList.contains('compact'), cfg);
    var k = unfoldKey();
    if (k !== unfolded) fold();
    fitStage(on);
    if (k !== unfolded) { unfolded = k; unfold(); }
    b.classList.toggle('mirrored', !!(on && p.mirror));
    b.classList.toggle('flipped', !!(on && p.flip));
    b.classList.toggle('swap-inner', !!(on && p.inner));
    if (on && (p.mirror || p.flip)) {
      var seen = boxes.map(function (el) { return { el: el, r: el.getBoundingClientRect() }; })
        .filter(function (x) { return x.r.width > 0 && x.r.height > 0; });
      var min = function (k) { return Math.min.apply(null, seen.map(function (x) { return x.r[k]; })); };
      var max = function (k) { return Math.max.apply(null, seen.map(function (x) { return x.r[k]; })); };
      var left = min('left'), right = max('right'), top = min('top'), bottom = max('bottom');
      seen.forEach(function (x) {
        var set = function (k, v) { x.el.style.setProperty(k, v, 'important'); };
        set('left', (p.mirror ? left + right - x.r.right : x.r.left) + 'px');
        set('top', (p.flip ? top + bottom - x.r.bottom : x.r.top) + 'px');
        set('width', x.r.width + 'px');
        set('height', x.r.height + 'px');
        set('right', 'auto');
        set('bottom', 'auto');
      });
    }
    shift(on, p.move);
    document.dispatchEvent(new CustomEvent('views:arranged'));
  }

  var queued = 0, late = 0;
  function rearrange() {
    cancelAnimationFrame(queued);
    clearTimeout(late);
    queued = requestAnimationFrame(arrange);
    late = setTimeout(arrange, 350);
  }
  window.addEventListener('resize', rearrange);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { fitted = ''; rearrange(); });
  new MutationObserver(rearrange).observe(document.body, { attributes: true, attributeFilter: ['class', 'style'] });

  function ids(cfg) {
    return (cfg.sections || []).filter(function (s) {
      return s.visible && s.id !== 'stats' && RENDER[s.id];
    }).map(function (s) { return s.id; });
  }

  function label(cfg, id) {
    var c = currentContent(cfg);
    var link = (c.nav || []).filter(function (n) { return n.href === '#' + id; })[0];
    if (link) return link.label;
    if (id === 'hero') return (c.ui || {}).start || 'Start';
    return (c[id] || {}).title || id;
  }

  function menu(cfg, list, kind) {
    var box = document.getElementById('views');
    var step = 360 / Math.max(1, list.length);
    var at = Math.max(0, list.indexOf(current));
    needle += ((at * step - needle) % 360 + 540) % 360 - 180;
    var signature = kind + '|' + list.map(function (id) { return id + '=' + label(cfg, id); }).join('|');
    if (signature !== built || !box.firstChild) {
      built = signature;
      var buttons = list.map(function (id, i) {
        var deg = Math.round(i * step);
        return '<button type="button" role="tab" data-view="' + esc(id) + '" style="--a:' + deg + 'deg">' +
          '<span class="v-deg">' + ('00' + deg).slice(-3) + '°</span>' +
          '<span class="v-name">' + esc(label(cfg, id)) + '</span></button>';
      }).join('');
      box.className = 'views views-' + kind;
      box.setAttribute('role', 'tablist');
      box.innerHTML = kind === 'dial' || kind === 'arc'
        ? '<div class="dial"><span class="dial-ticks" aria-hidden="true"></span><span class="dial-needle" aria-hidden="true"></span><span class="dial-hover" aria-hidden="true"></span>' +
          '<span class="dial-core" aria-hidden="true">360°</span>' + buttons + '</div>'
        : buttons;
    }
    box.style.setProperty('--needle', needle + 'deg');
    if (!box._hoverWired) {
      box._hoverWired = true;
      var hov = function (e) {
        var b = e.target.closest && e.target.closest('.dial button[data-view]'), dial = box.querySelector('.dial');
        if (!dial) return;
        if (b) dial.style.setProperty('--hov', b.style.getPropertyValue('--a'));
        dial.classList.toggle('hov', !!b);
      };
      box.addEventListener('mouseover', hov);
      box.addEventListener('focusin', hov);
      box.addEventListener('mouseleave', function () { var d = box.querySelector('.dial'); if (d) d.classList.remove('hov'); });
      box.addEventListener('focusout', function () { var d = box.querySelector('.dial'); if (d) d.classList.remove('hov'); });
    }
    [].forEach.call(box.querySelectorAll('[data-view]'), function (b) {
      var on = b.dataset.view === current;
      b.setAttribute('aria-selected', on);
      b.tabIndex = on ? 0 : -1;
    });
  }

  function paint() {
    var cfg = SITE.cfg, list = ids(cfg);
    if (list.indexOf(current) < 0) current = list[0] || 'hero';
    [].forEach.call(document.querySelectorAll('#app > section'), function (s) {
      var on = s.id === current || (current === 'hero' && s.id === 'stats');
      s.classList.toggle('on', on);
    });
    document.body.dataset.view = current;
    menu(cfg, list, MENU[mode(cfg)]);
    if (typeof MapScenes !== 'undefined') MapScenes.view(current, list.indexOf(current) * 360 / Math.max(1, list.length));
    openCards();
    arrange();
  }

  function openCards() {
    ['services', 'references'].forEach(function (id) {
      var cards = document.querySelectorAll('#' + id + ' .card, #' + id + ' .ref-card');
      var n = Math.min(open[id] || 0, cards.length - 1);
      [].forEach.call(cards, function (c, i) {
        c.classList.toggle('open', i === n);
        c.setAttribute('tabindex', '0');
        c.setAttribute('aria-expanded', i === n);
      });
    });
  }

  function show(id) {
    if (ids(SITE.cfg).indexOf(id) < 0) return;
    current = id;
    paint();
    var app = document.getElementById('app');
    if (app) app.scrollTop = 0;
    if (typeof Game !== 'undefined') Game.draw();
  }

  function clocks(cfg) {
    var box = document.getElementById('clocks');
    var L = cfg.layout || {};
    box.hidden = mode(cfg) === 'classic' || !L.clocks_on;
    document.body.classList.toggle('no-clocks', box.hidden);
    if (box.hidden) { box.innerHTML = ''; return; }
    var locale = SITE.lang === 'de' ? 'de-DE' : 'en-GB';
    box.innerHTML = (L.clocks || []).map(function (c, i) {
      var time = '';
      try {
        time = new Intl.DateTimeFormat(locale, { hour: '2-digit', minute: '2-digit', timeZone: c.tz }).format(new Date());
      } catch (e) {
      }
      return '<button type="button" class="clock' + (i === 0 ? ' hub' : '') + '" data-iso="' + esc(c.iso) + '">' +
        '<span class="clock-city">' + esc(c.name) + '</span><span class="clock-time">' + esc(time) + '</span></button>';
    }).join('');
  }

  function apply(cfg) {
    var m = mode(cfg), compact = m !== 'classic', b = document.body;
    var before = b.dataset.layout;
    fitted = '';                 // texts may have changed: measure again
    b.classList.toggle('compact', compact);
    MODES.forEach(function (x) { b.classList.toggle('layout-' + x, x === m); });
    b.dataset.layout = m;
    document.getElementById('views').hidden = !compact;
    if (compact) { window.scrollTo(0, 0); paint(); }
    clearInterval(timer);
    clocks(cfg);
    arrange();
    rearrange();
    timer = setInterval(function () { clocks(SITE.cfg); }, 15000);   // new time, same box
    if (before && before !== m) startParticles(cfg);
  }

  function reveal(selector) {
    if (!document.body.classList.contains('compact') || !selector) return;
    var m = /^#([a-z]+)/.exec(selector);
    var id = m && m[1] === 'stats' ? 'hero' : m && m[1];
    if (id && id !== current && ids(SITE.cfg).indexOf(id) >= 0) show(id);
  }

  document.addEventListener('click', function (ev) {
    if (!ev.target.closest) return;
    var tab = ev.target.closest('#views [data-view]');
    if (tab) { show(tab.dataset.view); return; }
    var clock = ev.target.closest('#clocks [data-iso]');
    if (clock) {
      ev.stopPropagation();
      if (clock.dataset.iso && typeof CountryPreview !== 'undefined') CountryPreview.openIso(clock.dataset.iso);
      return;
    }
    if (!document.body.classList.contains('compact')) return;
    var card = ev.target.closest('#services .card, #references .ref-card');
    if (card) {
      var section = card.closest('section').id;
      open[section] = [].indexOf.call(card.parentNode.children, card);
      openCards();
    }
    var link = ev.target.closest('a[href^="#"]');
    if (link) {
      var id = link.getAttribute('href').slice(1);
      if (ids(SITE.cfg).indexOf(id) >= 0) { ev.preventDefault(); show(id); }
    }
  }, true);

  document.addEventListener('keydown', function (ev) {
    if (!ev.target.closest) return;
    if (ev.target.closest('#views') && /^Arrow/.test(ev.key)) {
      var list = ids(SITE.cfg), step = /Right|Down/.test(ev.key) ? 1 : -1;
      show(list[(list.indexOf(current) + step + list.length) % list.length]);
      var active = document.querySelector('#views [aria-selected="true"]');
      if (active) active.focus();
      ev.preventDefault();
    } else if ((ev.key === 'Enter' || ev.key === ' ') && ev.target.matches('.card, .ref-card')) {
      ev.target.click();
      ev.preventDefault();
    }
  });

  var asked = new URLSearchParams(location.search).get('view');
  if (asked) current = asked;

  return { apply: apply, show: show, reveal: reveal, mode: mode, arrange: arrange };
})();
