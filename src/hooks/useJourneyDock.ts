import { useLayoutEffect, type RefObject } from 'react';
import { gsap, motion, ScrollTrigger } from '../lib/motion';
import { createCloudArrival } from '../components/journey/cloudArrival';

/** Nombre d'étapes : chacune occupe un cinquième de la ligne. */
const STAGES = 5;
/** Durée pendant laquelle le court message d'une étape reste affiché après son apparition. */
const TELL_MS = 3600;

/**
 * Fait avancer la ligne fixée en bas de l'écran avec le défilement, du haut de la page jusqu'à l'arrivée
 * (#journey-end, juste avant Contact), où le petit nuage devient la grande scène et la ligne s'efface, jusqu'à
 * l'entrée de Contact, où le nuage revient sur la ligne.
 *
 * `--p` (0 à 1) place la pointe de la ligne ; `onStage` reçoit l'étape courante (0 à 4).
 * Mouvement réduit demandé : rien n'est construit, la ligne reste masquée.
 */
export function useJourneyDock(ref: RefObject<HTMLElement>, onStage: (stage: number) => void, locale: string) {
  useLayoutEffect(() => {
    const dock = ref.current;
    const arrival = document.getElementById('journey-end');
    const main = document.getElementById('main');
    if (!dock || !arrival) return;

    return motion(dock, () => {
      const root = document.documentElement;
      const bubble = dock.querySelector('.journey-dock__bubble');
      const progress = { p: 0 };
      let stage = -1;
      let tellTimer = 0;
      let refreshTimer = 0;

      root.classList.add('has-journey-dock');

      const render = () => {
        const { p } = progress;
        dock.style.setProperty('--p', p.toFixed(4));
        // Le texte passe devant ou derrière l'image pour ne jamais sortir de l'écran.
        dock.dataset.side = p > 0.48 ? 'before' : 'after';

        const next = Math.min(STAGES - 1, Math.floor(p * STAGES + 0.001));
        if (next === stage) return;
        const first = stage < 0;
        if (!first && bubble) {
          gsap.fromTo(bubble, { scale: 1.2 }, { scale: 1, duration: 0.5, ease: 'back.out(2.5)', overwrite: true });
        }
        stage = next;
        onStage(next);
        dock.classList.add('is-telling');
        window.clearTimeout(tellTimer);
        // Au chargement, le premier message attend que l'image soit posée sur la ligne.
        tellTimer = window.setTimeout(() => dock.classList.remove('is-telling'), first ? TELL_MS + 2000 : TELL_MS);
      };

      const line = gsap.to(progress, {
        p: 1,
        ease: 'none',
        onUpdate: render,
        scrollTrigger: { start: 0, endTrigger: arrival, end: 'top 80%', scrub: 0.4, invalidateOnRefresh: true },
      });
      render();

      // Après un recalcul (page rechargée en bas, par exemple), GSAP replace l'animation sans redessiner :
      // la pointe et l'image sont remises à la position du défilement.
      const resync = () => {
        if (!line.scrollTrigger) return;
        line.progress(line.scrollTrigger.progress);
        render();
      };
      ScrollTrigger.addEventListener('refresh', resync);

      // L'arrivée prend le relais : le petit nuage s'envole vers la grande scène et la ligne s'efface.
      const removeArrival = createCloudArrival(dock, arrival);

      // Entrée : la ligne se trace depuis le début, puis l'image s'y pose.
      gsap.from(dock.querySelector('.journey-dock__track'), {
        width: '0%',
        duration: 1.1,
        delay: 0.5,
        ease: 'power2.inOut',
        clearProps: 'width',
      });
      gsap.from(dock.querySelector('.journey-dock__head'), {
        opacity: 0,
        scale: 0.3,
        duration: 0.6,
        delay: 1.3,
        ease: 'back.out(2)',
        clearProps: 'opacity,transform',
      });

      // La page change de hauteur (« voir plus », FAQ, images) : les positions sont recalculées.
      const observer = new ResizeObserver(() => {
        window.clearTimeout(refreshTimer);
        refreshTimer = window.setTimeout(() => ScrollTrigger.refresh(), 200);
      });
      if (main) observer.observe(main);

      return () => {
        observer.disconnect();
        ScrollTrigger.removeEventListener('refresh', resync);
        removeArrival();
        window.clearTimeout(refreshTimer);
        window.clearTimeout(tellTimer);
        root.classList.remove('has-journey-dock');
        dock.classList.remove('is-telling');
        dock.style.removeProperty('--p');
      };
    });
  }, [ref, onStage, locale]);
}
