(function (SW, workbox) {
  'use strict';
  workbox.core.clientsClaim();
  const canActivate = (active) =>
    new Promise((resolve) => {
      const channel = new MessageChannel();
      const finish = (activate) => {
        clearTimeout(timer);
        channel.port1.close();
        resolve(activate);
      };
      const timer = setTimeout(() => finish(!1), 3000);
      channel.port1.onmessage = ({ data }) => {
        finish(
          typeof data === 'string' ||
            (active.scriptURL !== self.location.href &&
              data &&
              data.type === 'VERSION' &&
              data.version === SW.config.version)
        );
      };
      try {
        active.postMessage(
          {
            type: 'GET_VERSION'
          },
          [channel.port2]
        );
      } catch {
        finish(!1);
      }
    });
  self.addEventListener('install', (event) => {
    const active = self.registration.active;
    if (!active) return;
    event.waitUntil(canActivate(active).then((activate) => activate && self.skipWaiting()));
  });
  self.addEventListener('message', (event) => {
    const type = event.data && event.data.type;
    if (type === 'SKIP_WAITING') {
      self.skipWaiting();
    } else if (type === 'GET_VERSION') {
      const reply = {
        type: 'VERSION',
        version: SW.config.version
      };
      (event.ports[0] || event.source).postMessage(reply);
    }
  });
})(self.IBMtySW, self.workbox);
