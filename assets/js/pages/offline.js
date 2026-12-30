(function (IBMty) {
  'use strict';

  function requestedPage() {
    const value = new URLSearchParams(location.search).get('from');
    if (!value) return null;
    try {
      const from = new URL(value, location.href);
      return from.origin === location.origin ? from.href : null;
    } catch {
      return null;
    }
  }
  IBMty.register('page:offline', {
    init() {
      const retry = document.querySelector('[data-retry]');
      const target = requestedPage();
      if (target) retry.href = target;
      const messages = document.querySelectorAll('[data-disconnected], [data-reconnected]');
      const setConnected = (connected) => {
        messages.forEach((el) => {
          el.setAttribute('aria-hidden', String(el.hasAttribute('data-reconnected') !== connected));
        });
      };
      window.addEventListener('online', () => setConnected(true));
      window.addEventListener('offline', () => setConnected(false));
    }
  });
})((self.IBMty = self.IBMty || {}));
