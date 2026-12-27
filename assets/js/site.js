/* Xingpeng Sun, homepage. No dependencies.
   The current section in the menu, nothing else. */
(function () {
  'use strict';
  var doc = document, root = doc.documentElement;
  var mq = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : { matches: false };
  var reduce = mq.matches;

  /* ---------- 2. Current section in the nav ---------- */
  var links = [].slice.call(doc.querySelectorAll('.menu a[href^="#"]'));
  var targets = links.map(function (a) { return doc.getElementById(a.getAttribute('href').slice(1)); });
  var spyQueued = false;
  function spy() {
    spyQueued = false;
    var line = window.innerHeight * 0.35, cur = 0;
    targets.forEach(function (el, i) { if (el && el.getBoundingClientRect().top <= line) cur = i; });
    if (window.innerHeight + window.scrollY >= doc.body.scrollHeight - 4) cur = links.length - 1;
    links.forEach(function (a, i) {
      if (i === cur) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current');
    });
  }
  if (links.length) {
    window.addEventListener('scroll', function () { if (!spyQueued) { spyQueued = true; requestAnimationFrame(spy); } }, { passive: true });
    spy();
  }

})();
