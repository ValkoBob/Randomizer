import { CardBackSvg, Corners, growTree, HEIGHT, range, rnd, Scenery, type Vars, WIDTH } from './kit';

/** A lidless eye wreathed in flame, 300×180. The pupil follows `--look` (-1 … 1). */
export function FireEye() {
  return (
    <svg className="fire-eye" viewBox="0 0 300 180" aria-hidden="true">
      <defs>
        <radialGradient id="rg-iris" gradientUnits="userSpaceOnUse" cx="150" cy="96" r="112">
          <stop offset="0" stopColor="#fff3b0" />
          <stop offset="0.3" stopColor="#ffc53d" />
          <stop offset="0.62" stopColor="#ff6a14" />
          <stop offset="1" stopColor="#a31a05" />
        </radialGradient>
        <radialGradient id="rg-flare" gradientUnits="userSpaceOnUse" cx="150" cy="96" r="150">
          <stop offset="0.3" stopColor="#ff8a1f" />
          <stop offset="0.7" stopColor="#d9340a" stopOpacity="0.85" />
          <stop offset="1" stopColor="#8f1203" stopOpacity="0" />
        </radialGradient>
      </defs>
      <path
        className="fire-eye-flames"
        d="M4 100 Q26 84 32 60 Q44 72 50 66 Q58 44 54 22 Q78 38 84 50 Q96 36 98 8 Q118 24 124 36 Q140 26 146 0 Q160 20 164 36 Q182 26 192 6 Q196 34 208 46 Q226 38 238 18 Q236 46 248 62 Q258 68 268 54 Q272 82 296 100 Q272 112 258 134 Q250 130 242 146 Q222 146 214 164 Q196 154 180 174 Q164 160 150 178 Q136 160 118 174 Q106 154 88 164 Q80 146 58 146 Q52 130 40 134 Q28 112 4 100 Z"
        fill="url(#rg-flare)"
      />
      <path
        className="fire-eye-flames is-inner"
        d="M20 98 Q48 74 60 48 Q72 62 84 60 Q100 44 108 26 Q122 44 136 46 Q148 34 152 18 Q164 40 180 46 Q196 40 206 28 Q212 52 226 62 Q238 58 248 50 Q258 82 280 98 Q250 116 228 138 Q206 136 194 152 Q172 144 150 160 Q128 144 106 152 Q94 136 72 138 Q50 116 20 98 Z"
        fill="#ff7a1a"
        opacity="0.7"
      />
      <path d="M30 97 Q88 38 150 38 Q212 38 270 97 Q212 154 150 154 Q88 154 30 97 Z" fill="url(#rg-iris)" />
      <g stroke="#b32a06" strokeWidth="2.4" strokeLinecap="round" opacity="0.6">
        {range(28, (i) => {
          const a = (i / 28) * Math.PI * 2;
          const from = rnd('eye-ray', i, 22, 32);
          const to = rnd('eye-ray-end', i, 42, 54);
          return <path key={i} d={`M${150 + Math.cos(a) * from * 1.25} ${96 + Math.sin(a) * from} L${150 + Math.cos(a) * to * 1.5} ${96 + Math.sin(a) * to}`} />;
        })}
      </g>
      <g className="fire-eye-pupil">
        <path d="M150 42 Q170 96 150 150 Q130 96 150 42 Z" fill="#ffb02e" opacity="0.75" />
        <path d="M150 48 Q163 96 150 144 Q137 96 150 48 Z" fill="#170302" />
      </g>
    </svg>
  );
}

/** A burrow in a green hill: a round door, round windows, a chimney. */
function Burrow({ x, y, s, door }: { x: number; y: number; s: number; door: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path className="ua-smoke" d="M66 -62 Q58 -84 72 -102 Q84 -120 72 -144" fill="none" stroke="#e9d6c0" strokeWidth="9" strokeLinecap="round" opacity="0.32" />
      <path d="M56 -64 h20 v34 h-20 Z" fill="#7a5a44" />
      <path d="M52 -68 h28 v8 h-28 Z" fill="#94705a" />
      <path d="M-128 44 Q-104 -44 0 -48 Q104 -44 128 44 Z" fill="url(#rg-hill-near)" />
      <path d="M-46 44 V6 Q-44 -34 0 -36 Q44 -34 46 6 V44 Z" fill="#a98a62" />
      <circle cy="8" r="33" fill="#5b3a20" />
      <circle cy="8" r="28" fill={door} />
      <path d="M-10 -18 V34 M10 -18 V34 M-28 8 H28" stroke="rgba(0,0,0,0.25)" strokeWidth="2" />
      <circle cy="8" r="4" fill="#ffd98a" />
      {[-78, 78].map((wx) => (
        <g key={wx} transform={`translate(${wx} 12)`}>
          <circle r="16" fill="#6b4527" />
          <circle className="hw-window" r="12" fill="#ffc861" style={{ '--d': `${-(wx + x) % 4}s` } as Vars} />
          <path d="M-12 0 H12 M0 -12 V12" stroke="#6b4527" strokeWidth="2.4" />
        </g>
      ))}
      <path d="M-30 48 Q0 38 30 48 L44 66 H-44 Z" fill="#c9ad7a" />
      <g fill="#d8566a">
        <circle cx="-56" cy="38" r="4" />
        <circle cx="-64" cy="42" r="3.4" fill="#f2c14e" />
        <circle cx="54" cy="40" r="4" fill="#f2c14e" />
        <circle cx="62" cy="42" r="3.4" />
      </g>
    </g>
  );
}

const WALKERS = [
  { h: 30, staff: false },
  { h: 27, staff: false },
  { h: 46, staff: true, hat: true },
  { h: 29, staff: false },
  { h: 44, staff: false },
  { h: 28, staff: false },
  { h: 32, staff: true },
  { h: 43, staff: false },
  { h: 45, staff: true },
];

function Walker({ x, y, h, staff, hat }: { x: number; y: number; h: number; staff: boolean; hat?: boolean }) {
  const w = h * 0.34;
  return (
    <g transform={`translate(${x} ${y})`}>
      <path d={`M${-w / 2} 0 Q${-w * 0.42} ${-h * 0.6} ${-w * 0.16} ${-h * 0.76} H${w * 0.2} Q${w * 0.5} ${-h * 0.5} ${w * 0.62} 0 Z`} />
      <circle cx={w * 0.05} cy={-h * 0.84} r={h * 0.12} />
      {hat && <path d={`M${-w * 0.62} ${-h * 0.9} H${w * 0.74} L${-w * 0.06} ${-h * 1.32} Z`} />}
      {staff && <path d={`M${w * 0.86} 2 L${w * 0.74} ${-h * 1.12}`} stroke="#160b10" strokeWidth="2.4" strokeLinecap="round" />}
    </g>
  );
}

const TREE = growTree('rings-oak', 118, 760, 92, 26, 5, 0.06);
const LEAVES = range(90, (i) => {
  const a = rnd('leaf-a', i, 0, Math.PI * 2);
  const d = Math.sqrt(rnd('leaf-d', i, 0, 1));
  return { x: 130 + Math.cos(a) * d * 190, y: 505 + Math.sin(a) * d * 112, r: rnd('leaf-r', i, 20, 38), tone: i % 4 };
});
const LEAF_TONES = ['#3b4a1e', '#4d5c25', '#66702b', '#84802f'];

const EMBERS = range(34, (i) => ({
  x: rnd('ember-x', i, 1080, 1520),
  y: rnd('ember-y', i, 90, 470),
  r: rnd('ember-r', i, 1.4, 3.6),
}));

/** Володар перснів: from cosy green hills, past the mountains, to a fire-breathing mountain. */
export function RingsBackdrop() {
  return (
    <Scenery focus="right">
      <defs>
        <linearGradient id="rg-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#1d1826" />
          <stop offset="0.3" stopColor="#4a2c3b" />
          <stop offset="0.55" stopColor="#a4553c" />
          <stop offset="0.74" stopColor="#efa454" />
        </linearGradient>
        <linearGradient id="rg-shadow" x1="0" x2="1">
          <stop offset="0.42" stopColor="#1a0709" stopOpacity="0" />
          <stop offset="0.75" stopColor="#1a0709" stopOpacity="0.72" />
          <stop offset="1" stopColor="#120405" stopOpacity="0.9" />
        </linearGradient>
        <radialGradient id="rg-glow">
          <stop offset="0" stopColor="#ffcf6b" stopOpacity="0.95" />
          <stop offset="0.25" stopColor="#ff7420" stopOpacity="0.6" />
          <stop offset="1" stopColor="#c22a08" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="rg-volcano" x1="0" x2="1">
          <stop offset="0" stopColor="#4a2a2b" />
          <stop offset="0.45" stopColor="#2a1518" />
          <stop offset="1" stopColor="#14090c" />
        </linearGradient>
        <linearGradient id="rg-lava" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff2a8" />
          <stop offset="0.3" stopColor="#ffa726" />
          <stop offset="1" stopColor="#d2330a" />
        </linearGradient>
        <linearGradient id="rg-peak" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#8d6478" />
          <stop offset="1" stopColor="#c07f63" />
        </linearGradient>
        <linearGradient id="rg-hill-far" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#8d8a45" />
          <stop offset="1" stopColor="#4a5a2a" />
        </linearGradient>
        <linearGradient id="rg-hill-near" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#8f9a45" />
          <stop offset="1" stopColor="#3c5423" />
        </linearGradient>
        <linearGradient id="rg-ground" x1="0" x2="1">
          <stop offset="0" stopColor="#2b3b1a" />
          <stop offset="0.45" stopColor="#2a2417" />
          <stop offset="1" stopColor="#160a0c" />
        </linearGradient>
      </defs>
      <rect width={WIDTH} height={HEIGHT} fill="url(#rg-sky)" />
      <circle cx="380" cy="650" r="330" fill="#ffd98a" opacity="0.2" />
      <circle cx="380" cy="640" r="180" fill="#ffe3a1" opacity="0.22" />
      <rect width={WIDTH} height={HEIGHT} fill="url(#rg-shadow)" />

      {/* Smoke rolling out of the crater */}
      <circle className="rg-crater-glow" cx="1300" cy="330" r="330" fill="url(#rg-glow)" />
      <g className="hw-cloud" fill="#1c0c10">
        <path d="M900 170 Q960 110 1050 136 Q1110 70 1210 106 Q1290 50 1380 100 Q1480 70 1540 130 Q1640 130 1720 190 Q1560 250 1390 226 Q1330 268 1240 232 Q1060 256 900 170 Z" opacity="0.8" />
        <path d="M1130 232 Q1190 190 1250 210 Q1320 180 1380 214 Q1450 206 1490 240 Q1380 290 1310 268 Q1210 290 1130 232 Z" fill="#5c1f16" opacity="0.7" />
      </g>
      <g className="hw-cloud is-slow" fill="#6d3a44" opacity="0.5">
        <path d="M300 232 Q360 196 430 212 Q500 184 570 214 Q640 204 690 236 Q480 262 300 232 Z" />
        <path d="M40 330 Q90 304 150 314 Q210 296 262 320 Q300 318 330 336 Q170 352 40 330 Z" fill="#d88a5b" />
      </g>
      <g className="rg-embers" fill="#ffb347">
        {EMBERS.map((e, i) => (
          <circle key={i} cx={e.x} cy={e.y} r={e.r} style={{ '--d': `${-(i * 0.37) % 5}s` } as Vars} />
        ))}
      </g>

      {/* Snowy peaks between the two lands */}
      <path d="M330 720 L470 520 L540 590 L640 408 L742 560 L810 480 L920 610 L1010 520 L1130 720 Z" fill="url(#rg-peak)" />
      <path d="M640 408 L700 498 L672 486 L650 512 L628 480 L596 500 Z M470 520 L506 556 L482 556 L466 576 L446 554 Z M810 480 L856 534 L828 526 L808 548 L786 514 Z" fill="#ffe6cf" opacity="0.85" />
      <path d="M640 408 L742 560 L700 720 H660 L676 560 Z M810 480 L920 610 L900 720 H840 L836 580 Z M470 520 L540 590 L550 720 H500 Z" fill="#4e3040" opacity="0.42" />

      {/* The fiery mountain */}
      <path d="M930 760 Q1110 640 1180 480 Q1220 380 1250 330 Q1300 346 1352 326 Q1392 420 1450 510 Q1530 640 1680 720 V900 H930 Z" fill="url(#rg-volcano)" />
      <path d="M1250 330 Q1300 312 1352 326 Q1300 350 1250 330 Z" fill="#ffd36b" />
      <g className="rg-lava" fill="none" stroke="url(#rg-lava)" strokeLinecap="round" strokeLinejoin="round">
        <path d="M1296 338 Q1284 392 1304 436 Q1326 486 1296 540 Q1270 590 1300 650 Q1312 690 1290 740" strokeWidth="13" />
        <path d="M1304 436 Q1350 480 1346 536 Q1344 590 1388 632" strokeWidth="7" />
        <path d="M1296 540 Q1240 566 1222 624 Q1206 670 1170 700" strokeWidth="6" />
        <path d="M1328 336 Q1354 390 1392 430" strokeWidth="5" />
      </g>

      {/* A watchtower with the burning eye */}
      <g transform="translate(1040 0)">
        <circle cx="0" cy="396" r="120" fill="url(#rg-glow)" opacity="0.8" />
        <path d="M-30 780 L-22 560 L-34 552 L-20 520 L-17 452 L-34 436 L-26 372 Q-18 420 -8 430 H8 Q18 420 26 372 L34 436 L17 452 L20 520 L34 552 L22 560 L30 780 Z" fill="#12070b" />
        <path d="M-13 560 h5 v26 h-5 Z M7 600 h5 v24 h-5 Z M-6 480 h4 v18 h-4 Z" fill="#ff8a2b" opacity="0.8" />
        <svg x="-40" y="372" width="80" height="48" viewBox="0 0 300 180">
          <path d="M4 100 Q58 44 54 22 Q84 50 98 8 Q124 36 146 0 Q164 36 192 6 Q208 46 238 18 Q248 62 296 100 Q242 146 180 174 L150 178 L118 174 Q58 146 4 100 Z" fill="#ff6a14" />
          <path d="M34 97 Q88 46 150 46 Q212 46 266 97 Q212 146 150 146 Q88 146 34 97 Z" fill="#ffd45c" />
          <path d="M150 50 Q166 96 150 142 Q134 96 150 50 Z" fill="#170302" />
        </svg>
      </g>
      <path d="M900 800 L968 702 L1002 744 L1060 676 L1110 742 L1170 690 L1220 752 L1290 706 L1350 764 L1430 700 L1490 750 L1560 690 L1600 730 V900 H900 Z" fill="#1b0c10" />

      {/* Rolling hills with cosy burrows */}
      <path d="M0 640 Q150 560 330 618 Q520 676 700 640 Q830 620 960 720 V900 H0 Z" fill="url(#rg-hill-far)" />
      <path d="M520 650 Q700 640 820 700 Q940 750 1130 900 H420 Z" fill="#4a4a28" />
      <Burrow x={322} y={672} s={0.62} door="#c4902e" />
      <path d="M0 760 Q160 690 360 740 Q560 800 780 760 Q960 744 1190 900 H0 Z" fill="#40592a" />
      <Burrow x={470} y={756} s={0.86} door="#3f7a3a" />
      <path d="M420 900 Q470 850 470 812 M470 812 Q600 846 760 800 T1010 806" fill="none" stroke="#c9a873" strokeWidth="9" strokeLinecap="round" opacity="0.55" />

      {/* The company on its way */}
      <g fill="#160b10">
        {WALKERS.map((walker, i) => (
          <Walker key={i} x={690 + i * 34} y={762 + Math.abs(i - 3) * 3} {...walker} />
        ))}
      </g>

      {/* An old oak on the left */}
      <g fill="none" stroke="#2c1a12" strokeLinecap="round">
        {TREE.map(({ d, w }, i) => (
          <path key={i} d={d} strokeWidth={Math.max(1.4, w)} />
        ))}
      </g>
      {LEAVES.map((leaf, i) => (
        <circle key={i} cx={leaf.x} cy={leaf.y} r={leaf.r} fill={LEAF_TONES[leaf.tone]} opacity="0.93" />
      ))}
      <path d="M0 830 Q240 786 520 846 Q820 902 1120 846 Q1390 806 1600 850 V900 H0 Z" fill="url(#rg-ground)" />
      <g stroke="#3e5324" strokeWidth="3" strokeLinecap="round">
        {range(70, (i) => {
          const x = rnd('grass-x', i, 0, 760);
          const y = rnd('grass-y', i, 846, 898);
          return <path key={i} d={`M${x} ${y} q${rnd('grass-b', i, -6, 6)} -10 ${rnd('grass-c', i, -9, 9)} -20`} />;
        })}
      </g>
    </Scenery>
  );
}

const vine = 'M0 0 Q30 4 50 -2 M0 0 Q4 30 -2 50 M4 4 Q22 6 26 26 Q8 24 4 4 M30 2 Q42 6 46 18 Q34 16 30 2 M2 30 Q6 42 18 46 Q16 34 2 30';

/** Forest-green card back: a golden ring burning in the middle of a wreath of leaves. */
export function RingsCardBack() {
  return (
    <CardBackSvg>
      <defs>
        <radialGradient id="rgc-cloth" cx="0.5" cy="0.45" r="0.75">
          <stop offset="0" stopColor="#4a5f34" />
          <stop offset="0.6" stopColor="#26381d" />
          <stop offset="1" stopColor="#10190c" />
        </radialGradient>
        <pattern id="rgc-leaves" width="40" height="40" patternUnits="userSpaceOnUse" patternTransform="rotate(28)">
          <path d="M8 6 Q22 8 24 24 Q10 22 8 6 Z M8 6 L24 24 M30 26 Q38 28 38 38" fill="none" stroke="#c9d49a" strokeWidth="1" opacity="0.2" />
        </pattern>
        <linearGradient id="rgc-gold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fff3c0" />
          <stop offset="0.4" stopColor="#dda63a" />
          <stop offset="0.65" stopColor="#ffe59a" />
          <stop offset="1" stopColor="#8d5c14" />
        </linearGradient>
        <radialGradient id="rgc-fire" cx="0.5" cy="0.55">
          <stop offset="0" stopColor="#ffcf5c" />
          <stop offset="0.4" stopColor="#d9480f" />
          <stop offset="0.8" stopColor="#4a1108" />
          <stop offset="1" stopColor="#1d0605" />
        </radialGradient>
      </defs>
      <rect width="300" height="400" fill="url(#rgc-cloth)" />
      <rect width="300" height="400" fill="url(#rgc-leaves)" />
      <g fill="none" stroke="url(#rgc-gold)">
        <rect x="14" y="14" width="272" height="372" rx="14" strokeWidth="3.5" />
        <rect x="22" y="22" width="256" height="356" rx="9" strokeWidth="1.2" />
        <g strokeWidth="2.2" strokeLinecap="round">
          <Corners d={vine} inset={36} />
        </g>
      </g>
      <circle cx="150" cy="200" r="94" fill="url(#rgc-gold)" />
      <circle cx="150" cy="200" r="88" fill="url(#rgc-fire)" />
      {/* Flames licking the ring */}
      <path d="M92 236 Q82 200 104 176 Q104 194 114 198 Q110 158 142 130 Q140 158 158 166 Q164 148 158 134 Q194 160 188 198 Q198 192 198 178 Q218 206 206 238 Q190 272 150 274 Q108 272 92 236 Z" fill="#ff9a2b" opacity="0.6" />
      <path d="M112 240 Q106 214 124 198 Q126 212 134 212 Q134 184 154 168 Q154 190 168 198 Q176 194 176 184 Q194 210 184 238 Q172 260 150 260 Q124 260 112 240 Z" fill="#ffe07a" opacity="0.55" />
      <circle cx="150" cy="202" r="50" fill="none" stroke="#5a3208" strokeWidth="23" opacity="0.55" />
      <circle cx="150" cy="200" r="50" fill="none" stroke="url(#rgc-gold)" strokeWidth="20" />
      <circle cx="150" cy="200" r="59" fill="none" stroke="#fff6cf" strokeWidth="1.6" opacity="0.8" />
      <circle cx="150" cy="200" r="41" fill="none" stroke="#7a4b0f" strokeWidth="1.6" />
      <g fill="none" stroke="#c22f05" strokeWidth="2.2" strokeLinecap="round">
        {range(22, (i) => (
          <path key={i} transform={`rotate(${(i / 22) * 360} 150 200)`} d={['M147 146 q3 5 6 0 v8', 'M147 154 l4 -9 l3 7', 'M148 146 v9 q5 0 5 -5', 'M147 147 q8 2 2 8'][i % 4]} />
        ))}
      </g>
      <g fill="url(#rgc-gold)">
        <path d="M150 44 Q164 58 150 78 Q136 58 150 44 Z M132 56 Q146 58 146 76 Q130 74 132 56 Z M168 56 Q154 58 154 76 Q170 74 168 56 Z" />
        <path d="M150 356 Q164 342 150 322 Q136 342 150 356 Z M132 344 Q146 342 146 324 Q130 326 132 344 Z M168 344 Q154 342 154 324 Q170 326 168 344 Z" />
      </g>
    </CardBackSvg>
  );
}
