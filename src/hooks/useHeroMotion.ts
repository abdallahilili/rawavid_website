import { useLayoutEffect, useRef } from 'react';
import { gsap, motion } from '../lib/motion';

/**
 * Animation du Hero au défilement : le contenu et les anneaux glissent à des vitesses différentes.
 * L'entrée en cascade du titre, du texte et des boutons est en CSS (Hero.css) : elle doit jouer dès la première
 * peinture du HTML pré-généré, avant le chargement du JavaScript.
 */
export function useHeroMotion<T extends HTMLElement = HTMLElement>() {
  const ref = useRef<T>(null);

  useLayoutEffect(() => {
    const root = ref.current;
    if (!root) return;

    return motion(root, () => {
      const pick = (sel: string) => root.querySelector(sel);

      // Parallaxe légère : le texte part plus vite que les anneaux quand on quitte le Hero.
      const scrub = { trigger: root, start: 0, end: 'bottom top', scrub: true };
      gsap.to(root.querySelectorAll('.hero__rings'), { yPercent: 22, ease: 'none', scrollTrigger: scrub });
      gsap.to(pick('.hero__copy'), { y: -56, opacity: 0.2, ease: 'none', scrollTrigger: scrub });
    });
  }, []);

  return ref;
}
