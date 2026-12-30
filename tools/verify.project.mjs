import { readdirSync, readFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import vm from 'node:vm';

function pageModule(ROOT, page) {
  let module;
  vm.runInNewContext(readFileSync(join(ROOT, `assets/js/pages/${page}.js`), 'utf8'), {
    self: {
      IBMty: {
        register: (_, value) => {
          module = value;
        }
      }
    }
  });
  return module;
}
const BLOCKS = ['skip link', 'header', 'footer', 'tabbar', 'boot'];
export default {
  namespace: 'IBMty',
  chrome: {
    reference: 'index.html',
    blocks: {
      'skip link': /<a class="?skip-link[^>]*>[\s\S]*?<\/a>/,
      'service times': /<div class=services>[\s\S]*?<\/div>/,
      header: /<header class="?site-header"?>[\s\S]*?<\/header>/,
      footer: /<footer class="?site-footer"?>[\s\S]*?<\/footer>/,
      tabbar: /<nav class="?tabbar"?[\s\S]*?<\/nav>/,
      boot: /<script src="?[^>]*boot\/theme\.js"?><\/script>\s*<script src="?[^>]*boot\/pwa-launch\.js"?><\/script>/
    },
    pages: Object.fromEntries(
      [
        'pages/about.html',
        'pages/salvation.html',
        'pages/donate.html',
        'pages/privacy.html',
        'app/settings.html',
        'app/offline.html'
      ].map((page) => [page, page === 'pages/about.html' ? [...BLOCKS, 'service times'] : BLOCKS])
    )
  },
  checks: {
    'section-links'({ ROOT, fail }) {
      const target = {
        getBoundingClientRect: () => ({
          top: 600 - sandbox.scrollY
        })
      };
      let module, type, again;
      const sandbox = {
        self: {
          IBMty: {
            register: (_, value) => {
              module = value;
            }
          }
        },
        window: {},
        location: {},
        document: {
          querySelector: () => null,
          getElementById: (id) => (id === 'á' ? target : null)
        },
        performance: {
          getEntriesByType: () => [
            {
              type
            }
          ]
        },
        getComputedStyle: () => ({
          scrollPaddingTop: '96px'
        }),
        DOMMatrix: class {
          m42 = 28;
        },
        addEventListener() {},
        setTimeout: (callback) => {
          again = callback;
        },
        scrollTo: ({ top }) => {
          sandbox.scrollY = top;
        }
      };
      vm.runInNewContext(readFileSync(join(ROOT, 'assets/js/components/animations.js'), 'utf8'), sandbox);
      const cases = [
        ['', 'navigate', 100],
        ['#%', 'navigate', 100],
        ['#%E0%A4%A', 'navigate', 100],
        ['#%C3%A1', 'reload', 100],
        ['#%C3%A1', 'navigate', 476]
      ];
      for (const [hash, how, expected] of cases) {
        sandbox.location.hash = hash;
        sandbox.scrollY = 100;
        type = how;
        module.init();
        if (expected !== 100) {
          sandbox.scrollY -= 72;
          again?.();
        }
        if (sandbox.scrollY !== expected)
          fail(`section links: ${how} to «${hash}» ends at ${sandbox.scrollY}, expected ${expected}`);
      }
    },
    swipe({ ROOT, fail }) {
      const on = {};
      let step;
      const sandbox = {
        self: {},
        navigator: {
          userAgent: ''
        },
        document: {
          documentElement: {
            dataset: {}
          },
          addEventListener() {}
        }
      };
      vm.runInNewContext(readFileSync(join(ROOT, 'assets/js/core/app.js'), 'utf8'), sandbox);
      sandbox.self.IBMty.swipe(
        {
          addEventListener: (type, fn) => {
            on[type] = fn;
          }
        },
        (value) => {
          step = value;
        }
      );
      const cases = [
        [-49, 0, 1, 1],
        [49, 0, 1, -1],
        [-48, 0, 1, 0],
        [-100, 66, 1, 1],
        [-100, 67, 1, 0],
        [0, -200, 1, 0],
        [-100, 0, 2, 0]
      ];
      for (const [clientX, clientY, fingers, expected] of cases) {
        step = 0;
        on.touchstart({
          touches: Array(fingers).fill({
            clientX: 0,
            clientY: 0
          })
        });
        on.touchend({
          changedTouches: [
            {
              clientX,
              clientY
            }
          ]
        });
        if (step !== expected)
          fail(`swipe: ${clientX},${clientY} with ${fingers} finger(s) gave ${step}, expected ${expected}`);
      }
    },
    disclosures({ ROOT, fail }) {
      let module, click;
      const events = {};
      const toggleAll = {
        setAttribute() {},
        querySelector: () => ({}),
        addEventListener: (_, fn) => {
          click = fn;
        }
      };
      const panels = ['a', 'b'].map((id) => ({
        id,
        open: !1,
        addEventListener() {}
      }));
      const sandbox = {
        self: {
          IBMty: {
            register: (_, value) => {
              module = value;
            }
          }
        },
        document: {
          querySelectorAll: () => panels,
          querySelector: () => toggleAll
        },
        window: {
          addEventListener: (name, fn) => {
            events[name] = fn;
          }
        },
        location: {
          hash: '#b'
        }
      };
      vm.runInNewContext(readFileSync(join(ROOT, 'assets/js/components/disclosure.js'), 'utf8'), sandbox);
      module.init();
      if (panels[0].open || !panels[1].open) fail('disclosure: the fragment did not open only its panel');
      click();
      if (!panels.every((panel) => panel.open)) fail('disclosure: open all left a panel closed');
      click();
      if (panels.some((panel) => panel.open)) fail('disclosure: close all left a panel open');
      events.beforeprint();
      if (!panels.every((panel) => panel.open)) fail('disclosure: printing left a closed panel');
    },
    navigation({ ROOT, fail, walk, rel }) {
      const destinations = {
        home: 'index.html',
        about: 'pages/about.html',
        salvation: 'pages/salvation.html',
        donate: 'pages/donate.html',
        settings: 'app/settings.html'
      };
      const attribute = (tag, name) => {
        const match = tag.match(new RegExp(`\\b${name}=(?:"([^"]*)"|'([^']*)'|([^\\s>]+))`));
        return match ? (match[1] ?? match[2] ?? match[3]) : '';
      };
      for (const file of walk(ROOT, (path) => path.endsWith('.html'))) {
        const html = readFileSync(file, 'utf8');
        for (const [nav] of html.matchAll(/<nav\b[\s\S]*?<\/nav>/g)) {
          const classes = attribute(nav, 'class').split(/\s+/);
          const tabbar = classes.includes('tabbar');
          if (!tabbar && !classes.includes('navbar') && attribute(nav, 'aria-labelledby') !== 'footer-pages') continue;
          const expected = tabbar
            ? Object.keys(destinations)
            : Object.keys(destinations).filter((key) => key !== 'settings');
          const links = [...nav.matchAll(/<a\b[^>]*>/g)]
            .map(([tag]) => ({
              key: attribute(tag, 'data-page-link'),
              href: attribute(tag, 'href')
            }))
            .filter((link) => link.key);
          if (links.map((link) => link.key).join(',') !== expected.join(','))
            fail(`navigation: ${rel(file)} inconsistent page order`);
          for (const link of links) {
            if (!destinations[link.key] || resolve(dirname(file), link.href) !== join(ROOT, destinations[link.key]))
              fail(`navigation: ${rel(file)} incorrect ${link.key} destination`);
          }
        }
      }
    },
    sharedStyles({ ROOT, fail }) {
      const linked = (page) =>
        [
          ...readFileSync(join(ROOT, page), 'utf8').matchAll(
            /<link rel="?stylesheet"? href="?[^\s>]*?assets\/css\/((?:core|components)\/[\w-]+\.css)/g
          )
        ].map(([, sheet]) => sheet);
      const reference = linked('index.html');
      for (const dir of ['core', 'components']) {
        for (const name of readdirSync(join(ROOT, 'assets/css', dir))) {
          if (name.endsWith('.css') && !reference.includes(`${dir}/${name}`))
            fail(`shared styles: index.html does not link assets/css/${dir}/${name}`);
        }
      }
      for (const page of [
        'pages/about.html',
        'pages/salvation.html',
        'pages/donate.html',
        'pages/privacy.html',
        'app/settings.html',
        'app/offline.html'
      ]) {
        if (linked(page).join() !== reference.join())
          fail(`shared styles: ${page} links different shared stylesheets than index.html`);
      }
    },
    scriptOrder({ ROOT, fail, walk, rel }) {
      const folders = ['boot', 'core', 'i18n/en', 'pwa', 'services', 'components', 'pages'];
      const seen = new Map();
      for (const file of walk(ROOT, (path) => path.endsWith('.html'))) {
        const scripts = [
          ...readFileSync(file, 'utf8').matchAll(/<script[^>]*? src="?[^\s">]*?assets\/js\/([\w/-]+)\.js/g)
        ].map(([, name]) => name);
        scripts.forEach((first, index) => {
          for (const second of scripts.slice(index + 1)) {
            if (folders.indexOf(dirname(first)) > folders.indexOf(dirname(second)))
              fail(`script order: ${rel(file)} loads ${first} before ${second}`);
            const other = seen.get(`${second} ${first}`);
            if (other) fail(`script order: ${rel(file)} loads ${first} before ${second}, unlike ${other}`);
            seen.set(`${first} ${second}`, rel(file));
          }
        });
      }
    },
    lazyScripts({ ROOT, fail, walk, rel }) {
      const precache = readFileSync(join(ROOT, 'service-worker/precache-manifest.js'), 'utf8');
      for (const file of walk(ROOT, (path) => /\/assets\/js\/.*\.js$/.test(path))) {
        for (const [, path] of readFileSync(file, 'utf8').matchAll(/loadScript\('([^']+)'\)/g)) {
          if (!precache.includes(`"${path}": `))
            fail(`lazy scripts: ${rel(file)} loads ${path}, missing from precache`);
        }
      }
    },
    serviceWorkerConfig({ ROOT, fail }) {
      const sandbox = {
        self: {
          IBMTY_RELEASE: {
            version: '0'
          }
        }
      };
      vm.runInNewContext(readFileSync(join(ROOT, 'service-worker/config.js'), 'utf8'), sandbox);
      if (!sandbox.self.IBMtySW?.config?.caches)
        fail('service worker: service-worker/config.js did not define IBMtySW.config (the worker would not install)');
    },
    icons({ ROOT, fail, walk, rel }) {
      const precache = readFileSync(join(ROOT, 'service-worker/precache-manifest.js'), 'utf8');
      const sprite = (path, sizes) => {
        const svg = readFileSync(join(ROOT, path), 'utf8');
        const drawn = new Set();
        const used = new Set();
        for (const [, name, size] of svg.matchAll(/<symbol id="([a-z][a-z0-9-]*)" viewBox="0 0 (\d+ \d+)">/g)) {
          if (drawn.has(name)) fail(`icons: duplicate symbol #${name} in ${path}`);
          if (!sizes.includes(size)) fail(`icons: invalid viewBox for #${name} in ${path}`);
          drawn.add(name);
        }
        if (drawn.size !== (svg.match(/<symbol\b/g) || []).length) fail(`icons: invalid name or viewBox in ${path}`);
        for (const [, comment] of svg.matchAll(/<!--([\s\S]*?)-->/g)) {
          if (comment.includes('--')) fail(`icons: invalid XML comment in ${path}`);
        }
        if (!precache.includes(`"${path}": `)) fail(`icons: ${path} is missing from precache`);
        return {
          check(file, name) {
            if (!drawn.has(name)) fail(`icons: ${rel(file)} uses #${name}, missing from ${path}`);
            used.add(name);
          },
          count() {
            for (const name of drawn) {
              if (!used.has(name)) fail(`icons: unused symbol #${name} in ${path}`);
            }
            return drawn.size;
          }
        };
      };
      const icons = sprite('assets/icons/ui.svg', ['24 24']);
      const art = sprite('assets/icons/illustrations.svg', ['96 80', '64 64', '340 224', '520 150']);
      for (const file of walk(
        ROOT,
        (file) => file.endsWith('.html') || /\/assets\/(?:js|data)\/.*\.(?:js|json)$/.test(file)
      )) {
        const text = readFileSync(file, 'utf8');
        if (/\bfa-(?:solid|brands)\b/.test(text)) fail(`icons: font icon in ${rel(file)}`);
        for (const [, name] of text.matchAll(/(?:ui\.svg#|\.icon\(['"]|"icon"\s*:\s*")([^"'<> \s]+)/g))
          icons.check(file, name);
        for (const [, name] of text.matchAll(/illustrations\.svg#(?!\$\{)([^"'<> \s]+)/g)) art.check(file, name);
        for (const [, name] of text.matchAll(/\.noticeArt\(['"]([a-z-]+)['"]\)/g)) art.check(file, `${name}-art`);
      }
      return `${icons.count()} icons, ${art.count()} illustration layers`;
    },
    vendorSubsets({ ROOT, fail, walk, rel }) {
      const read = (path) => readFileSync(join(ROOT, path), 'utf8');
      const defines = (css, name) => new RegExp(`\\.${name}(?![\\w-])`).test(css);
      const full = read('vendor/bootstrap/5.3.9/css/bootstrap.min.css');
      const subset = read('assets/css/core/bootstrap-subset.css') + read('assets/css/core/utilities.css');
      for (const file of walk(
        ROOT,
        (path) => /\.(html|js|json)$/.test(path) && !path.includes('/tools/') && !path.endsWith('skills-lock.json')
      )) {
        const text = readFileSync(file, 'utf8');
        const used = new Set();
        for (const [, quoted, bare] of text.matchAll(/\bclass(?:Name)?\s*=\s*(?:\\?["'`]([^"'`]*)|([\w-]+))/g)) {
          for (const name of (quoted ?? bare).split(/\s+/)) if (/^[a-z][\w-]*$/.test(name)) used.add(name);
        }
        for (const name of used) {
          if (defines(full, name) && !defines(subset, name))
            fail(`vendor subset: ${rel(file)} uses .${name}, missing in assets/css/core/`);
        }
      }
    },
    countdown({ ROOT, fail }) {
      const sandbox = {
        self: {},
        Intl,
        Date,
        Number,
        String,
        Object
      };
      sandbox.self.IBMty = {
        register: () => {}
      };
      vm.createContext(sandbox);
      for (const file of ['assets/js/core/version.js', 'assets/js/core/config.js', 'assets/js/core/schedule.js']) {
        vm.runInContext(readFileSync(join(ROOT, file), 'utf8'), sandbox, {
          filename: file
        });
      }
      const config = sandbox.self.IBMty.config;
      const untilService = (now) => sandbox.self.IBMty.schedule.serviceState(now, config).untilStart;
      const cases = [
        ['2026-10-25T16:59:00Z', 60],
        ['2026-10-25T17:00:00Z', 0],
        ['2026-10-25T18:29:59Z', 0],
        ['2026-10-25T18:30:00Z', 7 * 86400 - 90 * 60],
        ['2026-10-21T17:00:00Z', 4 * 86400]
      ];
      for (const [iso, expected] of cases) {
        const actual = untilService(new Date(iso));
        if (actual !== expected) fail(`countdown: ${iso} gave ${actual}s, expected ${expected}s`);
      }
    },
    'event-dates'({ ROOT, fail }) {
      const { isPast } = pageModule(ROOT, 'home');
      const cases = [
        ['2026-12-05', '2026-12-06', '2026-12-06', !1],
        ['2026-12-05', '2026-12-06', '2026-12-07', !0],
        ['2026-12-05', undefined, '2026-12-05', !1],
        ['2026-07', undefined, '2026-07-31', !1],
        ['2026-07', undefined, '2026-08-01', !0]
      ];
      for (const [datetime, end, today, expected] of cases) {
        if (
          isPast(
            {
              datetime,
              end
            },
            today
          ) !== expected
        )
          fail(
            `event dates: ${datetime} to ${end || datetime} seen on ${today} should be ${expected ? 'past' : 'upcoming'}`
          );
      }
      const valid = (date) => /^\d{4}-\d{2}(-\d{2})?$/.test(date) && !Number.isNaN(Date.parse(date));
      for (const { id, datetime, end = datetime } of JSON.parse(
        readFileSync(join(ROOT, 'assets/data/events.json'), 'utf8')
      )) {
        if (!valid(datetime) || !valid(end) || end < datetime)
          fail(
            `event dates: ${id} needs datetime (2026-12-05, or 2026-12 without a day) and, when it lasts several days, end`
          );
      }
    },
    'missionary-years'({ ROOT, fail }) {
      const { serving } = pageModule(ROOT, 'about');
      const cases = [
        ['Noviembre 2024', '2027-01-02T12:00', '2 años'],
        ['Enero 2017', '2027-01-02T12:00', '10 años'],
        ['Diciembre 2025', '2026-12-01T12:00', '1 año'],
        ['Diciembre 2025', '2026-11-30T12:00', 'Menos de 1 año'],
        ['2026', '2026-12-31T12:00', 'Menos de 1 año']
      ];
      for (const [since, now, expected] of cases) {
        const actual = serving(since, new Date(now));
        if (actual !== expected)
          fail(`missionary years: since ${since}, on ${now.slice(0, 10)} gave ${actual}, expected ${expected}`);
      }
    },
    'latest-video'({ ROOT, fail }) {
      const modules = {};
      const sandbox = {
        self: {
          IBMty: {
            register: (name, module) => {
              modules[name] = module;
            }
          }
        },
        Date
      };
      vm.createContext(sandbox);
      vm.runInContext(readFileSync(join(ROOT, 'assets/js/components/video.js'), 'utf8'), sandbox);
      const { pickLatest, isFresh } = modules['component:video'];
      const stream = (id, status, ended) => ({
        id,
        snippet: {
          title: id,
          liveBroadcastContent: status
        },
        liveStreamingDetails: ended
          ? {
              actualEndTime: ended
            }
          : {}
      });
      const upload = (id) => ({
        id,
        snippet: {
          title: id,
          liveBroadcastContent: 'none'
        }
      });
      const picks = [
        [[upload('video'), stream('sunday2', 'none', 'x'), stream('sunday1', 'none', 'x')], 'sunday2'],
        [[upload('video'), stream('now', 'live'), stream('sunday1', 'none', 'x')], 'now'],
        [[stream('next', 'upcoming'), stream('sunday1', 'none', 'x')], 'sunday1'],
        [[upload('video'), stream('next', 'upcoming')], null]
      ];
      for (const [items, expected] of picks) {
        const actual = pickLatest(items)?.id ?? null;
        if (actual !== expected) fail(`latest-video: expected ${expected}, got ${actual}`);
      }
      const H = 3600 * 1000,
        now = 1_000_000 * H;
      const idle = {
        live: !1,
        sinceStart: 3 * 3600
      };
      const live = {
        live: !0,
        sinceStart: 600
      };
      const fresh = [
        [now - 1 * H, idle, !0],
        [now - 2 * H, idle, !1],
        [now - 60 * 1000, live, !0],
        [now - 3 * 60 * 1000, live, !1]
      ];
      for (const [at, state, expected] of fresh) {
        if (isFresh(at, now, state, 90) !== expected)
          fail(`latest-video: isFresh(${(now - at) / 60000} min, live=${state.live}) != ${expected}`);
      }
    }
  }
};
