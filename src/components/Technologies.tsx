import { useI18n } from '../i18n';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { techCategories, technologies } from '../content/technologies';
import SectionHeader from './ui/SectionHeader';
import './Technologies.css';

export default function Technologies() {
  const { t } = useI18n();
  const ref = useScrollReveal<HTMLDivElement>({ items: '.tech__group' });

  return (
    <section id="technologies" className="section section--ivory" aria-labelledby="tech-title">
      <div className="container">
        <SectionHeader
          id="tech-title"
          eyebrow={t.technologies.eyebrow}
          title={t.technologies.title}
          subtitle={t.technologies.body}
        />
        <div ref={ref} className="tech">
          {techCategories.map((cat) => (
            // Le titre reste avant la liste dans le document ; le CSS l'affiche sous le cadre.
            <div key={cat} className="tech__group">
              <h3 className="t-small tech__label">{t.technologies.categories[cat]}</h3>
              <ul className="tech__list">
                {technologies[cat].map(({ name, logo }) => (
                  <li key={name} className="tech__tile" title={name}>
                    <img src={`/tech/${logo}.svg`} alt={name} width={40} height={40} loading="lazy" />
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
