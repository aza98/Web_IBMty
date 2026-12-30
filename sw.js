importScripts('assets/js/core/version.js', 'assets/js/core/config.js');
importScripts('vendor/workbox/7.4.1/workbox-sw.js');

workbox.setConfig({
  modulePathPrefix: 'vendor/workbox/7.4.1/',
  debug: false
});

importScripts(
  'service-worker/config.js',
  'service-worker/precache-manifest.js',
  'service-worker/precache.js',
  'service-worker/routes.js',
  'service-worker/messages.js',
  'service-worker/push.js'
);
