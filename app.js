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
  var linkRow = h('p', { class: 'iconless' });
  var items = [];
  if (L.email) items.push(link('Email', 'mailto:' + L.email));
  if (L.cv) items.push(link('CV', L.cv));
  if (L.scholar) items.push(link('Google Scholar', L.scholar));
  if (L.dblp) items.push(link('DBLP', L.dblp));
  if (L.github) items.push(link('GitHub', L.github));
  if (L.linkedin) items.push(link('LinkedIn', L.linkedin));
  items.forEach(function (a, i) {
    if (i) linkRow.appendChild(document.createTextNode('  /  '));
    linkRow.appendChild(a);
  });

  var intro = h('div', { class: 'intro' }, h('h1', { text: S.name }), meta, lab, items.length ? linkRow : null);
  about.appendChild(h('div', { class: 'profile' }, avatar, intro));
  (S.bio || []).forEach(function (p) { about.appendChild(h('p', { class: 'bio', text: p })); });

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
