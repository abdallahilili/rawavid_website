import { useEffect, useMemo, useState, type ReactNode } from 'react';
import { SITE_URL } from '../seo/site';
import ar, { type Dictionary } from './ar';
import fr from './fr';
import en from './en';
import { I18nContext } from './context';
import { LOCALES, pathFor, type Locale } from './locales';

const STORAGE_KEY = 'rawafid-locale';

const dictionaries: Record<Locale, Dictionary> = { ar, fr, en };

export function I18nProvider({ initialLocale, children }: { initialLocale: Locale; children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>(initialLocale);

  const t = dictionaries[locale];
  const isRTL = LOCALES.find((l) => l.code === locale)?.dir === 'rtl';

  const setLocale = (next: Locale) => {
    setLocaleState(next);
    // La page reste en place (pas de rechargement) ; seule l'adresse change. `replace` : le bouton « retour »
    // continue de quitter le site au lieu de parcourir les langues.
    window.history.replaceState(window.history.state, '', pathFor(next) + window.location.hash);
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      /* préférence non conservée : sans conséquence */
    }
  };

  // Langue, direction, titre et description de la page suivent la langue choisie.
  useEffect(() => {
    const root = document.documentElement;
    root.lang = locale;
    root.dir = isRTL ? 'rtl' : 'ltr';
    document.title = t.meta.title;
    document.querySelector('meta[name="description"]')?.setAttribute('content', t.meta.description);
    document.querySelector('link[rel="canonical"]')?.setAttribute('href', SITE_URL + pathFor(locale));
  }, [locale, isRTL, t]);

  const value = useMemo(() => ({ locale, t, setLocale, isRTL }), [locale, t, isRTL]);

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}
