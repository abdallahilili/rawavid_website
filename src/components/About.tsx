import { useI18n } from '../i18n';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { aboutStats, aboutText } from '../content/about';
import SectionHeader from './ui/SectionHeader';
import './About.css';

/**
 * « Qui sommes-nous ». Même gabarit que les autres sections (surtitre, titre, texte, puis contenu en dessous),
 * mais volontairement absente de la barre de navigation.
 * Une seule langue à la fois : en arabe, la section est en arabe seul (demande du client).
 */
export default function About() {
  const { locale } = useI18n();
  const main = aboutText[locale];
  const ref = useScrollReveal<HTMLUListElement>({ items: '.about__stat', stagger: 0.06 });

  return (
    <section id="about" className="section section--white" aria-labelledby="about-title">
      <div className="container">
        <SectionHeader
          id="about-title"
          eyebrow={main.eyebrow}
          title={main.title}
          subtitle={main.body}
        />

        <ul ref={ref} className="about__stats">
          {aboutStats.map(({ id, value }) => (
            <li key={id} className="about__stat">
              <span className="about__value" dir="auto">
                {main.values?.[id] ?? value}
              </span>
              <span className="about__label">{main.labels[id]}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
