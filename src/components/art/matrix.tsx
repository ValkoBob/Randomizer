import { CardBackSvg, Corners, range, rnd, Scenery, type Vars } from './kit';

/** Our own cipher: Ukrainian letters and digits, mirrored where they are drawn. */
const GLYPHS = 'ЇЄҐЖ7Щ3ЮФІ5Я8ЦДЛ2ЙБ9ИЗ4УП6Г1=:+*';

export function glyph(key: string, index: number): string {
  return GLYPHS[Math.floor(rnd(key, index, 0, GLYPHS.length - 0.01))];
}

type StreamProps = { x: number; y: number; length: number; size: number; seed: string; dim?: number };

/** One falling column: a white head and a tail that fades out upwards. */
function Stream({ x, y, length, size, seed, dim = 1 }: StreamProps) {
  return (
    <g className="mx-stream" style={{ '--t': `${rnd(seed, 90, 7, 15)}s`, '--d': `${-rnd(seed, 91, 0, 15)}s` } as Vars}>
      <g transform={`translate(${x} ${y}) scale(-1 1)`} fontSize={size} opacity={dim}>
        {range(length, (i) => (
          <text key={i} y={i * size * 1.08} fill={i === length - 1 ? '#eafff0' : '#35e06f'} opacity={i === length - 1 ? 1 : 0.12 + (0.75 * i) / length}>
            {glyph(seed, i)}
          </text>
        ))}
      </g>
    </g>
  );
}

function Tower({ x, y, w, seed, fill, lit }: { x: number; y: number; w: number; seed: string; fill: string; lit: string }) {
  const rows = Math.floor((760 - y) / 26);
  const cols = Math.floor((w - 14) / 18);
  return (
    <g>
      <rect x={x} y={y} width={w} height={900 - y} fill={fill} />
      <path
        d={range(rows * cols, (i) => (rnd(seed, i, 0, 1) > 0.62 ? `M${x + 10 + (i % cols) * 18} ${y + 14 + Math.floor(i / cols) * 26} h9 v12 h-9 Z` : '')).join(' ')}
        fill={lit}
      />
    </g>
  );
}

/** A telephone box with the receiver off the hook. */
function PhoneBooth() {
  return (
    <g>
      <ellipse cy="6" rx="150" ry="22" fill="#5dffa0" opacity="0.16" />
      <path d="M-82 0 V-318 H82 V0 Z" fill="#07140d" stroke="#1f7a45" strokeWidth="6" />
      <path d="M-92 -318 H92 L78 -346 H-78 Z" fill="#0d2a1a" stroke="#1f7a45" strokeWidth="5" />
      <rect x="-62" y="-340" width="124" height="18" rx="3" fill="#d8ffe4" className="mx-sign" />
      <rect x="-68" y="-304" width="136" height="296" fill="url(#mx-booth)" />
      <g transform="translate(0 -196)">
        <rect x="-32" y="-54" width="64" height="98" rx="7" fill="#0b1c12" stroke="#2fae62" strokeWidth="3" />
        {range(12, (i) => (
          <rect key={i} x={-19 + (i % 3) * 15} y={-20 + Math.floor(i / 3) * 14} width="9" height="8" rx="2" fill="#5dffa0" />
        ))}
        <path d="M-24 -42 H24" stroke="#5dffa0" strokeWidth="6" strokeLinecap="round" />
        <path d="M-32 20 C-60 30 -50 70 -46 92" fill="none" stroke="#0b1c12" strokeWidth="5" />
        <g className="mx-receiver">
          <path d="M-46 90 C-62 92 -62 108 -54 112 V146 C-62 150 -62 166 -46 168 C-36 166 -36 152 -42 146 V112 C-36 106 -36 92 -46 90 Z" fill="#0b1c12" stroke="#5dffa0" strokeWidth="3" />
        </g>
      </g>
      <path d="M-68 -110 H68 M-68 -206 H-34 M34 -206 H68" stroke="#1f7a45" strokeWidth="4" />
      <path d="M-60 -296 L-18 -296 L-58 -120 Z" fill="#fff" opacity="0.13" />
    </g>
  );
}

function Pill({ x, y, turn, light, dark }: { x: number; y: number; turn: number; light: string; dark: string }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${turn})`}>
      <ellipse rx="84" ry="54" fill={dark} opacity="0.35" className="mx-pill-glow" />
      <rect x="-56" y="-25" width="112" height="50" rx="25" fill={dark} />
      <rect x="-56" y="-25" width="112" height="44" rx="22" fill={light} />
      <path d="M2 -25 V20" stroke={dark} strokeWidth="3" />
      <rect x="-42" y="-17" width="74" height="10" rx="5" fill="#fff" opacity="0.65" />
    </g>
  );
}

export function Rabbit({ fill = '#eafff0' }: { fill?: string }) {
  return (
    <g>
      <path d="M-18 -46 C-44 -92 -40 -132 -24 -134 C-8 -132 -4 -96 -4 -52 Z M10 -52 C10 -98 22 -130 36 -128 C52 -124 46 -86 24 -46 Z" fill={fill} />
      <path d="M-20 -56 C-34 -86 -32 -116 -25 -118 C-16 -114 -12 -86 -10 -58 Z M15 -58 C18 -90 28 -114 35 -113 C42 -108 36 -82 22 -54 Z" fill="#ff9db0" opacity="0.55" />
      <path d="M0 -62 C34 -62 46 -34 40 -8 C62 14 62 60 40 72 H-40 C-62 60 -62 14 -40 -8 C-46 -34 -34 -62 0 -62 Z" fill={fill} />
      <circle cx="-15" cy="-26" r="6" fill="#0a1c11" />
      <circle cx="17" cy="-26" r="6" fill="#0a1c11" />
      <path d="M-6 -12 H8 L1 -4 Z" fill="#ff7f98" />
      <path d="M1 -4 V4 M-12 -8 L-36 -14 M-12 -3 L-34 2 M14 -8 L38 -14 M14 -3 L36 2" stroke="#0a1c11" strokeWidth="2.4" strokeLinecap="round" />
      <path d="M-26 72 C-26 54 -4 54 -4 72 M4 72 C4 54 26 54 26 72" fill="none" stroke="#0a1c11" strokeWidth="2.4" opacity="0.6" />
    </g>
  );
}

/** A night city made of code: a ringing phone, two pills to choose from and a white rabbit. */
export function MatrixBackdrop() {
  return (
    <Scenery focus="center">
      <defs>
        <linearGradient id="mx-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#010603" />
          <stop offset="0.65" stopColor="#042413" />
          <stop offset="1" stopColor="#0c5a30" />
        </linearGradient>
        <linearGradient id="mx-booth" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#c9ffdc" stopOpacity="0.75" />
          <stop offset="1" stopColor="#1f8a4c" stopOpacity="0.35" />
        </linearGradient>
        <linearGradient id="mx-street" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#0a3a20" />
          <stop offset="1" stopColor="#010603" />
        </linearGradient>
      </defs>
      <rect width="1600" height="900" fill="url(#mx-sky)" />
      <g className="mx-code" fontFamily="'JetBrains Mono', monospace" fontWeight="700">
        {range(22, (i) => (
          <Stream key={i} x={40 + i * 72 + rnd('mx-x', i, -14, 14)} y={rnd('mx-y', i, -60, 220)} length={9 + Math.floor(rnd('mx-l', i, 0, 6))} size={22} seed={`mx-far-${i}`} dim={0.5} />
        ))}
      </g>

      <g>
        {range(13, (i) => (
          <Tower key={i} x={-10 + i * 126} y={rnd('mx-back', i, 360, 540)} w={118} seed={`mx-b${i}`} fill="#06281a" lit="#15703f" />
        ))}
        {[[-20, 330, 150], [150, 470, 120], [286, 300, 130], [430, 520, 150], [596, 610, 130], [880, 600, 140], [1034, 480, 130], [1176, 280, 150], [1338, 430, 120], [1470, 340, 150]].map(([x, y, w]) => (
          <Tower key={x} x={x} y={y} w={w} seed={`mx-f${x}`} fill="#031309" lit="#2fd06c" />
        ))}
        <path d="M351 300 V226 M1251 280 V190 M1236 220 H1266" stroke="#031309" strokeWidth="7" />
        <circle cx="351" cy="224" r="6" fill="#ff3b4e" className="mx-sign" />
        <circle cx="1251" cy="188" r="6" fill="#ff3b4e" className="mx-sign" />
      </g>

      <g className="mx-code" fontFamily="'JetBrains Mono', monospace" fontWeight="700">
        {[96, 232, 398, 520, 700, 822, 960, 1110, 1300, 1420, 1550].map((x, i) => (
          <Stream key={x} x={x} y={rnd('mx-ny', i, -80, 120)} length={11 + (i % 4)} size={34} seed={`mx-near-${i}`} />
        ))}
      </g>

      {/* Wet street */}
      <path d="M0 756 H1600 V900 H0 Z" fill="url(#mx-street)" />
      <path d={range(26, (i) => `M${rnd('mx-px', i, 0, 1540)} ${rnd('mx-py', i, 776, 892)} h${rnd('mx-pw', i, 24, 130)}`).join(' ')} stroke="#5dffa0" strokeWidth="3" opacity="0.28" strokeLinecap="round" />

      <g transform="translate(150 850) scale(1.12)">
        <PhoneBooth />
      </g>
      <g transform="translate(352 826) scale(0.72)" className="mx-rabbit">
        <Rabbit />
      </g>

      {/* The same man in the same suit, three times over */}
      {[[1180, 820, 0.86], [1510, 820, 0.86], [1345, 862, 1.12]].map(([x, y, s]) => (
        <g key={x} transform={`translate(${x} ${y}) scale(${s})`}>
          <path d="M-54 0 L-46 -150 C-44 -186 -18 -192 0 -192 C18 -192 44 -186 46 -150 L54 0 Z" fill="#020a05" stroke="#1f7a45" strokeWidth="2.5" />
          <path d="M-15 -192 L0 -142 L15 -192 Z" fill="#dcffe8" />
          <path d="M-5 -186 H5 L8 -146 L0 -132 L-8 -146 Z" fill="#020a05" />
          <path d="M-22 -226 C-24 -262 24 -262 22 -226 C20 -200 8 -190 0 -190 C-8 -190 -20 -200 -22 -226 Z" fill="#7fbf98" />
          <path d="M-23 -230 C-26 -268 26 -268 23 -230 C16 -246 -14 -248 -23 -230 Z" fill="#020a05" />
          <path d="M-21 -228 H21 L18 -216 H4 L0 -223 L-4 -216 H-18 Z" fill="#020a05" />
          <path d="M-17 -225 h9 M6 -225 h9" stroke="#5dffa0" strokeWidth="2.4" />
        </g>
      ))}

      <g className="mx-pills">
        <Pill x={662} y={806} turn={-14} light="#ff4a5c" dark="#8c0c1c" />
        <Pill x={938} y={806} turn={14} light="#4a9cff" dark="#0c3a8c" />
      </g>
    </Scenery>
  );
}

export function MatrixCardBack() {
  return (
    <CardBackSvg>
      <defs>
        <radialGradient id="mxc-bg">
          <stop offset="0" stopColor="#0d5a30" />
          <stop offset="1" stopColor="#010a05" />
        </radialGradient>
      </defs>
      <rect width="300" height="400" fill="url(#mxc-bg)" />
      <g fontFamily="'JetBrains Mono', monospace" fontWeight="700" fontSize="19" textAnchor="middle">
        {range(11 * 17, (i) => {
          const x = 36 + (i % 11) * 22.8;
          const y = 48 + Math.floor(i / 11) * 20.4;
          if (Math.hypot(x - 150, y - 206) < 92) return null;
          return (
            <text key={i} transform={`translate(${x} ${y}) scale(-1 1)`} fill={rnd('mxc-w', i, 0, 1) > 0.9 ? '#eafff0' : '#35e06f'} opacity={rnd('mxc-o', i, 0.2, 0.9)}>
              {glyph('mxc', i)}
            </text>
          );
        })}
      </g>
      <circle cx="150" cy="200" r="84" fill="#010a05" stroke="#35e06f" strokeWidth="4" />
      <circle cx="150" cy="200" r="74" fill="none" stroke="#35e06f" strokeWidth="2" strokeDasharray="3 9" />
      <g transform="translate(150 218) scale(0.68)">
        <Rabbit />
      </g>
      <g fill="none" stroke="#35e06f" strokeWidth="3">
        <rect x="16" y="16" width="268" height="368" rx="16" opacity="0.85" />
        <Corners d="M0 34 V0 H34" inset={26} />
      </g>
    </CardBackSvg>
  );
}
