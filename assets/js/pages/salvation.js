(function (IBMty) {
  'use strict';
  function startModal(modal) {
    const stages = modal.querySelectorAll('[data-stage]');
    const options = modal.querySelector('.prayer-modal__options');
    const finish = modal.querySelector('[data-stage="welcome"] > [data-close]');
    const canvas = modal.querySelector('.prayer-modal__confetti');
    const motion = matchMedia('(prefers-reduced-motion: no-preference)');
    let burst;
    let loading;

    async function celebrate() {
      if (!motion.matches) return;
      if (!burst) {
        try {
          loading ??= IBMty.loadScript('vendor/canvas-confetti/1.9.4/confetti.browser.js');
          await loading;
        } catch {
          loading = null;
          return;
        }
        if (burst || !motion.matches || !modal.open || finish.closest('[hidden]')) return;
        burst = confetti.create(canvas, { resize: true });
      }
      const style = getComputedStyle(canvas);
      const colors = ['--color-brand', '--sand-300', '--color-heart', '--green-300'].map((token) =>
        style.getPropertyValue(token).trim()
      );
      const compact = canvas.clientWidth < 640;
      const originY = compact ? Math.max(0.28, modal.getBoundingClientRect().top / canvas.clientHeight) : 0.67;
      const speed = Math.min(64, Math.sqrt(canvas.clientHeight * originY) * 2.25);
      for (const side of [0, 1]) {
        burst({
          colors,
          particleCount: compact ? 42 : 62,
          angle: side ? 122 : 58,
          origin: { x: side, y: originY },
          spread: compact ? 45 : 58,
          startVelocity: speed,
          decay: 0.92,
          gravity: 1.35,
          scalar: compact ? 0.9 : 1.08,
          ticks: 92
        });
      }
    }

    motion.addEventListener('change', () => burst?.reset());
    options.addEventListener('toggle', () => {
      finish.classList.toggle('btn-app--primary', !options.open);
      finish.classList.toggle('btn-app--outline', options.open);
    });
    const show = (name) => {
      stages.forEach((stage) => {
        stage.hidden = stage.dataset.stage !== name;
      });
      const title = modal.querySelector(`[data-stage="${name}"] [data-stage-title]`);
      modal.setAttribute('aria-labelledby', title.id);
      modal.querySelector('.prayer-modal__body').scrollTop = 0;
      if (modal.open) title.focus({ preventScroll: true });
    };
    const opener = document.querySelector(`[data-dialog="${modal.id}"]`);
    opener?.addEventListener('click', (event) => {
      event.preventDefault();
      options.open = false;
      modal.showModal();
      show('prayer');
    });
    opener?.addEventListener('keydown', (event) => {
      if (event.key !== ' ') return;
      event.preventDefault();
      opener.click();
    });
    modal.addEventListener('click', (event) => {
      if (event.target.closest('[data-close]')) modal.close();
    });
    modal.addEventListener('close', () => {
      if (!modal.open) {
        burst?.reset();
        show('prayer');
      }
    });
    modal.querySelector('[data-action="prayed"]').addEventListener('click', () => {
      show('welcome');
      celebrate();
    });
  }

  IBMty.register('page:salvation', {
    init() {
      document.querySelector('[data-share-item]').dataset.shareText =
        '🙏 ¿Leemos juntos lo que dice la Biblia sobre la salvación?';
      const modal = document.getElementById('salvation-modal');
      if (modal) startModal(modal);
    }
  });
})((self.IBMty = self.IBMty || {}));
