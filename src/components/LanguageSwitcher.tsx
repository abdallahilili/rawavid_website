import { LOCALES, useI18n } from '../i18n';
import { useMediaQuery } from '../hooks/useMediaQuery';

/** En-tête mobile (menu replié) ; même seuil que dans Navbar.css. */
const MOBILE = '(max-width: 1023px)';

export default function LanguageSwitcher() {
  const { locale, setLocale, t } = useI18n();
  const mobile = useMediaQuery(MOBILE);

  // Mobile : un seul bouton, qui affiche la langue en cours et passe à la suivante à chaque clic.
  if (mobile) {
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

  return (
    <div className="lang-switch" role="group" aria-label={t.a11y.language}>
      {LOCALES.map((l) => (
        <button
          key={l.code}
          type="button"
          className="lang-switch__btn"
          lang={l.code}
          title={l.name}
          aria-pressed={l.code === locale}
          onClick={() => setLocale(l.code)}
        >
          {l.short}
        </button>
      ))}
    </div>
  );
}
