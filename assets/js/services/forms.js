(function (IBMty) {
  'use strict';
  const MESSAGES = {
    valueMissing: 'Este campo es obligatorio.',
    typeMismatch: 'Escribe un correo válido, como nombre@ejemplo.com.',
    tooShort: 'Agrega un poco más de detalle.',
    patternMismatch: 'Revisa el formato.'
  };

  function messageFor(field) {
    if (field.type === 'checkbox' && field.validity.valueMissing) return 'Marca esta casilla para continuar.';
    const key = Object.keys(MESSAGES).find((name) => field.validity[name]);
    return key ? MESSAGES[key] : '';
  }

  function showError(field, message) {
    const error = document.getElementById(
      field
        .getAttribute('aria-describedby')
        ?.split(' ')
        .find((id) => id.endsWith('-error'))
    );
    field.setAttribute('aria-invalid', String(Boolean(message)));
    if (error) error.textContent = message;
  }

  function start(form, app) {
    const status = form.querySelector('[data-form-status]');
    const button = form.querySelector('[type="submit"]');
    const fields = Array.from(form.elements).filter((el) => el.willValidate);
    const oneOf = (form.dataset.formRequireOne || '')
      .split(' ')
      .filter(Boolean)
      .map((name) => form.elements[name]);
    const endpoint = app.config.services.formEndpoints[form.dataset.form];
    if (!app.config.features.forms || !endpoint) {
      const heading = form.querySelector('h3');
      const link = form.closest('#contacto') ? null : document.createElement('a');
      if (link) {
        link.className = 'btn-app btn-app--primary';
        link.href = app.url('pages/about.html#contacto');
        link.innerHTML = IBMty.icon('chat');
        link.append('Cómo contactarnos');
      }
      status.textContent = 'Este formulario no está disponible por ahora.';
      form.replaceChildren(...[heading, status, link].filter(Boolean));
      return;
    }
    form.noValidate = !0;
    const setStatus = (text, state) => {
      status.textContent = text;
      status.dataset.state = state;
      status.scrollIntoView({ block: 'nearest' });
    };
    const errorFor = (field) =>
      messageFor(field) ||
      (field === oneOf[0] && oneOf.every((other) => !other.value.trim())
        ? 'Escribe tu correo o teléfono para que podamos responderte.'
        : '');
    const flagged = (field) => field.getAttribute('aria-invalid') === 'true';
    fields.forEach((field) =>
      field.addEventListener('blur', () => {
        const message = errorFor(field);
        if (message && (flagged(field) || field.value)) showError(field, message);
      })
    );
    form.addEventListener('input', () =>
      fields.filter((field) => flagged(field) && !errorFor(field)).forEach((field) => showError(field, ''))
    );
    form.addEventListener('submit', async (event) => {
      event.preventDefault();
      if (button.disabled) return;
      fields.forEach((field) => showError(field, errorFor(field)));
      const invalid = fields.find((field) => !field.validity.valid || errorFor(field));
      if (invalid) {
        setStatus('Revisa los campos marcados.', 'error');
        invalid.focus();
        return;
      }
      if (!navigator.onLine) {
        setStatus('Tu mensaje no se envió. Inténtalo cuando vuelvas a tener conexión.', 'error');
        return;
      }
      button.disabled = !0;
      form.setAttribute('aria-busy', 'true');
      setStatus('Enviando…', 'pending');
      try {
        const response = await fetch(endpoint, {
          method: 'POST',
          signal: AbortSignal.timeout(20000),
          body: new FormData(form),
          headers: {
            Accept: 'application/json'
          }
        });
        if (!response.ok) throw new Error(String(response.status));
        form.reset();
        setStatus('¡Gracias! Recibimos tu mensaje. Te responderemos pronto.', 'success');
      } catch {
        setStatus('No pudimos enviar tu mensaje. Inténtalo de nuevo o usa otra vía de contacto.', 'error');
      } finally {
        button.disabled = !1;
        form.removeAttribute('aria-busy');
      }
    });
  }
  IBMty.register('service:forms', {
    init(app) {
      document.querySelectorAll('form[data-form]').forEach((form) => start(form, app));
    }
  });
})((self.IBMty = self.IBMty || {}));
