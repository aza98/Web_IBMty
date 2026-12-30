(function (IBMty) {
  'use strict';

  function start(root) {
    const tabs = Array.from(root.querySelectorAll('[role="tab"]'));
    let current = -1;
    root.style.setProperty('--tab-count', tabs.length);
    const select = (tab, focus) => {
      const index = tabs.indexOf(tab);
      if (index === current) return;
      current = index;
      root.style.setProperty('--tab-index', index);
      tabs.forEach((other) => {
        const on = other === tab;
        other.setAttribute('aria-selected', String(on));
        other.tabIndex = on ? 0 : -1;
        document.getElementById(other.getAttribute('aria-controls')).toggleAttribute('inert', !on);
      });
      if (focus) tab.focus();
    };
    tabs.forEach((tab, index) => {
      tab.addEventListener('click', () => select(tab, !1));
      tab.addEventListener('keydown', (event) => {
        const moves = {
          ArrowRight: 1,
          ArrowLeft: -1,
          Home: -index,
          End: tabs.length - 1 - index
        };
        if (!(event.key in moves)) return;
        event.preventDefault();
        select(tabs[(index + moves[event.key] + tabs.length) % tabs.length], !0);
      });
    });
    IBMty.swipe(root.querySelector('.tabs__panels'), (step) => {
      const next = tabs[current + step];
      if (next) select(next, root.contains(document.activeElement));
    });
    root.dataset.tabsReady = '';
    select(tabs.find((tab) => tab.getAttribute('aria-selected') === 'true') || tabs[0], !1);
  }
  IBMty.register('component:tabs', {
    init() {
      document.querySelectorAll('[data-tabs]').forEach(start);
    }
  });
})((self.IBMty = self.IBMty || {}));
