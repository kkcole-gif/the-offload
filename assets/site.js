(function () {
  var root = document.documentElement, C = window.OFFLOAD || { checkout: {} };
  function all(s) { return Array.prototype.slice.call(document.querySelectorAll(s)); }
  function get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function set(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }

  /* reading preferences */
  var prefs = { size: get('ol-size') || 'base', space: get('ol-space') || 'base' };
  function apply() {
    root.setAttribute('data-size', prefs.size); root.setAttribute('data-space', prefs.space);
    all('[data-pref]').forEach(function (b) { var p = b.dataset.pref.split(':'); b.setAttribute('aria-pressed', prefs[p[0]] === p[1]); });
  }
  all('[data-pref]').forEach(function (b) {
    b.addEventListener('click', function () { var p = b.dataset.pref.split(':'); prefs[p[0]] = prefs[p[0]] === p[1] ? 'base' : p[1]; set('ol-' + p[0], prefs[p[0]]); apply(); });
  });
  apply();
  var rb = document.getElementById('rbtn'), rp = document.getElementById('rpanel');
  if (rb && rp) rb.addEventListener('click', function () { var open = rb.getAttribute('aria-expanded') === 'true'; rb.setAttribute('aria-expanded', !open); rp.hidden = open; });

  /* checkout, partner, and Amazon links */
  all('[data-kit]').forEach(function (a) { var u = C.checkout[a.dataset.kit]; if (u) { a.href = u; a.textContent = a.dataset.buy; } });
  all('[data-affiliates]').forEach(function (a) { if (C.affiliates) { a.href = C.affiliates; a.textContent = 'Get your link'; } });
  if (C.amazon) all('a[href*="amazon.com/"]').forEach(function (a) { if (a.href.indexOf('tag=') > -1) return; var s = a.href.indexOf('/s?') > -1; a.href = (s ? a.href + '&' : a.href.split('?')[0] + '?') + 'tag=' + encodeURIComponent(C.amazon); });

  /* the email list */
  all('form.erow').forEach(function (f) {
    if (C.list) { var i = document.createElement('iframe'); i.src = C.list; i.title = 'Join the email list'; i.className = 'listframe'; f.replaceWith(i); return; }
    f.addEventListener('submit', function (e) { e.preventDefault(); f.parentNode.querySelector('.formnote').textContent = 'The list opens soon. Your address was not saved.'; });
  });
})();
