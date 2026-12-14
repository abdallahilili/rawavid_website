// Vérifie le résultat compilé dans dist/ (à lancer après `npm run build`).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';

const SITE = 'https://www.rawafid-mr.com';
const read = (path) => readFileSync(new URL(`../dist/${path}`, import.meta.url), 'utf8');
const all = (html, pattern) => [...html.matchAll(pattern)].map((m) => m[1]);

const pages = [
  { file: 'index.html', lang: 'ar', dir: 'rtl', url: `${SITE}/` },
  { file: 'fr/index.html', lang: 'fr', dir: 'ltr', url: `${SITE}/fr/` },
  { file: 'en/index.html', lang: 'en', dir: 'ltr', url: `${SITE}/en/` },
].map((p) => ({ ...p, html: read(p.file) }));

test('chaque langue a son HTML complet, sa langue et son adresse canonique', () => {
  for (const { html, lang, dir, url } of pages) {
    assert.match(html, new RegExp(`<html lang="${lang}" dir="${dir}">`));
    assert.deepEqual(all(html, /<link rel="canonical" href="([^"]+)"/g), [url]);
    assert.equal(all(html, /<h1[ >]/g).length, 1, `${url} : un seul h1`);
    // Les 9 produits affichés et les réponses de la FAQ sont dans le HTML, même repliés.
    assert.equal(all(html, /<h3 class="[^"]*product__name">/g).length, 9, `${url} : 9 produits`);
    assert.equal(all(html, /class="(faq__a)/g).length, 7, `${url} : réponses de la FAQ`);
  }
});

test('titres et descriptions sont propres à chaque langue', () => {
  for (const pattern of [/<title>([^<]+)<\/title>/g, /<meta name="description" content="([^"]+)"/g]) {
    const values = pages.map((p) => all(p.html, pattern));
    assert.ok(values.every((v) => v.length === 1));
    assert.equal(new Set(values.flat()).size, pages.length);
  }
});

test('hreflang : mêmes liens réciproques partout, repris dans le sitemap', () => {
  const pattern = /hreflang="([^"]+)" href="([^"]+)"/g;
  const links = (html) => [...html.matchAll(/<(?:xhtml:)?link rel="alternate" [^>]+>/g)].flatMap((m) =>
    [...m[0].matchAll(pattern)].map((a) => `${a[1]} ${a[2]}`),
  );
  const expected = [`ar-MR ${SITE}/`, `fr-MR ${SITE}/fr/`, `en ${SITE}/en/`, `x-default ${SITE}/`];
  for (const { html } of pages) assert.deepEqual(links(html), expected);

  const sitemap = read('sitemap.xml');
  assert.deepEqual(all(sitemap, /<loc>([^<]+)<\/loc>/g), pages.map((p) => p.url));
  assert.deepEqual(links(sitemap), pages.flatMap(() => expected));
});

test('données structurées valides, fichiers référencés présents', () => {
  for (const { html, url } of pages) {
    const [json] = all(html, /<script type="application\/ld\+json">([\s\S]*?)<\/script>/g);
    const graph = JSON.parse(json)['@graph'];
    const types = graph.map((node) => node['@type']);
    for (const type of ['Organization', 'WebSite', 'WebPage', 'Service']) assert.ok(types.includes(type), type);
    assert.equal(graph.find((n) => n['@type'] === 'WebPage').url, url);
  }
  for (const file of ['og-image.png', 'icon-512.png', 'favicon.ico', 'apple-touch-icon.png']) {
    assert.ok(existsSync(new URL(`../dist/${file}`, import.meta.url)), file);
  }
});

test('robots.txt et page 404', () => {
  assert.match(read('robots.txt'), new RegExp(`Sitemap: ${SITE}/sitemap.xml`));
  assert.match(read('404.html'), /<meta name="robots" content="noindex" \/>/);
  assert.doesNotMatch(read('404.html'), /<script/);
});
