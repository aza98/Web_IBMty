(function (IBMty) {
  'use strict';
  const ORIGIN = [25.6866, -100.3161];
  const nearOrigin = (lng) => (lng - ORIGIN[1] > 180 ? lng - 360 : lng - ORIGIN[1] < -180 ? lng + 360 : lng);

  function arc(to) {
    const [lat0, lng0] = ORIGIN;
    const [lat1, lng1] = to;
    const side = 0.18 * (Math.sign(lng1 - lng0) || 1);
    const control = [(lat0 + lat1) / 2 + (lng1 - lng0) * side, (lng0 + lng1) / 2 - (lat1 - lat0) * side];
    const points = [];
    for (let i = 0; i <= 48; i++) {
      const t = i / 48;
      const u = 1 - t;
      points.push([
        u * u * lat0 + 2 * u * t * control[0] + t * t * lat1,
        u * u * lng0 + 2 * u * t * control[1] + t * t * lng1
      ]);
    }
    return points;
  }
  const clusterIcon = (cluster) =>
    L.divIcon({
      className: 'map-cluster',
      html: `<span>${cluster.getChildCount()}</span><span class="visually-hidden"> familias misioneras. Acercar mapa</span>`,
      iconSize: [44, 44]
    });

  function start(el) {
    const list = document.getElementById(el.dataset.mapList);
    const items = Array.from(list?.querySelectorAll('[data-lat][data-lng]') || []);
    el.hidden = !items.length;
    if (el.hidden) return;
    el.dataset.mapReady = '';
    const fail = (error) =>
      setTimeout(() => {
        if (error) console.warn('IBMty: map unavailable', error);
        delete el.dataset.mapReady;
        el.dispatchEvent(new CustomEvent('map:unavailable'));
      }, 1000);
    let index;
    let focus;
    const nearby = new IntersectionObserver(
      async (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        nearby.disconnect();
        try {
          await IBMty.loadScript('vendor/leaflet/1.9.4/leaflet.js');
          await IBMty.loadScript('vendor/leaflet-markercluster/1.5.3/leaflet.markercluster.js');
          focus = draw(el, items, fail);
          focus(index, false);
        } catch (error) {
          fail(error);
        }
      },
      { rootMargin: '50% 0px' }
    );
    el.addEventListener('map:focus', ({ detail }) => {
      if (index === undefined) nearby.observe(el);
      index = detail.index;
      focus?.(index, detail.animate);
    });
  }

  function draw(el, items, fail) {
    const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
    const minimumZoom = () => Math.max(1, Math.ceil(Math.log2(Math.max(el.clientWidth, el.clientHeight) / 256)));
    const map = L.map(el, {
      zoomControl: !1,
      attributionControl: !1,
      scrollWheelZoom: !1,
      dragging: !L.Browser.mobile,
      minZoom: minimumZoom(),
      maxBounds: [
        [-85.051129, ORIGIN[1] - 180],
        [85.051129, ORIGIN[1] + 180]
      ],
      maxBoundsViscosity: 1,
      zoomAnimation: !reduced(),
      zoomAnimationThreshold: 1,
      fadeAnimation: !reduced(),
      markerZoomAnimation: !reduced()
    });
    L.control
      .zoom({
        position: 'topright',
        zoomInTitle: 'Acercar',
        zoomOutTitle: 'Alejar'
      })
      .addTo(map);
    const attribution = L.control
      .attribution({
        position: 'bottomright',
        prefix: !1
      })
      .addTo(map);
    const tiles = L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 18,
      crossOrigin: !0,
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
    }).addTo(map);
    L.marker(ORIGIN, {
      icon: L.divIcon({
        className: 'map-origin',
        iconSize: [32, 32]
      }),
      interactive: !1,
      keyboard: !1
    })
      .bindTooltip('Monterrey', {
        permanent: !0,
        direction: 'bottom',
        offset: [0, 10],
        className: 'map-origin__label'
      })
      .addTo(map);
    map.on('moveend', () => {
      const origin = map.latLngToContainerPoint(ORIGIN);
      el.classList.toggle('is-world', map.getZoom() === 1);
      el.classList.toggle('near-zoom', origin.x > el.clientWidth - 104 && origin.y < 148);
    });
    const route = L.polyline([], {
      className: 'map-route',
      interactive: !1
    }).addTo(map);
    const cluster = L.markerClusterGroup({
      showCoverageOnHover: !1,
      maxClusterRadius: 60,
      animate: !reduced(),
      iconCreateFunction: clusterIcon
    }).addTo(map);
    const markers = items.map((item, index) => {
      const marker = L.marker([Number(item.dataset.lat), nearOrigin(Number(item.dataset.lng))], {
        icon: L.divIcon({
          className: 'map-marker',
          iconSize: [44, 44]
        }),
        title: item.querySelector('[data-map-title]').textContent,
        keyboard: !0
      });
      marker.on('click', () =>
        el.dispatchEvent(
          new CustomEvent('map:select', {
            detail: { index }
          })
        )
      );
      cluster.addLayer(marker);
      return marker;
    });
    el.addEventListener('keydown', (event) => {
      if (!['Enter', ' '].includes(event.key) || !event.target.matches('.leaflet-marker-icon')) return;
      event.preventDefault();
      event.target.click();
    });
    let current;

    function markSelection() {
      const active = cluster.getVisibleParent(markers[current])?.getElement();
      el.querySelectorAll('.leaflet-marker-icon.is-current').forEach((icon) => {
        if (icon !== active) icon.classList.remove('is-current');
      });
      active?.classList.add('is-current');
    }
    map.whenReady(() => map.on('moveend', markSelection));
    cluster.on('animationend spiderfied unspiderfied', markSelection);

    function focus(index, animate) {
      const marker = markers[index];
      current = index;
      const path = arc([marker.getLatLng().lat, marker.getLatLng().lng]);
      route.setLatLngs(path);
      const narrow = el.clientWidth < 320;
      const west = marker.getLatLng().lng < ORIGIN[1];
      const corner = !west && marker.getLatLng().lat < ORIGIN[0] ? 'bottomleft' : 'bottomright';
      if (attribution.getPosition() !== corner) attribution.setPosition(corner);
      const top = el.clientHeight >= 320 ? 114 : 82;
      const fit = {
        paddingTopLeft: [narrow ? (west ? 36 : 54) : 48, top],
        paddingBottomRight: narrow ? [64, 54] : [68, 60],
        maxZoom: 5
      };
      map.fitBounds(L.latLngBounds(path), {
        ...fit,
        animate: animate && !reduced(),
        duration: 0.16
      });
      markSelection();
    }
    let resizing;
    map.on('resize', () => {
      map.setMinZoom(minimumZoom());
      clearTimeout(resizing);
      resizing = setTimeout(() => focus(current, !1), 150);
    });
    new ResizeObserver(() => map.invalidateSize({ animate: !1 })).observe(el);
    let loaded = !1;
    tiles.once('tileload', () => {
      loaded = !0;
    });
    tiles.once('load', () => {
      if (!loaded) fail();
    });
    return focus;
  }
  IBMty.register('component:map', {
    init(app) {
      if (!app.config.features.map) return;
      document.querySelectorAll('[data-map]').forEach(start);
    }
  });
})((self.IBMty = self.IBMty || {}));
