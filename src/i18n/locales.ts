export type Locale = 'ar' | 'fr' | 'en';

export const DEFAULT_LOCALE: Locale = 'ar';

/** Langues proposées, dans l'ordre d'affichage. `short` est le libellé du sélecteur. */
export const LOCALES: readonly { code: Locale; short: string; name: string; dir: 'rtl' | 'ltr' }[] = [
  { code: 'ar', short: 'ع', name: 'العربية', dir: 'rtl' },
  { code: 'fr', short: 'FR', name: 'Français', dir: 'ltr' },
  { code: 'en', short: 'EN', name: 'English', dir: 'ltr' },
];

export function isLocale(value: unknown): value is Locale {
  return value === 'ar' || value === 'fr' || value === 'en';
}

/** Adresse de chaque langue : l'arabe à la racine, le français et l'anglais dans leur dossier. */
export function pathFor(locale: Locale): string {
  return locale === DEFAULT_LOCALE ? '/' : `/${locale}/`;
}

export function localeFromPath(pathname: string): Locale {
  const first = pathname.split('/')[1];
  return isLocale(first) ? first : DEFAULT_LOCALE;
}
