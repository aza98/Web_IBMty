(function (IBMty, document) {
  'use strict';
  const STRINGS = {
    title: 'Avisos de la iglesia',
    text: 'Te avisamos de transmisiones y actividades.',
    accept: 'Activar avisos',
    notNow: 'Ahora no'
  };
  IBMty.register('component:push-offer', {
    init(app) {
      if (!app.config.features.push || !app.config.services.oneSignalAppId || !app.push) return;
      const KEY = app.storage.KEYS.pushOffer;
      const NOTES = app.push.messages;
      let currentState = null;
      const popup = document.createElement('aside');
      popup.className = 'prompt-card';
      popup.dataset.pushPopup = '';
      popup.setAttribute('aria-labelledby', 'push-popup-title');
      popup.hidden = true;
      popup.innerHTML = `
        <div class="prompt-card__body">
          ${IBMty.noticeArt('bell')}
          <h2 class="prompt-card__title" id="push-popup-title">${STRINGS.title}</h2>
          <p class="prompt-card__text">${STRINGS.text}</p>
        </div>
        <p class="prompt-card__note" data-push-offer-note role="status" aria-live="polite"></p>
        <div class="prompt-card__actions">
          <button class="btn-app btn-app--primary" type="button" data-push-accept>${IBMty.icon('bell')}<span data-push-accept-label>${STRINGS.accept}</span></button>
          <button class="btn-app prompt-card__later" type="button" data-push-dismiss>${STRINGS.notNow}</button>
        </div>`;
      const fab = document.createElement('button');
      fab.type = 'button';
      fab.className = 'float-btn push-fab';
      fab.setAttribute('aria-label', STRINGS.accept);
      fab.setAttribute('title', STRINGS.accept);
      fab.hidden = true;
      fab.innerHTML = IBMty.icon('bell');
      if (!app.installed) fab.append('Avisos');
      document.body.append(popup, fab);
      const acceptBtn = popup.querySelector('[data-push-accept]');
      const acceptLabel = popup.querySelector('[data-push-accept-label]');
      const dismissBtn = popup.querySelector('[data-push-dismiss]');
      const noteEl = popup.querySelector('[data-push-offer-note]');

      function focusSettings() {
        const target = [...document.querySelectorAll('[data-settings-toggle], [data-page-link="settings"]')].find(
          (element) => element.getClientRects().length
        );
        if (target)
          target.focus({
            preventScroll: true
          });
        else {
          const main = document.querySelector('main');
          if (main) {
            main.tabIndex = -1;
            main.focus({
              preventScroll: true
            });
          }
        }
      }

      const offerable = () => currentState === 'off' && app.storage.get(KEY) !== 'dismissed';

      function closePopup() {
        if (popup.hidden) return;
        const restoreFocus = popup.contains(document.activeElement) || document.activeElement === document.body;
        popup.hidden = true;
        fab.hidden = !offerable();
        if (restoreFocus) {
          if (!fab.hidden) fab.focus();
          else focusSettings();
        }
        app.emit('push-offer-closed');
      }

      function dismiss() {
        app.storage.set(KEY, 'dismissed');
        noteEl.textContent = '';
        closePopup();
      }

      function openPopup() {
        if (!offerable() || document.querySelector('.prompt-card:not([hidden])')) return;
        noteEl.textContent = '';
        fab.hidden = true;
        popup.hidden = false;
        acceptBtn.focus();
        app.push.state().catch(() => {});
      }
      dismissBtn.addEventListener('click', dismiss);
      fab.addEventListener('click', openPopup);
      document.addEventListener('keydown', (event) => {
        if (
          event.key === 'Escape' &&
          popup.getClientRects().length &&
          (popup.contains(event.target) || event.target === document.body)
        )
          dismiss();
      });
      acceptBtn.addEventListener('click', () => {
        if (acceptBtn.disabled) return;
        acceptBtn.disabled = true;
        app.push.enable().catch(() => {});
      });
      app.on('push-change', (event) => {
        const state = event.detail;
        const fabFocused = document.activeElement === fab;
        const busy = state === 'enabling' || state === 'disabling';
        currentState = state;
        acceptBtn.disabled = state !== 'off' && state !== 'error';
        acceptBtn.setAttribute('aria-busy', String(busy));
        acceptLabel.textContent = busy ? NOTES[state] : STRINGS.accept;
        noteEl.classList.toggle('visually-hidden', busy);
        noteEl.textContent = state === 'off' || state === 'on' ? '' : NOTES[state];
        fab.disabled = busy;
        fab.hidden = !offerable() || !popup.hidden;
        if (state === 'on') {
          app.storage.set(KEY, 'granted');
          closePopup();
        }
        if (fabFocused && fab.hidden) focusSettings();
      });
      app.push.state().catch(() => {});
    }
  });
})((self.IBMty = self.IBMty || {}), document);
