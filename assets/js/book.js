/* Research page: a book of papers that turns its own pages until the visitor takes over. */
(function () {
  'use strict';

  var book = document.querySelector('[data-book]');
  var source = document.querySelector('[data-book-source]');
  if (!book || !source) return;

  var shell = document.querySelector('[data-book-shell]');
  var stage = book.querySelector('[data-book-stage]');
  var slotL = stage.querySelector('[data-slot="left"]');
  var slotR = stage.querySelector('[data-slot="right"]');
  var leaf = stage.querySelector('[data-leaf]');
  var faceFront = leaf.querySelector('.book__face--front');
  var faceBack = leaf.querySelector('.book__face--back');
  var prevBtn = document.querySelector('[data-book-prev]');
  var nextBtn = document.querySelector('[data-book-next]');
  var dotsBox = document.querySelector('[data-book-dots]');
  var statusEl = document.querySelector('[data-book-status]');
  var autoBtn = document.querySelector('[data-book-auto]');
  var autoLabel = document.querySelector('[data-book-auto-label]');
  var contentsBtn = document.querySelector('[data-book-contents]');

  var pages = Array.prototype.slice.call(source.children);
  // On phones the book shows one page at a time and skips the decorative endpapers.
  var readable = pages.filter(function (p) { return !p.classList.contains('bpage--endpaper'); });
  var CONTENTS_PAGE = 2;
  var FLIP_MS = 700;

  var singleMQ = window.matchMedia('(max-width: 760px)');
  var reduceMQ = window.matchMedia('(prefers-reduced-motion: reduce)');
  var single = singleMQ.matches;
  var cur = 0;           // current unit: a spread (two pages) or, on phones, one page
  var busy = false;
  var auto = !reduceMQ.matches;
  var hovering = false;
  var timer = null;

  function units() { return single ? readable.length : pages.length / 2; }
  function unitOfPage(i) { return single ? Math.max(0, readable.indexOf(pages[i])) : Math.floor(i / 2); }
  function pageOfUnit(u) { return single ? pages.indexOf(readable[u]) : 2 * u + 1; }

  function place(slot, page, side) {
    var clone = page.cloneNode(true);
    clone.classList.add('bpage--' + side);
    slot.replaceChildren(clone);
  }

  function render(u) {
    if (single) {
      place(slotR, readable[u], 'right');
      slotL.replaceChildren();
    } else {
      place(slotL, pages[2 * u], 'left');
      place(slotR, pages[2 * u + 1], 'right');
    }
    cur = u;
    updateUI();
  }

  function labelOf(u) {
    if (single) return readable[u].getAttribute('data-label');
    var left = pages[2 * u];
    return left.classList.contains('bpage--endpaper') ? pages[2 * u + 1].getAttribute('data-label') : left.getAttribute('data-label');
  }

  function buildDots() {
    dotsBox.replaceChildren();
    for (var i = 0; i < units(); i++) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'dot';
      b.setAttribute('aria-label', labelOf(i));
      b.setAttribute('data-unit', String(i));
      b.appendChild(document.createElement('span'));
      dotsBox.appendChild(b);
    }
  }

  function updateUI() {
    var last = units() - 1;
    prevBtn.disabled = cur === 0;
    nextBtn.disabled = cur === last;
    Array.prototype.forEach.call(dotsBox.children, function (d, i) {
      if (i === cur) d.setAttribute('aria-current', 'page'); else d.removeAttribute('aria-current');
    });
    statusEl.textContent = labelOf(cur) + ' · ' + (cur + 1) + ' of ' + units();
    autoBtn.setAttribute('aria-pressed', auto ? 'true' : 'false');
    autoBtn.classList.toggle('is-off', !auto);
    autoLabel.textContent = auto ? 'Turning pages · pause' : 'Paused · play';
  }

  function goTo(t) {
    if (busy || t === cur || t < 0 || t >= units()) return;
    if (single || reduceMQ.matches) {
      render(t);
      var slot = single ? slotR : stage;
      slot.classList.remove('is-fading');
      void slot.offsetWidth;
      slot.classList.add('is-fading');
      return;
    }
    busy = true;
    var fwd = t > cur;
    var a = cur, b = t;
    // Under the turning leaf: the page it uncovers and the page that stays put.
    if (fwd) { place(slotL, pages[2 * a], 'left'); place(slotR, pages[2 * b + 1], 'right'); }
    else { place(slotL, pages[2 * b], 'left'); place(slotR, pages[2 * a + 1], 'right'); }
    place(faceFront, fwd ? pages[2 * a + 1] : pages[2 * a], fwd ? 'right' : 'left');
    place(faceBack, fwd ? pages[2 * b] : pages[2 * b + 1], fwd ? 'left' : 'right');
    leaf.className = 'book__leaf ' + (fwd ? 'is-fwd' : 'is-back');
    leaf.hidden = false;
    leaf.style.transition = 'none';
    leaf.style.transform = 'rotateY(0deg)';
    void leaf.offsetWidth;
    leaf.style.transition = '';
    leaf.style.transform = 'rotateY(' + (fwd ? -180 : 180) + 'deg)';
    cur = t;
    updateUI();
    window.setTimeout(function () {
      leaf.hidden = true;
      faceFront.replaceChildren();
      faceBack.replaceChildren();
      render(t);
      busy = false;
    }, FLIP_MS + 40);
  }

  function takeOver() { if (auto) { auto = false; stopTimer(); updateUI(); } }
  function user(t) { takeOver(); goTo(t); }

  function startTimer() {
    stopTimer();
    if (!auto) return;
    var secs = parseFloat(book.getAttribute('data-interval')) || 6;
    timer = window.setInterval(function () {
      if (hovering || busy || document.hidden) return;
      goTo(cur >= units() - 1 ? 0 : cur + 1);
    }, secs * 1000);
  }
  function stopTimer() { if (timer) { window.clearInterval(timer); timer = null; } }

  prevBtn.addEventListener('click', function () { user(cur - 1); });
  nextBtn.addEventListener('click', function () { user(cur + 1); });
  contentsBtn.addEventListener('click', function () { user(unitOfPage(CONTENTS_PAGE)); });
  dotsBox.addEventListener('click', function (e) {
    var d = e.target.closest('[data-unit]');
    if (d) user(parseInt(d.getAttribute('data-unit'), 10));
  });
  stage.addEventListener('click', function (e) {
    var entry = e.target.closest('[data-goto]');
    if (entry) user(unitOfPage(parseInt(entry.getAttribute('data-goto'), 10)));
    else if (e.target.closest('a')) takeOver();
  });
  autoBtn.addEventListener('click', function () {
    auto = !auto;
    updateUI();
    if (auto) startTimer(); else stopTimer();
  });

  // Pause while the reader is looking at or tabbing through the book.
  book.addEventListener('mouseenter', function () { hovering = true; });
  book.addEventListener('mouseleave', function () { hovering = false; });
  book.addEventListener('focusin', function () { hovering = true; });
  book.addEventListener('focusout', function () { hovering = false; });

  shell.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowRight') { e.preventDefault(); user(cur + 1); }
    if (e.key === 'ArrowLeft') { e.preventDefault(); user(cur - 1); }
  });

  var touchX = null;
  stage.addEventListener('touchstart', function (e) { touchX = e.touches[0].clientX; }, { passive: true });
  stage.addEventListener('touchend', function (e) {
    if (touchX === null) return;
    var dx = e.changedTouches[0].clientX - touchX;
    touchX = null;
    if (Math.abs(dx) > 40) user(dx < 0 ? cur + 1 : cur - 1);
  });

  singleMQ.addEventListener('change', function () {
    var page = pageOfUnit(cur);   // keep the reader on the same page
    single = singleMQ.matches;
    book.classList.toggle('is-single', single);
    buildDots();
    render(unitOfPage(page));
  });

  // Size the book to the window: the whole book (cover included) fits below the site header,
  // at the largest zoom where every page's content still fits on its page.
  var header = document.querySelector('.site-header');
  var cover = book.querySelector('.book__cover');
  var MIN_ZOOM = 0.55;

  function pagesFit(h) {
    var probe = document.createElement('div');
    probe.style.cssText = 'position:absolute;left:0;top:0;visibility:hidden;pointer-events:none;height:' + h + 'px;width:' + (single ? '100%' : '50%');
    stage.appendChild(probe);
    var ok = true;
    var list = single ? readable : pages;
    for (var i = 0; i < list.length && ok; i++) {
      var c = list[i].cloneNode(true);
      c.classList.add(single || i % 2 ? 'bpage--right' : 'bpage--left');
      c.style.height = '100%';
      probe.replaceChildren(c);
      var body = c.querySelector('.bpage__body') || c;
      if (body.scrollHeight > body.clientHeight + 1) ok = false;
    }
    probe.remove();
    return ok;
  }

  function fit() {
    book.style.zoom = '';
    stage.style.height = '';
    var designH = stage.offsetHeight;                      // the height set in CSS for this screen size
    var pad = cover.offsetHeight - designH;                // cover border and paper edges
    var avail = window.innerHeight - (header ? header.offsetHeight : 0) - 24;
    for (var z = 1; z >= MIN_ZOOM; z = Math.round((z - 0.02) * 100) / 100) {
      var room = Math.floor(avail / z - pad);
      if (room < 200) continue;
      book.style.zoom = z === 1 ? '' : String(z);
      // the usual height if it fits on screen and holds every page; otherwise use all the room there is
      if (room >= designH) { stage.style.height = ''; if (pagesFit(designH)) return; }
      stage.style.height = room + 'px';
      if (pagesFit(room)) return;
    }
  }

  var fitTimer = null;
  function refit() { window.clearTimeout(fitTimer); fitTimer = window.setTimeout(fit, 120); }
  window.addEventListener('resize', refit);

  singleMQ.addEventListener('change', refit);

  book.classList.toggle('is-single', single);
  buildDots();
  render(0);   // open on the title page
  fit();
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(fit);
  startTimer();
})();
