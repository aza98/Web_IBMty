(function (IBMty) {
  'use strict';
  const SDK = 'https://cdn.onesignal.com/sdks/web/v16/OneSignalSDK.page.js';
  const TIMEOUT = 8000;
  const MESSAGES = Object.freeze({
    unsupported: 'Este navegador no admite avisos. Actualízalo o usa otro.',
    'install-required':
      'En iPhone o iPad, agrega IBMty a la pantalla de inicio y ábrela desde ahí para activar los avisos. Necesitas iOS 16.4 o posterior.',
    unavailable: 'Los avisos aún no están disponibles.',
    denied: 'Avisos bloqueados. Revisa los permisos del sitio en el navegador o los de IBMty en tu dispositivo.',
    error:
      'No pudimos confirmar si recibes avisos. Revisa tu conexión e inténtalo de nuevo. Si el problema continúa, recarga la página.',
    enabling: 'Activando…',
    disabling: 'Desactivando…',
    off: 'Activa los avisos en cada navegador o app donde quieras recibirlos.',
    on: 'Avisos activos en este navegador o app.'
  });
  const supported = () => 'serviceWorker' in navigator && 'PushManager' in window && 'Notification' in window;

  function bounded(promise) {
    return new Promise((resolve, reject) => {
      const timer = setTimeout(() => reject(new Error('Push request timed out')), TIMEOUT);
      Promise.resolve(promise)
        .then(resolve, reject)
        .finally(() => clearTimeout(timer));
    });
  }
  function askPermission() {
    const request = Notification.requestPermission();
    return new Promise((resolve) => {
      const started = Date.now();
      let timer;
      const finish = () => {
        clearTimeout(timer);
        resolve();
      };
      const poll = () => {
        if (Notification.permission !== 'default' || Date.now() - started > 60000) finish();
        else timer = setTimeout(poll, 400);
      };
      timer = setTimeout(poll, 400);
      Promise.resolve(request).then(finish, finish);
    });
  }
  IBMty.register('service:push', {
    init(app) {
      const appId = app.config.services.oneSignalAppId;
      const configured = app.config.features.push && appId;
      let download = null;
      let initialization = null;
      let client = null;
      let operation = null;
      let mutation = null;
      let observed = !1;
      let revision = 0;
      let current = 'unavailable';
      const publish = (next) => {
        current = next;
        app.emit('push-change', next);
        return next;
      };
      const blocked = () => {
        if (!configured) return 'unavailable';
        if (app.ios && !app.installed) return 'install-required';
        if (!supported() || !app.config.features.serviceWorker || !window.isSecureContext) return 'unsupported';
        return Notification.permission === 'denied' ? 'denied' : null;
      };

      function load() {
        if (download) return download;
        window.OneSignalDeferred = window.OneSignalDeferred || [];
        download = new Promise((resolve, reject) => {
          const script = document.createElement('script');
          const fail = () => {
            clearTimeout(timer);
            script.onload = script.onerror = null;
            script.remove();
            download = null;
            reject(new Error('OneSignal SDK unavailable'));
          };
          const timer = setTimeout(fail, TIMEOUT);
          script.defer = !0;
          script.src = SDK;
          script.onerror = fail;
          script.onload = () => {
            clearTimeout(timer);
            window.OneSignalDeferred.push(resolve);
          };
          document.head.append(script);
        });
        return download;
      }
      async function sdk() {
        const OneSignal = await bounded(load());
        if (!initialization) {
          initialization = Promise.resolve()
            .then(() =>
              OneSignal.init({
                appId,
                serviceWorkerPath: new URL(app.url('sw.js')).pathname.slice(1),
                serviceWorkerParam: {
                  scope: new URL(app.url('./')).pathname
                },
                notifyButton: {
                  enable: !1
                },
                promptOptions: {
                  slidedown: {
                    prompts: [
                      {
                        type: 'push',
                        autoPrompt: !1
                      }
                    ]
                  }
                }
              })
            )
            .then(() => {
              client = OneSignal;
              OneSignal.Notifications.addEventListener('permissionChange', refresh);
              OneSignal.User.PushSubscription.addEventListener('change', refresh);
              refresh();
              return OneSignal;
            });
        }
        return bounded(initialization);
      }

      function snapshot(OneSignal) {
        const stop = blocked();
        if (stop) return stop;
        if (!OneSignal.Notifications.isPushSupported()) return 'unsupported';
        if (!OneSignal.Notifications.permission) return 'off';
        const subscription = OneSignal.User.PushSubscription;
        if (!subscription.optedIn) return 'off';
        return subscription.id && subscription.token ? 'on' : 'error';
      }
      async function read() {
        const stop = blocked();
        if (stop) return stop;
        if (Notification.permission === 'default') return 'off';
        return snapshot(client || (await sdk()));
      }
      async function state() {
        observed = !0;
        if (operation) return operation;
        if (mutation) return publish('error');
        const request = ++revision;
        let next;
        try {
          next = await read();
        } catch {
          next = blocked() || 'error';
        }
        return request === revision ? publish(next) : current;
      }

      function refresh() {
        if (observed && !operation) state();
      }

      function change(enabled) {
        observed = !0;
        if (operation) return operation;
        if (mutation) return Promise.resolve(publish('error'));
        const stop = blocked();
        if (stop) return Promise.resolve(publish(stop));
        ++revision;
        publish(enabled ? 'enabling' : 'disabling');
        const action = (async () => {
          if (enabled && Notification.permission === 'default') await askPermission();
          if (Notification.permission !== 'granted') return blocked() || 'off';
          const OneSignal = await sdk();
          if (!OneSignal.Notifications.isPushSupported()) return 'unsupported';
          mutation = Promise.resolve(
            enabled ? OneSignal.User.PushSubscription.optIn() : OneSignal.User.PushSubscription.optOut()
          );
          const settle = () => {
            mutation = null;
            refresh();
          };
          mutation.then(settle, settle);
          await bounded(mutation);
          return snapshot(OneSignal);
        })();
        operation = action.then(
          (next) => {
            operation = null;
            return publish(next);
          },
          () => {
            operation = null;
            return publish(blocked() || 'error');
          }
        );
        return operation;
      }
      window.addEventListener('focus', refresh);
      window.addEventListener('pageshow', refresh);
      window.addEventListener('online', refresh);
      document.addEventListener('visibilitychange', () => {
        if (document.visibilityState === 'visible') refresh();
      });
      if (configured && navigator.permissions) {
        navigator.permissions
          .query({
            name: 'notifications'
          })
          .then((permission) => {
            permission.addEventListener('change', refresh);
          })
          .catch(() => {});
      }
      IBMty.push = {
        messages: MESSAGES,
        state,
        enable: () => change(!0),
        disable: () => change(!1)
      };
    }
  });
})((self.IBMty = self.IBMty || {}));
