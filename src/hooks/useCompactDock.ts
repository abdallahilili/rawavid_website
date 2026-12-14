import { useLayoutEffect, useRef } from 'react';
import { watchDockZone } from '../lib/dockZone';
import { motion } from '../lib/motion';

/** Délai sans défilement après lequel la barre de parcours reprend sa taille. */
const REST_MS = 220;

/**
 * Signale à la barre de parcours qu'une section occupe le bas de l'écran (`className` sur <html>), et qu'un
 * défilement est en cours (`is-scrolling`) ; le CSS de la section décide de ce qu'elle devient.
 * Mouvement réduit demandé : la barre n'existe pas, rien n'est posé.
 */
export function useCompactDock<T extends HTMLElement = HTMLElement>(className: string) {
  const ref = useRef<T>(null);

  useLayoutEffect(() => {
    const section = ref.current;
    if (!section) return;

    return motion(section, () => {
      const root = document.documentElement;
      let timer = 0;
      const onScroll = () => {
        root.classList.add('is-scrolling');
        window.clearTimeout(timer);
        timer = window.setTimeout(() => root.classList.remove('is-scrolling'), REST_MS);
      };
      const unwatch = watchDockZone(section, className, 48);
      window.addEventListener('scroll', onScroll, { passive: true });

      return () => {
        unwatch();
        window.removeEventListener('scroll', onScroll);
        window.clearTimeout(timer);
        root.classList.remove('is-scrolling');
      };
    });
  }, [className]);

  return ref;
}
