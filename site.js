(function () {
  'use strict';
  var $ = function (s) { return document.querySelector(s); };
  var all = function (s) { return [].slice.call(document.querySelectorAll(s)); };
  var calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // reveal on scroll
  var reveal = all('.r');
  if (window.IntersectionObserver) {
    var seen = new IntersectionObserver(function (list) {
      list.forEach(function (e) { if (e.isIntersecting || e.boundingClientRect.top < 0) { e.target.classList.add('on'); seen.unobserve(e.target); } });
    }, { threshold: .05 });
    reveal.forEach(function (el) { seen.observe(el); });
  } else reveal.forEach(function (el) { el.classList.add('on'); });

  // progress beam and guide line
  var beam = $('#beam'), steps = $('.steps'), fill = $('.line i');
  function scrolled() {
    var max = document.documentElement.scrollHeight - innerHeight;
    beam.style.transform = 'scaleX(' + (max > 0 ? scrollY / max : 0) + ')';
    var box = steps.getBoundingClientRect();
    fill.style.transform = 'scaleY(' + Math.min(1, Math.max(0, (innerHeight * .65 - box.top) / box.height)) + ')';
  }
  addEventListener('scroll', scrolled, { passive: true });
  scrolled();

  all('[data-copy]').forEach(function (b) {
    b.onclick = function () {
      navigator.clipboard.writeText(b.getAttribute('data-copy')).then(function () {
        b.textContent = 'Copied ✓';
        setTimeout(function () { b.textContent = 'Copy'; }, 1500);
      });
    };
  });

  // everything below is decoration
  if (calm) return;

  var verbs = ['Browse', 'Search', 'Stream', 'Share'], v = 0, verb = $('#verb');
  setInterval(function () {
    v = (v + 1) % verbs.length;
    verb.textContent = verbs[v];
    verb.classList.remove('pop'); void verb.offsetWidth; verb.classList.add('pop');
  }, 1800);

  var mock = $('.mock'), tilt = $('.tilt');
  mock.addEventListener('pointermove', function (e) {
    var b = mock.getBoundingClientRect();
    tilt.style.transform = 'rotateY(' + ((e.clientX - b.left) / b.width - .5) * 14 + 'deg) rotateX(' + (.5 - (e.clientY - b.top) / b.height) * 10 + 'deg)';
  });
  mock.addEventListener('pointerleave', function () { tilt.style.transform = ''; });

  // files drifting up, joined by lines when close
  var c = $('#sky'), g = c.getContext('2d'), W, H, dots = [], mx = -999, my = -999, width = 0;
  function size() {
    var d = Math.min(devicePixelRatio || 1, 2);
    W = innerWidth; H = innerHeight; c.width = W * d; c.height = H * d; g.setTransform(d, 0, 0, d, 0, 0);
    if (W === width) return;
    width = W; dots = [];
    for (var i = 0, n = Math.min(70, W / 16); i < n; i++) dots.push({ x: Math.random() * W, y: Math.random() * H, vx: (Math.random() - .5) * .3, vy: -.12 - Math.random() * .35, s: 2 + Math.random() * 4 });
  }
  addEventListener('resize', size);
  addEventListener('pointermove', function (e) { mx = e.clientX; my = e.clientY; }, { passive: true });
  size();
  (function draw() {
    g.clearRect(0, 0, W, H);
    dots.forEach(function (p, i) {
      p.x += p.vx; p.y += p.vy;
      if (p.y < -10) { p.y = H + 10; p.x = Math.random() * W; }
      if (p.x < -10) p.x = W + 10; else if (p.x > W + 10) p.x = -10;
      g.fillStyle = 'rgba(122,180,255,.45)';
      g.fillRect(p.x, p.y, p.s, p.s * 1.25);
      for (var j = i + 1; j <= dots.length; j++) {
        var q = j === dots.length ? { x: mx, y: my } : dots[j], dx = p.x - q.x, dy = p.y - q.y, d = dx * dx + dy * dy;
        if (d < 14000) { g.strokeStyle = 'rgba(120,150,255,' + (.22 * (1 - d / 14000)) + ')'; g.beginPath(); g.moveTo(p.x, p.y); g.lineTo(q.x, q.y); g.stroke(); }
      }
    });
    requestAnimationFrame(draw);
  })();
})();
