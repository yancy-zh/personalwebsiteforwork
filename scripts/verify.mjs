import assert from 'node:assert/strict';
import { readFile, readdir, stat } from 'node:fs/promises';
import { join, resolve } from 'node:path';

const root = resolve('dist');
const origin = new URL(process.env.SITE_URL || 'https://portfolio.invalid');
const base = (process.env.SITE_BASE || '').replace(/\/$/, '');
const languages = ['zh', 'en', 'de'];
const routes = new Map();

async function scan(directory, segments = []) {
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    const file = join(directory, entry.name);
    if (entry.isDirectory()) await scan(file, [...segments, entry.name]);
    if (entry.name === 'index.html' && languages.includes(segments[0])) {
      routes.set('/' + segments.join('/') + '/', await readFile(file, 'utf8'));
    }
  }
}

await scan(root);
assert.ok(routes.size >= 60, 'Missing static pages');
assert.ok((await stat(join(root, '404.html'))).isFile(), 'Missing 404');
let cases = 0;
let transitions = 0;

for (const [route, html] of routes) {
  const locale = route.split('/')[1];
  assert.ok(html.includes('<html lang="' + locale + '">'), route + ' language metadata');
  const anchors = [...html.matchAll(/<a\b([^>]+)>/g)];
  const languageLinks = anchors.filter(([, attrs]) => /\bdata-language\b/.test(attrs));
  assert.equal(languageLinks.length, 3, route + ' language links');
  const targets = new Set(languageLinks.map(([, attrs]) => attrs.match(/href="([^"]+)"/)?.[1]));
  for (const targetLocale of languages) {
    const equivalent = '/' + targetLocale + route.slice(locale.length + 1);
    assert.ok(targets.has(base + equivalent) && routes.has(equivalent), route + ' → ' + equivalent);
    if (targetLocale !== locale) transitions += 1;
  }
  for (const [, attrs] of anchors) {
    const href = attrs.match(/href="([^"]+)"/)?.[1];
    if (!href || !href.startsWith(base + '/')) continue;
    const destination = new URL(href.replaceAll('&amp;', '&'), origin).pathname.slice(base.length);
    assert.ok(routes.has(destination), route + ' links to missing ' + destination);
  }
  if (/^\/[^/]+\/projects\/[^/]+\/$/.test(route)) {
    cases += 1;
    const slots = [...html.matchAll(/data-media-slot="([^"]+)"/g)].map(match => match[1]).sort();
    assert.deepEqual(slots, ['architecture', 'engineering', 'evidence', 'overview', 'video', 'workflow']);
    for (const anchor of ['overview', 'architecture', 'demo', 'engineering', 'evidence', 'impact']) {
      assert.ok(html.includes('id="' + anchor + '"'), route + ' missing #' + anchor);
    }
  }
}
console.log(routes.size + ' localized pages, ' + transitions + ' language transitions, ' + cases + ' case pages with 5 image slots and 1 video slot.');
