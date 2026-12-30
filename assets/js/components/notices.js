(function (IBMty, document) {
  'use strict';
  let stack;
  const items = new Map();

  function container() {
    if (!stack) {
      stack = document.createElement('div');
      stack.className = 'notices';
      stack.setAttribute('role', 'status');
      stack.setAttribute('aria-live', 'polite');
      document.body.append(stack);
    }
    return stack;
  }

  function hide(id) {
    items.get(id)?.remove();
    items.delete(id);
  }
  const ICONS = {
    rotate: IBMty.icon('refresh'),
    close: IBMty.icon('close')
  };

  function button(label, className, onClick, icon) {
    const el = document.createElement('button');
    el.type = 'button';
    el.className = className;
    if (icon) el.innerHTML = ICONS[icon];
    if (icon === 'close') el.setAttribute('aria-label', label);
    else el.append(label);
    el.addEventListener('click', onClick);
    return el;
  }

  function show({ id, text, action, dismissLabel, onDismiss }) {
    hide(id);
    const notice = document.createElement('div');
    notice.className = 'notice';
    notice.dataset.notice = id;
    const message = document.createElement('p');
    message.className = 'notice__text';
    message.textContent = text;
    notice.append(message);
    const dismiss = () => {
      hide(id);
      onDismiss?.();
    };
    if (action) {
      const actions = document.createElement('div');
      actions.className = 'notice__actions';
      actions.append(
        button(
          action.label,
          'btn-app btn-app--primary',
          () => {
            hide(id);
            action.onClick();
          },
          'rotate'
        )
      );
      if (dismissLabel) actions.append(button(dismissLabel, 'btn-app notice__later', dismiss));
      notice.append(actions);
    } else if (dismissLabel) {
      notice.append(button(dismissLabel, 'icon-btn notice__close', dismiss, 'close'));
    }
    if (id === 'update') container().prepend(notice);
    else container().append(notice);
    items.set(id, notice);
    return notice;
  }
  IBMty.register('component:floating-clearance', {
    init() {
      const floating = '.float-btn:not([hidden])';
      const protectedAreas =
        'main :is(a[href], button, summary, select, input, textarea, iframe, label:has(input), [role="button"], .event-card img, .word__qr img), footer a';
      const copy =
        'main :is(h1, h2, h3, h4, p, dt, dd, figcaption, cite, .services__times li, .event-status), footer p';
      const intersects = (area, rect) =>
        area.width &&
        area.height &&
        area.right > rect.left - 6 &&
        area.left < rect.right + 6 &&
        area.bottom > rect.top - 6 &&
        area.top < rect.bottom + 6;
      let frame;
      const schedule = () => {
        if (!frame && document.querySelector(floating)) {
          frame = requestAnimationFrame(check);
        }
      };
      function check() {
        frame = 0;
        const shortcuts = Array.from(document.querySelectorAll(floating), (button) => ({
          button,
          rect: button.getBoundingClientRect()
        })).filter(({ rect }) => rect.width);
        if (!shortcuts.length) return;
        const areas = Array.from(document.querySelectorAll(protectedAreas), (el) => el.getBoundingClientRect());
        const range = document.createRange();
        document.querySelectorAll(copy).forEach((el) => {
          const block = el.getBoundingClientRect();
          if (!shortcuts.some(({ rect }) => intersects(block, rect))) return;
          range.selectNodeContents(el);
          areas.push(...range.getClientRects());
        });
        shortcuts.forEach(({ button, rect }) => {
          button.classList.toggle(
            'is-obstructing',
            areas.some((area) => intersects(area, rect))
          );
        });
      }
      document.addEventListener('scroll', schedule, { passive: true, capture: true });
      window.addEventListener('resize', schedule);
      document.addEventListener('transitionend', schedule);
      document.addEventListener('animationend', schedule);
      IBMty.on('language-change', schedule);
      IBMty.on('content-settled', schedule);
      new MutationObserver(schedule).observe(document.body, {
        childList: true,
        subtree: true,
        attributeFilter: ['hidden', 'open']
      });
      new ResizeObserver(schedule).observe(document.body);
      schedule();
    }
  });

  IBMty.notices = {
    show
  };
})((self.IBMty = self.IBMty || {}), document);
