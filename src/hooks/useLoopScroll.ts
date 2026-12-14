import { useCallback, useEffect, useRef } from 'react';
import { MOTION_OK } from '../lib/motion';

/** Temps mis par le défilement automatique pour parcourir une copie de la liste. */
const LOOP_SECONDS = 40;
/** Reprise du défilement automatique après un geste du visiteur. */
const RESUME_MS = 3000;

/** `scrollLeft` est négatif en arabe : la position se compte toujours depuis le début de ligne. */
const sign = () => (document.documentElement.dir === 'rtl' ? -1 : 1);

/** Ramène la position entre une demie et une copie et demie : même image à l'écran, de la marge des deux côtés. */
const wrap = (position: number, copy: number) => ((((position - copy / 2) % copy) + copy) % copy) + copy / 2;

/**
 * Bandeau en boucle que le visiteur peut aussi faire défiler lui-même (doigt, pavé tactile, clavier, boutons).
 * La zone contient plusieurs copies identiques de la liste (`ul`) : on saute d'une copie à l'autre sans que cela se voie.
 *
 * Le défilement automatique s'arrête au survol, au focus clavier et pendant quelques secondes après un geste.
 */
export function useLoopScroll() {
  const ref = useRef<HTMLDivElement>(null);
  const holdRef = useRef(0);

  useEffect(() => {
    const box = ref.current;
    const list = box?.querySelector('ul');
    if (!box || !list) return;

    const motion = window.matchMedia(MOTION_OK);
    const hover = window.matchMedia('(hover: hover)');
    let position: number | null = null;
    let last = performance.now();
    let touching = false;
    let frame = 0;
    let idle = 0;

    const hold = () => {
      holdRef.current = performance.now() + RESUME_MS;
    };

    const tick = (now: number) => {
      frame = requestAnimationFrame(tick);
      const elapsed = Math.max(0, Math.min(now - last, 100)) / 1000;
      last = now;

      const stopped =
        !motion.matches ||
        touching ||
        now < holdRef.current ||
        box.matches(':focus-visible') ||
        (hover.matches && box.matches(':hover'));
      if (stopped) {
        position = null; // à la reprise, on repart de là où le visiteur s'est arrêté
        return;
      }

      const copy = list.offsetWidth;
      position = wrap((position ?? box.scrollLeft * sign()) + (copy / LOOP_SECONDS) * elapsed, copy);
      box.scrollLeft = position * sign();
    };

    // Une fois le geste terminé (inertie comprise), retour discret au milieu des copies.
    const onScroll = () => {
      if (performance.now() < holdRef.current) hold();
      window.clearTimeout(idle);
      idle = window.setTimeout(() => {
        if (touching) return;
        const current = box.scrollLeft * sign();
        const next = wrap(current, list.offsetWidth);
        if (Math.abs(next - current) > 1) box.scrollLeft = next * sign();
      }, 150);
    };

    const onTouchStart = () => {
      touching = true;
      hold();
    };
    const onTouchEnd = () => {
      touching = false;
      hold();
      onScroll();
    };

    box.addEventListener('scroll', onScroll, { passive: true });
    box.addEventListener('wheel', hold, { passive: true });
    box.addEventListener('touchstart', onTouchStart, { passive: true });
    box.addEventListener('touchend', onTouchEnd);
    box.addEventListener('touchcancel', onTouchEnd);
    frame = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(frame);
      window.clearTimeout(idle);
      box.removeEventListener('scroll', onScroll);
      box.removeEventListener('wheel', hold);
      box.removeEventListener('touchstart', onTouchStart);
      box.removeEventListener('touchend', onTouchEnd);
      box.removeEventListener('touchcancel', onTouchEnd);
    };
  }, []);

  /** Avance d'une tuile vers la gauche (-1) ou vers la droite (1) de l'écran, quel que soit le sens de lecture. */
  const move = useCallback((direction: -1 | 1) => {
    const box = ref.current;
    const list = box?.querySelector('ul');
    if (!box || !list) return;
    holdRef.current = performance.now() + RESUME_MS;
    box.scrollLeft = wrap(box.scrollLeft * sign(), list.offsetWidth) * sign();
    box.scrollBy({ left: direction * (list.offsetWidth / list.children.length), behavior: 'smooth' });
  }, []);

  return { ref, move };
}
