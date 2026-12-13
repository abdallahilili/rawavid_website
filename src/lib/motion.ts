import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

// Sur mobile, la barre d'adresse qui se replie ne doit pas recalculer toutes les positions.
ScrollTrigger.config({ ignoreMobileResize: true });

export { gsap, ScrollTrigger };

/** Les animations ne tournent que si l'utilisateur n'a pas demandé de les réduire. */
export const MOTION_OK = '(prefers-reduced-motion: no-preference)';

/**
 * Exécute `build` (qui crée les tweens et les ScrollTrigger) dans un contexte GSAP lié à `scope`.
 * Le retour est la fonction de nettoyage à renvoyer depuis un effet : elle supprime les animations
 * et rend aux éléments leur style d'origine. Si le mouvement réduit est demandé, `build` n'est pas
 * appelé du tout : le contenu reste visible, immobile.
 */
export function motion(scope: Element, build: () => void | (() => void)): () => void {
  const mm = gsap.matchMedia(scope);
  mm.add(MOTION_OK, build);
  return () => mm.revert();
}
