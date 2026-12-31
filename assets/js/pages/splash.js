(function (IBMty) {
  'use strict';
  const INTRO_MS = 1050;
  IBMty.register('page:splash', {
    init() {
      const enter = () => location.replace(IBMty.i18n.shareUrl('../index.html'));
      const reduced = matchMedia('(prefers-reduced-motion: reduce)');
      if (reduced.matches) return enter();
      const mark = document.querySelector('.splash__mark');
      let timer;
      let frame = requestAnimationFrame(() => {
        frame = requestAnimationFrame(() => {
          mark.classList.add('is-playing');
          timer = setTimeout(enter, INTRO_MS);
        });
      });
      reduced.addEventListener(
        'change',
        () => {
          cancelAnimationFrame(frame);
          clearTimeout(timer);
          enter();
        },
        { once: true }
      );
    }
  });
})((self.IBMty = self.IBMty || {}));
