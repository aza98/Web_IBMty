(function (IBMty, document) {
  'use strict';
  const THEMES = [
    ['light', 'Claro', IBMty.icon('sun')],
    ['dark', 'Oscuro', IBMty.icon('moon')],
    ['auto', 'Auto', IBMty.icon('device')]
  ];
  const LANGUAGES = [
    ['es', 'Español'],
    ['en', 'English']
  ];
  const segmented = (id, icon, label, options) => `
    <p class="settings-field__label" id="${id}">${icon}${label}</p>
    <div class="segmented" role="radiogroup" aria-labelledby="${id}">${options}</div>`;
  const check = IBMty.icon('check');
  const appearance = (prefix) => {
    const options = THEMES.map(
      ([value, name, icon]) => `
        <button class="segmented__option" type="button" role="radio" aria-checked="false" data-theme-option="${value}"${value === 'auto' ? ` aria-describedby="${prefix}-auto-note"` : ''}>
          <span class="segmented__swatch" aria-hidden="true">${prefix === 'page' ? '' : icon}</span>${name}${check}</button>`
    ).join('');
    return `${segmented(`${prefix}-appearance`, IBMty.icon('auto'), 'Aspecto', options)}
        <p class="settings-panel__note" id="${prefix}-auto-note"><strong>Auto</strong> usa el tema de tu dispositivo.</p>`;
  };
  const language = (prefix) =>
    segmented(
      `${prefix}-language`,
      IBMty.icon('language'),
      'Idioma',
      LANGUAGES.map(
        ([code, name]) =>
          `<button class="segmented__option" type="button" role="radio" aria-checked="false" data-language-option="${code}" lang="${code}">${prefix === 'page' ? name + check : check + name}</button>`
      ).join('')
    );

  function bindRadios(root, name, changed, current, choose) {
    const options = [...root.querySelectorAll(`[data-${name}-option]`)];
    const value = (option) => option.getAttribute(`data-${name}-option`);
    const sync = () =>
      options.forEach((option) => {
        const selected = value(option) === current();
        option.setAttribute('aria-checked', String(selected));
        option.tabIndex = selected ? 0 : -1;
      });
    options.forEach((option, index) => {
      option.addEventListener('click', () => choose(value(option)));
      option.addEventListener('keydown', (event) => {
        const direction = {
          ArrowRight: 1,
          ArrowDown: 1,
          ArrowLeft: -1,
          ArrowUp: -1
        }[event.key];
        if (!direction) return;
        event.preventDefault();
        const next = options[(index + direction + options.length) % options.length];
        next.click();
        next.focus();
      });
    });
    IBMty.on(changed, sync);
    sync();
  }
  const bindLanguage = (app, root) =>
    bindRadios(root, 'language', 'language-change', () => app.i18n.lang, app.i18n.set);
  const bindAppearance = (app, root) => bindRadios(root, 'theme', 'theme-change', () => app.theme.mode, app.theme.set);
  const pushRow = (prefix) => `
    <label class="settings-switch">
      <span class="settings-row__label">${IBMty.icon('bell')}Avisos de la iglesia</span>
      <input type="checkbox" role="switch" data-push-toggle aria-describedby="${prefix}-push-status" disabled>
      <span class="settings-switch__track" aria-hidden="true"></span>
    </label>`;
  const pushNote = (prefix) =>
    `<p class="settings-panel__note" id="${prefix}-push-status" data-push-status role="status">Comprobando…</p>`;

  function bindPush(root) {
    const toggle = root.querySelector('[data-push-toggle]');
    const note = root.querySelector('[data-push-status]');
    if (!toggle || !note || !IBMty.push) return () => {};
    const retry = document.createElement('button');
    retry.type = 'button';
    retry.className = 'btn-app btn-app--outline';
    retry.dataset.pushRetry = '';
    retry.innerHTML = IBMty.icon('refresh');
    retry.append('Volver a comprobar');
    retry.setAttribute('aria-describedby', note.id);
    retry.hidden = !0;
    note.after(retry);
    let checked = !1;
    const render = (state) => {
      const busy = state === 'enabling' || state === 'disabling';
      const retryFocused = document.activeElement === retry;
      if (!busy) checked = state === 'on';
      toggle.checked = checked;
      toggle.disabled = state !== 'on' && state !== 'off';
      note.textContent =
        state === 'unavailable' && root.classList.contains('settings-panel')
          ? 'Aún no están disponibles.'
          : IBMty.push.messages[state];
      retry.hidden = state !== 'error';
      retry.disabled = busy;
      if (retryFocused && retry.hidden) {
        if (!toggle.disabled) toggle.focus();
        else {
          note.tabIndex = -1;
          note.focus();
        }
      }
    };
    IBMty.on('push-change', ({ detail }) => render(detail));
    toggle.addEventListener('change', () => {
      const turningOn = toggle.checked;
      toggle.checked = checked;
      toggle.disabled = !0;
      (turningOn ? IBMty.push.enable() : IBMty.push.disable()).catch(() => {});
    });
    const load = () => {
      retry.disabled = !0;
      return IBMty.push.state().catch(() => {});
    };
    retry.addEventListener('click', load);
    return load;
  }
  IBMty.register('component:settings-panel', {
    init(app) {
      const inline = document.querySelector('[data-appearance]');
      if (inline) {
        inline.innerHTML = appearance('page');
        bindAppearance(app, inline);
      }
      const inlineLanguage = document.querySelector('[data-language]');
      if (inlineLanguage) {
        inlineLanguage.innerHTML = language('page');
        bindLanguage(app, inlineLanguage);
      }
      const pagePush = document.querySelector('[data-push]');
      if (pagePush && IBMty.push) {
        const section = pagePush.closest('section');
        pagePush.hidden = !1;
        section.querySelector('[data-push-status]').hidden = !1;
        bindPush(section)();
      }
      const toggles = document.querySelectorAll('[data-settings-toggle]');
      if (!toggles.length || app.installed) return;
      const panel = document.createElement('div');
      panel.className = 'settings-panel';
      panel.id = 'settings-panel';
      panel.setAttribute('role', 'dialog');
      panel.setAttribute('aria-labelledby', 'settings-panel-title');
      panel.innerHTML = `
        <div class="settings-panel__head">
          <h2 class="settings-panel__title" id="settings-panel-title">${IBMty.icon('control')}Ajustes</h2>
          <button class="settings-panel__close icon-btn" type="button" aria-label="Cerrar ajustes">${IBMty.icon('close')}</button>
        </div>
        <div class="settings-field settings-panel__themes">${appearance('settings')}</div>
        <div class="settings-field settings-panel__languages">${language('settings')}</div>
        ${IBMty.push ? pushRow('settings') + pushNote('settings') : ''}
        ${
          app.analytics?.enabled && app.consent
            ? `
        <label class="settings-switch" hidden>
          <span class="settings-row__label">${IBMty.icon('stats')}Estadísticas de uso</span>
          <input type="checkbox" role="switch" data-panel-analytics aria-describedby="settings-analytics-note">
          <span class="settings-switch__track" aria-hidden="true"></span>
        </label>
        <p class="settings-panel__note" id="settings-analytics-note" hidden>Con tu permiso, Google Analytics mide qué páginas visitas.</p>`
            : ''
        }
        ${app.page === 'privacy' ? '<div data-install-inline></div>' : ''}`;
      document.body.append(panel);
      bindAppearance(app, panel);
      bindLanguage(app, panel);
      const loadPush = bindPush(panel);

      const analytics = panel.querySelector('[data-panel-analytics]');
      if (analytics) {
        const sync = () => {
          const choice = app.storage.get(app.storage.KEYS.consent);
          analytics.closest('label').hidden = !choice;
          panel.querySelector('#settings-analytics-note').hidden = !choice;
          analytics.checked = choice === 'granted';
        };
        analytics.addEventListener('change', () => app.consent.set(analytics.checked ? 'granted' : 'denied'));
        app.on('consent-change', sync);
        sync();
      }

      const closeButton = panel.querySelector('.settings-panel__close');
      const opened = (open) => {
        toggles.forEach((toggle) => toggle.setAttribute('aria-expanded', String(open)));
        if (!open) return;
        loadPush();
        panel.scrollTop = 0;
        closeButton.focus({ preventScroll: !0 });
      };
      if ('popover' in HTMLElement.prototype) {
        panel.popover = 'auto';
        toggles.forEach((toggle) => {
          toggle.popoverTargetElement = panel;
        });
        panel.addEventListener('toggle', (event) => opened(event.newState === 'open'));
        closeButton.addEventListener('click', () => {
          panel.hidePopover();
          toggles[0].focus();
        });
      } else {
        panel.hidden = !0;
        const setOpen = (open) => {
          panel.hidden = !open;
          opened(open);
        };
        const close = () => {
          setOpen(!1);
          toggles[0].focus();
        };
        toggles.forEach((toggle) => toggle.addEventListener('click', () => setOpen(panel.hidden)));
        closeButton.addEventListener('click', close);
        document.addEventListener('keydown', (event) => {
          if (event.key === 'Escape' && !panel.hidden) close();
        });
        document.addEventListener('click', (event) => {
          if (
            !panel.hidden &&
            !panel.contains(event.target) &&
            ![...toggles].some((toggle) => toggle.contains(event.target))
          )
            setOpen(!1);
        });
      }
    }
  });
})((self.IBMty = self.IBMty || {}), document);
