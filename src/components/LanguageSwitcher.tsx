import { LOCALES, useI18n } from '../i18n';

/** Un seul bouton, qui affiche la langue en cours et passe à la suivante à chaque clic. */
export default function LanguageSwitcher() {
  const { locale, setLocale, t } = useI18n();
  const index = LOCALES.findIndex((l) => l.code === locale);
  const current = LOCALES[index];
  const next = LOCALES[(index + 1) % LOCALES.length];
  const label = `${current.short}, ${t.a11y.language} : ${next.name}`;

  return (
    <button type="button" className="lang-cycle" aria-label={label} title={next.name} onClick={() => setLocale(next.code)}>
      {/* La clé rejoue la petite animation à chaque changement, sans remplacer le bouton (le focus reste). */}
      <span key={locale} className="lang-cycle__code" lang={locale}>
        {current.short}
      </span>
    </button>
  );
}
