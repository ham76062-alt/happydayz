/* Happy Dayz Lounge — demo data store (staff dashboard demo).
   No backend, no database, no Supabase. Everything lives in this
   browser only, under localStorage key 'happydayz-demo-v1'.
   Pitch prices and phone numbers below are the venue's own published
   facts (Sports Complex flyer, 5 March 2025). Venue details and
   prices can be edited in the dashboard; edits are stored here and
   the public pages read them, falling back to these defaults. */
(function () {
  'use strict';

  var KEY = 'happydayz-demo-v1';

  var DEFAULT_PRICES = { '1h': 300, '1h30': 400, '2h': 500 };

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

  /* Editable venue details. Defaults are the venue's published facts;
     the dashboard can change them and the public pages read the
     stored values, falling back to these when nothing was edited. */
  var DEFAULT_VENUE = {
    phone: '053 077 3301',
    pitchPhone: '059 651 7928',
    location: 'Basic Needs Junction, opposite UDS Tamale Campus Entrance, North Kanvilli, Tamale',
    plusCode: '947F+XF Tamale',
    description: 'A lounge, restaurant, pool bar and nightclub in Tamale — good times, great food and unforgettable moments, with a swimming pool, garden spaces and a football pitch.',
    prices: { '1h': 300, '1h30': 400, '2h': 500 }
  };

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
  function fmt(n) {
    return String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  }
  function timeToMins(t) {
    var p = String(t || '').split(':');
    return (+p[0] || 0) * 60 + (+p[1] || 0);
  }

  /* ---------- phone helpers ---------- */
  function phoneDigits(s) {
    return String(s || '').replace(/\D/g, '');
  }
  function phoneIntl(s) {
    var d = phoneDigits(s);
    if (d.indexOf('233') === 0) { return d; }
    if (d.charAt(0) === '0') { return '233' + d.slice(1); }
    return '233' + d;
  }

  /* ---------- seed (first load only; dates are relative to today) ----------
     Sample requests are clearly marked sample:true and shown as
     "DEMO SAMPLE" in the dashboard. They are not real bookings. */
  function cloneVenue() {
    return JSON.parse(JSON.stringify(DEFAULT_VENUE));
  }
  function seed() {
    return {
      venue: cloneVenue(),
      events: [],
      requests: [
        { id: 'demo-r1', ref: 'HDZ-SAMPLE-1', name: 'Kwame Mensah', phone: '024 111 2222',
          date: plusDays(3), time: '16:00', duration: '1h', durationLabel: '1 hour',
          price: 300, notes: 'Weekend game with friends',
          status: 'Approved', sample: true, created: new Date().toISOString() },
        { id: 'demo-r2', ref: 'HDZ-SAMPLE-2', name: 'Ama Serwaa', phone: '055 333 4444',
          date: plusDays(5), time: '18:00', duration: '2h', durationLabel: '2 hours',
          price: 500, notes: '',
          status: 'New', sample: true, created: new Date().toISOString() }
      ],
      enquiries: [
        { id: 'demo-e1', name: 'Efua Asante', phone: '020 555 6666', email: '',
          message: 'Do you host birthday parties by the pool?',
          status: 'New', sample: true, created: new Date().toISOString() }
      ]
    };
  }

  /* ---------- load / save ---------- */
  function load() {
    try {
      var raw = localStorage.getItem(KEY);
      if (!raw) {
        var s = seed();
        localStorage.setItem(KEY, JSON.stringify(s));
        return s;
      }
      var data = JSON.parse(raw);
      var migrated = false;
      if (!data.venue) { data.venue = cloneVenue(); migrated = true; }
      if (!data.events) { data.events = []; migrated = true; }
      if (!data.requests) { data.requests = []; migrated = true; }
      if (!data.enquiries) { data.enquiries = []; migrated = true; }
      if (migrated) { save(data); }
      return data;
    } catch (e) {
      return seed();
    }
  }
  function save(data) {
    try { localStorage.setItem(KEY, JSON.stringify(data)); } catch (e) { /* storage unavailable */ }
  }

  /* ---------- venue details (editable in the dashboard) ---------- */
  function getVenue() {
    var data = load();
    var v = data.venue || {};
    var out = {};
    Object.keys(DEFAULT_VENUE).forEach(function (k) {
      if (k === 'prices') { return; }
      out[k] = (v[k] === undefined || v[k] === '') ? DEFAULT_VENUE[k] : v[k];
    });
    out.prices = getPrices();
    return out;
  }
  function getPrices() {
    var data = load();
    var stored = (data.venue && data.venue.prices) || {};
    var p = {};
    Object.keys(DEFAULT_PRICES).forEach(function (id) {
      var n = parseFloat(stored[id]);
      p[id] = (isFinite(n) && n > 0) ? n : DEFAULT_PRICES[id];
    });
    return p;
  }
  function saveVenue(patch) {
    var data = load();
    var v = data.venue || {};
    Object.keys(patch || {}).forEach(function (k) {
      if (k === 'prices') {
        v.prices = Object.assign({}, v.prices || {}, patch.prices);
      } else {
        v[k] = patch[k];
      }
    });
    data.venue = v;
    save(data);
    return getVenue();
  }
  function getDurations() {
    var prices = getPrices();
    return DURATIONS.map(function (d) {
      return { id: d.id, label: d.label, mins: d.mins, price: prices[d.id] };
    });
  }

  /* ---------- slot check ----------
     A slot is taken when an Approved request overlaps the requested
     start time + duration. Times are compared as absolute instants, not
     minutes within one day, so a booking that runs past midnight —
     e.g. 23:00 for 2 hours, ending 01:00 — is correctly checked against
     the next day's early bookings too. */
  function overlaps(aStart, aEnd, bStart, bEnd) {
    return aStart < bEnd && bStart < aEnd;
  }
  function absStart(date, time) {
    var dp = String(date || '').split('-');
    var tp = String(time || '00:00').split(':');
    return new Date(+dp[0], (+dp[1] || 1) - 1, +dp[2] || 1, +tp[0] || 0, +tp[1] || 0).getTime();
  }
  function slotTaken(date, time, durationId) {
    var data = load();
    var durs = getDurations();
    var dur = durs.filter(function (d) { return d.id === durationId; })[0] || durs[0];
    var start = absStart(date, time);
    var end = start + dur.mins * 60000;
    var clash = null;
    data.requests.forEach(function (r) {
      if (r.status !== 'Approved') { return; }
      var rDur = durs.filter(function (d) { return d.id === r.duration; })[0] || durs[0];
      var rStart = absStart(r.date, r.time);
      var rEnd = rStart + rDur.mins * 60000;
      if (overlaps(start, end, rStart, rEnd)) { clash = r; }
    });
    return clash;
  }

  function makeRef(date) {
    return 'HDZ-' + String(date || '').replace(/-/g, '') + '-' + String(Math.floor(1000 + Math.random() * 9000));
  }
  function addRequest(req) {
    var data = load();
    req.id = 'r' + Date.now().toString(36) + Math.floor(Math.random() * 1296).toString(36);
    req.ref = makeRef(req.date);
    req.status = 'New';
    req.created = new Date().toISOString();
    data.requests.push(req);
    save(data);
    return req;
  }
  /* A booking taken by phone or in person: saved as Approved straight
     away, so the slot is blocked on the Football page at once. */
  function addManualRequest(req) {
    var data = load();
    req.id = 'r' + Date.now().toString(36) + Math.floor(Math.random() * 1296).toString(36);
    req.ref = makeRef(req.date);
    req.status = 'Approved';
    req.manual = true;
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
  function setEnquiryStatus(id, status) {
    var data = load();
    data.enquiries.forEach(function (e) { if (e.id === id) { e.status = status; } });
    save(data);
  }

  /* ---------- events (added in the dashboard, shown on Events page) ---------- */
  function getEvents() {
    return load().events.slice();
  }
  function addEvent(ev) {
    var data = load();
    ev.id = 'ev' + Date.now().toString(36) + Math.floor(Math.random() * 1296).toString(36);
    ev.created = new Date().toISOString();
    data.events.push(ev);
    save(data);
    return ev;
  }
  function updateEvent(id, fields) {
    var data = load();
    data.events.forEach(function (e) {
      if (e.id === id) {
        Object.keys(fields || {}).forEach(function (k) { e[k] = fields[k]; });
      }
    });
    save(data);
  }
  function deleteEvent(id) {
    var data = load();
    data.events = data.events.filter(function (e) { return e.id !== id; });
    save(data);
  }

  function resetDemo() {
    var s = seed();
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
    addRequest: addRequest,
    addManualRequest: addManualRequest,
    addEnquiry: addEnquiry,
    setRequestStatus: setRequestStatus,
    setEnquiryStatus: setEnquiryStatus,
    slotTaken: slotTaken,
    resetDemo: resetDemo,
    prettyDate: prettyDate,
    fmt: fmt,
    phoneDigits: phoneDigits,
    phoneIntl: phoneIntl,
    getVenue: getVenue,
    saveVenue: saveVenue,
    getPrices: getPrices,
    getDurations: getDurations,
    getEvents: getEvents,
    addEvent: addEvent,
    updateEvent: updateEvent,
    deleteEvent: deleteEvent,
    durationById: function (id) {
      return getDurations().filter(function (d) { return d.id === id; })[0] || getDurations()[0];
    }
  };
})();
