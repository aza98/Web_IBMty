/*
 * Settings panel opened from the navbar gear ([data-settings-toggle]): Preferencias only, as a small
 * dropdown - appearance (light, dark or automatic, through IBMty.theme), language (IBMty.i18n) and
 * church notices (IBMty.push, services/push.js). Installation is the install card
 * (components/install-offer.js), web only.
 * The panel is built here so its markup lives in one place. It is a popover (top layer; Escape,
 * the back gesture and a tap outside close it); browsers without popover get the same behavior
 * from the listeners at the end.
 * The installed app hides the navbar, so the Ajustes page (app/settings.html) mounts
 * the same appearance and language controls inline in [data-appearance] and [data-language],
 * and binds its own [data-push] row with the same bindPush().
 */
(function(IBMty, document) {
    'use strict';
    const CLOSE = '<i class="fa-solid fa-xmark icon" aria-hidden="true"></i>';
    const THEMES = [
        ['light', 'Claro'],
        ['dark', 'Oscuro'],
        ['auto', 'Auto']
    ];
    const LANGUAGES = [
        ['es', 'Español'],
        ['en', 'English']
    ];
    const segmented = (id, label, options) => `
    <p class="settings-field__label" id="${id}">${label}</p>
    <div class="segmented" role="radiogroup" aria-labelledby="${id}">${options}</div>`;
    const appearance = (prefix) => segmented(`${prefix}-appearance`, 'Aspecto', THEMES.map(([value, name]) => `<button class="segmented__option" type="button" role="radio" aria-checked="false" data-theme-option="${value}"><span class="segmented__swatch segmented__swatch--${value}" aria-hidden="true"></span>${name}</button>`).join(''));
    const autoNote = (prefix) => `<p class="settings-panel__note" id="${prefix}-auto-note">Automático sigue el aspecto claro u oscuro de tu dispositivo.</p>`;
    const language = (prefix) => segmented(`${prefix}-language`, 'Idioma', LANGUAGES.map(([code, name]) => `<button class="segmented__option" type="button" role="radio" aria-checked="false" data-language-option="${code}" lang="${code}">${name}</button>`).join(''));

    function bindRadioKeys(options) {
        options.forEach((option, index) => option.addEventListener('keydown', (event) => {
            const direction = {
                ArrowRight: 1,
                ArrowDown: 1,
                ArrowLeft: -1,
                ArrowUp: -1
            } [event.key];
            if (!direction) return;
            event.preventDefault();
            const next = options[(index + direction + options.length) % options.length];
            next.click();
            next.focus()
        }))
    }

    function bindLanguage(app, root) {
        const options = root.querySelectorAll('[data-language-option]');
        const sync = () => options.forEach((option) => {
            const selected = option.dataset.languageOption === app.i18n.lang;
            option.setAttribute('aria-checked', String(selected));
            option.tabIndex = selected ? 0 : -1
        });
        bindRadioKeys(options);
        options.forEach((option) => option.addEventListener('click', () => app.i18n.set(option.dataset.languageOption)));
        app.on('language-change', sync);
        sync()
    }
    const pushRow = (prefix) => `
    <label class="settings-switch settings-switch--first">
      <span class="settings-row__label"><span class="settings-icon" aria-hidden="true"><i class="fa-solid fa-bell icon"></i></span>Avisos de la iglesia</span>
      <input type="checkbox" role="switch" data-push-toggle aria-describedby="${prefix}-push-status" disabled>
      <span class="settings-switch__track" aria-hidden="true"></span>
    </label>`;
    const pushNote = (prefix) => `<p class="settings-panel__note" id="${prefix}-push-status" data-push-status role="status">Comprobando…</p>`;

    function bindPush(root) {
        const toggle = root.querySelector('[data-push-toggle]');
        const note = root.querySelector('[data-push-status]');
        if (!toggle || !note || !IBMty.push) return () => {};
        const retry = document.createElement('button');
        retry.type = 'button';
        retry.className = 'btn-app btn-app--outline';
        retry.dataset.pushRetry = '';
        retry.textContent = 'Volver a comprobar';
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
            note.textContent = IBMty.push.messages[state];
            retry.hidden = state !== 'error';
            retry.disabled = busy;
            if (retryFocused && retry.hidden) {
                if (!toggle.disabled) toggle.focus();
                else {
                    note.tabIndex = -1;
                    note.focus()
                }
            }
        };
        IBMty.on('push-change', ({
            detail
        }) => render(detail));
        toggle.addEventListener('change', () => {
            const turningOn = toggle.checked;
            toggle.checked = checked;
            toggle.disabled = !0;
            (turningOn ? IBMty.push.enable() : IBMty.push.disable()).catch(() => {})
        });
        const load = () => {
            retry.disabled = !0;
            return IBMty.push.state().catch(() => {})
        };
        retry.addEventListener('click', load);
        return load
    }

    function bindAppearance(app, root) {
        const options = root.querySelectorAll('[data-theme-option]');
        const sync = () => {
            const choice = app.theme.mode === 'auto' ? 'auto' : app.theme.resolved;
            options.forEach((option) => {
                const selected = option.dataset.themeOption === choice;
                option.setAttribute('aria-checked', String(selected));
                option.tabIndex = selected ? 0 : -1
            })
        };
        bindRadioKeys(options);
        options.forEach((option) => option.addEventListener('click', () => app.theme.set(option.dataset.themeOption)));
        app.on('theme-change', sync);
        sync()
    }
    IBMty.register('component:settings-panel', {
        init(app) {
            const inline = document.querySelector('[data-appearance]');
            if (inline) {
                inline.innerHTML = appearance('page');
                bindAppearance(app, inline)
            }
            const inlineLanguage = document.querySelector('[data-language]');
            if (inlineLanguage) {
                inlineLanguage.innerHTML = language('page');
                bindLanguage(app, inlineLanguage)
            }
            const pagePush = document.querySelector('[data-push]');
            if (pagePush && IBMty.push) {
                const section = pagePush.closest('section');
                pagePush.hidden = !1;
                section.querySelector('[data-push-status]').hidden = !1;
                bindPush(section)()
            }
            const toggles = document.querySelectorAll('[data-settings-toggle]');
            if (!toggles.length) return;
            const panel = document.createElement('div');
            panel.className = 'settings-panel';
            panel.id = 'settings-panel';
            panel.setAttribute('role', 'dialog');
            panel.setAttribute('aria-labelledby', 'settings-panel-title');
            panel.tabIndex = -1;
            panel.innerHTML = `
        <header class="settings-panel__head">
          <h2 class="settings-panel__title" id="settings-panel-title">Preferencias</h2>
          <button class="settings-panel__close icon-btn" type="button" aria-label="Cerrar ajustes">${CLOSE}</button>
        </header>
        <div class="settings-panel__card">
          <div class="settings-field">${appearance('settings')}</div>
          <div class="settings-field">${language('settings')}</div>${IBMty.push ? `
          <div data-panel-push>${pushRow('settings')}</div>` : ''}
        </div>
        ${autoNote('settings')}${IBMty.push ? pushNote('settings') : ''}`;
            document.body.append(panel);
            bindAppearance(app, panel);
            bindLanguage(app, panel);
            const loadPush = bindPush(panel);

            const closeButton = panel.querySelector('.settings-panel__close');
            const opened = (open) => {
                toggles.forEach((toggle) => toggle.setAttribute('aria-expanded', String(open)));
                if (!open) return;
                loadPush();
                panel.focus()
            };
            if ('popover' in HTMLElement.prototype) {
                panel.popover = 'auto';
                toggles.forEach((toggle) => {
                    toggle.popoverTargetElement = panel
                });
                panel.addEventListener('toggle', (event) => opened(event.newState === 'open'));
                closeButton.addEventListener('click', () => {
                    panel.hidePopover();
                    toggles[0].focus()
                })
            } else {
                panel.hidden = !0;
                const setOpen = (open) => {
                    panel.hidden = !open;
                    opened(open)
                };
                const close = () => {
                    setOpen(!1);
                    toggles[0].focus()
                };
                toggles.forEach((toggle) => toggle.addEventListener('click', () => setOpen(panel.hidden)));
                closeButton.addEventListener('click', close);
                document.addEventListener('keydown', (event) => {
                    if (event.key === 'Escape' && !panel.hidden) close();
                });
                document.addEventListener('click', (event) => {
                    if (!panel.hidden && !panel.contains(event.target) && ![...toggles].some((toggle) => toggle.contains(event.target))) setOpen(!1);
                })
            }
        }
    })
})(self.IBMty = self.IBMty || {}, document)