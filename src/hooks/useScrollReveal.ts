import { useLayoutEffect, useRef } from 'react';
import { gsap, motion, ScrollTrigger } from '../lib/motion';

interface RevealOptions {
  /** Sélecteur des descendants à faire entrer en cascade. Sans lui, c'est l'élément lui-même qui entre. */
  items?: string;
  /** Décalage vertical de départ, en px. */
  y?: number;
  /** Délai entre deux éléments d'un même groupe, en secondes. */
  stagger?: number;
  /** Position de déclenchement (syntaxe ScrollTrigger : « top 88% » = haut de l'élément à 88 % de la fenêtre). */
  start?: string;
  /** Change de valeur quand le contenu des éléments change (filtre, liste) : l'entrée rejoue sur le nouveau contenu. */
  refreshKey?: unknown;
}

/**
 * Fait entrer l'élément (ou ses descendants `items`) quand il arrive dans la fenêtre, avec GSAP ScrollTrigger.
 *
 * - Les éléments sont masqués avant la première peinture (useLayoutEffect), donc sans éclair de contenu visible.
 * - Les éléments d'une grille qui entrent ensemble sont décalés en cascade (ScrollTrigger.batch).
 * - `end: 'max'` : un élément déjà dépassé (rechargement en milieu de page, ancre) apparaît quand même.
 * - Mouvement réduit demandé : rien n'est masqué ni animé.
 */
export function useScrollReveal<T extends HTMLElement = HTMLElement>({
  items,
  y = 24,
  stagger = 0.07,
  start = 'top 88%',
  refreshKey,
}: RevealOptions = {}) {
  const ref = useRef<T>(null);

  useLayoutEffect(() => {
    const root = ref.current;
    if (!root) return;

    return motion(root, () => {
      const targets = items ? gsap.utils.toArray<HTMLElement>(root.querySelectorAll(items)) : [root];
      if (targets.length === 0) return;

      gsap.set(targets, { opacity: 0, y });
      ScrollTrigger.batch(targets, {
        start,
        end: 'max',
        once: true,
        onEnter: (batch) =>
          gsap.to(batch, {
            opacity: 1,
            y: 0,
            duration: 0.8,
            ease: 'power3.out',
            stagger,
            overwrite: true,
            // Rend la main au CSS (survols, transitions) une fois l'entrée terminée.
            clearProps: 'opacity,transform',
          }),
      });
    });
  }, [items, y, stagger, start, refreshKey]);

  return ref;
}
