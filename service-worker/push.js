(function (IBMty) {
  'use strict';

  const { features, services } = IBMty.config;
  if (!features.push || !services.oneSignalAppId) return;
  try {
    importScripts('https://cdn.onesignal.com/sdks/web/v16/OneSignalSDK.sw.js');
  } catch (error) {
    self.addEventListener('install', (event) =>
      event.waitUntil(
        self.registration.pushManager?.getSubscription().then((subscription) => {
          if (subscription) throw error;
        })
      )
    );
  }
})(self.IBMty);
