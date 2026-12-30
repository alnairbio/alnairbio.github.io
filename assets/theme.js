/* Alnair Bio theme switch.
   Dark is the default.  A visitor's choice is remembered in their browser.
   Loaded in <head> so the right theme is set before the page paints. */
(function () {
  var KEY = 'alnair-theme';
  var root = document.documentElement;
  var COLORS = { dark: '#070B14', light: '#F8FAFC' };

  function stored() {
    try { return window.localStorage.getItem(KEY); } catch (e) { return null; }
  }

  function remember(theme) {
    try { window.localStorage.setItem(KEY, theme); } catch (e) {}
  }

  function current() {
    return root.getAttribute('data-theme') === 'light' ? 'light' : 'dark';
  }

  function syncChrome(theme) {
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', COLORS[theme]);
    var btn = document.getElementById('theme-btn');
    if (btn) {
      btn.setAttribute('aria-label', theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode');
      btn.setAttribute('title', theme === 'dark' ? 'Dark mode on. Switch to light.' : 'Light mode on. Switch to dark.');
      btn.setAttribute('aria-pressed', theme === 'dark' ? 'true' : 'false');
    }
  }

  var switchTimer = null;

  function apply(theme, animate) {
    if (animate) {
      root.classList.add('theme-switching');
      if (switchTimer) clearTimeout(switchTimer);
      switchTimer = setTimeout(function () { root.classList.remove('theme-switching'); }, 650);
    }
    root.setAttribute('data-theme', theme);
    syncChrome(theme);
    try {
      window.dispatchEvent(new CustomEvent('alnair:themechange', { detail: { theme: theme } }));
    } catch (e) {}
  }

  root.classList.add('js');
  apply(stored() === 'light' ? 'light' : 'dark', false);

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function () { syncChrome(current()); });
  }

  window.alnairTheme = {
    current: current,
    isDark: function () { return current() === 'dark'; }
  };

  window.toggleTheme = function () {
    var next = current() === 'dark' ? 'light' : 'dark';
    remember(next);
    apply(next, true);
  };
})();
