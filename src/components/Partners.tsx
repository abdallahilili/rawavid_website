import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useI18n } from '../i18n';
import { useLoopScroll } from '../hooks/useLoopScroll';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { partners } from '../content/partners';
import SectionHeader from './ui/SectionHeader';
import './Partners.css';

/**
 * Nombre de copies de la liste dans le bandeau. Le défilement saute d'une copie à l'autre (useLoopScroll),
 * donc la boucle est sans raccord ; quatre copies suffisent à couvrir un écran de plus de 3000 px sans zone vide.
 */
const COPIES = 4;

export default function Partners() {
  const { t, locale } = useI18n();
  const ref = useScrollReveal<HTMLDivElement>();
  const { ref: marqueeRef, move } = useLoopScroll();
  const rtl = locale === 'ar';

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

      <div ref={ref}>
        {/* tabIndex : au clavier, les flèches font défiler le bandeau et le défilement automatique s'arrête. */}
        <div ref={marqueeRef} className="marquee" role="region" aria-label={t.partners.title} tabIndex={0}>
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

        {/* dir="ltr" : la flèche gauche reste à gauche, y compris en arabe. */}
        <div className="marquee-controls" dir="ltr">
          <button type="button" aria-label={rtl ? t.a11y.next : t.a11y.previous} onClick={() => move(-1)}>
            <ChevronLeft size={20} aria-hidden="true" />
          </button>
          <button type="button" aria-label={rtl ? t.a11y.previous : t.a11y.next} onClick={() => move(1)}>
            <ChevronRight size={20} aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
}
