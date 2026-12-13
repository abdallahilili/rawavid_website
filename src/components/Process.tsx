import { CodeXml, PenTool, Rocket, ShieldCheck, Target, type LucideIcon } from 'lucide-react';
import { useI18n } from '../i18n';
import { useStepLines } from '../hooks/useStepLines';
import SectionHeader from './ui/SectionHeader';
import './Process.css';

/** Icônes dans le même ordre que `t.process.steps`. */
const icons: readonly LucideIcon[] = [Target, PenTool, CodeXml, ShieldCheck, Rocket];

export default function Process() {
  const { t } = useI18n();
  const steps = t.process.steps;
  const linesRef = useStepLines<HTMLDivElement>();

  return (
    <section id="process" className="section" aria-labelledby="process-title">
      <div ref={linesRef} className="container">
        <SectionHeader id="process-title" eyebrow={t.process.eyebrow} title={t.process.title} />
        <ol className="steps">
          {steps.map((step, i) => {
            const Icon = icons[i];
            return (
              // Clé par position : l'état d'avancement posé sur chaque étape survit au changement de langue.
              <li key={i} className="step">
                {i < steps.length - 1 && (
                  <span className="step__line" aria-hidden="true">
                    <span className="step__fill" />
                  </span>
                )}
                <span className="step__node" aria-hidden="true">
                  {String(i + 1).padStart(2, '0')}
                </span>
                {/* Même fiche que dans les services : icône, titre, texte. */}
                <div className="step__card">
                  <Icon size={28} aria-hidden="true" />
                  <h3 className="t-h2 step__title">{step.title}</h3>
                  <p>{step.description}</p>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
