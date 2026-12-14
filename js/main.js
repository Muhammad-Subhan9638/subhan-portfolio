/**
 * Muhammad Subhan | Portfolio
 * Plain UI behaviour + a small set of GSAP animations:
 *   1. Hero headline switches on like a lit sign, then the project screenshots settle in
 *   2. Project cards reveal once as you reach them; filters re-flow with GSAP Flip
 *   3. PageSpeed meter counts from 54 to 92
 *   4. Experience timeline fills as you scroll
 * Everything works without GSAP, and motion is skipped for people who prefer reduced motion.
 */
(function () {
  'use strict';

  var root = document.documentElement;
  var prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  var hasGsap = typeof window.gsap !== 'undefined';

  /* ---------- Header: solid background once the page scrolls ---------- */
  var header = document.querySelector('.site-header');
  function onScroll() { header.classList.toggle('is-scrolled', window.scrollY > 8); }
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  /* ---------- Mobile menu ---------- */
  var menuBtn = document.querySelector('.menu-btn');
  var nav = document.getElementById('site-nav');
  function setMenu(open) {
    nav.classList.toggle('is-open', open);
    menuBtn.setAttribute('aria-expanded', String(open));
  }
  menuBtn.addEventListener('click', function () { setMenu(!nav.classList.contains('is-open')); });
  nav.querySelectorAll('a').forEach(function (link) {
    link.addEventListener('click', function () { setMenu(false); });
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && nav.classList.contains('is-open')) { setMenu(false); menuBtn.focus(); }
  });

  /* ---------- Toast + copy email ---------- */
  var toast = document.querySelector('.toast');
  var toastTimer;
  function showToast(message) {
    toast.textContent = message;
    toast.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toast.classList.remove('is-visible'); }, 2600);
  }
  document.querySelectorAll('[data-copy]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var text = btn.getAttribute('data-copy');
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(
          function () { showToast('Email copied'); },
          function () { showToast('Copy failed. The email is ' + text); }
        );
      } else {
        showToast('Copy failed. The email is ' + text);
      }
    });
  });

  /* ---------- Project filters ---------- */
  var filters = document.querySelectorAll('.filter');
  var items = Array.prototype.slice.call(document.querySelectorAll('.work-item'));

  function applyFilter(value) {
    items.forEach(function (item) {
      item.hidden = !(value === 'all' || item.dataset.platform === value);
    });
  }

  filters.forEach(function (btn) {
    btn.addEventListener('click', function () {
      if (btn.getAttribute('aria-pressed') === 'true') return;
      var value = btn.dataset.filter;
      filters.forEach(function (b) { b.setAttribute('aria-pressed', String(b === btn)); });

      if (hasGsap && window.Flip && !prefersReduced.matches) {
        var state = Flip.getState(items);
        applyFilter(value);
        Flip.from(state, {
          duration: 0.55,
          ease: 'power2.inOut',
          absolute: true,
          onEnter: function (els) {
            return gsap.fromTo(els, { opacity: 0, scale: 0.96 }, { opacity: 1, scale: 1, y: 0, duration: 0.45, ease: 'power2.out' });
          },
          onLeave: function (els) {
            return gsap.to(els, { opacity: 0, scale: 0.96, duration: 0.3 });
          },
          onComplete: function () { ScrollTrigger.refresh(); }
        });
      } else {
        applyFilter(value);
      }
    });
  });

  /* ---------- GSAP motion ---------- */
  if (!hasGsap) {
    root.classList.remove('is-intro');
    return;
  }

  gsap.registerPlugin(ScrollTrigger, Flip);
  var mm = gsap.matchMedia();

  mm.add('(prefers-reduced-motion: no-preference)', function () {
    root.classList.add('has-motion');

    /* 1. Hero: the headline flickers on like a sign, then the rest settles in */
    var hero = document.querySelector('.hero');
    var h1 = hero.querySelector('h1');
    var lines = h1.querySelectorAll('.line');

    gsap.set(h1, { '--lit': 0 });
    gsap.set(hero, { '--spill': 0 });

    // Drop the CSS hidden state first so .from() tweens read the real end values.
    // They render their start state in this same tick, so nothing flashes.
    root.classList.remove('is-intro');

    var intro = gsap.timeline({ defaults: { ease: 'power3.out' }, delay: 0.15 });
    intro
      .from(lines, { opacity: 0, y: 22, duration: 0.8, stagger: 0.09 })
      .to(h1, {
        keyframes: [
          { '--lit': 0.7, duration: 0.07 },
          { '--lit': 0.1, duration: 0.06 },
          { '--lit': 0.9, duration: 0.07 },
          { '--lit': 0.35, duration: 0.05 },
          { '--lit': 1, duration: 0.6, ease: 'power2.out' }
        ]
      }, '-=0.25')
      .to(hero, { '--spill': 1, duration: 0.9, ease: 'power2.out' }, '<0.25')
      .from(['.hero-lede', '.hero-actions', '.hero-note'], { opacity: 0, y: 14, duration: 0.7, stagger: 0.08 }, '<-0.2')
      .from('.hero-shot', { opacity: 0, y: 60, rotation: 0, duration: 1, stagger: 0.12, ease: 'power3.out' }, '<0.1');

    /* 2. Project cards: reveal once, in small groups */
    gsap.set(items, { opacity: 0, y: 30 });
    ScrollTrigger.batch(items, {
      start: 'top 88%',
      once: true,
      onEnter: function (batch) {
        gsap.to(batch, { opacity: 1, y: 0, duration: 0.8, stagger: 0.12, ease: 'power2.out', overwrite: true });
      }
    });

    /* 3. PageSpeed meter: 54 -> 92 */
    var speed = document.querySelector('.speed');
    if (speed) {
      var num = speed.querySelector('.speed-num');
      var fill = speed.querySelector('.speed-fill');
      var from = Number(num.dataset.from);
      var to = Number(num.dataset.to);
      var counter = { value: from };
      num.textContent = from;
      gsap.set(fill, { width: from + '%' });

      ScrollTrigger.create({
        trigger: speed,
        start: 'top 80%',
        once: true,
        onEnter: function () {
          gsap.to(counter, {
            value: to,
            duration: 1.8,
            ease: 'power2.out',
            onUpdate: function () { num.textContent = Math.round(counter.value); }
          });
          gsap.to(fill, { width: to + '%', duration: 1.8, ease: 'power2.out' });
        }
      });
    }

    /* 4. Experience timeline fills with scroll; each role lights up as it's reached */
    gsap.fromTo('.timeline-progress', { scaleY: 0 }, {
      scaleY: 1,
      ease: 'none',
      scrollTrigger: { trigger: '.timeline', start: 'top 65%', end: 'bottom 65%', scrub: 0.6 }
    });
    document.querySelectorAll('.role').forEach(function (role) {
      ScrollTrigger.create({
        trigger: role,
        start: 'top 65%',
        onEnter: function () { role.classList.add('is-lit'); },
        onLeaveBack: function () { role.classList.remove('is-lit'); }
      });
    });

    return function () {
      root.classList.remove('has-motion');
      document.querySelectorAll('.role').forEach(function (r) { r.classList.remove('is-lit'); });
      var n = document.querySelector('.speed-num');
      if (n) n.textContent = n.dataset.to;
    };
  });

  mm.add('(prefers-reduced-motion: reduce)', function () {
    root.classList.remove('is-intro');
  });
})();
