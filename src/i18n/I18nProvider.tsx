import { useEffect, useMemo, useState, type ReactNode } from 'react';
import ar, { type Dictionary } from './ar';
import fr from './fr';
import en from './en';
import { I18nContext } from './context';
import { DEFAULT_LOCALE, LOCALES, isLocale, type Locale } from './locales';

const STORAGE_KEY = 'rawafid-locale';

const dictionaries: Record<Locale, Dictionary> = { ar, fr, en };

function readStoredLocale(): Locale {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return isLocale(saved) ? saved : DEFAULT_LOCALE;
  } catch {
    // localStorage peut être indisponible (navigation privée, politique du navigateur).
    return DEFAULT_LOCALE;
  }
}

export function I18nProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>(readStoredLocale);

  const t = dictionaries[locale];
  const isRTL = LOCALES.find((l) => l.code === locale)?.dir === 'rtl';

  const setLocale = (next: Locale) => {
    setLocaleState(next);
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
  }, [locale, isRTL, t]);

  const value = useMemo(() => ({ locale, t, setLocale, isRTL }), [locale, t, isRTL]);

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}
