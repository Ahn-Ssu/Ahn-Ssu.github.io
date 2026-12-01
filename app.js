(function () {
  'use strict';
  var S = window.SITE || {};

  function h(tag, attrs) {
    var n = document.createElement(tag);
    if (attrs) Object.keys(attrs).forEach(function (k) {
      if (attrs[k] === undefined || attrs[k] === null || attrs[k] === '') return;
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
    }
  }

  var L = S.links || {};
  // Icons: Academicons (SIL OFL 1.1) for scholar/dblp/cv and Font Awesome Free 5.15.4 (CC BY 4.0) for email/github/linkedin,
  // the same sets as the Hugo Academic theme. Paths inlined, no external requests.
  var ICONS = {
    email: { vb: '0 0 512 512', d: 'M502.3 190.8c3.9-3.1 9.7-.2 9.7 4.7V400c0 26.5-21.5 48-48 48H48c-26.5 0-48-21.5-48-48V195.6c0-5 5.7-7.8 9.7-4.7 22.4 17.4 52.1 39.5 154.1 113.6 21.1 15.4 56.7 47.8 92.2 47.6 35.7.3 72-32.8 92.3-47.6 102-74.1 131.6-96.3 154-113.7zM256 320c23.2.4 56.6-29.2 73.4-41.4 132.7-96.3 142.8-104.7 173.4-128.7 5.8-4.5 9.2-11.5 9.2-18.9v-19c0-26.5-21.5-48-48-48H48C21.5 64 0 85.5 0 112v19c0 7.4 3.4 14.3 9.2 18.9 30.6 23.9 40.7 32.4 173.4 128.7 16.8 12.2 50.2 41.8 73.4 41.4z' },
    cv: { vb: '0 0 512 512', d: 'm 249.2,328.3 c -9.8,15.4 -19.2,30.4 -40.2,45.1 -11.3,7.9 -37.2,23.3 -74,23.3 -70.3,0 -127,-51.1 -127,-140.9 0,-78.5 53.3,-140.5 128.5,-140.5 30.4,0 57.5,10.5 77.4,26.3 18.4,14.7 27,29.3 34.6,42.5 l -52.6,26.3 c -3.8,-8.6 -8.3,-17.6 -19.9,-27.4 -12.8,-10.2 -25.5,-13.2 -36.5,-13.2 -42.8,0 -65.4,39.8 -65.4,84.1 0,58.2 29.7,87.1 65.4,87.1 34.6,0 48.5,-24 57.5,-39.4 l 52.2,26.7 z M 433.4,123.6 H 504 L 412,388.8 H 344.4 L 253.5,123.6 h 70.6 l 54.8,188.6 z' },
    scholar: { vb: '0 0 384 512', d: 'M 343.8,106.7 V 79.4 L 363.5,64 H 149.6 L 20.5,176.3 h 85.7 c -0.2,2.1 -0.2,4 -0.2,6.2 0,20.8 7.2,38.1 21.7,51.9 14.5,13.8 32.3,20.6 53.3,20.6 4.9,0 9.8,-0.4 14.4,-1 -2.9,6.5 -4.4,12.5 -4.4,18.1 0,9.9 4.5,20.4 13.5,31.6 -39.2,2.7 -68.1,9.7 -86.4,21.2 -10.5,6.5 -19,14.7 -25.4,24.5 -6.4,9.9 -9.6,20.5 -9.6,32 0,9.6 2.1,18.3 6.2,26.1 4.2,7.7 9.6,14.1 16.3,19 6.7,5 14.5,9.1 23.2,12.5 8.7,3.3 17.4,5.7 26.1,7.1 8.6,1.3 17.2,2 25.7,2 13.5,0 27,-1.7 40.5,-5.2 13.6,-3.5 26.3,-8.6 38.2,-15.5 11.9,-6.8 21.5,-16.1 28.9,-27.7 7.4,-11.7 11.1,-24.8 11.1,-39.3 0,-11 -2.2,-21 -6.8,-30.1 -4.5,-9.1 -9.9,-16.5 -16.5,-22.3 -6.5,-5.8 -13,-11.2 -19.5,-16 -6.5,-4.8 -12,-9.8 -16.5,-14.8 -4.5,-5 -6.7,-10.1 -6.7,-15 0,-4.9 1.7,-9.7 5.2,-14.3 3.5,-4.6 7.7,-9 12.6,-13.3 4.9,-4.2 9.9,-9 14.8,-14.1 4.9,-5.1 9.1,-11.8 12.6,-20 3.5,-8.2 5.2,-17.4 5.2,-27.8 0,-13.5 -2.5,-24.5 -7.5,-33.3 -0.6,-1 -1.2,-1.8 -1.9,-3 l 56.9,-46.7 v 17.1 c -7.4,0.9 -6.6,5.3 -6.6,10.6 v 128.7 c 0,6 4.9,10.8 10.8,10.8 h 4 c 6,0 10.8,-4.9 10.8,-10.8 V 117.3 c 0,-5.3 0.8,-9.7 -6.6,-10.6 z M 236.4,329.1 c 1.1,0.8 3.7,2.8 7.7,6 4,3.2 6.8,5.7 8.3,7.4 1.4,1.7 3.6,4.2 6.4,7.5 2.8,3.4 4.7,6.3 5.7,8.7 1,2.5 2,5.5 3,8.9 1,3.4 1.5,7 1.5,10.6 0,17 -6.6,29.7 -19.7,37.9 -13.1,8.2 -28.8,12.3 -46.9,12.3 -9.2,0 -18.2,-1.1 -27.1,-3.2 -8.8,-2.1 -17.3,-5.3 -25.4,-9.6 -8.1,-4.3 -14.6,-10.2 -19.5,-17.8 -4.9,-7.6 -7.4,-16.4 -7.4,-26.2 0,-10.3 2.8,-19.3 8.4,-26.9 5.6,-7.6 12.9,-13.4 22,-17.3 9.1,-3.9 18.2,-6.7 27.6,-8.4 9.3,-1.7 18.8,-2.6 28.4,-2.6 4.5,0 7.9,0.3 10.4,0.7 0.5,0.2 3,2.1 7.7,5.6 4.7,3.5 7.6,5.6 8.8,6.4 z m -3.4,-100.6 c -7.4,8.9 -17.7,13.3 -31,13.3 -11.9,0 -22.3,-4.8 -31.3,-14.3 -9,-9.5 -15.4,-20.3 -19.3,-32.4 -3.9,-12.1 -5.9,-24 -5.9,-35.6 0,-13.7 3.6,-25.4 10.8,-35 7.2,-9.6 17.5,-14.5 30.9,-14.5 11.9,0 22.4,5 31.4,15.2 9.1,10.1 15.6,21.4 19.5,34 3.9,12.5 5.9,24.5 5.9,36 0,13.4 -3.7,24.6 -11.1,33.5 z' },
    dblp: { vb: '0 0 384 512', d: 'm 32.2,40 c -2.2,-0.2 -3.9,1 -2.6,5.6 l 35.8,133.6 -0,0 -33.7,15.6 c 0,0 -10.1,4.7 -7.2,15.3 l 44.2,164.9 c 0,0 2.8,10.6 12.9,5.9 70.2,-32.6 111.1,-51.6 111.1,-51.6 l 23.6,-11 c 0,0 9.3,-4.4 7.5,-14.1 -0.1,-0.4 -0.1,-0.7 -0.2,-1.1 L 203.1,227 191.3,183 c -1.3,-4.7 0,0 -12.2,-45.6 0,0 -2.8,-10.6 -15.1,-18.1 L 39,42.6 c 0,0 -3.9,-2.4 -6.8,-2.6 z M 307.4,130.2 c -1.4,-0 -3,0.3 -4.9,1.2 l -100.9,46.6 15.5,57.8 -0,-0 19.6,73.4 c 0.1,0.4 0.2,0.8 0.2,1.1 0.9,8.4 -7.5,14.1 -7.5,14.1 l -33.7,15.8 9.1,33.9 0.1,0.6 c 0,0 2.8,10.6 15.1,18.1 l 125.1,76.7 c 0,0 12.2,7.5 9.4,-3.1 -25,-93.2 -0,-0 -35.7,-133.4 l 33.6,-15.6 c -0,0 10.1,-4.7 7.2,-15.3 L 315.3,137.2 c 0,0 -1.9,-7 -8,-7.1 z', rule: 'evenodd' },
    github: { vb: '0 0 496 512', d: 'M165.9 397.4c0 2-2.3 3.6-5.2 3.6-3.3.3-5.6-1.3-5.6-3.6 0-2 2.3-3.6 5.2-3.6 3-.3 5.6 1.3 5.6 3.6zm-31.1-4.5c-.7 2 1.3 4.3 4.3 4.9 2.6 1 5.6 0 6.2-2s-1.3-4.3-4.3-5.2c-2.6-.7-5.5.3-6.2 2.3zm44.2-1.7c-2.9.7-4.9 2.6-4.6 4.9.3 2 2.9 3.3 5.9 2.6 2.9-.7 4.9-2.6 4.6-4.6-.3-1.9-3-3.2-5.9-2.9zM244.8 8C106.1 8 0 113.3 0 252c0 110.9 69.8 205.8 169.5 239.2 12.8 2.3 17.3-5.6 17.3-12.1 0-6.2-.3-40.4-.3-61.4 0 0-70 15-84.7-29.8 0 0-11.4-29.1-27.8-36.6 0 0-22.9-15.7 1.6-15.4 0 0 24.9 2 38.6 25.8 21.9 38.6 58.6 27.5 72.9 20.9 2.3-16 8.8-27.1 16-33.7-55.9-6.2-112.3-14.3-112.3-110.5 0-27.5 7.6-41.3 23.6-58.9-2.6-6.5-11.1-33.3 2.6-67.9 20.9-6.5 69 27 69 27 20-5.6 41.5-8.5 62.8-8.5s42.8 2.9 62.8 8.5c0 0 48.1-33.6 69-27 13.7 34.7 5.2 61.4 2.6 67.9 16 17.7 25.8 31.5 25.8 58.9 0 96.5-58.9 104.2-114.8 110.5 9.2 7.9 17 22.9 17 46.4 0 33.7-.3 75.4-.3 83.6 0 6.5 4.6 14.4 17.3 12.1C428.2 457.8 496 362.9 496 252 496 113.3 383.5 8 244.8 8zM97.2 352.9c-1.3 1-1 3.3.7 5.2 1.6 1.6 3.9 2.3 5.2 1 1.3-1 1-3.3-.7-5.2-1.6-1.6-3.9-2.3-5.2-1zm-10.8-8.1c-.7 1.3.3 2.9 2.3 3.9 1.6 1 3.6.7 4.3-.7.7-1.3-.3-2.9-2.3-3.9-2-.6-3.6-.3-4.3.7zm32.4 35.6c-1.6 1.3-1 4.3 1.3 6.2 2.3 2.3 5.2 2.6 6.5 1 1.3-1.3.7-4.3-1.3-6.2-2.2-2.3-5.2-2.6-6.5-1zm-11.4-14.7c-1.6 1-1.6 3.6 0 5.9 1.6 2.3 4.3 3.3 5.6 2.3 1.6-1.3 1.6-3.9 0-6.2-1.4-2.3-4-3.3-5.6-2z' },
    linkedin: { vb: '0 0 448 512', d: 'M416 32H31.9C14.3 32 0 46.5 0 64.3v383.4C0 465.5 14.3 480 31.9 480H416c17.6 0 32-14.5 32-32.3V64.3c0-17.8-14.4-32.3-32-32.3zM135.4 416H69V202.2h66.5V416zm-33.2-243c-21.3 0-38.5-17.3-38.5-38.5S80.9 96 102.2 96c21.2 0 38.5 17.3 38.5 38.5 0 21.3-17.2 38.5-38.5 38.5zm282.1 243h-66.4V312c0-24.8-.5-56.7-34.5-56.7-34.6 0-39.9 27-39.9 54.9V416h-66.4V202.2h63.7v29.2h.9c8.9-16.8 30.6-34.5 62.9-34.5 67.2 0 79.7 44.3 79.7 101.9V416z' }
  };
  var LABELS_ICON = { email: 'Email', cv: 'CV', scholar: 'Google Scholar', dblp: 'DBLP', github: 'GitHub', linkedin: 'LinkedIn' };
  var linkRow = h('div', { class: 'iconrow' });
  var items = [];
  ['email', 'cv', 'scholar', 'dblp', 'github', 'linkedin'].forEach(function (k) {
    if (!L[k]) return;
    var url = k === 'email' ? 'mailto:' + L[k] : L[k];
    var ic = ICONS[k];
    var a = link('', url);
    a.className = 'ico';
    a.setAttribute('aria-label', LABELS_ICON[k]);
    a.setAttribute('title', LABELS_ICON[k]);
    a.innerHTML = '<svg viewBox="' + ic.vb + '" aria-hidden="true" focusable="false" fill="currentColor"><path' +
      (ic.rule ? ' fill-rule="' + ic.rule + '"' : '') + ' d="' + ic.d + '"/></svg>';
    items.push(a); linkRow.appendChild(a);
  });

  var intro = h('div', { class: 'intro' }, h('h1', { text: S.name }), meta, lab, items.length ? linkRow : null);
  about.appendChild(h('div', { class: 'profile' }, avatar, intro));
  (S.bio || []).forEach(function (p) { about.appendChild(h('p', { class: 'bio', html: p })); });

  // ---------- News ----------
  if (S.news && S.news.length) {
    var sn = show('news');
    sn.appendChild(heading('News'));
    var ul = h('ul', { class: 'news' });
    S.news.forEach(function (n) {
      ul.appendChild(h('li', null, h('span', { class: 'date', text: '[' + n.date + ']' }), h('span', { html: ' ' + n.html })));
    });
    sn.appendChild(ul);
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
        h('span', { class: 'date', text: '[' + a.year + ']' }),
        document.createTextNode(' '),
        a.url ? h('strong', null, link(a.title, a.url)) : h('strong', { text: a.title }),
        document.createTextNode(', ' + a.where),
        a.note ? h('div', { class: 'sub', text: a.note }) : null);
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
    ss.appendChild(h('p', null, h('strong', { text: 'Reviewer: ' }), S.service.join(', ')));
  }

  // ---------- Publications ----------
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
    if (p.equal) wrap.appendChild(h('span', { class: 'note', text: '  (* equal contribution)' }));
    return wrap;
  }

  function pubNode(p) {
    var still = p.imgStill && window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var thumb = p.img
      ? h('img', { class: 'thumb', src: still ? p.imgStill : p.img, alt: '', loading: 'lazy' })
      : h('div', { class: 'thumb thumb-tile', 'aria-hidden': 'true', text: p.short || '' });

    var venue = h('p', { class: 'venue' }, document.createTextNode(p.venue || ''));
    (p.tags || []).forEach(function (t) {
      venue.appendChild(document.createTextNode(' '));
      venue.appendChild(h('span', { class: 'badge ' + (t.kind || 'plain'), text: t.text }));
    });

    var pl = Object.assign({}, p.links || {});
    if (p.slug && !pl.project) pl.project = (S.projectBase || '') + p.slug + '/';
    p = Object.assign({}, p, { links: pl });
    var keys = Object.keys(LABELS).filter(function (k) { return p.links && p.links[k]; });
    var linkLine = null;
    if (keys.length) {
      linkLine = h('p', { class: 'plinks' }, document.createTextNode('[ '));
      keys.forEach(function (k, i) {
        if (i) linkLine.appendChild(document.createTextNode(' / '));
        linkLine.appendChild(link(LABELS[k], p.links[k]));
      });
      linkLine.appendChild(document.createTextNode(' ]'));
    }
    return h('li', { class: 'pub' }, thumb,
      h('div', { class: 'body' }, h('h3', { text: p.title }), authorsNode(p), venue, linkLine));
  }

  function list(id, title, arr) {
    if (!arr || !arr.length) return;
    var sec = show(id);
    sec.appendChild(heading(title));
    var ol = h('ul', { class: 'pubs' });
    arr.forEach(function (p) { ol.appendChild(pubNode(p)); });
    sec.appendChild(ol);
  }
  list('publications', 'Publications', S.pubs);
  list('preprints', 'Preprints', S.preprints);

  // ---------- Coming soon (task only) ----------
  if (S.soon && S.soon.length) {
    var ssn = show('soon');
    ssn.appendChild(heading('Coming soon'));
    var sl = h('ul', { class: 'pubs' });
    S.soon.forEach(function (x) {
      sl.appendChild(h('li', { class: 'pub' },
        h('div', { class: 'thumb thumb-tile thumb-soon', 'aria-hidden': 'true', text: 'Coming soon' }),
        h('div', { class: 'body' }, h('p', { class: 'soon-task', text: x.task }))));
    });
    ssn.appendChild(sl);
  }

  // ---------- Footer ----------
  var f = document.getElementById('footer');
  f.appendChild(h('p', { text: '© ' + new Date().getFullYear() + ' ' + S.name + (S.updated ? '. Last updated ' + S.updated + '.' : '') }));

  document.title = S.name;
})();
