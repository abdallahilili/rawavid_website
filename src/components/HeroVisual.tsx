import {
  Bell,
  CalendarCheck,
  Check,
  ChevronLeft,
  ChevronRight,
  ClipboardList,
  FileText,
  House,
  LayoutDashboard,
  Lock,
  RotateCw,
  Search,
  Settings,
  UserRound,
  Users,
  Wallet,
} from 'lucide-react';
import './HeroVisual.css';

/** Ligne de « texte » : un simple trait arrondi. Le visuel ne contient volontairement aucun texte ni chiffre. */
function Bar({ x, y, w, h = 6, tone = 'soft' }: { x: number; y: number; w: number; h?: number; tone?: string }) {
  return <rect x={x} y={y} width={w} height={h} rx={h / 2} className={`hv-${tone}`} />;
}

function Avatar({ cx, cy, r }: { cx: number; cy: number; r: number }) {
  return (
    <>
      <circle cx={cx} cy={cy} r={r} className="hv-sand-tint" />
      <circle cx={cx} cy={cy - r * 0.22} r={r * 0.34} className="hv-navy" />
      <path d={`M${cx - r * 0.58} ${cy + r * 0.68}a${r * 0.58} ${r * 0.5} 0 0 1 ${r * 1.16} 0z`} className="hv-navy" />
    </>
  );
}

const kpis = [
  { x: 112, Icon: Users, line: 'M124 142l16 9 16-4 18 11 18-6 20 10 30-2' },
  { x: 267, Icon: CalendarCheck, line: 'M279 148l18 6 16-8 18 14 18-4 22 6 26-2' },
  { x: 422, Icon: Wallet, line: 'M434 140l20 4 16 10 18-6 16 12 20-4 24 8' },
];

/** Hauteurs des paires de barres, de gauche à droite (elles montent dans le sens de lecture arabe). */
const chart = [
  [66, 46],
  [60, 50],
  [63, 38],
  [48, 42],
  [54, 31],
  [38, 34],
  [44, 25],
  [30, 29],
];

const rows = [355, 375, 395];

const phoneCards = [
  { y: 260, Icon: FileText },
  { y: 306, Icon: CalendarCheck },
  { y: 352, Icon: ClipboardList },
];

/**
 * Illustration du Hero : une application de gestion sur ordinateur et sur téléphone, dessinée en aplats.
 * Composée dans le sens arabe ; en français et en anglais le dessin est retourné (voir HeroVisual.css),
 * sauf les éléments `hv-keep` qui ont un sens propre.
 */
export default function HeroVisual() {
  return (
    <div className="hero-visual" aria-hidden="true">
      <svg className="hv" viewBox="8 6 636 464" focusable="false">
        {/* Fenêtre du navigateur */}
        <rect x={96} y={12} width={536} height={404} rx={14} className="hv-card" />
        <g className="hv-keep">
          <path d="M96.5 48V26A13.5 13.5 0 0 1 110 12.500H618A13.500 13.500 0 0 1 631.500 26V48Z" className="hv-ivory" />
          <circle cx={114} cy={30} r={4.5} className="hv-sand" />
          <circle cx={129} cy={30} r={4.5} className="hv-grey" />
          <circle cx={144} cy={30} r={4.5} className="hv-line" />
          <ChevronLeft x={162} y={23} size={14} className="hv-icon-grey" />
          <ChevronRight x={182} y={23} size={14} className="hv-icon-grey" />
          <rect x={244} y={20} width={240} height={20} rx={10} className="hv-white" />
          <Lock x={256} y={25} size={10} className="hv-icon-grey" />
          <Bar x={272} y={27} w={104} tone="line" />
          <RotateCw x={464} y={24} size={12} className="hv-icon-grey" />
          <circle cx={614} cy={30} r={8} className="hv-line" />
        </g>

        {/* Application : fond, menu latéral et barre du haut */}
        <path d="M96.5 92H576V415.500H110A13.500 13.500 0 0 1 96.500 402Z" className="hv-paper" />
        <path d="M576 48H631.500V402A13.500 13.500 0 0 1 618 415.500H576Z" className="hv-navy" />
        <g className="hv-keep">
          <image href="/brand/rawafid-mark-reversed.svg" x={588} y={56} width={32} height={32} />
        </g>
        <rect x={586} y={100} width={36} height={34} rx={9} className="hv-sand" />
        <g className="hv-keep">
          <LayoutDashboard x={595} y={108} size={18} className="hv-icon-navy" />
        </g>
        <g className="hv-keep">
          <Users x={595} y={148} size={18} className="hv-icon-ivory" />
        </g>
        <g className="hv-keep">
          <FileText x={595} y={188} size={18} className="hv-icon-ivory" />
        </g>
        <g className="hv-keep">
          <CalendarCheck x={595} y={228} size={18} className="hv-icon-ivory" />
        </g>
        <g className="hv-keep">
          <Settings x={595} y={378} size={18} className="hv-icon-ivory" />
        </g>

        <path d="M96 92H576" className="hv-rule" />
        <rect x={340} y={59} width={220} height={23} rx={11.5} className="hv-field" />
        <g className="hv-keep">
          <Search x={538} y={64} size={13} className="hv-icon-grey" />
        </g>
        <Bar x={448} y={67.5} w={82} tone="line" />
        <Avatar cx={122} cy={70} r={11} />
        <g className="hv-keep">
          <Bell x={146} y={61} size={17} className="hv-icon-navy" />
        </g>
        <circle cx={160} cy={63} r={3.5} className="hv-sand" />

        {/* Indicateurs */}
        {kpis.map(({ x, Icon, line }) => (
          <g key={x}>
            <rect x={x} y={104} width={138} height={70} rx={10} className="hv-card" />
            <rect x={x + 100} y={114} width={28} height={28} rx={8} className="hv-sand-tint" />
            <g className="hv-keep">
              <Icon x={x + 106} y={120} size={16} className="hv-icon-navy" />
            </g>
            <Bar x={x + 40} y={117} w={52} />
            <Bar x={x + 56} y={130} w={36} h={10} tone="navy" />
            <path d={line} className="hv-spark" />
          </g>
        ))}

        {/* Histogramme */}
        <rect x={112} y={186} width={308} height={128} rx={10} className="hv-card" />
        <Bar x={336} y={198} w={70} h={8} tone="navy" />
        <circle cx={128} cy={202} r={3.5} className="hv-navy" />
        <Bar x={136} y={199} w={28} />
        <circle cx={178} cy={202} r={3.5} className="hv-sand" />
        <Bar x={186} y={199} w={28} />
        <path d="M124 228H408M124 252H408M124 276H408" className="hv-rule" />
        {chart.map(([a, b], i) => (
          <g key={i}>
            <rect x={130 + i * 35} y={300 - a} width={10} height={a} rx={3} className="hv-navy" />
            <rect x={142 + i * 35} y={300 - b} width={10} height={b} rx={3} className="hv-sand" />
          </g>
        ))}
        <path d="M124 300.500H408" className="hv-rule" />

        {/* Répartition */}
        <rect x={432} y={186} width={128} height={128} rx={10} className="hv-card" />
        <Bar x={482} y={198} w={64} h={8} tone="navy" />
        <g transform="rotate(-90 496 245)" className="hv-donut">
          <circle cx={496} cy={245} r={28} className="hv-donut-a" strokeDasharray="96 176" />
          <circle cx={496} cy={245} r={28} className="hv-donut-b" strokeDasharray="47 176" strokeDashoffset={-96} />
          <circle cx={496} cy={245} r={28} className="hv-donut-c" strokeDasharray="33 176" strokeDashoffset={-143} />
        </g>
        <circle cx={544} cy={290} r={3.5} className="hv-navy" />
        <Bar x={490} y={287} w={46} />
        <circle cx={544} cy={303} r={3.5} className="hv-sand" />
        <Bar x={506} y={300} w={30} />

        {/* Tableau */}
        <rect x={112} y={326} width={448} height={80} rx={10} className="hv-card" />
        <Bar x={478} y={335} w={54} tone="grey" />
        <Bar x={376} y={335} w={46} tone="grey" />
        <Bar x={272} y={335} w={38} tone="grey" />
        <path d="M112 345.500H560M124 365.500H548M124 385.500H548" className="hv-rule" />
        {rows.map((cy, i) => (
          <g key={cy}>
            <Avatar cx={545} cy={cy} r={7} />
            <Bar x={466 + (i % 2) * 8} y={cy - 3} w={66 - (i % 2) * 8} tone="navy" />
            <Bar x={360 + (i % 3) * 10} y={cy - 3} w={62 - (i % 3) * 10} />
            <Bar x={266} y={cy - 3} w={44} />
            <rect x={126} y={cy - 6} width={46} height={12} rx={6} className={i === 1 ? 'hv-blue-tint' : 'hv-sand-tint'} />
            <Bar x={137} y={cy - 2} w={24} h={4} tone={i === 1 ? 'blue' : 'navy'} />
          </g>
        ))}

        {/* Téléphone */}
        <rect x={14} y={172} width={156} height={292} rx={27} className="hv-phone" />
        <rect x={20} y={178} width={144} height={280} rx={21} className="hv-paper" />
        <path d="M20 250V199A21 21 0 0 1 41 178H143A21 21 0 0 1 164 199V250Z" className="hv-navy" />
        <rect x={72} y={183} width={40} height={11} rx={5.5} className="hv-island" />
        <g className="hv-keep">
          <path d="M34 192v-2M38 192v-4M42 192v-6M46 192v-8" className="hv-signal" />
          <rect x={134} y={184} width={15} height={8} rx={2} className="hv-battery" />
          <rect x={136} y={186} width={9} height={4} rx={1} className="hv-ivory" />
          <rect x={150} y={186} width={2} height={4} rx={1} className="hv-ivory" />
        </g>
        <Avatar cx={143} cy={222} r={12} />
        <Bar x={76} y={213} w={48} tone="on-navy-muted" />
        <Bar x={56} y={226} w={68} h={9} tone="ivory" />
        {phoneCards.map(({ y, Icon }) => (
          <g key={y}>
            <rect x={28} y={y} width={128} height={40} rx={10} className="hv-card" />
            <rect x={122} y={y + 7} width={26} height={26} rx={8} className="hv-sand-tint" />
            <g className="hv-keep">
              <Icon x={128} y={y + 13} size={14} className="hv-icon-navy" />
            </g>
            <Bar x={60} y={y + 12} w={54} tone="navy" />
            <Bar x={76} y={y + 24} w={38} h={5} />
            <ChevronLeft x={35} y={y + 14} size={12} className="hv-icon-grey" />
          </g>
        ))}
        <rect x={28} y={400} width={128} height={24} rx={9} className="hv-navy" />
        <Bar x={70} y={409} w={44} tone="ivory" />
        <path d="M20 431.500H164" className="hv-rule" />
        <g className="hv-keep">
          <House x={128} y={436} size={15} className="hv-icon-navy" />
        </g>
        <g className="hv-keep">
          <Bell x={85} y={436} size={15} className="hv-icon-grey" />
        </g>
        <g className="hv-keep">
          <UserRound x={42} y={436} size={15} className="hv-icon-grey" />
        </g>
        <Bar x={72} y={453} w={40} h={3} tone="navy" />

        {/* Notifications flottantes */}
        <g className="hv-float">
          <rect x={44} y={100} width={158} height={50} rx={13} className="hv-float-card" />
          <rect x={160} y={108} width={34} height={34} rx={10} className="hv-navy" />
          <g className="hv-keep">
            <Check x={168} y={116} size={18} strokeWidth={3} className="hv-icon-sand" />
          </g>
          <Bar x={66} y={115} w={84} h={8} tone="navy" />
          <Bar x={94} y={130} w={56} />
        </g>
        <g className="hv-float hv-float--late">
          <rect x={426} y={390} width={172} height={52} rx={13} className="hv-float-card" />
          <rect x={554} y={399} width={34} height={34} rx={10} className="hv-navy" />
          <g className="hv-keep">
            <Bell x={562} y={407} size={18} className="hv-icon-sand" />
          </g>
          <Bar x={450} y={406} w={94} h={8} tone="navy" />
          <Bar x={482} y={421} w={62} />
        </g>
      </svg>
    </div>
  );
}
