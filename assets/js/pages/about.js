(function (IBMty) {
  'use strict';

  function ministryCard(item, app) {
    const e = app.escapeHtml;
    const symbols = { pin: '📍', clock: '🗓️' };
    const chips = item.chips
      .map(
        (chip) => `
            <li class="chip" data-share-part="" data-share-prefix="${e(symbols[chip.icon] || '')}">${app.icon(chip.icon)}${e(chip.text)}</li>`
      )
      .join('');
    return `
      <article class="carousel-slide slide-card leader-card" id="${e(item.id)}" data-share-scope="" data-label="${e(item.audience || item.ministry)}">
        <figure class="slide-card__media">
          <img class="slide-card__photo" src="${e(app.root + item.photo)}" alt="${e(item.photoAlt)}" width="1920" height="1080" loading="lazy" decoding="async">
        </figure>
        <div class="slide-card__body leader-card__body">
          <div class="leader-card__heading">
            <img class="leader-card__logo" src="${e(app.root + item.logo)}" alt="" width="64" height="64" loading="lazy" decoding="async">
            <div>
              <h3 class="leader-card__ministry">${e(item.ministry)}</h3>
              <p class="leader-card__names" data-share-part="">${e(item.names)}</p>
            </div>
          </div>${chips ? `<ul class="chips">${chips}</ul>` : ''}
          <p class="leader-card__text" data-share-part="">${e(item.text)}</p>
${IBMty.shareActions(app, item.flyer || item.logo, item.links, item.share)}
        </div>
      </article>`;
  }
  const MONTHS = [
    'enero',
    'febrero',
    'marzo',
    'abril',
    'mayo',
    'junio',
    'julio',
    'agosto',
    'septiembre',
    'octubre',
    'noviembre',
    'diciembre'
  ];
  const departure = (since) => {
    const [month, year] = since.toLowerCase().split(' ');
    return year ? Number(year) * 12 + MONTHS.indexOf(month) : Number(month) * 12;
  };

  function serving(since, now = new Date()) {
    const years = Math.floor((now.getFullYear() * 12 + now.getMonth() - departure(since)) / 12);
    return years < 1 ? 'Menos de 1 año' : `${years} ${years === 1 ? 'año' : 'años'}`;
  }

  function missionaryCard(item, app) {
    const e = app.escapeHtml;
    const since = item.since.replace(/^(\p{L}+) (\d{4})$/u, '$1 de $2');
    return `
      <li class="sending" data-lat="${e(item.location.lat)}" data-lng="${e(item.location.lng)}">
        <img class="sending__photo" data-src="${e(app.root + item.image)}" alt="" width="965" height="1080" loading="lazy" decoding="async">
        <div class="sending__body">
          <p class="sending__place">${IBMty.icon('pin')}${e(item.place)}</p>
          <h4 class="sending__family" data-map-title="">${e(item.title)}</h4>${item.names ? `<p class="sending__names">${e(item.names)}</p>` : ''}
        </div>
        <dl class="sending__facts">
          <div><dt>${IBMty.icon('calendar')}Salida</dt><dd>${e(since)}</dd></div>
          <div><dt>${IBMty.icon('clock')}Sirviendo</dt><dd>${e(serving(item.since))}</dd></div>
        </dl>
      </li>`;
  }
  const byDeparture = (records) => records.toSorted((a, b) => departure(a.since) - departure(b.since));

  const loadPhotos = (items) =>
    items.forEach((item) => {
      const photo = item.querySelector('[data-src]');
      if (!photo) return;
      photo.src = photo.dataset.src;
      photo.removeAttribute('data-src');
    });

  function stage() {
    const root = document.querySelector('[data-stage]');
    const list = root?.querySelector('[data-content="missionaries"]');
    const map = root?.querySelector('[data-map]');
    const nav = root?.querySelector('[data-stage-nav]');
    const items = list ? [...list.children].filter((item) => item.matches('.sending')) : [];
    if (!map || !nav || !items.length) return;
    if (!map.hasAttribute('data-map-ready')) {
      loadPhotos(items);
      return;
    }
    const count = nav.querySelector('[data-stage-count]');
    const prev = nav.querySelector('[data-stage-prev]');
    const next = nav.querySelector('[data-stage-next]');
    const line = nav.querySelector('[data-stage-line]');
    line.replaceChildren(...items.map(() => document.createElement('i')));
    let current = -1;

    function show(index, animate = !0) {
      if (index < 0 || index >= items.length || index === current) return;
      if (animate) list.dataset.direction = index < current ? 'back' : 'forward';
      current = index;
      items.forEach((item, i) => item.classList.toggle('is-current', i === index));
      loadPhotos(items.slice(Math.max(0, index - 1), index + 2));
      [...line.children].forEach((dot, i) => dot.classList.toggle('is-current', i === index));
      count.textContent = `${index + 1} de ${items.length}`;
      prev.classList.toggle('is-disabled', index === 0);
      next.classList.toggle('is-disabled', index === items.length - 1);
      prev.setAttribute('aria-disabled', String(index === 0));
      next.setAttribute('aria-disabled', String(index === items.length - 1));
      map.dispatchEvent(
        new CustomEvent('map:focus', {
          detail: {
            index,
            animate
          }
        })
      );
    }

    function release() {
      document.documentElement.style.overflowAnchor = 'none';
      const box = root.getBoundingClientRect();
      const edge = box.top + box.bottom > 0 ? 'top' : 'bottom';
      root.removeAttribute('data-stage-ready');
      map.hidden = !0;
      nav.hidden = !0;
      items.forEach((item) => item.classList.remove('is-current'));
      loadPhotos(items);
      window.scrollBy({
        top: root.getBoundingClientRect()[edge] - box[edge],
        behavior: 'instant'
      });
    }
    prev.addEventListener('click', () => show(current - 1));
    next.addEventListener('click', () => show(current + 1));
    root.addEventListener('keydown', (event) => {
      if (!root.hasAttribute('data-stage-ready') || !event.target.closest('[data-map-cover]')) return;
      if (event.key === 'ArrowLeft') show(current - 1);
      else if (event.key === 'ArrowRight') show(current + 1);
      else return;
      event.preventDefault();
    });
    IBMty.swipe(root.querySelector('[data-map-cover]'), (step) => {
      if (root.hasAttribute('data-stage-ready')) show(current + step);
    });
    map.addEventListener('map:select', (event) => show(event.detail.index));
    map.addEventListener('map:unavailable', release);
    root.setAttribute('data-stage-ready', '');
    nav.hidden = !1;
    show(0, !1);
  }

  function contactLinks(church) {
    const list = document.querySelector('.contact-links');
    const directory = document.querySelector('.footer-list[aria-labelledby="footer-contact"]');
    if (!list || !directory) return;
    for (const source of directory.querySelectorAll('a[href^="tel:"], a[href^="mailto:"]')) {
      if (source.protocol === 'tel:' ? church.phone : church.email) continue;
      const item = document.createElement('li');
      const link = source.cloneNode(true);
      link.className = 'btn-app btn-app--outline contact-link';
      item.append(link);
      list.append(item);
    }
  }

  function note(selector, text) {
    const root = document.querySelector(selector);
    const p = document.createElement('p');
    p.setAttribute('role', 'status');
    p.textContent = text;
    (root.closest('[data-carousel]') || root).after(p);
  }
  const LISTS = [
    ['ministries', ministryCard],
    ['missionaries', missionaryCard, byDeparture]
  ];
  IBMty.register('page:about', {
    serving,
    async prepare(app) {
      await Promise.all(
        LISTS.map(async ([name, template, order = (records) => records]) => {
          const selector = `[data-content="${name}"]`;
          try {
            const records = await app.content.load(name);
            app.content.fill(selector, order(records), (item) => template(item, app));
            if (!records.length) note(selector, 'Aún no hay información.');
          } catch (error) {
            console.warn(`IBMty: ${name} unavailable`, error);
            note(selector, 'No se cargó la lista. Vuelve a cargar la página.');
          }
        })
      );
    },
    init(app) {
      contactLinks(app.config.church);
      document.querySelectorAll('[data-years-since]').forEach((el) => {
        el.textContent = String(new Date().getFullYear() - Number(el.dataset.yearsSince));
      });
      stage();
    }
  });
})((self.IBMty = self.IBMty || {}));
