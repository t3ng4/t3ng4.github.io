var Game = (function () {

  var FIELDS = 12, HEAD_START = 3;
  var state = { step: 0, team: 0, hacker: HEAD_START, answered: null };

  function reset() { state = { step: 0, team: 0, hacker: HEAD_START, answered: null }; }

  function ring() {
    var dots = '';
    for (var i = 0; i < FIELDS; i++) {
      var cls = i === state.hacker % FIELDS ? ' hacker' : i === state.team % FIELDS ? ' team' : '';
      var a = i * 360 / FIELDS;
      dots += '<span class="field' + cls + '" style="--a:' + a + 'deg"></span>';
    }
    return '<div class="ring-board" aria-hidden="true">' + dots + '<span class="ring-gap">' + (state.hacker - state.team) + '</span></div>';
  }

  function draw() {
    var box = document.getElementById('game-box');
    if (!box) return;
    var c = currentContent(SITE.cfg).game || {};
    var list = c.questions || [];
    var gap = state.hacker - state.team;
    var done = gap <= 0 || state.step >= list.length;
    var body;
    if (!list.length) {
      body = '';
    } else if (done && state.answered === null) {
      body = '<p class="game-q">' + esc(gap <= 0 ? c.won : c.lost) + '</p>' +
        '<button type="button" class="btn btn-sm btn-ghost" data-game="again"><span>' + esc(c.again) + '</span></button>';
    } else {
      var q = list[Math.min(state.step, list.length - 1)];
      var answer = function (key) {
        var cls = '';
        if (state.answered !== null) cls = q.right === key ? ' right' : state.answered === key ? ' wrong' : '';
        return '<button type="button" class="answer' + cls + '" data-game="' + key + '"' +
          (state.answered !== null ? ' disabled' : '') + '>' + esc(q[key]) + '</button>';
      };
      body = '<p class="game-q">' + esc(q.q) + '</p><div class="answers">' + answer('a') + answer('b') + '</div>' +
        (state.answered === null ? '' :
          '<p class="game-why">' + esc(q.why) + '</p>' +
          '<button type="button" class="btn btn-sm" data-game="next"><span>' + esc(c.next) + '</span></button>');
    }
    box.innerHTML = ring() + '<div class="game-play" aria-live="polite">' +
      '<p class="game-legend"><span class="key team"></span>' + esc(c.team) + ' <span class="key hacker"></span>' + esc(c.hacker) + '</p>' +
      body + '</div>';
  }

  function act(what) {
    var list = (currentContent(SITE.cfg).game || {}).questions || [];
    if (what === 'again') reset();
    else if (what === 'next') { state.step++; state.answered = null; }
    else if (state.answered === null && list[state.step]) {
      state.answered = what;
      if (list[state.step].right === what) state.team++; else state.hacker++;
    }
    draw();
  }

  document.addEventListener('click', function (ev) {
    var b = ev.target.closest && ev.target.closest('[data-game]');
    if (b) act(b.dataset.game);
  });

  return { draw: draw, reset: reset };
})();
