import { useCallback, useLayoutEffect, useRef, useState } from 'react';
import { gsap, MOTION_OK, ScrollTrigger } from '../lib/motion';

/** Épinglage seulement si l'écran est assez haut pour contenir le titre, la fiche et les commandes. */
const PIN_OK = `${MOTION_OK} and (min-height: 600px)`;

/** Défilement nécessaire pour passer d'une fiche à la suivante, en hauteurs d'écran. */
const SCROLL_PER_SLIDE = 0.6;

/**
 * Carousel qui avance avec le défilement de la page (GSAP ScrollTrigger).
 *
 * La scène est épinglée sous l'en-tête ; chaque portion de défilement fait passer à la fiche suivante, puis la page
 * reprend son cours après la dernière. À l'arrêt, le défilement se cale sur une fiche entière.
 *
 * Mouvement réduit demandé, ou écran trop bas : pas d'épinglage, on change de fiche avec les boutons ou en glissant.
 */
export function useScrollCarousel(count: number) {
  const stageRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<ScrollTrigger | null>(null);
  const positionRef = useRef(0);
  const [index, setIndex] = useState(0);

  /** Place chaque fiche selon son écart à la position courante (fractionnaire pendant le défilement). */
  const render = useCallback((position: number) => {
    positionRef.current = position;
    stageRef.current?.querySelectorAll<HTMLElement>('.carousel__slide').forEach((slide, i) => {
      const offset = i - position;
      slide.style.setProperty('--d', String(offset));
      slide.style.setProperty('--a', String(Math.min(Math.abs(offset), 1)));
    });
    setIndex(Math.round(position));
  }, []);

  useLayoutEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    render(positionRef.current);

    const mm = gsap.matchMedia();
    mm.add(PIN_OK, () => {
      stage.classList.add('is-pinned');
      const headerH = () => parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--header-h')) || 80;
      const state = { position: 0 };

      const tween = gsap.fromTo(
        state,
        { position: 0 },
        {
          position: count - 1,
          ease: 'none',
          onUpdate: () => render(state.position),
          scrollTrigger: {
            trigger: stage,
            start: () => `top ${headerH()}px`,
            end: () => `+=${Math.round(window.innerHeight * SCROLL_PER_SLIDE * (count - 1))}`,
            pin: true,
            scrub: 0.4,
            anticipatePin: 1,
            // Recalculé avant les déclencheurs des sections suivantes, dont la position dépend de l'espace réservé ici.
            refreshPriority: 1,
          },
        },
      );
      const trigger = tween.scrollTrigger;
      triggerRef.current = trigger ?? null;

      // Calage sur une fiche entière à l'arrêt du défilement. Fait avec le défilement natif : le `snap` de ScrollTrigger
      // se bat avec `scroll-behavior: smooth` et bloque la molette.
      const settle = () => {
        if (!trigger?.isActive) return;
        const step = (trigger.end - trigger.start) / (count - 1);
        const raw = (window.scrollY - trigger.start) / step;
        // Un geste d'au moins un dixième de fiche suffit à passer à la suivante, dans le sens du défilement.
        const next = trigger.direction > 0 ? Math.ceil(raw - 0.1) : Math.floor(raw + 0.1);
        if (Math.abs(next - raw) * step > 2) window.scrollTo({ top: trigger.start + next * step, behavior: 'smooth' });
      };
      ScrollTrigger.addEventListener('scrollEnd', settle);

      return () => {
        ScrollTrigger.removeEventListener('scrollEnd', settle);
        triggerRef.current = null;
        stage.classList.remove('is-pinned');
        render(Math.round(positionRef.current));
      };
    });

    return () => mm.revert();
  }, [count, render]);

  /** Boutons, points, clavier et glissement. Quand la scène est épinglée, c'est la page qui défile jusqu'à la fiche. */
  const goTo = useCallback(
    (target: number) => {
      const next = Math.max(0, Math.min(count - 1, target));
      const trigger = triggerRef.current;
      if (trigger) {
        const top = trigger.start + ((trigger.end - trigger.start) * next) / (count - 1);
        window.scrollTo({ top, behavior: 'smooth' });
      } else {
        render(next);
      }
    },
    [count, render],
  );

  return { stageRef, index, goTo };
}
