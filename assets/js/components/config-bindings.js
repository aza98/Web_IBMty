(function (IBMty) {
  'use strict';
  const read = (config, path) => path.split('.').reduce((value, key) => value?.[key], config) || '';
  const drafts = {
    giving: { lines: ['👋 Hola, hice una transferencia a IBMty. ¿Me ayudan a identificar mi ofrenda?'] },
    arco: {
      subject: 'Solicitud de derechos ARCO',
      lines: [
        'Nombre y apellidos:',
        'Domicilio o medio para recibir notificaciones:',
        'Datos personales a los que se refiere mi solicitud (no se requieren para el derecho de acceso):',
        'Derecho que deseo ejercer (acceso, rectificación, cancelación u oposición) y descripción de mi solicitud:',
        '',
        'Adjunto copia de una identificación oficial.'
      ]
    }
  };
  const formats = {
    tel: (value) => `tel:${value.replace(/[^\d+]/g, '')}`,
    mailto: (value) => `mailto:${value}`,
    whatsapp: (value) => `https://wa.me/${value.replace(/\D/g, '')}`,
    href: (value) => value
  };
  IBMty.register('component:config-bindings', {
    init(app) {
      const translate = (text) => app.i18n.translate(text) || text;
      document.querySelectorAll('[data-config-pending]').forEach((el) => {
        el.hidden = Boolean(read(app.config, el.dataset.configPending));
      });
      document.querySelectorAll('[data-config]').forEach((el) => {
        const value = read(app.config, el.dataset.config);
        const as = el.dataset.configAs || 'text';
        if (as === 'text') {
          if (value) el.textContent = value;
        } else if (as === 'src') {
          if (value) el.src = value;
          el.hidden = !value;
        } else if (value) {
          const href = formats[as](value);
          if (as === 'whatsapp') {
            el.target = '_blank';
            el.rel = 'noopener';
          }
          const draft = drafts[el.dataset.configDraft];
          if (draft) {
            const localize = () => {
              const message = draft.lines.map(translate).join('\n');
              const query =
                as === 'whatsapp' ? { text: message } : { subject: translate(draft.subject), body: message };
              const params = Object.entries(query)
                .map(([key, text]) => `${key}=${encodeURIComponent(text)}`)
                .join('&');
              el.href = `${href}?${params}`;
            };
            localize();
            app.on('language-change', localize);
          } else el.href = href;
          el.removeAttribute('aria-disabled');
        } else {
          el.removeAttribute('href');
          el.setAttribute('aria-disabled', 'true');
          (el.parentElement?.matches('li') ? el.parentElement : el).hidden = !0;
        }
      });
    }
  });
})((self.IBMty = self.IBMty || {}));
