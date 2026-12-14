import { useI18n } from '../i18n';
import { useHeroMotion } from '../hooks/useHeroMotion';
import Rings from './ui/Rings';
import HeroVisual from './HeroVisual';
import './Hero.css';

export default function Hero() {
  const { t } = useI18n();
  const ref = useHeroMotion<HTMLElement>();

  return (
    <section ref={ref} id="top" className="hero">
      {/* Anneaux de l'entête, ancrés dans le coin du côté opposé au texte. */}
      <div className="hero__rings">
        <Rings />
      </div>

      <div className="container hero__inner">
        <div className="hero__copy">
          <h1 className="t-display hero__title">{t.hero.title}</h1>
          <p className="hero__lead muted">{t.hero.lead}</p>
          <div className="hero__actions">
            <a className="btn btn--primary" href="#products">
              {t.hero.ctaPrimary}
            </a>
            <a className="btn btn--secondary" href="#contact">
              {t.hero.ctaSecondary}
            </a>
          </div>
        </div>
        <HeroVisual />
      </div>

      {/* Second calque des mêmes anneaux : seules les ondes animées, par-dessus l'illustration. */}
      <div className="hero__rings hero__rings--front">
        <Rings />
      </div>

      {/* Filet de l'entête : trait fin et court segment sable du côté du logo. La ligne fixée en bas de l'écran
          (JourneyDock) prend sa place quand les animations sont actives. */}
      <div className="container">
        <div className="hero__rule" aria-hidden="true" />
      </div>
    </section>
  );
}
