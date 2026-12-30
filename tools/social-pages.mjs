import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { runInNewContext } from 'node:vm';

const output = process.argv[2];
const read = (path) => readFileSync(path, 'utf8');
const escape = (value) => value.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;');
const worker = { self: {} };
runInNewContext(read('service-worker/precache-manifest.js'), worker);
const { pages } = worker.self.IBMtySW.precacheManifest;

for (const path of pages) {
  const html = read(path);
  const texts = new Map();
  const i18n = {
    add(lang, dictionary) {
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
  const localized = html.replace(
    /<meta (?:property|name)="((?:og|twitter):[^"]+)" content="([^"]+)">/g,
    (tag, key, source) => {
      let value;
      if (key === 'og:locale') value = 'en_US';
      else if (key === 'og:url') value = source + '?lang=en';
      else if (key.endsWith(':image')) {
        value = source.replace(/\.jpg$/, '-en.jpg');
        if (!existsSync(new URL(value).pathname.slice(1))) throw new Error(`Missing image: ${value}`);
      } else if (
        key.endsWith(':title') ||
        key.endsWith(':description') ||
        key.endsWith(':alt') ||
        key === 'og:site_name'
      ) {
        value = translate(source);
      } else return tag;
      return tag.replace('content="' + source + '"', 'content="' + value + '" data-es="' + source + '"');
    }
  );
  if (!localized.includes('property="og:locale" content="en_US"')) throw new Error(`Missing social tags in ${path}`);
  const target = join(output, 'social', path);
  mkdirSync(dirname(target), { recursive: true });
  writeFileSync(target, localized);
}
