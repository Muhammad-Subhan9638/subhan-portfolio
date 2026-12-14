/**
 * Muhammad Subhan | Portfolio
 * Plain UI behaviour + a small set of GSAP animations:
 *   1. Hero: text staggers in, the ring and store screenshots settle, tool badges pop in and float gently
 *   2. Hero stats and the PageSpeed card count up
 *   3. Service and project cards reveal once as you reach them; filters re-flow with GSAP Flip
 *   4. Skill bars fill, and the experience timeline draws as you scroll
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
  var projects = Array.prototype.slice.call(document.querySelectorAll('.project'));

  function applyFilter(value) {
    projects.forEach(function (item) {
      item.hidden = !(value === 'all' || item.dataset.platform === value);
    });
  }

  filters.forEach(function (btn) {
    btn.addEventListener('click', function () {
      if (btn.getAttribute('aria-pressed') === 'true') return;
      var value = btn.dataset.filter;
      filters.forEach(function (b) { b.setAttribute('aria-pressed', String(b === btn)); });

      if (hasGsap && window.Flip && !prefersReduced.matches) {
        var state = Flip.getState(projects);
        applyFilter(value);
        Flip.from(state, {
          duration: 0.55,
          ease: 'power2.inOut',
          absolute: true,
          onEnter: function (els) {
            return gsap.fromTo(els, { opacity: 0, scale: 0.95 }, { opacity: 1, scale: 1, y: 0, duration: 0.45, ease: 'power2.out' });
          },
          onLeave: function (els) {
            return gsap.to(els, { opacity: 0, scale: 0.95, duration: 0.3 });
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

  // Counts a number up inside an element, e.g. 0 -> 125
  function countUp(el, opts) {
    var to = Number(el.dataset.count || el.dataset.to);
    var from = Number(el.dataset.from || 0);
    var obj = { v: from };
    el.textContent = from;
    return gsap.to(obj, Object.assign({
      v: to,
      duration: 1.6,
      ease: 'power2.out',
      onUpdate: function () { el.textContent = Math.round(obj.v); }
    }, opts || {}));
  }

  var mm = gsap.matchMedia();

  mm.add('(prefers-reduced-motion: no-preference)', function () {
    root.classList.add('has-motion');

    /* 1. Hero intro */
    // Drop the CSS hidden state first so .from() tweens read the real end values.
    // They render their start state in this same tick, so nothing flashes.
    root.classList.remove('is-intro');

    var intro = gsap.timeline({ defaults: { ease: 'power3.out' }, delay: 0.1 });
    intro
      .from('.hero-in', { opacity: 0, y: 24, duration: 0.8, stagger: 0.08 })
      .from('.hero-ring', { opacity: 0, scale: 0.85, duration: 1.1, ease: 'power2.out' }, 0.2)
      .from('.hero-shot', { opacity: 0, y: 50, rotation: 0, duration: 1, stagger: 0.15 }, 0.35)
      .from('.badge', { opacity: 0, scale: 0.6, duration: 0.5, stagger: 0.08, ease: 'back.out(1.8)' }, 0.8);

    // Stats count up as they appear
    document.querySelectorAll('.stats [data-count]').forEach(function (el, i) {
      intro.add(countUp(el, { duration: 1.4 }), 0.6 + i * 0.08);
    });

    // Badges float gently after they land
    gsap.utils.toArray('.badge').forEach(function (badge, i) {
      gsap.to(badge, {
        y: i % 2 ? 8 : -8,
        duration: 2.4 + i * 0.3,
        ease: 'sine.inOut',
        repeat: -1,
        yoyo: true,
        delay: 1.4 + i * 0.15
      });
    });

    /* 2. Cards reveal once, in small groups */
    var cards = gsap.utils.toArray('.service, .project');
    gsap.set(cards, { opacity: 0, y: 30 });
    ScrollTrigger.batch(cards, {
      start: 'top 88%',
      once: true,
      onEnter: function (batch) {
        gsap.to(batch, { opacity: 1, y: 0, duration: 0.75, stagger: 0.1, ease: 'power2.out', overwrite: true });
      }
    });

    /* 3. PageSpeed card */
    var speedNum = document.querySelector('.speed-num');
    var speedFill = document.querySelector('.speed-fill');
    if (speedNum) {
      speedNum.textContent = speedNum.dataset.from;
      gsap.set(speedFill, { width: speedNum.dataset.from + '%' });
      ScrollTrigger.create({
        trigger: '.speed-card',
        start: 'top 80%',
        once: true,
        onEnter: function () {
          countUp(speedNum, { duration: 1.8 });
          gsap.to(speedFill, { width: speedNum.dataset.to + '%', duration: 1.8, ease: 'power2.out' });
        }
      });
    }

    /* 4. Skill bars fill */
    var fills = gsap.utils.toArray('.skill-fill');
    gsap.set(fills, { scaleX: 0, transformOrigin: 'left center' });
    ScrollTrigger.create({
      trigger: '.skill-list',
      start: 'top 82%',
      once: true,
      onEnter: function () {
        gsap.to(fills, { scaleX: 1, duration: 1.2, stagger: 0.08, ease: 'power3.out' });
      }
    });

    return function () {
      root.classList.remove('has-motion');
      document.querySelectorAll('[data-count]').forEach(function (el) { el.textContent = el.dataset.count; });
      if (speedNum) speedNum.textContent = speedNum.dataset.to;
    };
  });

  /* 5. Timeline draws left to right on desktop, top to bottom when stacked.
        Each role's dot lights up when the line reaches it. */
  mm.add({
    motion: '(prefers-reduced-motion: no-preference)',
    stacked: '(max-width: 760px)'
  }, function (ctx) {
    if (!ctx.conditions.motion) return;

    var stacked = ctx.conditions.stacked;
    var track = document.querySelector('.timeline-track');
    var roles = gsap.utils.toArray('.role');

    function lightRoles(progress) {
      var reach = stacked ? progress * track.offsetHeight + track.offsetTop : progress * track.offsetWidth;
      roles.forEach(function (role) {
        var dot = stacked ? role.offsetTop + 4 : role.offsetLeft;
        role.classList.toggle('is-lit', reach >= dot - 2);
      });
    }

    var axis = stacked ? 'scaleY' : 'scaleX';
    var fromVars = {}; fromVars[axis] = 0;
    var toVars = {
      ease: 'none',
      scrollTrigger: {
        trigger: '.timeline',
        start: 'top 75%',
        end: stacked ? 'bottom 70%' : 'top 30%',
        scrub: 0.6,
        onUpdate: function (self) { lightRoles(self.progress); },
        onRefresh: function (self) { lightRoles(self.progress); }
      }
    };
    toVars[axis] = 1;
    gsap.fromTo('.timeline-progress', fromVars, toVars);

    return function () { roles.forEach(function (r) { r.classList.remove('is-lit'); }); };
  });

  mm.add('(prefers-reduced-motion: reduce)', function () {
    root.classList.remove('is-intro');
  });
})();
