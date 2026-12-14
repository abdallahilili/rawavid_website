import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { ChevronUp } from 'lucide-react';
import { useI18n } from '../../i18n';
import { useJourneyDock } from '../../hooks/useJourneyDock';
import StageSprite from './sprites';
import './Journey.css';

/** Position d'un repère sur la ligne : 0 au début, 5 à l'arrivée (voir --i dans Journey.css). */
const at = (i: number) => ({ '--i': i }) as CSSProperties;

/**
 * Ligne de progression fixée en bas de l'écran : une petite image posée sur sa pointe avance avec le défilement
 * jusqu'à l'arrivée (juste avant Contact) et se transforme en route : tablette de pierre gravée, peau écrite
 * à l'encre, papiers, imprimante, nuage.
 *
 * Un clic sur l'image (ou sur son texte) ouvre le message de l'étape et le garde ouvert ; un nouveau clic,
 * un clic ailleurs ou Échap le referme. Sans animation demandée (« réduire les animations »), la ligne
 * n'est pas affichée et le filet d'origine du Hero reste en place ; les étapes restent lisibles dans JourneyEnd.
 */
export default function JourneyDock() {
  const { t, locale } = useI18n();
  const ref = useRef<HTMLDivElement>(null);
  const headRef = useRef<HTMLDivElement>(null);
  const [stage, setStage] = useState(0);
  const [open, setOpen] = useState(false);
  useJourneyDock(ref, setStage, locale);

  useEffect(() => {
    if (!open) return;
    const outside = (event: MouseEvent) => {
      if (!headRef.current?.contains(event.target as Node)) setOpen(false);
    };
    const escape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
    };
    document.addEventListener('click', outside);
    document.addEventListener('keydown', escape);
    return () => {
      document.removeEventListener('click', outside);
      document.removeEventListener('keydown', escape);
    };
  }, [open]);

  const toggle = () => {
    // Le message affiché tout seul s'efface : la bulle suit maintenant le choix du visiteur.
    ref.current?.classList.remove('is-telling');
    setOpen((value) => !value);
  };

  const { steps } = t.journey;

  return (
    <div ref={ref} className="journey-dock" data-stage={stage} data-open={open || undefined}>
      <div className="container">
        <div className="journey-dock__track">
          <span className="journey-dock__fill" aria-hidden="true" />
          {steps.map((_, i) => (
            <span key={i} className={`journey-dock__dot${i <= stage ? ' is-on' : ''}`} style={at(i)} aria-hidden="true" />
          ))}
          <span className="journey-dock__dot" style={at(steps.length)} aria-hidden="true" />

          {/* Le bouton (clavier et lecteurs d'écran) est l'image ; un clic sur le texte agit comme lui. */}
          <div ref={headRef} className="journey-dock__head" onClick={toggle}>
            <button
              type="button"
              className="journey-dock__bubble"
              aria-label={steps[stage].title}
              aria-expanded={open}
              aria-controls="journey-dock-chip"
            >
              {steps.map((_, i) => (
                <span key={i} className={`journey-dock__sprite${i === stage ? ' is-active' : i < stage ? ' is-past' : ''}`}>
                  <StageSprite stage={i} />
                </span>
              ))}
            </button>

            <div id="journey-dock-chip" className="journey-dock__chip">
              {steps.map((step, i) => (
                <div key={i} className={`journey-dock__caption${i === stage ? ' is-active' : ''}`}>
                  <p className="journey-dock__line">
                    <span className="journey-dock__num">{String(i + 1).padStart(2, '0')}</span>
                    <span>{step.title}</span>
                    <ChevronUp className="journey-dock__more" aria-hidden="true" />
                  </p>
                  <p className="journey-dock__text">{step.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
