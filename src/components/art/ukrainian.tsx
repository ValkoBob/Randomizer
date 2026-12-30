import { CardBackSvg, range, rnd, Scenery, type Vars } from './kit';

const STARS = range(150, (i) => ({ x: rnd('ua-x', i, 0, 1600), y: rnd('ua-y', i, 0, 1) ** 1.4 * 520, r: rnd('ua-r', i, 0.5, 1.9), o: rnd('ua-o', i, 0.3, 1) }));

function Sunflower({ x, y, s, tilt = 0, delay = 0 }: { x: number; y: number; s: number; tilt?: number; delay?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <g className="ua-sway" style={{ '--d': `${delay}s` } as Vars}>
        <path d="M0 260 Q8 130 0 0" fill="none" stroke="#2f5a26" strokeWidth="9" />
        <path d="M4 150 Q50 100 84 122 Q58 168 4 158 Z" fill="#3a6e2c" />
        <path d="M3 200 Q-46 150 -82 176 Q-52 218 3 208 Z" fill="#2c5a24" />
        <g transform={`rotate(${tilt})`}>
          {range(18, (i) => (
            <path key={`b${i}`} transform={`rotate(${i * 20 + 10})`} d="M0 -24 Q15 -48 0 -72 Q-15 -48 0 -24 Z" fill="#d98a06" />
          ))}
          {range(18, (i) => (
            <path key={i} transform={`rotate(${i * 20})`} d="M0 -22 Q13 -44 0 -66 Q-13 -44 0 -22 Z" fill={i % 3 ? '#ffd21c' : '#ffc107'} />
          ))}
          <circle r="29" fill="#5a3210" />
          <circle r="24" fill="#3a1e0a" />
          {range(46, (i) => {
            const a = i * 2.39996;
            const r = 3.3 * Math.sqrt(i);
            return <circle key={i} cx={Math.cos(a) * r} cy={Math.sin(a) * r} r="1.5" fill="#a8702a" />;
          })}
        </g>
      </g>
    </g>
  );
}

function Hollyhock({ x, y, h, color }: { x: number; y: number; h: number; color: string }) {
  return (
    <g>
      <path d={`M${x} ${y} q3 ${-h / 2} 0 ${-h}`} stroke="#3d6e36" strokeWidth="3" fill="none" />
      {range(6, (i) => (
        <circle key={i} cx={x + (i % 2 ? 5 : -5)} cy={y - h * (0.35 + i * 0.12)} r={7 - i * 0.7} fill={color} stroke="#fff" strokeOpacity="0.35" strokeWidth="1.4" />
      ))}
    </g>
  );
}

/** Whitewashed khata under a thatched roof with a light in the windows. */
function Khata() {
  const pane = (x: number) => (
    <g transform={`translate(${x} -78)`}>
      <circle cx="17" cy="18" r="56" fill="url(#ua-warm)" />
      <path d="M0 0 h34 v38 h-34 Z" fill="#ffcf66" stroke="#1f5fa8" strokeWidth="5" />
      <path d="M17 0 v38 M0 16 h34" stroke="#1f5fa8" strokeWidth="3" />
      <path d="M-17 -2 h13 v42 h-13 Z M38 -2 h13 v42 h-13 Z" fill="#2f74c0" stroke="#174a86" strokeWidth="1.6" />
      <path d="M-14 8 h7 M-14 18 h7 M-14 28 h7 M41 8 h7 M41 18 h7 M41 28 h7" stroke="#ffd700" strokeWidth="2" />
    </g>
  );
  return (
    <g transform="translate(1190 752)">
      <path d="M-14 0 L-10 -112 H290 L296 0 Z" fill="url(#ua-wall)" />
      <path d="M-14 0 L-13 -16 H295 L296 0 Z" fill="#a8562c" />
      <path d="M206 -222 h26 v52 h-26 Z" fill="#e6e2d6" />
      <path d="M200 -228 h38 v9 h-38 Z" fill="#a8562c" />
      <g className="ua-smoke" fill="#cfdcf0" opacity="0.28">
        <circle cx="220" cy="-246" r="10" />
        <circle cx="230" cy="-272" r="14" />
        <circle cx="246" cy="-304" r="20" />
      </g>
      <path d="M-44 -92 Q-14 -140 24 -204 Q34 -218 54 -216 H230 Q250 -216 260 -204 Q292 -144 326 -92 Q280 -104 140 -100 Q8 -104 -44 -92 Z" fill="url(#ua-thatch)" />
      <path d={range(22, (i) => `M${50 + i * 9} -214 Q${10 + i * 12.5} -156 ${-34 + i * 16.8} -96`).join(' ')} fill="none" stroke="#4e3512" strokeWidth="1.8" opacity="0.55" />
      <path d="M22 -200 Q140 -190 262 -200" fill="none" stroke="#4e3512" strokeWidth="5" strokeDasharray="13 6" opacity="0.6" />
      {pane(26)}
      {pane(216)}
      <path d="M124 -8 V-92 H164 V-8 Z" fill="#2f74c0" stroke="#174a86" strokeWidth="4" />
      <path d="M131 -84 h26 v28 h-26 Z M131 -48 h26 v32 h-26 Z" fill="none" stroke="#ffd700" strokeWidth="2" />
      <path d="M112 -8 h64 v9 h-64 Z" fill="#8a8272" />
      <Hollyhock x={-4} y={2} h={92} color="#d8325a" />
      <Hollyhock x={96} y={2} h={70} color="#f08ab0" />
      <Hollyhock x={186} y={2} h={78} color="#d8325a" />
      <Hollyhock x={284} y={2} h={96} color="#f7d6e2" />
    </g>
  );
}

function Mill() {
  return (
    <g transform="translate(330 640)">
      <path d="M-36 0 L-24 -92 H24 L36 0 Z" fill="#23355a" />
      <path d="M-30 -90 L0 -124 L30 -90 Z" fill="#17264a" />
      <path d="M-28 -46 h56 M-32 -24 h64 M-26 -68 h52" stroke="#17264a" strokeWidth="2" />
      <path d="M-6 0 v-24 h12 v24 Z M-5 -58 h10 v10 h-10 Z" fill="#ffcf66" />
      <g transform="translate(0 -92)">
        <g className="ua-mill">
          {range(4, (i) => (
            <g key={i} transform={`rotate(${i * 90 + 20})`} stroke="#0f1c3a" fill="none" strokeWidth="3">
              <path d="M0 0 V-84" />
              <path d="M0 -20 h15 v-62 h-15 M0 -36 h15 M0 -52 h15 M0 -68 h15" strokeWidth="2" fill="#c9bfa4" fillOpacity="0.45" />
            </g>
          ))}
        </g>
      </g>
    </g>
  );
}

const Poplar = ({ x, y, h }: { x: number; y: number; h: number }) => (
  <g>
    <path d={`M${x - 3} ${y} v-24 h6 v24 Z`} fill="#0f1c26" />
    <path d={`M${x} ${y - h} Q${x + h * 0.15} ${y - h * 0.5} ${x + h * 0.08} ${y - 14} Q${x} ${y - 4} ${x - h * 0.08} ${y - 14} Q${x - h * 0.15} ${y - h * 0.5} ${x} ${y - h} Z`} fill="url(#ua-poplar)" />
  </g>
);

/** Українська ніч: a moonlit khata by a pond, poplars, a windmill, sunflowers in front. */
export function UkrainianBackdrop() {
  return (
    <Scenery focus="right">
      <defs>
        <linearGradient id="ua-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#050f26" />
          <stop offset="0.45" stopColor="#0f2f63" />
          <stop offset="0.72" stopColor="#2f6399" />
          <stop offset="0.82" stopColor="#6f98b8" />
        </linearGradient>
        <radialGradient id="ua-moon">
          <stop offset="0" stopColor="#fff6cf" stopOpacity="0.75" />
          <stop offset="0.4" stopColor="#d8e6ff" stopOpacity="0.2" />
          <stop offset="1" stopColor="#d8e6ff" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="ua-warm">
          <stop offset="0" stopColor="#ffd27a" stopOpacity="0.6" />
          <stop offset="1" stopColor="#ffb03b" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="ua-wall" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#f3f1ea" />
          <stop offset="1" stopColor="#a9b8d0" />
        </linearGradient>
        <linearGradient id="ua-thatch" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#d3a94c" />
          <stop offset="1" stopColor="#7d5820" />
        </linearGradient>
        <linearGradient id="ua-poplar" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#2c5548" />
          <stop offset="1" stopColor="#0c2024" />
        </linearGradient>
        <linearGradient id="ua-wheat" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#c9a23a" />
          <stop offset="1" stopColor="#6e5214" />
        </linearGradient>
        <linearGradient id="ua-meadow" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#2f5c3a" />
          <stop offset="1" stopColor="#0d2418" />
        </linearGradient>
        <linearGradient id="ua-pond" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#7aa5c8" />
          <stop offset="1" stopColor="#1d4674" />
        </linearGradient>
      </defs>
      <rect width="1600" height="900" fill="url(#ua-sky)" />
      <path d="M200 0 Q560 240 820 330 T1500 560" fill="none" stroke="#cfe0ff" strokeWidth="110" opacity="0.045" strokeLinecap="round" />
      {STARS.map(({ x, y, r, o }, i) => (
        <circle key={i} className={i % 5 ? undefined : 'ua-star'} style={{ '--d': `${(-i * 0.37) % 4}s` } as Vars} cx={x} cy={y} r={r} fill="#fff" opacity={o} />
      ))}
      <circle cx="1130" cy="210" r="240" fill="url(#ua-moon)" />
      <circle cx="1130" cy="210" r="50" fill="#fff4c8" />
      <path d="M1112 194 a11 11 0 1 0 .1 0 M1146 222 a8 8 0 1 0 .1 0" fill="#e2d39c" opacity="0.6" />

      <path d="M0 660 Q220 590 470 640 T980 620 T1600 640 V900 H0 Z" fill="#274a72" />
      <Mill />
      <path d="M0 700 Q300 630 640 690 T1240 680 T1600 700 V900 H0 Z" fill="url(#ua-wheat)" />
      <g stroke="#f0cf6a" strokeWidth="1.6" opacity="0.4">
        {range(120, (i) => {
          const x = i * 13.4 + rnd('ua-wx', i, 0, 9);
          const y = 700 + rnd('ua-wy', i, -12, 40);
          return <path key={i} d={`M${x.toFixed(0)} ${y.toFixed(0)} q3 -9 1 -17`} fill="none" />;
        })}
      </g>
      <Poplar x={1072} y={730} h={270} />
      <Poplar x={1120} y={738} h={330} />
      <Poplar x={1560} y={746} h={300} />
      <Poplar x={510} y={706} h={130} />
      <Poplar x={546} y={708} h={160} />
      <Poplar x={582} y={710} h={120} />
      <path d="M0 780 Q260 720 560 768 T1100 752 T1600 752 V900 H0 Z" fill="url(#ua-meadow)" />
      <Khata />
      <path d="M640 812 Q820 772 1010 800 Q1120 830 980 862 Q800 896 660 862 Q560 836 640 812 Z" fill="url(#ua-pond)" stroke="#0d2418" strokeWidth="4" />
      <path d="M1006 804 q-90 8 -40 18 q50 8 -40 16 q-40 8 0 16" fill="none" stroke="#fff4c8" strokeWidth="9" strokeLinecap="round" opacity="0.5" />
      <g stroke="#6e4a24" strokeWidth="5" strokeLinecap="round" fill="none">
        <path d={range(30, (i) => `M${1070 + i * 18} ${834 + Math.sin(i) * 3} v-48`).join(' ')} />
        <path d="M1064 802 q9 8 18 0 t18 0 t18 0 t18 0 t18 0 t18 0 t18 0 t18 0 t18 0 t18 0 t18 0 t18 0 t18 0 t18 0 t18 0 t18 0 t18 0 t18 0 t18 0 t18 0 t18 0 t18 0 t18 0 t18 0 t18 0 t18 0 t18 0 t18 0 t18 0" strokeWidth="4" stroke="#8a6234" />
      </g>
      <path d="M0 862 Q240 826 620 872 T1600 856 V900 H0 Z" fill="#0b1e14" />
      <Sunflower x={56} y={690} s={0.98} tilt={8} />
      <Sunflower x={160} y={756} s={0.8} tilt={-10} delay={-1.4} />
      <Sunflower x={256} y={800} s={0.62} tilt={12} delay={-2.6} />
      <Sunflower x={352} y={832} s={0.46} tilt={-6} delay={-0.8} />
      <Sunflower x={1546} y={740} s={0.86} tilt={-12} delay={-2} />
      <Sunflower x={1450} y={808} s={0.6} tilt={8} delay={-0.5} />
    </Scenery>
  );
}

/* Embroidery charts: `r` red and `b` black crosses. */
/** Quarter of the central star, mirrored on both axes; the centre is the last cell. */
const STAR = [
  '.........r.',
  '........rrr',
  '.......rrbr',
  'b.....rrbbr',
  'bb...rrb.br',
  'bbb.rrb..rr',
  '.bbrrb..rrb',
  '..rrb..rrbb',
  '.rrbbbrrbrr',
  'rrbrrrrbrrb',
  '.rrrrrbbrbr',
];
const BORDER = ['r...r...', 'rr.r.r.r', '.rr.b.rr', 'rr.r.r.r', 'r...r...'];

const stitches = (color: 'r' | 'b') => {
  const at = (x: number, y: number) => `M${x - 3.6} ${y - 3.6} l7.2 7.2 m0 -7.2 l-7.2 7.2`;
  const cells: string[] = [];
  STAR.forEach((row, j) =>
    [...row].forEach((c, i) => {
      if (c !== color) return;
      const dx = (10 - i) * 9;
      const dy = (10 - j) * 9;
      for (const sx of dx ? [1, -1] : [1]) for (const sy of dy ? [1, -1] : [1]) cells.push(at(150 + sx * dx, 200 + sy * dy));
    }),
  );
  BORDER.forEach((row, j) => {
    for (let i = 0; i < 31; i++) {
      if (row[i % 8] !== color) continue;
      const x = 15 + i * 9;
      cells.push(at(x, 21 + j * 9), at(x, 379 - j * 9));
    }
  });
  return cells.join(' ');
};

/** Linen card back embroidered in red and black cross-stitch. */
export function UkrainianCardBack() {
  return (
    <CardBackSvg>
      <defs>
        <radialGradient id="uac-linen" cx="0.5" cy="0.45" r="0.8">
          <stop offset="0" stopColor="#fdf9ee" />
          <stop offset="1" stopColor="#dccfb0" />
        </radialGradient>
        <pattern id="uac-weave" width="4" height="4" patternUnits="userSpaceOnUse">
          <path d="M0 0 H4 M0 0 V4" stroke="#8a7648" strokeWidth="0.8" opacity="0.34" />
        </pattern>
      </defs>
      <rect width="300" height="400" fill="url(#uac-linen)" />
      <rect width="300" height="400" fill="url(#uac-weave)" />
      <g fill="none" strokeWidth="2.7" strokeLinecap="round">
        <path d={stitches('r')} stroke="#c8102e" />
        <path d={stitches('b')} stroke="#1a1a1a" />
        <path d="M12 72 H288 M12 328 H288" stroke="#1a1a1a" strokeWidth="2" strokeDasharray="6 4" />
        <path d="M12 78 H288 M12 322 H288" stroke="#c8102e" strokeWidth="2" strokeDasharray="6 4" />
      </g>
    </CardBackSvg>
  );
}
