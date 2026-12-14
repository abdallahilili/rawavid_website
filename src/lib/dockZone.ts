/**
 * Pose `className` sur <html> tant que la section passe dans les `height` derniers pixels de la fenêtre, là où se
 * trouve la barre de parcours. Un IntersectionObserver suit aussi les changements de hauteur de la page (filtre,
 * accordéon, « voir plus »). Renvoie le nettoyage.
 */
export function watchDockZone(section: Element, className: string, height: number): () => void {
  const root = document.documentElement;
  let observer: IntersectionObserver | undefined;

  // La marge est en pixels (les navigateurs ne calculent pas les pourcentages de la même façon) : elle dépend de
  // la hauteur de la fenêtre, donc l'observateur est recréé quand celle-ci change.
  const observe = () => {
    observer?.disconnect();
    observer = new IntersectionObserver(([entry]) => root.classList.toggle(className, entry.isIntersecting), {
      rootMargin: `-${Math.max(window.innerHeight - height, 0)}px 0px 0px 0px`,
    });
    observer.observe(section);
  };
  observe();
  window.addEventListener('resize', observe);

  return () => {
    window.removeEventListener('resize', observe);
    observer?.disconnect();
    root.classList.remove(className);
  };
}
