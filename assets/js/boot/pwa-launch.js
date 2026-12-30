(function () {
  'use strict';
  const standalone = window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone === !0;
  document.documentElement.dataset.display = standalone ? 'standalone' : 'browser';
})();
