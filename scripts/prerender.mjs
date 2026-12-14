// Après `vite build` : écrit une page HTML complète par langue, la page 404 et le sitemap dans dist/.
// Usage : node scripts/prerender.mjs  (appelé par `npm run build`)

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(fileURLToPath(new URL('.', import.meta.url)), '..');
const dist = join(root, 'dist');
// React choisit sa version de production au chargement (sinon, avertissements de développement pendant le rendu).
process.env.NODE_ENV = 'production';
const { pages, render, alternates } = await import(new URL('../dist-ssr/entry-server.js', import.meta.url).href);

const template = readFileSync(join(dist, 'index.html'), 'utf8');

const escapeHtml = (value) => value.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

/** Remplace dans le gabarit, et arrête la compilation si le repère a disparu d'index.html. */
function replace(html, pattern, value) {
  if (!pattern.test(html)) throw new Error(`prerender : repère introuvable dans index.html : ${pattern}`);
  return html.replace(pattern, () => value);
}

function write(path, content) {
  mkdirSync(join(path, '..'), { recursive: true });
  writeFileSync(path, content);
}

for (const page of pages) {
  const { title, description, head, body } = render(page.locale);
  let html = replace(template, /<html[^>]*>/, `<html lang="${page.locale}" dir="${page.dir}">`);
  html = replace(html, /<title>[\s\S]*?<\/title>/, `<title>${escapeHtml(title)}</title>`);
  html = replace(
    html,
    /<meta\s+name="description"[\s\S]*?\/>/,
    `<meta name="description" content="${escapeHtml(description)}" />`,
  );
  html = replace(html, /<\/head>/, `  ${head}\n  </head>`);
  html = replace(html, /<div id="root"><\/div>/, `<div id="root">${body}</div>`);
  write(join(dist, page.path, 'index.html'), html);
}

// Page 404 : statique, sans JavaScript, non indexée ; elle reprend la feuille de style et la police du site.
const notFound = [
  { lang: 'ar', dir: 'rtl', path: '/', title: 'الصفحة غير موجودة', link: 'العودة إلى الصفحة الرئيسية' },
  { lang: 'fr', dir: 'ltr', path: '/fr/', title: 'Page introuvable', link: 'Retour à l’accueil' },
  { lang: 'en', dir: 'ltr', path: '/en/', title: 'Page not found', link: 'Back to the home page' },
];
let page404 = template.replace(/<script[\s\S]*?<\/script>\s*/g, '');
page404 = replace(page404, /<title>[\s\S]*?<\/title>/, '<title>404 — RAWAFID Digital Services</title>');
page404 = replace(page404, /<meta\s+name="description"[\s\S]*?\/>/, '<meta name="robots" content="noindex" />');
page404 = replace(
  page404,
  /<div id="root"><\/div>/,
  `<main class="section">
      <div class="container">${notFound
        .map(
          (n) => `
        <section lang="${n.lang}" dir="${n.dir}" class="section-head">
          <h2 class="t-h1">${n.title}</h2>
          <p><a class="btn btn--secondary" href="${n.path}">${n.link}</a></p>
        </section>`,
        )
        .join('')}
      </div>
    </main>`,
);
write(join(dist, '404.html'), page404);

const links = alternates.map((a) => `    <xhtml:link rel="alternate" hreflang="${a.hreflang}" href="${a.href}" />`);
write(
  join(dist, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${pages.map((p) => `  <url>\n    <loc>${p.url}</loc>\n${links.join('\n')}\n  </url>`).join('\n')}
</urlset>
`,
);

console.log(`prerender : ${pages.map((p) => p.path).join(' ')} 404.html sitemap.xml`);
