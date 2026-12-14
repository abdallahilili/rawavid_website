import { company } from '../content/company';
import type { Dictionary } from '../i18n/ar';
import { DEFAULT_LOCALE, LOCALES, pathFor, type Locale } from '../i18n/locales';
import { SITE_URL } from './site';

/** Codes hreflang (pays visé : Mauritanie) et og:locale de chaque langue. */
export const HREFLANG: Record<Locale, string> = { ar: 'ar-MR', fr: 'fr-MR', en: 'en' };
const OG_LOCALE: Record<Locale, string> = { ar: 'ar_MR', fr: 'fr_MR', en: 'en_US' };

export const urlFor = (locale: Locale) => SITE_URL + pathFor(locale);

/** Liens alternatifs communs à toutes les pages (et au sitemap) ; `x-default` pointe sur l'arabe. */
export const alternates: readonly { hreflang: string; href: string }[] = [
  ...LOCALES.map(({ code }) => ({ hreflang: HREFLANG[code], href: urlFor(code) })),
  { hreflang: 'x-default', href: urlFor(DEFAULT_LOCALE) },
];

const escapeAttr = (value: string) =>
  value.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

/** Données structurées : uniquement des informations déjà affichées sur le site. */
function structuredData(locale: Locale, t: Dictionary) {
  const url = urlFor(locale);
  const organization = { '@id': `${SITE_URL}/#organization` };
  const country = { '@type': 'Country', name: 'Mauritania' };

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        ...organization,
        name: 'RAWAFID Digital Services',
        alternateName: ['روافد للخدمات الرقمية', 'Rawafid'],
        url: `${SITE_URL}/`,
        logo: { '@type': 'ImageObject', url: `${SITE_URL}/icon-512.png`, width: 512, height: 512 },
        image: `${SITE_URL}/og-image.png`,
        description: t.meta.description,
        email: company.email,
        telephone: company.phones.map((phone) => phone.replace(/[^\d+]/g, '')),
        address: {
          '@type': 'PostalAddress',
          streetAddress: 'Tevragh Zeina ILO-G',
          addressLocality: 'Nouakchott',
          addressCountry: 'MR',
        },
        areaServed: country,
      },
      {
        '@type': 'WebSite',
        '@id': `${SITE_URL}/#website`,
        url: `${SITE_URL}/`,
        name: 'RAWAFID Digital Services',
        publisher: organization,
        inLanguage: LOCALES.map((l) => l.code),
      },
      {
        '@type': 'WebPage',
        '@id': `${url}#webpage`,
        url,
        name: t.meta.title,
        description: t.meta.description,
        inLanguage: locale,
        isPartOf: { '@id': `${SITE_URL}/#website` },
        about: organization,
      },
      ...t.services.items.map((service) => ({
        '@type': 'Service',
        name: service.title,
        description: service.description,
        provider: organization,
        areaServed: country,
      })),
    ],
  };
}

/** Balises ajoutées à la fin du <head> de la page d'une langue (le titre et la description sont traités à part). */
export function headTags(locale: Locale, t: Dictionary): string {
  const url = urlFor(locale);
  const image = `${SITE_URL}/og-image.png`;
  const meta = (attr: 'name' | 'property', key: string, content: string) =>
    `<meta ${attr}="${key}" content="${escapeAttr(content)}" />`;

  return [
    `<link rel="canonical" href="${url}" />`,
    ...alternates.map((a) => `<link rel="alternate" hreflang="${a.hreflang}" href="${a.href}" />`),
    meta('property', 'og:type', 'website'),
    meta('property', 'og:site_name', 'RAWAFID Digital Services'),
    meta('property', 'og:title', t.meta.title),
    meta('property', 'og:description', t.meta.description),
    meta('property', 'og:url', url),
    meta('property', 'og:image', image),
    meta('property', 'og:image:width', '1200'),
    meta('property', 'og:image:height', '630'),
    meta('property', 'og:image:alt', 'RAWAFID Digital Services — روافد للخدمات الرقمية'),
    meta('property', 'og:locale', OG_LOCALE[locale]),
    ...LOCALES.filter((l) => l.code !== locale).map((l) => meta('property', 'og:locale:alternate', OG_LOCALE[l.code])),
    meta('name', 'twitter:card', 'summary_large_image'),
    meta('name', 'twitter:title', t.meta.title),
    meta('name', 'twitter:description', t.meta.description),
    meta('name', 'twitter:image', image),
    // « < » est échappé pour que le contenu ne puisse pas fermer la balise.
    `<script type="application/ld+json">${JSON.stringify(structuredData(locale, t)).replace(/</g, '\\u003c')}</script>`,
  ].join('\n    ');
}
