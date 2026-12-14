import { useEffect, useRef } from 'react';
import { Mail, MapPin, Phone } from 'lucide-react';
import { useI18n } from '../i18n';
import { company } from '../content/company';
import { watchDockZone } from '../lib/dockZone';
import Logo from './ui/Logo';
import LocationWidget from './LocationWidget';
import './Footer.css';

export default function Footer() {
  const { t, locale } = useI18n();
  const ref = useRef<HTMLElement>(null);

  // Pied de page en bas de l'écran : le message automatique de la barre de parcours le recouvrirait (voir Footer.css).
  useEffect(() => (ref.current ? watchDockZone(ref.current, 'is-footer-docked', 100) : undefined), []);

  return (
    <footer ref={ref} className="footer section--navy on-navy">
      <div className="container footer__grid">
        <div className="footer__brand">
          <Logo tone="reversed" />
          <p className="footer__tagline">{t.hero.title}</p>
        </div>

        <div className="footer__info">
          <h2 className="t-small footer__heading">{t.footer.contactTitle}</h2>
          <ul className="footer__links footer__contact">
            <li>
              <MapPin size={18} aria-hidden="true" />
              <span>{company.address[locale]}</span>
            </li>
            {company.email && (
              <li>
                <Mail size={18} aria-hidden="true" />
                <a href={`mailto:${company.email}`} dir="ltr">
                  {company.email}
                </a>
              </li>
            )}
            {company.phones.map((phone) => (
              <li key={phone}>
                <Phone size={18} aria-hidden="true" />
                <a href={`tel:${phone.replace(/[^\d+]/g, '')}`} dir="ltr">
                  {phone}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="footer__map">
          <LocationWidget />
        </div>
      </div>

      <div className="container footer__legal t-small">
        {/* L'année du HTML pré-généré est celle de la compilation : React la corrige sans signaler d'écart. */}
        <span suppressHydrationWarning>
          © {new Date().getFullYear()} · {t.footer.rights}
        </span>
        <span>{company.legalName[locale]}</span>
      </div>
    </footer>
  );
}
