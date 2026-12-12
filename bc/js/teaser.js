var Teaser = (function () {

  var observer = null;

  function seen(entries) {
    entries.forEach(function (e) {
      if (!(e.isIntersecting && e.intersectionRatio > 0.33)) e.target.pause();
    });
  }

  function wire() {
    if (observer) observer.disconnect();
    var videos = document.querySelectorAll('video.gcip-video');
    if (!videos.length) return;
    observer = 'IntersectionObserver' in window ? new IntersectionObserver(seen, { threshold: [0, 0.33, 0.6] }) : null;
    [].forEach.call(videos, function (v) {
      var fig = v.parentNode, play = fig.querySelector('.gcip-play'), btn = fig.querySelector('.gcip-sound');
      v.muted = true;
      if (observer) observer.observe(v);
      function state() { fig.classList.toggle('playing', !v.paused && !v.ended); }
      v.addEventListener('play', state); v.addEventListener('pause', state); v.addEventListener('ended', state);
      function sound(on) {
        v.muted = !on;
        if (!btn) return;
        btn.setAttribute('aria-pressed', on);
        btn.setAttribute('aria-label', on ? btn.dataset.off : btn.dataset.on);
        btn.classList.toggle('on', on);
      }
      if (play) play.addEventListener('click', function () {
        if (!btn || !btn.dataset.touched) sound(true);
        var p = v.play(); if (p && p.catch) p.catch(function () { sound(false); v.play(); });
      });
      v.addEventListener('click', function () { if (!v.paused && play) v.pause(); });
      if (btn) btn.addEventListener('click', function () { btn.dataset.touched = '1'; sound(v.muted); });
      state();
    });
  }

  return { wire: wire };
})();
