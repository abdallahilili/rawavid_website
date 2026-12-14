import { useEffect } from 'react';
import { ScrollTrigger } from '../lib/motion';

/**
 * Recalcule les positions des ScrollTrigger quand la mise en page change sans que la fenêtre soit
 * redimensionnée : police du site chargée après coup, ou changement de langue (textes de longueurs
 * différentes, sens de lecture inversé).
 */
export function useScrollRefresh(locale: string) {
  useEffect(() => {
    // Attend la peinture qui suit le changement de langue avant de mesurer.
    const id = requestAnimationFrame(() => ScrollTrigger.refresh());
    return () => cancelAnimationFrame(id);
  }, [locale]);

  useEffect(() => {
    let cancelled = false;
    document.fonts?.ready.then(() => {
      if (!cancelled) ScrollTrigger.refresh();
    });
    return () => {
      cancelled = true;
    };
  }, []);
}
