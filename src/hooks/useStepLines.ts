import { useLayoutEffect, useRef } from 'react';
import { gsap, motion } from '../lib/motion';

/**
 * Avancement du processus lié au défilement : le filet qui relie les repères se remplit, et chaque étape (repère et
 * fiche) apparaît quand il l'atteint ; tout se referme en remontant. Pose `--fill` (0 à 1) et la classe `is-reached`.
 * On anime des dimensions en % (pas un scale) : en arabe, l'origine d'un scale serait figée en px.
 * Mouvement réduit demandé : rien n'est posé, la frise est affichée entièrement allumée.
 */
export function useStepLines<T extends HTMLElement = HTMLElement>() {
  const ref = useRef<T>(null);

  useLayoutEffect(() => {
    const root = ref.current;
    if (!root) return;

    return motion(root, () => {
      const list = root.querySelector<HTMLElement>('.steps');
      if (!list) return;
      const steps = Array.from(list.children) as HTMLElement[];
      const segments = steps.length - 1;
      // La mise en page (ligne ou colonne) est décidée par le CSS : on la lit au lieu de répéter son seuil ici.
      const inRow = () => steps[1].offsetTop === steps[0].offsetTop;

      const render = (progress: number) => {
        steps.forEach((step, i) => {
          step.style.setProperty('--fill', String(Math.min(Math.max(progress * segments - i, 0), 1)));
          step.classList.toggle('is-reached', progress > 0 && progress * segments >= i - 0.001);
        });
      };

      list.classList.add('is-tracking');
      render(0);
      const state = { progress: 0 };
      gsap.fromTo(
        state,
        { progress: 0 },
        {
          progress: 1,
          ease: 'none',
          onUpdate: () => render(state.progress),
          scrollTrigger: {
            trigger: list,
            start: () => (inRow() ? 'top 85%' : 'top 80%'),
            // En colonne, chaque étape apparaît quand son repère passe aux 80 % de la fenêtre.
            end: () =>
              `+=${Math.round(inRow() ? window.innerHeight * 0.3 : steps[segments].offsetTop - steps[0].offsetTop)}`,
            // Le filet rattrape le défilement en douceur : après un grand saut, les étapes arrivent l'une après l'autre.
            scrub: 0.8,
          },
        },
      );

      return () => {
        list.classList.remove('is-tracking');
        steps.forEach((step) => {
          step.classList.remove('is-reached');
          step.style.removeProperty('--fill');
        });
      };
    });
  }, []);

  return ref;
}
