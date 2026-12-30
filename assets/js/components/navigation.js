(function (IBMty) {
  'use strict';

  function dismissMenu(trigger, list, isOpen, close) {
    const outside = (event) => {
      if (isOpen() && !trigger.contains(event.target) && !list.contains(event.target)) close();
    };
    document.addEventListener('click', outside);
    document.addEventListener('focusin', outside);
    document.addEventListener('keydown', (event) => {
      if (event.key !== 'Escape' || !isOpen()) return;
      close();
      trigger.focus({ preventScroll: !0 });
    });
    window.addEventListener('pageshow', () => {
      if (isOpen()) close();
    });
  }

  function prepareNavbar() {
    const toggler = document.querySelector('.navbar-toggler');
    const menu = toggler && document.getElementById(toggler.getAttribute('aria-controls'));
    if (!menu) return;
    const isOpen = () => menu.classList.contains('show');
    const setOpen = (open) => {
      toggler.setAttribute('aria-expanded', String(open));
      toggler.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
      menu.classList.toggle('show', open);
    };
    toggler.addEventListener('click', () => setOpen(!isOpen()));
    dismissMenu(toggler, menu, isOpen, () => setOpen(!1));

    const settings = document.querySelector('.navbar-settings');
    const row = toggler.parentElement;
    const reorder = () => {
      const wide = getComputedStyle(toggler).display === 'none';
      if ((wide ? row.lastElementChild : row.firstElementChild) === settings) return;
      const focused = document.activeElement;
      if (isOpen()) setOpen(!1);
      if (wide) row.append(settings);
      else row.prepend(settings);
      if (focused === settings) settings.focus({ preventScroll: !0 });
      if (!wide && menu.contains(focused)) toggler.focus();
    };
    reorder();
    new ResizeObserver(reorder).observe(toggler);
  }

  function prepareTabbar() {
    const list = document.querySelector('.tabbar__list');
    if (!list) return;
    const menu = document.createElement('details');
    const summary = document.createElement('summary');
    menu.className = 'tabbar-menu';
    menu.open = !0;
    summary.innerHTML = IBMty.icon('menu') + IBMty.icon('close');
    summary.append('Menú');
    list.before(menu);
    menu.append(summary, list);
    dismissMenu(
      summary,
      list,
      () => menu.open && menu.hasAttribute('data-compact'),
      () => {
        menu.open = !1;
      }
    );

    const root = document.documentElement;
    const resize = () => {
      const compact = menu.offsetWidth < Math.max(260, 18 * parseFloat(getComputedStyle(root).fontSize));
      if (compact !== menu.hasAttribute('data-compact')) {
        const focused = document.activeElement;
        menu.toggleAttribute('data-compact', compact);
        menu.open = !compact || list.contains(focused);
        if (focused === summary) (list.querySelector('[aria-current]') || list.querySelector('a')).focus();
      }
      if ((!compact || !menu.open) && menu.offsetHeight)
        root.style.setProperty('--tabbar-size', `${menu.offsetHeight}px`);
    };
    resize();
    new ResizeObserver(() => requestAnimationFrame(resize)).observe(menu);
  }

  IBMty.register('component:navigation', {
    prepare() {
      if (IBMty.installed) prepareTabbar();
      else prepareNavbar();
      document.querySelectorAll('[data-current-year]').forEach((el) => {
        el.textContent = String(new Date().getFullYear());
      });
    }
  });
})((self.IBMty = self.IBMty || {}));
