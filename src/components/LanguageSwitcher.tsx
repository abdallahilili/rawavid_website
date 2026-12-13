import { LOCALES, useI18n } from '../i18n';

export default function LanguageSwitcher() {
  const { locale, setLocale, t } = useI18n();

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
