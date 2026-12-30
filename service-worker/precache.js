(function (SW, workbox) {
  'use strict';
  const entries = Object.entries(SW.precacheManifest.files).map(([url, revision]) => ({
    url,
    revision
  }));
  workbox.precaching.cleanupOutdatedCaches();
  workbox.precaching.precacheAndRoute(entries, {
    ignoreURLParametersMatching: [/^utm_/, /^fbclid$/, /^source$/, /^from$/, /^lang$/]
  });
})(self.IBMtySW, self.workbox);
