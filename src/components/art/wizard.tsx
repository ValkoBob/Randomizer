import { seededUnit } from '../../elimination';
import { CardBackSvg, HEIGHT, rnd, Scenery, type Vars, WIDTH } from './kit';

const STARS = Array.from({ length: 150 }, (_, i) => ({
  x: rnd('star-x', i, 0, WIDTH),
  // More of them higher up.
  y: rnd('star-y', i, 0, 1) ** 1.5 * 560,
  r: rnd('star-r', i, 0.5, 1.9),
  o: rnd('star-o', i, 0.35, 1),
  twinkle: i % 4 === 0,
}));

type TowerProps = { x: number; y: number; w: number; base: number; roof?: number; tone?: 'near' | 'far'; flag?: string; seed: number };

/** A round tower: walls down to `base`, a wider gallery and a cone (or battlements without a roof). */
function Tower({ x, y, w, base, roof = 0, tone = 'near', flag, seed }: TowerProps) {
  const near = tone === 'near';
  const eave = w * 0.14;
  const gallery = Math.min(20, w * 0.32);
  const cx = x + w / 2;
  const columns = Math.max(1, Math.floor(w / 24));
  const rows = Math.max(0, Math.floor((base - y - gallery - 30) / 46));
  const wall = near ? 'url(#wz-wall)' : 'url(#wz-wall-far)';
  return (
    <g>
      <rect x={x} y={y} width={w} height={base - y} fill={wall} />
      <rect x={x - eave * 0.6} y={y} width={w + eave * 1.2} height={gallery} fill={wall} />
      <rect x={x - eave * 0.6} y={y + gallery} width={w + eave * 1.2} height="3" fill="#080a1e" opacity="0.55" />
      {roof > 0 ? (
        <>
          <path d={`M${x - eave} ${y + 2} Q${cx - w * 0.16} ${y - roof * 0.42} ${cx} ${y - roof} Q${cx + w * 0.16} ${y - roof * 0.42} ${x + w + eave} ${y + 2} Q${cx} ${y + 9} ${x - eave} ${y + 2} Z`} fill={near ? 'url(#wz-roof)' : 'url(#wz-roof-far)'} />
          <path d={`M${cx} ${y - roof + 2} V${y - roof - 16}`} stroke="#0c0e26" strokeWidth="2" />
          {flag && (
            <path className="wz-flag" d={`M${cx} ${y - roof - 16} q9 -4 16 1 q6 4 12 0 v10 q-6 4 -12 0 q-7 -5 -16 -1 Z`} fill={flag} />
          )}
        </>
      ) : (
        <path d={Array.from({ length: Math.ceil(w / 14) }, (_, i) => `M${x - eave * 0.6 + i * 14} ${y - 8} h8 v9 h-8 Z`).join(' ')} fill={wall} />
      )}
      {Array.from({ length: rows * columns }, (_, i) => {
        const lit = seededUnit(`lit-${seed}`, i) < (near ? 0.62 : 0.45);
        const wx = x + (w * (0.5 + (i % columns))) / columns;
        const wy = y + gallery + 22 + Math.floor(i / columns) * 46;
        return (
          <path
            key={i}
            className={lit && i % 5 === 0 ? 'wz-window is-flickering' : 'wz-window'}
            d={`M${wx - 4} ${wy + 16} v-10 q0 -7 4 -9 q4 2 4 9 v10 Z`}
            fill={lit ? (i % 3 ? '#ffd27a' : '#ffb14a') : '#0b0d26'}
          />
        );
      })}
    </g>
  );
}

/** The great hall: a long wing with a steep roof, buttresses and tall windows. */
function Hall({ x, y, w, base }: { x: number; y: number; w: number; base: number }) {
  const bays = Math.round(w / 44);
  const bay = w / bays;
  return (
    <g>
      <path d={`M${x - 10} ${y} L${x + 18} ${y - 62} H${x + w - 18} L${x + w + 10} ${y} Z`} fill="url(#wz-roof)" />
      <path d={`M${x + 18} ${y - 62} H${x + w - 18}`} stroke="#5a63a6" strokeWidth="2.5" opacity="0.8" />
      <rect x={x} y={y} width={w} height={base - y} fill="url(#wz-wall)" />
      {Array.from({ length: bays }, (_, i) => {
        const cx = x + bay * (i + 0.5);
        return (
          <g key={i}>
            <path d={`M${cx - 10} ${y + 92} V${y + 40} Q${cx - 9} ${y + 22} ${cx} ${y + 14} Q${cx + 9} ${y + 22} ${cx + 10} ${y + 40} V${y + 92} Z`} fill="url(#wz-glass)" />
            <path d={`M${cx} ${y + 16} V${y + 92} M${cx - 10} ${y + 52} H${cx + 10} M${cx - 10} ${y + 72} H${cx + 10}`} stroke="#33224a" strokeWidth="1.8" />
          </g>
        );
      })}
      {Array.from({ length: bays + 1 }, (_, i) => (
        <path key={i} d={`M${x + bay * i - 4} ${y - 14} l4 -14 l4 14 V${base} h-8 Z`} fill="#23264f" />
      ))}
    </g>
  );
}

function Pine({ x, y, h }: { x: number; y: number; h: number }) {
  const w = h * 0.36;
  const tiers = [0, 0.2, 0.42, 0.66];
  return (
    <path
      d={tiers.map((t, i) => `M${x} ${y - h * (1 - t * 0.8)} L${x + (w / 2) * (0.42 + i * 0.2)} ${y - h * (0.66 - t * 0.86)} H${x - (w / 2) * (0.42 + i * 0.2)} Z`).join(' ')}
    />
  );
}

const PINES = Array.from({ length: 46 }, (_, i) => {
  const x = (i / 45) * WIDTH + rnd('pine-x', i, -14, 14);
  // Tall at the edges, low in the middle where the lake is.
  const edge = Math.abs(x / WIDTH - 0.5) * 2;
  return { x, h: 34 + edge ** 2 * 130 * rnd('pine-h', i, 0.6, 1.1) };
});

function CastleArt() {
  return (
    <Scenery focus="right">
      <defs>
        <linearGradient id="wz-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#070a24" />
          <stop offset="0.35" stopColor="#151b4d" />
          <stop offset="0.62" stopColor="#3a3a80" />
          <stop offset="0.8" stopColor="#7a5c96" />
          <stop offset="0.92" stopColor="#b07a8d" />
        </linearGradient>
        <linearGradient id="wz-wall" x1="0" x2="1">
          <stop offset="0" stopColor="#5a62a0" />
          <stop offset="0.22" stopColor="#343a72" />
          <stop offset="1" stopColor="#181b42" />
        </linearGradient>
        <linearGradient id="wz-wall-far" x1="0" x2="1">
          <stop offset="0" stopColor="#6a6cab" />
          <stop offset="1" stopColor="#3a3d78" />
        </linearGradient>
        <linearGradient id="wz-roof" x1="0" x2="1">
          <stop offset="0" stopColor="#4a4f8e" />
          <stop offset="0.4" stopColor="#23264f" />
          <stop offset="1" stopColor="#0f1130" />
        </linearGradient>
        <linearGradient id="wz-roof-far" x1="0" x2="1">
          <stop offset="0" stopColor="#575a99" />
          <stop offset="1" stopColor="#2d3066" />
        </linearGradient>
        <linearGradient id="wz-glass" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffe9a8" />
          <stop offset="1" stopColor="#ff9f3d" />
        </linearGradient>
        <linearGradient id="wz-lake" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#6d5a92" />
          <stop offset="0.35" stopColor="#2c2f68" />
          <stop offset="1" stopColor="#0a0d2a" />
        </linearGradient>
        <linearGradient id="wz-crag" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#2b2f5e" />
          <stop offset="1" stopColor="#0d102e" />
        </linearGradient>
        <radialGradient id="wz-moon" cx="0.4" cy="0.38">
          <stop offset="0" stopColor="#fffdf0" />
          <stop offset="0.75" stopColor="#f4e6bd" />
          <stop offset="1" stopColor="#dcc695" />
        </radialGradient>
        <radialGradient id="wz-moonglow">
          <stop offset="0" stopColor="#fdf2cf" stopOpacity="0.55" />
          <stop offset="0.35" stopColor="#c9b8e6" stopOpacity="0.2" />
          <stop offset="1" stopColor="#c9b8e6" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="wz-warm">
          <stop offset="0" stopColor="#ffb867" stopOpacity="0.4" />
          <stop offset="1" stopColor="#ffb867" stopOpacity="0" />
        </radialGradient>
      </defs>

      <rect width={WIDTH} height={HEIGHT} fill="url(#wz-sky)" />
      {STARS.map((s, i) => (
        <circle key={i} className={s.twinkle ? 'wz-star' : undefined} cx={s.x} cy={s.y} r={s.r} fill="#fff" opacity={s.o} style={s.twinkle ? { animationDelay: `${-(i % 9) * 0.6}s` } : undefined} />
      ))}

      <circle cx="205" cy="300" r="270" fill="url(#wz-moonglow)" />
      <circle cx="205" cy="300" r="72" fill="url(#wz-moon)" />
      <g fill="#c9b68a" opacity="0.4">
        <circle cx="182" cy="284" r="14" />
        <circle cx="226" cy="322" r="18" />
        <circle cx="232" cy="272" r="8" />
        <circle cx="190" cy="332" r="7" />
      </g>
      <g className="wz-clouds" fill="#8f86bd">
        <path d="M20 372 Q60 342 108 356 Q142 330 190 350 Q246 338 268 362 Q330 356 352 378 Q190 392 20 372 Z" opacity="0.42" />
        <path d="M880 236 Q930 212 978 224 Q1020 204 1072 224 Q1120 218 1150 240 Q1010 254 880 236 Z" opacity="0.22" />
        <path d="M430 176 Q474 158 520 168 Q566 152 610 172 Q650 170 668 184 Q540 196 430 176 Z" opacity="0.2" />
      </g>
      {/* An owl post crossing the moon */}
      <g className="wz-owl" fill="#0c0e2a">
        <path d="M0 0 Q-20 -22 -46 -14 Q-30 -8 -24 2 Q-14 -2 -6 8 Q-4 18 0 20 Q4 18 6 8 Q14 -2 24 2 Q30 -8 46 -14 Q20 -22 0 0 Z" />
        <circle cx="0" cy="0" r="7" />
        <rect x="-6" y="20" width="12" height="8" fill="#f3e4bd" />
      </g>

      {/* Mountains, paler the farther they are */}
      <path d="M0 640 L110 520 L190 590 L310 470 L420 600 L540 520 L680 630 L820 540 L960 640 L1120 530 L1280 620 L1420 500 L1600 610 V900 H0 Z" fill="#6a5d99" opacity="0.75" />
      <path d="M0 700 L140 590 L250 660 L380 570 L520 680 L660 620 L800 690 L980 620 L1140 700 L1330 600 L1600 700 V900 H0 Z" fill="#474680" />
      <path d="M310 470 L342 505 L322 500 L306 520 L290 496 L278 503 Z M380 570 L404 596 L384 592 L368 604 L356 590 Z M1420 500 L1452 532 L1428 526 L1410 540 L1388 524 Z" fill="#cfc8ea" opacity="0.5" />

      {/* The castle on its crag */}
      <circle cx="1310" cy="560" r="330" fill="url(#wz-warm)" />
      <Tower x={1075} y={478} w={38} base={720} roof={86} tone="far" seed={1} />
      <Tower x={1500} y={404} w={46} base={700} roof={110} tone="far" seed={2} />
      <Tower x={1262} y={330} w={50} base={640} roof={130} tone="far" seed={3} />
      <path d="M940 800 Q985 742 1050 726 Q1100 690 1180 690 H1560 Q1590 706 1600 720 V830 H930 Z" fill="url(#wz-crag)" />
      <Tower x={1330} y={286} w={74} base={700} roof={168} flag="#c2383f" seed={4} />
      <Tower x={1210} y={440} w={56} base={700} roof={120} flag="#d9a53a" seed={5} />
      <Tower x={1440} y={420} w={66} base={704} roof={0} seed={6} />
      <Hall x={1130} y={560} w={230} base={706} />
      <Tower x={1384} y={516} w={52} base={706} roof={96} seed={7} />
      <Tower x={1096} y={566} w={40} base={716} roof={92} flag="#3a68b8" seed={8} />
      <Tower x={1520} y={534} w={70} base={716} roof={130} flag="#2f8a5b" seed={9} />
      {/* Bridge to the shore */}
      <path d="M880 706 H1100 V724 H1086 V790 H1076 V752 Q1062 734 1048 752 V790 H1038 V752 Q1024 734 1010 752 V790 H1000 V752 Q986 734 972 752 V790 H962 V752 Q948 734 934 752 V790 H924 V724 H880 Z" fill="#23264f" />
      <path d="M880 706 H1100" stroke="#6d74b4" strokeWidth="2.5" />

      {/* Lake with the reflected lights */}
      <path d="M0 792 Q400 776 800 786 T1600 782 V900 H0 Z" fill="url(#wz-lake)" />
      <g className="wz-reflections" strokeLinecap="round" strokeWidth="3">
        <path d="M150 808 H262 M172 822 H240 M160 838 H252 M184 854 H226" stroke="#f7e7bb" opacity="0.55" />
        <path d="M1150 806 H1190 M1240 812 H1330 M1360 806 H1400 M1210 826 H1290 M1330 830 H1380 M1500 810 H1550 M1260 846 H1320" stroke="#ffb867" opacity="0.6" />
      </g>
      <path d="M0 846 Q220 812 430 868 Q800 908 1180 872 Q1400 824 1600 850 V900 H0 Z" fill="#070a20" />
      <g fill="#070a20">
        {PINES.map((p, i) => (
          <Pine key={i} x={p.x} y={HEIGHT} h={p.h + 20} />
        ))}
      </g>
    </Scenery>
  );
}

// Floating candles, % of the screen, clear of the title and the buttons; `s` is the scale: the far ones are smaller and dimmer.
const CANDLES = [
  { x: 2.5, y: 19, s: 0.9 },
  { x: 10, y: 17, s: 0.6 },
  { x: 16, y: 20, s: 1 },
  { x: 28, y: 20, s: 0.55 },
  { x: 43, y: 8, s: 0.7 },
  { x: 50, y: 5, s: 0.5 },
  { x: 57, y: 9, s: 0.8 },
  { x: 66, y: 5, s: 0.55 },
  { x: 70, y: 18, s: 0.65 },
  { x: 78, y: 21, s: 0.9 },
  { x: 96, y: 18, s: 0.8 },
];

/** Гаррі Поттер: a castle over a lake on a moonlit night, candles floating in the air. */
export function WizardBackdrop() {
  return (
    <>
      <CastleArt />
      {CANDLES.map(({ x, y, s }, i) => (
        <span key={i} className="wz-candle" style={{ left: `${x}%`, top: `${y}%`, '--s': s, '--d': `${-(i * 1.7) % 6}s` } as Vars}>
          <i />
        </span>
      ))}
    </>
  );
}

const corner = 'M0 0 H34 M0 0 V34 M6 6 Q28 8 28 28 Q8 28 6 6 M28 28 Q40 30 46 42 M28 28 Q30 40 42 46';

/** Burgundy card back with a gold frame and an owl carrying a sealed letter. */
export function WizardCardBack() {
  return (
    <CardBackSvg>
      <defs>
        <radialGradient id="wzc-cloth" cx="0.5" cy="0.45" r="0.75">
          <stop offset="0" stopColor="#8f2132" />
          <stop offset="0.6" stopColor="#5f101f" />
          <stop offset="1" stopColor="#330710" />
        </radialGradient>
        <pattern id="wzc-damask" width="44" height="44" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <path d="M22 4 Q32 14 22 24 Q12 14 22 4 Z M0 26 Q10 36 0 46 M44 26 Q34 36 44 46" fill="none" stroke="#e8c15a" strokeWidth="1" opacity="0.2" />
          <circle cx="22" cy="34" r="1.6" fill="#e8c15a" opacity="0.28" />
        </pattern>
        <linearGradient id="wzc-gold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fff0bd" />
          <stop offset="0.45" stopColor="#d9a53a" />
          <stop offset="0.7" stopColor="#f3d98f" />
          <stop offset="1" stopColor="#9a6a1c" />
        </linearGradient>
        <radialGradient id="wzc-night" cx="0.5" cy="0.35">
          <stop offset="0" stopColor="#4450a0" />
          <stop offset="1" stopColor="#0c1036" />
        </radialGradient>
        <linearGradient id="wzc-feather" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fffaf0" />
          <stop offset="1" stopColor="#d8c7b0" />
        </linearGradient>
      </defs>
      <rect width="300" height="400" fill="url(#wzc-cloth)" />
      <rect width="300" height="400" fill="url(#wzc-damask)" />
      <g fill="none" stroke="url(#wzc-gold)">
        <rect x="14" y="14" width="272" height="372" rx="12" strokeWidth="3.5" />
        <rect x="22" y="22" width="256" height="356" rx="8" strokeWidth="1.2" />
        <g strokeWidth="2.2" strokeLinecap="round">
          <path d={corner} transform="translate(28 28)" />
          <path d={corner} transform="translate(272 28) scale(-1 1)" />
          <path d={corner} transform="translate(28 372) scale(1 -1)" />
          <path d={corner} transform="translate(272 372) scale(-1 -1)" />
          <path d="M96 48 Q150 30 204 48 M96 352 Q150 370 204 352" />
        </g>
      </g>
      <g fill="url(#wzc-gold)">
        <path d="M150 36 l4 10 l10 4 l-10 4 l-4 10 l-4 -10 l-10 -4 l10 -4 Z M150 336 l4 10 l10 4 l-10 4 l-4 10 l-4 -10 l-10 -4 l10 -4 Z" />
      </g>

      {/* Medallion: night sky with a crescent */}
      <circle cx="150" cy="200" r="98" fill="url(#wzc-gold)" />
      <circle cx="150" cy="200" r="91" fill="#4a0c18" />
      <circle cx="150" cy="200" r="87" fill="url(#wzc-night)" stroke="url(#wzc-gold)" strokeWidth="1.5" />
      <path d="M196 132 A34 34 0 1 0 222 186 A28 28 0 1 1 196 132 Z" fill="#f7e3a4" opacity="0.92" />
      <g fill="#fff4cf">
        <path d="M94 150 l2.4 6 l6 2.4 l-6 2.4 l-2.4 6 l-2.4 -6 l-6 -2.4 l6 -2.4 Z" />
        <circle cx="116" cy="130" r="1.8" />
        <circle cx="82" cy="196" r="1.8" />
        <circle cx="222" cy="214" r="2" />
        <circle cx="150" cy="122" r="1.5" />
        <circle cx="90" cy="226" r="1.4" />
      </g>

      {/* Owl */}
      <path d="M126 262 L118 290 L134 280 L142 294 L150 280 L158 294 L166 280 L182 290 L174 262 Z" fill="#b9a68d" />
      <path d="M150 150 Q190 150 192 202 Q194 250 150 272 Q106 250 108 202 Q110 150 150 150 Z" fill="url(#wzc-feather)" />
      <path d="M112 186 Q92 214 108 262 Q126 252 128 214 Q126 196 112 186 Z M188 186 Q208 214 192 262 Q174 252 172 214 Q174 196 188 186 Z" fill="#a78f74" />
      <path d="M104 214 q10 8 22 4 M104 230 q10 8 21 4 M106 246 q8 6 15 2 M196 214 q-10 8 -22 4 M196 230 q-10 8 -21 4 M194 246 q-8 6 -15 2" fill="none" stroke="#6f5a45" strokeWidth="2" />
      <path d="M136 214 q4 6 8 0 M156 214 q4 6 8 0 M146 224 q4 6 8 0 M134 230 q4 6 8 0 M158 230 q4 6 8 0" fill="none" stroke="#a78f74" strokeWidth="2.4" strokeLinecap="round" />
      <path d="M112 166 L108 136 Q126 142 136 152 M188 166 L192 136 Q174 142 164 152" fill="#e9dcc6" />
      <path d="M150 158 Q138 146 122 154 Q106 166 116 186 Q128 202 150 190 Q172 202 184 186 Q194 166 178 154 Q162 146 150 158 Z" fill="#fffdf6" stroke="#c9b496" strokeWidth="1.6" />
      <g>
        <circle cx="132" cy="173" r="12" fill="#e9a21f" stroke="#5a3a14" strokeWidth="2" />
        <circle cx="168" cy="173" r="12" fill="#e9a21f" stroke="#5a3a14" strokeWidth="2" />
        <circle cx="133" cy="173" r="6.5" fill="#160d08" />
        <circle cx="167" cy="173" r="6.5" fill="#160d08" />
        <circle cx="135.5" cy="170" r="2.2" fill="#fff" />
        <circle cx="169.5" cy="170" r="2.2" fill="#fff" />
      </g>
      <path d="M150 178 Q157 184 150 197 Q143 184 150 178 Z" fill="#54402c" />
      {/* Letter */}
      <g transform="rotate(-5 150 254)">
        <rect x="118" y="234" width="64" height="42" rx="2" fill="#f3e2b8" stroke="#a88a55" strokeWidth="1.5" />
        <path d="M118 235 L150 260 L182 235" fill="none" stroke="#a88a55" strokeWidth="1.5" />
        <circle cx="150" cy="258" r="8.5" fill="#b3202f" stroke="#7d0f1c" strokeWidth="1.5" />
        <path d="M150 253 l1.6 3.4 l3.6 0.4 l-2.7 2.5 l0.8 3.7 l-3.3 -1.9 l-3.3 1.9 l0.8 -3.7 l-2.7 -2.5 l3.6 -0.4 Z" fill="#f0a8a0" />
      </g>
      <path d="M134 238 q-4 -10 4 -10 q6 2 4 10 M158 238 q-2 -8 4 -10 q8 0 4 10" fill="#e9a21f" stroke="#8a5a14" strokeWidth="1.4" />
    </CardBackSvg>
  );
}
