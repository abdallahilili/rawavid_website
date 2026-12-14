import { useLayoutEffect, useRef } from 'react';
import { watchDockZone } from '../lib/dockZone';
import { gsap, motion } from '../lib/motion';

/** Largeur d'un virage, et poignée de Bézier qui donne un quart d'ellipse. */
const TURN = 40;
const K = 0.5523;

/**
 * Serpentin du processus : trace une courbe continue d'une pastille à l'autre, puis la dessine avec le défilement
 * (stroke-dashoffset) ; chaque étape reçoit `is-reached` quand le trait atteint sa pastille.
 * Le tracé est calculé d'après les positions réelles : le sens de lecture et la hauteur des fiches sont suivis
 * sans rien répéter ici. Mouvement réduit demandé : le tracé est entier et toutes les pastilles sont allumées.
 */
export function useSnakePath<T extends HTMLElement = HTMLElement>() {
  const ref = useRef<T>(null);

  useLayoutEffect(() => {
    const root = ref.current;
    const list = root?.querySelector<HTMLElement>('.steps');
    const rail = root?.querySelector<SVGPathElement>('.snake__rail');
    const fill = root?.querySelector<SVGPathElement>('.snake__fill');
    if (!root || !list || !rail || !fill) return;
    const steps = Array.from(list.children) as HTMLElement[];

    const state = { progress: 1 };
    /** Longueur du tracé à chaque pastille. */
    let marks: number[] = [];
    let total = 0;

    const render = () => {
      const drawn = state.progress * total;
      fill.style.strokeDasharray = `${total} ${total}`;
      fill.style.strokeDashoffset = String(total - drawn);
      steps.forEach((step, i) => step.classList.toggle('is-reached', drawn > 0 && drawn >= marks[i] - 0.5));
    };

    const build = () => {
      const points = steps.map((step) => {
        const node = step.firstElementChild as HTMLElement;
        return {
          x: step.offsetLeft + node.offsetLeft + node.offsetWidth / 2,
          y: step.offsetTop + node.offsetTop + node.offsetHeight / 2,
        };
      });

      let d = `M${points[0].x} ${points[0].y}`;
      marks = points.map((b, i) => {
        if (i > 0) {
          const a = points[i - 1];
          const turn = Math.sign(b.x - a.x) * TURN;
          // La traversée passe à la limite entre les deux étapes, là où il n'y a pas de fiche.
          const y = steps[i].offsetTop;
          d +=
            ` C${a.x} ${a.y + K * (y - a.y)} ${a.x + turn * (1 - K)} ${y} ${a.x + turn} ${y}` +
            ` L${b.x - turn} ${y}` +
            ` C${b.x - turn * (1 - K)} ${y} ${b.x} ${b.y - K * (b.y - y)} ${b.x} ${b.y}`;
        }
        fill.setAttribute('d', d);
        return i > 0 ? fill.getTotalLength() : 0;
      });
      total = marks[marks.length - 1];
      rail.setAttribute('d', d);
      render();
    };

    build();
    const observer = new ResizeObserver(build);
    [root, ...steps].forEach((element) => observer.observe(element));
    // Le sens de lecture est posé sur <html> après le rendu : les virages sont alors recalculés.
    const direction = new MutationObserver(build);
    direction.observe(document.documentElement, { attributeFilter: ['dir'] });

    const revert = motion(root, () => {
      list.classList.add('is-tracking');
      state.progress = 0;
      render();

      gsap.to(state, {
        progress: 1,
        ease: 'none',
        onUpdate: render,
        scrollTrigger: {
          trigger: list,
          start: 'top 80%',
          end: 'bottom 80%', // la pointe du trait suit la ligne des 80 % de la fenêtre
          // Le trait rattrape le défilement en douceur : après un grand saut, les pastilles s'allument une à une.
          scrub: 0.8,
        },
      });

      // Section présente dans le bas de l'écran : la barre de parcours y reçoit un fond (voir Process.css).
      const unwatch = watchDockZone(root.closest('section') ?? root, 'is-process-docked', 76);

      return () => {
        unwatch();
        list.classList.remove('is-tracking');
        state.progress = 1;
        render();
      };
    });

    return () => {
      revert();
      observer.disconnect();
      direction.disconnect();
    };
  }, []);

  return ref;
}
