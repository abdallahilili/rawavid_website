import { Mail, MapPin, Phone } from 'lucide-react';
import { useI18n } from '../i18n';
import { company } from '../content/company';
import Logo from './ui/Logo';
import LocationWidget from './LocationWidget';
import './Footer.css';

export default function Footer() {
  const { t, locale } = useI18n();

  return (
    <footer className="footer section--navy on-navy">
      <div className="container footer__grid">
        <div className="footer__brand">
          <Logo tone="reversed" />
          <p className="footer__tagline">{t.hero.title}</p>
        </div>

        <div>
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
          <LocationWidget />
        </div>
      </div>

      <div className="container footer__legal t-small">
        <span>{company.legalName}</span>
        <span>
          © {new Date().getFullYear()} · {t.footer.rights}
        </span>
      </div>
    </footer>
  );
}
