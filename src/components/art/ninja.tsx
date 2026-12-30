import { CardBackSvg, Corners, range, rnd, Scenery, type Vars } from './kit';

/** Four-pointed throwing star around (0, 0), radius 50. */
export function ShurikenShape({ fill = '#c9d2dc', edge = '#5c6b7c' }: { fill?: string; edge?: string }) {
  return (
    <>
      <path
        d="M0 -50 L13 -13 L50 0 L13 13 L0 50 L-13 13 L-50 0 L-13 -13Z M0 -9 A9 9 0 1 0 0.1 -9Z"
        fill={fill}
        fillRule="evenodd"
      />
      <path d="M0 -50 L0 -9 M50 0 H9 M0 50 V9 M-50 0 H-9" stroke={edge} strokeWidth="3" fill="none" />
    </>
  );
}

const SPIRAL = 'M0 0 q8 -8 14 2 q4 16 -14 18 q-24 -2 -24 -24 q4 -30 34 -30 q36 6 34 40 q-8 38 -46 38 q-46 -6 -46 -52';

/** A tiled house with paper windows. `x`, `y` is the bottom-left corner. */
function House({ x, y, w, h, roof, wall }: { x: number; y: number; w: number; h: number; roof: string; wall: string }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect y={-h} width={w} height={h} fill={wall} />
      {range(Math.floor(w / 46), (i) => (
        <g key={i}>
          <rect x={14 + i * 46} y={-h + 26} width="28" height="34" fill={(i + Math.round(x)) % 3 ? '#ffe6a4' : '#7c5a3c'} />
          <path d={`M${28 + i * 46} ${-h + 26} v34 M${14 + i * 46} ${-h + 43} h28`} stroke="#5a3a22" strokeWidth="3" />
        </g>
      ))}
      <path d={`M-22 ${-h + 8} Q${w * 0.18} ${-h - 10} ${w * 0.26} ${-h - 40} H${w * 0.74} Q${w * 0.82} ${-h - 10} ${w + 22} ${-h + 8}Z`} fill={roof} />
      <path d={`M-22 ${-h + 8} H${w + 22} L${w + 16} ${-h + 16} H-16Z`} fill="#3a1c12" opacity="0.6" />
    </g>
  );
}

/** Round red tower in the middle of the village. */
function Tower() {
  return (
    <g transform="translate(800 610)">
      <path d="M-120 0 V-120 H120 V0Z" fill="#b8402a" />
      <path d="M-96 -120 V-196 H96 V-120Z" fill="#d05234" />
      <path d="M-150 -112 Q-108 -126 -100 -146 H100 Q108 -126 150 -112Z M-124 -188 Q-84 -202 -70 -232 H70 Q84 -202 124 -188Z" fill="#3f6b4a" />
      <circle cx="0" cy="-156" r="28" fill="#fff3d2" />
      <g transform="translate(0 -156) scale(0.42)" fill="none" stroke="#d05234" strokeWidth="11" strokeLinecap="round">
        <path d={SPIRAL} transform="translate(-4 4)" />
      </g>
      <g fill="#ffe08a">
        {range(6, (i) => (
          <rect key={i} x={-102 + i * 36} y="-88" width="22" height="34" rx="11" />
        ))}
      </g>
      <path d="M-24 0 V-34 Q0 -52 24 -34 V0Z" fill="#5a1d12" />
      <path d="M0 -232 V-290" stroke="#5a3a22" strokeWidth="6" />
      <path className="nj-flag" d="M2 -288 Q28 -300 52 -286 V-256 Q28 -270 2 -258Z" fill="#fff3d2" />
    </g>
  );
}

/** Noodle stand with fabric banners and a steaming bowl. */
function NoodleStand() {
  return (
    <g transform="translate(-6 560)">
      <rect x="6" y="20" width="236" height="250" fill="#6a3d1f" />
      <rect x="18" y="66" width="212" height="104" fill="#ffd98a" />
      <path d="M-14 26 L20 -34 H228 L262 26Z" fill="#8e2a1e" />
      <path d="M-14 26 H262 V38 H-14Z" fill="#5a160e" />
      {range(4, (i) => (
        <g key={i} className="nj-banner" style={{ '--d': `${-i * 0.6}s` } as Vars}>
          <path d={`M${20 + i * 53} 40 H${69 + i * 53} V104 H${20 + i * 53}Z`} fill={i % 2 ? '#f7f0de' : '#c8372a'} />
          <circle cx={44.5 + i * 53} cy="72" r="14" fill="none" stroke={i % 2 ? '#c8372a' : '#f7f0de'} strokeWidth="5" />
        </g>
      ))}
      <rect x="0" y="168" width="250" height="18" rx="3" fill="#a86a35" />
      <path d="M0 186 H250 V270 H0Z" fill="#7d4824" />
      <path d="M30 186 V270 M86 186 V270 M142 186 V270 M198 186 V270" stroke="#5a3016" strokeWidth="4" />
      <g transform="translate(176 140)">
        <path d="M-32 0 H32 Q28 28 12 30 H-12 Q-28 28 -32 0Z" fill="#f7f0de" />
        <path d="M-30 8 H30" stroke="#c8372a" strokeWidth="5" />
        <path d="M-26 0 Q-10 -14 6 -4 T26 0Z" fill="#f2c14a" />
        <circle cx="8" cy="-5" r="8" fill="#fff" />
        <path d="M5 -5 q3 -4 6 0 q-1 4 -4 2" stroke="#e8628a" strokeWidth="2.4" fill="none" />
        <path d="M-22 -2 L-44 -40 M-14 -4 L-34 -44" stroke="#5a3016" strokeWidth="4" />
        <g className="nj-steam" fill="none" stroke="#ffffff" strokeWidth="5" strokeLinecap="round" opacity="0.8">
          <path d="M-8 -20 q-10 -14 0 -26 t0 -26 M14 -18 q-10 -14 0 -26 t0 -26" />
        </g>
      </g>
    </g>
  );
}

/** Wooden training dummy with a target and stuck throwing knives. */
function TrainingPost() {
  return (
    <g transform="translate(1460 560)">
      <ellipse cx="20" cy="284" rx="120" ry="16" fill="#3a2410" opacity="0.4" />
      {[-62, 62].map((x) => (
        <g key={x} transform={`translate(${x} 60)`}>
          <rect x="-18" y="0" width="44" height="222" rx="8" fill="#8a5a2f" />
          <ellipse cx="4" cy="2" rx="22" ry="9" fill="#c99a5c" />
          <path d="M-18 60 H26 M-18 72 H26 M-18 84 H26" stroke="#e9dcc0" strokeWidth="7" />
        </g>
      ))}
      <rect x="-8" y="-20" width="52" height="302" rx="9" fill="#9a6635" />
      <ellipse cx="18" cy="-18" rx="26" ry="10" fill="#d8aa6a" />
      <circle cx="18" cy="70" r="66" fill="#f7f0de" />
      <circle cx="18" cy="70" r="48" fill="#c8372a" />
      <circle cx="18" cy="70" r="30" fill="#f7f0de" />
      <circle cx="18" cy="70" r="13" fill="#c8372a" />
      <g transform="translate(26 62) rotate(24) scale(0.5)">
        <ShurikenShape />
      </g>
      <g transform="translate(-12 104) rotate(-38) scale(0.4)">
        <ShurikenShape />
      </g>
      <g transform="translate(52 104) rotate(40)">
        <path d="M0 0 L7 -26 L0 -36 L-7 -26Z" fill="#4c5a68" transform="rotate(180)" />
        <path d="M0 0 V-24" stroke="#2c343c" strokeWidth="6" />
        <circle cy="-30" r="6" fill="none" stroke="#2c343c" strokeWidth="4" />
      </g>
    </g>
  );
}

/** Hidden village at sunset: a red tower under the cliffs, tiled roofs, a noodle stand and a training ground. */
export function NinjaBackdrop() {
  return (
    <Scenery>
      <defs>
        <linearGradient id="nj-sky" x2="0" y2="1">
          <stop offset="0" stopColor="#274a86" />
          <stop offset="0.3" stopColor="#c8688a" />
          <stop offset="0.52" stopColor="#ff9a4a" />
          <stop offset="0.7" stopColor="#ffd77e" />
        </linearGradient>
        <linearGradient id="nj-cliff" x2="0" y2="1">
          <stop offset="0" stopColor="#c98a58" />
          <stop offset="1" stopColor="#7a4a34" />
        </linearGradient>
        <linearGradient id="nj-ground" x2="0" y2="1">
          <stop offset="0" stopColor="#c89a58" />
          <stop offset="1" stopColor="#6b4522" />
        </linearGradient>
      </defs>
      <rect width="1600" height="900" fill="url(#nj-sky)" />
      <circle cx="1130" cy="270" r="250" fill="#ffe9a8" opacity="0.25" />
      <circle cx="1130" cy="270" r="96" fill="#fff0b8" />
      <g fill="#ffe3c4" opacity="0.75">
        {range(5, (i) => (
          <path
            key={i}
            className="nj-cloud"
            d={`M${40 + i * 330} ${120 + (i % 3) * 62} h190 a22 22 0 0 0 -6 -40 a38 38 0 0 0 -66 -16 a30 30 0 0 0 -56 12 a24 24 0 0 0 -62 44Z`}
            style={{ '--d': `${-i * 7}s` } as Vars}
          />
        ))}
      </g>
      <path
        d="M120 640 L150 400 L210 372 L240 318 L380 296 L430 330 L520 280 L700 262 L760 286 L900 258 L1060 290 L1100 340 L1210 356 L1260 420 L1370 446 L1420 640Z"
        fill="url(#nj-cliff)"
      />
      <path
        d="M240 318 L252 480 M380 296 L370 460 M520 280 L536 420 M700 262 L690 380 M900 258 L914 400 M1060 290 L1046 450 M1210 356 L1200 500"
        stroke="#6a3c28"
        strokeWidth="7"
        opacity="0.5"
        fill="none"
      />
      <g transform="translate(462 392) scale(0.9)" fill="none" stroke="#6a3c28" strokeWidth="12" strokeLinecap="round" opacity="0.7">
        <path d={SPIRAL} />
      </g>
      <g transform="translate(1000 384) scale(0.9)" fill="none" stroke="#6a3c28" strokeWidth="12" strokeLinecap="round" opacity="0.7">
        <path d="M-40 34 Q-54 -26 0 -52 Q54 -26 40 34 Q0 58 -40 34Z M0 -52 V48" />
      </g>
      <g fill="#4a7a3f">
        {range(20, (i) => (
          <circle key={i} cx={i * 86} cy={rnd('nj-bush', i, 590, 622)} r={rnd('nj-bush-r', i, 40, 74)} />
        ))}
      </g>
      <Tower />
      <House x={300} y={640} w={150} h={110} roof="#c4582f" wall="#f0d9ac" />
      <House x={500} y={650} w={190} h={140} roof="#3f6b8a" wall="#e8c890" />
      <House x={930} y={650} w={170} h={128} roof="#c4582f" wall="#f0d9ac" />
      <House x={1140} y={644} w={200} h={104} roof="#5a7a3f" wall="#e8c890" />
      <path d="M0 640 H1600 V900 H0Z" fill="url(#nj-ground)" />
      <path d="M640 640 H960 L1180 900 H420Z" fill="#e2bd7c" opacity="0.7" />
      <path d="M250 540 Q520 610 800 560 T1360 530" fill="none" stroke="#4a2a18" strokeWidth="4" />
      {range(9, (i) => {
        const t = (i + 0.5) / 9;
        const x = 250 + t * 1110;
        const y = 540 + Math.sin(t * Math.PI * 2) * 22 + Math.sin(t * Math.PI) * 26;
        return (
          <g key={i} className="nj-lantern" style={{ '--d': `${-i * 0.5}s` } as Vars}>
            <rect x={x - 13} y={y} width="26" height="34" rx="11" fill={i % 2 ? '#ffd34d' : '#ff6a3c'} />
            <path d={`M${x - 9} ${y + 2} h18 M${x - 9} ${y + 32} h18`} stroke="#4a2a18" strokeWidth="4" />
          </g>
        );
      })}
      <NoodleStand />
      <TrainingPost />
      <g>
        {range(16, (i) => (
          <path
            key={i}
            className="nj-leaf"
            d="M0 0 Q12 -16 28 -6 Q18 10 0 0Z"
            fill={i % 3 ? '#6fae4a' : '#d6e07a'}
            style={
              {
                '--x': `${rnd('nj-leaf', i, -200, 1500)}px`,
                '--y': `${rnd('nj-leaf-y', i, 60, 640)}px`,
                '--t': `${rnd('nj-leaf-t', i, 8, 15)}s`,
                '--d': `${-rnd('nj-leaf-d', i, 0, 15)}s`,
              } as Vars
            }
          />
        ))}
      </g>
    </Scenery>
  );
}

/** Sealed scroll with a spiral inside a throwing star. */
export function NinjaCardBack() {
  return (
    <CardBackSvg>
      <defs>
        <radialGradient id="njc-bg" cy="0.5">
          <stop offset="0" stopColor="#ff9a3a" />
          <stop offset="1" stopColor="#b83f14" />
        </radialGradient>
      </defs>
      <rect width="300" height="400" fill="url(#njc-bg)" />
      <g fill="none" stroke="#ffd98a" strokeWidth="4" opacity="0.32">
        {range(40, (i) => {
          const x = (i % 5) * 75 + (Math.floor(i / 5) % 2) * 37;
          const y = Math.floor(i / 5) * 54 + 22;
          return <path key={i} d={`M${x - 37} ${y} a37 37 0 0 1 74 0 M${x - 24} ${y} a24 24 0 0 1 48 0 M${x - 11} ${y} a11 11 0 0 1 22 0`} />;
        })}
      </g>
      <rect x="16" y="16" width="268" height="368" rx="16" fill="none" stroke="#1d2f57" strokeWidth="7" />
      <g fill="none" stroke="#1d2f57" strokeWidth="5" strokeLinecap="round">
        <Corners d="M0 34 Q2 2 34 0 M10 30 Q14 14 30 10" />
      </g>
      <g transform="translate(150 200)">
        <rect x="-86" y="-108" width="172" height="216" fill="#f8ecd0" stroke="#c49a5a" strokeWidth="4" />
        <path d="M-104 -124 H104 V-100 H-104Z M-104 100 H104 V124 H-104Z" fill="#1d2f57" />
        <path d="M-114 -120 H-104 V-104 H-114Z M104 -120 H114 V-104 H104Z M-114 104 H-104 V120 H-114Z M104 104 H114 V120 H104Z" fill="#e8b04a" />
        <g transform="rotate(20) scale(1.56)">
          <ShurikenShape fill="#2b3f6e" edge="#8fa4cf" />
        </g>
        <circle r="35" fill="#f8ecd0" stroke="#2b3f6e" strokeWidth="5" />
        <g transform="translate(-2 3) scale(0.5)" fill="none" stroke="#d8431e" strokeWidth="13" strokeLinecap="round">
          <path d={SPIRAL} />
        </g>
      </g>
    </CardBackSvg>
  );
}
