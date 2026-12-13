import { useLayoutEffect, useRef } from 'react';
import { gsap, motion } from '../lib/motion';

/**
 * Animations du Hero : le titre, le texte et les boutons entrent en cascade (les anneaux ont leur propre
 * animation CSS), puis le contenu et les anneaux glissent à des vitesses différentes au défilement.
 */
export function useHeroMotion<T extends HTMLElement = HTMLElement>() {
  const ref = useRef<T>(null);

  useLayoutEffect(() => {
    const root = ref.current;
    if (!root) return;

    return motion(root, () => {
      const pick = (sel: string) => root.querySelector(sel);
      const title = pick('.hero__title');
      const lead = pick('.hero__lead');
      const actions = Array.from(root.querySelectorAll('.hero__actions > *'));

      const intro = gsap.timeline({ defaults: { ease: 'power3.out' } });
      if (title) intro.from(title, { opacity: 0, y: 40, duration: 1 });
      if (lead) intro.from(lead, { opacity: 0, y: 26, duration: 0.85 }, '-=0.65');
      if (actions.length) intro.from(actions, { opacity: 0, y: 20, duration: 0.7, stagger: 0.1 }, '-=0.55');

      // Parallaxe légère : le texte part plus vite que les anneaux quand on quitte le Hero.
      const scrub = { trigger: root, start: 0, end: 'bottom top', scrub: true };
      gsap.to(pick('.hero__rings'), { yPercent: 22, ease: 'none', scrollTrigger: scrub });
      gsap.to(pick('.hero__copy'), { y: -56, opacity: 0.2, ease: 'none', scrollTrigger: scrub });
    });
  }, []);

  return ref;
}
