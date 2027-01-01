(function () {
  var year = document.querySelector('[data-year]');
  if (year) year.textContent = new Date().getFullYear();

  // ---- full-size view with "Buy a print" ----
  var viewer = document.querySelector('.viewer');
  var pieces = Array.prototype.slice.call(document.querySelectorAll('.piece'));
  var current = -1, opener = null, list = pieces;

  function show(el) {
    viewer.querySelector('.viewer-img').src = el.dataset.full;
    viewer.querySelector('.viewer-img').alt = (el.querySelector('img') || {}).alt || el.dataset.title;
    viewer.querySelector('.viewer-title').textContent = el.dataset.title;
    viewer.querySelector('.viewer-meta').textContent = el.dataset.meta || '';
    var buy = viewer.querySelector('.buy'); if (el.dataset.buy) { buy.href = el.dataset.buy; buy.textContent = el.dataset.buyLabel || 'Buy a print'; buy.hidden = false; } else { buy.hidden = true; }
    viewer.querySelector('.ask').href = 'mailto:hello@josephinedemarco.com?subject=' + encodeURIComponent('About "' + el.dataset.title + '"') + '&body=' + encodeURIComponent('Hi Josephine, I\'m interested in "' + el.dataset.title + '". ');
  }
  function open(items, i, from) {
    if (!viewer) return;
    list = items; current = i; opener = from;
    show(list[current]);
    viewer.querySelector('.viewer-nav').hidden = list.length < 2;
    if (viewer.showModal) viewer.showModal(); else viewer.setAttribute('open', '');
    document.body.style.overflow = 'hidden';
  }
  function close() {
    if (viewer.close) viewer.close(); else viewer.removeAttribute('open');
  }
  function step(d) {
    current = (current + d + list.length) % list.length;
    show(list[current]);
  }
  if (viewer) {
    pieces.forEach(function (p, i) { p.addEventListener('click', function () { open(pieces, i, p); }); });
    viewer.querySelector('.viewer-close').addEventListener('click', close);
    viewer.querySelector('.viewer-prev').addEventListener('click', function () { step(-1); });
    viewer.querySelector('.viewer-next').addEventListener('click', function () { step(1); });
    viewer.addEventListener('click', function (e) { if (e.target === viewer || e.target.classList.contains('viewer-inner')) close(); });
    viewer.addEventListener('close', function () { document.body.style.overflow = ''; if (opener) opener.focus(); });
    viewer.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowRight') step(1);
      if (e.key === 'ArrowLeft') step(-1);
    });
  }

  // ---- rotating featured paintings ----
  var slides = Array.prototype.slice.call(document.querySelectorAll('.slide'));
  if (slides.length) {
    var at = 0, paused = false;
    var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var titleEl = document.querySelector('.hero-title'), metaEl = document.querySelector('.hero-meta'), countEl = document.querySelector('.hero-count');
    function go(i) {
      slides[at].classList.remove('is-active');
      at = (i + slides.length) % slides.length;
      slides[at].classList.add('is-active');
      titleEl.textContent = slides[at].dataset.title;
      metaEl.textContent = slides[at].dataset.meta;
      countEl.textContent = (at + 1) + ' / ' + slides.length;
    }
    document.querySelector('.hero-prev').addEventListener('click', function () { go(at - 1); });
    document.querySelector('.hero-next').addEventListener('click', function () { go(at + 1); });
    var stage = document.querySelector('.stage');
    slides.forEach(function (s, i) { s.addEventListener('click', function () { open(slides, i, s); }); });
    setInterval(function () { if (!document.hidden && !(viewer && viewer.open)) go(at + 1); }, 3000);
  }

  // ---- shop filters ----
  var params = new URLSearchParams(location.search);
  var filterBtns = document.querySelectorAll('.filters button');
  function filterTo(f) {
    Array.prototype.forEach.call(filterBtns, function (b) { b.setAttribute('aria-pressed', b.dataset.filter === f ? 'true' : 'false'); });
    Array.prototype.forEach.call(document.querySelectorAll('.product'), function (p) {
      p.hidden = p.dataset.type !== f;
    });
  }
  if (filterBtns.length) {
    Array.prototype.forEach.call(filterBtns, function (b) { b.addEventListener('click', function () {
      filterTo(b.dataset.filter);
      history.replaceState(null, '', b.dataset.filter === 'all' ? 'shop.html' : 'shop.html?type=' + b.dataset.filter);
    }); });
    var wanted = (params.get('type') || '').replace(/ /g, '-');
    if (wanted && document.querySelector('.filters [data-filter="' + wanted + '"]')) filterTo(wanted);
  }

  // ---- product page ----
  var detail = document.querySelector('.product-detail');
  if (detail && window.PRODUCTS) {
    var id = params.get('p'), p = Object.prototype.hasOwnProperty.call(PRODUCTS, id) ? PRODUCTS[id] : null;
    var money = function (n) { return '$' + (n % 1 ? n.toFixed(2) : n); };
    var shot = function (q, cam, size) { if (/^images\//.test(cam)) return cam; return 'https://images-api.printify.com/mockup/' + q.x + '/' + q.d + '/' + cam + '/mockup.jpg?s=' + size; };
    var priceOf = function (q) {
      var all = q.v.map(function (v) { return v[1]; }), lo = Math.min.apply(null, all);
      return (Math.max.apply(null, all) > lo ? 'from ' : '') + money(lo);
    };
    if (!p) {
      document.querySelector('.p-missing').hidden = false;
    } else {
      var q = function (s) { return document.querySelector(s); };
      document.title = p.w + ' ' + p.k.toLowerCase() + ' | Josephine DeMarco';
      q('.crumb a').href = 'shop.html?type=' + p.f;
      q('.p-title').textContent = p.w;
      q('.p-kind').textContent = p.k;
      q('.p-price').textContent = priceOf(p);
      p.t.split('\n').forEach(function (line) { var el = document.createElement('p'); el.textContent = line; q('.p-text').appendChild(el); });
      var main = q('.shot'); main.src = shot(p, p.c[0], 1200); main.alt = p.w + ' ' + p.k.toLowerCase();
      if (p.c.length > 1) p.c.forEach(function (cam, i) {
        var b = document.createElement('button'), im = document.createElement('img');
        b.type = 'button'; b.setAttribute('aria-label', 'Picture ' + (i + 1)); b.setAttribute('aria-pressed', i ? 'false' : 'true');
        im.src = shot(p, cam, 200); im.alt = ''; im.width = 200; im.height = 200; b.appendChild(im);
        b.addEventListener('click', function () {
          main.src = shot(p, cam, 1200);
          Array.prototype.forEach.call(q('.shot-thumbs').children, function (o) { o.setAttribute('aria-pressed', o === b ? 'true' : 'false'); });
        });
        q('.shot-thumbs').appendChild(b);
      });
      var phone = p.k === 'Phone case', one = p.v.length === 1;
      if (one && (p.v[0][0] === 'One Size' || p.k === 'Tote bag' || p.f === 'Mahjong')) { q('.p-sizes-title').hidden = true; q('.p-sizes').hidden = true; }
      else {
        q('.p-sizes-title').textContent = phone ? 'Fits' : one ? 'Size' : 'Sizes';
        if (phone) q('.p-sizes').classList.add('is-phones');
        p.v.forEach(function (v) {
          var li = document.createElement('li'), a = document.createElement('span'), b = document.createElement('span');
          a.textContent = v[0]; li.appendChild(a);
          if (!phone) { b.textContent = money(v[1]); b.className = 'price'; li.appendChild(b); }
          q('.p-sizes').appendChild(li);
        });
      }
      q('.p-buy').href = 'https://shop.josephinedemarco.com/product/' + p.i;
      q('.p-buy').textContent = (p.f === 'Mahjong' ? 'Buy these ' : 'Buy this ') + p.k.toLowerCase();
      q('.p-buy-note').textContent = one ? 'You\'ll add it to your cart and check out on the next page.' : 'You\'ll pick your ' + (phone ? 'phone model' : 'size') + ' and check out on the next page.';
      var more = Object.keys(PRODUCTS).filter(function (k) { return k !== id && PRODUCTS[k].s === p.s; });
      more.forEach(function (k) {
        var o = PRODUCTS[k], art = document.createElement('article'), a = document.createElement('a'), im = document.createElement('img'), h = document.createElement('h3'), pr = document.createElement('p');
        art.className = 'product item'; a.href = 'product.html?p=' + k;
        im.src = shot(o, o.c[0], 800); im.alt = ''; im.width = 800; im.height = 800; im.loading = 'lazy';
        h.textContent = o.k; pr.className = 'price'; pr.textContent = priceOf(o);
        a.appendChild(im); a.appendChild(h); a.appendChild(pr); art.appendChild(a); q('.p-more-list').appendChild(art);
      });
      q('.p-more').hidden = !more.length;
      detail.hidden = false;
    }
  }

  // ---- forms send without leaving the page ----
  Array.prototype.forEach.call(document.querySelectorAll('[data-form]'), function (form) {
    form.addEventListener('submit', function (e) {
      if (form.action.indexOf('YOUR_') !== -1) return;   // not connected yet: let the browser handle it
      e.preventDefault();
      var status = form.querySelector('.form-status');
      status.textContent = 'Sending…';
      fetch(form.action, { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' } })
        .then(function (r) {
          if (!r.ok) throw new Error();
          form.reset();
          status.textContent = form.classList.contains('newsletter') ? 'You\'re on the list.' : 'Thanks, your message is on its way.';
        })
        .catch(function () { status.textContent = 'That didn\'t go through. Email hello@josephinedemarco.com instead.'; });
    });
  });
})();
