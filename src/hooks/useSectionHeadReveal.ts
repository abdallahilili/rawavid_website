import { useLayoutEffect, useRef } from 'react';
import { gsap, motion } from '../lib/motion';

/**
 * Entrée d'un en-tête de section : le surtitre apparaît et son filet sable se trace (variable CSS `--line`,
 * voir `.eyebrow::before`), puis le titre et le sous-titre montent en cascade.
 */
export function useSectionHeadReveal<T extends HTMLElement = HTMLElement>() {
  const ref = useRef<T>(null);

  useLayoutEffect(() => {
    const root = ref.current;
    if (!root) return;

    return motion(root, () => {
      const eyebrow = root.querySelector('.eyebrow');
      const rest = Array.from(root.children).filter((el) => el !== eyebrow);

      const tl = gsap.timeline({
        defaults: { ease: 'power3.out' },
        scrollTrigger: { trigger: root, start: 'top 88%', end: 'max', once: true },
      });

      if (eyebrow) {
        tl.from(eyebrow, { opacity: 0, y: 12, duration: 0.5 }, 0);
        tl.fromTo(eyebrow, { '--line': 0 }, { '--line': 1, duration: 0.7, ease: 'power2.inOut' }, 0.1);
      }
      tl.from(rest, { opacity: 0, y: 22, duration: 0.8, stagger: 0.1, clearProps: 'opacity,transform' }, 0.1);
    });
  }, []);

  return ref;
}
