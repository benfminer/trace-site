/* TRACE front door: the staff map.
   Drawn from the same data.js as the student page, so the two cannot drift.
   This is the only place course names and concept numbers appear. */
(function () {
  'use strict';

  var D = window.FRONT_DOOR;
  var app = document.getElementById('app');

  function h(tag, attrs) {
    var n = document.createElement(tag), k, i, c;
    for (k in attrs || {}) {
      if (k === 'text') n.textContent = attrs[k];
      else if (attrs[k] !== null && attrs[k] !== undefined) n.setAttribute(k, attrs[k]);
    }
    for (i = 2; i < arguments.length; i++) {
      c = arguments[i];
      if (c === null || c === undefined || c === false) continue;
      n.appendChild(typeof c === 'string' ? document.createTextNode(c) : c);
    }
    return n;
  }

  var WHO = {
    'student': 'Student',
    'with-staff': 'Student, with staff',
    'staff': 'Staff only',
    'hold': 'On hold'
  };
  var AUTO = { yes: 'Loaded', home: 'Home page only', blocked: 'Blocked a script. Open by hand.', none: 'No address' };

  function onStudentPage(e) { return !!e.url && (e.who === 'student' || e.who === 'with-staff'); }
  function all(a) { return a.things.concat(a.places); }
  function yesNo(v) { return h('span', { class: v ? 'yes' : 'no', text: v ? 'Yes' : 'Not yet' }); }

  function row(e, kind) {
    return h('tr', {},
      h('th', { scope: 'row' },
        e.url ? h('a', { href: e.url, target: '_blank', rel: 'noopener', text: e.name }) : e.name,
        h('small', { text: e.by + (kind === 'thing' ? ' (our own tool)' : '') })),
      h('td', { text: e.note }),
      h('td', { class: 'num', text: e.concepts.join(', ') }),
      h('td', {}, h('span', { class: 'who who--' + e.who, text: WHO[e.who] })),
      h('td', { text: e.why || '' }),
      h('td', { class: 'num', text: AUTO[e.auto] || e.auto }),
      h('td', { class: 'num' }, yesNo(e.chromebook)),
      h('td', { class: 'num' }, yesNo(e.phone)));
  }

  function section(a) {
    /* Which of this course's concepts have something a student can open? */
    var have = {};
    all(a).filter(onStudentPage).forEach(function (e) {
      e.concepts.forEach(function (c) { have[c] = true; });
    });
    var missing = [];
    for (var i = 1; i <= a.conceptCount; i++) if (!have[a.code + ' ' + i]) missing.push(a.code + ' ' + i);

    var body = h('tbody');
    a.things.forEach(function (e) { body.appendChild(row(e, 'thing')); });
    a.places.forEach(function (e) { body.appendChild(row(e, 'place')); });

    return h('section', { class: 'sec', 'data-area': a.id },
      h('h2', { text: a.name }),
      h('p', { class: 'course', text: 'Course: ' + a.course + ' (' + a.code + ' 1 to ' + a.conceptCount + ')' }),
      h('p', { class: 'gap', text: missing.length
        ? 'Nothing on the student page yet for: ' + missing.join(', ') + '.'
        : 'Every concept in this course has at least one thing on the student page.' }),
      h('div', { class: 'scroll', tabindex: '0', role: 'region', 'aria-label': a.name + ' table' },
        h('table', {},
          h('caption', { text: a.name + ': everything in the data file' }),
          h('thead', {}, h('tr', {},
            h('th', { scope: 'col', text: 'Name and who runs it' }),
            h('th', { scope: 'col', text: 'What the student reads' }),
            h('th', { scope: 'col', text: 'Concepts' }),
            h('th', { scope: 'col', text: 'For' }),
            h('th', { scope: 'col', text: 'Why' }),
            h('th', { scope: 'col', text: 'Auto check' }),
            h('th', { scope: 'col', text: 'Chromebook' }),
            h('th', { scope: 'col', text: 'Phone' }))),
          body)));
  }

  /* ---------- totals ---------- */
  var everything = [];
  D.areas.forEach(function (a) { everything = everything.concat(all(a)); });
  function count(fn) { return everything.filter(fn).length; }
  var onPage = count(onStudentPage);
  var deviceDone = count(function (e) { return onStudentPage(e) && e.chromebook && e.phone; });

  function stat(n, label) { return h('li', {}, h('b', { text: String(n) }), label); }

  app.replaceChildren(
    h('div', { class: 'wrap' },
      h('header', { class: 'head' },
        h('a', { class: 'back', href: 'index.html', text: 'Back to the student page' }),
        h('h1', { text: 'TRACE front door: staff map' }),
        h('p', { text: 'Every activity and link, mapped to its course and concept numbers. This page and the student page are drawn from one data file, so they always match.' }),
        h('p', { class: 'note', text: 'A link is not a lesson. A concept listed here has something a student can open, usually someone else’s page at someone else’s reading level. The one-line notes and a staff member alongside are what make it usable.' })),
      h('ul', { class: 'sum' },
        stat(onPage, 'on the student page'),
        stat(count(function (e) { return e.who === 'with-staff' && e.url; }), 'of those tagged "Do this with staff"'),
        stat(count(function (e) { return e.who === 'staff'; }), 'staff only'),
        stat(count(function (e) { return e.who === 'hold'; }), 'on hold'),
        stat(deviceDone + ' of ' + onPage, 'opened on a real Chromebook and phone')),
      h('main', {}, D.areas.map(section).reduce(function (f, s) { f.appendChild(s); return f; }, document.createDocumentFragment())),
      h('footer', { class: 'foot' },
        h('p', { text: 'Automated link check last run: ' + D.autoChecked + '. Made by TRACE staff. This is not an official school district website.' }))));
})();
