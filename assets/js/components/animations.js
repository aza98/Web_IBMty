(function (IBMty) {
  'use strict';

  let landing = null;

  function measure() {
    if (!landing) return;
    let top =
      landing.getBoundingClientRect().top +
      scrollY -
      (parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0);
    for (let el = landing; el; el = el.parentElement) top -= new DOMMatrix(getComputedStyle(el).transform).m42;
    const from = scrollY;
    scrollTo({
      top,
      behavior: 'instant'
    });
    if (Math.abs(scrollY - from) > 1) setTimeout(() => landing && measure(), 150);
  }

  function remeasure(main) {
    if (!main) return;
    let height = main.offsetHeight;
    let timer = 0;
    const observer = new ResizeObserver(() => {
      if (main.offsetHeight === height) return;
      height = main.offsetHeight;
      clearTimeout(timer);
      timer = setTimeout(measure, 150);
    });
    observer.observe(main);
    return observer;
  }

  const gestures = {
    camera(tl, [, flash]) {
      tl.from(flash, { scale: 0.4, rotation: -28, svgOrigin: '77 17', opacity: 0.45, duration: 0.22 });
    },
    cantata(tl, [left, right, , notes]) {
      tl.from(left, { x: 16, rotation: 6, svgOrigin: '88 150' })
        .from(right, { x: -16, rotation: -6, svgOrigin: '254 150' }, 0)
        .from(notes, { y: 9, opacity: 0.6, duration: 0.23 }, 0.1);
    },
    date(tl, [, badge, tick]) {
      tl.from(badge, { scale: 0.9, svgOrigin: '70 57', duration: 0.15 }).from(
        tick,
        { scale: 0.6, svgOrigin: '67 62', opacity: 0.3, duration: 0.23, ease: 'back.out(1.7)' },
        0.04
      );
    },
    live(tl, [, waves]) {
      tl.from(waves, { scale: 0.55, opacity: 0.25, svgOrigin: '75 15', ease: 'sine.out' });
    },
    bible(tl, [, ribbon]) {
      tl.from(ribbon, { scaleY: 0.55, svgOrigin: '68 45', ease: 'power1.out' });
    },
    church(tl, [sun]) {
      tl.from(sun, { y: 9, scale: 0.88, svgOrigin: '48 41', opacity: 0.6, duration: 0.36 });
    },
    visit(tl, [, pin]) {
      tl.from(pin, { y: -9, rotation: -7, svgOrigin: '59 50', ease: 'power1.inOut' });
    },
    world(tl, [, plane]) {
      tl.fromTo(
        plane,
        { x: -14, y: 8, rotation: 12, svgOrigin: '71 24' },
        { x: -6, y: 6, rotation: -5, duration: 0.14, ease: 'power1.in' }
      ).to(plane, { x: 0, y: 0, rotation: 0, duration: 0.2 });
    },
    together(tl, [left, right, center]) {
      tl.from(left, { x: -6 }).from(right, { x: 6 }, 0).from(center, { y: 5, duration: 0.22 }, 0.08);
    },
    contact(tl, [chat, reply]) {
      tl.from(chat, { x: -4, duration: 0.2 }).from(
        reply,
        { scale: 0.78, svgOrigin: '80 68', y: 3, duration: 0.24 },
        0.07
      );
    },
    promise(tl, [scene]) {
      const lid = scene.querySelector('.gift-lid');
      const resting = lid.getAttribute('transform');
      const heart = scene.querySelector('.gift-heart');
      const sparks = scene.querySelector('.gift-sparks');
      const wrapped = getComputedStyle(heart).opacity === '0';
      scene.removeAttribute('data-wrapped');
      const launch = wrapped ? 0.22 : 0;
      if (wrapped) {
        tl.to(scene, { rotation: -4, svgOrigin: '48 74', duration: 0.1 })
          .to(scene, { rotation: 3, scaleY: 0.93, duration: 0.12, ease: 'power1.inOut' })
          .to(scene, { rotation: 0, scaleY: 1, duration: 0.18 });
      }
      tl.fromTo(
        lid,
        { attr: { transform: wrapped ? 'translate(0 0) rotate(0 48 32)' : resting } },
        { attr: { transform: 'translate(-16 -50) rotate(-19 48 32)' }, duration: 0.19 },
        launch
      )
        .to(lid, { attr: { transform: resting }, duration: 0.22, ease: 'sine.inOut' })
        .fromTo(
          heart,
          { y: wrapped ? 32 : 0, scale: wrapped ? 0.45 : 1, opacity: wrapped ? 0 : 1, svgOrigin: '48 18' },
          { y: -4, scale: 1.08, opacity: 1, duration: 0.21 },
          launch + 0.04
        )
        .to(heart, { y: 0, scale: 1, duration: 0.17, ease: 'sine.inOut' })
        .from(
          sparks,
          { scale: 0.42, opacity: 0, svgOrigin: '48 18', duration: 0.23, ease: 'back.out(1.6)' },
          launch + 0.12
        )
        .addLabel('return', launch + 0.14);
    },
    steps(tl, [, arrow]) {
      tl.from(arrow, { x: -5, y: 8, rotation: -18, svgOrigin: '11 42' });
    },
    condition(tl, [, left, right]) {
      tl.from(left, { x: 2, rotation: 7, svgOrigin: '44 38' }).from(
        right,
        { x: -2, rotation: -7, svgOrigin: '53 39' },
        0
      );
    },
    consequence(tl, [, traveler]) {
      tl.from(traveler, { x: -6, rotation: -5, svgOrigin: '22 44', ease: 'sine.inOut' });
    },
    gift(tl, [, lid, sparks]) {
      tl.from(lid, { rotation: 8, svgOrigin: '20 37' }).from(
        sparks,
        { scale: 0.82, svgOrigin: '48 42', opacity: 0.35, duration: 0.2 },
        0.12
      );
    },
    accept(tl, [, embrace]) {
      tl.from(embrace, { y: 5, scale: 0.93, svgOrigin: '48 64' });
    },
    door(tl, [, panel]) {
      tl.from(panel, { scaleX: 1.35, svgOrigin: '15 40', duration: 0.36, ease: 'sine.inOut' });
    },
    pray(tl, [, rays]) {
      tl.from(rays, { y: 4, scale: 0.75, svgOrigin: '48 22', opacity: 0.3 });
    },
    prayer(tl, [hands]) {
      tl.from(hands, { y: 4, duration: 0.24 });
    },
    welcome(tl, [, embrace]) {
      tl.to(embrace, { scale: 1.12, svgOrigin: '48 62', duration: 0.15, repeat: 1, yoyo: true, ease: 'sine.inOut' });
    },
    giving(tl, [, , heart]) {
      tl.from(heart, { scale: 0.65, rotation: -12, svgOrigin: '67 52' });
    },
    name(tl, [, ink, pen]) {
      tl.from(ink, { scaleX: 0.7, svgOrigin: '17 52', opacity: 0.55, duration: 0.26, ease: 'sine.inOut' })
        .fromTo(pen, { x: -15, y: -2 }, { x: -12, y: 4, duration: 0.1, ease: 'sine.in' }, 0)
        .to(pen, { x: 0, y: 0, duration: 0.2 }, '>');
    },
    thanks(tl, [hand, heart]) {
      tl.from(hand, { rotation: 4, svgOrigin: '14 55', duration: 0.23 }).from(
        heart,
        { y: 8, scale: 0.9, svgOrigin: '48 22' },
        0.06
      );
    },
    privacy(tl, [, shield]) {
      tl.from(shield, { rotation: 9, scale: 0.9, svgOrigin: '65 75' });
    },
    settings(tl, [, top, bottom]) {
      tl.from(top, { x: 10, y: -1 }).from(bottom, { x: -9, y: 1, duration: 0.25 }, 0.07);
    },
    offline(tl, [, page, cloud]) {
      tl.from(page, { rotation: -5, svgOrigin: '35 60' }).from(cloud, { x: 5, y: 2, duration: 0.32 }, 0);
    },
    cookie(tl, [cookie]) {
      tl.from(cookie, { rotation: -9, svgOrigin: '31 33', duration: 0.2 });
    },
    install(tl, [phone]) {
      tl.from(phone, { y: -4, duration: 0.22 });
    },
    bell(tl, [bell]) {
      tl.from(bell, { rotation: 11, svgOrigin: '31 8', duration: 0.24 });
    }
  };

  const iconGestures = {
    left: { x: -2.5 },
    right: { x: 2.5 },
    'arrow-right': { x: 2.5 },
    'arrow-down': { y: 2.5 },
    'arrow-up': { y: -2.5 },
    download: { y: 2 },
    install: { y: 2 },
    external: { x: 1.5, y: -1.5 },
    share: { x: 1.5, y: -1.5 },
    settings: { rotation: 24 },
    refresh: { rotation: 32 },
    bell: { rotation: -12 },
    close: { rotation: 12 }
  };

  function iconFeedback(desktop) {
    const active = new Map();
    const listeners = new AbortController();
    const options = { passive: true, signal: listeners.signal };

    function react(event) {
      const hover = event.type === 'pointerover';
      if (hover && (event.pointerType !== 'mouse' || event.buttons || window.ScrollTrigger?.isScrolling())) return;
      const action = event.target.closest('a[href], button, .tabbar-menu > summary, .fund');
      if (!action || action.closest('.site-footer') || (hover && action.contains(event.relatedTarget))) return;
      if (
        action.matches(':disabled, [aria-disabled="true"], .is-disabled, [data-disclosure-all], :has(input:disabled)')
      )
        return;
      if (
        !hover &&
        action.matches('[data-copy], a[href^="#"], [data-action="prayed"], [data-stage-next], [data-stage-prev]')
      )
        return;
      if (!hover && action.matches('label') && !event.target.matches('input')) return;
      let selector = 'svg.icon';
      if (!hover && action.matches('.fund')) selector = '.fund__check';
      if (action.matches('.segmented__option')) {
        if (hover) return;
        selector = ':scope > .icon';
      }
      const icons = Array.from(action.querySelectorAll(selector));
      if (action.matches('a')) icons.reverse();
      const icon = icons.find((node) => node.getClientRects().length);
      if (!icon) return;
      const name = icon.querySelector('use')?.getAttribute('href')?.split('#').pop();
      const pose = iconGestures[name] || (hover ? { y: -1.5, scale: 1.07 } : { scale: 0.86 });
      active.get(icon)?.revert();
      const cue = gsap.timeline({ onComplete: () => active.delete(icon) });
      active.set(icon, cue);
      cue.to(icon, { ...pose, duration: 0.08, ease: 'power2.out' }).to(icon, {
        x: 0,
        y: 0,
        rotation: 0,
        scale: 1,
        duration: desktop ? 0.2 : 0.15,
        ease: 'back.out(1.7)',
        clearProps: 'transform'
      });
    }

    if (desktop) document.addEventListener('pointerover', react, options);
    document.addEventListener('click', react, options);
    return () => {
      listeners.abort();
      active.forEach((cue) => cue.revert());
    };
  }

  const threshold = 0.55;
  const clearance = 48;
  const replayInterval = 1600;
  const replayStart = 0.05;

  const entrances = {
    '.events__ticket'(tl, ticket, desktop) {
      tl.from(ticket, { y: desktop ? 16 : 10, rotation: -0.8 }).from(
        ticket.querySelector('time'),
        { scale: 1.1, rotation: -3, duration: 0.19, ease: 'back.out(1.4)' },
        0.13
      );
    },
    '.event-status'(tl, status, desktop) {
      if (!status.matches('.event-status--upcoming')) {
        tl.from(status, {
          scale: desktop ? 1.16 : 1.1,
          rotation: -7,
          opacity: 0.65,
          duration: desktop ? 0.26 : 0.22,
          ease: 'back.out(1.6)'
        });
        return;
      }
      const line = status.parentElement.querySelector('.event-card__perforation span');
      const clock = status.querySelector('.icon');
      const duration = desktop ? 0.24 : 0.18;
      tl.fromTo(line, { scaleX: 0, opacity: 1 }, { scaleX: 1, duration, ease: 'power1.inOut' })
        .to(line, { opacity: 0, duration: 0.12 })
        .to(clock, { scale: 1.28, rotation: -8, duration: 0.08 }, duration - 0.06)
        .to(clock, { scale: 1, rotation: 0, duration: 0.18, ease: 'back.out(1.4)' }, '>');
    },
    '.countdown__clock'(tl, clock, desktop) {
      tl.from(clock.querySelectorAll('.countdown__value'), {
        yPercent: -18,
        opacity: 0.65,
        duration: 0.18,
        stagger: desktop ? 0.07 : 0.05
      });
    },
    '.visit .services__times'(tl, times, desktop) {
      tl.from(times.children, { y: desktop ? 6 : 4, stagger: desktop ? 0.07 : 0.05 });
    },
    '.origin__year'(tl, year, desktop) {
      tl.from(year, { x: desktop ? -10 : -6, opacity: 0.75 });
    },
    '.leader-card__logo'(tl, logo) {
      tl.from(logo, { scale: 0.9, rotation: -4, ease: 'back.out(1.4)' });
    },
    ':is(.essentials__item dt, .arco-contact h3, .settings-group__title, .offline__subtitle) .icon'(tl, icon) {
      tl.from(icon, { scale: 0.92, opacity: 0.55, duration: 0.18 });
    }
  };

  function discovery(layout, visible, playVisible) {
    const targets = Object.entries(entrances).flatMap(([selector, play]) =>
      Array.from(document.querySelectorAll(selector), (element) => ({
        element,
        play,
        slide: element.closest('.carousel-slide')
      }))
    );
    const footer = !IBMty.installed && document.querySelector('.site-footer');
    const lift = footer && gsap.to(footer, { y: -18, ease: 'sine.inOut', repeat: 1, yoyo: true, paused: true });
    let footerTop;
    let height;
    let header;

    function moveFooter(edge) {
      if (!lift || !height) return;
      const progress = gsap.utils.clamp(0, 1, (edge - footerTop) / (layout.desktop ? 168 : 132));
      if (progress !== lift.totalProgress()) lift.totalProgress(progress);
    }

    function measureEntries() {
      height = innerHeight - (document.querySelector('.tabbar')?.offsetHeight || 0);
      header = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0;
      if (footer) footerTop = footer.offsetTop;
      for (const entry of targets) {
        const { element, slide } = entry;
        const rect = element.getBoundingClientRect();
        const bounds = element.closest('.event-card__footer')?.getBoundingClientRect() || rect;
        if (!entry.inset) entry.ready = true;
        if (rect.top < height && rect.bottom > header && (!slide || slide.matches('.is-active'))) entry.ready = false;
        entry.exitAbove = bounds.bottom + scrollY + clearance;
        entry.exitBelow = bounds.top + scrollY - innerHeight - clearance;
        entry.top = rect.top + scrollY;
        entry.bottom = rect.bottom + scrollY;
        entry.inset = Math.min(40, rect.height * threshold);
      }
      moveFooter(scrollY + height);
    }

    function enter(trigger) {
      const scroll = trigger.scroll();
      moveFooter(scroll + height);
      for (const entry of targets) {
        const { element, slide, inset } = entry;
        if (!inset) continue;
        const top = entry.top - scroll;
        const bottom = entry.bottom - scroll;
        if (scroll > entry.exitAbove || scroll < entry.exitBelow) entry.ready = true;
        if (top + inset > height || bottom - inset < header) {
          visible.delete(element);
          continue;
        }
        if (!entry.ready || (slide && !slide.matches('.is-active'))) continue;
        entry.ready = false;
        visible.set(element, entry.play);
      }
      if (visible.size) playVisible();
    }

    const trigger = ScrollTrigger.create({ start: 0, end: 'max', onRefresh: measureEntries, onUpdate: enter });
    const observer = new ResizeObserver(() => trigger.refresh());
    observer.observe(document.body);
    const tracks = document.querySelectorAll('.carousel-track');
    const selectSlide = () => enter(trigger);
    tracks.forEach((track) => track.addEventListener('scrollend', selectSlide));
    return () => {
      observer.disconnect();
      tracks.forEach((track) => track.removeEventListener('scrollend', selectSlide));
    };
  }

  function scenes(context, lastPlayed, layout, path) {
    const header = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0;
    const bottom = Math.max(36, document.querySelector('.tabbar')?.offsetHeight || 0);
    const visible = new Map();
    const timelines = new WeakMap();
    let running = 0;
    let reading;
    let playingStep = false;
    let destination = landing;
    let settled = performance.now() + 300;

    function followLink(event) {
      if (event.defaultPrevented || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const link = event.target.closest('a[href^="#"]');
      if (!link) return;
      destination = document.getElementById(link.hash.slice(1));
      settled = performance.now() + 300;
    }

    context.add('play', (element, entrance, replay, step) => {
      running++;
      if (step) playingStep = true;
      const existing = timelines.get(element);
      if (existing) {
        existing.play(existing.labels.return ?? replayStart);
        return;
      }
      const tl = gsap.timeline({
        defaults: { duration: entrance && !layout.desktop ? 0.24 : 0.3, ease: 'power2.out' },
        delay: running > 1 ? 0.06 : 0,
        onComplete() {
          if (entrance) {
            this.pause().revert({ kill: false, suppressEvents: true });
            IBMty.emit('content-settled');
          }
          if (step) playingStep = false;
          running--;
          playVisible();
        }
      });
      if (entrance) entrance(tl, element, layout.desktop);
      else gestures[element.dataset.art](tl, element.children);
      timelines.set(element, tl);
      if (replay) tl.play(tl.labels.return ?? replayStart);
    });

    function playVisible() {
      for (const [element, entrance] of visible) {
        if (running >= 2) return;
        const step = element.closest('[data-step]');
        if (step && (playingStep || (window.ScrollTrigger && step !== reading))) continue;
        visible.delete(element);
        if (entrance) {
          if (element.matches(':focus-within, :target') || element.closest('.carousel-slide:not(.is-active)')) continue;
        } else {
          observer.unobserve(element);
          if (element.closest('main')) exitObserver.observe(element);
        }
        const key = element.dataset.art || element;
        const now = performance.now();
        if (destination && now < settled && element.closest('main') && !destination.contains(element)) continue;
        const previous = lastPlayed.get(key);
        if (previous !== undefined && now - previous < replayInterval) continue;
        lastPlayed.set(key, now);
        context.play(element, entrance, previous !== undefined, step);
      }
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const { target, intersectionRatio } of entries) {
          if (intersectionRatio >= threshold) visible.set(target, null);
          else visible.delete(target);
        }
        playVisible();
      },
      { threshold, rootMargin: `-${header}px 0px -${bottom}px` }
    );
    const exitObserver = new IntersectionObserver(
      (entries) => {
        for (const { target, isIntersecting } of entries) {
          if (isIntersecting) continue;
          exitObserver.unobserve(target);
          observer.observe(target);
        }
      },
      { rootMargin: `${clearance}px 0px` }
    );
    function observe(art) {
      if (!art || !Object.hasOwn(gestures, art.dataset.art)) return;
      if (!lastPlayed.has(art.dataset.art)) observer.observe(art);
      else if (art.closest('main')) exitObserver.observe(art);
    }
    function observePrompt(event) {
      if (event.target.matches('.prompt-card')) observe(event.target.querySelector('.prompt-card__art'));
    }
    document.querySelectorAll('.illustration[data-art]').forEach(observe);
    document.addEventListener('animationstart', observePrompt);
    document.addEventListener('click', followLink);
    const stopDiscovery = window.ScrollTrigger && discovery(layout, visible, playVisible);
    const stopPath =
      path &&
      window.ScrollTrigger &&
      readingPath(path, (step) => {
        reading = step;
        playVisible();
      });
    return () => {
      stopPath?.();
      stopDiscovery?.();
      observer.disconnect();
      exitObserver.disconnect();
      visible.clear();
      document.removeEventListener('animationstart', observePrompt);
      document.removeEventListener('click', followLink);
    };
  }

  function readingPath(path, onStep) {
    const section = path.closest('section');
    const line = path.querySelector('[data-path-progress]');
    const steps = Array.from(path.querySelectorAll('[data-step]'));
    const nodes = steps.map((step) => step.querySelector('.step__node'));
    const draw = gsap.quickSetter(line, 'scaleY');
    gsap.set(line, { scaleY: 0 });
    let height;
    let stops = [];
    let current = -1;
    function mark(trigger) {
      if (!height) return;
      const range = trigger.end - trigger.start;
      const traveled = trigger.progress * range;
      const filled = Math.min(traveled * 2, height - range + traveled);
      draw(filled / height);
      const index = stops.findLastIndex((stop) => filled > 0 && filled >= stop);
      if (index === current) return;
      current = index;
      steps.forEach((step, i) => step.classList.toggle('is-reached', i <= current));
      onStep(steps[current]);
    }
    const trigger = ScrollTrigger.create({
      trigger: path,
      start() {
        const header = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0;
        const margin = parseFloat(getComputedStyle(section).scrollMarginTop);
        const anchor = section.getBoundingClientRect().top - header - margin;
        const lead = (steps[1].offsetTop - steps[0].offsetTop) / 3;
        return scrollY + Math.max(anchor - lead, line.getBoundingClientRect().top - innerHeight / 2);
      },
      end: 'bottom 60%',
      onRefresh(trigger) {
        const top = line.getBoundingClientRect().top;
        height = line.offsetHeight;
        stops = nodes.map((node) => {
          const rect = node.getBoundingClientRect();
          return rect.top + rect.height / 2 - top;
        });
        mark(trigger);
      },
      onUpdate: mark
    });
    const observer = new ResizeObserver(() => trigger.refresh());
    observer.observe(path);
    return () => {
      observer.disconnect();
      steps.forEach((step) => step.classList.remove('is-reached'));
    };
  }

  function startMotion(main) {
    const path = main.querySelector('[data-path]');
    const lastPlayed = new Map();
    const motion = matchMedia('(prefers-reduced-motion: no-preference)');
    let active;

    function start(context) {
      const layout = {};
      const media = gsap.matchMedia();
      media.add(
        { all: 'all', desktop: '(min-width: 48em) and (hover: hover) and (pointer: fine)' },
        ({ conditions }) => {
          layout.desktop = conditions.desktop;
          return iconFeedback(layout.desktop);
        }
      );
      const stopScenes = scenes(context, lastPlayed, layout, path);
      return () => {
        media.revert();
        stopScenes();
      };
    }

    function sync() {
      active?.revert();
      active = motion.matches ? gsap.context(start) : null;
    }

    async function load() {
      if (!motion.matches) return;
      motion.removeEventListener('change', load);
      try {
        await IBMty.loadScript('vendor/gsap/3.15.0/gsap.min.js');
      } catch {
        return;
      }
      try {
        await IBMty.loadScript('vendor/gsap/3.15.0/ScrollTrigger.min.js');
        gsap.registerPlugin(ScrollTrigger);
      } catch {}
      motion.addEventListener('change', sync);
      sync();
    }
    if (motion.matches) load();
    else motion.addEventListener('change', load);
  }

  IBMty.register('component:animations', {
    init() {
      const main = document.querySelector('main');
      if (main) startMotion(main);
      if (performance.getEntriesByType('navigation')[0]?.type !== 'navigate') return;
      let id = location.hash.slice(1);
      try {
        id = decodeURIComponent(id);
      } catch {}
      landing = document.getElementById(id);
      if (!landing) return;
      measure();
      const observer = remeasure(main);
      ['wheel', 'touchstart', 'pointerdown', 'keydown'].forEach((type) =>
        addEventListener(
          type,
          () => {
            landing = null;
            observer?.disconnect();
          },
          {
            once: !0,
            passive: !0
          }
        )
      );
    }
  });
})((self.IBMty = self.IBMty || {}));
