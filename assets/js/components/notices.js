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
  IBMty.notices = {
    show
  };
})((self.IBMty = self.IBMty || {}), document);
