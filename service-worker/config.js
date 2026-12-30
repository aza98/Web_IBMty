(function (SW) {
  'use strict';
  const version = self.IBMTY_RELEASE.version;
  SW.config = Object.freeze({
    version,
    offlineUrl: 'app/offline.html',
    caches: Object.freeze({
      pages: `ibmty-pages-${version}`,
      assets: `ibmty-assets-${version}`,
      vendor: 'ibmty-vendor',
      images: 'ibmty-images',
      tiles: 'ibmty-map-tiles'
    }),
    limits: Object.freeze({
      images: {
        maxEntries: 120,
        maxAgeSeconds: 30 * 24 * 60 * 60
      },
      tiles: {
        maxEntries: 200,
        maxAgeSeconds: 7 * 24 * 60 * 60
      }
    })
  });
})((self.IBMtySW = self.IBMtySW || {}));
