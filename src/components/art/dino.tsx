import { CardBackSvg, Corners, range, rnd, Scenery, type Vars } from './kit';

/**
 * A tyrannosaur looking to the right. The jaw hinge is at (0, 0), the bite is around (110, 4),
 * and the neck runs away to the left.
 */
export function Rex({ id, neck = 620 }: { id: string; neck?: number }) {
  return (
    <g className="dn-rex">
      <defs>
        <linearGradient id={`${id}-skin`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#5f7433" />
          <stop offset="0.6" stopColor="#7f8a45" />
          <stop offset="1" stopColor="#c0b377" />
        </linearGradient>
      </defs>
      <path d={`M-50 -84 C-120 -92 -170 -84 ${-neck} -150 V150 C-260 108 -140 84 -24 36 Z`} fill={`url(#${id}-skin)`} />
      {range(Math.floor(neck / 62), (i) => (
        <path key={i} d={`M${-92 - i * 58} ${-86 - i * 5} q22 ${30 + i * 5} 2 ${62 + i * 9} q-22 ${-26 - i * 4} -26 ${-61 - i * 8} Z`} fill="#33441c" opacity="0.7" />
      ))}
      <path d="M-14 -6 L70 -44 L96 6 L70 52 L-14 26 Z" fill="#6e1722" />
      <g className="dn-jaw-low">
        <path d="M14 26 C50 10 96 14 122 20 C110 32 60 38 14 34 Z" fill="#d9596a" />
        <path d="M40 24 L46 6 L54 24 L62 8 L70 25 L78 8 L86 25 L94 7 L102 24 L110 6 L118 23 L128 4 L138 22 Z" fill="#fffbe8" />
        <path d="M-34 -4 L6 14 C44 26 100 26 150 18 C164 24 160 44 142 48 C92 62 20 56 -40 38 Z" fill={`url(#${id}-skin)`} />
        <path d="M-4 40 C40 52 96 52 140 42" fill="none" stroke="#33441c" strokeWidth="3" opacity="0.5" />
      </g>
      <g className="dn-jaw-up">
        <path d="M40 0 L50 24 L60 -2 L70 26 L80 -5 L91 25 L101 -8 L112 22 L122 -10 L133 18 L143 -12 L153 14 L164 -14 Z" fill="#fffbe8" />
        <path d="M-78 -54 C-60 -92 -22 -106 14 -100 C28 -110 50 -106 58 -90 C92 -88 140 -84 166 -64 C184 -50 184 -28 174 -10 C160 -2 146 -10 124 -6 C92 0 66 6 40 6 L2 14 C-30 22 -66 6 -80 -10 Z" fill={`url(#${id}-skin)`} />
        <path d="M-60 -70 q18 20 6 42 q-18 -14 -16 -36 Z M-26 -94 q14 18 6 36 q-16 -12 -16 -32 Z M80 -88 q8 12 2 22 q-12 -8 -12 -22 Z M112 -84 q8 12 2 20 q-12 -8 -12 -20 Z" fill="#33441c" opacity="0.7" />
        <path d="M8 -92 C24 -104 48 -100 56 -84 L48 -74 C36 -84 22 -86 10 -82 Z" fill="#33441c" />
        <ellipse cx="32" cy="-68" rx="14" ry="11" fill="#ffc93c" />
        <ellipse cx="35" cy="-68" rx="3.4" ry="10" fill="#1a1408" />
        <path d="M14 -76 Q32 -86 50 -72" fill="none" stroke="#33441c" strokeWidth="5" strokeLinecap="round" />
        <path d="M158 -58 q10 0 12 9 q-10 2 -12 -9 Z" fill="#1a1408" />
      </g>
    </g>
  );
}

const FERN = range(9, (i) => {
  const t = (i + 1) / 10;
  const x = 150 * t;
  const y = -120 * t + 90 * t * t;
  const s = 46 * (1 - t * 0.75);
  return `M${x} ${y} q${-s * 0.1} ${-s * 0.7} ${-s * 0.5} ${-s} q${s * 0.75} ${s * 0.1} ${s * 0.7} ${s * 0.94} Z M${x} ${y} q${s * 0.2} ${s * 0.6} ${s * 0.05} ${s} q${s * 0.6} ${-s * 0.4} ${s * 0.3} ${-s * 0.94} Z`;
}).join(' ');

/** A bush of fern leaves growing from (0, 0). */
function Fern({ x, y, size, color, seed }: { x: number; y: number; size: number; color: string; seed: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${size})`}>
      <g className="dn-fern" style={{ '--d': `${-rnd(seed, 0, 0, 5)}s` } as Vars}>
        {range(8, (i) => {
          const left = i % 2 === 0;
          return (
            <g key={i} transform={`scale(${left ? -1 : 1} 1) rotate(${-46 + i * 11 + rnd(seed, i + 1, -6, 6)}) scale(${rnd(seed, i + 20, 0.8, 1.15)})`}>
              <path d="M0 0 Q75 -90 158 -34" fill="none" stroke={color} strokeWidth="5" />
              <path d={FERN} fill={color} />
            </g>
          );
        })}
      </g>
    </g>
  );
}

function Brachiosaurus({ x, y, size, color }: { x: number; y: number; size: number; color: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${size})`} fill={color}>
      <g className="dn-graze">
        <path d="M70 -96 C96 -150 104 -230 116 -286 C120 -306 142 -314 158 -304 C174 -300 182 -290 176 -282 C160 -274 146 -276 140 -268 C134 -200 130 -120 96 -62 Z" />
      </g>
      <path d="M-210 -14 C-160 -22 -130 -66 -92 -100 C-50 -132 40 -132 84 -98 C108 -78 104 -52 92 -40 L96 0 H68 L62 -34 C30 -28 -8 -28 -34 -34 L-38 0 H-66 L-70 -46 C-120 -14 -160 -2 -210 -14 Z" />
      <path d="M36 -36 L34 0 H12 L14 -36 Z M-84 -40 L-92 0 H-112 L-104 -50 Z" opacity="0.75" />
    </g>
  );
}

function Torch({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <circle r="86" fill="url(#dn-fire)" className="dn-glow" />
      <path d="M-8 6 H8 L5 52 H-5 Z" fill="#3a2412" />
      <path className="dn-flame" d="M0 -46 C16 -24 20 -10 14 4 C8 14 -8 14 -14 4 C-20 -10 -8 -18 0 -46 Z" fill="#ff9a2e" />
      <path className="dn-flame" d="M0 -22 C8 -10 9 -2 6 4 C3 9 -3 9 -6 4 C-9 -2 -4 -8 0 -22 Z" fill="#ffe9a0" />
    </g>
  );
}

/** The huge wooden gate: posts at x = ±150, standing on y = 0. */
export function ParkGate({ open = false }: { open?: boolean }) {
  return (
    <g>
      {!open && (
        <g>
          <path d="M-130 0 V-236 H130 V0 Z" fill="#5d3c1f" />
          {range(9, (i) => (
            <path key={i} d={`M${-116 + i * 29} 0 V-236`} stroke="#3a2412" strokeWidth="4" />
          ))}
          <path d="M-130 -60 H130 M-130 -170 H130" stroke="#7d5630" strokeWidth="14" />
          <path d="M0 0 V-236" stroke="#22140a" strokeWidth="7" />
          <path d="M-46 -116 H46" stroke="#a9762f" strokeWidth="13" strokeLinecap="round" />
        </g>
      )}
      {[-1, 1].map((side) => (
        <g key={side} transform={`scale(${side} 1)`}>
          <path d="M126 4 L132 -300 H186 L200 4 Z" fill="#6f4a28" />
          <path d="M160 -300 H186 L200 4 H172 Z" fill="#4a2f17" />
          <path d="M126 -70 H198 M129 -190 H192" stroke="#3a2412" strokeWidth="8" />
          <path d="M122 -300 H196 L186 -324 H132 Z" fill="#8a6136" />
        </g>
      ))}
      <path d="M-216 -324 H216 L200 -366 H-200 Z" fill="#6f4a28" stroke="#3a2412" strokeWidth="5" />
      {/* A row of claw marks instead of a name */}
      {[-90, 0, 90].map((x) => (
        <path key={x} d={`M${x - 22} -358 l9 26 l5 -26 Z M${x - 5} -360 l5 32 l6 -32 Z M${x + 12} -358 l0 26 l11 -26 Z`} fill="#e9b45a" />
      ))}
    </g>
  );
}

/** A misty valley at dawn: long necks above the trees, a waterfall, the great gate and somebody behind the fence. */
export function DinoBackdrop() {
  return (
    <Scenery focus="center">
      <defs>
        <linearGradient id="dn-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#12393c" />
          <stop offset="0.3" stopColor="#3f7a68" />
          <stop offset="0.55" stopColor="#c9c084" />
          <stop offset="0.7" stopColor="#ffd58a" />
        </linearGradient>
        <linearGradient id="dn-fall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f3fff6" />
          <stop offset="1" stopColor="#bfe3d2" stopOpacity="0.75" />
        </linearGradient>
        <linearGradient id="dn-mist" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f6eec4" stopOpacity="0" />
          <stop offset="0.6" stopColor="#f1ecc6" stopOpacity="0.6" />
          <stop offset="1" stopColor="#f1ecc6" stopOpacity="0" />
        </linearGradient>
        <radialGradient id="dn-fire">
          <stop offset="0" stopColor="#ffc35a" stopOpacity="0.8" />
          <stop offset="1" stopColor="#ff9a2e" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="dn-road" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#a9804a" />
          <stop offset="1" stopColor="#5a3a1c" />
        </linearGradient>
      </defs>
      <rect width="1600" height="900" fill="url(#dn-sky)" />
      <circle cx="560" cy="430" r="46" fill="#fff6cf" />
      <circle cx="560" cy="430" r="170" fill="url(#dn-fire)" opacity="0.6" />

      <g className="dn-flyers" fill="#1f4a44">
        <path d="M0 0 C24 -26 54 -30 84 -22 L70 -10 L92 -14 L126 -8 L98 -4 C104 6 128 10 150 26 C116 20 92 22 78 10 C60 2 26 -6 0 0 Z" transform="translate(690 170) scale(0.9)" />
        <path d="M0 0 C24 -26 54 -30 84 -22 L70 -10 L92 -14 L126 -8 L98 -4 C104 6 128 10 150 26 C116 20 92 22 78 10 C60 2 26 -6 0 0 Z" transform="translate(860 110) scale(0.55)" />
      </g>

      {/* Mountains with a waterfall */}
      <path d="M0 470 L90 330 L170 390 L270 250 L400 420 L520 360 L640 480 L760 420 L880 490 L1010 330 L1090 210 L1170 160 L1260 190 L1330 260 L1450 230 L1600 380 V700 H0 Z" fill="#7da287" />
      <path d="M1010 330 L1090 210 L1170 160 L1260 190 L1330 260 L1450 230 L1600 380 V700 H960 Z" fill="#4f7f6c" />
      <path d="M1090 210 L1130 420 L1080 640 H1040 L1060 420 Z M1260 190 L1236 420 L1290 640 H1340 L1300 430 Z" fill="#3c6858" />
      <path d="M1150 268 C1170 260 1196 260 1212 270 L1222 640 H1140 Z" fill="url(#dn-fall)" />
      <g stroke="#fff" strokeWidth="5" strokeLinecap="round" strokeDasharray="30 46" opacity="0.8">
        {[1160, 1176, 1190, 1204].map((x, i) => (
          <path key={x} className="dn-water" d={`M${x} 276 V636`} style={{ '--d': `${-i * 0.37}s` } as Vars} />
        ))}
      </g>
      <rect y="380" width="1600" height="250" fill="url(#dn-mist)" />

      <Brachiosaurus x={300} y={646} size={1.25} color="#2f6254" />
      <Brachiosaurus x={520} y={620} size={0.72} color="#578673" />

      {/* Tree line */}
      <path d={`M0 700 V590 ${range(27, (i) => `q30 ${-rnd('dn-tree', i, 26, 84)} 60 0`).join(' ')} V700 Z`} fill="#24584a" />
      <rect y="560" width="1600" height="150" fill="url(#dn-mist)" opacity="0.7" />
      <path d={`M0 760 V662 ${range(21, (i) => `q40 ${-rnd('dn-bush', i, 20, 66)} 80 0`).join(' ')} V760 Z`} fill="#17443a" />

      {/* Gate and road */}
      <g transform="translate(800 724) scale(1.02)">
        <ParkGate />
      </g>
      <Torch x={634} y={352} />
      <Torch x={966} y={352} />
      <path d="M0 720 C400 700 1200 700 1600 720 V900 H0 Z" fill="#27502f" />
      <path d="M690 718 H910 C960 780 1060 840 1130 900 H470 C540 840 640 780 690 718 Z" fill="url(#dn-road)" />
      <path d="M744 722 C720 780 660 850 610 900 M856 722 C880 780 940 850 990 900" fill="none" stroke="#3f2812" strokeWidth="16" strokeDasharray="12 9" opacity="0.6" />

      {/* Three-toed prints filled with water */}
      {[[560, 846, 1], [520, 780, 0.6]].map(([x, y, s]) => (
        <path key={x} transform={`translate(${x} ${y}) scale(${s})`} d="M0 22 C-14 14 -16 2 -10 -6 L-34 -22 L-6 -16 L0 -40 L8 -16 L36 -22 L12 -6 C18 2 14 14 0 22 Z" fill="#12302a" opacity="0.8" />
      ))}

      {/* Somebody is watching from behind the fence */}
      <g transform="translate(1440 560) scale(-1.12 1.12)" className="dn-peek">
        <Rex id="dn-back" neck={420} />
      </g>
      <Fern x={1250} y={800} size={0.95} color="#1c5a38" seed="dn-f1" />
      <Fern x={1590} y={800} size={1.2} color="#15492f" seed="dn-f2" />
      <g stroke="#cfd6c4" strokeWidth="4" fill="none">
        {[590, 640, 690, 740, 790].map((y) => (
          <path key={y} d={`M1160 ${y} Q1270 ${y + 9} 1380 ${y} T1600 ${y}`} />
        ))}
      </g>
      {[1160, 1380, 1596].map((x) => (
        <g key={x}>
          <rect x={x - 10} y="556" width="20" height="282" rx="4" fill="#4a5a52" />
          <rect x={x - 10} y="556" width="7" height="282" rx="3" fill="#7d8f80" />
          {[590, 640, 690, 740, 790].map((y) => (
            <rect key={y} x={x - 15} y={y - 6} width="30" height="12" rx="4" fill="#e9b45a" />
          ))}
          <circle className="dn-lamp" cx={x} cy="548" r="10" fill="#ff5a3c" />
        </g>
      ))}
      <path className="dn-spark" d="M1236 640 l16 -14 -4 16 18 -6 -20 22 4 -14 -16 6 Z" fill="#dff6ff" />
      <path className="dn-spark" d="M1480 692 l16 -14 -4 16 18 -6 -20 22 4 -14 -16 6 Z" fill="#dff6ff" style={{ '--d': '-1.3s' } as Vars} />
      <g transform="translate(1270 700)">
        <path d="M-40 -34 H40 V34 H-40 Z" fill="#ffd23f" stroke="#2a2410" strokeWidth="5" />
        <path d="M8 -26 L-18 6 H-2 L-10 28 L18 -6 H2 Z" fill="#2a2410" />
      </g>

      <Fern x={60} y={890} size={1.65} color="#1a5434" seed="dn-f3" />
      <Fern x={290} y={920} size={1.15} color="#2a6f3f" seed="dn-f4" />
      <Fern x={1360} y={930} size={1.2} color="#2a6f3f" seed="dn-f5" />
      <Fern x={1560} y={940} size={1.6} color="#1a5434" seed="dn-f6" />
      {/* A nest */}
      <g transform="translate(408 856)">
        <path d="M-70 8 C-60 40 60 40 70 8 C40 22 -40 22 -70 8 Z" fill="#6b4a22" />
        <path d="M-40 14 C-46 -24 -26 -44 -16 -44 C-4 -44 14 -22 8 14 Z" fill="#f0e2b6" />
        <path d="M0 16 C-4 -20 14 -38 26 -38 C38 -38 52 -16 44 16 Z" fill="#dcc88e" />
        <path d="M-32 -14 l8 8 8 -9 8 9 10 -8" fill="none" stroke="#7d6630" strokeWidth="3" />
        <circle cx="22" cy="-14" r="4" fill="#a98f50" />
        <circle cx="34" cy="0" r="5" fill="#a98f50" />
        <path d="M-74 4 C-40 20 40 20 74 4 M-66 16 C-30 30 30 30 66 16" stroke="#94692f" strokeWidth="6" fill="none" strokeLinecap="round" />
      </g>
    </Scenery>
  );
}

export function DinoCardBack() {
  return (
    <CardBackSvg>
      <defs>
        <radialGradient id="dnc-bg">
          <stop offset="0" stopColor="#2f7350" />
          <stop offset="0.7" stopColor="#154232" />
          <stop offset="1" stopColor="#0a2620" />
        </radialGradient>
        <radialGradient id="dnc-amber" cx="0.38" cy="0.3" r="0.8">
          <stop offset="0" stopColor="#ffe9a0" />
          <stop offset="0.4" stopColor="#f5a82c" />
          <stop offset="1" stopColor="#8a3f06" />
        </radialGradient>
      </defs>
      <rect width="300" height="400" fill="url(#dnc-bg)" />
      {[0, 180].map((turn) => (
        <g key={turn} transform={`rotate(${turn} 150 200)`} opacity="0.5">
          {[-58, -26, 8].map((lean, i) => (
            <g key={lean} transform={`translate(${36 + i * 14} 386) rotate(${lean}) scale(0.92)`}>
              <path d="M0 0 Q75 -90 158 -34" fill="none" stroke="#4f9a5a" strokeWidth="4" />
              <path d={FERN} fill="#4f9a5a" />
            </g>
          ))}
        </g>
      ))}
      <g transform="translate(150 200)">
        <path d="M-60 -66 C-30 -100 40 -98 66 -62 C92 -28 88 40 60 72 C30 102 -36 100 -66 66 C-94 30 -90 -32 -60 -66 Z" fill="url(#dnc-amber)" stroke="#ffd98a" strokeWidth="4" />
        <path d="M-48 -52 C-24 -78 12 -80 30 -70 C4 -66 -22 -52 -40 -26 Z" fill="#fff" opacity="0.5" />
        <circle cx="48" cy="38" r="6" fill="#fff3c4" opacity="0.5" />
        <circle cx="-52" cy="34" r="4" fill="#fff3c4" opacity="0.5" />
        {/* The mosquito */}
        <g fill="none" stroke="#3a1804" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
          <path d="M-8 -10 L-36 -26 L-50 -4 M-8 -2 L-38 2 L-52 30 M-6 6 L-28 28 L-34 58 M8 -10 L36 -26 L50 -4 M8 -2 L38 2 L52 30 M6 6 L28 28 L34 58" />
          <path d="M0 -30 V-62 M-4 -32 L-18 -54 M4 -32 L18 -54" />
        </g>
        <path d="M-6 -8 C-34 0 -40 34 -28 52 C-12 40 -4 14 -2 -4 Z M6 -8 C34 0 40 34 28 52 C12 40 4 14 2 -4 Z" fill="#fff3c4" opacity="0.6" stroke="#3a1804" strokeWidth="1.5" />
        <ellipse cy="26" rx="8" ry="32" fill="#3a1804" />
        <path d="M-7 14 H7 M-8 26 H8 M-7 38 H7" stroke="#a5581a" strokeWidth="3" />
        <ellipse cy="-12" rx="11" ry="14" fill="#3a1804" />
        <circle cy="-30" r="8" fill="#3a1804" />
      </g>
      <g fill="none" stroke="#e9b45a" strokeWidth="3" strokeLinecap="round">
        <rect x="16" y="16" width="268" height="368" rx="16" opacity="0.85" />
        <Corners d="M0 46 L4 14 L0 0 L14 4 L46 0 M10 34 L18 18 L34 10" />
      </g>
    </CardBackSvg>
  );
}
