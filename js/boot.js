/* boot.js — start the phone once every app has registered. */
(function () {
  const start = () => window.IOS.boot();
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
