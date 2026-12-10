/* Happy Dayz Lounge — staff dashboard (demo).
   DEMO ONLY: requests live in this browser's localStorage under
   'happydayz-demo-v1'. There is no database and no server. Login
   accepts any email and password — it is a demo gate, not security.
   Venue details and events edited here also live in this browser
   only; the public pages read them from the same store. */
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
  /* "10 Dec 2026, 14:32" — when a request or message was filled in. */
  function fmtSubmitted(iso) {
    var d = new Date(iso);
    if (isNaN(d.getTime())) { return '—'; }
    var mon = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][d.getMonth()];
    return d.getDate() + ' ' + mon + ' ' + d.getFullYear() + ', ' +
      String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0');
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
      var manual = r.manual ? '<span class="sample-pill">Added by staff</span>' : '';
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
        '<td data-label="Reference"><b>' + esc(r.ref) + '</b>' + sample + manual + '<br><span style="color:var(--muted);font-size:.85rem">GH\u00a2' + demo.fmt(r.price) + '</span></td>' +
        '<td data-label="Name">' + esc(r.name) + '<br><a href="tel:' + esc(r.phone.replace(/\s/g, '')) + '">' + esc(r.phone) + '</a></td>' +
        '<td data-label="Date &amp; time">' + esc(demo.prettyDate(r.date)) + '<br>' + esc(r.time) + ' &middot; ' + esc(r.durationLabel) + '</td>' +
        '<td data-label="Submitted">' + esc(fmtSubmitted(r.created)) + '</td>' +
        '<td data-label="Notes" style="white-space:pre-line">' + (r.notes ? esc(r.notes) : '<span style="color:var(--muted)">—</span>') + '</td>' +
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

  /* ---- add a booking manually (phone / in-person booking) ---- */
  var mbForm = document.getElementById('manualBookingForm');
  if (mbForm) {
    var mbPrice = document.getElementById('mbPrice');
    var mbErr = mbForm.querySelector('.form-error');
    var mbOk = document.getElementById('mbOk');
    function mbDuration() {
      var sel = mbForm.querySelector('input[name="mb-duration"]:checked');
      return sel ? demo.durationById(sel.value) : demo.durationById('1h');
    }
    function mbUpdatePrice() {
      var d = mbDuration();
      if (mbPrice) {
        mbPrice.innerHTML = 'Total: <b>GH\u00a2' + demo.fmt(d.price) + '</b> <small>for ' + d.label + ' &middot; pay at the venue</small>';
      }
    }
    mbForm.querySelectorAll('input[name="mb-duration"]').forEach(function (r) {
      r.addEventListener('change', mbUpdatePrice);
    });
    mbUpdatePrice();
    mbForm.addEventListener('submit', function (ev) {
      ev.preventDefault();
      mbErr.classList.remove('show');
      if (mbOk) { mbOk.classList.remove('show'); }
      function fail(msg) {
        mbErr.textContent = msg;
        mbErr.classList.add('show');
      }
      var today = new Date().toISOString().split('T')[0];
      var name = mbForm.querySelector('[name="name"]').value.trim();
      var phone = mbForm.querySelector('[name="phone"]').value.trim();
      var date = mbForm.querySelector('[name="date"]').value;
      var time = mbForm.querySelector('[name="time"]').value;
      var notes = mbForm.querySelector('[name="notes"]').value.trim();
      if (!name) { return fail('Please enter the guest\u2019s name.'); }
      if (!phone) { return fail('Please enter the guest\u2019s phone number.'); }
      if (!date) { return fail('Please choose a date for the game.'); }
      if (date < today) { return fail('The date cannot be in the past.'); }
      if (!time) { return fail('Please choose a start time.'); }
      var dur = mbDuration();
      var clash = demo.slotTaken(date, time, dur.id);
      if (clash) {
        return fail('That slot is already booked — an approved booking runs at ' + clash.time +
          ' on ' + demo.prettyDate(clash.date || date) + '. Please pick another time.');
      }
      var saved = demo.addManualRequest({
        name: name, phone: phone, date: date, time: time,
        duration: dur.id, durationLabel: dur.label, price: dur.price,
        notes: notes
      });
      mbForm.reset();
      mbUpdatePrice();
      renderRequests();
      if (mbOk) {
        mbOk.textContent = 'Booking added and approved — reference ' + saved.ref + '. ' +
          dur.label + ' on ' + demo.prettyDate(date) + ' at ' + time + '. The slot is now blocked on the Football page.';
        mbOk.classList.add('show');
      }
    });
  }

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
        '<td data-label="Submitted">' + esc(fmtSubmitted(e.created)) + '</td>' +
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

  /* ---- venue details (editable) ---- */
  var venueForm = document.getElementById('venueForm');
  function fillVenueForm() {
    if (!venueForm) { return; }
    var v = demo.getVenue();
    var p = demo.getPrices();
    venueForm.querySelector('[name="phone"]').value = v.phone;
    venueForm.querySelector('[name="pitchPhone"]').value = v.pitchPhone;
    venueForm.querySelector('[name="location"]').value = v.location;
    venueForm.querySelector('[name="plusCode"]').value = v.plusCode;
    venueForm.querySelector('[name="description"]').value = v.description;
    venueForm.querySelector('[name="price1h"]').value = p['1h'];
    venueForm.querySelector('[name="price1h30"]').value = p['1h30'];
    venueForm.querySelector('[name="price2h"]').value = p['2h'];
  }
  if (venueForm) {
    var venueErr = venueForm.querySelector('.form-error');
    var venueSaved = document.getElementById('venueSaved');
    venueForm.addEventListener('submit', function (ev) {
      ev.preventDefault();
      venueErr.classList.remove('show');
      if (venueSaved) { venueSaved.textContent = ''; }
      function fail(msg) {
        venueErr.textContent = msg;
        venueErr.classList.add('show');
      }
      var phone = venueForm.querySelector('[name="phone"]').value.trim();
      var pitchPhone = venueForm.querySelector('[name="pitchPhone"]').value.trim();
      var location = venueForm.querySelector('[name="location"]').value.trim();
      var plusCode = venueForm.querySelector('[name="plusCode"]').value.trim();
      var description = venueForm.querySelector('[name="description"]').value.trim();
      var p1 = parseFloat(venueForm.querySelector('[name="price1h"]').value);
      var p2 = parseFloat(venueForm.querySelector('[name="price1h30"]').value);
      var p3 = parseFloat(venueForm.querySelector('[name="price2h"]').value);
      if (!phone) { return fail('Please enter the venue phone number.'); }
      if (!pitchPhone) { return fail('Please enter the pitch bookings phone number.'); }
      if (!location) { return fail('Please enter the venue location.'); }
      if (!description) { return fail('Please enter the short venue description.'); }
      if (!isFinite(p1) || p1 <= 0 || !isFinite(p2) || p2 <= 0 || !isFinite(p3) || p3 <= 0) {
        return fail('Please enter a price above GH\u00a20 for each duration.');
      }
      demo.saveVenue({
        phone: phone, pitchPhone: pitchPhone, location: location,
        plusCode: plusCode, description: description,
        prices: { '1h': p1, '1h30': p2, '2h': p3 }
      });
      if (window.HappyDayzApplyVenue) { window.HappyDayzApplyVenue(); }
      /* Refresh the manual booking total, which is computed in admin.js. */
      var mbChecked = document.querySelector('input[name="mb-duration"]:checked');
      if (mbChecked) { mbChecked.dispatchEvent(new Event('change')); }
      if (venueSaved) {
        venueSaved.textContent = 'Venue details saved — the public pages now show these.';
        setTimeout(function () { venueSaved.textContent = ''; }, 4000);
      }
    });
  }

  /* ---- events manager ---- */
  var eventForm = document.getElementById('eventForm');
  var eventList = document.getElementById('eventAdminList');
  var eventImgInput = document.getElementById('ev-image');
  var eventImgPreview = document.getElementById('evImgPreview');
  var eventImgWarn = document.getElementById('evImgWarn');
  var eventEditId = document.getElementById('evEditId');
  var eventSubmitBtn = document.getElementById('evSubmit');
  var eventCancelBtn = document.getElementById('evCancel');
  var pendingImage = null; /* data URL of the picture chosen for the event being added/edited */
  var editingImage = null; /* existing picture kept when editing without choosing a new one */

  /* Shrink a chosen photo so it fits demo storage: max 1200px, JPEG. */
  function readImageFile(file, cb) {
    var reader = new FileReader();
    reader.onload = function () {
      var img = new Image();
      img.onload = function () {
        var max = 1200, w = img.width, h = img.height;
        if (w > max || h > max) {
          var s = Math.min(max / w, max / h);
          w = Math.round(w * s); h = Math.round(h * s);
        }
        var c = document.createElement('canvas');
        c.width = w; c.height = h;
        c.getContext('2d').drawImage(img, 0, 0, w, h);
        cb(c.toDataURL('image/jpeg', 0.82));
      };
      img.onerror = function () { cb(reader.result); };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  }
  if (eventImgInput) {
    eventImgInput.addEventListener('change', function () {
      var file = eventImgInput.files && eventImgInput.files[0];
      if (!file) { pendingImage = null; return; }
      if (eventImgWarn) {
        eventImgWarn.textContent = file.size > 1024 * 1024
          ? 'That photo is over 1 MB — it will be shrunk to fit demo storage, but a smaller photo works best.'
          : '';
      }
      readImageFile(file, function (dataUrl) {
        pendingImage = dataUrl;
        if (eventImgPreview) {
          eventImgPreview.src = dataUrl;
          eventImgPreview.style.display = '';
        }
      });
    });
  }
  function resetEventForm() {
    if (!eventForm) { return; }
    eventForm.reset();
    if (eventEditId) { eventEditId.value = ''; }
    if (eventSubmitBtn) { eventSubmitBtn.textContent = 'Add Event'; }
    var evFormTitle = document.getElementById('evFormTitle');
    if (evFormTitle) { evFormTitle.textContent = 'Add an event'; }
    if (eventCancelBtn) { eventCancelBtn.style.display = 'none'; }
    if (eventImgPreview) { eventImgPreview.style.display = 'none'; eventImgPreview.src = ''; }
    if (eventImgWarn) { eventImgWarn.textContent = ''; }
    pendingImage = null;
    editingImage = null;
  }
  if (eventCancelBtn) {
    eventCancelBtn.addEventListener('click', function () { resetEventForm(); });
  }
  function renderEventsAdmin() {
    if (!eventList) { return; }
    var list = demo.getEvents().slice().sort(function (a, b) {
      var ka = (a.date || '') + ' ' + (a.time || '');
      var kb = (b.date || '') + ' ' + (b.time || '');
      return ka < kb ? -1 : (ka > kb ? 1 : 0);
    });
    var empty = document.getElementById('eventEmpty');
    if (!list.length) {
      eventList.innerHTML = '';
      if (empty) { empty.style.display = ''; }
      return;
    }
    if (empty) { empty.style.display = 'none'; }
    eventList.innerHTML = list.map(function (e) {
      var when = demo.prettyDate(e.date) + (e.time ? ' \u00b7 ' + e.time : '');
      return '<div class="admin-event">' +
        (e.image ? '<img src="' + esc(e.image) + '" alt="' + esc(e.title) + '">' : '') +
        '<div class="ev-info"><h4>' + esc(e.title) + '</h4>' +
        '<p class="ev-meta">' + esc(when) + '</p>' +
        (e.details ? '<p style="white-space:pre-line">' + esc(e.details) + '</p>' : '') +
        '</div>' +
        '<div class="ev-actions">' +
        '<button class="btn small" data-ev-edit="' + esc(e.id) + '">Edit</button> ' +
        '<button class="btn small dark" data-ev-del="' + esc(e.id) + '">Delete</button>' +
        '</div></div>';
    }).join('');
    eventList.querySelectorAll('[data-ev-del]').forEach(function (b) {
      b.addEventListener('click', function () {
        var id = b.getAttribute('data-ev-del');
        var ev = demo.getEvents().filter(function (e) { return e.id === id; })[0];
        if (!window.confirm('Delete this event' + (ev ? ' — ' + ev.title : '') + '?')) { return; }
        demo.deleteEvent(id);
        renderEventsAdmin();
      });
    });
    eventList.querySelectorAll('[data-ev-edit]').forEach(function (b) {
      b.addEventListener('click', function () {
        var id = b.getAttribute('data-ev-edit');
        var ev = demo.getEvents().filter(function (e) { return e.id === id; })[0];
        if (!ev || !eventForm) { return; }
        eventForm.querySelector('[name="title"]').value = ev.title;
        eventForm.querySelector('[name="date"]').value = ev.date;
        eventForm.querySelector('[name="time"]').value = ev.time || '';
        eventForm.querySelector('[name="details"]').value = ev.details || '';
        if (eventEditId) { eventEditId.value = ev.id; }
        editingImage = ev.image || null;
        pendingImage = null;
        if (eventImgPreview) {
          if (ev.image) { eventImgPreview.src = ev.image; eventImgPreview.style.display = ''; }
          else { eventImgPreview.style.display = 'none'; eventImgPreview.src = ''; }
        }
        if (eventSubmitBtn) { eventSubmitBtn.textContent = 'Save Changes'; }
        var evFormTitle = document.getElementById('evFormTitle');
        if (evFormTitle) { evFormTitle.textContent = 'Edit event'; }
        if (eventCancelBtn) { eventCancelBtn.style.display = ''; }
        eventForm.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    });
  }
  if (eventForm) {
    var evErr = eventForm.querySelector('.form-error');
    var evOk = document.getElementById('evOk');
    eventForm.addEventListener('submit', function (ev) {
      ev.preventDefault();
      evErr.classList.remove('show');
      if (evOk) { evOk.classList.remove('show'); }
      function fail(msg) {
        evErr.textContent = msg;
        evErr.classList.add('show');
      }
      var today = new Date().toISOString().split('T')[0];
      var title = eventForm.querySelector('[name="title"]').value.trim();
      var date = eventForm.querySelector('[name="date"]').value;
      var time = eventForm.querySelector('[name="time"]').value;
      var details = eventForm.querySelector('[name="details"]').value.trim();
      if (!title) { return fail('Please enter the event title.'); }
      if (!date) { return fail('Please choose the event date.'); }
      if (date < today) { return fail('The event date cannot be in the past.'); }
      var image = pendingImage || editingImage || '';
      var fields = { title: title, date: date, time: time, details: details, image: image };
      try {
        if (eventEditId && eventEditId.value) {
          demo.updateEvent(eventEditId.value, fields);
          if (evOk) { evOk.textContent = 'Event updated — it now shows the new details on the Events page.'; }
        } else {
          demo.addEvent(fields);
          if (evOk) { evOk.textContent = 'Event added — it now shows on the Events page (in this browser, demo).'; }
        }
      } catch (e) {
        return fail('That photo is too large for demo storage — please try a smaller photo (under 1 MB).');
      }
      resetEventForm();
      renderEventsAdmin();
      if (evOk) { evOk.classList.add('show'); }
    });
  }

  /* ---- reset demo ---- */
  var resetBtn = document.getElementById('resetDemo');
  if (resetBtn) {
    resetBtn.addEventListener('click', function () {
      if (!window.confirm('Reset the demo? This clears all booking requests, messages, events and venue changes saved in this browser and restores the sample entries and the venue\u2019s published details.')) { return; }
      demo.resetDemo();
      if (window.HappyDayzApplyVenue) { window.HappyDayzApplyVenue(); }
      var mbChecked = document.querySelector('input[name="mb-duration"]:checked');
      if (mbChecked) { mbChecked.dispatchEvent(new Event('change')); }
      renderAll();
      var saved = document.getElementById('resetSaved');
      if (saved) {
        saved.textContent = 'Demo reset.';
        setTimeout(function () { saved.textContent = ''; }, 3000);
      }
    });
  }

  function renderAll() {
    renderRequests();
    renderEnquiries();
    fillVenueForm();
    renderEventsAdmin();
  }
})();
