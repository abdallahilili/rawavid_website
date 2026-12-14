import { CodeXml, PenTool, Rocket, ShieldCheck, Target, type LucideIcon } from 'lucide-react';
import { useI18n } from '../i18n';
import { useSnakePath } from '../hooks/useSnakePath';
import SectionHeader from './ui/SectionHeader';
import './Process.css';

/** Icônes dans le même ordre que `t.process.steps`. */
const icons: readonly LucideIcon[] = [Target, PenTool, CodeXml, ShieldCheck, Rocket];

export default function Process() {
  const { t } = useI18n();
  const steps = t.process.steps;
  const snakeRef = useSnakePath<HTMLDivElement>();

  return (
    <section id="process" className="section" aria-labelledby="process-title">
      <div className="container">
        <SectionHeader id="process-title" eyebrow={t.process.eyebrow} title={t.process.title} />
        <div ref={snakeRef} className="snake">
          {/* Le tracé est calculé par useSnakePath d'après la position des pastilles. */}
          <svg className="snake__svg" aria-hidden="true">
            <path className="snake__rail" />
            <path className="snake__fill" />
          </svg>
          <ol className="steps">
            {steps.map((step, i) => {
              const Icon = icons[i];
              return (
                // Clé par position : l'état d'avancement posé sur chaque étape survit au changement de langue.
                <li key={i} className="step">
                  <span className="step__node" aria-hidden="true">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <div className="step__card">
                    <Icon size={20} aria-hidden="true" />
                    <h3 className="step__title">{step.title}</h3>
                    <p>{step.description}</p>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
