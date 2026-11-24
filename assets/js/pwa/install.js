/*
 * Install guidance: keeps the beforeinstallprompt event (Chromium) so the install card
 * (components/install-offer.js) can offer it. IBMty.install { available, ios, prompt() }; emits install-change.
 */
(function(IBMty) {
    'use strict';
    let deferred = null;
    IBMty.install = {
        get available() {
            return deferred !== null
        },
        // iPhone and iPad have no install prompt: the card explains Add to Home Screen instead.
        get ios() {
            return /iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1)
        },
        async prompt() {
            if (!deferred) return;
            const event = deferred;
            deferred = null;
            IBMty.emit('install-change');
            await event.prompt()
        }
    };
    window.addEventListener('beforeinstallprompt', (event) => {
        event.preventDefault();
        deferred = event;
        IBMty.emit('install-change')
    });
    window.addEventListener('appinstalled', () => {
        deferred = null;
        IBMty.emit('install-change')
    })
})(self.IBMty = self.IBMty || {})