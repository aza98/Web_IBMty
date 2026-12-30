(function (IBMty) {
  'use strict';

  const isPast = ({ datetime, end = datetime }, today) => today.slice(0, end.length) > end;

  function eventCard(item, app, today) {
    const e = app.escapeHtml;
    const past = isPast(item, today);
    return `
      <article class="carousel-slide slide-card event-card" id="${e(item.id)}" data-share-scope="" data-label="${e(item.label)}" data-status="${past ? 'past' : 'upcoming'}">
        <div class="slide-card__media">
          <img class="slide-card__photo" src="${e(app.root + item.image)}" alt="${e(item.imageAlt)}" width="1920" height="1080"${item.lazy ? ' loading="lazy"' : ''} decoding="async">
        </div>
        <div class="slide-card__body event-card__body">
          <h3 class="event-card__title">${e(item.title)}</h3>
          <p class="event-card__meta" data-share-part=""${past ? '' : ' data-share-prefix="📅"'}>
            <time datetime="${e(item.datetime)}">${app.icon('calendar')}${e(item.date)}</time>${item.place ? ` <span class="nowrap">${app.icon('pin')}${e(item.place)}</span>` : ''}
          </p>
          <p class="event-card__text" data-share-part="">${e(item.text)}</p>
        </div>
        <div class="event-card__footer">
          <span class="event-card__perforation" aria-hidden="true"><span></span></span>
          <span data-share-part="" class="event-status${past ? '' : ' event-status--upcoming'}">${past ? app.icon('check') : app.icon('clock')}${past ? 'Concluido' : 'Próximamente'}</span>
${IBMty.shareActions(app, item.image, item.links, item.share)}
        </div>
      </article>`;
  }
  const pad = (value) => String(value).padStart(2, '0');

  function countdown(app) {
    const root = document.querySelector('[data-countdown]');
    if (!root) return;
    const fields = {
      days: root.querySelector('[data-unit="days"]'),
      hours: root.querySelector('[data-unit="hours"]'),
      minutes: root.querySelector('[data-unit="minutes"]'),
      seconds: root.querySelector('[data-unit="seconds"]')
    };
    const update = (unit, value) => {
      const text = pad(value);
      if (fields[unit].textContent !== text) fields[unit].textContent = text;
    };
    const tick = () => {
      if (document.hidden) return;
      const { live, untilStart: left } = app.schedule.serviceState(new Date(), app.config);
      const state = live ? 'live' : 'waiting';
      if (root.dataset.state !== state) root.dataset.state = state;
      update('days', Math.floor(left / 86400));
      update('hours', Math.floor(left / 3600) % 24);
      update('minutes', Math.floor(left / 60) % 60);
      update('seconds', left % 60);
    };
    document.addEventListener('visibilitychange', tick);
    tick();
    setInterval(tick, 1000);
  }

  IBMty.register('page:home', {
    isPast,
    async prepare(app) {
      const root = document.querySelector('[data-content="events"]');
      try {
        const events = await app.content.load('events');
        const today = new Date().toLocaleDateString('sv-SE', {
          timeZone: app.config.timeZone
        });
        app.content.fill('[data-content="events"]', events, (item) => eventCard(item, app, today));
        if (events.length) {
          const intro = document.querySelector('[data-events-intro]');
          if (!root.querySelector('[data-status="upcoming"]')) {
            const ticket = document.querySelector('[data-events-ticket]');
            const year = ticket.querySelector('time').dateTime;
            ticket.hidden = today.slice(0, 4) > year || events.some((item) => item.datetime.startsWith(year));
            intro.textContent = ticket.hidden
              ? 'Mientras llegan las nuevas fechas, elige un mes para recordar lo que vivimos.'
              : 'Elige un mes y descubre qué hicimos.';
          }
          intro.hidden = false;
          return;
        }
        root.textContent = 'Aún no hay fechas. Consulta los horarios del domingo.';
      } catch {
        root.textContent = 'No pudimos cargar los carteles.';
        const retry = document.createElement('button');
        retry.type = 'button';
        retry.className = 'btn-app btn-app--outline';
        retry.innerHTML = app.icon('refresh');
        retry.append('Recargar');
        retry.addEventListener('click', () => location.reload());
        root.append(retry);
      }
    },
    init(app) {
      const links = document.querySelectorAll('[data-href-en]');
      links.forEach((link) => {
        link.dataset.hrefEs = link.getAttribute('href');
      });
      const localize = () =>
        links.forEach((link) => {
          link.href = app.i18n.lang === 'en' ? link.dataset.hrefEn : link.dataset.hrefEs;
        });
      localize();
      app.on('language-change', localize);
      window.addEventListener('pageswap', ({ viewTransition }) => {
        viewTransition?.ready.catch(() => {});
        viewTransition?.skipTransition();
      });
      countdown(app);
    }
  });
})((self.IBMty = self.IBMty || {}));
