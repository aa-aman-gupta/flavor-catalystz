/* Flavor Catalystz — homepage interactions (vanilla JS, no dependencies)
   1. Motion state (pause button + prefers-reduced-motion)
   2. Header (transparent over hero, mobile menu)
   3. Hero rotating word
   4. Process steps (auto-play, hover/click, mobile accordion)
   5. Services rail dots (mobile)
   6. Enquiry form + newsletter
*/
(function () {
  'use strict';

  var root = document.documentElement;
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  var phone = window.matchMedia('(max-width: 760px)');

  /* 1. Motion state ------------------------------------------------------ */
  var video = document.querySelector('[data-hero-video]');
  var motionToggle = document.querySelector('[data-motion-toggle]');

  function isPaused() { return root.classList.contains('is-paused'); }

  function setPaused(paused) {
    root.classList.toggle('is-paused', paused);
    if (motionToggle) {
      motionToggle.setAttribute('aria-label', paused
        ? 'Play background video and animation'
        : 'Pause background video and animation');
    }
    if (video) {
      if (paused) { video.pause(); }
      else { var p = video.play(); if (p && p.catch) { p.catch(function () {}); } }
    }
    var globeSvg = document.querySelector('.hcard__globe');
    if (globeSvg && globeSvg.pauseAnimations) {
      if (paused) { globeSvg.pauseAnimations(); }
      else { globeSvg.unpauseAnimations(); }
    }
  }

  if (reduceMotion.matches) { setPaused(true); }
  if (motionToggle) {
    motionToggle.addEventListener('click', function () { setPaused(!isPaused()); });
  }

  /* 2. Header -------------------------------------------------------------- */
  var header = document.querySelector('[data-header]');
  var menuBtn = document.querySelector('[data-menu-toggle]');
  var mobileNav = document.getElementById('mobile-nav');

  function updateHeader() {
    var scrolled = window.scrollY > 40;
    var menuOpen = menuBtn && menuBtn.getAttribute('aria-expanded') === 'true';
    header.classList.toggle('is-top', !scrolled && !menuOpen);
  }

  function setMenu(open) {
    if (!menuBtn || !mobileNav) { return; }
    menuBtn.setAttribute('aria-expanded', String(open));
    menuBtn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    mobileNav.hidden = !open;
    updateHeader();
  }

  if (header) {
    window.addEventListener('scroll', updateHeader, { passive: true });
    updateHeader();
  }
  if (menuBtn) {
    menuBtn.addEventListener('click', function () {
      setMenu(menuBtn.getAttribute('aria-expanded') !== 'true');
    });
    mobileNav.addEventListener('click', function (e) {
      if (e.target.closest('a')) { setMenu(false); }
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && menuBtn.getAttribute('aria-expanded') === 'true') {
        setMenu(false);
        menuBtn.focus();
      }
    });
  }

  /* 3. Hero rotating word -------------------------------------------------- */
  var rotator = document.querySelector('[data-rotator]');
  if (rotator) {
    var words = rotator.children;
    var wi = 0;
    setInterval(function () {
      if (isPaused() || document.hidden) { return; }
      var prev = words[wi];
      wi = (wi + 1) % words.length;
      for (var i = 0; i < words.length; i++) { words[i].classList.remove('is-out'); }
      prev.classList.remove('is-on');
      prev.classList.add('is-out');
      words[wi].classList.add('is-on');
    }, 2600);
  }

  /* 4. Process steps -------------------------------------------------------- */
  var stepsList = document.querySelector('[data-steps]');
  if (stepsList) {
    var steps = Array.prototype.slice.call(stepsList.querySelectorAll('.step'));
    var STEP_MS = 4200;
    var active = 0;
    var held = false;      // pointer/focus is on a step — auto-play waits
    var inView = false;
    var timer = null;

    function activate(index) {
      active = index;
      steps.forEach(function (step, i) {
        var on = i === index;
        step.classList.toggle('is-on', on);
        step.querySelector('.step__head').setAttribute('aria-expanded', String(on));
      });
    }

    function autoPlayAllowed() {
      return !phone.matches && !held && inView && !isPaused() && !document.hidden;
    }

    function schedule() {
      clearTimeout(timer);
      timer = setTimeout(function () {
        if (autoPlayAllowed()) { activate((active + 1) % steps.length); }
        schedule();
      }, STEP_MS);
    }

    steps.forEach(function (step, i) {
      var head = step.querySelector('.step__head');
      head.addEventListener('click', function () {
        if (phone.matches && step.classList.contains('is-on')) {
          // accordion: tapping the open step closes it
          step.classList.remove('is-on');
          head.setAttribute('aria-expanded', 'false');
          return;
        }
        activate(i);
        schedule();
      });
      step.addEventListener('mouseenter', function () {
        if (phone.matches) { return; }
        held = true;
        stepsList.classList.add('is-held');
        activate(i);
      });
      head.addEventListener('focus', function () {
        if (phone.matches) { return; }
        held = true;
        stepsList.classList.add('is-held');
        activate(i);
      });
    });
    function release() {
      held = false;
      stepsList.classList.remove('is-held');
      // restart the current step's progress bar
      var cur = steps[active];
      cur.classList.remove('is-on');
      void cur.offsetWidth;
      cur.classList.add('is-on');
      schedule();
    }
    stepsList.addEventListener('mouseleave', function () { if (!phone.matches) { release(); } });
    stepsList.addEventListener('focusout', function (e) {
      if (!stepsList.contains(e.relatedTarget) && !phone.matches) { release(); }
    });

    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (entries) {
        inView = entries[0].isIntersecting;
      }, { threshold: 0.25 }).observe(stepsList);
    } else {
      inView = true;
    }
    schedule();
  }

  /* 5. Services rail dots (phones) ------------------------------------------- */
  var rail = document.querySelector('.svc-grid');
  var dots = document.querySelectorAll('.svc-dots span');
  if (rail && dots.length) {
    rail.addEventListener('scroll', function () {
      var cards = rail.children;
      var idx = 0, best = Infinity;
      for (var i = 0; i < cards.length; i++) {
        var d = Math.abs(cards[i].offsetLeft - rail.scrollLeft - 20);
        if (d < best) { best = d; idx = i; }
      }
      dots.forEach(function (dot, i) { dot.classList.toggle('is-on', i === idx); });
    }, { passive: true });
  }

  /* 6. Forms ------------------------------------------------------------------ */
  var form = document.querySelector('[data-enquiry]');
  var success = document.querySelector('[data-form-success]');
  var formError = document.querySelector('[data-form-error]');
  var resetBtn = document.querySelector('[data-form-reset]');

  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var firstInvalid = null;
      Array.prototype.forEach.call(form.querySelectorAll('[required]'), function (field) {
        var ok = field.checkValidity();
        field.setAttribute('aria-invalid', String(!ok));
        if (!ok && !firstInvalid) { firstInvalid = field; }
      });
      if (firstInvalid) {
        formError.textContent = 'Please add your name, a valid email address and phone number.';
        formError.hidden = false;
        firstInvalid.focus();
        return;
      }
      formError.hidden = true;
      // TODO: send the enquiry to your backend / form service here (see README).
      form.hidden = true;
      success.hidden = false;
      success.querySelector('h3').setAttribute('tabindex', '-1');
      success.querySelector('h3').focus();
    });
    form.addEventListener('input', function (e) {
      if (e.target.getAttribute('aria-invalid') === 'true' && e.target.checkValidity()) {
        e.target.setAttribute('aria-invalid', 'false');
      }
    });
  }
  if (resetBtn) {
    resetBtn.addEventListener('click', function () {
      form.reset();
      success.hidden = true;
      form.hidden = false;
      form.querySelector('input').focus();
    });
  }

  var newsletter = document.querySelector('[data-newsletter]');
  if (newsletter) {
    newsletter.addEventListener('submit', function (e) {
      e.preventDefault();
      var input = newsletter.querySelector('input');
      var msg = newsletter.querySelector('[data-newsletter-msg]');
      if (!input.checkValidity()) {
        msg.textContent = 'Please enter a valid email address.';
        input.focus();
        return;
      }
      // TODO: connect to your email provider (see README).
      msg.textContent = 'Thanks — you’re subscribed.';
      newsletter.reset();
    });
  }

  /* 7. Hero card count-up --------------------------------------------------- */
  var heroStats = document.querySelectorAll('.hcard__stat');
  if (heroStats.length) {
    var heroTargets = [];
    heroStats.forEach(function (el) {
      var raw = el.textContent.trim();
      var num = parseInt(raw, 10) || 0;
      var suffix = raw.replace(String(num), '');
      heroTargets.push({ num: num, suffix: suffix, el: el });
      el.textContent = '0' + suffix;
    });
    var heroDuration = 1600;
    function runHeroCount() {
      var heroStart = null;
      function heroStep(ts) {
        if (!heroStart) heroStart = ts;
        var progress = Math.min((ts - heroStart) / heroDuration, 1);
        var ease = 1 - Math.pow(1 - progress, 3);
        heroTargets.forEach(function (t) {
          t.el.textContent = String(Math.round(t.num * ease)) + t.suffix;
        });
        if (progress < 1) requestAnimationFrame(heroStep);
      }
      requestAnimationFrame(heroStep);
    }
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(runHeroCount);
    } else {
      runHeroCount();
    }
  }

  /* 8. Stats count-up ------------------------------------------------------- */
  var statsWrap = document.querySelector('[data-stats]');
  if (statsWrap) {
    var values = statsWrap.querySelectorAll('.stats__value');
    var targets = [];
    values.forEach(function (el) {
      var text = el.firstChild.textContent.trim();
      var num = parseInt(text, 10) || 0;
      targets.push({ el: el, num: num, text: el.firstChild });
      el.firstChild.textContent = '0';
    });

    function animateCount(entry) {
      var duration = 1800;
      var start = null;
      function step(ts) {
        if (!start) start = ts;
        var progress = Math.min((ts - start) / duration, 1);
        var ease = 1 - Math.pow(1 - progress, 3);
        targets.forEach(function (t) {
          t.text.textContent = String(Math.round(t.num * ease));
        });
        if (progress < 1) requestAnimationFrame(step);
      }
      requestAnimationFrame(step);
    }

    var statsObs = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          animateCount(entry);
          statsObs.disconnect();
        }
      });
    }, { threshold: 0.3 });
    statsObs.observe(statsWrap);
  }

  var year = document.querySelector('[data-year]');
  if (year) { year.textContent = String(new Date().getFullYear()); }
})();
