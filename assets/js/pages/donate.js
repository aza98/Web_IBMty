(function (IBMty) {
  'use strict';
  IBMty.register('page:donate', {
    init() {
      const choose = () => {
        const input = document.getElementById(location.hash.slice(1));
        if (!input?.matches('.fund__input') || input.checked) return;
        input.checked = true;
        input.dispatchEvent(new Event('change', { bubbles: true }));
      };
      choose();
      const steps = document.querySelector('.transfer-steps');
      steps.querySelector('.funds').addEventListener('change', () => {
        steps.dataset.fundChanged = '';
      });
      addEventListener('hashchange', choose);
    }
  });
})((self.IBMty = self.IBMty || {}));
