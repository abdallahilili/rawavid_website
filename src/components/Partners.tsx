import { useI18n } from '../i18n';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { partners } from '../content/partners';
import SectionHeader from './ui/SectionHeader';
import './Partners.css';

/**
 * Nombre de copies de la liste dans le bandeau. Le défilement avance d'exactement une copie
 * (1 / COPIES de la piste), donc la boucle est sans raccord ; quatre copies suffisent à couvrir
 * un écran de plus de 3000 px sans zone vide.
 */
const COPIES = 4;

export default function Partners() {
  const { t, locale } = useI18n();
  const ref = useScrollReveal<HTMLDivElement>();

  return (
    <section id="partners" className="section section--white" aria-labelledby="partners-title">
      <div className="container">
        <SectionHeader
          id="partners-title"
          eyebrow={t.partners.eyebrow}
          title={t.partners.title}
          subtitle={t.partners.subtitle}
        />
      </div>

      {/* tabIndex : permet au clavier de mettre le défilement en pause (le survol le fait à la souris). */}
      <div ref={ref} className="marquee" role="region" aria-label={t.partners.title} tabIndex={0}>
        <div className="marquee__track">
          {Array.from({ length: COPIES }, (_, copy) => (
            // Seule la première copie est exposée aux lecteurs d'écran ; les autres ne servent qu'à la boucle.
            <ul key={copy} className="marquee__group" aria-hidden={copy > 0 ? true : undefined}>
              {partners.map((p) => (
                <li key={p.id} className="partner">
                  <div className="partner__logo">
                    <img src={p.src} alt="" style={{ height: p.height }} decoding="async" />
                  </div>
                  <span className="partner__name t-small">{p.name[locale]}</span>
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </section>
  );
}
