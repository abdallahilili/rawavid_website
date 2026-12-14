import { useCallback, useSyncExternalStore } from 'react';

/** Vrai tant que la requête média est remplie ; suit les changements (rotation, redimensionnement). */
export function useMediaQuery(query: string): boolean {
  const subscribe = useCallback(
    (onChange: () => void) => {
      const list = window.matchMedia(query);
      list.addEventListener('change', onChange);
      return () => list.removeEventListener('change', onChange);
    },
    [query],
  );
  // Troisième argument : valeur utilisée pour le HTML pré-généré (pas de fenêtre) puis pendant l'hydratation.
  return useSyncExternalStore(
    subscribe,
    () => window.matchMedia(query).matches,
    () => false,
  );
}
