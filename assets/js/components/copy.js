(function (IBMty) {
  'use strict';
  async function write(text) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      return false;
    }
  }

  IBMty.register('component:copy', {
    init() {
      const reset = document.querySelector('[data-copy-reset]');
      let revision = 0;
      let dismissLast;
      reset?.addEventListener('change', () => revision++);
      document.querySelectorAll('[data-copy]').forEach((button) => {
        const label = button.querySelector('[data-copy-label]');
        const status = document.createElement('p');
        status.className = 'visually-hidden';
        status.setAttribute('role', 'status');
        button.after(status);
        let timer;

        function restoreLabel() {
          button.classList.remove('is-copied');
          label.textContent = 'Copiar';
        }

        function clearFeedback() {
          clearTimeout(timer);
          restoreLabel();
          status.className = 'visually-hidden';
          status.textContent = '';
        }

        reset?.addEventListener('change', () => {
          clearFeedback();
          delete button.dataset.copied;
        });
        button.addEventListener('click', async () => {
          const request = ++revision;
          dismissLast?.();
          dismissLast = clearFeedback;
          const value = button.dataset.copy;
          const clean = button.hasAttribute('data-copy-holder')
            ? value
                .normalize('NFD')
                .replace(/[\u0300-\u036f]/g, '')
                .replace(/[^a-zA-Z0-9 ]/g, '')
                .replace(/\s+/g, ' ')
                .trim()
            : value.replace(/[^0-9]/g, '');
          const ok = clean && (await write(clean));
          if (request !== revision) return;
          if (!ok) {
            status.className = 'copy-feedback';
            status.textContent = 'No se pudo copiar. Selecciona el texto y cópialo.';
            return;
          }
          const name = button.dataset.copyName || 'Texto';
          status.textContent = `Copiado: ${name}.`;
          button.classList.add('is-copied');
          button.dataset.copied = '';
          label.textContent = 'Copiado';
          timer = setTimeout(restoreLabel, 2000);
        });
      });
    }
  });
})((self.IBMty = self.IBMty || {}));
