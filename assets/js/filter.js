/* Research list: filter papers by type and hide years left empty. */
(function () {
  'use strict';
  var box = document.querySelector('[data-filters]');
  if (!box) return;
  box.addEventListener('click', function (e) {
    var btn = e.target.closest('[data-filter]');
    if (!btn) return;
    var want = btn.getAttribute('data-filter');
    box.querySelectorAll('[data-filter]').forEach(function (b) { b.setAttribute('aria-pressed', b === btn ? 'true' : 'false'); });
    document.querySelectorAll('[data-category]').forEach(function (p) {
      p.hidden = want !== 'all' && p.getAttribute('data-category') !== want;
    });
    document.querySelectorAll('[data-year-group]').forEach(function (g) {
      g.hidden = !g.querySelector('[data-category]:not([hidden])');
    });
  });
})();
