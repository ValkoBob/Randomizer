import { CardBackSvg, Corners, range, rnd, Scenery } from './kit';

function Saguaro({ x, y, h, flip = false, fill = '#1f0d08', rim = '#7d3a1a' }: { x: number; y: number; h: number; flip?: boolean; fill?: string; rim?: string }) {
  const d = 'M0 0 V-190 M0 -70 H-34 Q-46 -70 -46 -84 V-128 M0 -96 H28 Q42 -96 42 -110 V-158';
  return (
    <g transform={`translate(${x} ${y}) scale(${((flip ? -1 : 1) * h) / 200} ${h / 200})`} fill="none" strokeLinecap="round" strokeLinejoin="round">
      <path d={d} stroke={fill} strokeWidth="25" />
      <path d={d} stroke={rim} strokeWidth="1.6" opacity="0.6" transform="translate(6 0)" />
      <path d={d} stroke={rim} strokeWidth="1.2" opacity="0.4" transform="translate(-5 0)" />
    </g>
  );
}

const lit = (x: number, y: number, w: number, h: number) => (
  <g key={`${x}-${y}`}>
    <rect x={x} y={y} width={w} height={h} fill="#ffc25a" />
    <path d={`M${x + w / 2} ${y} v${h} M${x} ${y + h / 2} h${w}`} stroke="#2b140b" strokeWidth="2.4" />
    <rect x={x} y={y} width={w} height={h} fill="none" stroke="#5b3018" strokeWidth="4" />
  </g>
);

/** Two-storey saloon with a false front, a balcony and swing doors. */
function Saloon() {
  return (
    <g transform="translate(26 790)">
      <path d="M0 0 V-262 H26 V-300 H86 Q130 -346 174 -300 H234 V-262 H260 V0 Z" fill="url(#ww-planks)" />
      <path d="M-6 -262 H266 V-272 H234 V-308 H174 Q130 -354 86 -308 H26 V-272 H-6 Z" fill="#6b3a1e" />
      {range(16, (i) => (
        <path key={i} d={`M0 ${-14 - i * 16} h260`} stroke="#1a0b06" strokeWidth="1.6" opacity="0.55" />
      ))}
      <path d="M44 -292 H216 V-254 H44 Z" fill="#c98a3a" stroke="#3a1c0e" strokeWidth="3" />
      <text x="130" y="-264" textAnchor="middle" fontFamily="'Kelly Slab', serif" fontSize="30" letterSpacing="6" fill="#3a1408">
        САЛУН
      </text>
      {lit(28, -232, 34, 52)}
      {lit(113, -232, 34, 52)}
      {lit(198, -232, 34, 52)}
      <path d="M-18 -156 H278 L268 -140 H-8 Z" fill="#4a2412" />
      <path d="M-10 -176 H270 M-10 -158 H270" stroke="#8a5026" strokeWidth="4" />
      <path d={range(24, (i) => `M${-6 + i * 12} -176 v18`).join(' ')} stroke="#8a5026" strokeWidth="2.6" />
      {[-6, 80, 172, 262].map((x) => (
        <path key={x} d={`M${x} -140 V0`} stroke="#8a5026" strokeWidth="7" />
      ))}
      {lit(18, -106, 46, 62)}
      {lit(192, -106, 46, 62)}
      <path d="M94 0 V-116 H166 V0 Z" fill="#ffb347" />
      <path d="M96 -20 V-86 Q104 -78 112 -88 Q120 -98 128 -84 V-20 Z M132 -20 V-84 Q140 -98 148 -88 Q156 -78 164 -86 V-20 Z" fill="#7a421e" stroke="#2b140b" strokeWidth="2.4" />
      <path d="M102 -66 h20 M102 -54 h20 M102 -42 h20 M138 -66 h20 M138 -54 h20 M138 -42 h20" stroke="#2b140b" strokeWidth="2" />
      <path d="M-26 0 H288 V13 H-26 Z" fill="#6b3a1e" />
      <path d="M90 13 L60 96 H214 L172 13 Z" fill="#ffc25a" opacity="0.16" />
      <circle cx="80" cy="-120" r="26" fill="#ffc25a" opacity="0.35" />
      <path d="M76 -132 h8 l3 16 h-14 Z" fill="#fff0c0" />
      <circle cx="180" cy="-120" r="26" fill="#ffc25a" opacity="0.35" />
      <path d="M176 -132 h8 l3 16 h-14 Z" fill="#fff0c0" />
    </g>
  );
}

function Windmill() {
  return (
    <g transform="translate(1212 742)">
      <path d="M-34 0 L-6 -214 M34 0 L6 -214 M-28 -46 H28 M-20 -106 H20 M-13 -160 H13 M-28 -46 L20 -106 M28 -46 L-20 -106 M-20 -106 L13 -160 M20 -106 L-13 -160" stroke="#24100a" strokeWidth="4" fill="none" />
      <path d="M0 -216 L54 -226 V-198 Z" fill="#24100a" />
      <g transform="translate(0 -216)">
        <g className="ww-mill">
          {range(12, (i) => (
            <path key={i} transform={`rotate(${i * 30})`} d="M-3 -10 L-8 -46 H8 L3 -10 Z" fill="#3a1a0e" stroke="#8a4a24" strokeWidth="1" />
          ))}
          <circle r="8" fill="#24100a" />
        </g>
      </g>
    </g>
  );
}

const PEBBLES = range(46, (i) => ({ x: rnd('ww-px', i, 0, 1600), y: rnd('ww-py', i, 806, 896), r: rnd('ww-pr', i, 2, 8) }));

/** Дикий Захід: sundown over the mesas, a saloon with its lights on, cacti along the road. */
export function WildWestBackdrop() {
  return (
    <Scenery focus="right">
      <defs>
        <linearGradient id="ww-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#1a0b12" />
          <stop offset="0.3" stopColor="#4a1a1c" />
          <stop offset="0.56" stopColor="#a03f1e" />
          <stop offset="0.74" stopColor="#e88a34" />
          <stop offset="0.82" stopColor="#f8c060" />
        </linearGradient>
        <radialGradient id="ww-halo">
          <stop offset="0" stopColor="#ffe9a8" stopOpacity="0.85" />
          <stop offset="0.4" stopColor="#ffb347" stopOpacity="0.35" />
          <stop offset="1" stopColor="#ff8a2a" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="ww-mesa" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#8c3a20" />
          <stop offset="1" stopColor="#b85a2a" />
        </linearGradient>
        <linearGradient id="ww-mesa-near" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#58200f" />
          <stop offset="1" stopColor="#7d3418" />
        </linearGradient>
        <linearGradient id="ww-sand" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#8a4720" />
          <stop offset="1" stopColor="#2a1209" />
        </linearGradient>
        <linearGradient id="ww-planks" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#3a1c0e" />
          <stop offset="1" stopColor="#5e3218" />
        </linearGradient>
        <filter id="ww-soft" x="-20%" y="-100%" width="140%" height="300%">
          <feGaussianBlur stdDeviation="9" />
        </filter>
      </defs>
      <rect width="1600" height="900" fill="url(#ww-sky)" />
      <circle cx="1010" cy="640" r="430" fill="url(#ww-halo)" />
      <circle cx="1010" cy="640" r="92" fill="#fff0b8" />
      <g filter="url(#ww-soft)">
        <g className="ww-cloud" fill="#f0934a" opacity="0.55">
          <ellipse cx="620" cy="420" rx="260" ry="9" />
          <ellipse cx="1260" cy="380" rx="300" ry="11" />
          <ellipse cx="980" cy="480" rx="220" ry="7" />
          <ellipse cx="1420" cy="500" rx="180" ry="7" />
        </g>
        <g fill="#6a2620" opacity="0.6">
          <ellipse cx="420" cy="290" rx="340" ry="14" />
          <ellipse cx="1180" cy="240" rx="280" ry="11" />
        </g>
      </g>
      <g fill="none" stroke="#2a0f0c" strokeWidth="3" strokeLinecap="round">
        <path d="M1150 300 q16 -14 26 2 q12 -15 27 -1" />
        <path d="M1230 350 q12 -10 19 2 q9 -11 20 -1" />
        <path d="M1080 340 q10 -8 16 1 q8 -9 17 0" />
      </g>

      <path d="M0 740 V640 L330 636 L348 560 L364 540 H470 L482 562 L500 640 L640 660 L650 612 L660 600 H706 L716 618 L728 664 L900 690 L1300 690 L1316 600 L1330 570 H1484 L1500 600 L1516 664 L1600 676 V760 H0 Z" fill="url(#ww-mesa)" />
      <path d="M364 540 l-4 60 M396 542 l4 70 M430 540 l-4 54 M456 542 l6 72 M1352 572 l-4 70 M1392 572 l4 60 M1430 572 l-4 78 M1466 572 l6 60" stroke="#6b2a16" strokeWidth="4" opacity="0.6" />
      <path d="M1040 780 L1100 690 L1430 680 L1446 520 L1462 486 H1600 V800 Z" fill="url(#ww-mesa-near)" />
      <path d="M1484 490 l-6 90 M1520 488 l6 120 M1560 488 l-6 84 M1446 540 h154 M1440 590 h160" stroke="#3a1209" strokeWidth="4" opacity="0.55" />
      <path d="M0 740 Q400 700 820 734 T1600 744 V900 H0 Z" fill="url(#ww-sand)" />
      <path d="M940 736 Q900 770 700 804 Q470 842 420 900 H1120 Q1060 830 1030 796 Q1000 762 1010 736 Z" fill="#c07a3c" opacity="0.42" />
      <path d="M952 742 Q900 790 720 830 Q600 860 560 900 M1002 742 Q1010 800 1000 900" fill="none" stroke="#5a2a12" strokeWidth="3" opacity="0.5" />
      <Windmill />
      <Saguaro x={620} y={752} h={64} fill="#42180d" />
      <Saguaro x={1120} y={748} h={84} flip fill="#3a150b" />
      <Saguaro x={760} y={748} h={46} flip fill="#4a1d0f" />
      <Saloon />
      <g fill="none" stroke="#1f0d08" strokeWidth="7" strokeLinecap="round">
        <path d="M1130 838 H1600 M1130 864 H1600" />
        <path d={range(7, (i) => `M${1144 + i * 76} ${824 + (i % 2) * 4} v64`).join(' ')} strokeWidth="10" />
      </g>
      <Saguaro x={1482} y={880} h={320} />
      <Saguaro x={1366} y={884} h={176} flip />
      {PEBBLES.map(({ x, y, r }, i) => (
        <ellipse key={i} cx={x} cy={y} rx={r} ry={r * 0.5} fill="#1a0a05" opacity="0.5" />
      ))}
      <g transform="translate(1240 868)">
        <path d="M-60 6 Q-54 -30 -22 -32 Q0 -50 24 -30 Q54 -26 58 6 Z" fill="#33150b" />
        <path d="M-40 -8 l12 -10 M-10 -20 l8 12 M22 -18 l12 14" stroke="#7d3a1a" strokeWidth="2.4" opacity="0.6" />
      </g>
    </Scenery>
  );
}

const starPath = (points: number, outer: number, inner: number) =>
  `${range(points * 2, (i) => {
    const a = (i * Math.PI) / points - Math.PI / 2;
    const r = i % 2 ? inner : outer;
    return `${i ? 'L' : 'M'}${(Math.cos(a) * r).toFixed(1)} ${(Math.sin(a) * r).toFixed(1)}`;
  }).join(' ')} Z`;

/** Tooled leather card back with a sheriff's star, revolvers and horseshoes. */
export function WildWestCardBack() {
  const revolver = (
    <g>
      <path d="M-14 -11 H62 V-2 H-14 Z M56 -15 h5 v5 h-5 Z M-14 1 H40 V6 H-14 Z" fill="url(#wwc-steel)" />
      <path d="M-36 -14 H-6 V10 H-36 Z" fill="url(#wwc-steel)" stroke="#1a0c06" strokeWidth="1.6" />
      <path d="M-34 -8 h26 M-34 -2 h26 M-34 4 h26" stroke="#1a0c06" strokeWidth="1.4" />
      <path d="M-36 -12 L-46 -20 L-50 -12 L-44 -4 Q-60 10 -66 38 L-44 42 Q-42 20 -30 10 Z" fill="#7a3c18" stroke="#1a0c06" strokeWidth="1.6" />
      <path d="M-28 10 q0 14 12 13 q9 -2 7 -13" fill="none" stroke="url(#wwc-steel)" strokeWidth="3" />
    </g>
  );
  return (
    <CardBackSvg>
      <defs>
        <radialGradient id="wwc-bg" cx="0.45" cy="0.4" r="0.8">
          <stop offset="0" stopColor="#a5652f" />
          <stop offset="0.6" stopColor="#6e3b18" />
          <stop offset="1" stopColor="#331808" />
        </radialGradient>
        <filter id="wwc-grain" x="0" y="0" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency="0.35" numOctaves="3" seed="3" />
          <feColorMatrix values="0 0 0 0 0.1  0 0 0 0 0.04  0 0 0 0 0.01  0 0 0 1.4 -0.6" />
        </filter>
        <linearGradient id="wwc-gold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fff2c2" />
          <stop offset="0.45" stopColor="#e0aa3e" />
          <stop offset="1" stopColor="#8a5a14" />
        </linearGradient>
        <linearGradient id="wwc-steel" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#d5d0c4" />
          <stop offset="1" stopColor="#6a645a" />
        </linearGradient>
      </defs>
      <rect width="300" height="400" fill="url(#wwc-bg)" />
      <rect width="300" height="400" filter="url(#wwc-grain)" opacity="0.5" />
      <g fill="none">
        <rect x="13" y="13" width="274" height="374" rx="14" stroke="#2a1206" strokeWidth="5" />
        <rect x="13" y="13" width="274" height="374" rx="14" stroke="#f0cf94" strokeWidth="2" strokeDasharray="9 6" />
        <rect x="26" y="26" width="248" height="348" rx="8" stroke="#2a1206" strokeWidth="2.4" />
        {[['#2a1206', 1.4], ['#d79a56', 0]].map(([stroke, dy]) => (
          <g key={stroke} stroke={String(stroke)} strokeWidth="2.6" strokeLinecap="round" transform={`translate(0 ${dy})`}>
            <Corners inset={34} d="M2 66 Q-4 30 18 30 Q34 32 28 46 Q18 52 16 42 M66 2 Q30 -4 30 18 Q32 34 46 28 Q52 18 42 16 M4 4 Q16 6 18 18 Q6 16 4 4 Z M40 40 q14 -4 20 8 M40 40 q-4 14 8 20" />
            <path d="M112 44 Q150 70 188 44 M112 356 Q150 330 188 356" />
          </g>
        ))}
      </g>
      <g transform="translate(150 318) rotate(-28)">{revolver}</g>
      <g transform="translate(150 318) scale(-1 1) rotate(-28)">{revolver}</g>
      <g transform="translate(150 190)" stroke="#5a3608">
        <circle r="92" fill="#2a1206" stroke="none" opacity="0.6" cy="4" />
        <circle r="88" fill="none" stroke="url(#wwc-gold)" strokeWidth="9" />
        <circle r="88" fill="none" strokeWidth="1.2" strokeDasharray="2 7" />
        <path d={starPath(5, 84, 38)} fill="url(#wwc-gold)" strokeWidth="2.5" strokeLinejoin="round" />
        {range(5, (i) => {
          const a = (i * 72 - 90) * (Math.PI / 180);
          return <circle key={i} cx={Math.cos(a) * 84} cy={Math.sin(a) * 84} r="9" fill="url(#wwc-gold)" strokeWidth="2" />;
        })}
        <circle r="33" fill="none" strokeWidth="2" />
        <circle r="28" fill="#8a5a14" opacity="0.35" stroke="none" />
        <path d={starPath(5, 20, 8)} fill="#5a3608" stroke="none" />
      </g>
      <path d="M133 84 Q126 52 150 52 Q174 52 167 84 L158 82 Q163 62 150 62 Q137 62 142 82 Z" fill="url(#wwc-steel)" stroke="#2a1206" strokeWidth="1.6" />
    </CardBackSvg>
  );
}
