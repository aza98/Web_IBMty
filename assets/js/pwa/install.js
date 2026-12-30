(function (IBMty) {
  'use strict';
  let deferred = null;
  IBMty.install = {
    get available() {
      return deferred !== null;
    },
    async prompt() {
      if (!deferred) return;
      const event = deferred;
      deferred = null;
      IBMty.emit('install-change');
      await event.prompt();
    }
  };
  window.addEventListener('beforeinstallprompt', (event) => {
    event.preventDefault();
    deferred = event;
    IBMty.emit('install-change');
  });
  window.addEventListener('appinstalled', () => {
    deferred = null;
    IBMty.emit('install-change');
  });
})((self.IBMty = self.IBMty || {}));
