import { useEffect, useRef, type ReactNode } from 'react';
import { ArrowLeft, ArrowUp, Mail, MapPin, Phone } from 'lucide-react';
import { useI18n } from '../i18n';
import { company } from '../content/company';
import { watchDockZone } from '../lib/dockZone';
import Logo from './ui/Logo';
import Rings from './ui/Rings';
import WhatsAppIcon from './ui/WhatsAppIcon';
import './Footer.css';

const digits = (phone: string) => phone.replace(/\D/g, '');
const external = { target: '_blank', rel: 'noopener noreferrer' } as const;

export default function Footer() {
  const { t, locale } = useI18n();
  const ref = useRef<HTMLElement>(null);

  // Pied de page en bas de l'écran : le message automatique de la barre de parcours le recouvrirait (voir Footer.css).
  useEffect(() => (ref.current ? watchDockZone(ref.current, 'is-footer-docked', 100) : undefined), []);

  const companyLinks = [
    { href: '#about', label: t.footer.about },
    { href: '#services', label: t.nav.services },
    { href: '#products', label: t.nav.products },
    { href: '#partners', label: t.nav.partners },
    { href: '#process', label: t.nav.process },
  ];
  const whatsappHref = company.whatsapp ? `https://wa.me/${digits(company.whatsapp)}` : '';
  // Seules les pages dont l'adresse est renseignée dans company.ts sont affichées.
  const socials: { name: string; href: string; glyph: ReactNode }[] = [
    { name: 'LinkedIn', href: company.social.linkedin, glyph: 'in' },
    { name: 'Facebook', href: company.social.facebook, glyph: 'f' },
    { name: 'X', href: company.social.x, glyph: 'X' },
    { name: 'WhatsApp', href: whatsappHref, glyph: <WhatsAppIcon size={20} /> },
  ].filter((s) => s.href);
  const mapHref = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(company.mapQuery)}`;

  return (
    <footer ref={ref} className="footer section--navy on-navy">
      <div className="footer__decor" aria-hidden="true">
        <Rings />
      </div>

      <div className="container footer__inner">
        <div className="footer__cta">
          <div>
            <h2 className="t-h2 footer__cta-title">{t.footer.ctaTitle}</h2>
            <p className="footer__cta-text">{t.footer.ctaText}</p>
          </div>
          <div className="footer__cta-actions">
            <a className="btn btn--on-navy" href="#contact">
              {t.footer.ctaButton}
            </a>
            {whatsappHref && (
              <a className="btn footer__wa" href={whatsappHref} {...external}>
                <WhatsAppIcon size={20} />
                {t.contact.whatsappLabel}
              </a>
            )}
          </div>
        </div>

        <div className="footer__grid">
          <div className="footer__brand">
            <Logo tone="reversed" />
            <p className="footer__about">{t.footer.aboutText}</p>
            <ul className="footer__social">
              {socials.map((s) => (
                <li key={s.name}>
                  <a href={s.href} aria-label={s.name} title={s.name} {...external}>
                    {s.glyph}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <nav aria-labelledby="footer-company">
            <h2 id="footer-company" className="footer__heading">
              {t.footer.companyTitle}
            </h2>
            <ul className="footer__list">
              {companyLinks.map((l) => (
                <li key={l.href}>
                  <a href={l.href}>{l.label}</a>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-labelledby="footer-services">
            <h2 id="footer-services" className="footer__heading">
              {t.footer.servicesTitle}
            </h2>
            <ul className="footer__list">
              {t.footer.services.map((service) => (
                <li key={service}>
                  <a href="#services">{service}</a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="footer__info">
            <h2 className="footer__heading">{t.footer.contactTitle}</h2>
            <ul className="footer__contact">
              <li>
                <span className="footer__tile" aria-hidden="true">
                  <MapPin size={18} />
                </span>
                <div>
                  <p className="footer__text">{company.address[locale]}</p>
                  <a className="footer__map" href={mapHref} {...external}>
                    <span>{t.footer.mapOpen}</span>
                    <ArrowLeft size={16} aria-hidden="true" />
                  </a>
                </div>
              </li>
              {company.phones.map((phone) => (
                <li key={phone}>
                  <span className="footer__tile" aria-hidden="true">
                    <Phone size={18} />
                  </span>
                  <a href={`tel:+${digits(phone)}`} dir="ltr">
                    {phone}
                  </a>
                </li>
              ))}
              {company.email && (
                <li>
                  <span className="footer__tile" aria-hidden="true">
                    <Mail size={18} />
                  </span>
                  <a href={`mailto:${company.email}`} dir="ltr">
                    {company.email}
                  </a>
                </li>
              )}
            </ul>
          </div>
        </div>

        <div className="footer__legal t-small">
          <ul className="footer__ids">
            <li>
              <strong>{company.legalName[locale]}</strong>
            </li>
            {company.nif && <li dir="ltr">NIF {company.nif}</li>}
            {/* L'année du HTML pré-généré est celle de la compilation : React la corrige sans signaler d'écart. */}
            <li suppressHydrationWarning>
              © {new Date().getFullYear()} {t.footer.rights}
            </li>
          </ul>
          <a className="footer__top" href="#top">
            <span>{t.footer.backToTop}</span>
            <ArrowUp size={16} aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
