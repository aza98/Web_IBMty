(function (IBMty) {
  'use strict';
  const INTRO_MS = 950;
  IBMty.register('page:splash', {
    init() {
      const enter = () => location.replace(IBMty.i18n.shareUrl('../index.html'));
      const reduced = matchMedia('(prefers-reduced-motion: reduce)');
      if (reduced.matches) return enter();
      const timer = setTimeout(enter, INTRO_MS);
      reduced.addEventListener(
        'change',
        () => {
          clearTimeout(timer);
          enter();
        },
        { once: true }
      );
    }
  });
})((self.IBMty = self.IBMty || {}));
