(function (IBMty) {
  'use strict';
  IBMty.register('component:disclosure', {
    init() {
      const panels = Array.from(document.querySelectorAll('details[data-disclosure]'));
      if (!panels.length) return;
      const toggleAll = document.querySelector('[data-disclosure-all]');
      const allOpen = () => panels.every((panel) => panel.open);
      const sync = () => {
        if (!toggleAll) return;
        toggleAll.setAttribute('aria-expanded', String(allOpen()));
        toggleAll.querySelector('[data-disclosure-label]').textContent = allOpen() ? 'Cerrar todo' : 'Abrir todo';
      };
      const setAll = (open) =>
        panels.forEach((panel) => {
          panel.open = open;
        });
      panels.forEach((panel) => panel.addEventListener('toggle', sync));
      if (toggleAll) {
        toggleAll.hidden = !1;
        toggleAll.addEventListener('click', () => setAll(!allOpen()));
        sync();
      }
      const openPanel = (hash) => {
        const panel = panels.find((item) => `#${item.id}` === hash);
        if (panel) panel.open = !0;
      };
      openPanel(location.hash);
      window.addEventListener('hashchange', () => openPanel(location.hash));
      document.querySelectorAll('a[href^="#"]').forEach((link) => {
        link.addEventListener('click', (event) => {
          if (!event.defaultPrevented && !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey)
            openPanel(link.hash);
        });
      });
      window.addEventListener('beforeprint', () => setAll(!0));
    }
  });
})((self.IBMty = self.IBMty || {}));
