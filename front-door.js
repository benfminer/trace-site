/* TRACE front door: the student page.
   Everything shown comes from data.js. This file only draws it.
   Nothing is saved, sent or remembered. There is no student file here yet. */
(function () {
  'use strict';

  var D = window.FRONT_DOOR;
  var app = document.getElementById('app');

  /* ---------- small helpers ---------- */
  function h(tag, attrs) {
    var n = document.createElement(tag), k, i, c;
    for (k in attrs || {}) {
      if (k === 'text') n.textContent = attrs[k];
      else if (k.indexOf('on') === 0) n.addEventListener(k.slice(2), attrs[k]);
      else if (attrs[k] !== null && attrs[k] !== undefined) n.setAttribute(k, attrs[k]);
    }
    for (i = 2; i < arguments.length; i++) {
      c = arguments[i];
      if (c === null || c === undefined || c === false) continue;
      n.appendChild(typeof c === 'string' ? document.createTextNode(c) : c);
    }
    return n;
  }

  /* Fixed drawings. Never built from anything a person typed. */
  var ICONS = {
    house: '<path d="M4 11l8-7 8 7v9h-5.500v-6h-5v6H4z"/>',
    loud: '<path d="M4 9v6h4l5 4V5L8 9z"/><path d="M16.500 8.500a5 5 0 0 1 0 7"/>',
    stop: '<rect x="6" y="6" width="12" height="12" rx="1.500"/>',
    out: '<path d="M10 5H5v14h14v-5"/><path d="M14 5h5v5M19 5l-8 8"/>',
    school: '<path d="M12 6c-2-1.300-4.700-2-8-2v14c3.300 0 6 .7 8 2 2-1.300 4.700-2 8-2V4c-3.300 0-6 .7-8 2z"/><path d="M12 6v14"/>',
    work: '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2M3 13h18"/>',
    home: '<circle cx="8" cy="15" r="4"/><path d="M11 12l8-8M16 7l3 3M13.500 9.500l2 2"/>',
    'out-area': '<path d="M12 21s7-6.200 7-11.500a7 7 0 1 0-14 0C5 14.800 12 21 12 21z"/><circle cx="12" cy="9.500" r="2.500"/>',
    health: '<path d="M12 20s-7.500-4.600-7.500-10.200A4.300 4.300 0 0 1 12 7.200a4.300 4.300 0 0 1 7.500 2.600C19.500 15.400 12 20 12 20z"/>',
    'speaking-up': '<path d="M4 5h16v11H10l-5 4v-4H4z"/>'
  };
  function icon(name) {
    var s = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    s.setAttribute('viewBox', '0 0 24 24');
    s.setAttribute('class', 'ico');
    s.setAttribute('aria-hidden', 'true');
    s.innerHTML = ICONS[name] || '';
    return s;
  }
  function areaIcon(a) { return icon(a.id === 'out' ? 'out-area' : a.id); }

  /* Only 'student' and 'with-staff' entries ever reach a student screen. */
  function shown(list) {
    return list.filter(function (e) { return e.url && (e.who === 'student' || e.who === 'with-staff'); });
  }

  /* ---------- read aloud ----------
     Starts only on a tap. A second tap stops it. Read in short pieces,
     because long passages cut off in some browsers. */
  var canSpeak = 'speechSynthesis' in window && 'SpeechSynthesisUtterance' in window;
  var voice = null, listenButton = null;
  function findVoice() {
    var all = window.speechSynthesis.getVoices().filter(function (v) { return /^en/i.test(v.lang); });
    voice = all.filter(function (v) { return v.localService && /^en-US/i.test(v.lang); })[0] ||
            all.filter(function (v) { return v.localService; })[0] || all[0] || null;
  }
  if (canSpeak) {
    findVoice();
    window.speechSynthesis.addEventListener('voiceschanged', findVoice);
  }
  function setListening(on) {
    if (!listenButton) return;
    listenButton.setAttribute('aria-pressed', on ? 'true' : 'false');
    listenButton.replaceChildren(icon(on ? 'stop' : 'loud'), h('span', { text: on ? 'Stop' : 'Listen' }));
  }
  function stopSpeaking() {
    if (canSpeak) window.speechSynthesis.cancel();
    setListening(false);
  }
  function toggleListen() {
    var ss = window.speechSynthesis;
    if (ss.speaking || ss.pending) { stopSpeaking(); return; }
    var parts = [];
    app.querySelectorAll('[data-say]').forEach(function (n) {
      var t = n.textContent.trim();
      if (t) parts.push(/[.?!]$/.test(t) ? t : t + '.');
    });
    if (!parts.length) return;
    if (!voice) findVoice();
    setListening(true);
    parts.forEach(function (p, i) {
      var u = new SpeechSynthesisUtterance(p);
      if (voice) { u.voice = voice; u.lang = voice.lang; }
      u.rate = 0.9;
      if (i === parts.length - 1) u.onend = function () { setListening(false); };
      u.onerror = function () { setListening(false); };
      ss.speak(u);
    });
  }

  /* ---------- the parts every screen shares ---------- */
  function bar(isHome) {
    listenButton = canSpeak ? h('button', { type: 'button', class: 'listen', 'aria-pressed': 'false', onclick: toggleListen },
      icon('loud'), h('span', { text: 'Listen' })) : null;
    return h('header', { class: 'bar' },
      h('div', { class: 'wrap bar__in' },
        isHome
          ? h('span', { class: 'bar__mark', text: 'TRACE' })
          : h('a', { class: 'bar__home', href: '#' }, icon('house'), h('span', { text: 'Home' })),
        listenButton));
  }
  function foot() {
    return h('footer', { class: 'foot' },
      h('div', { class: 'wrap' },
        h('p', { text: 'Made by TRACE staff. This is not an official school district website.' }),
        h('p', {}, h('a', { href: 'staff.html', text: 'For staff' }))));
  }

  /* ---------- home: pick an area ---------- */
  function renderHome() {
    document.title = 'TRACE';
    var grid = h('ul', { class: 'areas' });
    D.areas.forEach(function (a) {
      grid.appendChild(h('li', {},
        h('a', { class: 'area', href: '#' + a.id, 'data-area': a.id },
          areaIcon(a),
          h('span', { class: 'area__name', 'data-say': '', text: a.name }),
          h('span', { class: 'area__line', 'data-say': '', text: a.line }))));
    });
    app.replaceChildren(
      bar(true),
      h('main', {},
        h('div', { class: 'wrap' },
          h('div', { class: 'hero' },
            h('h1', { tabindex: '-1', text: 'TRACE' }),
            h('p', { 'data-say': '', text: 'Pick one to start.' })),
          grid)),
      foot());
  }

  /* ---------- one area ---------- */
  function card(e, isThing) {
    var withStaff = e.who === 'with-staff';
    return h('li', {},
      h('a', { class: 'card' + (isThing ? ' card--thing' : ''), href: e.url, target: '_blank', rel: 'noopener' },
        h('span', { class: 'card__name', 'data-say': '', text: e.name }),
        h('span', { class: 'card__go' }, icon('out')),
        h('span', { class: 'card__note', 'data-say': '', text: e.note }),
        h('span', { class: 'card__meta' },
          withStaff ? h('span', { class: 'tag', 'data-say': '', text: 'Do this with staff' }) : null,
          h('span', { text: 'Opens in a new tab' }))));
  }
  function part(title, entries, isThing) {
    if (!entries.length) return null;
    var list = h('ul', { class: 'list' });
    entries.forEach(function (e) { list.appendChild(card(e, isThing)); });
    return h('section', { class: 'part' }, h('h2', { 'data-say': '', text: title }), list);
  }
  /* Places with a group get one heading per group, in the order they appear.
     Without groups they sit under one "Good places to go" heading. */
  function places(entries) {
    if (!entries.length || !entries[0].group) return part('Good places to go', entries, false);
    var order = [], by = {};
    entries.forEach(function (e) {
      if (!by[e.group]) { by[e.group] = []; order.push(e.group); }
      by[e.group].push(e);
    });
    var box = h('div', {});
    order.forEach(function (g) { box.appendChild(part(g, by[g], false)); });
    return box;
  }
  function renderArea(a) {
    document.title = a.name + ' · TRACE';
    app.replaceChildren(
      bar(false),
      h('main', { 'data-area': a.id },
        h('div', { class: 'top' },
          h('div', { class: 'wrap wrap--narrow' },
            areaIcon(a),
            h('h1', { tabindex: '-1', 'data-say': '', text: a.name }),
            h('p', { 'data-say': '', text: a.line }))),
        h('div', { class: 'wrap wrap--narrow' },
          part('Things to do', shown(a.things), true),
          places(shown(a.places)))),
      foot());
  }

  /* ---------- which screen ---------- */
  var first = true;
  function route() {
    stopSpeaking();
    var id = location.hash.replace(/^#/, '');
    var a = D.areas.filter(function (x) { return x.id === id; })[0];
    if (a) renderArea(a); else renderHome();
    window.scrollTo(0, 0);
    /* Move the reading position to the new heading, but not on first load. */
    if (!first) { var h1 = app.querySelector('h1'); if (h1) h1.focus({ preventScroll: true }); }
    first = false;
  }
  window.addEventListener('hashchange', route);
  window.addEventListener('pagehide', stopSpeaking);
  route();
})();
