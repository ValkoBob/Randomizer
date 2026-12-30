import { BareTree, CardBackSvg, Corners, growTree, range, rnd, Scenery, type Vars } from './kit';
import { Pumpkin, PumpkinDefs } from './Pumpkin';

const STARS = range(90, (i) => ({ x: rnd('hw-x', i, 0, 1600), y: rnd('hw-y', i, 0, 1) ** 1.4 * 420, r: rnd('hw-r', i, 0.5, 1.6), o: rnd('hw-o', i, 0.25, 0.8) }));
const OAK = growTree('oak', 96, 900, 190, 46, 7, 0.1);
const ELM = growTree('elm', 1545, 900, 150, 30, 7, -0.16);
const SAPLING = growTree('sapling', 1060, 712, 42, 7, 6, 0.06);

const BAT = 'M0 0 Q4 -7 7 0 Q24 -16 46 -6 Q36 -3 34 7 Q26 1 20 8 Q12 4 3.5 14 Q-5 4 -13 8 Q-19 1 -27 7 Q-29 -3 -39 -6 Q-17 -16 0 0 Z';
const BATS = [
  { x: 1090, y: 190, s: 0.9 },
  { x: 1370, y: 330, s: 0.7 },
  { x: 1330, y: 120, s: 0.5 },
  { x: 420, y: 230, s: 0.65 },
  { x: 300, y: 130, s: 0.45 },
];

const GRAVES = [
  { x: 330, y: 742, s: 1, t: -4 },
  { x: 432, y: 764, s: 1.2, t: 5 },
  { x: 548, y: 748, s: 0.9, t: -7, cross: true },
  { x: 660, y: 770, s: 1.15, t: 3 },
  { x: 790, y: 752, s: 0.85, t: 6 },
  { x: 890, y: 772, s: 1.1, t: -5, cross: true },
];

const litWindow = (x: number, y: number, w = 16, h = 26, flicker = false) => (
  <g key={`${x}-${y}`} className={flicker ? 'hw-window' : undefined}>
    <path d={`M${x} ${y + h} V${y + 7} Q${x + w / 2} ${y - 5} ${x + w} ${y + 7} V${y + h} Z`} fill="#ffb03b" />
    <path d={`M${x + w / 2} ${y} V${y + h} M${x} ${y + h / 2} h${w}`} stroke="#1b0b26" strokeWidth="2" />
  </g>
);

/** A crooked manor on the hill, black against the moon. */
function Manor() {
  return (
    <g transform="translate(1150 372)">
      <g fill="#150820">
        <path d="M58 330 L52 150 L176 144 L180 330 Z" />
        <path d="M36 158 L108 66 L192 150 Z" />
        <path d="M176 330 L172 196 L282 200 L286 330 Z" />
        <path d="M158 206 L226 134 L300 210 Z" />
        <path d="M96 100 L100 -4 L152 -2 L150 110 Z" />
        <path d="M84 4 L130 -92 L168 6 Q126 -8 84 4 Z" />
        <path d="M130 -90 V-122 M130 -112 l16 5 l-16 6" stroke="#150820" strokeWidth="3" />
        <path d="M250 158 V112 H272 V186 Z M245 106 h32 v8 h-32 Z" />
        <path d="M4 330 L10 236 L62 232 V330 Z" />
        <path d="M-10 242 L34 196 L74 236 Z" />
        <path d="M80 330 v-10 h-12 v-6 h110 v6 h-12 v10 Z" />
      </g>
      <path d="M36 158 L108 66 L192 150 M84 4 L130 -92 L168 6 M158 206 L226 134 L300 210 M-10 242 L34 196 L74 236" fill="none" stroke="#5b3a78" strokeWidth="2.5" opacity="0.8" />
      {litWindow(116, 24, 18, 34, true)}
      {litWindow(78, 178)}
      {litWindow(134, 176, 18, 28, true)}
      {litWindow(100, 112, 16, 22)}
      {litWindow(200, 226, 16, 26, true)}
      {litWindow(240, 228)}
      {litWindow(26, 260, 14, 24)}
      <path d="M104 314 V270 Q120 246 136 270 V314 Z" fill="#3c1f10" stroke="#ffb03b" strokeWidth="2" />
      <circle cx="130" cy="292" r="2" fill="#ffd36b" />
    </g>
  );
}

/** Гелловін: a manor under a huge moon, a graveyard in the mist, carved pumpkins by the fence. */
export function HalloweenBackdrop() {
  return (
    <Scenery focus="right">
      <PumpkinDefs />
      <defs>
        <linearGradient id="hw-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#0d0520" />
          <stop offset="0.45" stopColor="#2a1048" />
          <stop offset="0.72" stopColor="#57204f" />
          <stop offset="0.86" stopColor="#8a3a3a" />
        </linearGradient>
        <radialGradient id="hw-halo">
          <stop offset="0.3" stopColor="#ffb458" stopOpacity="0.6" />
          <stop offset="0.6" stopColor="#ff8a3a" stopOpacity="0.16" />
          <stop offset="1" stopColor="#ff7a1a" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="hw-moon" cx="0.4" cy="0.35" r="0.75">
          <stop offset="0" stopColor="#fff3cf" />
          <stop offset="0.6" stopColor="#ffcf80" />
          <stop offset="1" stopColor="#e08a3a" />
        </radialGradient>
        <linearGradient id="hw-hill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#2a1238" />
          <stop offset="1" stopColor="#10061a" />
        </linearGradient>
        <linearGradient id="hw-ground" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#1c0d24" />
          <stop offset="1" stopColor="#07030c" />
        </linearGradient>
        <linearGradient id="hw-stone" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#6d5f80" />
          <stop offset="1" stopColor="#2a2036" />
        </linearGradient>
        <radialGradient id="hw-glow">
          <stop offset="0" stopColor="#ffa63a" stopOpacity="0.55" />
          <stop offset="1" stopColor="#ff7a1a" stopOpacity="0" />
        </radialGradient>
        <filter id="hw-soft" x="-20%" y="-60%" width="140%" height="220%">
          <feGaussianBlur stdDeviation="16" />
        </filter>
      </defs>

      <rect width="1600" height="900" fill="url(#hw-sky)" />
      {STARS.map(({ x, y, r, o }, i) => (
        <circle key={i} cx={x} cy={y} r={r} fill="#ffe9d0" opacity={o} />
      ))}
      <circle cx="1262" cy="270" r="380" fill="url(#hw-halo)" />
      <circle cx="1262" cy="270" r="142" fill="url(#hw-moon)" />
      <g fill="#c9803c" opacity="0.3">
        <ellipse cx="1212" cy="226" rx="32" ry="26" />
        <ellipse cx="1310" cy="306" rx="42" ry="32" />
        <circle cx="1292" cy="206" r="14" />
        <circle cx="1222" cy="326" r="18" />
        <circle cx="1340" cy="236" r="10" />
      </g>
      <g filter="url(#hw-soft)">
        <g className="hw-cloud" fill="#1d0b34" opacity="0.8">
          <ellipse cx="1180" cy="322" rx="190" ry="18" />
          <ellipse cx="1360" cy="212" rx="150" ry="13" />
          <ellipse cx="760" cy="150" rx="260" ry="22" />
        </g>
        <g className="hw-cloud is-slow" fill="#4a1f5c" opacity="0.55">
          <ellipse cx="300" cy="320" rx="300" ry="28" />
          <ellipse cx="900" cy="410" rx="320" ry="24" />
        </g>
      </g>

      <path d="M0 640 Q180 560 380 622 T760 600 T1120 650 T1600 590 V900 H0 Z" fill="#3a1846" opacity="0.8" />
      <path d="M700 900 Q880 730 1080 700 Q1260 664 1440 706 Q1540 726 1600 770 V900 Z" fill="url(#hw-hill)" />
      <path d="M1270 702 Q1250 760 1150 800 Q1060 836 1010 900 H1140 Q1160 840 1240 802 Q1310 768 1296 702 Z" fill="#6b4a52" opacity="0.35" />
      <Manor />
      <BareTree limbs={SAPLING} stroke="#150820" />

      <path d="M0 760 Q260 700 560 752 T1080 800 T1600 790 V900 H0 Z" fill="url(#hw-ground)" />
      {GRAVES.map(({ x, y, s, t, cross }, i) => (
        <g key={i} transform={`translate(${x} ${y}) rotate(${t}) scale(${s})`}>
          {cross ? (
            <path d="M-6 6 V-34 H-22 V-46 H-6 V-64 H6 V-46 H22 V-34 H6 V6 Z" fill="url(#hw-stone)" />
          ) : (
            <>
              <path d="M-22 6 V-38 Q-22 -62 0 -62 Q22 -62 22 -38 V6 Z" fill="url(#hw-stone)" />
              <path d="M-11 -38 h22 M-11 -28 h22 M-7 -18 h14" stroke="#2a2036" strokeWidth="2.4" />
            </>
          )}
        </g>
      ))}

      <g filter="url(#hw-soft)">
        <g className="hw-fog" fill="#b79ac8" opacity="0.2">
          <ellipse cx="420" cy="772" rx="420" ry="24" />
          <ellipse cx="1120" cy="762" rx="380" ry="20" />
        </g>
        <g className="hw-fog is-slow" fill="#d9b7c4" opacity="0.14">
          <ellipse cx="760" cy="812" rx="560" ry="26" />
        </g>
      </g>

      {BATS.map(({ x, y, s }, i) => (
        <g key={i} transform={`translate(${x} ${y}) scale(${s})`}>
          <g className="hw-bat" style={{ '--d': `${-i * 2.3}s` } as Vars}>
            <path d={BAT} fill="#12061c" />
          </g>
        </g>
      ))}

      <BareTree limbs={OAK} stroke="#0b0412" />
      <BareTree limbs={ELM} stroke="#0b0412" />
      <path d="M0 862 Q400 826 800 862 T1600 852 V900 H0 Z" fill="#07030c" />
      <g stroke="#0b0412" strokeWidth="5" fill="#0b0412">
        {range(19, (i) => {
          const x = 190 + i * 30;
          const y = 836 + Math.sin(i * 0.9) * 3;
          return <path key={i} d={`M${x} 884 V${y - 44} m-5 2 l5 -15 l5 15 Z`} />;
        })}
        <path d="M176 812 H746 M176 852 H746" />
      </g>
      {[
        { x: 178, y: 792, s: 0.62, f: 0 },
        { x: 286, y: 824, s: 0.4, f: 3 },
        { x: 1318, y: 788, s: 0.64, f: 1 },
        { x: 1236, y: 822, s: 0.42, f: 2 },
        { x: 1440, y: 826, s: 0.4, f: 3 },
      ].map(({ x, y, s, f }, i) => (
        <g key={i} transform={`translate(${x} ${y}) scale(${s})`}>
          <circle className="hw-glow" cx="100" cy="120" r="190" fill="url(#hw-glow)" style={{ '--d': `${-i * 0.7}s` } as Vars} />
          <Pumpkin face={f} />
        </g>
      ))}
    </Scenery>
  );
}

/** Violet card back: a pumpkin inside a spider's web, bats around it. */
export function HalloweenCardBack() {
  const spokes = range(12, (i) => (i * Math.PI) / 6);
  const ring = (r: number) =>
    spokes
      .map((a, i) => {
        const b = a + Math.PI / 6;
        const m = (a + b) / 2;
        const p = (t: number, k: number) => `${(150 + Math.cos(t) * k).toFixed(1)} ${(200 + Math.sin(t) * k).toFixed(1)}`;
        return `${i ? '' : `M${p(a, r)}`} Q${p(m, r * 0.86)} ${p(b, r)}`;
      })
      .join(' ');
  return (
    <CardBackSvg>
      <PumpkinDefs />
      <defs>
        <radialGradient id="hwc-bg" cx="0.5" cy="0.5" r="0.75">
          <stop offset="0" stopColor="#6d3a9a" />
          <stop offset="0.5" stopColor="#35145a" />
          <stop offset="1" stopColor="#12051f" />
        </radialGradient>
        <radialGradient id="hwc-glow">
          <stop offset="0" stopColor="#ffb040" stopOpacity="0.85" />
          <stop offset="1" stopColor="#ff7a1a" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="hwc-line" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ffd08a" />
          <stop offset="0.5" stopColor="#f07a1e" />
          <stop offset="1" stopColor="#ffc070" />
        </linearGradient>
      </defs>
      <rect width="300" height="400" fill="url(#hwc-bg)" />
      <g fill="none" stroke="#d9c4f0" strokeWidth="1.3" opacity="0.5">
        <path d={spokes.map((a) => `M150 200 L${(150 + Math.cos(a) * 260).toFixed(1)} ${(200 + Math.sin(a) * 260).toFixed(1)}`).join(' ')} />
        {[74, 104, 134, 166, 200, 236].map((r) => (
          <path key={r} d={ring(r)} />
        ))}
      </g>
      <g fill="none" stroke="url(#hwc-line)">
        <rect x="14" y="14" width="272" height="372" rx="12" strokeWidth="3.5" />
        <rect x="22" y="22" width="256" height="356" rx="8" strokeWidth="1.2" />
        <g strokeWidth="2.2" strokeLinecap="round">
          <Corners d="M0 34 Q4 4 34 0 M0 18 Q10 10 18 0 M0 0 L30 30 M30 30 q10 -4 14 4 M30 30 q-4 10 4 14" />
        </g>
      </g>
      <circle cx="150" cy="206" r="122" fill="url(#hwc-glow)" />
      <g transform="translate(66 128) scale(0.84)">
        <Pumpkin face={0} />
      </g>
      <g fill="#12051f">
        <path d={BAT} transform="translate(147 74) scale(1.1)" />
        <path d={BAT} transform="translate(84 104) scale(0.6) rotate(-14)" />
        <path d={BAT} transform="translate(216 104) scale(0.6) rotate(14)" />
        <path d={BAT} transform="translate(147 328) scale(0.9)" />
      </g>
      <path d="M232 22 V104" stroke="#d9c4f0" strokeWidth="1.4" />
      <g transform="translate(232 112)">
        <path d="M-5 -2 q-13 -8 -16 2 M-5 2 q-14 -1 -15 9 M-4 5 q-9 5 -7 13 M5 -2 q13 -8 16 2 M5 2 q14 -1 15 9 M4 5 q9 5 7 13" fill="none" stroke="#0b0312" strokeWidth="2.2" />
        <circle r="8" fill="#0b0312" />
        <path d="M-3 -2 h1 M3 -2 h1" stroke="#ff7a1a" strokeWidth="3" strokeLinecap="round" />
      </g>
    </CardBackSvg>
  );
}
