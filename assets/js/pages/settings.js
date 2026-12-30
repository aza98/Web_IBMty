(function (IBMty) {
  'use strict';
  IBMty.register('page:settings', {
    init(app) {
      const $ = (selector) => document.querySelector(selector);
      const status = $('[data-update-status]');
      const button = $('[data-check-update]');
      $('[data-release]').textContent = app.config.release.version;
      const chip = (element, icon, label) => {
        element.textContent = label;
        element.insertAdjacentHTML('afterbegin', icon);
      };
      chip(
        $('[data-display-label]'),
        app.installed ? app.icon('device') : app.icon('web'),
        app.installed ? 'App instalada' : 'Navegador'
      );
      const network = () => {
        chip(
          $('[data-network-label]'),
          navigator.onLine ? app.icon('online') : app.icon('offline'),
          navigator.onLine ? 'En línea' : 'Sin conexión'
        );
      };
      window.addEventListener('online', network);
      window.addEventListener('offline', network);
      network();
      const offline = $('[data-offline-label]');
      if (!app.config.features.serviceWorker || !('serviceWorker' in navigator))
        chip(offline, app.icon('offline'), 'Requiere internet');
      else {
        chip(offline, app.icon('refresh'), 'Preparando el acceso sin conexión…');
        navigator.serviceWorker.ready.then(() => {
          chip(offline, app.icon('saved'), 'Disponible sin conexión');
        });
      }
      const whatsappRow = $('[data-whatsapp]');
      if (whatsappRow && IBMty.whatsapp && IBMty.whatsapp.available() && app.installed) {
        const toggle = $('[data-whatsapp-toggle]');
        toggle.checked = IBMty.whatsapp.visible();
        toggle.addEventListener('change', () => IBMty.whatsapp.set(toggle.checked));
        whatsappRow.hidden = !1;
        $('[data-whatsapp-note]').hidden = !1;
      }
      const analyticsGroup = $('[data-analytics]');
      if (analyticsGroup && app.consent && app.analytics?.enabled) {
        const toggle = $('[data-analytics-toggle]');
        const render = () => {
          toggle.checked = app.storage.get(app.storage.KEYS.consent) === 'granted';
        };
        analyticsGroup.hidden = !1;
        $('[data-analytics-note]').hidden = !1;
        render();
        toggle.addEventListener('change', () => app.consent.set(toggle.checked ? 'granted' : 'denied'));
        app.on('consent-change', render);
      }
      app.on('pwa:update-ready', () => {
        status.textContent = 'La actualización está lista.';
      });
      button.addEventListener('click', async () => {
        const registration = app.pwa && app.pwa.registration;
        if (!registration) {
          status.textContent = 'Este navegador no admite actualizaciones automáticas.';
          return;
        }
        if (!navigator.onLine) {
          status.textContent = 'Conéctate para buscar actualizaciones.';
          return;
        }
        button.disabled = !0;
        status.textContent = 'Buscando…';
        try {
          await registration.update();
          status.textContent = registration.waiting
            ? 'La actualización está lista.'
            : registration.installing
              ? 'Descargando la actualización…'
              : 'No hay actualizaciones.';
          registration.installing?.addEventListener(
            'statechange',
            ({ target }) => {
              status.textContent =
                target.state === 'redundant'
                  ? 'No se pudieron buscar actualizaciones. Inténtalo más tarde.'
                  : 'La actualización está lista.';
            },
            { once: !0 }
          );
          app.emit('pwa:update-check');
        } catch {
          status.textContent = 'No se pudieron buscar actualizaciones. Inténtalo más tarde.';
        } finally {
          button.disabled = !1;
        }
      });
    }
  });
})((self.IBMty = self.IBMty || {}));
