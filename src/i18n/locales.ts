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
