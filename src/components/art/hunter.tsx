import { BareTree, CardBackSvg, Corners, growTree, range, rnd, Scenery, type Vars } from './kit';

const TREE_LEFT = growTree('wt-left', 20, 900, 175, 40, 6, 0.14);
const TREE_RIGHT = growTree('wt-right', 1590, 900, 170, 38, 6, -0.16);

/** Silver medallion with a snarling lynx, radius about 50: my own beast for the hunters' guild. */
export function BeastMedal() {
  return (
    <>
      <circle r="50" fill="#5a636b" />
      <circle r="46" fill="#aeb8bf" />
      <circle r="39" fill="#3a434b" />
      <g stroke="#dfe6ea" strokeWidth="2">
        {range(24, (i) => (
          <path key={i} d="M0 -45 V-41" transform={`rotate(${i * 15})`} />
        ))}
      </g>
      <path
        d="M-24 -32 L-15 -15 Q0 -21 15 -15 L24 -32 L27 -4 L35 8 L25 10 L28 20 L17 19 L10 31 H-10 L-17 19 L-28 20 L-25 10 L-35 8 L-27 -4Z"
        fill="#cfd8dd"
      />
      <path d="M0 -18 L15 -15 L24 -32 L27 -4 L35 8 L25 10 L28 20 L17 19 L10 31 H0Z" fill="#8c979f" />
      <path d="M-19 -5 L-5 2 L-15 5Z M19 -5 L5 2 L15 5Z" fill="#ffb02e" />
      <path d="M-5 7 H5 L0 13Z" fill="#20272d" />
      <path d="M-13 16 Q0 11 13 16 L9 27 H-9Z" fill="#20272d" />
      <path d="M-10 15 L-7 23 L-4 14Z M10 15 L7 23 L4 14Z M-6 27 L-3 21 L0 27Z M6 27 L3 21 L0 27Z" fill="#fff" />
    </>
  );
}

/** Sword pointing up, blade tip at (0, -150), pommel at (0, 62). */
export function Sword({ silver = false }: { silver?: boolean }) {
  return (
    <>
      <path d="M-8 0 V-126 L0 -150 L8 -126 V0Z" fill={silver ? '#e6eef2' : '#a5afb6'} />
      <path d="M0 0 V-150 L8 -126 V0Z" fill={silver ? '#aebcc6' : '#747f88'} />
      <path d="M0 -10 V-116" stroke={silver ? '#7fd0e8' : '#59636b'} strokeWidth="2.4" />
      <path d="M-34 -6 Q-20 4 0 0 Q20 4 34 -6 L36 6 Q20 14 0 12 Q-20 14 -36 6Z" fill={silver ? '#c9a24a' : '#5f5348'} />
      <rect x="-5" y="10" width="10" height="42" fill="#4a2a1c" />
      <path d="M-5 18 L5 24 M-5 28 L5 34 M-5 38 L5 44" stroke="#8a5a3a" strokeWidth="2.4" />
      <circle cy="57" r="9" fill={silver ? '#c9a24a' : '#7b6d5e'} />
    </>
  );
}

/** Rune-like hand signs of my own; each fits a 60-unit square. */
export const SIGNS = [
  'M0 -26 L24 18 H-24Z M0 -8 V18',
  'M0 26 L-24 -18 H24Z M-12 4 H12',
  'M-20 -22 V22 M20 -22 V22 M-20 0 L20 0 M0 -14 V14',
  'M0 -26 L22 0 L0 26 L-22 0Z M-22 0 H22',
  'M-22 20 L0 -24 L22 20 M-14 4 H14 M0 4 V24',
];

function Castle() {
  return (
    <g transform="translate(1130 520)" fill="#2c3f45">
      <path d="M-230 60 Q-150 -40 -80 -60 H110 Q190 -20 250 60Z" fill="#33484d" />
      <path d="M-90 -50 V-160 H-40 V-120 H30 V-210 H84 V-110 H120 V-50Z" />
      <path d="M-96 -158 V-178 H-84 V-168 H-71 V-178 H-59 V-168 H-46 V-178 H-34 V-158Z M24 -208 V-230 H37 V-219 H50 V-230 H64 V-219 H77 V-230 H90 V-208Z" />
      <path d="M-120 -50 V-108 H-92 V-50Z M116 -50 V-140 L132 -176 L148 -140 V-50Z" />
      <g fill="#ffc56a" className="wt-lit">
        <path d="M-70 -134 h9 v16 h-9Z M50 -186 h10 v18 h-10Z M50 -140 h10 v18 h-10Z M128 -128 h8 v15 h-8Z M-8 -96 h10 v17 h-10Z" />
      </g>
    </g>
  );
}

/** Horse standing by a signpost, facing left; hooves at y 0. */
function Horse() {
  return (
    <g>
      <path d="M-74 0 L-70 -70 L-52 -100 L-40 -70 L-52 0Z M-40 0 L-34 -80 H-14 L-24 0Z M62 0 L60 -66 L84 -90 L88 -52 L78 0Z M90 0 L92 -60 L106 -80 L108 0Z" fill="#4a2a1c" />
      <path d="M-84 -112 Q-94 -176 -128 -206 L-168 -178 Q-184 -176 -184 -192 L-150 -234 L-134 -250 L-126 -236 Q-84 -224 -58 -156 Q10 -140 74 -158 Q116 -150 112 -96 Q100 -56 50 -66 Q0 -48 -50 -68 Q-80 -78 -84 -112Z" fill="#7a4428" />
      <path d="M-134 -248 Q-84 -238 -56 -156 L-72 -150 Q-84 -206 -126 -232Z" fill="#20140f" />
      <path d="M106 -140 Q142 -120 132 -40 Q118 -58 112 -100Z" fill="#20140f" />
      <path d="M-142 -222 L-160 -180 M-150 -232 Q-130 -214 -124 -200" stroke="#20140f" strokeWidth="5" fill="none" />
      <circle cx="-146" cy="-222" r="4" fill="#120b08" />
      <path d="M-24 -150 Q6 -172 44 -156 L48 -120 Q10 -108 -26 -118Z" fill="#8f2f28" />
      <path d="M-22 -156 Q4 -150 22 -154 Q40 -174 50 -156 L46 -140 Q10 -130 -18 -140Z" fill="#2c1a12" />
      <rect x="46" y="-140" width="42" height="42" rx="8" fill="#5a3a24" />
      <path d="M46 -124 H88" stroke="#c9a24a" strokeWidth="4" />
    </g>
  );
}

/** Rotting swamp at sunset: a castle on the hill, a horse by the signpost, a campfire with two swords. */
export function HunterBackdrop() {
  return (
    <Scenery>
      <defs>
        <linearGradient id="wt-sky" x2="0" y2="1">
          <stop offset="0" stopColor="#1c2f38" />
          <stop offset="0.4" stopColor="#4d6a68" />
          <stop offset="0.68" stopColor="#e0a45c" />
        </linearGradient>
        <linearGradient id="wt-bog" x2="0" y2="1">
          <stop offset="0" stopColor="#8a8456" />
          <stop offset="1" stopColor="#1f3434" />
        </linearGradient>
        <radialGradient id="wt-fire">
          <stop offset="0" stopColor="#ffb04a" stopOpacity="0.7" />
          <stop offset="1" stopColor="#ffb04a" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="1600" height="900" fill="url(#wt-sky)" />
      <circle cx="640" cy="500" r="230" fill="#ffd58a" opacity="0.22" />
      <circle cx="640" cy="500" r="70" fill="#ffe6ae" />
      <g fill="#253a42" opacity="0.6">
        {range(7, (i) => (
          <ellipse key={i} className="wt-drift" cx={rnd('wt-cloud', i, 0, 1600)} cy={rnd('wt-cloud-y', i, 50, 330)} rx={rnd('wt-cloud-w', i, 140, 300)} ry={rnd('wt-cloud-h', i, 10, 24)} style={{ '--d': `${-i * 8}s` } as Vars} />
        ))}
      </g>
      <path d="M0 560 L160 430 L290 520 L430 400 L600 560 L760 470 L900 560 L1300 480 L1460 400 L1600 500 V700 H0Z" fill="#4b625f" />
      <Castle />
      <path d="M0 610 Q400 550 800 590 T1600 570 V760 H0Z" fill="#2b4140" />
      <path d="M0 660 H1600 V900 H0Z" fill="url(#wt-bog)" />
      <g stroke="#f0c98a" strokeWidth="4" opacity="0.45">
        {range(12, (i) => (
          <path key={i} d={`M${rnd('wt-ripple', i, 380, 1060)} ${676 + i * 15} h${rnd('wt-ripple-w', i, 40, 170)}`} />
        ))}
      </g>
      {[
        [420, 720, 0.8],
        [560, 676, 0.5],
        [1040, 700, 0.65],
      ].map(([x, y, s]) => (
        <g key={x} transform={`translate(${x} ${y}) scale(${s})`}>
          <path d="M-18 0 Q-8 -80 -20 -190 L-60 -240 M-14 -120 L40 -180 L44 -220 M18 0 Q6 -90 4 -200 L22 -260 M-18 0 H18 L4 -190 H-18Z" stroke="#1a2726" strokeWidth="12" fill="#1a2726" strokeLinecap="round" />
          <path d="M-60 6 Q0 -10 60 6" stroke="#b9a86c" strokeWidth="5" fill="none" opacity="0.6" />
        </g>
      ))}
      {range(5, (i) => (
        <circle key={i} className="wt-wisp" cx={480 + i * 130} cy={rnd('wt-wisp', i, 640, 740)} r="7" fill="#a8ffd8" style={{ '--d': `${-i * 1.1}s` } as Vars} />
      ))}
      <path d="M0 780 Q200 720 430 830 Q560 890 700 900 H0Z M1600 770 Q1380 730 1180 830 Q1040 890 900 900 H1600Z" fill="#1d2a22" />
      <BareTree limbs={TREE_LEFT} stroke="#121b1a" />
      <BareTree limbs={TREE_RIGHT} stroke="#121b1a" />
      <g transform="translate(140 850)">
        <Horse />
      </g>
      <g transform="translate(290 860)">
        <path d="M-9 0 V-240 H9 V0Z" fill="#4a3323" />
        <path d="M-64 -226 H40 L58 -208 L40 -190 H-64Z M58 -174 H-38 L-56 -156 L-38 -138 H58Z" fill="#8a6440" stroke="#3a2618" strokeWidth="4" />
        <path d="M-44 -208 H24 M-22 -156 H40" stroke="#3a2618" strokeWidth="5" strokeDasharray="12 7" />
      </g>
      <g transform="translate(1430 850)">
        <circle r="210" cy="-30" fill="url(#wt-fire)" className="wt-lit" />
        <path d="M-60 4 L50 -18 M60 4 L-50 -18" stroke="#4a2f20" strokeWidth="16" strokeLinecap="round" />
        <path className="wt-flame" d="M-42 -8 Q-52 -52 -22 -76 Q-18 -54 -6 -112 Q22 -78 22 -58 Q34 -66 32 -84 Q58 -44 40 -8Z" fill="#ff8f3a" />
        <path className="wt-flame" d="M-20 -8 Q-24 -36 -4 -62 Q20 -36 18 -8Z" fill="#ffe08a" style={{ '--d': '-0.3s' } as Vars} />
        <g fill="#5d6764">
          {[-74, -44, -10, 26, 60].map((x) => (
            <ellipse key={x} cx={x} cy="8" rx="19" ry="12" />
          ))}
        </g>
        <g transform="translate(-112 -48) rotate(172) scale(1.05)">
          <Sword />
        </g>
        <g transform="translate(-78 -52) rotate(190) scale(1.1)">
          <Sword silver />
        </g>
        <path d="M-130 30 Q-96 4 -58 30Z" fill="#1d2a22" />
      </g>
      <g stroke="#3f5a3a" strokeWidth="6" strokeLinecap="round">
        {range(26, (i) => {
          const x = i < 13 ? 330 + i * 17 : 1000 + (i - 13) * 21;
          return <path key={i} d={`M${x} 900 q${rnd('wt-reed', i, -14, 14)} -40 ${rnd('wt-reed-x', i, -18, 18)} ${rnd('wt-reed-y', i, -96, -50)}`} fill="none" />;
        })}
      </g>
    </Scenery>
  );
}

/** Dark leather with crossed swords behind the lynx medallion. */
export function HunterCardBack() {
  return (
    <CardBackSvg>
      <defs>
        <radialGradient id="wtc-bg">
          <stop offset="0" stopColor="#5c3a2a" />
          <stop offset="1" stopColor="#1e1410" />
        </radialGradient>
      </defs>
      <rect width="300" height="400" fill="url(#wtc-bg)" />
      <g stroke="#120b08" strokeWidth="3" opacity="0.45">
        {range(15, (i) => (
          <path key={i} d={`M${-190 + i * 44} 0 L${10 + i * 44} 400 M${10 + i * 44} 0 L${-190 + i * 44} 400`} />
        ))}
      </g>
      <rect x="16" y="16" width="268" height="368" rx="16" fill="none" stroke="#aeb8bf" strokeWidth="6" />
      <rect x="27" y="27" width="246" height="346" rx="9" fill="none" stroke="#c0392f" strokeWidth="2.5" />
      <g fill="#aeb8bf">
        <Corners d="M0 0 H50 L34 12 L30 30 L12 34 L0 50Z" />
      </g>
      <g transform="translate(150 200) rotate(38) translate(0 52) scale(1.12)">
        <Sword />
      </g>
      <g transform="translate(150 200) rotate(-38) translate(0 52) scale(1.12)">
        <Sword silver />
      </g>
      <g transform="translate(150 200) scale(1.5)">
        <BeastMedal />
      </g>
    </CardBackSvg>
  );
}
