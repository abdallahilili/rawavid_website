import type { CSSProperties } from 'react';
import './Rings.css';

/**
 * Anneaux concentriques de l'entête Rawafid (pied de feuille) : un point marine au centre,
 * un petit anneau sable, un anneau marine, puis des anneaux sable de plus en plus pâles.
 * Le centre est près d'un coin : le conteneur coupe les cercles, comme sur la feuille.
 *
 * Animation (voir Rings.css) : les anneaux apparaissent un à un depuis le centre, puis deux ondes
 * partent du point en alternance et s'éteignent en s'élargissant ; le point bat à chaque émission.
 * Rien ne bouge si l'utilisateur demande de réduire les animations.
 *
 * Décoratif uniquement. Dessiné pour un coin en bas à gauche ; `.rings` est retourné en LTR.
 */

// Rayons dans le repère 800 x 800, et opacité du trait (le trait est toujours un token du guide).
const RINGS: readonly { r: number; tone: 'sand' | 'navy'; opacity: number }[] = [
  { r: 88, tone: 'sand', opacity: 1 },
  { r: 184, tone: 'navy', opacity: 0.85 },
  { r: 288, tone: 'sand', opacity: 0.75 },
  { r: 404, tone: 'sand', opacity: 0.5 },
  { r: 536, tone: 'sand', opacity: 0.32 },
  { r: 680, tone: 'sand', opacity: 0.2 },
];

const MAX_RADIUS = RINGS[RINGS.length - 1].r;

// Les ondes partent une fois l'apparition terminée (6 anneaux x 140 ms + 1,1 s), puis toutes les 3,5 s en alternance.
const RIPPLE_DELAYS = ['1.9s', '5.4s'];

export default function Rings({ className = '' }: { className?: string }) {
  return (
    <svg className={`rings ${className}`.trim()} viewBox="0 0 800 800" aria-hidden="true" focusable="false">
      <g transform="translate(88 712)">
        {RINGS.map(({ r, tone, opacity }, i) => (
          <circle
            key={r}
            className={`rings__line rings__line--${tone}`}
            r={r}
            strokeOpacity={opacity}
            style={{ '--i': i } as CSSProperties}
          />
        ))}
        {RIPPLE_DELAYS.map((delay) => (
          <circle key={delay} className="rings__ripple" r={MAX_RADIUS} style={{ '--d': delay } as CSSProperties} />
        ))}
        <circle className="rings__dot" r="9" />
      </g>
    </svg>
  );
}
