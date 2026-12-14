/* eslint-disable react-refresh/only-export-components -- compilation serveur : pas de rechargement à chaud ici. */
/** Point d'entrée de la compilation serveur, utilisé seulement par scripts/prerender.mjs. */
import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import App from './App';
import ar from './i18n/ar';
import en from './i18n/en';
import fr from './i18n/fr';
import { LOCALES, pathFor, type Locale } from './i18n/locales';
import { alternates, headTags, urlFor } from './seo/head';
import { SITE_URL } from './seo/site';

const dictionaries = { ar, fr, en };

export { alternates, SITE_URL };

export const pages = LOCALES.map(({ code, dir }) => ({ locale: code, dir, path: pathFor(code), url: urlFor(code) }));

export function render(locale: Locale) {
  const t = dictionaries[locale];
  return {
    title: t.meta.title,
    description: t.meta.description,
    head: headTags(locale, t),
    body: renderToString(
      <StrictMode>
        <App initialLocale={locale} />
      </StrictMode>,
    ),
  };
}
