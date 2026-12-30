(function (IBMty, document) {
  'use strict';
  const STRINGS = {
    title: 'Lleva IBMty contigo',
    text: 'Abre la app con un toque, sin la barra del navegador.',
    ios: '<strong>iPhone y iPad:</strong> toca <strong>Compartir</strong> en tu navegador y elige <strong>Agregar a inicio</strong>.',
    accept: 'Instalar IBMty',
    gotIt: 'Entendido',
    fab: 'Instalar app',
    notNow: 'Ahora no'
  };
  IBMty.register('component:install-offer', {
    init(app) {
      if (app.installed) return;
      const inline = document.querySelector('[data-install-inline]');
      if (inline) {
        const button = document.createElement('button');
        button.type = 'button';
        button.className = 'btn-app btn-app--outline btn-app--compact';
        button.innerHTML = IBMty.icon('install');
        button.append(STRINGS.fab);
        button.addEventListener('click', () => app.install.prompt());
        const sync = () => {
          button.hidden = !app.install.available;
        };
        sync();
        app.on('install-change', sync);
        inline.append(button);
        if (app.ios) {
          const steps = document.createElement('p');
          steps.className = 'settings-panel__note';
          steps.innerHTML = STRINGS.ios;
          inline.append(steps);
        }
        return;
      }
      const KEY = 'ibmty:install-card';
      let card = null;
      let fab = null;
      let footerObserver;
      const dismissed = () => {
        try {
          return sessionStorage.getItem(KEY) === 'dismissed';
        } catch {
          return !1;
        }
      };
      const setDismissed = (value) => {
        try {
          if (value) sessionStorage.setItem(KEY, 'dismissed');
          else sessionStorage.removeItem(KEY);
        } catch {}
      };

      function clear() {
        footerObserver?.disconnect();
        card?.remove();
        fab?.remove();
        card = fab = null;
      }

      function tuck(button) {
        const footer = document.querySelector('.site-footer');
        if (!footer) return;
        footerObserver = new IntersectionObserver(([entry]) =>
          button.classList.toggle('is-tucked', entry.isIntersecting)
        );
        footerObserver.observe(footer);
      }

      function dismiss() {
        const focused = card.contains(document.activeElement);
        setDismissed(!0);
        render();
        if (focused) fab?.focus({ preventScroll: true });
      }

      function render() {
        clear();
        const ios = !app.install.available && app.ios;
        if (!(app.install.available || ios) || document.querySelector('.prompt-card:not([hidden])')) return;
        if (dismissed()) {
          fab = document.createElement('button');
          fab.type = 'button';
          fab.className = 'float-btn install-fab';
          fab.title = STRINGS.fab;
          fab.innerHTML = `${IBMty.icon('install')}<span>${STRINGS.fab}</span>`;
          fab.addEventListener('click', () => {
            if (ios) {
              setDismissed(!1);
              render();
              card?.querySelector('.btn-app').focus({ preventScroll: true });
            } else app.install.prompt();
          });
          document.body.append(fab);
          tuck(fab);
          return;
        }
        card = document.createElement('aside');
        card.className = 'prompt-card prompt-card--dismissible';
        card.dataset.installOffer = '';
        card.setAttribute('aria-labelledby', 'install-offer-title');
        card.innerHTML = `
        <div class="prompt-card__body">
          ${IBMty.noticeArt('install')}
          <h2 class="prompt-card__title" id="install-offer-title">${STRINGS.title}</h2>
          <button class="prompt-card__close icon-btn" type="button" data-install-dismiss aria-label="${STRINGS.notNow}">${IBMty.icon('close')}</button>
          <p class="prompt-card__text">${ios ? STRINGS.ios : STRINGS.text}</p>
        </div>
        <div class="prompt-card__actions">
          ${
            ios
              ? `<button class="btn-app btn-app--outline" type="button" data-install-dismiss>${IBMty.icon('check')}${STRINGS.gotIt}</button>`
              : `<button class="btn-app btn-app--primary" type="button" data-install-accept>${IBMty.icon('install')}${STRINGS.accept}</button>`
          }
        </div>`;
        card.addEventListener('click', (event) => {
          if (event.target.closest('[data-install-dismiss]')) {
            dismiss();
          } else if (event.target.closest('[data-install-accept]')) {
            clear();
            app.install.prompt();
          }
        });
        document.body.append(card);
      }
      document.addEventListener('keydown', (event) => {
        if (
          event.key === 'Escape' &&
          card?.getClientRects().length &&
          (card.contains(event.target) || event.target === document.body)
        ) {
          dismiss();
        }
      });
      app.on('install-change', render);
      app.on('consent-change', render);
      app.on('push-offer-closed', () => {
        if (!card && !fab) render();
      });
      render();
    }
  });
})((self.IBMty = self.IBMty || {}), document);
