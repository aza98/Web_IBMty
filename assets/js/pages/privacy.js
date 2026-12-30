(function (IBMty) {
  'use strict';
  IBMty.register('page:privacy', {
    init(app) {
      const { features, services } = app.config;
      const active = {
        analytics: app.analytics.enabled,
        push: Boolean(features.push && services.oneSignalAppId),
        forms: Boolean(features.forms && Object.values(services.formEndpoints).some(Boolean))
      };
      document.querySelectorAll('[data-feature]').forEach((element) => {
        element.hidden = !active[element.dataset.feature];
      });
      document.querySelectorAll('[data-feature-any]').forEach((element) => {
        element.hidden = !element.dataset.featureAny.split(' ').some((name) => active[name]);
      });
    }
  });
})((self.IBMty = self.IBMty || {}));
