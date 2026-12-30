import { CardBackSvg, HEIGHT, range, rnd, Scenery, type Vars, WIDTH } from './kit';

/** Lit windows scattered over a building face. */
function Windows({ seed, x, y, cols, rows, dx, dy }: { seed: string; x: number; y: number; cols: number; rows: number; dx: number; dy: number }) {
  return (
    <g fill="#ffdf94">
      {range(cols * rows, (i) =>
        rnd(seed, i, 0, 1) > 0.34 ? (
          <rect
            key={i}
            className={i % 5 === 0 ? 'art-twinkle' : undefined}
            x={x + (i % cols) * dx}
            y={y + Math.floor(i / cols) * dy}
            width="5"
            height="8"
            style={{ '--d': `${-(i * 0.7) % 5}s` } as Vars}
          />
        ) : null,
      )}
    </g>
  );
}

const COAST = range(12, (i) => ({
  x: 14 + i * 62,
  w: rnd('coast-w', i, 36, 58),
  h: rnd('coast-h', i, 44, 118),
  y: 588 - Math.sin((i / 11) * Math.PI) * 26 + (i > 8 ? (i - 8) * 8 : 0),
}));

function Palm({ x, y, s, flip = 1 }: { x: number; y: number; s: number; flip?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s * flip} ${s})`} className="ag-palm">
      <path d="M-9 0 Q6 -110 26 -204 L38 -200 Q24 -104 14 0 Z" fill="#071c24" />
      <g fill="#0b2a33">
        {[-172, -142, -108, -66, -28, 8].map((angle) => (
          <path key={angle} transform={`translate(32 -204) rotate(${angle})`} d="M0 0 Q54 -36 116 14 Q92 6 84 18 Q74 4 62 14 Q52 0 40 10 Q24 -2 0 0 Z" />
        ))}
      </g>
    </g>
  );
}

function Yacht() {
  return (
    <g className="ag-yacht">
      <path d="M0 0 H258 Q246 34 214 40 H34 Q10 30 0 0 Z" fill="#f4ede0" />
      <path d="M8 16 H252 L247 24 H14 Z" fill="#12323c" />
      <path d="M34 0 L58 -26 H196 L212 0 Z" fill="#fffaf0" />
      <path d="M72 -26 L92 -46 H164 L178 -26 Z" fill="#e8dfcd" />
      <path d="M58 -18 H190 L195 -8 H50 Z M94 -40 H158 L164 -32 H86 Z" fill="#ffd27a" />
      <path d="M128 -46 V-84 M128 -76 H150" stroke="#f4ede0" strokeWidth="3" />
      <g fill="#ffe9b0">
        {range(12, (i) => (
          <circle key={i} cx={30 + i * 18} cy="-1" r="1.8" />
        ))}
      </g>
      <path d="M20 48 H238 M46 58 H214 M84 68 H180" stroke="#ffd27a" strokeWidth="3" strokeLinecap="round" opacity="0.4" />
    </g>
  );
}

function Helicopter() {
  return (
    <g className="ag-heli">
      <path className="ag-searchlight" d="M8 18 L-150 380 H60 Z" fill="url(#ag-beam)" />
      <path d="M-44 0 Q-40 -26 -4 -28 H22 Q40 -24 44 -10 L128 -16 V-6 L40 12 Q30 24 0 24 Q-40 22 -44 0 Z" fill="#071a21" />
      <path d="M-40 -2 Q-34 -20 -10 -21 V0 Z" fill="#6fb0b4" opacity="0.7" />
      <path d="M118 -38 L134 -36 V8 L124 6 Z M-36 34 H34 M-20 24 V34 M20 24 V34 M4 -28 V-40" stroke="#071a21" strokeWidth="4" fill="#071a21" strokeLinecap="round" />
      <ellipse className="ag-rotor" cx="4" cy="-41" rx="98" ry="4" fill="#0a2730" opacity="0.75" />
      <circle className="art-twinkle" cx="126" cy="-40" r="3.5" fill="#ff4b3a" />
    </g>
  );
}

/** The grand casino above the bay: a domed roof, twin towers, warm arches. */
function Casino() {
  return (
    <g transform="translate(1210 640)">
      <ellipse cx="0" cy="-60" rx="360" ry="190" fill="url(#ag-warm)" />
      <path d="M-250 0 V-128 H250 V0 Z" fill="url(#ag-stone)" />
      <path d="M-262 -128 H262 V-142 H-262 Z M-268 0 H268 V-12 H-268 Z" fill="#f6dfb4" />
      <path d="M-78 -142 V-186 H78 V-142 Z" fill="url(#ag-stone)" />
      <path d="M-88 -186 H88 V-196 H-88 Z" fill="#f6dfb4" />
      <path d="M-74 -196 Q-70 -272 0 -280 Q70 -272 74 -196 Z" fill="url(#ag-dome)" />
      <path d="M-40 -196 Q-38 -258 0 -280 Q38 -258 40 -196 M0 -280 V-196" fill="none" stroke="#d9b469" strokeWidth="2.5" />
      <path d="M-9 -280 H9 V-298 H-9 Z M0 -298 V-330" fill="#f6dfb4" stroke="#f6dfb4" strokeWidth="3" />
      <path className="md-flag" d="M0 -330 Q18 -338 34 -328 V-312 Q18 -320 0 -314 Z" fill="#c8323c" />
      {[-196, 196].map((x) => (
        <g key={x} transform={`translate(${x} 0)`}>
          <path d="M-36 -142 V-232 H36 V-142 Z" fill="url(#ag-stone)" />
          <path d="M-42 -232 H42 V-242 H-42 Z" fill="#f6dfb4" />
          <path d="M-34 -242 Q-30 -290 0 -308 Q30 -290 34 -242 Z" fill="url(#ag-dome)" />
          <path d="M0 -308 V-332" stroke="#f6dfb4" strokeWidth="3" />
          <path d="M-13 -156 V-198 Q0 -216 13 -198 V-156 Z" fill="#ffd27a" />
        </g>
      ))}
      <path d="M-26 -148 V-164 Q0 -188 26 -164 V-148 Z" fill="#ffd27a" />
      {range(9, (i) => {
        const x = -208 + i * 52;
        return i === 4 ? (
          <path key={i} d={`M${x - 24} 0 V-70 Q${x} -104 ${x + 24} -70 V0 Z`} fill="#fff0bd" />
        ) : (
          <g key={i}>
            <path d={`M${x - 15} -20 V-70 Q${x} -92 ${x + 15} -70 V-20 Z`} fill="#ffd27a" />
            <path d={`M${x} -84 V-20 M${x - 15} -50 H${x + 15}`} stroke="#b98a4a" strokeWidth="2" />
          </g>
        );
      })}
      <path d="M-24 0 L-60 74 H60 L24 0 Z" fill="#b2333c" />
      <path d="M-24 0 L-60 74 H-52 L-19 0 Z M24 0 L60 74 H52 L19 0 Z" fill="#e8bf62" />
    </g>
  );
}

/** Агент 007: a riviera bay at dusk, a casino, a yacht and a martini on the balustrade. */
export function AgentBackdrop() {
  return (
    <Scenery focus="right">
      <defs>
        <linearGradient id="ag-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#051a26" />
          <stop offset="0.3" stopColor="#0f4653" />
          <stop offset="0.5" stopColor="#4d8078" />
          <stop offset="0.62" stopColor="#dca66c" />
          <stop offset="0.7" stopColor="#f3a05c" />
        </linearGradient>
        <linearGradient id="ag-sea" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#c98f62" />
          <stop offset="0.16" stopColor="#3f7b78" />
          <stop offset="0.6" stopColor="#0c3a46" />
          <stop offset="1" stopColor="#052029" />
        </linearGradient>
        <linearGradient id="ag-stone" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#c99f6c" />
          <stop offset="1" stopColor="#eac68b" />
        </linearGradient>
        <linearGradient id="ag-dome" x1="0" x2="1">
          <stop offset="0" stopColor="#1d5a5c" />
          <stop offset="0.4" stopColor="#4d9a91" />
          <stop offset="1" stopColor="#113c42" />
        </linearGradient>
        <radialGradient id="ag-warm">
          <stop offset="0" stopColor="#ffd98a" stopOpacity="0.6" />
          <stop offset="1" stopColor="#ffb45c" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="ag-beam" gradientUnits="userSpaceOnUse" x1="8" y1="18" x2="-46" y2="380">
          <stop offset="0" stopColor="#fff6d6" stopOpacity="0.7" />
          <stop offset="1" stopColor="#fff6d6" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="ag-marble" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f3e6cf" />
          <stop offset="1" stopColor="#a08d76" />
        </linearGradient>
        <linearGradient id="ag-post" x1="0" x2="1">
          <stop offset="0" stopColor="#7d6d5c" />
          <stop offset="0.4" stopColor="#e9d8bd" />
          <stop offset="1" stopColor="#65574a" />
        </linearGradient>
        <linearGradient id="ag-drink" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f6ffd9" stopOpacity="0.85" />
          <stop offset="1" stopColor="#c2dc8a" stopOpacity="0.6" />
        </linearGradient>
      </defs>
      <rect width={WIDTH} height={HEIGHT} fill="url(#ag-sky)" />
      <g fill="#fff5dc">
        {range(60, (i) => (
          <circle key={i} className="art-twinkle" cx={rnd('ag-star', i, 0, WIDTH)} cy={rnd('ag-star-y', i, 6, 280)} r={rnd('ag-star-r', i, 0.7, 2)} style={{ '--d': `${-(i * 0.43) % 5}s` } as Vars} />
        ))}
      </g>
      <g className="hw-cloud is-slow" fill="#e9a878" opacity="0.5">
        <path d="M120 420 Q260 398 380 414 Q520 396 640 418 Q420 436 120 420 Z M760 470 Q900 450 1040 466 Q1140 456 1220 472 Q1000 490 760 470 Z M420 500 Q520 486 640 498 Q540 510 420 500 Z" />
      </g>

      {/* The far cape */}
      <path d="M500 610 Q640 556 780 574 Q900 520 1040 548 Q1200 496 1360 530 Q1500 500 1600 520 V640 H500 Z" fill="#3c6b6a" />
      <rect y="606" width={WIDTH} height="294" fill="url(#ag-sea)" />
      <g stroke="#ffd9a0" strokeWidth="3" strokeLinecap="round" opacity="0.5">
        {range(46, (i) => {
          const x = rnd('glint', i, 420, 1080);
          const y = 618 + (i / 46) ** 1.3 * 170;
          return <path key={i} className={i % 3 === 0 ? 'art-twinkle' : undefined} d={`M${x} ${y} h${rnd('glint-w', i, 14, 60)}`} style={{ '--d': `${-(i * 0.6) % 5}s` } as Vars} />;
        })}
      </g>

      {/* Cliffs with a town that lights up */}
      <path d="M0 340 Q80 330 130 384 Q200 400 250 464 Q340 480 420 536 Q560 560 720 620 L700 640 H0 Z" fill="#1b4a4e" />
      <path d="M0 440 Q90 440 150 486 Q260 500 340 556 Q520 580 760 636 V650 H0 Z" fill="#123a41" />
      {COAST.map((b, i) => (
        <g key={i}>
          <rect x={b.x} y={b.y - b.h} width={b.w} height={b.h + 60} fill={i % 2 ? '#2c5c5e' : '#22504f'} />
          <rect x={b.x - 3} y={b.y - b.h - 5} width={b.w + 6} height="6" fill="#4b7f78" />
          <Windows seed={`coast-${i}`} x={b.x + 6} y={b.y - b.h + 9} cols={Math.floor((b.w - 6) / 11)} rows={Math.floor(b.h / 17)} dx={11} dy={17} />
        </g>
      ))}
      <path d="M0 640 Q300 622 540 640 Q680 640 790 652 Q560 672 300 664 Q120 670 0 660 Z" fill="#0b2c34" />
      <g fill="#ffd27a" opacity="0.9">
        {range(24, (i) => (
          <circle key={i} cx={20 + i * 31} cy={640 + Math.sin(i * 0.8) * 4} r="2.6" />
        ))}
      </g>

      <g transform="translate(590 708)">
        <Yacht />
      </g>
      <g transform="translate(1040 200)">
        <Helicopter />
      </g>

      {/* The casino on its rock */}
      <path d="M850 900 Q872 742 940 676 Q960 640 1010 636 H1600 V900 Z" fill="#0d3038" />
      <path d="M940 676 Q960 640 1010 636 H1600 V652 Q1200 654 940 676 Z" fill="#2c5b55" />
      <Casino />
      <Palm x={930} y={690} s={0.8} flip={-1} />
      <Palm x={1500} y={690} s={1.05} />
      <Palm x={1560} y={712} s={0.8} flip={-1} />

      {/* Terrace: balustrade, a glass, chips */}
      <rect y="862" width={WIDTH} height="38" fill="#4a4038" />
      {range(33, (i) => (
        <path key={i} transform={`translate(${i * 50} 0)`} d="M8 862 V854 H14 Q10 834 14 824 Q4 812 16 798 H34 Q46 812 36 824 Q40 834 36 854 H42 V862 Z" fill="url(#ag-post)" />
      ))}
      <rect y="776" width={WIDTH} height="22" fill="url(#ag-marble)" />
      <rect y="798" width={WIDTH} height="4" fill="rgba(0,0,0,0.35)" />
      <g transform="translate(182 776)">
        <ellipse cx="0" cy="-2" rx="36" ry="5" fill="#fff" opacity="0.5" />
        <path d="M-3 -4 V-92 H3 V-4 Z" fill="#dff3ef" opacity="0.8" />
        <path d="M-62 -166 H62 L0 -88 Z" fill="#dff3ef" opacity="0.26" />
        <path d="M-50 -150 H50 L0 -90 Z" fill="url(#ag-drink)" />
        <path d="M-62 -166 H62 L0 -88 Z" fill="none" stroke="#f2fffb" strokeWidth="2.5" opacity="0.9" />
        <path d="M-32 -186 L26 -118" stroke="#e8c26a" strokeWidth="3" strokeLinecap="round" />
        <ellipse cx="4" cy="-142" rx="12" ry="9" transform="rotate(48 4 -142)" fill="#6f8b2c" />
        <circle cx="11" cy="-135" r="3.4" fill="#c8323c" />
        <path d="M-46 -160 L-14 -118" stroke="#fff" strokeWidth="3" strokeLinecap="round" opacity="0.7" />
      </g>
      <g transform="translate(288 776)">
        {['#b2333c', '#0f4a52', '#1a1a1e', '#b2333c'].map((fill, i) => (
          <g key={i} transform={`translate(${(i % 2) * 3} ${-i * 11})`}>
            <path d="M-28 -11 V-4 A28 7 0 0 0 28 -4 V-11 Z" fill={fill} />
            <path d="M-17 -5 v7 M0 -4 v7 M17 -5 v7" stroke="#f8edd2" strokeWidth="7" />
            <ellipse cy="-11" rx="28" ry="7" fill={fill} stroke="#f8edd2" strokeWidth="1.5" />
          </g>
        ))}
      </g>
    </Scenery>
  );
}

const SUITS = [
  { x: 48, y: 54, d: 'M0 -14 Q16 -2 14 6 Q10 14 2 8 L5 16 H-5 L-2 8 Q-10 14 -14 6 Q-16 -2 0 -14 Z' },
  { x: 252, y: 54, d: 'M0 14 Q-18 0 -14 -9 Q-7 -18 0 -7 Q7 -18 14 -9 Q18 0 0 14 Z' },
  { x: 48, y: 346, d: 'M0 -15 L12 0 L0 15 L-12 0 Z' },
  { x: 252, y: 346, d: 'M-6 -2 A7 7 0 1 1 6 -2 A7 7 0 1 1 2 8 L5 16 H-5 L-2 8 A7 7 0 1 1 -6 -2 Z' },
];

/** Black lacquer card back: golden deco fans, card suits, a martini. */
export function AgentCardBack() {
  return (
    <CardBackSvg>
      <defs>
        <radialGradient id="agc-lacquer" cx="0.5" cy="0.45" r="0.8">
          <stop offset="0" stopColor="#1d4a52" />
          <stop offset="0.55" stopColor="#0c242b" />
          <stop offset="1" stopColor="#04090c" />
        </radialGradient>
        <linearGradient id="agc-gold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fff0c2" />
          <stop offset="0.45" stopColor="#d3a54c" />
          <stop offset="0.7" stopColor="#f7dd9a" />
          <stop offset="1" stopColor="#8a6322" />
        </linearGradient>
        <pattern id="agc-fans" width="50" height="25" patternUnits="userSpaceOnUse">
          <g fill="none" stroke="#e2bd6e" strokeWidth="1.1" opacity="0.34">
            {[25, 18, 11].map((r) => (
              <path key={r} d={`M${25 - r} 25 A${r} ${r} 0 0 1 ${25 + r} 25 M${-r} 12.5 A${r} ${r} 0 0 1 ${r} 12.5 M${50 - r} 12.5 A${r} ${r} 0 0 1 ${50 + r} 12.5`} />
            ))}
          </g>
        </pattern>
      </defs>
      <rect width="300" height="400" fill="url(#agc-lacquer)" />
      <rect width="300" height="400" fill="url(#agc-fans)" />
      <g fill="none" stroke="url(#agc-gold)">
        <rect x="14" y="14" width="272" height="372" rx="6" strokeWidth="3.5" />
        <path d="M22 84 V22 H84 M216 22 H278 V84 M278 316 V378 H216 M84 378 H22 V316" strokeWidth="2" />
        <path d="M30 76 V30 H76 M224 30 H270 V76 M270 324 V370 H224 M76 370 H30 V324" strokeWidth="1.2" />
      </g>
      {SUITS.map((suit) => (
        <g key={suit.d} transform={`translate(${suit.x} ${suit.y})`}>
          <circle r="25" fill="#081a20" />
          <path d={suit.d} fill="url(#agc-gold)" />
        </g>
      ))}
      <g stroke="url(#agc-gold)" strokeWidth="2.4">
        {range(48, (i) => (
          <path key={i} transform={`rotate(${i * 7.5} 150 200)`} d={`M150 ${i % 2 ? 84 : 72} V106`} />
        ))}
      </g>
      <circle cx="150" cy="200" r="96" fill="#071519" stroke="url(#agc-gold)" strokeWidth="4" />
      <circle cx="150" cy="200" r="87" fill="none" stroke="url(#agc-gold)" strokeWidth="1.4" />
      <g transform="translate(150 262)">
        <path d="M-58 -112 H58 L0 -36 Z" fill="#dff3ef" opacity="0.16" />
        <path d="M-46 -96 H46 L0 -36 Z" fill="#cfe59a" opacity="0.75" />
        <path d="M-58 -112 H58 L0 -36 Z M0 -36 V8 M-30 10 H30" fill="none" stroke="url(#agc-gold)" strokeWidth="4.5" strokeLinejoin="round" strokeLinecap="round" />
        <path d="M-34 -130 L26 -66" stroke="url(#agc-gold)" strokeWidth="3" strokeLinecap="round" />
        <ellipse cx="4" cy="-90" rx="12" ry="9" transform="rotate(47 4 -90)" fill="#6f8b2c" />
        <circle cx="11" cy="-83" r="3.4" fill="#d8404a" />
      </g>
    </CardBackSvg>
  );
}
