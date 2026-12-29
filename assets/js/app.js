
/* Happy Dayz Lounge — demo data store (staff dashboard demo).
   No backend, no database, no Supabase. Everything lives in this
   this visit only.
   Pitch prices and phone numbers below are the venue's own published
   facts (Sports Complex flyer, 5 March 2025). */
(function () {
  'use strict';

  var KEY = 'happydayz-demo-v1';

  var DURATIONS = [
    { id: '1h', label: '1 hour', mins: 60, price: 300 },
    { id: '1h30', label: '1 hour 30 mins', mins: 90, price: 400 },
    { id: '2h', label: '2 hours', mins: 120, price: 500 }
  ];

  var VENUE = {
    name: 'Happy Dayz Lounge',
    phone: '053 077 3301',
    phoneIntl: '233530773301',
    pitchPhone: '059 651 7928',
    pitchPhoneIntl: '233596517928',
    facebook: 'https://www.facebook.com/profile.php?id=100090971930327',
    maps: 'https://maps.app.goo.gl/p6omhWswozaVAtBa8'
  };

  function defaultVenue() {
    return {
      phone: '053 077 3301',
      pitchPhone: '059 651 7928',
      address: 'Basic Needs Junction, opposite UDS Tamale Campus Entrance, North Kanvilli, Tamale',
      plusCode: '947F+XF Tamale',
      openingHours: '',
      prices: { '1h': 300, '1h30': 400, '2h': 500 }
    };
  }
  function phoneIntl(phone) {
    var digits = String(phone || '').replace(/\D/g, '');
    if (digits.indexOf('233') === 0) { return digits; }
    if (digits.charAt(0) === '0') { return '233' + digits.slice(1); }
    return digits;
  }

  /* ---------- dates (plain YYYY-MM-DD strings, local time) ---------- */
  function dstr(d) {
    return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  }
  function parseDay(s) {
    var p = String(s || '').split('-');
    if (p.length !== 3) { return null; }
    var d = new Date(+p[0], +p[1] - 1, +p[2]);
    return isNaN(d.getTime()) ? null : d;
  }
  function plusDays(n) {
    var d = new Date();
    d.setDate(d.getDate() + n);
    return dstr(d);
  }
  function prettyDate(s) {
    var d = parseDay(s);
    if (!d) { return s; }
    var dow = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'][d.getDay()];
    var mon = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][d.getMonth()];
    return dow + ' ' + d.getDate() + ' ' + mon + ' ' + d.getFullYear();
  }
  function prettyDateTime(iso) {
    var d = new Date(iso);
    if (isNaN(d.getTime())) { return ''; }
    var dow = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'][d.getDay()];
    var mon = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][d.getMonth()];
    var hh = String(d.getHours()).padStart(2, '0');
    var mm = String(d.getMinutes()).padStart(2, '0');
    return dow + ' ' + d.getDate() + ' ' + mon + ' ' + d.getFullYear() + ', ' + hh + ':' + mm;
  }
  function fmt(n) {
    return String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  }
  function timeToMins(t) {
    var p = String(t || '').split(':');
    return (+p[0] || 0) * 60 + (+p[1] || 0);
  }

  /* ---------- menu dishes ----------
     Every dish carries a clearly-labelled demo price so the venue
     can see the format and the cart total includes every item —
     no demo price is presented as a real price. Staff can add,
     edit, hide and remove dishes and change prices in the
     dashboard's Menu / Food tab; changes live for this visit only. */
  function defaultDishes() {
    return [
      { id: 'waakye-platter', name: 'Waakye platter', desc: 'With plantain, egg and chicken.', img: 'assets/images/food-waakye-platter.svg', alt: 'A waakye platter with fried plantain, boiled egg, chicken and spaghetti at Happy Dayz Lounge', price: 70, demoPrice: true, hidden: false },
      { id: 'jollof-chicken', name: 'Jollof rice & chicken', desc: 'Jollof rice with chicken and salad.', img: 'assets/images/food-jollof-chicken.svg', alt: 'Jollof rice with chicken and salad at Happy Dayz Lounge', price: 80, demoPrice: true, hidden: false },
      { id: 'pineapple-fried-rice', name: 'Pineapple fried rice', desc: 'Served in the pineapple.', img: 'assets/images/food-pineapple-fried-rice-2.svg', alt: 'Pineapple fried rice served in a pineapple shell at Happy Dayz Lounge', price: 95, demoPrice: true, hidden: false },
      { id: 'pizza', name: 'Pizza', desc: 'Including the Happy Dayz Special Pizza.', img: 'assets/images/food-pizza.svg', alt: 'A loaded pizza with sweetcorn, peppers and sausage at Happy Dayz Lounge', price: 150, demoPrice: true, hidden: false },
      { id: 'burger-fries', name: 'Burger & fries', desc: 'Burger served with fries.', img: 'assets/images/food-burger-fries.svg', alt: 'A burger with fries at Happy Dayz Lounge', price: 85, demoPrice: true, hidden: false },
      { id: 'fried-yam-wings', name: 'Fried yam & chicken wings', desc: 'Fried yam chips with chicken wings.', img: 'assets/images/food-fried-yam-chicken-wings.svg', alt: 'Fried yam chips with chicken wings at Happy Dayz Lounge', price: 75, demoPrice: true, hidden: false },
      { id: 'yam-egg-sauce', name: 'Yam & egg sauce', desc: 'Boiled yam with egg sauce.', img: 'assets/images/food-yam-egg-sauce.svg', alt: 'Boiled yam with egg sauce at Happy Dayz Lounge', price: 60, demoPrice: true, hidden: false },
      { id: 'rice-beef-sauce', name: 'Rice & beef sauce', desc: 'Rice with beef sauce.', img: 'assets/images/food-rice-beef-sauce.svg', alt: 'Rice with beef sauce at Happy Dayz Lounge', price: 75, demoPrice: true, hidden: false },
      { id: 'noodles-beef', name: 'Noodles with beef', desc: 'Noodles with beef and vegetables.', img: 'assets/images/food-noodles-beef.svg', alt: 'Noodles with beef and vegetables at Happy Dayz Lounge', price: 70, demoPrice: true, hidden: false },
      { id: 'grilled-chicken-fries', name: 'Grilled chicken & fries', desc: 'Grilled chicken served with fries.', img: 'assets/images/food-grilled-chicken-fries.svg', alt: 'Grilled chicken with fries at Happy Dayz Lounge', price: 95, demoPrice: true, hidden: false },
      { id: 'fried-rice-grilled-chicken', name: 'Fried rice & grilled chicken', desc: 'Fried rice with grilled chicken and salad.', img: 'assets/images/food-fried-rice-grilled-chicken.svg', alt: 'Fried rice with grilled chicken and salad at Happy Dayz Lounge', price: 90, demoPrice: true, hidden: false }
    ];
  }

  /* ---------- seed (first load only; dates are relative to today) ----------
     Sample requests are clearly marked sample:true and shown as
     "DEMO SAMPLE" in the dashboard. They are not real bookings. */
  function seed() {
    return {
      requests: [
        { id: 'demo-r1', ref: 'F0001', name: 'Kwame Mensah', phone: '024 111 2222',
          date: plusDays(3), time: '16:00', duration: '1h', durationLabel: '1 hour',
          price: 300, notes: 'Weekend game with friends',
          status: 'Approved', sample: true, created: new Date().toISOString() },
        { id: 'demo-r2', ref: 'F0002', name: 'Ama Serwaa', phone: '055 333 4444',
          date: plusDays(5), time: '18:00', duration: '2h', durationLabel: '2 hours',
          price: 500, notes: '',
          status: 'New', sample: true, created: new Date().toISOString() }
      ],
      enquiries: [
        { id: 'demo-e1', name: 'Efua Asante', phone: '020 555 6666', email: '',
          message: 'Do you host birthday parties by the pool?',
          status: 'New', sample: true, created: new Date().toISOString() }
      ],
      orders: [
        { id: 'demo-o1', ref: 'R0001', name: 'Efua Asante', phone: '020 555 6666',
          items: [{ name: 'Waakye platter', qty: 2, price: 70, demoPrice: true }, { name: 'Jollof rice & chicken', qty: 1, price: 80, demoPrice: true }],
          fulfilment: 'Pickup', address: '', notes: '',
          status: 'New', sample: true, created: new Date().toISOString() }
      ],
      venue: defaultVenue(),
      events: [],
      dishes: defaultDishes()
    };
  }

  /* ---------- load / save (this visit only) ---------- */
  var memory = null;
  function load() {
    if (!memory) { memory = seed(); }
    if (!memory.venue) { memory.venue = defaultVenue(); }
    if (!memory.events) { memory.events = []; }
    if (!memory.orders) { memory.orders = []; }
    if (!memory.dishes) { memory.dishes = defaultDishes(); }
    return memory;
  }
  function save(data) { memory = data; }

  /* ---------- slot check ----------
     A slot is taken when an Approved request overlaps the requested
     start time + duration. Times are compared as absolute minutes
     (date + time), so a late booking that runs past midnight, e.g.
     23:00 for 2 hours, only clashes with a next-day booking it
     actually overlaps. */
  function overlaps(aStart, aEnd, bStart, bEnd) {
    return aStart < bEnd && bStart < aEnd;
  }
  function absMins(date, time) {
    var p = String(date || '').split('-');
    var day = Date.UTC(+p[0] || 0, (+p[1] || 1) - 1, +p[2] || 1) / 86400000;
    return day * 1440 + timeToMins(time);
  }
  function slotTaken(date, time, durationId) {
    var data = load();
    var dur = DURATIONS.filter(function (d) { return d.id === durationId; })[0] || DURATIONS[0];
    var start = absMins(date, time);
    var end = start + dur.mins;
    var clash = null;
    data.requests.forEach(function (r) {
      if (r.status !== 'Approved') { return; }
      var rDur = DURATIONS.filter(function (d) { return d.id === r.duration; })[0] || DURATIONS[0];
      var rStart = absMins(r.date, r.time);
      var rEnd = rStart + rDur.mins;
      if (overlaps(start, end, rStart, rEnd)) { clash = r; }
    });
    return clash;
  }

  /* Short codes: F + 4 digits for football pitch bookings (F1234),
     R + 4 digits for restaurant food orders (R1234). Checked against
     every code already in the demo store so codes never repeat. */
  function uniqueCode(prefix, data) {
    var taken = {};
    (data.requests || []).forEach(function (r) { taken[r.ref] = true; });
    (data.orders || []).forEach(function (o) { taken[o.ref] = true; });
    var code;
    do { code = prefix + String(Math.floor(1000 + Math.random() * 9000)); } while (taken[code]);
    return code;
  }
  function addRequest(req) {
    var data = load();
    req.id = 'r' + Date.now().toString(36) + Math.floor(Math.random() * 1296).toString(36);
    req.ref = uniqueCode('F', data);
    if (['New', 'Approved', 'Declined'].indexOf(req.status) === -1) { req.status = 'New'; }
    req.created = new Date().toISOString();
    data.requests.push(req);
    save(data);
    return req;
  }
  function addEnquiry(enq) {
    var data = load();
    enq.id = 'e' + Date.now().toString(36) + Math.floor(Math.random() * 1296).toString(36);
    enq.status = 'New';
    enq.created = new Date().toISOString();
    data.enquiries.push(enq);
    save(data);
    return enq;
  }
  function setRequestStatus(id, status) {
    var data = load();
    data.requests.forEach(function (r) { if (r.id === id) { r.status = status; } });
    save(data);
  }
  var ORDER_STATUSES = ['New', 'Confirmed', 'Preparing', 'Ready', 'Completed', 'Cancelled'];
  function addOrder(order) {
    var data = load();
    order.id = 'o' + Date.now().toString(36) + Math.floor(Math.random() * 1296).toString(36);
    order.ref = uniqueCode('R', data);
    if (ORDER_STATUSES.indexOf(order.status) === -1) { order.status = 'New'; }
    order.created = new Date().toISOString();
    data.orders.push(order);
    save(data);
    return order;
  }
  function setOrderStatus(id, status) {
    if (ORDER_STATUSES.indexOf(status) === -1) { return; }
    var data = load();
    data.orders.forEach(function (o) { if (o.id === id) { o.status = status; } });
    save(data);
  }
  function setEnquiryStatus(id, status) {
    var data = load();
    data.enquiries.forEach(function (e) { if (e.id === id) { e.status = status; } });
    save(data);
  }
  function syncDurationPrices(venue) {
    DURATIONS.forEach(function (d) {
      if (venue && venue.prices && venue.prices[d.id]) { d.price = venue.prices[d.id]; }
    });
  }
  function updateVenue(next) {
    var data = load();
    data.venue = next;
    syncDurationPrices(next);
    VENUE.phone = next.phone;
    VENUE.phoneIntl = phoneIntl(next.phone);
    VENUE.pitchPhone = next.pitchPhone;
    VENUE.pitchPhoneIntl = phoneIntl(next.pitchPhone);
    save(data);
    return data.venue;
  }
  function addEvent(ev) {
    var data = load();
    ev.id = 'ev' + Date.now().toString(36) + Math.floor(Math.random() * 1296).toString(36);
    ev.created = new Date().toISOString();
    data.events.push(ev);
    save(data);
    return ev;
  }
  function deleteEvent(id) {
    var data = load();
    data.events = data.events.filter(function (e) { return e.id !== id; });
    save(data);
  }
  function cleanPrice(price) {
    if (price === null || price === undefined || price === '') { return null; }
    var n = Number(price);
    return (isFinite(n) && n > 0) ? Math.round(n * 100) / 100 : null;
  }
  function addDish(dish) {
    var data = load();
    dish.id = 'dish-' + Date.now().toString(36) + Math.floor(Math.random() * 1296).toString(36);
    dish.price = cleanPrice(dish.price);
    dish.demoPrice = false;
    dish.hidden = !!dish.hidden;
    dish.alt = dish.alt || dish.name;
    data.dishes.push(dish);
    save(data);
    return dish;
  }
  function updateDish(id, patch) {
    var data = load();
    var found = null;
    data.dishes.forEach(function (d) {
      if (d.id !== id) { return; }
      if (patch.name !== undefined) { d.name = patch.name; }
      if (patch.desc !== undefined) { d.desc = patch.desc; }
      if (patch.img !== undefined) { d.img = patch.img; d.alt = patch.alt || patch.name || d.name; }
      if (patch.price !== undefined) { d.price = cleanPrice(patch.price); d.demoPrice = false; }
      if (patch.hidden !== undefined) { d.hidden = !!patch.hidden; }
      found = d;
    });
    save(data);
    return found;
  }
  function deleteDish(id) {
    var data = load();
    data.dishes = data.dishes.filter(function (d) { return d.id !== id; });
    save(data);
  }
  function resetDemo() {
    var s = seed();
    syncDurationPrices(s.venue);
    VENUE.phone = s.venue.phone;
    VENUE.phoneIntl = phoneIntl(s.venue.phone);
    VENUE.pitchPhone = s.venue.pitchPhone;
    VENUE.pitchPhoneIntl = phoneIntl(s.venue.pitchPhone);
    save(s);
    return s;
  }

  window.HappyDayzDemo = {
    KEY: KEY,
    DURATIONS: DURATIONS,
    VENUE: VENUE,
    load: load,
    save: save,
    getRequests: function () { return load().requests; },
    getEnquiries: function () { return load().enquiries; },
    getVenue: function () { return load().venue; },
    defaultVenue: defaultVenue,
    updateVenue: updateVenue,
    phoneIntl: phoneIntl,
    getEvents: function () { return load().events; },
    addEvent: addEvent,
    deleteEvent: deleteEvent,
    getDishes: function () { return load().dishes; },
    addDish: addDish,
    updateDish: updateDish,
    deleteDish: deleteDish,
    addRequest: addRequest,
    ORDER_STATUSES: ORDER_STATUSES,
    getOrders: function () { return load().orders; },
    addOrder: addOrder,
    setOrderStatus: setOrderStatus,
    addEnquiry: addEnquiry,
    setRequestStatus: setRequestStatus,
    setEnquiryStatus: setEnquiryStatus,
    slotTaken: slotTaken,
    resetDemo: resetDemo,
    prettyDate: prettyDate,
    prettyDateTime: prettyDateTime,
    fmt: fmt,
    durationById: function (id) {
      return DURATIONS.filter(function (d) { return d.id === id; })[0] || DURATIONS[0];
    }
  };
})();


;


/* ---- page navigation (all nine pages in one place) ---- */
(function () {
  'use strict';
  var pages = {};
  document.querySelectorAll('.page').forEach(function (p) {
    pages[p.id.replace('page-', '')] = p;
  });
  /* "Book the Pitch" buttons link to #football/book: open the Football
     Pitch page already scrolled to the booking form, clear of the
     sticky header. The plain Football Pitch link (#football) still
     opens the page at the top. */
  function scrollToBooking(behavior) { scrollToSection('book', behavior); }
  function scrollToSection(id, behavior) {
    var section = document.getElementById(id);
    if (!section) { return; }
    /* show the form in full straight away, not mid reveal-animation */
    section.querySelectorAll('.reveal-pending').forEach(function (el) {
      el.classList.remove('reveal-pending');
    });
    var header = document.querySelector('.site-header');
    var offset = (header ? header.offsetHeight : 74) + 14;
    var head = section.querySelector('.sec-head') || section;
    var y = Math.max(head.getBoundingClientRect().top + window.pageYOffset - offset, 0);
    window.scrollTo({ top: y, left: 0, behavior: behavior });
    if (behavior === 'instant') {
      /* fonts or lazy images above can still shift the form a little
         after an instant jump; re-align once, unless the visitor has
         already scrolled away themselves */
      setTimeout(function () {
        if (Math.abs(window.pageYOffset - y) > 4) { return; }
        var y2 = Math.max(head.getBoundingClientRect().top + window.pageYOffset - offset, 0);
        if (Math.abs(y2 - y) > 1) { window.scrollTo({ top: y2, left: 0, behavior: 'instant' }); }
      }, 400);
    }
  }
  function show(name, scroll, target) {
    if (!pages[name]) { name = Object.keys(pages)[0]; }
    var wasActive = pages[name].classList.contains('active');
    Object.keys(pages).forEach(function (k) {
      pages[k].classList.toggle('active', k === name);
    });
    document.querySelectorAll('.main-nav a[data-page]').forEach(function (a) {
      var on = a.getAttribute('data-page') === name && !a.classList.contains('btn');
      a.classList.toggle('active', on);
      if (on) { a.setAttribute('aria-current', 'page'); } else { a.removeAttribute('aria-current'); }
    });
    document.title = pages[name].getAttribute('data-title') || document.title;
    pages[name].querySelectorAll('iframe[data-src]').forEach(function (f) {
      f.src = f.getAttribute('data-src');
      f.removeAttribute('data-src');
    });
    if ((name === 'football' && target === 'book') || (name === 'dining' && target === 'order')) {
      /* arriving from another page: open already at the form;
         already on the page: glide down to it */
      var reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      scrollToSection(target === 'order' ? 'order' : 'book', wasActive && scroll && !reduced ? 'smooth' : 'instant');
    } else if (scroll !== false) {
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    }
  }
  function fromHash(scroll) {
    var parts = (location.hash || '').slice(1).split('/');
    var current = Object.keys(pages)[0];
    if (parts[0] === 'order' || parts[0] === 'book') { show(current, scroll, parts[0]); return; }
    show(pages[parts[0]] ? parts[0] : current, scroll, parts[1]);
  }
  window.addEventListener('hashchange', function () {
    var nav = document.querySelector('.main-nav');
    var toggle = document.querySelector('.nav-toggle');
    if (nav) { nav.classList.remove('open'); }
    if (toggle) { toggle.classList.remove('open'); toggle.setAttribute('aria-expanded', 'false'); }
    fromHash(true);
  });
  /* clicking Book the Pitch again while already at #football/book
     changes no hash, so scroll to the form directly */
  document.querySelectorAll('a[href="football.html#book"], a[href="dining.html#order"]').forEach(function (a) {
    a.addEventListener('click', function (ev) {
      var href = a.getAttribute('href');
      var onPage = location.pathname.split('/').pop() === href.split('#')[0];
      if (onPage) {
        ev.preventDefault();
        var reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        scrollToSection(href.indexOf('dining') === 0 ? 'order' : 'book', reduced ? 'instant' : 'smooth');
        if (history.replaceState) { history.replaceState(null, '', '#' + href.split('#')[1]); }
      }
    });
  });
  fromHash(false);
})();


;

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

  /* ---- Reveal on scroll, across every page ----
     Cards and sections fade in and rise up as they scroll into view.
     Things arriving together are staggered with a small delay each,
     so a row of cards appears one after another. Only elements below
     the fold (or on a page not showing yet) start hidden, so what is
     already on screen never flashes, and nothing stays hidden if
     this script or IntersectionObserver is unavailable. */
  (function () {
    var reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced || !('IntersectionObserver' in window)) { return; }

    /* sections/cards that carry no reveal marker of their own */
    document.querySelectorAll('.page-hero .wrap, .site-footer .foot-grid > div').forEach(function (el) {
      el.classList.add('reveal');
    });
    /* stat cards stagger individually instead of as one row */
    document.querySelectorAll('.stat-row.reveal').forEach(function (row) {
      row.classList.remove('reveal');
      row.querySelectorAll('.stat').forEach(function (el) { el.classList.add('reveal'); });
    });

    function revealEl(el, delay) {
      io.unobserve(el);
      el.style.setProperty('--reveal-delay', delay + 'ms');
      el.classList.add('reveal-in');
      /* clear the animation state once done, so hover effects on
         cards keep their own timing with no leftover delay */
      setTimeout(function () {
        el.classList.remove('reveal-pending', 'reveal-in');
        el.style.removeProperty('--reveal-delay');
      }, delay + 850);
    }

    var io = new IntersectionObserver(function (entries) {
      var arriving = entries.filter(function (e) { return e.isIntersecting; });
      /* reading order: top to bottom, left to right within a row */
      arriving.sort(function (a, b) {
        var dy = a.boundingClientRect.top - b.boundingClientRect.top;
        if (Math.abs(dy) > 24) { return dy; }
        return a.boundingClientRect.left - b.boundingClientRect.left;
      });
      arriving.forEach(function (e, i) {
        revealEl(e.target, Math.min(i, 5) * 90);
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -6% 0px' });

    /* Safety net: a fast or jumping scroll can skip straight past an
       element without it ever intersecting, which would leave it (and
       any link inside it) invisible. On scroll, reveal anything that
       has reached or passed the viewport. */
    var scrollQueued = false;
    function revealPassed() {
      scrollQueued = false;
      var limit = window.innerHeight * 0.94;
      document.querySelectorAll('.reveal-pending').forEach(function (el) {
        var r = el.getBoundingClientRect();
        if (r.width > 0 && r.top < limit) { revealEl(el, 0); }
      });
    }
    window.addEventListener('scroll', function () {
      if (!scrollQueued) {
        scrollQueued = true;
        window.requestAnimationFrame(revealPassed);
      }
    }, { passive: true });

    function watch(el) {
      var r = el.getBoundingClientRect();
      var onScreen = r.width > 0 && r.bottom > 0 && r.top < window.innerHeight;
      if (onScreen) { return; } /* already visible: leave it as it is */
      el.classList.add('reveal-pending');
      io.observe(el);
    }
    document.querySelectorAll('.reveal').forEach(watch);
    /* event cards are rendered later by the dashboard script */
    window.HappyDayzReveal = { watch: watch };
  })();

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
            ' on ' + demo.prettyDate(clash.date) + '. Please pick another time.';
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
        err.scrollIntoView({ behavior: 'instant', block: 'center' });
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
          ' on ' + demo.prettyDate(clash.date) + '. Please pick another time.');
      }
      var saved = null;
      if (demo) {
        saved = demo.addRequest({
          name: name, phone: phone, date: date, time: time,
          duration: dur.id, durationLabel: dur.label, price: dur.price,
          notes: notes
        });
      }
      var ref = saved ? saved.ref : 'F' + String(Math.floor(1000 + Math.random() * 9000));
      var msg = [
        'Hello Happy Dayz Lounge, I would like to book the football pitch.',
        '',
        'Pitch booking code: ' + ref,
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
      if (ok) { ok.classList.add('show'); ok.scrollIntoView({ behavior: 'instant', block: 'center' }); }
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


  /* ============ Food ordering ============ */
  (function () {
    var grid = document.getElementById('dishGrid');
    var form = document.getElementById('orderForm');
    if (!grid || !form) { return; }
    /* Dishes come from the demo store so the staff dashboard's
       Menu / Food tab (add / edit / hide / remove, change prices)
       updates this page and the cart straight away. */
    function visibleDishes(){
      var all=(window.HappyDayzDemo&&window.HappyDayzDemo.getDishes)?window.HappyDayzDemo.getDishes():[];
      return all.filter(function(d){return !d.hidden;});
    }
    var DISHES = visibleDishes();
    var cart = {}; /* dish id -> qty */
    var orderPlaced = false;
    var cartInView = false;
    function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];});}
    function dishById(id){return DISHES.filter(function(d){return d.id===id;})[0];}
    function cartList(){return Object.keys(cart).filter(function(id){return cart[id]>0&&dishById(id);}).map(function(id){return{dish:dishById(id),qty:cart[id]};});}
    function money(n){var v=Math.round(Number(n)*100)/100;return 'GH\u20b5'+(v%1?v.toFixed(2):String(v).replace(/\B(?=(\d{3})+(?!\d))/g,','));}
    function hasPrice(d){return d&&d.price!==null&&d.price!==undefined&&Number(d.price)>0;}
    function priceHtml(d){
      return '<span class="dish-price">'+money(d.price)+(d.demoPrice?' <span class="demo-price-pill">Demo price</span>':'')+'</span>';
    }
    function cartCount(){return cartList().reduce(function(n,l){return n+l.qty;},0);}
    function stepper(id){
      var q=cart[id]||0;
      if(!q){return '<button class="btn small" type="button" data-add="'+id+'">Add to order</button>';}
      return '<span class="qty-stepper"><button type="button" data-dec="'+id+'" aria-label="Remove one">&minus;</button><b>'+q+'</b><button type="button" data-inc="'+id+'" aria-label="Add one">+</button></span>';
    }
    function dishCard(d){
      var photo=d.img?'<img src="'+esc(d.img)+'" alt="'+esc(d.alt||d.name)+'" loading="lazy">':'<div class="dish-noimg" aria-hidden="true">'+esc(d.name)+'</div>';
      return '<article class="dish-card">'+photo+
        '<div class="dish-body"><h3>'+esc(d.name)+'</h3>'+(d.desc?'<p>'+esc(d.desc)+'</p>':'')+
        '<div class="dish-foot">'+priceHtml(d)+'<span data-stepper="'+d.id+'">'+stepper(d.id)+'</span></div></div></article>';
    }
    function renderDishes(){
      if(!DISHES.length){
        grid.innerHTML='<div class="cart-empty">No dishes are showing right now — please call the venue to order.</div>';
        return;
      }
      grid.innerHTML=DISHES.map(dishCard).join('');
      bindSteppers(grid);
    }
    /* Called by the staff dashboard after any menu change, and after
       a demo reset: re-read the dishes, drop cart items that were
       hidden or removed, and repaint dishes + cart immediately. */
    function refreshMenu(){
      DISHES=visibleDishes();
      Object.keys(cart).forEach(function(id){if(!dishById(id)){delete cart[id];}});
      renderDishes();
      renderCart();
    }
    window.HappyDayzRefreshMenu=refreshMenu;
    function bindSteppers(root){
      root.querySelectorAll('[data-add],[data-inc]').forEach(function(b){
        b.addEventListener('click',function(){var id=b.getAttribute('data-add')||b.getAttribute('data-inc');cart[id]=(cart[id]||0)+1;renderCart();});
      });
      root.querySelectorAll('[data-dec]').forEach(function(b){
        b.addEventListener('click',function(){var id=b.getAttribute('data-dec');cart[id]=Math.max(0,(cart[id]||0)-1);if(!cart[id]){delete cart[id];}renderCart();});
      });
    }
    function renderCart(){
      DISHES.forEach(function(d){
        var slot=grid.querySelector('[data-stepper="'+d.id+'"]');
        if(slot){slot.innerHTML=stepper(d.id);}
      });
      bindSteppers(grid);
      var box=document.getElementById('cartItems');
      var list=cartList();
      if(!list.length){
        box.innerHTML='<div class="cart-empty">Your cart is empty — add a dish to start your order.</div>';
      }else{
        box.innerHTML=list.map(function(l){
          var linePrice='<span class="cart-line-price">'+money(l.dish.price)+' each &middot; '+money(l.dish.price*l.qty)+(l.dish.demoPrice?' &middot; demo price':'')+'</span>';
          return '<div class="cart-line"><span class="cl-name">'+esc(l.dish.name)+linePrice+'</span>'+
            '<span class="qty-stepper"><button type="button" data-dec="'+l.dish.id+'" aria-label="Remove one '+esc(l.dish.name)+'">&minus;</button><b>'+l.qty+'</b><button type="button" data-inc="'+l.dish.id+'" aria-label="Add one '+esc(l.dish.name)+'">+</button></span>'+
            '<button class="cl-remove" type="button" data-remove="'+l.dish.id+'">Remove</button></div>';
        }).join('');
        bindSteppers(box);
        box.querySelectorAll('[data-remove]').forEach(function(b){
          b.addEventListener('click',function(){delete cart[b.getAttribute('data-remove')];renderCart();});
        });
      }
      document.getElementById('cartCount').textContent=cartCount();
      var cartTotal=0,anyDemo=false;
      list.forEach(function(l){
        cartTotal+=Number(l.dish.price)*l.qty;
        if(l.dish.demoPrice){anyDemo=true;}
      });
      var totalEl=document.getElementById('cartTotal');
      var noteEl=document.getElementById('cartTotalNote');
      if(totalEl){totalEl.textContent=money(cartTotal);}
      if(noteEl){
        noteEl.textContent=(list.length&&anyDemo)?'Total includes every item. Prices shown are demo prices, so you can see the format.':'';
        noteEl.style.display=noteEl.textContent?'':'none';
      }
      var bar=document.getElementById('cartBar');
      var dining=document.getElementById('page-dining');
      var show=cartCount()>0 && !orderPlaced && !cartInView && dining && dining.classList.contains('active');
      bar.classList.toggle('show',!!show);
      document.getElementById('cartBarBtn').textContent='View your order ('+cartCount()+(cartCount()===1?' item':' items')+' \u00b7 '+money(cartTotal)+')';
    }
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function(entries){
        cartInView = entries[0].isIntersecting;
        renderCart();
      }, {threshold: 0.12}).observe(form);
    }
    document.getElementById('cartBarBtn').addEventListener('click',function(){
      form.scrollIntoView({behavior:'smooth',block:'start'});
    });
    window.addEventListener('hashchange',function(){setTimeout(renderCart,50);});
    /* ---- delivery location picker (Leaflet / OpenStreetMap) ---- */
    var VENUE_LATLNG=[9.365,-0.876329]; /* Happy Dayz Lounge, Tamale */
    var deliveryLatLng=null, deliveryMap=null, deliveryMarker=null;
    function mapLinkFor(loc){return 'https://www.google.com/maps/search/?api=1&query='+loc.lat.toFixed(6)+','+loc.lng.toFixed(6);}
    function setDeliveryLocation(lat,lng){
      deliveryLatLng={lat:lat,lng:lng};
      var el=document.getElementById('deliveryCoords');
      el.innerHTML='Pinned: '+lat.toFixed(6)+', '+lng.toFixed(6)+' &middot; <a href="'+mapLinkFor(deliveryLatLng)+'" target="_blank" rel="noopener">Open in maps</a>';
      if(deliveryMarker){deliveryMarker.setLatLng([lat,lng]);}
    }
    function showMapFallback(){
      var fb=document.getElementById('mapFallback');
      if(fb){fb.classList.add('show');}
      var mapEl=document.getElementById('deliveryMap');
      if(mapEl && !deliveryMap){mapEl.style.display='none';}
    }
    function initDeliveryMap(){
      if(deliveryMap){setTimeout(function(){deliveryMap.invalidateSize();},60);return;}
      if(!window.L){showMapFallback();return;}
      try{
        deliveryMap=L.map('deliveryMap',{scrollWheelZoom:false}).setView(VENUE_LATLNG,14);
        var tiles=L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{
          maxZoom:19,
          attribution:'&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a> contributors'
        });
        tiles.on('tileerror',function(){showMapFallback();});
        tiles.addTo(deliveryMap);
        var pin=L.divIcon({className:'delivery-pin',html:'<span></span>',iconSize:[34,34],iconAnchor:[17,32]});
        deliveryMarker=L.marker(VENUE_LATLNG,{draggable:true,icon:pin,title:'Your delivery location'}).addTo(deliveryMap);
        deliveryMarker.on('dragend',function(){
          var p=deliveryMarker.getLatLng();
          setDeliveryLocation(p.lat,p.lng);
        });
        deliveryMap.on('click',function(e){setDeliveryLocation(e.latlng.lat,e.latlng.lng);});
        setTimeout(function(){deliveryMap.invalidateSize();},60);
      }catch(e){deliveryMap=null;showMapFallback();}
    }
    document.getElementById('useLocationBtn').addEventListener('click',function(){
      var btn=this, el=document.getElementById('deliveryCoords');
      if(!navigator.geolocation){
        el.textContent='Location is not available on this device — tap the map or type your address.';
        return;
      }
      btn.disabled=true;btn.textContent='Finding your location…';
      navigator.geolocation.getCurrentPosition(function(pos){
        btn.disabled=false;btn.textContent='Use my location';
        setDeliveryLocation(pos.coords.latitude,pos.coords.longitude);
        if(deliveryMap){deliveryMap.setView([pos.coords.latitude,pos.coords.longitude],16);}
      },function(){
        btn.disabled=false;btn.textContent='Use my location';
        el.textContent='We could not get your location — tap the map or type your address below.';
      },{enableHighAccuracy:true,timeout:10000,maximumAge:60000});
    });
    form.querySelectorAll('input[name="fulfilment"]').forEach(function(r){
      r.addEventListener('change',function(){
        var delivery=form.querySelector('input[name="fulfilment"]:checked').value==='Delivery';
        document.getElementById('addressField').style.display=delivery?'':'none';
        if(delivery){initDeliveryMap();}
      });
    });
    form.addEventListener('submit',function(ev){
      ev.preventDefault();
      var err=form.querySelector('.form-error');
      function fail(msg){err.textContent=msg;err.classList.add('show');err.scrollIntoView({behavior:'instant',block:'center'});}
      err.classList.remove('show');
      var list=cartList();
      if(!list.length){return fail('Please add at least one dish to your order.');}
      var fulfilment=form.querySelector('input[name="fulfilment"]:checked').value;
      var address=form.querySelector('[name="address"]').value.trim();
      var name=form.querySelector('[name="name"]').value.trim();
      var phone=form.querySelector('[name="phone"]').value.trim();
      var notes=form.querySelector('[name="notes"]').value.trim();
      var location=(fulfilment==='Delivery'&&deliveryLatLng)?{lat:deliveryLatLng.lat,lng:deliveryLatLng.lng}:null;
      /* Map pin and address are both optional for delivery — never block the order for a missing pin/address. */
      if(!name){return fail('Please enter your name.');}
      if(!phone){return fail('Please enter your phone number so the venue can reach you.');}
      var items=list.map(function(l){return{name:l.dish.name,qty:l.qty,price:hasPrice(l.dish)?Number(l.dish.price):null,demoPrice:!!l.dish.demoPrice};});
      var saved=null;
      if(window.HappyDayzDemo){
        saved=window.HappyDayzDemo.addOrder({name:name,phone:phone,items:items,fulfilment:fulfilment,address:address,location:location,mapLink:location?mapLinkFor(location):'',notes:notes});
      }
      var code=saved?saved.ref:'R'+String(Math.floor(1000+Math.random()*9000));
      var lines=['Hello Happy Dayz Lounge, I would like to order food.','','Order code: '+code,'Name: '+name,'Phone: '+phone,fulfilment+(fulfilment==='Delivery'?(address?': '+address:''):' from Happy Dayz Lounge')];
      if(location){lines.push('Delivery pin: '+location.lat.toFixed(6)+', '+location.lng.toFixed(6));lines.push('Map: '+mapLinkFor(location));}
      if(fulfilment==='Delivery'&&!address&&!location){lines.push('Delivery location: not given — please call the customer to arrange delivery.');}
      lines.push('','Dishes:');
      var orderTotal=0,orderDemo=false;
      items.forEach(function(i){
        orderTotal+=i.price*i.qty;
        if(i.demoPrice){orderDemo=true;}
        lines.push('- '+i.qty+' x '+i.name+' — '+money(i.price)+' each, '+money(i.price*i.qty)+(i.demoPrice?' (demo price)':''));
      });
      lines.push('','Total: '+money(orderTotal)+(orderDemo?' (demo prices)':''));
      lines.push('Notes: '+(notes||'None'));
      var wa=form.querySelector('[data-order-wa]');
      if(wa){wa.setAttribute('href',waLink(HAPPYDAYZ.whatsappNumber,lines.join('\n')));}
      form.querySelector('[data-order-code]').textContent=code;
      form.querySelector('[data-order-summary]').textContent=
        items.map(function(i){return i.qty+' x '+i.name;}).join(', ')+' — '+fulfilment.toLowerCase()+(fulfilment==='Delivery'?(address?' to '+address:(location?' to your pinned location':'')):' from Happy Dayz Lounge')+'. Total: '+money(orderTotal)+(orderDemo?' (demo prices)':'')+'.';
      var locEl=form.querySelector('[data-order-location]');
      if(location){
        locEl.innerHTML='Delivery pin: '+location.lat.toFixed(6)+', '+location.lng.toFixed(6)+' &middot; <a href="'+mapLinkFor(location)+'" target="_blank" rel="noopener" style="color:var(--terra-soft);text-decoration:underline">Open in maps</a>';
        locEl.style.display='';
      }else{locEl.innerHTML='';locEl.style.display='none';}
      orderPlaced=true;
      form.querySelector('.form-fields').style.display='none';
      var ok=form.querySelector('.form-ok');
      ok.classList.add('show');
      document.getElementById('cartBar').classList.remove('show');
      ok.scrollIntoView({behavior:'instant',block:'center'});
    });
    form.querySelector('[data-order-again]').addEventListener('click',function(){
      cart={};orderPlaced=false;form.reset();
      deliveryLatLng=null;
      document.getElementById('deliveryCoords').textContent='';
      if(deliveryMarker){deliveryMarker.setLatLng(VENUE_LATLNG);}
      if(deliveryMap){deliveryMap.setView(VENUE_LATLNG,14);}
      document.getElementById('addressField').style.display='none';
      form.querySelector('.form-fields').style.display='';
      form.querySelector('.form-ok').classList.remove('show');
      renderCart();
    });
    renderDishes();
    renderCart();
  })();

  /* ============ Contact form ============ */
  var contactForm = document.querySelector('.contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', function (ev) {
      ev.preventDefault();
      var err = contactForm.querySelector('.form-error');
      function fail(msg) {
        err.textContent = msg;
        err.classList.add('show');
        err.scrollIntoView({ behavior: 'instant', block: 'center' });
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
      if (ok) { ok.classList.add('show'); ok.scrollIntoView({ behavior: 'instant', block: 'center' }); }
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
      fig.addEventListener('click', function () { show(visibleFigures().indexOf(fig)); });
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



;

/* Happy Dayz Lounge — staff dashboard (demo).
   DEMO ONLY: requests live for this visit only. There is no database and no server. Login
   accepts any email and password — it is a demo gate, not security. */
(function () {
  'use strict';

  var demo = window.HappyDayzDemo;
  var loginBox = document.getElementById('adminLogin');
  var dashBox = document.getElementById('adminDash');
  if (!loginBox || !dashBox || !demo) { return; }

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  /* ---- login (demo gate) ---- */
  var loginForm = document.getElementById('loginForm');
  loginForm.addEventListener('submit', function (ev) {
    ev.preventDefault();
    var email = loginForm.querySelector('[name="email"]').value.trim();
    var pass = loginForm.querySelector('[name="password"]').value;
    var err = loginForm.querySelector('.form-error');
    if (!email || !pass) {
      err.textContent = 'Please enter any email and password to open the demo dashboard.';
      err.classList.add('show');
      return;
    }
    err.classList.remove('show');
    loginBox.style.display = 'none';
    dashBox.style.display = '';
    var who = document.getElementById('adminWho');
    if (who) { who.textContent = 'Signed in as ' + email + ' (demo)'; }
    renderAll();
  });
  var logoutBtn = document.getElementById('adminLogout');
  if (logoutBtn) {
    logoutBtn.addEventListener('click', function () {
      dashBox.style.display = 'none';
      loginBox.style.display = '';
      loginForm.reset();
    });
  }

  /* ---- tabs ---- */
  var tabs = document.querySelectorAll('.admin-tab');
  var panels = document.querySelectorAll('.admin-panel');
  tabs.forEach(function (tab) {
    tab.addEventListener('click', function () {
      tabs.forEach(function (t) { t.classList.remove('active'); });
      tab.classList.add('active');
      var target = tab.getAttribute('data-tab');
      panels.forEach(function (p) {
        p.style.display = (p.id === 'panel-' + target) ? '' : 'none';
      });
    });
  });

  /* ---- booking requests ---- */
  var reqBody = document.getElementById('reqBody');
  var reqEmpty = document.getElementById('reqEmpty');
  var reqStatusFilter = document.getElementById('reqStatusFilter');
  var reqDateFilter = document.getElementById('reqDateFilter');

  function renderRequests() {
    var list = demo.getRequests().slice().sort(function (a, b) {
      return (a.date + ' ' + a.time) < (b.date + ' ' + b.time) ? -1 : 1;
    });
    var status = reqStatusFilter ? reqStatusFilter.value : 'all';
    var date = reqDateFilter ? reqDateFilter.value : '';
    if (status !== 'all') { list = list.filter(function (r) { return r.status === status; }); }
    if (date) { list = list.filter(function (r) { return r.date === date; }); }
    var reqSearch = document.getElementById('reqCodeSearch');
    var rq = reqSearch ? reqSearch.value.trim().toUpperCase() : '';
    if (rq) { list = list.filter(function (r) { return String(r.ref).toUpperCase().indexOf(rq) !== -1; }); }
    var counts = { New: 0, Approved: 0, Declined: 0 };
    demo.getRequests().forEach(function (r) { if (counts[r.status] !== undefined) { counts[r.status]++; } });
    var sNew = document.getElementById('statNew');
    var sApp = document.getElementById('statApproved');
    var sDec = document.getElementById('statDeclined');
    if (sNew) { sNew.textContent = counts.New; }
    if (sApp) { sApp.textContent = counts.Approved; }
    if (sDec) { sDec.textContent = counts.Declined; }
    if (!list.length) {
      reqBody.innerHTML = '';
      reqEmpty.style.display = '';
      return;
    }
    reqEmpty.style.display = 'none';
    reqBody.innerHTML = list.map(function (r) {
      var sample = r.sample ? '<span class="sample-pill">Demo sample</span>' : '';
      var manual = r.manual ? '<span class="manual-pill">Added manually</span>' : '';
      var actions = '';
      if (r.status === 'New') {
        actions = '<button class="btn small" data-approve="' + esc(r.id) + '">Approve</button> ' +
          '<button class="btn small dark" data-decline="' + esc(r.id) + '">Decline</button>';
      } else if (r.status === 'Approved') {
        actions = '<button class="btn small dark" data-decline="' + esc(r.id) + '">Decline</button>';
      } else {
        actions = '<button class="btn small" data-approve="' + esc(r.id) + '">Approve</button>';
      }
      return '<tr>' +
        '<td data-label="Reference"><b>' + esc(r.ref) + '</b>' + sample + manual + '<br><span style="color:var(--muted);font-size:.85rem">GH\u20b5' + demo.fmt(r.price) + '</span></td>' +
        '<td data-label="Name">' + esc(r.name) + '<br><a href="tel:' + esc(r.phone.replace(/\s/g, '')) + '">' + esc(r.phone) + '</a></td>' +
        '<td data-label="Date &amp; time picked">' + esc(demo.prettyDate(r.date)) + '<br>' + esc(r.time) + ' &middot; ' + esc(r.durationLabel) + '</td>' +
        '<td data-label="Submitted" class="submitted-cell">' + esc(demo.prettyDateTime(r.created) || '—') + '</td>' +
        '<td data-label="Notes">' + (r.notes ? esc(r.notes) : '<span style="color:var(--muted)">—</span>') + '</td>' +
        '<td data-label="Status"><span class="status-pill ' + esc(r.status) + '">' + esc(r.status) + '</span></td>' +
        '<td data-label="Actions">' + actions + '</td>' +
        '</tr>';
    }).join('');
    reqBody.querySelectorAll('[data-approve]').forEach(function (b) {
      b.addEventListener('click', function () {
        demo.setRequestStatus(b.getAttribute('data-approve'), 'Approved');
        renderRequests();
      });
    });
    reqBody.querySelectorAll('[data-decline]').forEach(function (b) {
      b.addEventListener('click', function () {
        demo.setRequestStatus(b.getAttribute('data-decline'), 'Declined');
        renderRequests();
      });
    });
  }
  if (reqStatusFilter) { reqStatusFilter.addEventListener('change', renderRequests); }
  if (reqDateFilter) { reqDateFilter.addEventListener('change', renderRequests); }
  var reqCodeSearchEl = document.getElementById('reqCodeSearch');
  if (reqCodeSearchEl) { reqCodeSearchEl.addEventListener('input', renderRequests); }


  /* ---- food orders ---- */
  var orderBody = document.getElementById('orderBody');
  var orderEmpty = document.getElementById('orderEmpty');
  var orderStatusFilter = document.getElementById('orderStatusFilter');
  function renderOrders() {
    if (!orderBody) { return; }
    var all = demo.getOrders().slice().reverse();
    var counts = { New: 0, Preparing: 0, Ready: 0 };
    all.forEach(function (o) { if (counts[o.status] !== undefined) { counts[o.status]++; } });
    var sN = document.getElementById('statOrderNew');
    var sP = document.getElementById('statOrderPreparing');
    var sR = document.getElementById('statOrderReady');
    if (sN) { sN.textContent = counts.New; }
    if (sP) { sP.textContent = counts.Preparing; }
    if (sR) { sR.textContent = counts.Ready; }
    var status = orderStatusFilter ? orderStatusFilter.value : 'all';
    var list = status === 'all' ? all : all.filter(function (o) { return o.status === status; });
    var codeSearch = document.getElementById('orderCodeSearch');
    var q = codeSearch ? codeSearch.value.trim().toUpperCase() : '';
    if (q) { list = list.filter(function (o) { return String(o.ref).toUpperCase().indexOf(q) !== -1; }); }
    if (!list.length) { orderBody.innerHTML = ''; orderEmpty.style.display = ''; return; }
    orderEmpty.style.display = 'none';
    orderBody.innerHTML = list.map(function (o) {
      var sample = o.sample ? '<span class="sample-pill">Demo sample</span>' : '';
      var orderTotal = 0, orderDemo = false;
      var dishes = (o.items || []).map(function (i) {
        orderTotal += Number(i.price || 0) * Number(i.qty || 0);
        if (i.demoPrice) { orderDemo = true; }
        var price = ' — GH\u20b5' + demo.fmt(i.price) + ' each, GH\u20b5' + demo.fmt(Number(i.price || 0) * Number(i.qty || 0)) + (i.demoPrice ? ' (demo price)' : '');
        return esc(i.qty) + ' x ' + esc(i.name) + esc(price);
      }).join('<br>') + '<br><b>Total: GH\u20b5' + demo.fmt(orderTotal) + (orderDemo ? ' (demo prices)' : '') + '</b>';
      var opts = demo.ORDER_STATUSES.map(function (st) {
        return '<option value="' + st + '"' + (st === o.status ? ' selected' : '') + '>' + st + '</option>';
      }).join('');
      return '<tr>' +
        '<td data-label="Order code"><b>' + esc(o.ref) + '</b>' + sample + '</td>' +
        '<td data-label="Customer">' + esc(o.name) + '<br><a href="tel:' + esc(String(o.phone).replace(/\s/g, '')) + '">' + esc(o.phone) + '</a>' +
          (o.notes ? '<br><span style="color:var(--muted);font-size:.88rem">' + esc(o.notes) + '</span>' : '') + '</td>' +
        '<td data-label="Dishes">' + dishes + '</td>' +
        '<td data-label="Pickup / delivery">' + esc(o.fulfilment) + (o.address ? '<br>' + esc(o.address) : '') +
          (o.location && o.mapLink ? '<br><a href="' + esc(o.mapLink) + '" target="_blank" rel="noopener" style="color:var(--terra-soft);text-decoration:underline">Open delivery pin (' + esc(Number(o.location.lat).toFixed(6)) + ', ' + esc(Number(o.location.lng).toFixed(6)) + ')</a>' : '') + '</td>' +
        '<td data-label="Submitted" class="submitted-cell">' + esc(demo.prettyDateTime(o.created) || '—') + '</td>' +
        '<td data-label="Status"><span class="status-pill" data-s="' + esc(o.status) + '">' + esc(o.status) + '</span></td>' +
        '<td data-label="Update status"><select data-order-status="' + esc(o.id) + '" aria-label="Update status for order ' + esc(o.ref) + '">' + opts + '</select></td>' +
        '</tr>';
    }).join('');
    orderBody.querySelectorAll('[data-order-status]').forEach(function (sel) {
      sel.addEventListener('change', function () {
        demo.setOrderStatus(sel.getAttribute('data-order-status'), sel.value);
        renderOrders();
      });
    });
  }
  if (orderStatusFilter) { orderStatusFilter.addEventListener('change', renderOrders); }
  var orderCodeSearchEl = document.getElementById('orderCodeSearch');
  if (orderCodeSearchEl) { orderCodeSearchEl.addEventListener('input', renderOrders); }

  /* ---- contact enquiries ---- */
  var enqBody = document.getElementById('enqBody');
  var enqEmpty = document.getElementById('enqEmpty');
  function renderEnquiries() {
    var list = demo.getEnquiries().slice().reverse();
    if (!list.length) {
      enqBody.innerHTML = '';
      enqEmpty.style.display = '';
      return;
    }
    enqEmpty.style.display = 'none';
    enqBody.innerHTML = list.map(function (e) {
      var sample = e.sample ? '<span class="sample-pill">Demo sample</span>' : '';
      var done = e.status === 'Done'
        ? '<button class="btn small dark" data-enq-reopen="' + esc(e.id) + '">Reopen</button>'
        : '<button class="btn small" data-enq-done="' + esc(e.id) + '">Mark done</button>';
      return '<tr>' +
        '<td data-label="Name">' + esc(e.name) + sample + '<br><a href="tel:' + esc(e.phone.replace(/\s/g, '')) + '">' + esc(e.phone) + '</a>' +
        (e.email ? '<br><a href="mailto:' + esc(e.email) + '">' + esc(e.email) + '</a>' : '') + '</td>' +
        '<td data-label="Message">' + esc(e.message) + '</td>' +
        '<td data-label="Status"><span class="status-pill ' + (e.status === 'Done' ? 'Approved' : 'New') + '">' + esc(e.status) + '</span></td>' +
        '<td data-label="Actions">' + done + '</td>' +
        '</tr>';
    }).join('');
    enqBody.querySelectorAll('[data-enq-done]').forEach(function (b) {
      b.addEventListener('click', function () {
        demo.setEnquiryStatus(b.getAttribute('data-enq-done'), 'Done');
        renderEnquiries();
      });
    });
    enqBody.querySelectorAll('[data-enq-reopen]').forEach(function (b) {
      b.addEventListener('click', function () {
        demo.setEnquiryStatus(b.getAttribute('data-enq-reopen'), 'New');
        renderEnquiries();
      });
    });
  }

  /* ---- add a booking manually ---- */
  var manualForm = document.getElementById('manualBookingForm');
  if (manualForm) {
    manualForm.addEventListener('submit', function (ev) {
      ev.preventDefault();
      var err = manualForm.querySelector('.form-error');
      function fail(msg) {
        err.textContent = msg;
        err.classList.add('show');
        err.scrollIntoView({ behavior: 'instant', block: 'center' });
      }
      err.classList.remove('show');
      var name = manualForm.querySelector('[name="name"]').value.trim();
      var phone = manualForm.querySelector('[name="phone"]').value.trim();
      var date = manualForm.querySelector('[name="date"]').value;
      var time = manualForm.querySelector('[name="time"]').value;
      var dur = demo.durationById(manualForm.querySelector('[name="duration"]').value);
      var status = manualForm.querySelector('[name="status"]').value;
      var notes = manualForm.querySelector('[name="notes"]').value.trim();
      var today = new Date();
      var todayStr = today.getFullYear() + '-' + String(today.getMonth() + 1).padStart(2, '0') + '-' + String(today.getDate()).padStart(2, '0');
      if (!name) { return fail('Please enter the customer\u2019s name.'); }
      if (!phone) { return fail('Please enter the customer\u2019s phone number.'); }
      if (!date) { return fail('Please choose a date for the booking.'); }
      if (date < todayStr) { return fail('The date cannot be in the past.'); }
      if (!time) { return fail('Please choose a start time.'); }
      if (status === 'Approved') {
        var clash = demo.slotTaken(date, time, dur.id);
        if (clash) {
          return fail('That slot is already booked — an approved booking (' + clash.ref + ') runs at ' + clash.time +
            ' on ' + demo.prettyDate(clash.date) + '. Pick another time, or add it as New instead.');
        }
      }
      var saved = demo.addRequest({
        name: name, phone: phone, date: date, time: time,
        duration: dur.id, durationLabel: dur.label, price: dur.price,
        notes: notes, status: status, manual: true
      });
      manualForm.reset();
      if (reqStatusFilter) { reqStatusFilter.value = 'all'; }
      if (reqDateFilter) { reqDateFilter.value = ''; }
      renderRequests();
      var ok = document.getElementById('manualSaved');
      if (ok) {
        ok.textContent = 'Booking added — reference ' + saved.ref + ', submitted ' + demo.prettyDateTime(saved.created) + '.';
        setTimeout(function () { ok.textContent = ''; }, 6000);
      }
    });
  }

  /* ---- events (admin form + public Events page) ---- */
  var pendingPicture = '';
  function sortedEvents() {
    return demo.getEvents().slice().sort(function (a, b) {
      return (a.date + ' ' + (a.time || '')) < (b.date + ' ' + (b.time || '')) ? -1 : 1;
    });
  }
  function renderEvents() {
    var list = sortedEvents();
    var wrap = document.getElementById('eventsWrap');
    var empty = document.getElementById('eventsEmpty');
    var grid = document.getElementById('eventsList');
    if (grid && wrap && empty) {
      if (!list.length) {
        wrap.style.display = '';
        empty.style.display = '';
        grid.innerHTML = '';
      } else {
        empty.style.display = 'none';
        wrap.style.display = '';
        grid.innerHTML = list.map(function (e) {
          var when = demo.prettyDate(e.date) + (e.time ? ' &middot; ' + esc(e.time) : '');
          var img = e.picture
            ? '<div class="img-wrap"><img src="' + esc(e.picture) + '" alt="' + esc(e.title) + ' at Happy Dayz Lounge"></div>'
            : '';
          return '<article class="event-card reveal">' + img +
            '<div class="card-body"><p class="event-date">' + when + '</p>' +
            '<h3>' + esc(e.title) + '</h3>' +
            (e.details ? '<p>' + esc(e.details) + '</p>' : '') +
            '</div></article>';
        }).join('');
        if (window.HappyDayzReveal) {
          grid.querySelectorAll('.event-card').forEach(function (card) {
            window.HappyDayzReveal.watch(card);
          });
        }
      }
    }
    var adminList = document.getElementById('adminEventsList');
    var adminEmpty = document.getElementById('adminEventsEmpty');
    if (adminList && adminEmpty) {
      if (!list.length) {
        adminList.innerHTML = '';
        adminEmpty.style.display = '';
      } else {
        adminEmpty.style.display = 'none';
        adminList.innerHTML = list.map(function (e) {
          var when = demo.prettyDate(e.date) + (e.time ? ' &middot; ' + esc(e.time) : '');
          var thumb = e.picture
            ? '<img src="' + esc(e.picture) + '" alt="">'
            : '<div class="no-img">No picture</div>';
          return '<div class="admin-event">' + thumb +
            '<div><h3>' + esc(e.title) + '</h3><p>' + when + '</p>' +
            (e.details ? '<p>' + esc(e.details) + '</p>' : '') + '</div>' +
            '<div class="spacer"></div>' +
            '<button class="btn small dark" type="button" data-delete-event="' + esc(e.id) + '">Remove</button></div>';
        }).join('');
        adminList.querySelectorAll('[data-delete-event]').forEach(function (b) {
          b.addEventListener('click', function () {
            if (b.getAttribute('data-armed') !== '1') {
              b.setAttribute('data-armed', '1');
              b.textContent = 'Tap again to remove';
              setTimeout(function () { b.removeAttribute('data-armed'); b.textContent = 'Remove'; }, 4000);
              return;
            }
            demo.deleteEvent(b.getAttribute('data-delete-event'));
            renderEvents();
          });
        });
      }
    }
  }
  var eventForm = document.getElementById('eventForm');
  var evPicture = document.getElementById('ev-picture');
  var evPreview = document.getElementById('evPreview');
  if (evPicture) {
    evPicture.addEventListener('change', function () {
      pendingPicture = '';
      if (evPreview) { evPreview.classList.remove('show'); evPreview.removeAttribute('src'); }
      var file = evPicture.files && evPicture.files[0];
      if (!file) { return; }
      var reader = new FileReader();
      reader.onload = function () {
        var img = new Image();
        img.onload = function () {
          var max = 1200;
          var scale = Math.min(1, max / Math.max(img.width, img.height));
          if (scale < 1) {
            var canvas = document.createElement('canvas');
            canvas.width = Math.round(img.width * scale);
            canvas.height = Math.round(img.height * scale);
            canvas.getContext('2d').drawImage(img, 0, 0, canvas.width, canvas.height);
            pendingPicture = canvas.toDataURL('image/jpeg', 0.85);
          } else {
            pendingPicture = String(reader.result || '');
          }
          if (evPreview) { evPreview.src = pendingPicture; evPreview.classList.add('show'); }
        };
        img.onerror = function () { pendingPicture = String(reader.result || ''); };
        img.src = String(reader.result || '');
      };
      reader.readAsDataURL(file);
    });
  }
  if (eventForm) {
    eventForm.addEventListener('submit', function (ev) {
      ev.preventDefault();
      var err = eventForm.querySelector('.form-error');
      function fail(msg) {
        err.textContent = msg;
        err.classList.add('show');
        err.scrollIntoView({ behavior: 'instant', block: 'center' });
      }
      err.classList.remove('show');
      var title = eventForm.querySelector('[name="title"]').value.trim();
      var date = eventForm.querySelector('[name="date"]').value;
      var time = eventForm.querySelector('[name="time"]').value;
      var details = eventForm.querySelector('[name="details"]').value.trim();
      var today = new Date();
      var todayStr = today.getFullYear() + '-' + String(today.getMonth() + 1).padStart(2, '0') + '-' + String(today.getDate()).padStart(2, '0');
      if (!title) { return fail('Please give the event a name.'); }
      if (!date) { return fail('Please choose the event date.'); }
      if (date < todayStr) { return fail('The event date cannot be in the past.'); }
      demo.addEvent({ title: title, date: date, time: time, details: details, picture: pendingPicture });
      pendingPicture = '';
      eventForm.reset();
      if (evPreview) { evPreview.classList.remove('show'); evPreview.removeAttribute('src'); }
      renderEvents();
      var ok = document.getElementById('eventSaved');
      if (ok) {
        ok.textContent = 'Event added — it is now on the Events page.';
        setTimeout(function () { ok.textContent = ''; }, 6000);
      }
    });
  }

  /* ---- menu / food management ----
     Add, edit, hide and remove dishes and change prices. Every
     change repaints this list and the public Order Food page + cart
     straight away (window.HappyDayzRefreshMenu). Demo only: menu
     changes live for this visit and clear when the page closes. */
  var dishForm = document.getElementById('dishForm');
  var editingDishId = null;
  var pendingDishPicture = '';
  function dishMoney(n) {
    var v = Math.round(Number(n) * 100) / 100;
    return 'GH\u20b5' + (v % 1 ? v.toFixed(2) : String(v).replace(/\B(?=(\d{3})+(?!\d))/g, ','));
  }
  function dishPriceHtml(d) {
    return '<span class="dish-price">' + dishMoney(d.price) +
      (d.demoPrice ? ' <span class="demo-price-pill">Demo price</span>' : '') + '</span>';
  }
  function refreshPublicMenu() {
    if (window.HappyDayzRefreshMenu) { window.HappyDayzRefreshMenu(); }
  }
  function renderMenu() {
    var list = demo.getDishes ? demo.getDishes() : [];
    var wrap = document.getElementById('adminDishList');
    var empty = document.getElementById('adminDishesEmpty');
    if (!wrap || !empty) { return; }
    if (!list.length) {
      wrap.innerHTML = '';
      empty.style.display = '';
      return;
    }
    empty.style.display = 'none';
    wrap.innerHTML = list.map(function (d) {
      var thumb = d.img
        ? '<img src="' + esc(d.img) + '" alt="">'
        : '<div class="no-img">No photo</div>';
      return '<div class="admin-dish">' + thumb +
        '<div class="admin-dish-main"><h3>' + esc(d.name) +
        (d.hidden ? '<span class="hidden-pill">Hidden</span>' : '') + '</h3>' +
        (d.desc ? '<p>' + esc(d.desc) + '</p>' : '') +
        '<p>' + dishPriceHtml(d) + '</p></div>' +
        '<div class="admin-dish-actions">' +
        '<button class="btn small" type="button" data-edit-dish="' + esc(d.id) + '">Edit</button>' +
        '<button class="btn small dark" type="button" data-toggle-dish="' + esc(d.id) + '">' + (d.hidden ? 'Show' : 'Hide') + '</button>' +
        '<button class="btn small dark" type="button" data-delete-dish="' + esc(d.id) + '">Remove</button>' +
        '</div></div>';
    }).join('');
    wrap.querySelectorAll('[data-edit-dish]').forEach(function (b) {
      b.addEventListener('click', function () { startEditDish(b.getAttribute('data-edit-dish')); });
    });
    wrap.querySelectorAll('[data-toggle-dish]').forEach(function (b) {
      b.addEventListener('click', function () {
        var id = b.getAttribute('data-toggle-dish');
        var dish = demo.getDishes().filter(function (d) { return d.id === id; })[0];
        if (!dish) { return; }
        var wasHidden = dish.hidden;
        demo.updateDish(id, { hidden: !wasHidden });
        renderMenu();
        refreshPublicMenu();
        dishSavedMsg(wasHidden ? dish.name + ' is showing on the Order Food page again.' : dish.name + ' is hidden from the Order Food page.');
      });
    });
    wrap.querySelectorAll('[data-delete-dish]').forEach(function (b) {
      b.addEventListener('click', function () {
        if (b.getAttribute('data-armed') !== '1') {
          b.setAttribute('data-armed', '1');
          b.textContent = 'Tap again to remove';
          setTimeout(function () { b.removeAttribute('data-armed'); b.textContent = 'Remove'; }, 4000);
          return;
        }
        var id = b.getAttribute('data-delete-dish');
        var dish = demo.getDishes().filter(function (d) { return d.id === id; })[0];
        demo.deleteDish(id);
        if (editingDishId === id) { resetDishForm(); }
        renderMenu();
        refreshPublicMenu();
        dishSavedMsg((dish ? dish.name : 'Dish') + ' removed from the menu.');
      });
    });
  }
  function dishSavedMsg(msg) {
    var ok = document.getElementById('dishSaved');
    if (!ok) { return; }
    ok.textContent = msg;
    setTimeout(function () { if (ok.textContent === msg) { ok.textContent = ''; } }, 6000);
  }
  function setDishPreview(src) {
    var preview = document.getElementById('dfPreview');
    if (!preview) { return; }
    if (src) { preview.src = src; preview.classList.add('show'); }
    else { preview.classList.remove('show'); preview.removeAttribute('src'); }
  }
  function resetDishForm() {
    editingDishId = null;
    pendingDishPicture = '';
    if (dishForm) { dishForm.reset(); }
    setDishPreview('');
    var title = document.getElementById('dishFormTitle');
    var submit = document.getElementById('dishFormSubmit');
    var cancel = document.getElementById('dishFormCancel');
    if (title) { title.textContent = 'Add a dish'; }
    if (submit) { submit.textContent = 'Add Dish'; }
    if (cancel) { cancel.style.display = 'none'; }
  }
  function startEditDish(id) {
    var dish = demo.getDishes().filter(function (d) { return d.id === id; })[0];
    if (!dish || !dishForm) { return; }
    editingDishId = id;
    pendingDishPicture = '';
    dishForm.querySelector('[name="name"]').value = dish.name || '';
    dishForm.querySelector('[name="price"]').value =
      (dish.price === null || dish.price === undefined) ? '' : dish.price;
    dishForm.querySelector('[name="desc"]').value = dish.desc || '';
    dishForm.querySelector('[name="pictureUrl"]').value =
      (dish.img && /^https?:\/\//i.test(dish.img)) ? dish.img : '';
    dishForm.querySelector('[name="picture"]').value = '';
    dishForm.querySelector('[name="visibility"]').value = dish.hidden ? 'hidden' : 'showing';
    setDishPreview(dish.img || '');
    var title = document.getElementById('dishFormTitle');
    var submit = document.getElementById('dishFormSubmit');
    var cancel = document.getElementById('dishFormCancel');
    if (title) { title.textContent = 'Edit dish — ' + dish.name; }
    if (submit) { submit.textContent = 'Save Changes'; }
    if (cancel) { cancel.style.display = ''; }
    dishForm.scrollIntoView({ behavior: 'smooth', block: 'start' });
    dishForm.querySelector('[name="name"]').focus();
  }
  var dfPicture = document.getElementById('df-picture');
  if (dfPicture) {
    dfPicture.addEventListener('change', function () {
      pendingDishPicture = '';
      var file = dfPicture.files && dfPicture.files[0];
      if (!file) { return; }
      var reader = new FileReader();
      reader.onload = function () {
        var img = new Image();
        img.onload = function () {
          var max = 1200;
          var scale = Math.min(1, max / Math.max(img.width, img.height));
          if (scale < 1) {
            var canvas = document.createElement('canvas');
            canvas.width = Math.round(img.width * scale);
            canvas.height = Math.round(img.height * scale);
            canvas.getContext('2d').drawImage(img, 0, 0, canvas.width, canvas.height);
            pendingDishPicture = canvas.toDataURL('image/jpeg', 0.85);
          } else {
            pendingDishPicture = String(reader.result || '');
          }
          setDishPreview(pendingDishPicture);
        };
        img.onerror = function () {
          pendingDishPicture = String(reader.result || '');
          setDishPreview(pendingDishPicture);
        };
        img.src = String(reader.result || '');
      };
      reader.readAsDataURL(file);
    });
  }
  var dfPictureUrl = document.getElementById('df-picture-url');
  if (dfPictureUrl) {
    dfPictureUrl.addEventListener('input', function () {
      var url = dfPictureUrl.value.trim();
      if (url) { pendingDishPicture = ''; if (dfPicture) { dfPicture.value = ''; } setDishPreview(url); }
    });
  }
  var dishCancel = document.getElementById('dishFormCancel');
  if (dishCancel) { dishCancel.addEventListener('click', resetDishForm); }
  if (dishForm) {
    dishForm.addEventListener('submit', function (ev) {
      ev.preventDefault();
      var err = dishForm.querySelector('.form-error');
      function fail(msg) {
        err.textContent = msg;
        err.classList.add('show');
        err.scrollIntoView({ behavior: 'instant', block: 'center' });
      }
      err.classList.remove('show');
      var name = dishForm.querySelector('[name="name"]').value.trim();
      var priceRaw = dishForm.querySelector('[name="price"]').value.trim();
      var desc = dishForm.querySelector('[name="desc"]').value.trim();
      var pictureUrl = dishForm.querySelector('[name="pictureUrl"]').value.trim();
      var hidden = dishForm.querySelector('[name="visibility"]').value === 'hidden';
      if (!name) { return fail('Please give the dish a name.'); }
      var price = Number(priceRaw);
      if (priceRaw === '' || !isFinite(price) || price <= 0) {
        return fail('Please enter a price above GH\u20b50 — every dish needs a price so the order total includes it.');
      }
      price = Math.round(price * 100) / 100;
      if (pictureUrl && !/^https?:\/\//i.test(pictureUrl)) {
        return fail('The photo link must start with http:// or https:// — or choose a photo from this device instead.');
      }
      var img = pendingDishPicture || pictureUrl;
      if (editingDishId) {
        var patch = { name: name, desc: desc, price: price, hidden: hidden };
        if (img) { patch.img = img; patch.alt = name; }
        demo.updateDish(editingDishId, patch);
        resetDishForm();
        renderMenu();
        refreshPublicMenu();
        dishSavedMsg(name + ' updated — the Order Food page now shows the change.');
      } else {
        demo.addDish({ name: name, desc: desc, price: price, hidden: hidden, img: img, alt: name });
        resetDishForm();
        renderMenu();
        refreshPublicMenu();
        dishSavedMsg(name + (hidden ? ' added, hidden from the Order Food page.' : ' added — it is now on the Order Food page.'));
      }
    });
  }

  /* ---- venue details (editable; the site updates to match) ---- */
  function applyVenue(prev, next) {
    var pairs = [];
    function pair(oldText, newText) {
      if (oldText && newText && oldText !== newText) { pairs.push([oldText, newText]); }
    }
    pair(prev.address, next.address);
    pair(prev.plusCode, next.plusCode);
    pair(prev.phone, next.phone);
    pair(prev.pitchPhone, next.pitchPhone);
    if (!prev.openingHours && next.openingHours) {
      pair('Opening hours to be confirmed \u2014 please call us', 'Opening hours: ' + next.openingHours);
      pair('Opening hours \u2014 please call the venue to confirm before you visit', 'Opening hours: ' + next.openingHours);
      pair('To be confirmed \u2014 please call us', next.openingHours);
    } else if (prev.openingHours && !next.openingHours) {
      pair('Opening hours: ' + prev.openingHours, 'Opening hours to be confirmed \u2014 please call us');
      pair(prev.openingHours, 'To be confirmed \u2014 please call us');
    } else {
      pair('Opening hours: ' + prev.openingHours, 'Opening hours: ' + next.openingHours);
      pair(prev.openingHours, next.openingHours);
    }
    ['1h', '1h30', '2h'].forEach(function (id, i) {
      pair('GH\u20b5' + demo.fmt(prev.prices[id]), '\uE000' + i + '\uE001');
    });
    if (pairs.length) {
      var walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
        acceptNode: function (node) {
          var el = node.parentElement;
          while (el) {
            var tag = el.tagName;
            if (tag === 'SCRIPT' || tag === 'STYLE' || tag === 'TEXTAREA') { return NodeFilter.FILTER_REJECT; }
            if (el.id === 'reqBody' || el.id === 'enqBody' || el.id === 'adminEventsList' || el.id === 'eventsList' ||
                el.id === 'adminDishList' || el.id === 'dishGrid' || el.id === 'cartItems' || el.id === 'orderBody') {
              return NodeFilter.FILTER_REJECT;
            }
            el = el.parentElement;
          }
          return NodeFilter.FILTER_ACCEPT;
        }
      });
      var nodes = [];
      while (walker.nextNode()) { nodes.push(walker.currentNode); }
      nodes.forEach(function (node) {
        var text = node.nodeValue;
        var changed = text;
        pairs.forEach(function (p) { changed = changed.split(p[0]).join(p[1]); });
        ['1h', '1h30', '2h'].forEach(function (id, i) {
          changed = changed.split('\uE000' + i + '\uE001').join('GH\u20b5' + demo.fmt(next.prices[id]));
        });
        if (changed !== text) { node.nodeValue = changed; }
      });
    }
    document.querySelectorAll('a[href^="tel:"]').forEach(function (a) {
      var digits = a.getAttribute('href').replace(/\D/g, '');
      if (digits === prev.phone.replace(/\D/g, '')) { a.setAttribute('href', 'tel:' + next.phone.replace(/[\s()-]/g, '')); }
      if (digits === prev.pitchPhone.replace(/\D/g, '')) { a.setAttribute('href', 'tel:' + next.pitchPhone.replace(/[\s()-]/g, '')); }
    });
    var oldWa = demo.phoneIntl(prev.phone), newWa = demo.phoneIntl(next.phone);
    var oldPitchWa = demo.phoneIntl(prev.pitchPhone), newPitchWa = demo.phoneIntl(next.pitchPhone);
    document.querySelectorAll('a[href*="wa.me/"]').forEach(function (a) {
      var href = a.getAttribute('href');
      if (oldWa && href.indexOf('wa.me/' + oldWa) !== -1) { href = href.split('wa.me/' + oldWa).join('wa.me/' + newWa); }
      if (oldPitchWa && href.indexOf('wa.me/' + oldPitchWa) !== -1) { href = href.split('wa.me/' + oldPitchWa).join('wa.me/' + newPitchWa); }
      a.setAttribute('href', href);
    });
    if (window.HAPPYDAYZ) {
      window.HAPPYDAYZ.whatsappNumber = newWa;
      window.HAPPYDAYZ.whatsappDisplay = next.phone;
      window.HAPPYDAYZ.pitchWhatsappNumber = newPitchWa;
      window.HAPPYDAYZ.pitchWhatsappDisplay = next.pitchPhone;
    }
    var mbDur = document.getElementById('mb-duration');
    if (mbDur) {
      Array.prototype.forEach.call(mbDur.options, function (opt) {
        var d = demo.durationById(opt.value);
        opt.textContent = d.label + ' \u2014 GH\u20b5' + demo.fmt(d.price);
      });
    }
    var checked = document.querySelector('.pitch-form input[name="duration"]:checked');
    if (checked) { checked.dispatchEvent(new Event('change', { bubbles: true })); }
  }
  function fillVenueForm() {
    var form = document.getElementById('venueForm');
    if (!form) { return; }
    var v = demo.getVenue();
    form.querySelector('[name="phone"]').value = v.phone;
    form.querySelector('[name="pitchPhone"]').value = v.pitchPhone;
    form.querySelector('[name="address"]').value = v.address;
    form.querySelector('[name="plusCode"]').value = v.plusCode;
    form.querySelector('[name="openingHours"]').value = v.openingHours;
    form.querySelector('[name="price1h"]').value = v.prices['1h'];
    form.querySelector('[name="price1h30"]').value = v.prices['1h30'];
    form.querySelector('[name="price2h"]').value = v.prices['2h'];
  }
  var venueForm = document.getElementById('venueForm');
  if (venueForm) {
    venueForm.addEventListener('submit', function (ev) {
      ev.preventDefault();
      var err = venueForm.querySelector('.form-error');
      function fail(msg) {
        err.textContent = msg;
        err.classList.add('show');
        err.scrollIntoView({ behavior: 'instant', block: 'center' });
      }
      err.classList.remove('show');
      var next = {
        phone: venueForm.querySelector('[name="phone"]').value.trim(),
        pitchPhone: venueForm.querySelector('[name="pitchPhone"]').value.trim(),
        address: venueForm.querySelector('[name="address"]').value.trim(),
        plusCode: venueForm.querySelector('[name="plusCode"]').value.trim(),
        openingHours: venueForm.querySelector('[name="openingHours"]').value.trim(),
        prices: {
          '1h': Math.round(Number(venueForm.querySelector('[name="price1h"]').value)),
          '1h30': Math.round(Number(venueForm.querySelector('[name="price1h30"]').value)),
          '2h': Math.round(Number(venueForm.querySelector('[name="price2h"]').value))
        }
      };
      if (!next.phone) { return fail('Please enter the venue phone number.'); }
      if (!next.pitchPhone) { return fail('Please enter the pitch bookings phone number.'); }
      if (!next.address) { return fail('Please enter the venue address.'); }
      if (!(next.prices['1h'] > 0) || !(next.prices['1h30'] > 0) || !(next.prices['2h'] > 0)) {
        return fail('Please enter a pitch price above GH\u20b50 for each duration.');
      }
      var prev = JSON.parse(JSON.stringify(demo.getVenue()));
      demo.updateVenue(next);
      applyVenue(prev, next);
      var ok = document.getElementById('venueSaved');
      if (ok) {
        ok.textContent = 'Saved — the site now shows these details.';
        setTimeout(function () { ok.textContent = ''; }, 6000);
      }
    });
  }

  var resetBtn = document.getElementById('resetDemo');
  if (resetBtn) {
    var armed = false;
    resetBtn.addEventListener('click', function () {
      if (!armed) {
        armed = true;
        resetBtn.textContent = 'Tap again to confirm reset';
        setTimeout(function () { armed = false; resetBtn.textContent = 'Reset demo data'; }, 4000);
        return;
      }
      armed = false;
      resetBtn.textContent = 'Reset demo data';
      var prevVenue = JSON.parse(JSON.stringify(demo.getVenue()));
      demo.resetDemo();
      applyVenue(prevVenue, demo.getVenue());
      renderAll();
      var saved = document.getElementById('resetSaved');
      if (saved) {
        saved.textContent = 'Demo reset.';
        setTimeout(function () { saved.textContent = ''; }, 3000);
      }
    });
  }

  function renderAll() {
    renderOrders();
    renderMenu();
    refreshPublicMenu();
    renderRequests();
    renderEnquiries();
    renderEvents();
    fillVenueForm();
  }
  renderEvents();
  renderMenu();
  fillVenueForm();
})();


;

/* Back to top: appears once the visitor has scrolled down, stacked
   above the WhatsApp button (and clear of the cart bar, which sits
   to its left), in the building's terracotta. Smooth-scrolls to the
   top, unless the visitor prefers reduced motion. */
(function () {
  'use strict';
  var btn = document.getElementById('toTop');
  if (!btn) { return; }
  var reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function onScroll() {
    btn.classList.toggle('show', window.pageYOffset > 600);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('hashchange', function () { setTimeout(onScroll, 60); });
  btn.addEventListener('click', function () {
    window.scrollTo({ top: 0, left: 0, behavior: reduced ? 'auto' : 'smooth' });
  });
  onScroll();
})();

;

/* Home hero slideshow: the lounge sign first, then the wide
   building shot, then the pool, then a game on the pitch,
   crossfading every 5 seconds. The arrows switch by hand and
   restart the 5-second timer. */
(function () {
  'use strict';
  var slides = document.querySelectorAll('.hero img.hero-bg');
  if (slides.length < 2) return;
  var current = 0;
  var timer = null;
  var reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function show(index) {
    slides[current].classList.remove('is-active');
    current = ((index % slides.length) + slides.length) % slides.length;
    slides[current].classList.add('is-active');
  }
  function startTimer() {
    if (reduced) return;
    if (timer) clearInterval(timer);
    timer = setInterval(function () {
      if (document.hidden) return;
      var home = document.getElementById('page-home');
      if (home && !home.classList.contains('active')) return;
      show(current + 1);
    }, 5000);
  }
  var prev = document.querySelector('.hero-arrow-prev');
  var next = document.querySelector('.hero-arrow-next');
  if (prev) prev.addEventListener('click', function () { show(current - 1); startTimer(); });
  if (next) next.addEventListener('click', function () { show(current + 1); startTimer(); });
  startTimer();
})();
