// Géométrie isométrique des illustrations du parcours (voir sprites.tsx).
// Repère monde : x vers la droite-bas, y vers la gauche-bas, z vers le haut. Le spectateur regarde depuis (+x, +y, +z),
// donc il voit le dessus, la face « y max » (à gauche à l'écran) et la face « x max » (à droite).

const COS = Math.cos(Math.PI / 6);

/** Position à l'écran (repère du viewBox) du point (0, 0, 0) du monde. */
export const ORIGIN = { x: 320, y: 372 } as const;

export type Pt = [number, number];

/** Projette un point monde vers le viewBox. */
export const iso = (x: number, y: number, z = 0): Pt => [ORIGIN.x + (x - y) * COS, ORIGIN.y + (x + y) * 0.5 - z];

const fmt = ([x, y]: Pt) => `${x.toFixed(1)},${y.toFixed(1)}`;

/** Chaîne `points` d'un polygone SVG. */
export const poly = (pts: Pt[]) => pts.map(fmt).join(' ');

export interface Face {
  points: string;
  /** `l` : face tournée vers la gauche (plus claire), `r` : face tournée vers la droite (plus sombre). */
  tone: 'l' | 'r';
}

export interface Prism {
  top: string;
  /** Faces latérales visibles, de l'arrière vers l'avant. */
  sides: Face[];
}

/**
 * Prisme droit à base rectangulaire, éventuellement tournée de `angle` degrés dans le plan du sol.
 * (cx, cy) : centre de la base ; z0 : altitude de la base ; w x d : dimensions de la base ; h : hauteur.
 */
export function prism(cx: number, cy: number, z0: number, w: number, d: number, h: number, angle = 0): Prism {
  const a = (angle * Math.PI) / 180;
  const ca = Math.cos(a);
  const sa = Math.sin(a);
  const corners: Pt[] = (
    [
      [-w / 2, -d / 2],
      [w / 2, -d / 2],
      [w / 2, d / 2],
      [-w / 2, d / 2],
    ] as Pt[]
  ).map(([lx, ly]) => [cx + lx * ca - ly * sa, cy + lx * sa + ly * ca]);

  const sides: { face: Face; depth: number }[] = [];
  for (let k = 0; k < 4; k++) {
    const A = corners[k];
    const B = corners[(k + 1) % 4];
    // Normale sortante : perpendiculaire à l'arête, orientée à l'opposé du centre.
    let nx = B[1] - A[1];
    let ny = -(B[0] - A[0]);
    if (nx * ((A[0] + B[0]) / 2 - cx) + ny * ((A[1] + B[1]) / 2 - cy) < 0) {
      nx = -nx;
      ny = -ny;
    }
    if (nx + ny <= 1e-6) continue; // face tournée à l'opposé du spectateur
    sides.push({
      face: {
        points: poly([iso(A[0], A[1], z0), iso(B[0], B[1], z0), iso(B[0], B[1], z0 + h), iso(A[0], A[1], z0 + h)]),
        tone: ny > nx ? 'l' : 'r',
      },
      depth: A[0] + B[0] + A[1] + B[1],
    });
  }
  sides.sort((p, q) => p.depth - q.depth);

  return { top: poly(corners.map(([x, y]) => iso(x, y, z0 + h))), sides: sides.map((s) => s.face) };
}

/** Points d'un segment tracé sur le dessus d'un rectangle posé à l'altitude z, dans son repère local. */
export function onTop(cx: number, cy: number, z: number, angle: number, lx: number, ly: number): Pt {
  const a = (angle * Math.PI) / 180;
  return iso(cx + lx * Math.cos(a) - ly * Math.sin(a), cy + lx * Math.sin(a) + ly * Math.cos(a), z);
}
