(function (IBMty, document) {
  'use strict';
  const LABEL = 'Sin conexión';
  const NOTE = 'Ves una copia guardada. Para ver videos o enviar formularios necesitas internet.';
  let fab;
  let note;

  function closeNote() {
    if ('popover' in HTMLElement.prototype) note.hidePopover();
    else {
      note.hidden = !0;
      fab.setAttribute('aria-expanded', 'false');
    }
  }

  function build() {
    fab = document.createElement('button');
    fab.type = 'button';
    fab.className = 'float-btn offline-fab';
    fab.innerHTML = `${IBMty.icon('offline')}<span>${LABEL}</span>`;
    note = document.createElement('div');
    note.id = 'offline-note';
    note.className = 'offline-note';
    note.textContent = NOTE;
    fab.setAttribute('aria-controls', note.id);
    fab.setAttribute('aria-expanded', 'false');
    if ('popover' in HTMLElement.prototype) {
      note.popover = 'auto';
      fab.popoverTargetElement = note;
      note.addEventListener('toggle', (event) => {
        fab.setAttribute('aria-expanded', String(event.newState === 'open'));
      });
    } else {
      note.hidden = !0;
      fab.addEventListener('click', () => {
        note.hidden = !note.hidden;
        fab.setAttribute('aria-expanded', String(!note.hidden));
      });
      document.addEventListener('click', (event) => {
        if (!note.hidden && !fab.contains(event.target) && !note.contains(event.target)) closeNote();
      });
      document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape' && !note.hidden) closeNote();
      });
    }
    document.body.append(fab, note);
    window.addEventListener(
      'scroll',
      () => {
        if (fab.getAttribute('aria-expanded') === 'true') closeNote();
      },
      { passive: true }
    );
  }

  IBMty.register('pwa:connectivity', {
    init() {
      const update = () => {
        const online = navigator.onLine;
        document.documentElement.dataset.network = online ? 'online' : 'offline';
        if (!online && !fab && document.body.dataset.page !== 'offline') build();
        if (!fab) return;
        fab.hidden = online;
        if (online) closeNote();
      };
      window.addEventListener('online', update);
      window.addEventListener('offline', update);
      update();
    }
  });
})((self.IBMty = self.IBMty || {}), document);
