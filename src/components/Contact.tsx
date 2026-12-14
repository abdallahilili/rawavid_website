import { useState, type ChangeEvent, type ComponentType, type FormEvent } from 'react';
import { Mail, MapPin, Phone } from 'lucide-react';
import { useI18n } from '../i18n';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { company } from '../content/company';
import { buildMailto } from '../lib/mailto';
import SectionHeader from './ui/SectionHeader';
import WhatsAppIcon from './ui/WhatsAppIcon';
import './Contact.css';

interface Channel {
  Icon: ComponentType<{ size?: number | string }>;
  label: string;
  /** Une ou plusieurs valeurs (deux numéros de téléphone, par exemple), chacune avec son lien éventuel. */
  values: { text: string; href?: string }[];
}

const emptyForm = { name: '', email: '', phone: '', message: '' };

export default function Contact() {
  const { t, locale } = useI18n();
  const channelsRef = useScrollReveal<HTMLUListElement>({ items: '.channel', y: 16 });
  const formRef = useScrollReveal<HTMLDivElement>();
  const [form, setForm] = useState(emptyForm);
  const [opened, setOpened] = useState(false);

  const canSendMail = company.email !== '';

  // Seuls les canaux réellement renseignés dans company.ts sont affichés.
  const channels: Channel[] = [{ Icon: MapPin, label: t.contact.addressLabel, values: [{ text: company.address[locale] }] }];
  if (company.email) {
    channels.push({
      Icon: Mail,
      label: t.contact.emailLabel,
      values: [{ text: company.email, href: `mailto:${company.email}` }],
    });
  }
  if (company.phones.length > 0) {
    channels.push({
      Icon: Phone,
      label: t.contact.phoneLabel,
      values: company.phones.map((phone) => ({ text: phone, href: `tel:${phone.replace(/[^\d+]/g, '')}` })),
    });
  }
  if (company.whatsapp) {
    channels.push({
      Icon: WhatsAppIcon,
      label: t.contact.whatsappLabel,
      values: [{ text: company.whatsapp, href: `https://wa.me/${company.whatsapp.replace(/\D/g, '')}` }],
    });
  }

  const onChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setOpened(false);
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  // Aucun serveur : le formulaire prépare un e-mail dans l'application de messagerie du visiteur.
  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!canSendMail) return;
    window.location.href = buildMailto(company.email, t.contact.form.subject, form);
    setOpened(true);
  };

  return (
    <section id="contact" className="section section--white" aria-labelledby="contact-title">
      <div className="container contact">
        <div>
          <SectionHeader
            id="contact-title"
            eyebrow={t.contact.eyebrow}
            title={t.contact.title}
            subtitle={t.contact.subtitle}
          />
          <ul ref={channelsRef} className="channels">
            {channels.map(({ Icon, label, values }) => (
              <li key={label} className="channel">
                <span className="channel__icon" aria-hidden="true">
                  <Icon size={20} />
                </span>
                <div>
                  <p className="t-small muted">{label}</p>
                  {values.map(({ text, href }) =>
                    href ? (
                      <a key={text} className="channel__value" href={href} dir="ltr">
                        {text}
                      </a>
                    ) : (
                      <p key={text} className="channel__value">
                        {text}
                      </p>
                    ),
                  )}
                </div>
              </li>
            ))}
          </ul>
        </div>

        <div ref={formRef}>
          {canSendMail ? (
            <form className="form" onSubmit={onSubmit}>
              <div className="field">
                <label htmlFor="contact-name">{t.contact.form.name}</label>
                <input id="contact-name" name="name" autoComplete="name" required value={form.name} onChange={onChange} />
              </div>
              <div className="form__row">
                <div className="field">
                  <label htmlFor="contact-email">{t.contact.form.email}</label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    required
                    dir="ltr"
                    value={form.email}
                    onChange={onChange}
                  />
                </div>
                <div className="field">
                  <label htmlFor="contact-phone">{t.contact.form.phone}</label>
                  <input
                    id="contact-phone"
                    name="phone"
                    type="tel"
                    autoComplete="tel"
                    dir="ltr"
                    value={form.phone}
                    onChange={onChange}
                  />
                </div>
              </div>
              <div className="field">
                <label htmlFor="contact-message">{t.contact.form.message}</label>
                <textarea id="contact-message" name="message" rows={6} required value={form.message} onChange={onChange} />
              </div>
              <button type="submit" className="btn btn--primary">
                {t.contact.form.submit}
              </button>
              <p className="t-small muted" role="status">
                {opened ? (
                  <>
                    {t.contact.form.opened}{' '}
                    <a href={`mailto:${company.email}`} dir="ltr">
                      {company.email}
                    </a>
                  </>
                ) : (
                  t.contact.form.hint
                )}
              </p>
            </form>
          ) : (
            <p className="contact__pending">{t.contact.pending}</p>
          )}
        </div>
      </div>
    </section>
  );
}
