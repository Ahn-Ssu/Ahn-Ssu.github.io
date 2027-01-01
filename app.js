(function () {
  'use strict';
  var S = window.SITE || {};

  function h(tag, attrs) {
    var n = document.createElement(tag);
    if (attrs) Object.keys(attrs).forEach(function (k) {
      if (attrs[k] === undefined || attrs[k] === null || (attrs[k] === '' && k !== 'alt')) return;
      if (k === 'text') n.textContent = attrs[k];
      else if (k === 'html') n.innerHTML = attrs[k];
      else n.setAttribute(k, attrs[k]);
    });
    for (var i = 2; i < arguments.length; i++) {
      var c = arguments[i];
      if (c == null) continue;
      n.appendChild(typeof c === 'string' ? document.createTextNode(c) : c);
    }
    return n;
  }
  function ext(url) { return /^https?:/.test(url) ? { target: '_blank', rel: 'noopener' } : {}; }
  function link(text, url) {
    var a = h('a', { href: url, text: text });
    var e = ext(url);
    Object.keys(e).forEach(function (k) { a.setAttribute(k, e[k]); });
    return a;
  }
  function maybeLink(o) { return o && o.url ? link(o.text, o.url) : document.createTextNode(o ? o.text : ''); }
  function heading(text) { return h('h2', { text: text }); }
  function show(id) { var s = document.getElementById(id); s.hidden = false; return s; }

  // ---------- About ----------
  var about = document.getElementById('about');
  var initials = (S.name || '').split(/\s+/).map(function (w) { return w[0]; }).join('').slice(0, 2);
  var avatar = S.photo
    ? h('img', { class: 'avatar', src: S.photo, alt: 'Portrait of ' + S.name, width: 180, height: 180 })
    : h('div', { class: 'avatar avatar-initials', 'aria-hidden': 'true', text: initials });

  var meta = h('p', { class: 'role' });
  meta.appendChild(document.createTextNode(S.role + ', '));
  meta.appendChild(maybeLink(S.affiliation));

  var lab = null;
  if (S.lab && S.lab.text) {
    lab = h('p', { class: 'lab' });
    lab.appendChild(maybeLink(S.lab));
    if (S.advisor && S.advisor.text) {
      lab.appendChild(document.createTextNode(', advised by '));
      lab.appendChild(maybeLink(S.advisor));
      if (S.advisor.note) lab.appendChild(document.createTextNode(' (' + S.advisor.note + ')'));
    }
  }

  var L = S.links || {};
  // Icons: Academicons (SIL OFL 1.1) for scholar/dblp/cv and Font Awesome Free 5.15.4 (CC BY 4.0) for github/linkedin,
  // the same sets as the Hugo Academic theme. Paths inlined, no external requests.
  var ICONS = {
    cv: { vb: '0 0 512 512', d: 'm 249.2,328.3 c -9.8,15.4 -19.2,30.4 -40.2,45.1 -11.3,7.9 -37.2,23.3 -74,23.3 -70.3,0 -127,-51.1 -127,-140.9 0,-78.5 53.3,-140.5 128.5,-140.5 30.4,0 57.5,10.5 77.4,26.3 18.4,14.7 27,29.3 34.6,42.5 l -52.6,26.3 c -3.8,-8.6 -8.3,-17.6 -19.9,-27.4 -12.8,-10.2 -25.5,-13.2 -36.5,-13.2 -42.8,0 -65.4,39.8 -65.4,84.1 0,58.2 29.7,87.1 65.4,87.1 34.6,0 48.5,-24 57.5,-39.4 l 52.2,26.7 z M 433.4,123.6 H 504 L 412,388.8 H 344.4 L 253.5,123.6 h 70.6 l 54.8,188.6 z' },
    scholar: { vb: '0 0 384 512', d: 'M 343.8,106.7 V 79.4 L 363.5,64 H 149.6 L 20.5,176.3 h 85.7 c -0.2,2.1 -0.2,4 -0.2,6.2 0,20.8 7.2,38.1 21.7,51.9 14.5,13.8 32.3,20.6 53.3,20.6 4.9,0 9.8,-0.4 14.4,-1 -2.9,6.5 -4.4,12.5 -4.4,18.1 0,9.9 4.5,20.4 13.5,31.6 -39.2,2.7 -68.1,9.7 -86.4,21.2 -10.5,6.5 -19,14.7 -25.4,24.5 -6.4,9.9 -9.6,20.5 -9.6,32 0,9.6 2.1,18.3 6.2,26.1 4.2,7.7 9.6,14.1 16.3,19 6.7,5 14.5,9.1 23.2,12.5 8.7,3.3 17.4,5.7 26.1,7.1 8.6,1.3 17.2,2 25.7,2 13.5,0 27,-1.7 40.5,-5.2 13.6,-3.5 26.3,-8.6 38.2,-15.5 11.9,-6.8 21.5,-16.1 28.9,-27.7 7.4,-11.7 11.1,-24.8 11.1,-39.3 0,-11 -2.2,-21 -6.8,-30.1 -4.5,-9.1 -9.9,-16.5 -16.5,-22.3 -6.5,-5.8 -13,-11.2 -19.5,-16 -6.5,-4.8 -12,-9.8 -16.5,-14.8 -4.5,-5 -6.7,-10.1 -6.7,-15 0,-4.9 1.7,-9.7 5.2,-14.3 3.5,-4.6 7.7,-9 12.6,-13.3 4.9,-4.2 9.9,-9 14.8,-14.1 4.9,-5.1 9.1,-11.8 12.6,-20 3.5,-8.2 5.2,-17.4 5.2,-27.8 0,-13.5 -2.5,-24.5 -7.5,-33.3 -0.6,-1 -1.2,-1.8 -1.9,-3 l 56.9,-46.7 v 17.1 c -7.4,0.9 -6.6,5.3 -6.6,10.6 v 128.7 c 0,6 4.9,10.8 10.8,10.8 h 4 c 6,0 10.8,-4.9 10.8,-10.8 V 117.3 c 0,-5.3 0.8,-9.7 -6.6,-10.6 z M 236.4,329.1 c 1.1,0.8 3.7,2.8 7.7,6 4,3.2 6.8,5.7 8.3,7.4 1.4,1.7 3.6,4.2 6.4,7.5 2.8,3.4 4.7,6.3 5.7,8.7 1,2.5 2,5.5 3,8.9 1,3.4 1.5,7 1.5,10.6 0,17 -6.6,29.7 -19.7,37.9 -13.1,8.2 -28.8,12.3 -46.9,12.3 -9.2,0 -18.2,-1.1 -27.1,-3.2 -8.8,-2.1 -17.3,-5.3 -25.4,-9.6 -8.1,-4.3 -14.6,-10.2 -19.5,-17.8 -4.9,-7.6 -7.4,-16.4 -7.4,-26.2 0,-10.3 2.8,-19.3 8.4,-26.9 5.6,-7.6 12.9,-13.4 22,-17.3 9.1,-3.9 18.2,-6.7 27.6,-8.4 9.3,-1.7 18.8,-2.6 28.4,-2.6 4.5,0 7.9,0.3 10.4,0.7 0.5,0.2 3,2.1 7.7,5.6 4.7,3.5 7.6,5.6 8.8,6.4 z m -3.4,-100.6 c -7.4,8.9 -17.7,13.3 -31,13.3 -11.9,0 -22.3,-4.8 -31.3,-14.3 -9,-9.5 -15.4,-20.3 -19.3,-32.4 -3.9,-12.1 -5.9,-24 -5.9,-35.6 0,-13.7 3.6,-25.4 10.8,-35 7.2,-9.6 17.5,-14.5 30.9,-14.5 11.9,0 22.4,5 31.4,15.2 9.1,10.1 15.6,21.4 19.5,34 3.9,12.5 5.9,24.5 5.9,36 0,13.4 -3.7,24.6 -11.1,33.5 z' },
    dblp: { vb: '0 0 384 512', d: 'm 32.2,40 c -2.2,-0.2 -3.9,1 -2.6,5.6 l 35.8,133.6 -0,0 -33.7,15.6 c 0,0 -10.1,4.7 -7.2,15.3 l 44.2,164.9 c 0,0 2.8,10.6 12.9,5.9 70.2,-32.6 111.1,-51.6 111.1,-51.6 l 23.6,-11 c 0,0 9.3,-4.4 7.5,-14.1 -0.1,-0.4 -0.1,-0.7 -0.2,-1.1 L 203.1,227 191.3,183 c -1.3,-4.7 0,0 -12.2,-45.6 0,0 -2.8,-10.6 -15.1,-18.1 L 39,42.6 c 0,0 -3.9,-2.4 -6.8,-2.6 z M 307.4,130.2 c -1.4,-0 -3,0.3 -4.9,1.2 l -100.9,46.6 15.5,57.8 -0,-0 19.6,73.4 c 0.1,0.4 0.2,0.8 0.2,1.1 0.9,8.4 -7.5,14.1 -7.5,14.1 l -33.7,15.8 9.1,33.9 0.1,0.6 c 0,0 2.8,10.6 15.1,18.1 l 125.1,76.7 c 0,0 12.2,7.5 9.4,-3.1 -25,-93.2 -0,-0 -35.7,-133.4 l 33.6,-15.6 c -0,0 10.1,-4.7 7.2,-15.3 L 315.3,137.2 c 0,0 -1.9,-7 -8,-7.1 z', rule: 'evenodd' },
    github: { vb: '0 0 496 512', d: 'M165.9 397.4c0 2-2.3 3.6-5.2 3.6-3.3.3-5.6-1.3-5.6-3.6 0-2 2.3-3.6 5.2-3.6 3-.3 5.6 1.3 5.6 3.6zm-31.1-4.5c-.7 2 1.3 4.3 4.3 4.9 2.6 1 5.6 0 6.2-2s-1.3-4.3-4.3-5.2c-2.6-.7-5.5.3-6.2 2.3zm44.2-1.7c-2.9.7-4.9 2.6-4.6 4.9.3 2 2.9 3.3 5.9 2.6 2.9-.7 4.9-2.6 4.6-4.6-.3-1.9-3-3.2-5.9-2.9zM244.8 8C106.1 8 0 113.3 0 252c0 110.9 69.8 205.8 169.5 239.2 12.8 2.3 17.3-5.6 17.3-12.1 0-6.2-.3-40.4-.3-61.4 0 0-70 15-84.7-29.8 0 0-11.4-29.1-27.8-36.6 0 0-22.9-15.7 1.6-15.4 0 0 24.9 2 38.6 25.8 21.9 38.6 58.6 27.5 72.9 20.9 2.3-16 8.8-27.1 16-33.7-55.9-6.2-112.3-14.3-112.3-110.5 0-27.5 7.6-41.3 23.6-58.9-2.6-6.5-11.1-33.3 2.6-67.9 20.9-6.5 69 27 69 27 20-5.6 41.5-8.5 62.8-8.5s42.8 2.9 62.8 8.5c0 0 48.1-33.6 69-27 13.7 34.7 5.2 61.4 2.6 67.9 16 17.7 25.8 31.5 25.8 58.9 0 96.5-58.9 104.2-114.8 110.5 9.2 7.9 17 22.9 17 46.4 0 33.7-.3 75.4-.3 83.6 0 6.5 4.6 14.4 17.3 12.1C428.2 457.8 496 362.9 496 252 496 113.3 383.5 8 244.8 8zM97.2 352.9c-1.3 1-1 3.3.7 5.2 1.6 1.6 3.9 2.3 5.2 1 1.3-1 1-3.3-.7-5.2-1.6-1.6-3.9-2.3-5.2-1zm-10.8-8.1c-.7 1.3.3 2.9 2.3 3.9 1.6 1 3.6.7 4.3-.7.7-1.3-.3-2.9-2.3-3.9-2-.6-3.6-.3-4.3.7zm32.4 35.6c-1.6 1.3-1 4.3 1.3 6.2 2.3 2.3 5.2 2.6 6.5 1 1.3-1.3.7-4.3-1.3-6.2-2.2-2.3-5.2-2.6-6.5-1zm-11.4-14.7c-1.6 1-1.6 3.6 0 5.9 1.6 2.3 4.3 3.3 5.6 2.3 1.6-1.3 1.6-3.9 0-6.2-1.4-2.3-4-3.3-5.6-2z' },
    linkedin: { vb: '0 0 448 512', d: 'M416 32H31.9C14.3 32 0 46.5 0 64.3v383.4C0 465.5 14.3 480 31.9 480H416c17.6 0 32-14.5 32-32.3V64.3c0-17.8-14.4-32.3-32-32.3zM135.4 416H69V202.2h66.5V416zm-33.2-243c-21.3 0-38.5-17.3-38.5-38.5S80.9 96 102.2 96c21.2 0 38.5 17.3 38.5 38.5 0 21.3-17.2 38.5-38.5 38.5zm282.1 243h-66.4V312c0-24.8-.5-56.7-34.5-56.7-34.6 0-39.9 27-39.9 54.9V416h-66.4V202.2h63.7v29.2h.9c8.9-16.8 30.6-34.5 62.9-34.5 67.2 0 79.7 44.3 79.7 101.9V416z' }
  };
  var LABELS_ICON = { cv: 'CV', scholar: 'Scholar', dblp: 'DBLP', github: 'GitHub', linkedin: 'LinkedIn' };
  var linkRow = h('div', { class: 'iconrow' });
  var items = [];
  ['cv', 'scholar', 'dblp', 'github', 'linkedin'].forEach(function (k) {
    if (!L[k]) return;
    var url = L[k];
    var ic = ICONS[k];
    var a = link('', url);
    a.className = 'ico';
    a.innerHTML = '<svg viewBox="' + ic.vb + '" aria-hidden="true" focusable="false" fill="currentColor"><path' +
      (ic.rule ? ' fill-rule="' + ic.rule + '"' : '') + ' d="' + ic.d + '"/></svg><span>' + LABELS_ICON[k] + '</span>';
    items.push(a); linkRow.appendChild(a);
  });

  var intro = h('div', { class: 'intro' }, h('h1', { text: S.name }), meta, lab, L.email ? h('p', { class: 'lab' }, 'Email: ', link(L.email, 'mailto:' + L.email)) : null, items.length ? linkRow : null);
  about.appendChild(h('div', { class: 'profile' }, avatar, intro));
  if (S.tagline) about.appendChild(h('p', { class: 'tagline', text: S.tagline }));
  (S.bio || []).forEach(function (p) { about.appendChild(h('p', { class: 'bio', html: p })); });

  // ---------- News ----------
  if (S.news && S.news.length) {
    var sn = show('news');
    sn.appendChild(heading('News'));
    var ul = h('ul', { class: 'news', id: 'news-list' });
    var FIRST = S.newsFirst == null ? 3 : S.newsFirst;
    S.news.forEach(function (n, i) {
      var li = h('li', null, h('span', { class: 'date', text: n.date }), h('span', { html: n.html }));
      if (i >= FIRST) li.hidden = true;
      ul.appendChild(li);
    });
    sn.appendChild(ul);
    if (S.news.length > FIRST) {
      var btn = h('button', { class: 'btn more', type: 'button', 'aria-expanded': 'false', 'aria-controls': 'news-list' });
      var setLabel = function (open) {
        btn.innerHTML = (open ? 'Show Less' : 'Show All News') +
          ' <svg viewBox="0 0 10 6" aria-hidden="true"><path d="M1 1l4 4 4-4" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';
      };
      setLabel(false);
      btn.addEventListener('click', function () {
        var open = btn.getAttribute('aria-expanded') !== 'true';
        btn.setAttribute('aria-expanded', String(open));
        [].slice.call(ul.children, FIRST).forEach(function (li) { li.hidden = !open; });
        setLabel(open);
      });
      sn.appendChild(btn);
    }
  } else {
    var nl = document.querySelector('[data-for="news"]'); if (nl) nl.remove();
  }

  // ---------- Awards ----------
  if (S.awards && S.awards.length) {
    var sa = show('awards');
    sa.appendChild(heading('Awards'));
    var al = h('ul', { class: 'awards' });
    S.awards.forEach(function (a) {
      var li = h('li', null,
        h('span', { class: 'date', text: String(a.year) }),
        h('div', null,
          a.url ? h('strong', null, link(a.title, a.url)) : h('strong', { text: a.title }),
          document.createTextNode(', ' + a.where),
          a.note || a.cert ? h('div', { class: 'sub' },
            a.note ? document.createTextNode(a.note) : null,
            a.note && a.cert ? document.createTextNode(' · ') : null,
            a.cert ? link('Certificate', a.cert) : null) : null));
      al.appendChild(li);
    });
    sa.appendChild(al);
  } else {
    var al2 = document.querySelector('[data-for="awards"]'); if (al2) al2.remove();
  }

  // ---------- Service ----------
  if (S.service && S.service.length) {
    var ss = show('service');
    ss.appendChild(heading('Service'));
    var line = h('p', { class: 'service-line' }, h('span', { class: 'k', text: 'Reviewer' }));
    var vs = h('span', { class: 'vs' });
    S.service.forEach(function (v, i) { vs.appendChild(h('span', { class: 'sv', text: v + (i < S.service.length - 1 ? ' · ' : '') })); vs.appendChild(document.createTextNode(' ')); });
    line.appendChild(vs);
    ss.appendChild(line);
  }

  // ---------- Publications ----------
  var ARROW = '<svg viewBox="0 0 10 10" aria-hidden="true"><path d="M3 1h6v6M9 1L1.5 8.5" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>';
  var LABELS = { paper: 'Paper', arxiv: 'arXiv', code: 'Code', project: 'Project', video: 'Video', poster: 'Poster', slides: 'Slides' };

  function authorsNode(p) {
    var wrap = h('p', { class: 'authors' });
    var first = true;
    var list = p.authors || [];
    list.forEach(function (a, idx) {
      if (a === '…') {
        var last = idx === list.length - 1;
        wrap.appendChild(document.createTextNode((first ? '' : ', ') + (last ? 'et al.' : '…')));
        first = false; return;
      }
      if (!first) wrap.appendChild(document.createTextNode(', '));
      first = false;
      var plain = a.replace(/\*+$/, '');
      var star = a.slice(plain.length);
      wrap.appendChild(plain === S.name ? h('strong', { class: 'me', text: plain }) : document.createTextNode(plain));
      if (star) wrap.appendChild(document.createTextNode(star));
    });
    if (p.equal) { wrap.appendChild(document.createTextNode(' ')); wrap.appendChild(h('span', { class: 'note', text: '(* equal contribution)' })); }
    return wrap;
  }

  // ---------- Pictures: swipe or use the arrows, click to enlarge ----------
  var calm = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function chevron(dir) {
    return '<svg viewBox="0 0 10 16" aria-hidden="true"><path d="' + (dir < 0 ? 'M8 1L2 8l6 7' : 'M2 1l6 7-6 7') + '" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  }
  function gallery(p) {
    var figs = p.figs || (p.img ? [{ src: p.img, alt: p.imgAlt }] : []);
    if (!figs.length) return h('div', { class: 'thumb thumb-tile', 'aria-hidden': 'true', text: p.short || '' });
    var many = figs.length > 1, now = 0;
    var printed = Math.max(0, figs.map(function (f) { return !!f.print; }).indexOf(true));
    var track = h('div', { class: 'track' });
    figs.forEach(function (f, i) {
      var b = h('button', { type: 'button', class: 'shot' + (i === printed ? ' printed' : ''), 'aria-label': 'Enlarge picture: ' + (f.cap || p.title) },
        h('img', { src: calm && f.still ? f.still : f.src, alt: f.alt || '', loading: 'lazy' }));
      b.addEventListener('click', function () { enlarge(p, figs, i); });
      track.appendChild(b);
    });
    var cap = h('span', { class: 'cap', text: figs[0].cap || '' });
    var dots = h('span', { class: 'dots', 'aria-hidden': 'true' });
    var view = h('div', { class: 'view' }, track);
    var box = h('div', { class: 'gallery' }, view, h('div', { class: 'under' }, cap, many ? dots : null));
    if (!many) return box;
    figs.forEach(function () { dots.appendChild(h('i')); });
    var go = function (i) { track.scrollTo({ left: i * track.clientWidth, behavior: calm ? 'auto' : 'smooth' }); };
    var arrows = [-1, 1].map(function (d) {
      var b = h('button', { type: 'button', class: 'arrow ' + (d < 0 ? 'prev' : 'next'), 'aria-label': (d < 0 ? 'Previous' : 'Next') + ' picture: ' + p.title, html: chevron(d) });
      b.addEventListener('click', function () { go(now + d); });
      view.appendChild(b); return b;
    });
    var mark = function () {
      cap.textContent = figs[now].cap || '';
      [].forEach.call(dots.children, function (x, i) { x.className = i === now ? 'on' : ''; });
      [].forEach.call(track.children, function (x, i) { x.tabIndex = i === now ? 0 : -1; });
      arrows[0].disabled = now === 0; arrows[1].disabled = now === figs.length - 1;
    };
    track.addEventListener('scroll', function () {
      var i = Math.round(track.scrollLeft / (track.clientWidth || 1));
      if (i !== now && figs[i]) { now = i; mark(); }
    }, { passive: true });
    mark();
    return box;
  }
  var dlg;
  function enlarge(p, figs, i) {
    if (!dlg) {
      dlg = h('dialog', { class: 'big' }); document.body.appendChild(dlg);
      dlg.addEventListener('click', function (e) { if (e.target === dlg) dlg.close(); });
      dlg.addEventListener('keydown', function (e) { if (dlg.turn && (e.key === 'ArrowLeft' || e.key === 'ArrowRight')) { e.preventDefault(); dlg.turn(e.key === 'ArrowLeft' ? -1 : 1); } });
    }
    dlg.textContent = '';
    var im = h('img', { alt: '' }), ti = h('strong'), tx = h('p'), n = h('span', { class: 'count' });
    var close = h('button', { type: 'button', class: 'btn', text: 'Done' });
    close.addEventListener('click', function () { dlg.close(); });
    var b = [-1, 1].map(function (d) {
      var x = h('button', { type: 'button', class: 'btn', 'aria-label': d < 0 ? 'Previous picture' : 'Next picture', html: chevron(d) });
      x.addEventListener('click', function () { dlg.turn(d); }); return x;
    });
    var show = function () {
      var f = figs[i]; im.src = calm && f.still ? f.still : f.src; im.alt = f.alt || ''; ti.textContent = f.cap || p.title; tx.textContent = f.alt || '';
      n.textContent = (i + 1) + ' of ' + figs.length; b[0].disabled = i === 0; b[1].disabled = i === figs.length - 1;
    };
    dlg.turn = function (d) { if (figs[i + d]) { i += d; show(); } };
    dlg.setAttribute('aria-label', p.title);
    dlg.appendChild(im);
    dlg.appendChild(h('div', { class: 'bar' }, h('div', { class: 'words' }, ti, tx), figs.length > 1 ? n : null, figs.length > 1 ? b[0] : null, figs.length > 1 ? b[1] : null, close));
    show(); dlg.showModal(); close.focus();
  }

  function dot(color) { var d = h('i', { class: 'dot', 'aria-hidden': 'true' }); d.style.background = color; return d; }
  function pubNode(p) {
    var thumb = gallery(p);

    var venue = h('p', { class: 'venue' }, h('span', { class: 'v', text: p.venue || '' }));
    (p.tags || []).forEach(function (t) {
      venue.appendChild(h('span', { class: 'badge ' + (t.kind || 'plain'), text: t.text }));
    });
    var topics = h('p', { class: 'topics' });
    (S.research || []).forEach(function (t) {
      if (t.tag && p.id && (t.papers || []).indexOf(p.id) >= 0) topics.appendChild(h('span', { class: 'topic' }, dot(t.color), t.tag));
    });

    var pl = Object.assign({}, p.links || {});
    if (p.slug && !pl.project) pl.project = (S.projectBase || '') + p.slug + '/';
    p = Object.assign({}, p, { links: pl });
    var keys = Object.keys(LABELS).filter(function (k) { return p.links && p.links[k]; });
    var linkLine = null;
    if (keys.length) {
      linkLine = h('p', { class: 'plinks' });
      keys.forEach(function (k) {
        var a = link(LABELS[k], p.links[k]);
        a.className = 'btn';
        a.setAttribute('aria-label', LABELS[k] + ': ' + p.title);
        if (/^https?:/.test(p.links[k])) a.insertAdjacentHTML('beforeend', ARROW);
        linkLine.appendChild(a);
      });
    }
    if (p.bib) {
      if (!linkLine) linkLine = h('p', { class: 'plinks' });
      linkLine.appendChild(citeButton(p));
    }
    return h('li', { class: 'pub', id: p.id ? 'pub-' + p.id : null }, thumb,
      h('div', { class: 'body' }, topics.firstChild ? topics : null, h('h3', { text: p.title }), authorsNode(p), venue,
        p.tldr ? h('p', { class: 'tldr', text: p.tldr }) : null, linkLine));
  }

  // ---------- BibTeX ----------
  // Compound surnames that cannot be split on the last space.
  var SURNAMES = { 'Maria del C. Valdés Hernández': 'Valdés Hernández, Maria del C.', 'Susana Muñoz Maniega': 'Muñoz Maniega, Susana' };
  function bibtex(p) {
    var b = Object.assign({}, p.bib), type = b.type || 'inproceedings';
    var names = (b.authors || p.authors).map(function (n) {
      n = n.replace(/\*+$/, '');
      if (b.authors) return n;   // long consortium lists stay in "First Last" form
      if (SURNAMES[n]) return SURNAMES[n];
      var k = n.lastIndexOf(' ');
      return n.slice(k + 1) + ', ' + n.slice(0, k);
    });
    delete b.type; delete b.authors;
    var f = Object.assign({ title: '{' + p.title + '}', author: names.join(' and ') }, b);
    return '@' + type + '{' + names0(p) + b.year + p.id.replace(/-/g, '') + ',\n' +
      Object.keys(f).map(function (k) { return '  ' + k + ' = {' + f[k] + '}'; }).join(',\n') + '\n}\n';
  }
  function names0(p) { return p.authors[0].replace(/\*+$/, '').split(' ').pop().toLowerCase(); }
  function citeButton(p) {
    var b = h('button', { class: 'btn', type: 'button', 'aria-label': 'Copy BibTeX: ' + p.title, text: 'Copy BibTeX' });
    var t;
    function done(ok) {
      if (!ok) {   // clipboard unavailable: show the entry so it can be copied by hand
        var li = b.closest('.body');
        if (!li.querySelector('pre')) li.appendChild(h('pre', { class: 'bib', tabindex: '0', text: bibtex(p) }));
        status.textContent = 'BibTeX shown below the paper'; return;
      }
      b.textContent = 'Copied'; status.textContent = 'BibTeX copied'; clearTimeout(t);
      t = setTimeout(function () { b.textContent = 'Copy BibTeX'; status.textContent = ''; }, 1800);
    }
    b.addEventListener('click', function () {
      try { navigator.clipboard.writeText(bibtex(p)).then(function () { done(true); }, function () { done(false); }); } catch (e) { done(false); }
    });
    return b;
  }
  var status = h('p', { class: 'sr', role: 'status' });
  document.body.appendChild(status);

  // ---------- Publications: Selected / All ----------
  var all = (S.pubs || []).concat(S.preprints || []), showPubs = function () {};
  if (S.pubs && S.pubs.length) {
    var sp = show('publications'), pubs = S.pubs || [], picks = pubs.filter(function (p) { return p.selected; });
    var ulA = h('ul', { class: 'pubs', id: 'pub-list' });
    pubs.forEach(function (p) { var n = pubNode(p); if (!p.selected) n.dataset.rest = ''; ulA.appendChild(n); });
    var head = h('div', { class: 'head' }, heading('Publications'));
    sp.appendChild(head); sp.appendChild(ulA);
    if (picks.length && picks.length < pubs.length) {
      var seg = h('div', { class: 'seg', role: 'group', 'aria-label': 'Show publications' });
      var mk = function (text, full) {
        var b = h('button', { type: 'button', text: text });
        b.addEventListener('click', function () { showPubs(full); }); seg.appendChild(b); return b;
      };
      var bs = mk('Selected', false), ba = mk('All ' + pubs.length, true);
      var more = h('button', { class: 'btn more', type: 'button', text: 'Show All ' + pubs.length + ' Publications' });
      more.addEventListener('click', function () {
        var first = ulA.querySelector('[data-rest]'); showPubs(true);
        if (first) { first.tabIndex = -1; first.focus({ preventScroll: true }); }
      });
      sp.appendChild(more); head.appendChild(seg);
      showPubs = function (full) {
        sp.classList.toggle('only-selected', !full);
        bs.setAttribute('aria-pressed', String(!full)); ba.setAttribute('aria-pressed', String(full));
        more.hidden = full;
      };
      showPubs(false);
    }
  }

  if (S.preprints && S.preprints.length) {
    var spp = show('preprints'), ulP = h('ul', { class: 'pubs' });
    spp.appendChild(heading('Preprints'));
    S.preprints.forEach(function (p) { ulP.appendChild(pubNode(p)); });
    spp.appendChild(ulP);
  }

  function paperLink(id, text) {
    var p = all.filter(function (x) { return x.id === id; })[0];
    if (!p) return document.createTextNode(text || id);
    var a = h('a', { href: '#pub-' + id, text: text || p.name || p.title });
    a.addEventListener('click', function () { if (!p.selected) showPubs(true); });
    return a;
  }

  // ---------- Research themes ----------
  if (S.research && S.research.length) {
    var sr = show('research');
    sr.appendChild(heading('Research'));
    var rl = h('ul', { class: 'themes' });
    S.research.forEach(function (t) {
      var ps = h('p', { class: 'refs' });
      (t.papers || []).forEach(function (id, i) {
        if (i) ps.appendChild(document.createTextNode('\u00a0· '));
        ps.appendChild(paperLink(id));
      });
      rl.appendChild(h('li', null, h('h3', null, t.color ? dot(t.color) : null, t.title), h('div', null, h('p', { class: 'tldr', text: t.text }), ps)));
    });
    sr.appendChild(rl);
  }

  // ---------- Coming soon (task only) ----------
  if (S.soon && S.soon.length) {
    var ssn = show('soon');
    ssn.appendChild(heading(S.soonTitle || 'Coming soon'));
    var sl = h('ul', { class: 'pubs' });
    S.soon.forEach(function (x) {
      sl.appendChild(h('li', { class: 'pub' },
        x.img
          ? h('img', { class: 'thumb', src: x.img, alt: '', loading: 'lazy' })
          : h('div', { class: 'thumb thumb-tile thumb-soon', 'aria-hidden': 'true', text: 'Coming soon' }),
        h('div', { class: 'body' }, h('p', { class: 'soon-task', text: x.task }))));
    });
    ssn.appendChild(sl);
  }

  // Open a link such as #pub-ojsp even when that paper is folded away.
  function openHash() {
    var el = /^#pub-/.test(location.hash) && document.getElementById(location.hash.slice(1));
    if (!el) return;
    if (!el.offsetParent) showPubs(true);
    el.scrollIntoView();
  }
  window.addEventListener('hashchange', openHash);
  if (location.hash) setTimeout(openHash, 0);

  // Once the page has loaded, fetch the remaining images too, so printing or saving as PDF never shows blanks.
  window.addEventListener('load', function () {
    document.querySelectorAll('img[loading="lazy"]').forEach(function (x) { x.loading = 'eager'; });
  });

  // ---------- Footer ----------
  var f = document.getElementById('footer');
  f.appendChild(h('p', { text: '© ' + new Date().getFullYear() + ' ' + S.name + (S.updated ? '. Last updated ' + S.updated + '.' : '') }));


  // ---------- Nav: separator once content scrolls under it, and current-section indicator ----------
  document.title = S.name;
  var bar = document.querySelector('.nav');
  var onScroll = function () { bar.classList.toggle('scrolled', window.scrollY > 4); };
  window.addEventListener('scroll', onScroll, { passive: true }); onScroll();
  var navLinks = [].slice.call(document.querySelectorAll('.nav nav a')).filter(function (x) {
    var t = document.querySelector(x.getAttribute('href')); if (t && !t.hidden) return true; x.remove(); return false;
  });
  var targets = navLinks.map(function (a) { return document.querySelector(a.getAttribute('href')); }).filter(Boolean);
  if (targets.length) {
    var ticking = false;
    var spy = function () {
      ticking = false;
      var pick = targets[0];
      targets.forEach(function (t) { if (!t.hidden && t.getBoundingClientRect().top <= 120) pick = t; });
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2) pick = targets[targets.length - 1];
      navLinks.forEach(function (a) {
        if (a.getAttribute('href') === '#' + pick.id) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current');
      });
    };
    window.addEventListener('scroll', function () { if (!ticking) { ticking = true; requestAnimationFrame(spy); } }, { passive: true });
    spy();
  }
})();
