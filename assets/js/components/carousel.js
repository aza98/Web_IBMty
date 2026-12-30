(function (IBMty) {
  'use strict';

  function start(root) {
    const track = root.querySelector('.carousel-track');
    const slides = Array.from(track.querySelectorAll('.carousel-slide'));
    const total = slides.length;
    const line = document.getElementById(root.dataset.carousel);
    const nav = root.parentElement.querySelector('[data-carousel-nav]');
    if (nav) nav.hidden = total < 2;
    if (!total) return;
    const count = nav && nav.querySelector('[data-carousel-count]');
    const picker = root.parentElement.querySelector('[data-carousel-picker]');
    const select = picker?.querySelector('select');
    const snap = (slide) => {
      const left = slide.offsetLeft - (track.clientWidth - slide.offsetWidth) / 2;
      return Math.min(Math.max(left, 0), track.scrollWidth - track.clientWidth);
    };
    let current = 0;
    let target = -1;
    const mark = (index) => {
      current = index;
      slides.forEach((slide, i) => slide.classList.toggle('is-active', i === index));
      if (count) count.textContent = `${index + 1} de ${total}`;
      if (select) select.selectedIndex = index;
      if (!line) return;
      Array.from(line.children).forEach((item, i) => {
        item.classList.toggle('is-active', i === index);
        if (i === index) item.setAttribute('aria-current', 'true');
        else item.removeAttribute('aria-current');
      });
      const item = line.children[index];
      line.style.setProperty('--marker-x', `${item.offsetLeft + item.offsetWidth / 2}px`);
    };
    const go = (index, behavior) => {
      index = (index + total) % total;
      target = index;
      track.scrollTo({
        left: snap(slides[index]),
        behavior: Math.abs(index - current) > 1 ? 'instant' : behavior
      });
      mark(index);
    };
    const settle = () => {
      const distance = (i) => Math.abs(snap(slides[i]) - track.scrollLeft);
      if (target >= 0 && distance(target) > 2) return;
      target = -1;
      const closest = slides.reduce((best, _, i) => (distance(i) < distance(best) ? i : best), current);
      if (closest !== current) mark(closest);
    };
    slides.forEach((slide, i) => slide.setAttribute('aria-label', `${i + 1} de ${total}`));
    if (line) {
      const e = IBMty.escapeHtml;
      line.innerHTML = slides
        .map(
          (slide) =>
            `<button type="button" class="month-line__item" data-status="${e(slide.dataset.status || '')}">` +
            `${e(slide.dataset.label)}<span class="visually-hidden">: ${e(slide.querySelector('h3')?.textContent.trim() || '')}</span></button>`
        )
        .join('');
      Array.from(line.children).forEach((item, index) => item.addEventListener('click', () => go(index)));
    }
    if (select && total > 1) {
      select.replaceChildren(
        ...slides.map((slide) => {
          const option = document.createElement('option');
          option.textContent = slide.dataset.label;
          return option;
        })
      );
      select.addEventListener('change', () => go(select.selectedIndex, 'instant'));
      picker.hidden = false;
    }
    if (nav) {
      nav.querySelector('[data-carousel-prev]')?.addEventListener('click', () => go(current - 1));
      nav.querySelector('[data-carousel-next]')?.addEventListener('click', () => go(current + 1));
    }
    ['pointerdown', 'touchstart', 'wheel', 'keydown'].forEach((type) =>
      track.addEventListener(
        type,
        () => {
          target = -1;
        },
        {
          passive: !0
        }
      )
    );
    let frame;
    track.addEventListener(
      'scroll',
      () => {
        if (frame) return;
        frame = requestAnimationFrame(() => {
          frame = 0;
          settle();
        });
      },
      {
        passive: !0
      }
    );
    if (total > 1) {
      const hint = document.createElement('p');
      hint.className = 'carousel-hint';
      hint.innerHTML = `${IBMty.icon('swipe')}<span>Desliza para ver más</span>`;
      root.append(hint);
      let reminder;
      let interacted = false;
      const dismiss = () => {
        interacted = true;
        hint.classList.add('is-dismissed');
        clearTimeout(reminder);
        reminder = setTimeout(() => hint.classList.remove('is-dismissed'), 12000);
      };
      ['pointerdown', 'keydown', 'click', 'wheel'].forEach((type) =>
        root.addEventListener(type, dismiss, { passive: !0 })
      );
      track.addEventListener(
        'scroll',
        () => {
          if (interacted) dismiss();
        },
        { passive: !0 }
      );
      nav?.addEventListener('click', dismiss);
      select?.addEventListener('change', dismiss);
      line?.addEventListener('click', dismiss);
    }
    new ResizeObserver(() => {
      settle();
      mark(current);
    }).observe(track);
    const card = new URL(location.href).searchParams.get('card');
    const linked = slides.findIndex((slide) => slide.id === (location.hash.slice(1) || card));
    const statuses = slides.map((slide) => slide.dataset.status);
    const upcoming = statuses.indexOf('upcoming');
    const fallback = upcoming >= 0 ? upcoming : Math.max(statuses.lastIndexOf('past'), 0);
    go(linked >= 0 ? linked : fallback, 'instant');
    root.dataset.carouselReady = '';
    if (linked >= 0 && card === slides[linked].id && !location.hash) {
      requestAnimationFrame(() =>
        slides[linked].scrollIntoView({ block: 'center', inline: 'nearest', behavior: 'instant' })
      );
    }
  }
  IBMty.register('component:carousel', {
    init() {
      document.querySelectorAll('[data-carousel]').forEach(start);
    }
  });
})((self.IBMty = self.IBMty || {}));
