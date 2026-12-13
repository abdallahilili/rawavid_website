import { useI18n } from '../../i18n';
import { useScrollReveal } from '../../hooks/useScrollReveal';
import Logo from '../ui/Logo';
import { CloudScene } from './sprites';
import './Journey.css';

/**
 * Arrivée du parcours, juste avant Contact : le nuage au centre, le logo, le message et le bouton vers Contact.
 * La liste des étapes est lue par les lecteurs d'écran (la ligne animée, elle, est décorative).
 */
export default function JourneyEnd() {
  const { t } = useI18n();
  const ref = useScrollReveal<HTMLDivElement>({ items: '.journey-end__reveal', y: 28, stagger: 0.14, start: 'top 85%' });
  const { label, steps, message, cta } = t.journey;

  return (
    <section id="journey-end" className="section section--navy on-navy journey-end" aria-labelledby="journey-end-title">
      <div ref={ref} className="container journey-end__inner">
        <div className="journey-end__art" aria-hidden="true">
          <CloudScene />
        </div>
        <div className="journey-end__reveal">
          <Logo tone="reversed" />
        </div>
        <h2 id="journey-end-title" className="journey-end__message journey-end__reveal">
          {message}
        </h2>
        <a className="btn btn--on-navy journey-end__reveal" href="#contact">
          {cta}
        </a>

        <ol className="sr-only" aria-label={label}>
          {steps.map((step) => (
            <li key={step.title}>
              {step.title} : {step.text}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
