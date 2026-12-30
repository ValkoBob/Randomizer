import { CardBackSvg, Corners, range, rnd, Scenery } from './kit';

const BIRDS = [[560, 190, 1], [610, 170, 0.8], [650, 205, 0.7], [1010, 150, 0.8], [1050, 172, 0.6]];

/** Round-topped trees in clumps, as on an old hand-coloured map. */
function Grove({ seed, x, y, n, w, dark = false }: { seed: string; x: number; y: number; n: number; w: number; dark?: boolean }) {
  return (
    <g>
      {range(n, (i) => {
        const tx = x + (i / n) * w + rnd(`${seed}-x`, i, -8, 8);
        const ty = y + rnd(`${seed}-y`, i, -8, 10);
        const r = rnd(`${seed}-r`, i, 13, 22);
        return (
          <g key={i}>
            <path d={`M${tx} ${ty + 10} v-${r}`} stroke="#6b4a26" strokeWidth="4" />
            <ellipse cx={tx} cy={ty - r} rx={r * 0.86} ry={r * 1.12} fill={dark ? '#6d8447' : '#8da35c'} stroke="#56652f" strokeWidth="1.4" />
            <path d={`M${tx - r * 0.5} ${ty - r * 1.2} q${r * 0.3} -${r * 0.6} ${r * 0.8} -${r * 0.5}`} stroke="#c3cf8d" strokeWidth="2.4" fill="none" strokeLinecap="round" />
          </g>
        );
      })}
    </g>
  );
}

const crenels = (x: number, y: number, w: number, size = 12) =>
  range(Math.max(2, Math.round(w / (size * 1.8))), (i, n = Math.max(2, Math.round(w / (size * 1.8)))) => {
    const cx = x + (i * (w - size)) / (n - 1);
    return `M${cx.toFixed(1)} ${y + 1} v-${size} h${size} v${size} Z`;
  }).join(' ');

function Keep({ x, y, w, h, roof, flag }: { x: number; y: number; w: number; h: number; roof?: string; flag?: string }) {
  const cx = x + w / 2;
  return (
    <g stroke="#6b5232" strokeWidth="1.6">
      <rect x={x} y={y - h} width={w} height={h} fill="url(#md-wall)" />
      <path d={`M${x - 6} ${y - h} h${w + 12} v14 h-${w + 12} Z`} fill="#dcc79c" />
      {roof ? (
        <path d={`M${x - 9} ${y - h} L${cx} ${y - h - w * 1.5} L${x + w + 9} ${y - h} Z`} fill={roof} />
      ) : (
        <path d={crenels(x - 6, y - h, w + 12)} fill="#dcc79c" />
      )}
      {flag && (
        <g>
          <path d={`M${cx} ${y - h - w * (roof ? 1.5 : 0.1)} v-34`} />
          <path className="md-flag" d={`M${cx} ${y - h - w * (roof ? 1.5 : 0.1) - 34} q14 -5 24 2 q10 6 22 1 l-9 9 l9 9 q-12 5 -22 -1 q-10 -6 -24 -1 Z`} fill={flag} />
        </g>
      )}
      <path d={`M${cx - 4} ${y - h + 46} v-12 q4 -8 8 0 v12 Z ${h > 130 ? `M${cx - 4} ${y - h + 90} v-12 q4 -8 8 0 v12 Z` : ''}`} fill="#5a4222" stroke="none" />
      <path d={`M${x + 5} ${y - h + 28} h10 M${x + w - 16} ${y - h + 62} h11 M${x + 6} ${y - h + 84} h9`} stroke="#a08558" />
    </g>
  );
}

function Tent({ x, y, s, a, b }: { x: number; y: number; s: number; a: string; b: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} stroke="#6b4320" strokeWidth="1.4">
      <ellipse cy="2" rx="68" ry="7" fill="#5a4a20" opacity="0.28" stroke="none" />
      <path d="M-56 0 L-62 -56 H62 L56 0 Z" fill={b} />
      <path d="M-56 0 L-62 -56 H-38 L-34 0 Z M-12 0 L-13 -56 H13 L12 0 Z M34 0 L38 -56 H62 L56 0 Z" fill={a} />
      <path d="M-68 -54 Q-22 -78 0 -128 Q22 -78 68 -54 Z" fill={b} />
      <path d="M-68 -54 Q-22 -78 0 -128 Q-16 -80 -40 -54 Z M-13 -54 Q-6 -90 0 -128 Q6 -90 13 -54 Z M68 -54 Q22 -78 0 -128 Q16 -80 40 -54 Z" fill={a} />
      <path d={range(8, (i) => `M${-68 + i * 17} -54 q8.5 14 17 0`).join(' ')} fill={a} />
      <path d="M-10 0 Q-8 -30 0 -48 Q8 -30 10 0 Z" fill="#4a3118" />
      <path d="M0 -128 v-26" strokeWidth="2.4" />
      <path className="md-flag" d="M0 -154 q12 -4 20 1 q8 4 18 0 l-12 10 q-8 4 -14 0 q-6 -3 -12 0 Z" fill={a} />
    </g>
  );
}

/** Середньовіччя: a hand-coloured map come alive, with a castle, a river and tournament tents. */
export function MedievalBackdrop() {
  return (
    <Scenery focus="right">
      <defs>
        <linearGradient id="md-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#efe2c4" />
          <stop offset="0.45" stopColor="#f6ecd2" />
          <stop offset="0.7" stopColor="#e4dcc0" />
        </linearGradient>
        <linearGradient id="md-wall" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#ecdcb6" />
          <stop offset="1" stopColor="#bfa273" />
        </linearGradient>
        <linearGradient id="md-river" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#c6d8d2" />
          <stop offset="1" stopColor="#7fa8ab" />
        </linearGradient>
        <linearGradient id="md-field" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#c0c587" />
          <stop offset="1" stopColor="#98a35e" />
        </linearGradient>
        <radialGradient id="md-edge" cx="0.5" cy="0.45" r="0.75">
          <stop offset="0.62" stopColor="#7a4f1d" stopOpacity="0" />
          <stop offset="1" stopColor="#7a4f1d" stopOpacity="0.42" />
        </radialGradient>
        <filter id="md-paper" x="0" y="0" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency="0.012 0.018" numOctaves="4" seed="7" />
          <feColorMatrix values="0 0 0 0 0.48  0 0 0 0 0.31  0 0 0 0 0.11  0 0 0 0.9 -0.36" />
        </filter>
      </defs>
      <rect width="1600" height="900" fill="url(#md-sky)" />

      <g transform="translate(1410 150)" fill="none" stroke="#c08a35" strokeWidth="3" opacity="0.75">
        <g className="md-sun">
          {range(16, (i) => (
            <path key={i} transform={`rotate(${i * 22.5})`} d={i % 2 ? 'M0 -58 V-84' : 'M-7 -56 Q8 -72 0 -98 Q-10 -76 7 -56 Z'} fill={i % 2 ? 'none' : '#e3b75c'} />
          ))}
        </g>
        <circle r="48" fill="#efc877" />
        <path d="M-20 -8 q8 -8 15 0 M5 -8 q8 -8 15 0 M0 -4 l-4 14 h7 M-16 20 q16 13 32 0" strokeLinecap="round" />
      </g>
      <g fill="none" stroke="#a08050" strokeWidth="2.6" strokeLinecap="round" opacity="0.55">
        <path d="M150 190 q0 -26 28 -26 q12 -26 42 -14 q30 -14 42 14 q30 0 26 26 Z M176 180 q20 -16 34 0" fill="#fbf4e0" />
        <path d="M1090 230 q0 -20 22 -20 q10 -22 34 -12 q24 -12 34 12 q24 0 20 20 Z" fill="#fbf4e0" />
        {BIRDS.map(([x, y, s], i) => (
          <path key={i} d={`M${x} ${y} q${9 * s} ${-9 * s} ${14 * s} 0 q${7 * s} ${-9 * s} ${15 * s} 0`} />
        ))}
      </g>

      <g stroke="#9a8458" strokeWidth="1.8">
        <path d="M0 610 L90 500 L150 560 L260 440 L360 570 L430 520 L560 620 Z" fill="#d8c9a4" />
        <path d="M720 610 L830 500 L900 560 L1000 470 L1120 610 Z" fill="#dccfac" />
        <path d="M260 440 L250 500 L280 530 L262 570 M90 500 L84 540 L106 566 M1000 470 L990 520 L1016 556 M830 500 L824 548" fill="none" />
      </g>
      <path d="M0 640 Q200 560 440 610 T900 600 T1600 560 V900 H0 Z" fill="#d6d1a0" stroke="#a39a62" strokeWidth="1.6" />
      <Grove seed="md-a" x={30} y={628} n={9} w={250} />
      <Grove seed="md-b" x={620} y={612} n={10} w={290} />

      <path d="M1000 720 Q1120 520 1290 508 Q1460 520 1600 640 V900 H1000 Z" fill="url(#md-field)" stroke="#7d8747" strokeWidth="1.6" />
      <g>
        <Keep x={1262} y={530} w={64} h={190} roof="#8f3a34" flag="#9e2a2b" />
        <Keep x={1150} y={566} w={44} h={136} roof="#4c678c" />
        <Keep x={1400} y={566} w={46} h={148} roof="#4c678c" flag="#c79327" />
        <Keep x={1222} y={552} w={36} h={122} />
        <Keep x={1336} y={552} w={36} h={136} />
        <g stroke="#6b5232" strokeWidth="1.6">
          <path d={`M1120 604 V512 H1476 V612 Q1300 566 1120 604 Z`} fill="url(#md-wall)" />
          <path d={crenels(1120, 512, 356, 13)} fill="#dcc79c" />
          <path d="M1268 582 V540 Q1294 506 1320 540 V582 Z" fill="#4a3118" />
          <path d="M1281 580 V526 M1294 580 V521 M1307 580 V526 M1268 548 h52 M1268 564 h52" stroke="#8a6a3e" />
          <path d="M1140 540 h14 M1172 556 h14 M1204 534 h14 M1236 558 h12 M1350 536 h14 M1386 556 h14 M1424 538 h14 M1450 562 h12" stroke="#a08558" />
        </g>
        <Keep x={1096} y={618} w={48} h={132} />
        <Keep x={1452} y={628} w={48} h={140} />
      </g>
      <path d="M1282 580 Q1262 640 1160 670 Q1010 712 960 900 H1080 Q1110 740 1220 690 Q1316 650 1308 580 Z" fill="#ead9ae" stroke="#b39a63" strokeWidth="1.6" />
      <path d="M520 612 Q640 650 560 700 Q450 760 640 900 H860 Q640 780 700 712 Q760 650 610 604 Z" fill="url(#md-river)" stroke="#7c9a94" strokeWidth="1.6" />
      <path d="M580 690 q14 -7 28 0 M610 730 q14 -7 28 0 M570 760 q14 -7 28 0 M640 790 q16 -8 32 0 M610 830 q16 -8 32 0 M690 850 q18 -8 36 0" fill="none" stroke="#f1f5e8" strokeWidth="2.6" strokeLinecap="round" />

      <path d="M0 720 Q190 660 420 730 Q560 770 600 900 H0 Z" fill="url(#md-field)" stroke="#7d8747" strokeWidth="1.6" />
      <Tent x={110} y={772} s={1.05} a="#a83a36" b="#f3e6c4" />
      <Tent x={262} y={762} s={0.84} a="#3f5f8e" b="#f3e6c4" />
      <Tent x={392} y={802} s={0.95} a="#c79327" b="#f8efd8" />
      <g stroke="#6b4320" strokeWidth="4">
        <path d="M20 846 H500 M20 868 H500" />
        {range(9, (i) => (
          <path key={i} d={`M${24 + i * 59} 834 v52`} strokeWidth="6" />
        ))}
      </g>
      <Grove seed="md-c" x={1130} y={840} n={6} w={150} dark />
      <Grove seed="md-d" x={1410} y={820} n={8} w={200} dark />
      <rect width="1600" height="900" filter="url(#md-paper)" opacity="0.5" />
      <rect width="1600" height="900" fill="url(#md-edge)" />
    </Scenery>
  );
}

/** Blue heraldic card back: a quartered shield with a lion and a tower, a crown above. */
export function MedievalCardBack() {
  return (
    <CardBackSvg>
      <defs>
        <radialGradient id="mdc-bg" cx="0.5" cy="0.45" r="0.78">
          <stop offset="0" stopColor="#3a64a0" />
          <stop offset="0.6" stopColor="#1f3f73" />
          <stop offset="1" stopColor="#0f2344" />
        </radialGradient>
        <pattern id="mdc-lily" width="46" height="54" patternUnits="userSpaceOnUse">
          <g id="mdc-fleur" fill="#e2bb5f" opacity="0.3">
            <path d="M12 3 Q18 11 12 19 Q6 11 12 3 Z M10 19 Q0 21 1 11 Q6 9 9 17 Z M14 19 Q24 21 23 11 Q18 9 15 17 Z M7 20 h10 v2 h-10 Z M12 22 l3 6 l-3 -1 l-3 1 Z" />
          </g>
          <path transform="translate(23 27)" fill="#e2bb5f" opacity="0.3" d="M12 3 Q18 11 12 19 Q6 11 12 3 Z M10 19 Q0 21 1 11 Q6 9 9 17 Z M14 19 Q24 21 23 11 Q18 9 15 17 Z M7 20 h10 v2 h-10 Z M12 22 l3 6 l-3 -1 l-3 1 Z" />
        </pattern>
        <linearGradient id="mdc-gold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fff1c0" />
          <stop offset="0.5" stopColor="#d6a43c" />
          <stop offset="1" stopColor="#8d611a" />
        </linearGradient>
        <linearGradient id="mdc-red" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#c23a38" />
          <stop offset="1" stopColor="#7d1a1b" />
        </linearGradient>
        <clipPath id="mdc-shield">
          <path d="M70 128 H230 V212 Q228 282 150 318 Q72 282 70 212 Z" />
        </clipPath>
      </defs>
      <rect width="300" height="400" fill="url(#mdc-bg)" />
      <rect width="300" height="400" fill="url(#mdc-lily)" />
      <g fill="none" stroke="url(#mdc-gold)">
        <rect x="14" y="14" width="272" height="372" rx="8" strokeWidth="4" />
        <rect x="23" y="23" width="254" height="354" rx="4" strokeWidth="1.3" />
        <g strokeWidth="2.6" strokeLinecap="round">
          <Corners d="M2 50 V2 H50 M2 2 L22 22 M22 22 Q36 16 40 28 Q34 38 24 32 M22 22 Q16 36 28 40" />
        </g>
      </g>
      <path d="M64 122 H236 V212 Q234 288 150 326 Q66 288 64 212 Z" fill="url(#mdc-gold)" />
      <g clipPath="url(#mdc-shield)">
        <rect x="70" y="128" width="160" height="200" fill="#f4e8c8" />
        <path d="M70 128 h80 v90 h-80 Z M150 218 h80 v110 h-80 Z" fill="url(#mdc-red)" />
        <path d="M150 128 v200 M70 218 h160" stroke="#8d611a" strokeWidth="3" />
        {/* Rampant lion */}
        <g transform="translate(110 176) scale(0.78)" fill="url(#mdc-gold)">
          <path d="M-6 -40 Q8 -50 18 -38 L28 -34 L24 -26 L14 -24 Q20 -12 14 0 Q22 10 18 26 L26 36 H8 L6 20 L-6 14 L-14 24 L-6 36 H-24 L-26 20 Q-24 4 -14 -6 Q-22 -26 -6 -40 Z" />
          <path d="M12 -16 L30 -20 L36 -12 L28 -10 L14 -6 Z M12 -4 L28 0 L30 10 L20 6 L10 6 Z" />
          <path d="M-24 18 Q-44 10 -38 -10 Q-32 -24 -42 -36" fill="none" stroke="url(#mdc-gold)" strokeWidth="5" strokeLinecap="round" />
          <circle cx="-42" cy="-38" r="6" />
          <circle cx="10" cy="-36" r="2.4" fill="#5e1213" />
        </g>
        {/* Tower */}
        <path d="M166 200 V160 H160 V142 H170 V150 H180 V142 H200 V150 H210 V142 H220 V160 H214 V200 Z M184 200 V182 Q190 172 196 182 V200 Z" fill="#33588f" fillRule="evenodd" />
        <path d="M110 232 Q124 250 110 268 Q96 250 110 232 Z M106 268 Q84 272 86 250 Q98 246 104 264 Z M114 268 Q136 272 134 250 Q122 246 116 264 Z M98 270 h24 v5 h-24 Z M110 275 l7 14 l-7 -3 l-7 3 Z" fill="#33588f" />
        <path d="M184 224 h8 v16 h22 v8 h-22 v38 h-8 v-38 h-22 v-8 h22 Z" fill="url(#mdc-gold)" />
      </g>
      <g stroke="#7a5216" strokeWidth="1.5">
        <path d="M104 108 L96 66 L122 88 L150 54 L178 88 L204 66 L196 108 Q150 96 104 108 Z" fill="url(#mdc-gold)" />
        <circle cx="96" cy="63" r="6" fill="url(#mdc-red)" />
        <circle cx="150" cy="50" r="7" fill="url(#mdc-red)" />
        <circle cx="204" cy="63" r="6" fill="url(#mdc-red)" />
        <circle cx="150" cy="94" r="4.5" fill="#33588f" />
      </g>
      <path d="M62 330 Q150 366 238 330 L230 350 L240 366 Q150 392 60 366 L70 350 Z" fill="#f4e8c8" stroke="#8d611a" strokeWidth="2" />
      <path d="M96 356 Q150 374 204 356" fill="none" stroke="#7d1a1b" strokeWidth="2.4" strokeDasharray="9 5 3 5" />
    </CardBackSvg>
  );
}
