/* ============ Happy Dayz Lounge — site scripts ============ */
var HAPPYDAYZ = {
  name: 'Happy Dayz Lounge',
  whatsappNumber: '233530773301',          /* 053 077 3301 in international format (no +) */
  whatsappDisplay: '053 077 3301',
  pitchWhatsappNumber: '233596517928',     /* 059 651 7928 — pitch bookings only */
  pitchWhatsappDisplay: '059 651 7928',
  mapsUrl: 'https://maps.app.goo.gl/p6omhWswozaVAtBa8',
  facebookUrl: 'https://www.facebook.com/profile.php?id=100090971930327'
};

(function () {
  'use strict';

  var demo = window.HappyDayzDemo || null;

  /* ---- Venue details edited in the dashboard (demo store) ----
     Public pages read the stored values and fall back to the
     hardcoded facts when nothing was edited. */
  function escHtml(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function applyVenue() {
    if (!demo) { return; }
    var v = demo.getVenue();
    var prices = demo.getPrices();
    HAPPYDAYZ.whatsappNumber = demo.phoneIntl(v.phone);
    HAPPYDAYZ.pitchWhatsappNumber = demo.phoneIntl(v.pitchPhone);
    document.querySelectorAll('.js-venue-phone').forEach(function (el) {
      el.setAttribute('href', 'tel:' + demo.phoneDigits(v.phone));
      el.textContent = v.phone;
    });
    document.querySelectorAll('.js-pitch-phone').forEach(function (el) {
      el.setAttribute('href', 'tel:' + demo.phoneDigits(v.pitchPhone));
      el.textContent = v.pitchPhone;
    });
    document.querySelectorAll('.js-venue-phone-text').forEach(function (el) { el.textContent = v.phone; });
    document.querySelectorAll('.js-pitch-phone-text').forEach(function (el) { el.textContent = v.pitchPhone; });
    document.querySelectorAll('.js-venue-location').forEach(function (el) { el.textContent = v.location; });
    document.querySelectorAll('.js-venue-desc').forEach(function (el) { el.textContent = v.description; });
    document.querySelectorAll('[data-price-for]').forEach(function (el) {
      var p = prices[el.getAttribute('data-price-for')];
      if (p !== undefined) { el.textContent = 'GH\u00a2' + demo.fmt(p); }
    });
  }
  applyVenue();
  /* The dashboard calls this after saving venue details so the page
     updates without a reload. */
  window.HappyDayzApplyVenue = applyVenue;

  /* ---- WhatsApp links (built from the one config above) ---- */
  function waLink(number, message) {
    var base = 'https://wa.me/' + number;
    return message ? base + '?text=' + encodeURIComponent(message) : base;
  }
  document.querySelectorAll('[data-wa]').forEach(function (el) {
    el.setAttribute('href', waLink(HAPPYDAYZ.whatsappNumber, el.getAttribute('data-wa-msg') || ''));
  });
  document.querySelectorAll('[data-wa-pitch]').forEach(function (el) {
    el.setAttribute('href', waLink(HAPPYDAYZ.pitchWhatsappNumber, el.getAttribute('data-wa-msg') || ''));
  });

  /* ---- Mobile menu ---- */
  var toggle = document.querySelector('.nav-toggle');
  var nav = document.querySelector('.main-nav');
  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      toggle.classList.toggle('open', open);
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    nav.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () {
        nav.classList.remove('open');
        toggle.classList.remove('open');
      });
    });
  }

  /* ---- Footer year ---- */
  var yr = document.getElementById('year');
  if (yr) { yr.textContent = new Date().getFullYear(); }

  /* ---- Reveal on scroll (staggered) ----
     Cards and sections fade in, rise 24px and settle from scale .98.
     Siblings in a group (cards in a grid, figures in the gallery) get
     a ~100ms stagger, capped at 400ms, so a group finishes in about
     a second. A heading is the first .reveal in its parent, so it
     animates before its cards. The inline delay is cleared once the
     entrance finishes, so hover transitions stay instant. */
  var revealIO = null;
  function prepReveal(el) {
    var sibs = Array.prototype.filter.call(el.parentElement.children, function (c) {
      return c.classList && c.classList.contains('reveal');
    });
    var idx = sibs.indexOf(el);
    el.style.transitionDelay = Math.min(Math.max(idx, 0) * 100, 400) + 'ms';
  }
  function revealDone(el) {
    el.style.transitionDelay = '';
    el.classList.add('done');
  }
  function observeReveal(el) {
    if (!revealIO) { el.classList.add('in'); revealDone(el); return; }
    revealIO.observe(el);
  }
  var revealEls = document.querySelectorAll('.reveal');
  revealEls.forEach(prepReveal);
  if ('IntersectionObserver' in window) {
    revealIO = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          e.target.classList.add('in');
          revealIO.unobserve(e.target);
          (function (el) {
            var finished = false;
            var fin = function () { if (!finished) { finished = true; revealDone(el); } };
            el.addEventListener('transitionend', function h(ev) {
              if (ev.propertyName === 'opacity') { el.removeEventListener('transitionend', h); fin(); }
            });
            setTimeout(fin, 1200);
          })(e.target);
        }
      });
    }, { threshold: 0.12 });
    revealEls.forEach(function (el) { revealIO.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add('in'); revealDone(el); });
  }

  /* ---- Landing on #book must show the form at once ----
     A #book anchor jump can land before the reveal observer has
     fired for the form, leaving it invisible. Reveal it at once
     when the page loads (or navigates) with #book in the URL. */
  function revealBook() {
    document.querySelectorAll('#book .reveal').forEach(function (el) {
      el.style.transitionDelay = '';
      el.classList.add('in');
      revealDone(el);
    });
  }
  if (window.location.hash === '#book') { revealBook(); }
  window.addEventListener('hashchange', function () {
    if (window.location.hash === '#book') { revealBook(); }
  });

  /* ---- Date minimums (no past dates) ---- */
  var today = new Date().toISOString().split('T')[0];
  document.querySelectorAll('input[type="date"]').forEach(function (inp) {
    inp.setAttribute('min', today);
  });

  /* ============ Football pitch booking form ============ */
  var pitchForm = document.querySelector('.pitch-form');
  if (pitchForm) {
    var demo = window.HappyDayzDemo;
    var priceLine = document.getElementById('pitchPrice');
    var slotWarn = document.getElementById('slotWarn');
    var slotOk = document.getElementById('slotOk');

    function chosenDuration() {
      var sel = pitchForm.querySelector('input[name="duration"]:checked');
      return sel ? demo.durationById(sel.value) : demo.DURATIONS[0];
    }
    function updatePrice() {
      var d = chosenDuration();
      if (priceLine) {
        priceLine.innerHTML = 'Total: <b>GH\u20b5' + demo.fmt(d.price) + '</b> <small>for ' + d.label + ' &middot; pay at the venue</small>';
      }
    }
    function checkSlot() {
      if (!demo) { return; }
      var date = pitchForm.querySelector('[name="date"]').value;
      var time = pitchForm.querySelector('[name="time"]').value;
      if (!date || !time) {
        if (slotWarn) { slotWarn.classList.remove('show'); }
        if (slotOk) { slotOk.classList.remove('show'); }
        return;
      }
      var clash = demo.slotTaken(date, time, chosenDuration().id);
      if (clash) {
        if (slotWarn) {
          slotWarn.textContent = 'That slot is already booked — an approved booking runs at ' + clash.time +
            ' on ' + demo.prettyDate(clash.date || date) + '. Please pick another time.';
          slotWarn.classList.add('show');
        }
        if (slotOk) { slotOk.classList.remove('show'); }
      } else {
        if (slotWarn) { slotWarn.classList.remove('show'); }
        if (slotOk) {
          slotOk.textContent = 'Good news — ' + demo.prettyDate(date) + ' at ' + time + ' is free.';
          slotOk.classList.add('show');
        }
      }
    }
    pitchForm.querySelectorAll('input[name="duration"]').forEach(function (r) {
      r.addEventListener('change', function () { updatePrice(); checkSlot(); });
    });
    ['date', 'time'].forEach(function (n) {
      var el = pitchForm.querySelector('[name="' + n + '"]');
      if (el) { el.addEventListener('change', checkSlot); }
    });
    updatePrice();

    pitchForm.addEventListener('submit', function (ev) {
      ev.preventDefault();
      var err = pitchForm.querySelector('.form-error');
      function fail(msg) {
        err.textContent = msg;
        err.classList.add('show');
        err.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
      err.classList.remove('show');
      var name = pitchForm.querySelector('[name="name"]').value.trim();
      var phone = pitchForm.querySelector('[name="phone"]').value.trim();
      var date = pitchForm.querySelector('[name="date"]').value;
      var time = pitchForm.querySelector('[name="time"]').value;
      var notes = pitchForm.querySelector('[name="notes"]').value.trim();
      if (!name) { return fail('Please enter your name.'); }
      if (!phone) { return fail('Please enter your phone number so the venue can reach you.'); }
      if (!date) { return fail('Please choose a date for your game.'); }
      if (date < today) { return fail('The date cannot be in the past.'); }
      if (!time) { return fail('Please choose a start time.'); }
      var dur = chosenDuration();
      var clash = demo ? demo.slotTaken(date, time, dur.id) : null;
      if (clash) {
        return fail('That slot is already booked — an approved booking runs at ' + clash.time +
          ' on ' + demo.prettyDate(clash.date || date) + '. Please pick another time.');
      }
      var saved = null;
      if (demo) {
        saved = demo.addRequest({
          name: name, phone: phone, date: date, time: time,
          duration: dur.id, durationLabel: dur.label, price: dur.price,
          notes: notes
        });
      }
      var ref = saved ? saved.ref : 'HDZ-' + date.replace(/-/g, '');
      var msg = [
        'Hello Happy Dayz Lounge, I would like to book the football pitch.',
        '',
        'Booking reference: ' + ref,
        'Name: ' + name,
        'Phone: ' + phone,
        'Date: ' + date,
        'Start time: ' + time,
        'Duration: ' + dur.label + ' — GH\u20b5' + demo.fmt(dur.price),
        'Notes: ' + (notes || 'None')
      ].join('\n');
      var waBtn = pitchForm.querySelector('[data-wa-send]');
      if (waBtn) { waBtn.setAttribute('href', waLink(HAPPYDAYZ.pitchWhatsappNumber, msg)); }
      var refEl = pitchForm.querySelector('[data-ref]');
      if (refEl) { refEl.textContent = ref; }
      var sumEl = pitchForm.querySelector('[data-summary]');
      if (sumEl) {
        sumEl.textContent = dur.label + ' on ' + (demo ? demo.prettyDate(date) : date) + ' at ' + time +
          ' — GH\u20b5' + demo.fmt(dur.price) + '.';
      }
      var fields = pitchForm.querySelector('.form-fields');
      var ok = pitchForm.querySelector('.form-ok');
      if (fields) { fields.style.display = 'none'; }
      if (ok) { ok.classList.add('show'); ok.scrollIntoView({ behavior: 'smooth', block: 'center' }); }
    });
    var again = pitchForm.querySelector('[data-again]');
    if (again) {
      again.addEventListener('click', function () {
        pitchForm.reset();
        updatePrice();
        if (slotWarn) { slotWarn.classList.remove('show'); }
        if (slotOk) { slotOk.classList.remove('show'); }
        var fields = pitchForm.querySelector('.form-fields');
        var ok = pitchForm.querySelector('.form-ok');
        if (fields) { fields.style.display = ''; }
        if (ok) { ok.classList.remove('show'); }
      });
    }
  }

  /* ============ Contact form ============ */
  var contactForm = document.querySelector('.contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', function (ev) {
      ev.preventDefault();
      var err = contactForm.querySelector('.form-error');
      function fail(msg) {
        err.textContent = msg;
        err.classList.add('show');
        err.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
      err.classList.remove('show');
      var name = contactForm.querySelector('[name="name"]').value.trim();
      var phone = contactForm.querySelector('[name="phone"]').value.trim();
      var email = contactForm.querySelector('[name="email"]').value.trim();
      var message = contactForm.querySelector('[name="message"]').value.trim();
      if (!name) { return fail('Please enter your name.'); }
      if (!phone) { return fail('Please enter your phone number so the venue can reach you.'); }
      if (!message) { return fail('Please write your message.'); }
      if (window.HappyDayzDemo) {
        window.HappyDayzDemo.addEnquiry({ name: name, phone: phone, email: email, message: message });
      }
      var msg = [
        'Hello Happy Dayz Lounge,',
        '',
        'Name: ' + name,
        'Phone: ' + phone,
        'Email: ' + (email || 'Not given'),
        '',
        message
      ].join('\n');
      var waBtn = contactForm.querySelector('[data-wa-send]');
      if (waBtn) { waBtn.setAttribute('href', waLink(HAPPYDAYZ.whatsappNumber, msg)); }
      var fields = contactForm.querySelector('.form-fields');
      var ok = contactForm.querySelector('.form-ok');
      if (fields) { fields.style.display = 'none'; }
      if (ok) { ok.classList.add('show'); ok.scrollIntoView({ behavior: 'smooth', block: 'center' }); }
    });
    var again = contactForm.querySelector('[data-again]');
    if (again) {
      again.addEventListener('click', function () {
        contactForm.reset();
        var fields = contactForm.querySelector('.form-fields');
        var ok = contactForm.querySelector('.form-ok');
        if (fields) { fields.style.display = ''; }
        if (ok) { ok.classList.remove('show'); }
      });
    }
  }

  /* ============ Events list (events.html) ============
     Events added in the staff dashboard are stored in the demo store
     and shown here, in date order. With no events, the page keeps its
     "no events announced yet" message. Demo only — events live in
     this browser, not in a shared database. */
  var eventList = document.getElementById('eventList');
  if (eventList) {
    var noEvents = document.getElementById('noEvents');
    var eventListWrap = document.getElementById('eventListWrap');
    var evs = demo ? demo.getEvents() : [];
    evs.sort(function (a, b) {
      var ka = (a.date || '') + ' ' + (a.time || '');
      var kb = (b.date || '') + ' ' + (b.time || '');
      return ka < kb ? -1 : (ka > kb ? 1 : 0);
    });
    if (evs.length) {
      if (noEvents) { noEvents.style.display = 'none'; }
      if (eventListWrap) { eventListWrap.style.display = ''; }
      eventList.innerHTML = evs.map(function (e) {
        var when = demo ? demo.prettyDate(e.date) : e.date;
        if (e.time) { when += ' \u00b7 ' + e.time; }
        return '<article class="event-card reveal">' +
          (e.image ? '<div class="event-img"><img src="' + escHtml(e.image) + '" alt="' + escHtml(e.title) + ' at Happy Dayz Lounge" loading="lazy"></div>' : '') +
          '<div class="event-body">' +
          '<p class="event-date">' + escHtml(when) + '</p>' +
          '<h3>' + escHtml(e.title) + '</h3>' +
          (e.details ? '<p style="white-space:pre-line">' + escHtml(e.details) + '</p>' : '') +
          '</div></article>';
      }).join('');
      /* Events are injected after the reveal setup ran, so stagger
         and observe them here. */
      eventList.querySelectorAll('.reveal').forEach(function (el) { prepReveal(el); observeReveal(el); });
    }
  }

  /* ============ Gallery filter + lightbox ============ */
  var filterBtns = document.querySelectorAll('.filter-btn');
  var items = document.querySelectorAll('.masonry figure');
  filterBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      filterBtns.forEach(function (b) { b.classList.remove('active'); });
      btn.classList.add('active');
      var cat = btn.getAttribute('data-filter');
      items.forEach(function (it) {
        it.style.display = (cat === 'all' || it.getAttribute('data-cat') === cat) ? '' : 'none';
      });
    });
  });

  var lb = document.querySelector('.lightbox');
  if (lb) {
    var lbImg = lb.querySelector('img');
    var lbCap = lb.querySelector('.lb-cap');
    var figures = Array.prototype.slice.call(document.querySelectorAll('.masonry figure'));
    var current = 0;
    function visibleFigures() { return figures.filter(function (f) { return f.style.display !== 'none'; }); }
    function show(i) {
      var vis = visibleFigures();
      if (!vis.length) { return; }
      current = (i + vis.length) % vis.length;
      var img = vis[current].querySelector('img');
      lbImg.src = img.src;
      lbImg.alt = img.alt;
      lbCap.textContent = vis[current].querySelector('figcaption').textContent;
      lb.classList.add('open');
      document.body.style.overflow = 'hidden';
    }
    function close() { lb.classList.remove('open'); document.body.style.overflow = ''; }
    figures.forEach(function (fig, i) {
      fig.addEventListener('click', function () { show(i); });
    });
    lb.querySelector('.lb-close').addEventListener('click', close);
    lb.querySelector('.lb-prev').addEventListener('click', function (e) { e.stopPropagation(); show(current - 1); });
    lb.querySelector('.lb-next').addEventListener('click', function (e) { e.stopPropagation(); show(current + 1); });
    lb.addEventListener('click', function (e) { if (e.target === lb) { close(); } });
    document.addEventListener('keydown', function (e) {
      if (!lb.classList.contains('open')) { return; }
      if (e.key === 'Escape') { close(); }
      if (e.key === 'ArrowLeft') { show(current - 1); }
      if (e.key === 'ArrowRight') { show(current + 1); }
    });
  }
})();

/* ---- Back to top (small button above the WhatsApp button) ---- */
(function () {
  var btn = document.createElement('button');
  btn.className = 'to-top';
  btn.type = 'button';
  btn.setAttribute('aria-label', 'Back to top');
  btn.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 19V5"/><path d="m5 12 7-7 7 7"/></svg>';
  document.body.appendChild(btn);
  var shown = false;
  function onScroll() {
    var shouldShow = window.scrollY > 300;
    if (shouldShow !== shown) {
      shown = shouldShow;
      btn.classList.toggle('show', shown);
    }
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
  btn.addEventListener('click', function () {
    var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
  });
})();

/* ---- Home hero slideshow (4 photos, crossfade every 5 seconds) ----
   Same pattern as the clinic sites: stacked images, the active one
   gets .on (opacity 1, 1s crossfade). Headline/buttons sit above
   both slides and never move. Arrow buttons switch manually and
   reset the 5-second auto timer. No auto rotation when the visitor
   prefers reduced motion (arrows still work). */
(function () {
  var slides = document.querySelectorAll('.hero img.hero-bg');
  if (slides.length < 2) { return; }
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var current = 0;
  var timer = null;
  function show(i) {
    slides.forEach(function (img, idx) {
      var active = idx === i;
      img.classList.toggle('on', active);
      img.setAttribute('aria-hidden', active ? 'false' : 'true');
    });
  }
  function go(i) {
    current = ((i % slides.length) + slides.length) % slides.length;
    show(current);
  }
  function startTimer() {
    stopTimer();
    if (!reduce) {
      timer = setInterval(function () { go(current + 1); }, 5000);
    }
  }
  function stopTimer() {
    if (timer) { clearInterval(timer); timer = null; }
  }
  var prev = document.querySelector('.hero-prev');
  var next = document.querySelector('.hero-next');
  if (prev) { prev.addEventListener('click', function () { go(current - 1); startTimer(); }); }
  if (next) { next.addEventListener('click', function () { go(current + 1); startTimer(); }); }
  startTimer();
})();
