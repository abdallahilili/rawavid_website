import type { KeyboardEvent, MouseEvent } from 'react';
import { LOCALES, pathFor, useI18n } from '../i18n';

/**
 * Un seul bouton, qui affiche la langue en cours et passe à la suivante à chaque clic.
 * C'est un lien vers l'adresse de cette langue (suivi par les moteurs de recherche, ouvrable dans un nouvel onglet) ;
 * un clic simple change la langue sur place, sans recharger la page.
 */
export default function LanguageSwitcher() {
  const { locale, setLocale, t } = useI18n();
  const index = LOCALES.findIndex((l) => l.code === locale);
  const current = LOCALES[index];
  const next = LOCALES[(index + 1) % LOCALES.length];
  const label = `${current.short}, ${t.a11y.language} : ${next.name}`;

  const onClick = (e: MouseEvent) => {
    // Ctrl, Maj ou clic du milieu : le navigateur ouvre l'adresse normalement.
    if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    setLocale(next.code);
  };

  // Un lien ne réagit pas à la barre d'espace : on garde le comportement d'un bouton.
  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key !== ' ') return;
    e.preventDefault();
    setLocale(next.code);
  };

  return (
    <a
      className="lang-cycle"
      href={pathFor(next.code)}
      hrefLang={next.code}
      aria-label={label}
      title={next.name}
      onClick={onClick}
      onKeyDown={onKeyDown}
    >
      {/* La clé rejoue la petite animation à chaque changement, sans remplacer le lien (le focus reste). */}
      <span key={locale} className="lang-cycle__code" lang={locale}>
        {current.short}
      </span>
    </a>
  );
}
