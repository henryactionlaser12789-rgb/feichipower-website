/* Legacy asset shim.
   The pre-render era bundle (index-sENxzls1.js) was replaced by the SSR/prerender build,
   but some edge caches may still serve the old HTML shell for a short while.
   That shell requests this filename; instead of failing with 404 (blank page),
   reload the same path with a cache-busting query so the visitor gets the current prerendered page. */
(function () {
  try {
    var p = window.location.pathname || '/';
    if (p.indexOf('/products/') !== -1) {
      var q = window.location.search ? window.location.search + '&' : '?';
      window.location.replace(p + q + 'v=20261229');
    } else {
      window.location.replace('/en/');
    }
  } catch (e) {
    /* no-op */
  }
})();
