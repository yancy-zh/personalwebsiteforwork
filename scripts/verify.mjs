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
    if (destination.startsWith('/media/')) {
      assert.ok((await stat(join(root, destination.slice(1)))).isFile(), route + ' links to missing asset ' + destination);
    } else {
      assert.ok(routes.has(destination), route + ' links to missing ' + destination);
    }
  }
  if (/^\/[^/]+\/projects\/[^/]+\/$/.test(route)) {
    cases += 1;
    const slots = [...html.matchAll(/data-media-slot="([^"]+)"/g)].map(match => match[1]).sort();
    const insuranceCase = route.endsWith('/insurance-search/');
    const expectedSlots = ['architecture', 'evidence', 'video', 'workflow'];
    if (!insuranceCase) expectedSlots.push('overview');
    const enterpriseCase = route.endsWith('/enterprise-tool-integration/');
    if (enterpriseCase) expectedSlots.push('demo-mockup');
    if (route.endsWith('/video-vision/')) {
      expectedSlots.push('outcome');
      const outcome = html.match(/<section id="impact"[^>]*>([\s\S]*?)<\/section>/)?.[1] || '';
      assert.match(outcome, /<img\b[^>]*\ssrc="[^"]*\/media\/video-vision\/04-product-experience\.svg"/, route + ' must show figure 4 in the outcome section');
      const demo = html.match(/<section id="demo"[^>]*>([\s\S]*?)<\/section>/)?.[1] || '';
      const figures = [...demo.matchAll(/<img\b[^>]*\ssrc="[^"]*\/media\/video-vision\/(\d{2})-[^"]+\.svg"/g)];
      assert.deepEqual(figures.map(([, number]) => number), ['01', '02', '03'], route + ' demo figure order');
      assert.match(demo, /<img\b[^>]*\ssrc="[^"]*\/media\/video-vision\/demo-overview\.png"[\s\S]*<img\b[^>]*\ssrc="[^"]*\/media\/video-vision\/01-project-story\.svg"/, route + ' must show the overview before the numbered illustrations');
      assert.match(demo, /class="media-grid media-grid-full"/, route + ' must use full-width figures');
    }
    if (route.endsWith('/gateway-testing/')) {
      expectedSlots.push('outcome');
      const outcome = html.match(/<section id="impact"[^>]*>([\s\S]*?)<\/section>/)?.[1] || '';
      assert.match(outcome, /<img\b[^>]*\ssrc="[^"]*\/media\/gateway-testing\/06-delivery-results\.svg"/, route + ' must show figure 6 in the outcome section');
    }
    assert.deepEqual(slots, expectedSlots.sort());
    if (enterpriseCase) {
      const images = [...html.matchAll(/<img\b[^>]*\ssrc="([^"]*\/media\/enterprise-tool-integration\/[^"]+\.svg)"/g)];
      assert.equal(new Set(images.map(([, url]) => url)).size, 5, route + ' requires five distinct illustrations');
      for (const [, url] of images) {
        assert.ok(url.startsWith(base + '/media/'), route + ' incorrect media base');
        assert.ok((await stat(join(root, url.slice(base.length + 1)))).isFile(), route + ' missing ' + url);
      }
    }
    if (insuranceCase) {
      assert.match(html, /class="case-body">\s*<section id="demo"/, route + ' must start with the demo');
      assert.match(html, /class="chapter-nav"[^>]*>\s*<a href="#demo"/, route + ' must list the demo first');
      assert.doesNotMatch(html, /id="overview"|href="#overview"/, route + ' must omit the overview section');
      const architecture = html.match(/<section id="architecture"[^>]*>([\s\S]*?)<\/section>/)?.[1] || '';
      assert.match(architecture, /<img\b[^>]*\ssrc="[^"]*\/media\/insurance-search\/07-architecture-delivery\.svg"/, route + ' must show the delivery diagram in architecture');
      const technicalApproach = html.match(/<section id="impact"[^>]*>([\s\S]*?)<\/section>/)?.[1] || '';
      assert.match(technicalApproach, /<ol class="technical-route">/, route + ' must show the technical approach');
      assert.equal([...technicalApproach.matchAll(/<li>/g)].length, 3, route + ' must show three technical steps');
      const demo = html.match(/<section id="demo"[^>]*>([\s\S]*?)<\/section>/)?.[1] || '';
      const images = [...demo.matchAll(/<img\b[^>]*\ssrc="([^"]*\/media\/insurance-search\/(\d{2})-[^"]+\.svg)"/g)];
      assert.deepEqual(images.map(([, , number]) => number), ['01', '02', '03', '04', '05', '06'], route + ' demo image order');
      for (const [, url] of images) {
        assert.ok(url.startsWith(base + '/media/'), route + ' incorrect media base');
        assert.ok((await stat(join(root, url.slice(base.length + 1)))).isFile(), route + ' missing ' + url);
      }
    }
    const sections = ['architecture', 'demo', 'evidence', 'impact'];
    if (!insuranceCase) sections.push('overview');
    for (const anchor of sections) {
      assert.ok(html.includes('id="' + anchor + '"'), route + ' missing #' + anchor);
    }
  }
}
console.log(routes.size + ' localized pages, ' + transitions + ' language transitions, ' + cases + ' case pages with verified media slots.');
