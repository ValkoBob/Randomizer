import { CardBackSvg, Corners, range, rnd, Scenery, type Vars } from './kit';

const STARS = range(130, (i) => ({ x: rnd('ny-x', i, 0, 1600), y: rnd('ny-y', i, 0, 1) ** 1.4 * 480, r: rnd('ny-r', i, 0.5, 1.8), o: rnd('ny-o', i, 0.3, 1) }));
const BULBS = ['#ff5a5f', '#ffd257', '#4fc3ff', '#6fe08a', '#ff9de0'];
/** Two strings of lights hanging from the top corners. */
const STRINGS = [
  { from: 0, to: 360, sag: 74 },
  { from: 1240, to: 1600, sag: 74 },
];

/** A spruce with snow lying on every tier. `h` is its height, the trunk stands on (x, y). */
export function Spruce({ x, y, h, tone = 0 }: { x: number; y: number; h: number; tone?: number }) {
  const fills = ['#1f5a3c', '#17462f', '#0f3325'];
  const tiers = 5;
  return (
    <g transform={`translate(${x} ${y}) scale(${h / 200})`}>
      <path d="M-7 0 V-24 H7 V0 Z" fill="#3a2415" />
      {range(tiers, (i) => {
        const base = -14 - i * 34;
        const half = 66 - i * 12;
        const top = base - 62 + i * 3;
        return (
          <g key={i}>
            <path
              d={`M0 ${top} Q${half * 0.3} ${base - 22} ${half} ${base} L${half * 0.7} ${base - 3} L${half * 0.46} ${base + 7} L${half * 0.2} ${base - 1} L0 ${base + 8} L${-half * 0.24} ${base - 1} L${-half * 0.5} ${base + 7} L${-half * 0.72} ${base - 3} L${-half} ${base} Q${-half * 0.3} ${base - 22} 0 ${top} Z`}
              fill={fills[tone]}
            />
            <path
              d={`M0 ${top} Q${half * 0.3} ${base - 22} ${half} ${base} Q${half * 0.66} ${base - 14} ${half * 0.42} ${base - 11} Q${half * 0.2} ${base - 22} 0 ${base - 20} Q${-half * 0.24} ${base - 24} ${-half * 0.4} ${base - 12} Q${-half * 0.66} ${base - 13} ${-half} ${base} Q${-half * 0.3} ${base - 22} 0 ${top} Z`}
              fill="#eef7ff"
              opacity={0.92 - tone * 0.24}
            />
          </g>
        );
      })}
    </g>
  );
}

function Cottage({ x, y, s, flip = false, wall }: { x: number; y: number; s: number; flip?: boolean; wall: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
      <g className="ny-smoke" fill="#dfeaf5" opacity="0.3">
        <circle cx="52" cy="-150" r="9" />
        <circle cx="60" cy="-172" r="13" />
        <circle cx="74" cy="-200" r="18" />
      </g>
      <path d="M42 -138 h20 v50 h-20 Z" fill="#6a3a2c" />
      <path d="M38 -144 q14 -8 28 0 v9 h-28 Z" fill="#f4faff" />
      <path d="M-74 0 V-64 L0 -122 L74 -64 V0 Z" fill={wall} />
      <path d="M-74 -14 h148 M-74 -30 h148 M-74 -46 h148 M-68 -62 h136" stroke="#000" strokeWidth="1.6" opacity="0.2" />
      <path d="M0 -142 L98 -60 Q92 -46 80 -50 L0 -114 L-80 -50 Q-92 -46 -98 -60 Z" fill="#f4faff" />
      <path d="M-98 -60 Q-92 -46 -80 -50 L0 -114 L80 -50 Q92 -46 98 -60" fill="none" stroke="#a9c4de" strokeWidth="2.5" />
      <circle cx="-28" cy="-30" r="54" fill="url(#ny-warm)" />
      <path d="M-50 -48 h40 v32 h-40 Z" fill="#ffc95e" stroke="#4a2c1a" strokeWidth="4" />
      <path d="M-30 -48 v32 M-50 -32 h40" stroke="#4a2c1a" strokeWidth="2.6" />
      <path d="M-54 -14 h48 q-2 -8 -24 -8 q-22 0 -24 8 Z" fill="#f4faff" />
      <path d="M22 0 V-46 h28 V0 Z" fill="#7d2a24" stroke="#4a2c1a" strokeWidth="3" />
      <circle cx="36" cy="-32" r="8" fill="none" stroke="#2f8a4c" strokeWidth="5" />
      <path d="M33 -24 l3 -3 l3 3 l-3 5 Z" fill="#e0303a" />
      <circle cx="0" cy="-86" r="9" fill="#ffc95e" stroke="#4a2c1a" strokeWidth="3" />
    </g>
  );
}

/** Новий рік: a snowbound village at night, smoke over the chimneys, a string of lights above. */
export function NewYearBackdrop() {
  return (
    <Scenery focus="right">
      <defs>
        <linearGradient id="ny-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#04130f" />
          <stop offset="0.4" stopColor="#0c3040" />
          <stop offset="0.75" stopColor="#2f6478" />
        </linearGradient>
        <linearGradient id="ny-aurora" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#4fe0a0" stopOpacity="0" />
          <stop offset="0.6" stopColor="#4fe0a0" stopOpacity="0.42" />
          <stop offset="1" stopColor="#4fe0a0" stopOpacity="0" />
        </linearGradient>
        <radialGradient id="ny-moon">
          <stop offset="0" stopColor="#fffbe8" stopOpacity="0.7" />
          <stop offset="1" stopColor="#cfe8ff" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="ny-warm">
          <stop offset="0" stopColor="#ffd27a" stopOpacity="0.75" />
          <stop offset="1" stopColor="#ffb03b" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="ny-snow" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#cfe2f2" />
          <stop offset="1" stopColor="#5f86a4" />
        </linearGradient>
        <linearGradient id="ny-snow-near" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#e6f1fa" />
          <stop offset="1" stopColor="#7ea2bd" />
        </linearGradient>
        <filter id="ny-soft" x="-20%" y="-40%" width="140%" height="180%">
          <feGaussianBlur stdDeviation="20" />
        </filter>
      </defs>
      <rect width="1600" height="900" fill="url(#ny-sky)" />
      <g filter="url(#ny-soft)">
        <path className="ny-aurora" d="M-60 250 Q220 70 520 210 T1100 170 T1700 230 V430 Q1380 350 1100 390 T540 420 T-60 460 Z" fill="url(#ny-aurora)" />
      </g>
      {STARS.map(({ x, y, r, o }, i) => (
        <circle key={i} className={i % 5 ? undefined : 'ny-star'} style={{ '--d': `${(-i * 0.37) % 4}s` } as Vars} cx={x} cy={y} r={r} fill="#fff" opacity={o} />
      ))}
      <circle cx="1330" cy="210" r="190" fill="url(#ny-moon)" />
      <circle cx="1330" cy="210" r="54" fill="#fff9e2" />
      <path d="M1312 190 a14 14 0 1 0 .1 0 M1346 224 a9 9 0 1 0 .1 0" fill="#e3dcc0" opacity="0.7" />

      <path d="M0 610 L170 470 L300 570 L470 420 L640 580 L820 480 L1000 590 L1180 440 L1340 560 L1470 480 L1600 580 V900 H0 Z" fill="#416f8a" />
      <path d="M170 470 L214 504 L186 514 L160 500 L124 508 Z M470 420 L530 476 L492 490 L462 470 L410 480 Z M820 480 L870 512 L826 520 L776 510 Z M1180 440 L1236 482 L1196 498 L1164 480 L1126 486 Z M1470 480 L1510 508 L1466 516 L1430 508 Z" fill="#eaf4fc" opacity="0.85" />
      <path d="M0 690 Q240 600 520 670 T1040 640 T1600 680 V900 H0 Z" fill="#86a9c2" />
      {range(34, (i) => (
        <Spruce key={i} x={i * 49 + rnd('ny-tx', i, -14, 14)} y={690 - Math.sin(i * 0.42 + 0.4) * 20 + rnd('ny-ty', i, 0, 16)} h={rnd('ny-th', i, 60, 108)} tone={2} />
      ))}
      <path d="M0 750 Q300 660 640 736 T1200 710 T1600 750 V900 H0 Z" fill="url(#ny-snow)" />
      <Cottage x={300} y={762} s={0.95} wall="#7a4a30" />
      <Cottage x={1190} y={748} s={0.8} flip wall="#5f3d33" />
      <Cottage x={1400} y={778} s={1.05} wall="#8a5636" />
      <Spruce x={430} y={762} h={150} tone={1} />
      <Spruce x={1290} y={760} h={130} tone={1} />
      <Spruce x={1080} y={748} h={110} tone={1} />
      <path d="M0 830 Q220 760 520 816 T1020 822 T1600 806 V900 H0 Z" fill="url(#ny-snow-near)" />
      <path d="M1376 800 Q1330 836 1240 850 Q1140 868 1120 900 H1230 Q1260 872 1340 852 Q1414 830 1420 802 Z" fill="#8fb0ca" opacity="0.65" />
      <Spruce x={70} y={872} h={330} />
      <Spruce x={196} y={866} h={210} tone={1} />
      <Spruce x={1544} y={876} h={350} />

      <g transform="translate(1262 868)">
        <ellipse cy="2" rx="52" ry="7" fill="#46708f" opacity="0.6" />
        <circle cy="-26" r="32" fill="#fafdff" />
        <circle cy="-72" r="23" fill="#fafdff" />
        <circle cy="-106" r="16" fill="#fafdff" />
        <path d="M-20 -88 Q0 -78 20 -88 L22 -80 Q0 -70 -20 -80 Z M8 -80 l14 26 l-10 4 l-10 -26 Z" fill="#d63a42" />
        <path d="M-17 -116 H17 V-120 H-17 Z M-11 -120 V-142 H11 V-120 Z" fill="#22303a" />
        <path d="M-11 -124 h22 v-5 h-22 Z" fill="#d63a42" />
        <path d="M0 -106 l20 4 l-20 3 Z" fill="#f08a2a" />
        <path d="M-6 -111 h.1 M6 -111 h.1 M0 -66 h.1 M0 -54 h.1 M0 -28 h.1" stroke="#22303a" strokeWidth="5" strokeLinecap="round" />
        <path d="M-20 -72 L-52 -92 M-44 -87 l-3 -12 M20 -72 L52 -96 M44 -90 l12 0" stroke="#4a2c1a" strokeWidth="3.5" strokeLinecap="round" />
      </g>
      <path d="M0 880 Q400 848 800 880 T1600 874 V900 H0 Z" fill="#f2f8fd" />
      {STRINGS.map(({ from, to, sag }) => (
        <g key={from}>
          <path d={`M${from} 0 Q${(from + to) / 2} ${sag * 2} ${to} 0`} fill="none" stroke="#0a2018" strokeWidth="3" />
          {range(9, (i) => {
            const t = (i + 0.5) / 9;
            const x = from + (to - from) * t;
            const y = 4 * sag * t * (1 - t);
            const color = BULBS[i % BULBS.length];
            return (
              <g key={i} className="ny-bulb" style={{ '--d': `${-(i % 3) * 0.6}s` } as Vars}>
                <circle cx={x} cy={y + 14} r="20" fill={color} opacity="0.22" />
                <path d={`M${x - 4} ${y} h8 v6 h-8 Z`} fill="#0a2018" />
                <path d={`M${x} ${y + 26} Q${x - 9} ${y + 16} ${x - 5} ${y + 6} h10 Q${x + 9} ${y + 16} ${x} ${y + 26} Z`} fill={color} />
              </g>
            );
          })}
        </g>
      ))}
    </Scenery>
  );
}

/** Red gift-wrap card back: a wreath with a bow around a snowflake. */
export function NewYearCardBack() {
  return (
    <CardBackSvg>
      <defs>
        <radialGradient id="nyc-bg" cx="0.5" cy="0.45" r="0.78">
          <stop offset="0" stopColor="#d8323c" />
          <stop offset="0.6" stopColor="#a5141f" />
          <stop offset="1" stopColor="#5c070f" />
        </radialGradient>
        <pattern id="nyc-flakes" width="50" height="50" patternUnits="userSpaceOnUse">
          <path d="M14 4 v20 M5.3 9 l17.4 10 M5.3 19 l17.4 -10" stroke="#fff" strokeWidth="1.4" strokeLinecap="round" opacity="0.28" />
          <circle cx="38" cy="38" r="2.4" fill="#fff" opacity="0.28" />
        </pattern>
        <linearGradient id="nyc-gold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fff3c4" />
          <stop offset="0.5" stopColor="#e6ad32" />
          <stop offset="1" stopColor="#a86f14" />
        </linearGradient>
        <radialGradient id="nyc-night" cx="0.5" cy="0.4">
          <stop offset="0" stopColor="#2a6a7d" />
          <stop offset="1" stopColor="#08262c" />
        </radialGradient>
        <radialGradient id="nyc-ball" cx="0.35" cy="0.3">
          <stop offset="0" stopColor="#ffb0a8" />
          <stop offset="0.35" stopColor="#ea3a44" />
          <stop offset="1" stopColor="#7c0a14" />
        </radialGradient>
      </defs>
      <rect width="300" height="400" fill="url(#nyc-bg)" />
      <rect width="300" height="400" fill="url(#nyc-flakes)" />
      <g fill="none" stroke="url(#nyc-gold)">
        <rect x="14" y="14" width="272" height="372" rx="14" strokeWidth="3.5" />
        <rect x="22" y="22" width="256" height="356" rx="9" strokeWidth="1.2" />
        <g strokeWidth="2.6" strokeLinecap="round">
          <Corners d="M4 46 Q0 18 14 14 Q18 0 46 4 M14 14 Q30 14 34 28 Q36 36 28 36 Q20 34 24 27" />
        </g>
      </g>
      <circle cx="150" cy="200" r="92" fill="url(#nyc-night)" />
      <g stroke="#fff" strokeLinecap="round" fill="none" strokeWidth="5">
        {range(6, (i) => (
          <path key={i} transform={`translate(150 200) rotate(${i * 60})`} d="M0 0 V-58 M0 -24 l-11 -11 M0 -24 l11 -11 M0 -40 l-9 -9 M0 -40 l9 -9" />
        ))}
      </g>
      <circle cx="150" cy="200" r="7" fill="#fff" />
      {range(96, (i) => {
        const a = (i * 137.5 * Math.PI) / 180;
        const r = 84 + (i % 4) * 9;
        const turn = (a * 180) / Math.PI + 90 + (i % 2 ? 38 : -38);
        return (
          <path
            key={i}
            transform={`translate(${(150 + Math.cos(a) * r).toFixed(1)} ${(200 + Math.sin(a) * r).toFixed(1)}) rotate(${turn.toFixed(0)})`}
            d="M0 -17 Q9 -4 0 15 Q-9 -4 0 -17 Z"
            fill={['#1c6b3e', '#2f8f55', '#145230'][i % 3]}
          />
        );
      })}
      {range(9, (i) => {
        const a = ((i * 40 - 70) * Math.PI) / 180;
        return <circle key={i} cx={150 + Math.cos(a) * 97} cy={200 + Math.sin(a) * 97} r={i % 3 ? 7 : 11} fill={i % 3 ? 'url(#nyc-gold)' : 'url(#nyc-ball)'} />;
      })}
      <g stroke="#8a5a0c" strokeWidth="1.5" fill="url(#nyc-gold)">
        <path d="M144 304 L116 350 L132 346 L138 360 L156 310 Z M156 304 L184 350 L168 346 L162 360 L146 310 Z" />
        <path d="M150 300 Q112 268 98 292 Q92 320 150 304 Q208 320 202 292 Q188 268 150 300 Z" />
        <circle cx="150" cy="302" r="11" />
      </g>
    </CardBackSvg>
  );
}
