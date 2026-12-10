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
    var buy = viewer.querySelector('.buy'); if (el.dataset.buy) { buy.href = el.dataset.buy; buy.hidden = false; } else { buy.hidden = true; }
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
    stage.addEventListener('mouseenter', function () { paused = true; });
    stage.addEventListener('mouseleave', function () { paused = false; });
    slides.forEach(function (s, i) { s.addEventListener('click', function () { open(slides, i, s); }); });
    if (!reduce) setInterval(function () { if (!paused && !document.hidden && !(viewer && viewer.open)) go(at + 1); }, 4000);
  }

  // ---- shop filters ----
  var params = new URLSearchParams(location.search);
  var filterBtns = document.querySelectorAll('.filters button');
  function filterTo(f) {
    Array.prototype.forEach.call(filterBtns, function (b) { b.setAttribute('aria-pressed', b.dataset.filter === f ? 'true' : 'false'); });
    Array.prototype.forEach.call(document.querySelectorAll('.product'), function (p) {
      p.hidden = !(f === 'all' || p.dataset.types.split(' ').indexOf(f) !== -1);
    });
  }
  if (filterBtns.length) {
    Array.prototype.forEach.call(filterBtns, function (b) { b.addEventListener('click', function () { filterTo(b.dataset.filter); }); });
    var wanted = (params.get('type') || '').replace(/ /g, '-');
    if (wanted && document.querySelector('.filters [data-filter="' + wanted + '"]')) filterTo(wanted);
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
