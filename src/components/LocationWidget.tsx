import { ExternalLink } from 'lucide-react';
import { useI18n } from '../i18n';
import { company } from '../content/company';
import './LocationWidget.css';

/**
 * Petit widget de localisation du pied de page : aperçu de carte (Google Maps) + lien pour l'ouvrir.
 *
 * L'aperçu est volontairement non interactif (voir .location__map) : une carte intégrée qui capte le doigt
 * ou la molette piège le défilement de la page. Toute la vignette est un lien vers Google Maps.
 * L'iframe est chargée en différé : elle ne part qu'à l'approche du pied de page.
 */
export default function LocationWidget() {
  const { t, locale } = useI18n();
  const query = encodeURIComponent(company.mapQuery);
  const embedSrc = `https://www.google.com/maps?q=${query}&z=16&hl=${locale}&output=embed`;
  const openHref = `https://www.google.com/maps/search/?api=1&query=${query}`;

  return (
    <div className="location">
      {/* Masquée aux lecteurs d'écran : le lien textuel ci-dessous porte la même information. */}
      <div className="location__map" aria-hidden="true">
        <iframe title={t.footer.mapTitle} src={embedSrc} loading="lazy" referrerPolicy="no-referrer-when-downgrade" tabIndex={-1} />
        <a className="location__cover" href={openHref} target="_blank" rel="noopener noreferrer" tabIndex={-1} />
      </div>
      <a className="location__link" href={openHref} target="_blank" rel="noopener noreferrer">
        {t.footer.mapOpen}
        <ExternalLink size={16} aria-hidden="true" />
      </a>
    </div>
  );
}
