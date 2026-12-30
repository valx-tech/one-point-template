/* Runs before first paint: applies the saved language and theme, then starts the app.
   Served over http(s): native ES modules. Opened from disk (file://), where browsers block modules: the prebuilt bundle. */
(function () {
  var self = document.currentScript, root = document.documentElement, src = self.src;
  var base = src.slice(0, src.indexOf('assets/js/boot.js')), saved = {};
  try { saved = JSON.parse(localStorage.getItem('op:prefs')) || {}; } catch (e) { /* private mode */ }
  var lang = saved.lang === 'en' ? 'en' : 'ar';
  root.lang = lang; root.dir = lang === 'ar' ? 'rtl' : 'ltr';
  root.dataset.theme = saved.theme === 'dark' ? 'dark' : 'light';
  window.OP_BASE = base;
  var s = document.createElement('script');
  if (location.protocol === 'file:') { s.src = base + 'assets/js/app.bundle.js'; s.defer = true; }
  else { s.type = 'module'; s.src = base + 'assets/js/app.js'; }
  if (document.createElement('link').relList) s.setAttribute('blocking', 'render');
  document.head.appendChild(s);
})();
