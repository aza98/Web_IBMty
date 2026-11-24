/*
 * Reflects the connection on <html data-network="online|offline"> and, while offline, shows a
 * small floating "Sin conexión" button (saved pages keep working; forms and video need a
 * connection). Tapping it opens a one-line note in a popover. No notice banner.
 */
(function(IBMty, document) {
    'use strict';
    const LABEL = 'Sin conexión';
    const NOTE = 'Ves lo guardado en este dispositivo. Los videos y formularios necesitan internet.';
    const ICON = `
    <svg class="offline-fab__svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path fill="none" stroke="currentColor" stroke-linecap="round" stroke-width="2" d="M2.8 9.2a13.5 13.5 0 0 1 18.4 0M6 12.7a9 9 0 0 1 12 0M9.1 16a4.6 4.6 0 0 1 5.8 0M4 4l16 16" />
      <circle cx="12" cy="19.4" r="1.6" fill="currentColor" />
    </svg>`;
    let fab;
    let note;

    function build() {
        fab = document.createElement('button');
        fab.type = 'button';
        fab.className = 'float-btn offline-fab';
        fab.title = NOTE;
        fab.innerHTML = `${ICON}<span>${LABEL}</span>`;
        document.body.append(fab);
        // Without popover support the visible label and the title still carry the message.
        if (!('popover' in HTMLElement.prototype)) return;
        note = document.createElement('div');
        note.id = 'offline-note';
        note.className = 'offline-note';
        note.setAttribute('popover', '');
        note.textContent = NOTE;
        fab.setAttribute('popovertarget', note.id);
        document.body.append(note)
    }

    IBMty.register('pwa:connectivity', {
        init() {
            const update = () => {
                const online = navigator.onLine;
                document.documentElement.dataset.network = online ? 'online' : 'offline';
                if (!online && !fab) build();
                if (!fab) return;
                fab.hidden = online;
                if (online) note?.hidePopover()
            };
            window.addEventListener('online', update);
            window.addEventListener('offline', update);
            update()
        }
    })
})(self.IBMty = self.IBMty || {}, document)
