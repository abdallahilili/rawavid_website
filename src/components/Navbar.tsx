import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { useI18n } from '../i18n';
import { useHeaderScroll } from '../hooks/useHeaderScroll';
import Logo from './ui/Logo';
import LanguageSwitcher from './LanguageSwitcher';
import './Navbar.css';

// Sections suivies pour la mise en évidence du lien actif (toutes celles qui ont un lien dans la barre).
const SECTION_IDS = ['about', 'services', 'products', 'partners', 'process'] as const;

export default function Navbar() {
  const { t } = useI18n();
  const [open, setOpen] = useState(false);

  const links = [
    { href: '#about', label: t.nav.about },
    { href: '#services', label: t.nav.services },
    { href: '#products', label: t.nav.products },
    { href: '#partners', label: t.nav.partners },
    { href: '#process', label: t.nav.process },
  ];
  const { headerRef, active } = useHeaderScroll<HTMLElement>(SECTION_IDS);
  const current = (href: string) => (href.slice(1) === active ? 'location' : undefined);

  // Échap ferme le menu mobile.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <header ref={headerRef} className="site-header">
      <div className="container site-header__bar">
        <a className="site-header__logo" href="#top" aria-label="Rawafid" onClick={() => setOpen(false)}>
          <Logo />
        </a>

        <nav className="site-nav" aria-label={t.a11y.mainNav}>
          <ul className="site-nav__list">
            {links.map((l) => (
              <li key={l.href}>
                <a className="site-nav__link" href={l.href} aria-current={current(l.href)}>
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="site-header__actions">
          <LanguageSwitcher />
          <a className="btn btn--primary site-header__cta" href="#contact">
            {t.nav.contact}
          </a>
          <button
            type="button"
            className="menu-toggle"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? t.a11y.closeMenu : t.a11y.openMenu}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X size={24} aria-hidden="true" /> : <Menu size={24} aria-hidden="true" />}
          </button>
        </div>
      </div>

      {open && (
        <nav id="mobile-menu" className="mobile-menu" aria-label={t.a11y.mainNav}>
          <ul>
            {[...links, { href: '#contact', label: t.nav.contact }].map((l) => (
              <li key={l.href}>
                <a href={l.href} aria-current={current(l.href)} onClick={() => setOpen(false)}>
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
