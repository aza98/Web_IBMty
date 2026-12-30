import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { runInNewContext } from 'node:vm';

const output = process.argv[2];
const read = (path) => readFileSync(path, 'utf8');
const escape = (value) => value.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;');
const worker = { self: {} };
runInNewContext(read('service-worker/precache-manifest.js'), worker);
const { pages } = worker.self.IBMtySW.precacheManifest;

const feeds = {
  'index.html': ['events', 'evento-'],
  'pages/about.html': ['ministries', 'ministerio-']
};

function save(path, html) {
  const target = join(output, 'social', path);
  mkdirSync(dirname(target), { recursive: true });
  writeFileSync(target, html);
}

for (const path of pages) {
  const html = read(path);
  const texts = new Map();
  const i18n = {
    add(lang, dictionary) {
      for (const name of dictionary.keep || []) texts.set(name, name);
      for (const [key, value] of Object.entries(dictionary.texts)) texts.set(key, value);
    }
  };
  for (const [, script] of html.matchAll(/src=(?:\.\.\/)?(assets\/js\/i18n\/en\/[\w-]+\.js)>/g)) {
    runInNewContext(read(script), { self: { IBMty: { i18n } } });
  }
  const translate = (source) => {
    const value = texts.get(source);
    if (!value) throw new Error(`${path}: missing translation for ${source}`);
    return escape(value);
  };
  function render(lang, card) {
    return html.replace(/<meta (?:property|name)="((?:og|twitter):[^"]+)" content="([^"]+)">/g, (tag, key, source) => {
      const field = key.slice(key.indexOf(':') + 1);
      const original = card?.[field] ?? source;
      const spanish = escape(original);
      const spanishTag = tag.replace(`content="${source}"`, () => `content="${spanish}"`);
      if (lang === 'es') return spanishTag;

      let value;
      if (key === 'og:locale') value = 'en_US';
      else if (key === 'og:url') {
        const url = new URL(original);
        url.searchParams.set('lang', lang);
        value = escape(url.href);
      } else if (field === 'image') {
        if (card) return spanishTag;
        value = source.replace(/\.jpg$/, '-en.jpg');
        if (!existsSync(new URL(value).pathname.slice(1))) throw new Error(`Missing image: ${value}`);
      } else if (['title', 'description', 'image:alt', 'site_name'].includes(field)) {
        value = translate(original);
      } else return spanishTag;
      return spanishTag.replace(`content="${spanish}"`, () => `content="${value}" data-es="${spanish}"`);
    });
  }

  const localized = render('en');
  if (!localized.includes('property="og:locale" content="en_US"')) throw new Error(`Missing social tags in ${path}`);
  save(path, localized);

  if (!feeds[path]) continue;
  const [feed, prefix] = feeds[path];
  const base = html.match(/property="og:url" content="([^"]+)"/)[1];
  const imageBase = html.match(/property="og:image" content="([^"]+)"/)[1];
  const ids = new Set();
  for (const item of JSON.parse(read(`assets/data/${feed}.json`))) {
    const { id } = item;
    if (!id.startsWith(prefix) || !/^[a-z0-9-]+$/.test(id) || ids.has(id)) throw new Error(`Invalid card: ${id}`);
    ids.add(id);
    const poster = feed === 'events' || Boolean(item.flyer);
    const file = `assets/images/social/cards/${id}${poster ? '-preview' : ''}.jpg`;
    if (!existsSync(file)) throw new Error(`Missing image: ${file}`);
    const card = {
      url: `${base}?card=${id}&lang=es`,
      title: item.title || item.ministry,
      description: item.text,
      card: item.flyer ? 'summary' : 'summary_large_image',
      image: new URL(file, new URL('../../../', imageBase)).href,
      'image:alt': item.flyerAlt || item.imageAlt || item.photoAlt,
      'image:width': poster ? '1600' : '1200',
      'image:height': item.flyer ? '960' : poster ? '1440' : '675'
    };
    for (const lang of ['es', 'en']) save(`cards/${lang}/${id}.html`, render(lang, card));
  }
}
