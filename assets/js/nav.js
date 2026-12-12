// Phone menu: the Menu button shows and hides the nav links.
(function () {
  var btn = document.querySelector('[data-nav-toggle]');
  if (!btn) return;
  var header = btn.closest('.site-header');
  function set(open) {
    header.classList.toggle('is-open', open);
    btn.setAttribute('aria-expanded', open ? 'true' : 'false');
  }
  btn.addEventListener('click', function () { set(!header.classList.contains('is-open')); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') set(false); });
  document.addEventListener('click', function (e) { if (!header.contains(e.target)) set(false); });
})();
