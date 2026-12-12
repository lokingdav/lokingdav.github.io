// Open links to other sites in a new tab, so visitors keep this page open.
(function () {
  var me = document.currentScript, site = me && me.getAttribute('data-site');
  var siteHost = '';
  try { if (site) siteHost = new URL(site).host; } catch (e) {}
  function mark(root) {
    var links = (root || document).querySelectorAll('a[href]');
    for (var i = 0; i < links.length; i++) {
      var a = links[i];
      if (!/^https?:$/.test(a.protocol) || a.host === location.host || a.host === siteHost) continue;
      a.target = '_blank';
      var rel = (a.getAttribute('rel') || '').split(/\s+/);
      if (rel.indexOf('noopener') < 0) rel.push('noopener');
      a.setAttribute('rel', rel.join(' ').trim());
    }
  }
  mark();
  // the research book builds its pages from a template, so catch links added later too
  new MutationObserver(function (ms) {
    for (var i = 0; i < ms.length; i++)
      for (var j = 0; j < ms[i].addedNodes.length; j++) {
        var n = ms[i].addedNodes[j];
        if (n.nodeType === 1) mark(n.parentNode || n);
      }
  }).observe(document.body, { childList: true, subtree: true });
})();
