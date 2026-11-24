/*
 * Install offer, web only: the installed app never shows it. It is persistent on purpose, because
 * the point is that people install. While the browser can install the app (Chromium prompt) or on
 * iPhone/iPad (Add to Home Screen steps) it shows the same prompt card as the cookie and push
 * offers on every new visit, once no other prompt card is open. Closing the card hides it for this
 * visit only (sessionStorage); a floating "Instalar app" button then stays on every page until the
 * app is installed.
 */
(function(IBMty, document) {
    'use strict';
    const STRINGS = {
        title: 'Instala IBMty',
        text: 'Ábrela como una app desde tu pantalla de inicio, sin la barra del navegador.',
        ios: '<strong>iPhone y iPad:</strong> en el navegador, toca Compartir y elige “Agregar a inicio”.',
        accept: 'Instalar IBMty',
        gotIt: 'Entendido',
        fab: 'Instalar app',
        notNow: 'Ahora no'
    };
    const ART = `
    <svg class="prompt-card__art" viewBox="0 0 96 96" aria-hidden="true" focusable="false">
      <rect class="art__ring" x="20" y="20" width="56" height="56" rx="12" transform="rotate(45 48 48)" />
      <rect class="prompt-ill__ground" x="25" y="25" width="46" height="46" rx="9" transform="rotate(45 48 48)" />
      <ellipse class="art__shadow" cx="48" cy="79" rx="26" ry="3.5" />
      <rect class="art__shadow" x="33" y="21" width="32" height="56" rx="7" />
      <rect class="art__card" x="31" y="19" width="32" height="56" rx="7" />
      <rect class="art__tint" x="35" y="25" width="24" height="26" rx="4" />
      <rect class="art__brand" x="45.5" y="29" width="3" height="10" rx="1.5" />
      <path class="art__brand" d="M41 38 L47 44.5 L53 38 Z" />
      <rect class="art__brand-deep" x="40" y="46.5" width="14" height="2.6" rx="1.3" />
      <rect class="art__muted" x="36" y="57" width="22" height="3" rx="1.5" />
      <rect class="art__muted" x="36" y="63" width="15" height="3" rx="1.5" />
      <path class="art__warm" d="M75 28 Q75 32 79 32 Q75 32 75 36 Q75 32 71 32 Q75 32 75 28 Z" />
    </svg>`;
    IBMty.register('component:install-offer', {
        init(app) {
            if (document.documentElement.dataset.display === 'standalone') return;
            const KEY = 'ibmty:install-card';
            let card = null;
            let fab = null;
            const dismissed = () => {
                try {
                    return sessionStorage.getItem(KEY) === 'dismissed'
                } catch {
                    return !1
                }
            };
            const setDismissed = (value) => {
                try {
                    if (value) sessionStorage.setItem(KEY, 'dismissed');
                    else sessionStorage.removeItem(KEY)
                } catch {
                    // No session storage: the card simply shows again on the next page.
                }
            };

            function clear() {
                card?.remove();
                fab?.remove();
                card = fab = null
            }

            // The button steps aside while the footer reaches the strip it occupies (the bottom 72px).
            function tuck(button) {
                const footer = document.querySelector('.site-footer');
                if (!footer || !('IntersectionObserver' in window)) return;
                new IntersectionObserver(([entry]) => button.classList.toggle('is-tucked', entry.isIntersecting), {
                    rootMargin: `${72 - window.innerHeight}px 0px 0px 0px`
                }).observe(footer)
            }

            function render() {
                clear();
                const ios = !app.install.available && app.install.ios;
                if (!(app.install.available || ios) || document.querySelector('.prompt-card:not([hidden])')) return;
                if (dismissed()) {
                    fab = document.createElement('button');
                    fab.type = 'button';
                    fab.className = 'float-btn install-fab';
                    fab.innerHTML = `<i class="fa-solid fa-download icon" aria-hidden="true"></i>${STRINGS.fab}`;
                    fab.addEventListener('click', () => {
                        if (ios) {
                            setDismissed(!1);
                            render()
                        } else app.install.prompt()
                    });
                    document.body.append(fab);
                    tuck(fab);
                    return
                }
                card = document.createElement('aside');
                card.className = 'prompt-card prompt-card--dismissible';
                card.dataset.installOffer = '';
                card.setAttribute('aria-labelledby', 'install-offer-title');
                card.innerHTML = `
        <button class="prompt-card__close icon-btn" type="button" data-install-dismiss aria-label="${STRINGS.notNow}"><i class="fa-solid fa-xmark icon" aria-hidden="true"></i></button>
        <div class="prompt-card__body">
          ${ART}
          <div>
            <h2 class="prompt-card__title" id="install-offer-title">${STRINGS.title}</h2>
            <p class="prompt-card__text">${ios ? STRINGS.ios : STRINGS.text}</p>
          </div>
        </div>
        <div class="prompt-card__actions">
          ${ios
            ? `<button class="btn-app btn-app--outline" type="button" data-install-dismiss><i class="fa-solid fa-check icon" aria-hidden="true"></i>${STRINGS.gotIt}</button>`
            : `<button class="btn-app btn-app--primary" type="button" data-install-accept><i class="fa-solid fa-download icon" aria-hidden="true"></i>${STRINGS.accept}</button>`}
        </div>`;
                card.addEventListener('click', (event) => {
                    if (event.target.closest('[data-install-dismiss]')) {
                        setDismissed(!0);
                        render()
                    } else if (event.target.closest('[data-install-accept]')) {
                        clear();
                        app.install.prompt()
                    }
                });
                document.body.append(card)
            }
            document.addEventListener('keydown', (event) => {
                if (event.key === 'Escape' && card) {
                    setDismissed(!0);
                    render()
                }
            });
            app.on('install-change', render);
            app.on('consent-change', render);
            render()
        }
    })
})(self.IBMty = self.IBMty || {}, document)
