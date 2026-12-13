import { Plus } from 'lucide-react';
import { useI18n } from '../i18n';
import { useScrollReveal } from '../hooks/useScrollReveal';
import SectionHeader from './ui/SectionHeader';
import './FAQ.css';

export default function FAQ() {
  const { t } = useI18n();
  const ref = useScrollReveal<HTMLDivElement>({ items: '.faq__item', y: 16, stagger: 0.06 });

  return (
    <section id="faq" className="section" aria-labelledby="faq-title">
      <div className="container faq">
        <SectionHeader id="faq-title" eyebrow={t.faq.eyebrow} title={t.faq.title} />
        <div ref={ref} className="faq__list">
          {t.faq.items.map((item) => (
            <details key={item.q} className="faq__item">
              <summary className="faq__q">
                <span>{item.q}</span>
                <Plus className="faq__icon" size={20} aria-hidden="true" />
              </summary>
              <p className="faq__a muted">{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
