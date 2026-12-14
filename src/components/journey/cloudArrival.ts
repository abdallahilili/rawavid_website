import { gsap, ScrollTrigger } from '../../lib/motion';

/** Centre de la face du nuage, dans le repère commun à la petite image et à la grande scène. */
const CENTER = { x: 0, y: -5 };
/** viewBox de la petite image du nuage (voir Cloud dans sprites.tsx) : son centre et sa largeur. */
const SPRITE = { x: 8, y: 24, width: 232 };
/** Hauteur de la courbe que décrit le nuage pendant son envol, en pixels. */
const ARC = 60;

/**
 * Métamorphose de l'arrivée : le petit nuage de la 5e étape quitte la ligne, s'envole en grandissant jusqu'à sa
 * place dans la grande scène (#journey-end), puis ses trois nœuds deviennent l'ordinateur, le serveur et le
 * téléphone. Quand Contact entre à l'écran, tout se rejoue à l'envers : le nuage rétrécit et revient marquer le
 * bout de la ligne, qui reste affichée. Même chose en remontant au-dessus de l'arrivée.
 *
 * À appeler dans le contexte d'animation de la ligne ; renvoie le nettoyage de ce que GSAP n'annule pas seul.
 */
export function createCloudArrival(dock: HTMLElement, arrival: HTMLElement) {
  const contact = document.getElementById('contact');
  const scene = arrival.querySelector<SVGSVGElement>('.jd-scene');
  const flight = scene?.querySelector<SVGGElement>('.je-flight');
  const track = dock.querySelector<HTMLElement>('.journey-dock__track');
  const head = dock.querySelector<HTMLElement>('.journey-dock__head');
  const sprite = dock.querySelector<HTMLElement>('.journey-dock__sprite:last-child');
  if (!contact || !scene || !flight || !track || !head || !sprite) return () => {};

  const state = { t: 0 };

  // Place le nuage entre le bout de la ligne (t = 0) et sa place dans la scène (t = 1), même si la page défile.
  const place = () => {
    const { t } = state;
    const ctm = scene.getScreenCTM();
    if (t >= 1 || !ctm) {
      flight.removeAttribute('transform');
      flight.style.removeProperty('--outline');
      return;
    }
    const line = track.getBoundingClientRect();
    const box = head.getBoundingClientRect();
    const half = head.offsetWidth / 2;
    const small = sprite.offsetWidth / SPRITE.width; // échelle de la petite image
    const rtl = getComputedStyle(dock).direction === 'rtl';

    const fromX = (rtl ? line.left + half : line.right - half) + small * (CENTER.x - SPRITE.x);
    const fromY = box.top + box.height / 2 + small * (CENTER.y - SPRITE.y);
    const toX = ctm.a * CENTER.x + ctm.e;
    const toY = ctm.d * CENTER.y + ctm.f;
    const x = fromX + (toX - fromX) * t;
    const y = fromY + (toY - fromY) * t - Math.sin(Math.PI * t) * ARC;
    const scale = (small / ctm.a) * Math.pow(ctm.a / small, t);

    flight.setAttribute(
      'transform',
      `translate(${(x - ctm.e) / ctm.a} ${(y - ctm.f) / ctm.d}) scale(${scale}) translate(${-CENTER.x} ${-CENTER.y})`,
    );
    // Le contour, épais sur la petite image, s'affine en grandissant.
    flight.style.setProperty('--outline', (10 - 6.5 * t).toFixed(2));
  };

  // Le nuage est revenu sur la ligne : la petite image reprend sa place.
  const rest = () => {
    gsap.set(flight, { opacity: 0 });
    dock.classList.remove('is-launched');
  };

  const nodes = flight.querySelectorAll('.je-nodes circle');
  const devices = scene.querySelectorAll('.je-device');
  gsap.set(flight, { opacity: 0 });
  gsap.set(flight.querySelector('.je-nodes'), { opacity: 1 });

  const timeline = gsap
    .timeline({ paused: true, onReverseComplete: rest })
    .to(state, { t: 1, duration: 1.2, ease: 'power2.inOut', onUpdate: place }, 0)
    .to(flight.querySelector('.je-nodes path'), { opacity: 0, duration: 0.35 }, 0.15)
    .to(
      nodes,
      {
        attr: {
          cx: (_: number, node: SVGCircleElement) => Number(node.dataset.x),
          cy: (_: number, node: SVGCircleElement) => Number(node.dataset.y),
        },
        duration: 0.7,
        ease: 'power2.inOut',
      },
      0.55,
    )
    .to(nodes, { attr: { r: 0 }, duration: 0.3 }, 1.2)
    .fromTo(
      devices,
      { opacity: 0, scale: 0.3, transformOrigin: '50% 100%' },
      { opacity: 1, scale: 1, transformOrigin: '50% 100%', duration: 0.45, ease: 'back.out(2)', stagger: 0.08 },
      1.15,
    )
    .fromTo(scene.querySelector('.je-links'), { opacity: 0 }, { opacity: 1, duration: 0.4 }, 1.25);

  let landed = false;
  let first = true;
  const sync = (self: ScrollTrigger) => {
    const next = self.progress > 0 && self.progress < 1;
    const opening = first;
    first = false;
    if (next === landed) return;
    landed = next;

    if (next) {
      dock.classList.add('is-launched', 'is-arrived');
      gsap.set(flight, { opacity: 1 });
      // Page ouverte déjà plus bas : la scène est en place, sans envol à rejouer.
      if (opening) timeline.progress(1);
      else {
        place();
        timeline.play();
      }
    } else {
      dock.classList.remove('is-arrived');
      if (timeline.progress() === 0) rest();
      else timeline.reverse();
    }
  };
  ScrollTrigger.create({
    trigger: arrival,
    start: 'top 45%',
    endTrigger: contact,
    // Contact entre à l'écran. Sur un écran très haut, où il se voit dès l'arrivée, le retour attend tout de même
    // 15 % d'écran après l'envol.
    end: () => `top ${Math.round(Math.min(window.innerHeight * 0.8, arrival.offsetHeight + window.innerHeight * 0.3))}px`,
    onUpdate: sync,
    onRefresh: sync,
  });

  return () => {
    dock.classList.remove('is-launched', 'is-arrived');
    flight.removeAttribute('transform');
    flight.style.removeProperty('--outline');
  };
}
