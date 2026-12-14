import { useId } from 'react';
import { iso, onTop, ORIGIN, poly, prism } from './iso';

/**
 * Illustrations isométriques du parcours : les cinq petites images qui avancent sur la ligne (tablette de pierre,
 * peau écrite à l'encre, papiers, imprimante, nuage) et la grande scène de l'arrivée. SVG plat : chaque volume a trois faces teintées à
 * partir des tokens du guide (Journey.css), ce qui donne le relief sans dégradé.
 *
 * Les classes `jd-*` et `je-*` portent les petites animations en boucle définies en CSS.
 */

type Tone = 'paper' | 'navy' | 'sand' | 'folder';

interface PrismProps {
  cx: number;
  cy: number;
  z?: number;
  w: number;
  d: number;
  h: number;
  angle?: number;
  tone: Tone;
}

function Prism({ cx, cy, z = 0, w, d, h, angle = 0, tone }: PrismProps) {
  const p = prism(cx, cy, z, w, d, h, angle);
  return (
    <g className={`iso iso--${tone}`}>
      {p.sides.map((s, i) => (
        <polygon key={i} className={s.tone} points={s.points} />
      ))}
      <polygon className="t" points={p.top} />
    </g>
  );
}

/** Lignes de texte tracées sur le dessus d'une feuille. */
function SheetLines({ cx, cy, z, w, d, angle = 0, count }: { cx: number; cy: number; z: number; w: number; d: number; angle?: number; count: number }) {
  const inset = 10;
  return (
    <g className="iso-lines">
      {Array.from({ length: count }, (_, k) => {
        const ly = -d / 2 + inset + (k * (d - 2 * inset)) / Math.max(count - 1, 1);
        const lx2 = w / 2 - inset - (k % 2 === 1 ? w * 0.22 : 0);
        const [x1, y1] = onTop(cx, cy, z, angle, -w / 2 + inset, ly);
        const [x2, y2] = onTop(cx, cy, z, angle, lx2, ly);
        return <line key={k} x1={x1} y1={y1} x2={x2} y2={y2} />;
      })}
    </g>
  );
}

/** Identifiant SVG propre à chaque exemplaire (les clipPath et les formes réutilisées sont globaux au document). */
function useSvgId(prefix: string) {
  return `${prefix}-${useId().replace(/:/g, '')}`;
}

/* ---------- 1. Le monde traditionnel : une tablette de pierre gravée ---------- */

/** Signes imaginaires (aucune écriture réelle), chacun dans une case de 9 x 11. */
const GLYPHS = [
  'M0 1h9L4.5 6.5zM4.5 6.5V11', // coin (façon cunéiforme)
  'M0 4l3-3 3 3 3-3M0 10l3-3 3 3 3-3', // eau
  'M4.5 2.5a3 3 0 1 0 .1 0M4.5 0v1M4.5 10v1M0 5.5h.5M8.5 5.5h.5', // soleil
  'M4.5 0v11M4.5 4L1 1M4.5 4L8 1M4.5 8L1 5M4.5 8L8 5', // épi
  'M0 5.5Q4.5 0 9 5.5Q4.5 11 0 5.5zM4.5 5v1', // œil
  'M1 1v9M4.5 1v9M8 1v9', // trois encoches
  'M0 5.5q3-5 6.5 0q-3.5 5-6.5 0M6.5 5.5l2.5-3v6z', // poisson
  'M0 3l9-3-3 6zM6 6l-4 5', // coin penché
];

/** Trois lignes de quatre signes (rangs dans GLYPHS). La dernière se grave sous les yeux. */
const SCRIPT = [
  [0, 1, 2, 3],
  [4, 5, 6, 1],
  [2, 7, 0, 5],
];

function Stone() {
  return (
    <svg className="jd-sprite" viewBox="9 -3 88 100" focusable="false">
      {/* Épaisseur de la tablette : le dessus puis le flanc droit. */}
      <polygon className="stone-f1" points="14,22 27,13 37,6 24,15" />
      <polygon className="stone-f1" points="27,13 43,17 53,10 37,6" />
      <polygon className="stone-f1" points="55,8 76,14 86,7 65,1" />
      <polygon className="stone-f4" points="76,14 79,36 89,29 86,7" />
      <polygon className="stone-f4" points="79,36 82,62 92,55 89,29" />
      <polygon className="stone-f4" points="82,62 80,92 90,85 92,55" />
      {/* Face gravée, au bord supérieur cassé. */}
      <polygon className="stone-f2" points="14,22 27,13 43,17 55,8 76,14 79,36 82,62 80,92 19,93 16,58" />
      <polyline className="stone-crack" points="17,70 21,77 19,83 24,93" />
      <g className="jd-script">
        {SCRIPT.map((row, r) =>
          row.map((glyph, k) => (
            <g key={`${r}-${k}`} transform={`translate(${22 + k * 14} ${28 + r * 20})`}>
              <g className={r === SCRIPT.length - 1 ? 'jd-carve' : undefined} style={{ animationDelay: `${k * 0.35}s` }}>
                <path className="jd-script__light" d={GLYPHS[glyph]} transform="translate(1.4 1.4)" />
                <path d={GLYPHS[glyph]} />
              </g>
            </g>
          )),
        )}
      </g>
    </svg>
  );
}

/* ---------- 2. Le manuscrit : une peau, un calame et son encrier ---------- */

/** Contour d'une peau tendue, avec ses quatre pointes. */
const HIDE =
  'M14 16C22 13 26 20 34 19C44 18 50 12 60 16C69 19 75 15 85 11C92 14 89 22 82 26C78 35 86 44 82 54C80 63 84 70 92 78C91 87 82 87 75 80C66 76 58 87 46 84C36 82 30 80 22 89C13 91 10 84 16 76C22 68 13 58 15 48C17 38 22 31 15 26C8 22 8 18 14 16Z';

/** Traits d'encre imaginaires (aucune écriture réelle), tracés de droite à gauche. */
const INK_LINES = [
  'M70 33q-3 5-7 0t-7 0q-2 4-5 0h-7q-3-7-6 0t-7 0h-5',
  'M71 46h-5q-2-6-5 0t-8 0h-4q-4 6-8 0t-6 0q-3-5-6 0h-3',
];
/** La dernière ligne s'écrit sous les yeux, au rythme du calame. */
const INK_NEW = 'M68 60q-3 4-6 0h-6q-2-6-5 0t-7 0q-3 4-6 0h-8';
const INK_DOTS: readonly [number, number][] = [
  [60, 26],
  [39, 39],
  [55, 52],
  [34, 53],
];

function Hide() {
  return (
    <svg className="jd-sprite" viewBox="0 0 106 106" focusable="false">
      <path className="jd-hide__edge" d={HIDE} transform="translate(3 3.5)" />
      <path className="jd-hide__skin" d={HIDE} />
      {INK_LINES.map((d) => (
        <path key={d} className="jd-ink" d={d} />
      ))}
      <path className="jd-ink jd-write" d={INK_NEW} pathLength={1} />
      {INK_DOTS.map(([x, y]) => (
        <circle key={`${x}-${y}`} className="jd-ink-dot" cx={x} cy={y} r={2} />
      ))}
      {/* Encrier. */}
      <path className="jd-inkwell" d="M72 79h20l3 13q0 6-6 6H75q-6 0-6-6z" />
      <rect className="jd-inkwell__band" x="70.5" y="86" width="23" height="4" />
      <ellipse className="jd-inkwell__mouth" cx="82" cy="79" rx="10" ry="3.5" />
      {/* Calame : un roseau taillé, la pointe trempée d'encre. */}
      <g className="jd-pen">
        <polygon className="jd-pen__reed" points="68,60 71,52 96,19 103,24 78,57" />
        <polygon className="jd-pen__light" points="74,52 97,22 99.5,24 76.5,54" />
        <polygon className="jd-pen__nib" points="68,60 71,52 76,56" />
      </g>
    </svg>
  );
}

/* ---------- 3. L'administration papier : une pile de feuilles et de dossiers ---------- */

/** [type, décalage x, décalage y, rotation] : du bas vers le haut de la pile. */
const STACK: readonly ['sheet' | 'folder', number, number, number][] = [
  ['sheet', 0, 0, 0],
  ['folder', -3, 2, -4],
  ['sheet', 5, -4, 6],
  ['sheet', -6, 3, -6],
  ['folder', 4, -2, 5],
  ['sheet', 0, 0, -3],
];

const LAYER = 7.5;

function Papers() {
  return (
    <svg className="jd-sprite" viewBox="208 254 224 190" focusable="false">
      {STACK.map(([kind, dx, dy, a], i) => {
        const [w, d] = kind === 'sheet' ? [92, 130] : [100, 136];
        const top = i === STACK.length - 1;
        return (
          <g key={i} className={top ? 'jd-top' : undefined}>
            <Prism cx={dx} cy={dy} z={i * LAYER} w={w} d={d} h={7} angle={a} tone={kind === 'sheet' ? 'paper' : 'folder'} />
            {top && <SheetLines cx={dx} cy={dy} z={i * LAYER + 7} w={w} d={d} angle={a} count={5} />}
          </g>
        );
      })}
    </svg>
  );
}

/* ---------- 4. La modernisation : une imprimante ---------- */

function Printer() {
  const clip = useSvgId('jd-front');
  const slot = poly([iso(-58, 51.2, 19), iso(58, 51.2, 19), iso(58, 51.2, 29), iso(-58, 51.2, 29)]);
  // Zone devant la face avant : la feuille imprimée n'y est visible qu'une fois sortie de la fente.
  const front = poly([iso(-240, 51, 13), iso(240, 51, 13), iso(240, 240, 13), iso(-240, 240, 13)]);
  const [ledX, ledY] = iso(46, 30, 57);

  return (
    <svg className="jd-sprite" viewBox="178 230 262 222" focusable="false">
      <defs>
        <clipPath id={clip}>
          <polygon points={front} />
        </clipPath>
      </defs>
      <Prism cx={0} cy={0} w={154} d={106} h={10} tone="navy" />
      <Prism cx={0} cy={0} z={10} w={150} d={102} h={36} tone="paper" />
      <polygon className="jd-slot" points={slot} />
      <Prism cx={0} cy={76} z={10} w={108} d={50} h={3} tone="paper" />
      <g clipPath={`url(#${clip})`}>
        <g className="jd-print">
          <Prism cx={0} cy={80} z={13} w={96} d={58} h={3} tone="paper" />
          <SheetLines cx={0} cy={80} z={16} w={96} d={58} count={3} />
        </g>
      </g>
      <Prism cx={0} cy={-6} z={46} w={142} d={86} h={4} tone="paper" />
      <Prism cx={0} cy={-40} z={50} w={86} d={4} h={46} tone="paper" />
      <Prism cx={46} cy={30} z={50} w={38} d={22} h={6} tone="navy" />
      <circle className="jd-led" cx={ledX} cy={ledY} r={6} />
    </svg>
  );
}

/* ---------- 5. L'entreprise connectée : le nuage ---------- */

/** Forme du nuage, réutilisée pour sa face avant, son contour et son épaisseur. */
function CloudShape({ id }: { id: string }) {
  return (
    <g id={id}>
      <rect x="-100" y="8" width="200" height="40" rx="20" />
      <circle cx="-60" cy="12" r="30" />
      <circle cx="-12" cy="-14" r="44" />
      <circle cx="42" cy="0" r="34" />
    </g>
  );
}

/** Contour : la même forme épaissie en sable sous la face blanche. Seul le pourtour de l'union reste visible. */
function CloudBody({ id }: { id: string }) {
  return (
    <g className="jd-float">
      {[6, 5, 4, 3, 2, 1].map((k) => (
        <use key={k} href={`#${id}`} className="jd-cloud__side" x={k * 2.4} y={k * 2.8} />
      ))}
      <use href={`#${id}`} className="jd-cloud__outline" />
      <use href={`#${id}`} className="jd-cloud__face" />
    </g>
  );
}

/**
 * Les trois nœuds sous le petit nuage : [x, y] au départ, puis [x, y] de l'équipement qu'ils deviennent
 * dans la scène d'arrivée (ordinateur, serveur, téléphone).
 */
const NODES: readonly [number, number, number, number][] = [
  [-70, 98, -164, 110],
  [4, 104, 0, 130],
  [80, 98, 166, 104],
];

function CloudNet() {
  return (
    <>
      <path className="jd-cloud__net" d="M -46 46 L -70 96 M 4 52 L 4 102 M 54 46 L 80 96" />
      {NODES.map(([x, y, toX, toY]) => (
        <circle key={x} className="jd-cloud__node" cx={x} cy={y} r={15} data-x={toX} data-y={toY} />
      ))}
    </>
  );
}

function Cloud() {
  const id = useSvgId('jd-cloud');
  return (
    <svg className="jd-sprite" viewBox="-108 -74 232 196" focusable="false">
      <defs>
        <CloudShape id={id} />
      </defs>
      <CloudNet />
      <CloudBody id={id} />
    </svg>
  );
}

const SPRITES = [Stone, Hide, Papers, Printer, Cloud];

/** Petite image d'une étape (0 à 4). */
export default function StageSprite({ stage }: { stage: number }) {
  const Sprite = SPRITES[stage];
  return Sprite ? <Sprite /> : null;
}

/* ---------- Arrivée : le nuage au centre, relié aux équipements ---------- */

/** Place un volume isométrique dont le centre au sol est au point (x, y) du viewBox. */
const at = (x: number, y: number) => `translate(${x - ORIGIN.x} ${y - ORIGIN.y})`;

export function CloudScene() {
  const id = useSvgId('je-cloud');
  return (
    <svg className="jd-scene" viewBox="-222 -76 444 266" focusable="false">
      <defs>
        <CloudShape id={id} />
      </defs>

      <g className="je-links">
        <path d="M -152 76 Q -136 16 -84 30" />
        <path d="M 0 94 L 0 52" />
        <path d="M 160 68 Q 146 14 92 28" />
      </g>

      {/* Ordinateur */}
      <g className="je-device">
        <g transform={at(-164, 132)}>
          <Prism cx={0} cy={0} w={60} d={42} h={5} tone="sand" />
          <Prism cx={0} cy={-18} z={5} w={60} d={5} h={42} tone="paper" />
          <Prism cx={0} cy={-15} z={10} w={50} d={1} h={32} tone="navy" />
        </g>
      </g>

      {/* Serveur */}
      <g className="je-device">
        <g transform={at(0, 162)}>
          <Prism cx={0} cy={0} w={36} d={36} h={58} tone="paper" />
          {[14, 28, 42].map((z) => {
            const [x1, y1] = iso(-12, 18.2, z);
            const [x2, y2] = iso(12, 18.2, z);
            return <line key={z} className="je-slot" x1={x1} y1={y1} x2={x2} y2={y2} />;
          })}
        </g>
      </g>

      {/* Téléphone */}
      <g className="je-device">
        <g transform={at(166, 132)}>
          <Prism cx={0} cy={0} w={32} d={9} h={60} tone="paper" />
          <Prism cx={0} cy={5} z={7} w={23} d={1} h={45} tone="navy" />
        </g>
      </g>

      {/* Le nuage qui arrive de la ligne (cloudArrival.ts). Ses nœuds ne se voient que pendant l'envol. */}
      <g className="je-flight">
        <g className="je-nodes" opacity="0">
          <CloudNet />
        </g>
        <CloudBody id={id} />
      </g>
    </svg>
  );
}
