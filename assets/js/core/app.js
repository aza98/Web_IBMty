(function (IBMty, document) {
  'use strict';

  const modules = new Map();
  let started = false;

  const applies = (name) => !name.startsWith('page:') || name === `page:${IBMty.page}`;

  function register(name, module) {
    if (modules.has(name)) throw new Error(`IBMty: module "${name}" already registered`);
    modules.set(name, module);
    if (started) initModule(name, module);
  }

  function initModule(name, module) {
    if (typeof module.init !== 'function' || !applies(name)) return;
    try {
      module.init(IBMty);
    } catch (error) {
      console.error(`IBMty: module "${name}" failed to start`, error);
    }
  }

  async function prepareModule(name, module) {
    if (typeof module.prepare !== 'function' || !applies(name)) return;
    try {
      await module.prepare(IBMty);
    } catch (error) {
      console.error(`IBMty: module "${name}" failed to prepare`, error);
    }
  }

  async function start() {
    IBMty.page = document.body.dataset.page || '';
    await Promise.all([...modules].map(([name, module]) => prepareModule(name, module)));
    started = true;
    let deadline = performance.now() + 50;
    for (const [name, module] of modules) {
      initModule(name, module);
      if (performance.now() < deadline) continue;
      await (self.scheduler?.yield?.() ?? new Promise((resolve) => setTimeout(resolve)));
      deadline = performance.now() + 50;
    }
  }

  function emit(type, detail) {
    document.dispatchEvent(
      new CustomEvent(`ibmty:${type}`, {
        detail
      })
    );
  }

  function on(type, listener) {
    document.addEventListener(`ibmty:${type}`, listener);
  }

  const manifest = () => document.querySelector('link[rel="manifest"]');

  function url(path) {
    const link = manifest();
    return new URL(path, link ? link.href : document.baseURI).href;
  }

  function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, (character) => `&#${character.charCodeAt(0)};`);
  }

  function icon(name) {
    if (!/^[a-z][a-z0-9-]*$/.test(name)) return '';
    return `<svg class="icon" aria-hidden="true"><use href="${escapeHtml(url('assets/icons/ui.svg'))}#${escapeHtml(name)}"></use></svg>`;
  }

  function noticeArt(name) {
    if (!/^[a-z-]+$/.test(name)) return '';
    return `<svg class="illustration prompt-card__art" data-art="${escapeHtml(name)}" viewBox="0 0 64 64" aria-hidden="true" focusable="false"><use href="${escapeHtml(url('assets/icons/illustrations.svg'))}#${escapeHtml(name)}-art"></use></svg>`;
  }

  function swipe(element, onSwipe) {
    let from = null;
    element.addEventListener(
      'touchstart',
      ({ touches }) => {
        from = touches.length === 1 ? [touches[0].clientX, touches[0].clientY] : null;
      },
      { passive: true }
    );
    element.addEventListener(
      'touchend',
      ({ changedTouches: [touch] }) => {
        if (!from) return;
        const dx = touch.clientX - from[0];
        const dy = touch.clientY - from[1];
        from = null;
        if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.5) onSwipe(dx < 0 ? 1 : -1);
      },
      { passive: true }
    );
  }

  function loadScript(path) {
    return new Promise((resolve, reject) => {
      const script = document.createElement('script');
      script.src = url(path);
      script.onload = resolve;
      script.onerror = () => reject(new Error(`${path} unavailable`));
      document.head.append(script);
    });
  }

  Object.assign(IBMty, {
    installed: document.documentElement.dataset.display === 'standalone',
    ios:
      /iPad|iPhone|iPod/.test(navigator.userAgent) ||
      (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1),
    swipe,
    loadScript,
    noticeArt,
    icon,
    register,
    emit,
    on,
    url,
    escapeHtml
  });
  Object.defineProperty(IBMty, 'root', {
    get: () => (manifest()?.getAttribute('href') || '').replace(/[^/]*$/, '')
  });

  document.addEventListener('DOMContentLoaded', start, {
    once: true
  });
})((self.IBMty = self.IBMty || {}), document);
