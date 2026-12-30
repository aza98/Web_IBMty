(function (IBMty, document) {
  'use strict';
  const MESSAGE = '👋 Hola, ¿me ayudan con una duda sobre IBMty?';
  const number = () => String((IBMty.config && IBMty.config.church.whatsapp) || '').replace(/\D/g, '');
  let button;
  const wanted = () => !(IBMty.installed && IBMty.storage.get(IBMty.storage.KEYS.whatsappButton) === 'hidden');

  function render() {
    if (button) button.hidden = !wanted();
  }
  IBMty.whatsapp = {
    available: () => Boolean(number()),
    visible: wanted,
    set(visible) {
      IBMty.storage.set(IBMty.storage.KEYS.whatsappButton, visible ? 'shown' : 'hidden');
      render();
    }
  };
  IBMty.register('component:whatsapp', {
    init(app) {
      if (!number()) return;
      button = document.createElement('a');
      button.className = 'float-btn whatsapp-fab';
      const localize = () => {
        const message = app.i18n.translate(MESSAGE) || MESSAGE;
        button.href = `https://wa.me/${number()}?text=${encodeURIComponent(message)}`;
      };
      localize();
      app.on('language-change', localize);
      button.target = '_blank';
      button.rel = 'noopener';
      button.title = 'Escribir por WhatsApp';
      button.setAttribute('aria-label', button.title);
      button.innerHTML = IBMty.icon('whatsapp');
      document.body.append(button);
      render();
    }
  });
})((self.IBMty = self.IBMty || {}), document);
