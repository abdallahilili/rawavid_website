import { useEffect, useRef, useState } from 'react';
import { ScrollTrigger } from '../lib/motion';

/**
 * Suivi du défilement pour la barre de navigation, avec ScrollTrigger.
 * - `headerRef` : reçoit la classe `is-scrolled` dès que la page a quitté le haut.
 * - `active` : identifiant de la section qui occupe le milieu de la fenêtre (pour `aria-current`), ou null en haut de page.
 *
 * Ce n'est pas une animation : le suivi reste actif même si l'utilisateur demande de réduire les mouvements.
 */
export function useHeaderScroll<T extends HTMLElement = HTMLElement>(sectionIds: readonly string[]) {
  const headerRef = useRef<T>(null);
  const [active, setActive] = useState<string | null>(null);
  const key = sectionIds.join('|');

  useEffect(() => {
    const triggers: ScrollTrigger[] = [];

    if (headerRef.current) {
      triggers.push(
        ScrollTrigger.create({
          trigger: document.body,
          start: 'top -8',
          end: 'max',
          toggleClass: { targets: headerRef.current, className: 'is-scrolled' },
        }),
      );
    }

    for (const id of key.split('|')) {
      const section = document.getElementById(id);
      if (!section) continue;
      triggers.push(
        ScrollTrigger.create({
          trigger: section,
          start: 'top 50%',
          end: 'bottom 50%',
          onToggle: (self) => {
            if (self.isActive) setActive(id);
            else setActive((current) => (current === id ? null : current));
          },
        }),
      );
    }

    return () => triggers.forEach((t) => t.kill());
  }, [key]);

  return { headerRef, active };
}
