import { CardBackSvg, Corners, HEIGHT, range, rnd, Scenery, WIDTH } from './kit';

type Block = { x: number; w: number; h: number; step: boolean };

const blocks = (key: string, from: number, to: number, width: number): Block[] => {
  const row: Block[] = [];
  for (let x = -20, i = 0; x < WIDTH; i++) {
    const w = rnd(`${key}-w`, i, width * 0.7, width * 1.4);
    row.push({ x, w, h: rnd(`${key}-h`, i, from, to), step: rnd(`${key}-s`, i, 0, 1) > 0.5 });
    x += w + rnd(`${key}-g`, i, 0, 8);
  }
  return row;
};
const FAR = blocks('mf-far', 300, 520, 90);
const NEAR = blocks('mf-near', 190, 340, 150);
const RAIN = range(110, (i) => ({ x: rnd('mf-rx', i, 0, WIDTH + 200), y: rnd('mf-ry', i, -HEIGHT, 0), l: rnd('mf-rl', i, 18, 46), o: rnd('mf-ro', i, 0.12, 0.4) }));
const GROUND = 748;

function Skyline({ row, base, fill, glow, seed, size }: { row: Block[]; base: number; fill: string; glow: number; seed: string; size: number }) {
  return (
    <g>
      {row.map(({ x, w, h, step }, b) => {
        const top = base - h;
        const cols = Math.floor((w - size) / (size * 2.1));
        const rows = Math.floor((h - 30) / (size * 3));
        return (
          <g key={b}>
            <path
              d={step ? `M${x} ${base} V${top + 46} h${w * 0.18} V${top + 18} h${w * 0.17} V${top} h${w * 0.3} V${top + 18} h${w * 0.17} V${top + 46} H${x + w} V${base} Z` : `M${x} ${base} V${top} h${w} V${base} Z`}
              fill={fill}
            />
            {step && <path d={`M${x + w / 2} ${top} v-44`} stroke={fill} strokeWidth="4" />}
            {!step && b % 3 === 0 && (
              <path d={`M${x + w * 0.3} ${top} v-10 h-4 v-30 q22 -20 44 0 v30 h-4 v10 M${x + w * 0.3 - 6} ${top - 40} l24 -22 l24 22 Z`} fill={fill} />
            )}
            {range(rows * cols, (i) => {
              if (rnd(`${seed}-${b}`, i, 0, 1) > glow) return null;
              const wx = x + size + (i % cols) * size * 2.1;
              const wy = top + (step ? 58 : 18) + Math.floor(i / cols) * size * 3;
              return wy + size * 1.6 < base ? <rect key={i} x={wx} y={wy} width={size} height={size * 1.6} fill={i % 4 ? '#d9a860' : '#ffe0a0'} opacity={rnd(`${seed}-o${b}`, i, 0.35, 0.9)} /> : null;
            })}
          </g>
        );
      })}
    </g>
  );
}

function Lamp({ x }: { x: number }) {
  return (
    <g transform={`translate(${x} ${GROUND})`}>
      <path d="M-26 -318 L-190 26 H190 L26 -318 Z" fill="url(#mf-cone)" />
      <ellipse cx="0" cy="26" rx="196" ry="24" fill="#ffdf9a" opacity="0.17" />
      <g fill="#0a0809">
        <path d="M-5 24 L-3.5 -300 H3.5 L5 24 Z M-15 28 Q-12 4 -6 -6 H6 Q12 4 15 28 Z M-9 -214 h18 v8 h-18 Z M-22 -300 H22 L17 -308 H-17 Z" />
        <path d="M-19 -350 H19 L10 -366 H-10 Z M-2 -366 h4 v-10 h-4 Z" />
      </g>
      <path d="M-16 -308 L-20 -350 H20 L16 -308 Z" fill="#ffeab8" />
      <path d="M0 -308 V-350 M-16 -308 L-20 -350 M16 -308 L20 -350" stroke="#0a0809" strokeWidth="2.5" />
      <circle className="mf-lamp" cy="-330" r="96" fill="url(#mf-halo)" />
    </g>
  );
}

/** Long sedan of the thirties, seen from the side. */
function Sedan() {
  const wheel = (cx: number) => (
    <g>
      <circle cx={cx} cy="0" r="37" fill="#070607" />
      <circle cx={cx} cy="0" r="27" fill="#cdbfa3" opacity="0.8" />
      <circle cx={cx} cy="0" r="22" fill="#151113" />
      <circle cx={cx} cy="0" r="9" fill="#a99a7c" />
    </g>
  );
  return (
    <g transform="translate(1056 752)">
      <ellipse cx="220" cy="36" rx="270" ry="13" fill="#000" opacity="0.65" />
      <path d="M8 -84 L-330 -14 L-330 48 L8 -60 Z" fill="url(#mf-beam)" />
      <path d="M22 -48 Q16 -96 60 -100 L168 -106 Q190 -166 236 -170 H352 Q398 -168 410 -106 Q450 -100 452 -40 L448 -14 H24 Z" fill="url(#mf-car)" />
      <path d="M184 -110 Q200 -154 236 -158 H282 V-110 Z M294 -110 V-158 H346 Q384 -154 394 -110 Z" fill="#2c2a30" />
      <path d="M196 -112 Q210 -150 232 -156 L214 -112 Z M306 -112 L322 -156 h14 L320 -112 Z" fill="#fff" opacity="0.14" />
      <path d="M24 -14 Q28 -72 82 -74 Q128 -72 140 -14 L330 -12 Q340 -72 392 -74 Q440 -72 456 -10 L452 2 H322 L300 -2 H160 L140 4 H12 Z" fill="#0b090a" />
      <path d="M32 -40 Q42 -70 82 -72 Q116 -70 130 -34 M340 -34 Q352 -70 392 -72 Q424 -70 440 -42" fill="none" stroke="#8a7f72" strokeWidth="2.4" opacity="0.8" />
      <path d="M60 -100 L168 -106 H410 M168 -106 V-20 M288 -108 V-20" fill="none" stroke="#5a5153" strokeWidth="2" />
      <path d="M22 -62 h-6 v44 h8 M20 -56 v36" stroke="#cdbfa3" strokeWidth="3" fill="none" />
      <path d="M206 -84 h18 M304 -84 h18" stroke="#cdbfa3" strokeWidth="4" strokeLinecap="round" />
      <ellipse cx="26" cy="-76" rx="13" ry="15" fill="#fff2c8" stroke="#8a7f72" strokeWidth="3" />
      <circle cx="22" cy="-76" r="60" fill="url(#mf-halo)" />
      {wheel(82)}
      {wheel(392)}
    </g>
  );
}

/** A man in a long coat and a fedora waiting under the lamp. */
function Stranger() {
  return (
    <g transform="translate(318 776)">
      <ellipse cx="4" cy="2" rx="62" ry="8" fill="#000" opacity="0.6" />
      <path d="M-24 0 L-18 -84 H20 L26 0 H8 L2 -66 L-6 0 Z" fill="#070506" />
      <path d="M-34 -58 L-40 -166 Q-38 -192 -14 -198 H16 Q40 -192 42 -166 L38 -56 Q2 -44 -34 -58 Z" fill="url(#mf-coat)" />
      <path d="M-14 -198 L0 -160 L16 -198 L8 -206 H-6 Z" fill="#cfc4ae" />
      <path d="M-2 -190 h6 l4 34 l-7 9 l-7 -9 Z" fill="#8e0f18" />
      <path d="M-14 -200 L-4 -152 L-22 -170 Z M16 -200 L6 -152 L24 -170 Z" fill="#0d090a" />
      <path d="M-40 -166 Q-54 -130 -44 -96 L-22 -92 L-26 -110 Z M42 -166 Q58 -134 46 -96 L24 -92 L28 -110 Z" fill="#110c0e" />
      <path d="M-13 -206 Q-17 -240 2 -242 Q20 -240 16 -206 Q2 -196 -13 -206 Z" fill="#3a2c26" />
      <path d="M-13 -224 H16 V-212 H-13 Z" fill="#120d0e" opacity="0.8" />
      <path d="M-40 -226 Q0 -242 44 -226 Q24 -216 0 -217 Q-24 -216 -40 -226 Z M-20 -229 L-17 -258 Q0 -250 4 -254 Q14 -262 22 -256 L23 -229 Z" fill="#0a0708" />
      <path d="M-20 -231 Q0 -239 23 -231 V-238 Q0 -246 -19 -238 Z" fill="#8e0f18" />
      <path d="M8 -208 l18 5" stroke="#e8ddc4" strokeWidth="3" />
      <circle className="mf-ember" cx="27" cy="-203" r="3" fill="#ff7a2a" />
      <g className="mf-smoke" fill="none" stroke="#cfc6b8" strokeWidth="3" strokeLinecap="round" opacity="0.35">
        <path d="M28 -210 q12 -16 0 -32 q-12 -16 2 -34 q12 -16 -2 -34" />
      </g>
    </g>
  );
}

/** Мафія: a rainy street at night, a car with its headlights on, somebody waiting under the lamp. */
export function MafiaBackdrop() {
  return (
    <Scenery focus="left">
      <defs>
        <linearGradient id="mf-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#0a080b" />
          <stop offset="0.5" stopColor="#1e161c" />
          <stop offset="0.83" stopColor="#4a262a" />
        </linearGradient>
        <linearGradient id="mf-street" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#1d1719" />
          <stop offset="1" stopColor="#080607" />
        </linearGradient>
        <linearGradient id="mf-cone" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffe6ae" stopOpacity="0.42" />
          <stop offset="1" stopColor="#ffe6ae" stopOpacity="0.02" />
        </linearGradient>
        <radialGradient id="mf-halo">
          <stop offset="0" stopColor="#ffeec4" stopOpacity="0.8" />
          <stop offset="1" stopColor="#ffd98a" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="mf-beam" x1="1" y1="0" x2="0" y2="0.3">
          <stop offset="0" stopColor="#ffeec4" stopOpacity="0.5" />
          <stop offset="1" stopColor="#ffeec4" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="mf-car" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#4a4044" />
          <stop offset="0.45" stopColor="#1b1517" />
          <stop offset="1" stopColor="#080607" />
        </linearGradient>
        <linearGradient id="mf-coat" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#0c090a" />
          <stop offset="0.7" stopColor="#2b2224" />
          <stop offset="1" stopColor="#6a5a48" />
        </linearGradient>
        <filter id="mf-soft" x="-20%" y="-60%" width="140%" height="220%">
          <feGaussianBlur stdDeviation="9" />
        </filter>
      </defs>
      <rect width="1600" height="900" fill="url(#mf-sky)" />
      <Skyline row={FAR} base={GROUND} fill="#1a1317" glow={0.16} seed="mf-f" size={6} />
      <Skyline row={NEAR} base={GROUND} fill="#0d0a0c" glow={0.2} seed="mf-n" size={12} />

      <rect y={GROUND} width="1600" height="152" fill="url(#mf-street)" />
      <path d={`M0 ${GROUND} H1600 v9 H0 Z`} fill="#3a2e2e" />
      <g filter="url(#mf-soft)">
        <rect x="190" y="790" width="24" height="110" fill="#ffdf9a" opacity="0.4" />
        <rect x="740" y="790" width="18" height="96" fill="#ffdf9a" opacity="0.18" />
        <rect x="1010" y="800" width="90" height="70" fill="#ffdf9a" opacity="0.28" />
        <ellipse cx="560" cy="846" rx="180" ry="8" fill="#a3343a" opacity="0.4" />
        <ellipse cx="1360" cy="866" rx="190" ry="8" fill="#a3343a" opacity="0.32" />
      </g>
      <path d="M430 820 h150 M660 820 h150 M890 820 h150" stroke="#b9a988" strokeWidth="4" opacity="0.18" />
      <Lamp x={202} />
      <Stranger />
      <Sedan />
      <g className="mf-rain" stroke="#dcd6d6" strokeWidth="1.4">
        {[0, HEIGHT].map((shift) =>
          RAIN.map(({ x, y, l, o }, i) => <path key={`${shift}-${i}`} d={`M${x} ${y + shift} l${-l * 0.22} ${l}`} opacity={o} />),
        )}
      </g>
    </Scenery>
  );
}

/** Black and red back of a playing card: a fedora over crossed tommy guns, a rose below. */
export function MafiaCardBack() {
  const gun = (
    <g>
      <path d="M-92 -7 H-34 V5 H-92 Z M-34 -13 H40 V9 H-34 Z M40 -8 L92 6 L88 30 L38 8 Z M-60 5 h12 l-3 20 h-12 Z M14 9 h13 l7 26 h-14 Z" fill="url(#mfc-steel)" />
      <circle cx="-12" cy="17" r="17" fill="url(#mfc-steel)" stroke="#0c0708" strokeWidth="2" />
      <circle cx="-12" cy="17" r="6" fill="#0c0708" opacity="0.6" />
      <path d="M-98 -9 h8 v16 h-8 Z M40 -8 L92 6 L88 30 L38 8 Z" fill="#6b3a1c" />
    </g>
  );
  return (
    <CardBackSvg>
      <defs>
        <radialGradient id="mfc-bg" cx="0.5" cy="0.5" r="0.75">
          <stop offset="0" stopColor="#9a141e" />
          <stop offset="0.55" stopColor="#4a090f" />
          <stop offset="1" stopColor="#170305" />
        </radialGradient>
        <pattern id="mfc-diamonds" width="26" height="38" patternUnits="userSpaceOnUse">
          <path d="M13 1 L25 19 L13 37 L1 19 Z" fill="none" stroke="#e8c26a" strokeWidth="1" opacity="0.26" />
          <path d="M13 12 L18 19 L13 26 L8 19 Z" fill="#e8c26a" opacity="0.16" />
        </pattern>
        <linearGradient id="mfc-gold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fff0c4" />
          <stop offset="0.5" stopColor="#d0a04a" />
          <stop offset="1" stopColor="#8a6322" />
        </linearGradient>
        <linearGradient id="mfc-steel" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#8d8a90" />
          <stop offset="1" stopColor="#2c2a30" />
        </linearGradient>
        <radialGradient id="mfc-rose" cx="0.4" cy="0.35">
          <stop offset="0" stopColor="#f0404c" />
          <stop offset="1" stopColor="#6d0a12" />
        </radialGradient>
      </defs>
      <rect width="300" height="400" fill="url(#mfc-bg)" />
      <rect width="300" height="400" fill="url(#mfc-diamonds)" />
      <g fill="none" stroke="url(#mfc-gold)">
        <rect x="14" y="14" width="272" height="372" rx="10" strokeWidth="3.5" />
        <rect x="22" y="22" width="256" height="356" rx="6" strokeWidth="1.2" />
        <g strokeWidth="2.4">
          <Corners d="M0 46 V14 H14 V0 H46 M8 54 V22 H22 V8 H54 M0 0 h6 v6 h-6 Z" />
        </g>
      </g>
      <path d="M150 92 L236 200 L150 308 L64 200 Z" fill="#0f0709" stroke="url(#mfc-gold)" strokeWidth="4" />
      <path d="M150 104 L226 200 L150 296 L74 200 Z" fill="none" stroke="url(#mfc-gold)" strokeWidth="1.2" />
      <g transform="translate(150 216) rotate(33)">{gun}</g>
      <g transform="translate(150 216) scale(-1 1) rotate(33)">{gun}</g>
      <path d="M78 190 Q150 160 222 190 Q188 212 150 210 Q112 212 78 190 Z" fill="#1d1618" stroke="#6a5a48" strokeWidth="1.5" />
      <path d="M108 184 L114 130 Q140 144 150 136 Q162 124 188 132 L193 184 Q150 170 108 184 Z" fill="#2c2225" stroke="#6a5a48" strokeWidth="1.5" />
      <path d="M108 184 Q150 170 193 184 L191 168 Q150 154 110 168 Z" fill="#a8141f" />
      <path d="M126 142 Q132 156 128 168" fill="none" stroke="#6a5a48" strokeWidth="2" opacity="0.7" />
      <g transform="translate(150 262)">
        <path d="M-6 14 Q-30 8 -34 -4 Q-16 -6 -4 8 Z M6 14 Q30 8 34 -4 Q16 -6 4 8 Z" fill="#2f5a34" />
        <circle r="18" fill="url(#mfc-rose)" />
        <path d="M-15 2 Q-8 14 6 12 Q18 6 12 -8 Q2 -16 -8 -8 Q-10 2 0 5 Q8 2 4 -4 M-17 -4 Q-8 -20 8 -16" fill="none" stroke="#4d060c" strokeWidth="2" />
      </g>
      <g fill="url(#mfc-gold)">
        <path d="M150 44 q-22 18 -22 30 q2 12 15 6 l-4 10 h22 l-4 -10 q13 6 15 -6 q0 -12 -22 -30 Z" />
        <path d="M150 356 q-22 -18 -22 -30 q2 -12 15 -6 l-4 -10 h22 l-4 10 q13 -6 15 6 q0 12 -22 30 Z" />
      </g>
    </CardBackSvg>
  );
}
