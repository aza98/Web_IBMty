(function (IBMty, document) {
  'use strict';
  let popup = null;

  function set(choice) {
    IBMty.storage.set(IBMty.storage.KEYS.consent, choice);
    popup?.remove();
    popup = null;
    IBMty.analytics?.applyConsent();
    IBMty.emit('consent-change', choice);
  }
  IBMty.consent = {
    set
  };
  IBMty.register('component:consent', {
    init(app) {
      if (!app.analytics?.enabled) return;
      app.analytics.applyConsent();
      if (app.storage.get(app.storage.KEYS.consent)) return;
      const inline = document.querySelector('[data-consent-after]');
      popup = document.createElement('aside');
      popup.className = inline ? 'prompt-card prompt-card--inline' : 'prompt-card';
      popup.dataset.consentPopup = '';
      popup.setAttribute('aria-labelledby', 'consent-popup-title');
      popup.innerHTML = `
        <div class="prompt-card__body">
          ${inline ? '' : IBMty.noticeArt('cookie')}
          <h2 class="prompt-card__title" id="consent-popup-title">${inline ? IBMty.icon('cookie') : ''}Cookies de análisis</h2>
          <p class="prompt-card__text">Con tu permiso, usamos Google Analytics para medir las visitas y mejorar el sitio.</p>
          ${inline ? '' : `<a class="prompt-card__privacy" href="${app.escapeHtml(app.url('pages/privacy.html'))}">${IBMty.icon('shield')}Aviso de privacidad</a>`}
        </div>
        <div class="prompt-card__actions">
          <button class="btn-app btn-app--outline" type="button" data-consent-accept>${IBMty.icon('check')}Aceptar</button>
          <button class="btn-app btn-app--outline" type="button" data-consent-reject>${IBMty.icon('close')}Rechazar</button>
        </div>`;
      const choose = (choice) => {
        set(choice);
        if (inline)
          document
            .querySelector('[data-analytics-toggle], .privacy-topics a[href="#cookies"]')
            ?.focus({ preventScroll: true });
      };
      popup.querySelector('[data-consent-accept]').addEventListener('click', () => choose('granted'));
      popup.querySelector('[data-consent-reject]').addEventListener('click', () => choose('denied'));
      if (inline) inline.after(popup);
      else document.body.append(popup);
    }
  });
})((self.IBMty = self.IBMty || {}), document);
