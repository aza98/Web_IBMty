(function (IBMty) {
  'use strict';
  const clean = (el) => (el ? el.textContent.replace(/\s+/g, ' ').trim() : '');
  IBMty.shareActions = (app, image, links = [], text = '') => {
    const e = app.escapeHtml;
    const actions = links.map(({ icon, label, url }) => {
      const glyph = app.icon(icon);
      let caption = '';
      if (icon === 'external') caption = label === 'Página de RIBBI' ? 'RIBBI' : e(label);
      if (icon === 'download') caption = label === 'Descargar fotos' ? 'Fotos' : e(label);
      const content = icon === 'external' ? caption + glyph : glyph + caption;
      return `<a class="btn-app btn-app--outline ${caption ? 'btn-app--compact' : 'btn-app--icon'}" href="${e(/^https:\/\//i.test(url) ? url : '#')}" target="_blank" rel="noopener" aria-label="${e(label)}" title="${e(label)}">${content}</a>`;
    });
    return `
          <div class="slide-card__actions">
            <button class="btn-app btn-app--outline btn-app--compact" type="button" aria-label="Compartir" title="Compartir" data-share-item=""${text ? ` data-share-text="${e(text)}"` : ''} data-share-image="${e(app.root + image)}" hidden="">${IBMty.icon('share')}<span>Compartir</span></button>${actions.join('')}
          </div>`;
  };

  function picture(button) {
    if (!button.dataset.shareImage || !navigator.canShare) return Promise.resolve(null);
    button.picture ||= fetch(button.dataset.shareImage)
      .then((response) => response.blob())
      .then((blob) => {
        const file = new File([blob], button.dataset.shareImage.split('/').pop(), {
          type: blob.type
        });
        return navigator.canShare({
          files: [file]
        })
          ? file
          : null;
      })
      .catch(() => null);
    return button.picture;
  }

  function payload(button, app) {
    const translated = (text) => app.i18n?.translate(text) || text;
    if (button.hasAttribute('data-share'))
      return {
        title: translated(app.config.church.name),
        text: translated('📍 ¿Vienes conmigo este domingo a la Iglesia Bautista de Monterrey? Te paso la ubicación.'),
        url: app.config.church.directionsUrl || app.i18n.shareUrl('#ubicacion')
      };
    if (button.hasAttribute('data-share-live')) {
      const title = translated('Transmisión en vivo · Iglesia Bautista de Monterrey');
      const invite = translated(
        '📺 ¿Vemos juntos el servicio de IBMty? Los domingos a las 11:00 a. m., hora de Monterrey.'
      );
      return { title, text: invite, url: button.dataset.shareUrl };
    }
    const scope = button.closest('[data-share-scope]');
    const data = button.dataset;
    const title = data.shareTitle
      ? translated(data.shareTitle)
      : clean(scope && scope.querySelector('h2, h3')) || document.title;
    const parts = scope ? Array.from(scope.querySelectorAll('[data-share-part]')) : [];
    const schedule = parts
      .filter((part) => part.dataset.sharePrefix)
      .map((part) => `${part.dataset.sharePrefix} ${clean(part)}`)
      .join(' · ');
    const lines = data.shareText ? [translated(data.shareText), schedule] : [title, ...parts.map(clean)];
    const text = lines.filter(Boolean).join('\n');
    const url = new URL(data.shareUrl || location.href, location.href);
    if (!data.shareUrl) url.hash = scope ? scope.id : '';
    return {
      title,
      text,
      url: app.i18n.shareUrl(url)
    };
  }

  function notify(app, button, text) {
    const status = document.getElementById(button.dataset.shareStatus);
    if (status) {
      status.textContent = text;
      return;
    }
    if (!app.notices) return;
    app.notices.show({
      id: 'share',
      text,
      dismissLabel: 'Cerrar'
    });
  }
  IBMty.register('component:share', {
    init(app) {
      const BUTTONS = '[data-share-item], [data-share]';
      document.querySelectorAll(BUTTONS).forEach((button) => {
        const card = button.closest('[data-share-scope]');
        const heading = card?.querySelector('h3');
        if (heading) {
          heading.id = heading.id || `${card.id}-title`;
          card.querySelectorAll('.slide-card__actions > *').forEach((action) => {
            action.setAttribute('aria-describedby', heading.id);
          });
        }
        button.hidden = !1;
      });
      const target = (event) => event.target.closest?.(BUTTONS);
      ['pointerover', 'touchstart', 'focusin'].forEach((type) =>
        document.addEventListener(
          type,
          (event) => {
            const button = target(event);
            if (button) picture(button);
          },
          {
            passive: !0
          }
        )
      );
      document.addEventListener('click', async (event) => {
        const button = target(event);
        if (!button) return;
        const data = payload(button, app);
        const message = `${data.text}\n${data.url}`;
        try {
          if (navigator.share) {
            const file = await Promise.race([picture(button), new Promise((resolve) => setTimeout(resolve, 3000))]);
            await navigator.share(
              file
                ? {
                    ...data,
                    files: [file]
                  }
                : data
            );
            return;
          }
          await navigator.clipboard.writeText(message);
          notify(app, button, 'Mensaje y enlace copiados.');
        } catch (error) {
          if (error.name === 'AbortError') return;
          const notice = app.notices.show({
            id: 'share',
            text: 'No pudimos compartirlo. Copia el mensaje y el enlace.',
            dismissLabel: 'Cerrar',
            onDismiss: () => button.focus()
          });
          const field = document.createElement('textarea');
          field.className = 'field__input';
          field.readOnly = !0;
          field.setAttribute('aria-label', 'Mensaje y enlace para compartir');
          field.value = message;
          notice.append(field);
          field.focus();
          field.select();
        }
      });
    }
  });
})((self.IBMty = self.IBMty || {}));
