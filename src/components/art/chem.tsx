import { CardBackSvg, Corners, range, rnd, Scenery, type Vars } from './kit';

/** A blue crystal shard standing on (x, y). */
function Crystal({ x, y, s = 1, tilt = 0 }: { x: number; y: number; s?: number; tilt?: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${tilt}) scale(${s})`}>
      <path d="M-13 0 L-17 -34 L-3 -62 L12 -38 L13 0Z" fill="#59c4ea" />
      <path d="M-13 0 L-17 -34 L-3 -62 L-3 0Z" fill="#b9ecff" />
      <path d="M-3 -62 L12 -38 L5 -32 L-3 -40Z" fill="#e8faff" />
    </g>
  );
}

function Saguaro({ x, y, s }: { x: number; y: number; s: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} fill="none" strokeLinecap="round">
      <g stroke="#2f4a26" strokeWidth="30">
        <path d="M0 0 V-190 M0 -80 H-46 Q-54 -80 -54 -94 V-140 M0 -56 H42 Q52 -56 52 -70 V-128" />
      </g>
      <g stroke="#55763a" strokeWidth="5">
        <path d="M-7 -4 V-190 M5 -4 V-186 M-60 -96 V-140 M46 -72 V-126" />
      </g>
    </g>
  );
}

/** Old camper van with an awning and steam coming out of the roof vent. */
function Camper() {
  return (
    <g transform="translate(1180 520)">
      <g fill="#dfe8d8">
        {range(4, (i) => (
          <circle key={i} className="bb-steam" cx={196 + i * 4} cy="-6" r={18 + i * 4} style={{ '--d': `${-i * 1.1}s` } as Vars} />
        ))}
      </g>
      <ellipse cx="206" cy="258" rx="250" ry="20" fill="#3a2410" opacity="0.45" />
      <rect x="178" y="2" width="44" height="20" rx="4" fill="#8f8a78" />
      <path d="M22 60 Q22 20 62 18 H366 Q396 18 398 50 V216 H10 L6 136 Q8 118 22 104Z" fill="url(#bb-van)" />
      <path d="M8 146 H398 V168 H7Z" fill="#b2653a" />
      <path d="M8 172 H398 V182 H7Z" fill="#d8a23f" />
      <path d="M26 106 L40 62 H96 V120 H18Z" fill="#33434a" />
      <path d="M44 66 H64 L50 116 H30Z" fill="#6d8890" opacity="0.7" />
      <rect x="126" y="58" width="74" height="54" rx="6" fill="#3b2c14" />
      <rect className="bb-window" x="131" y="63" width="64" height="44" rx="4" fill="#ffe28a" />
      <path d="M140 107 L149 91 V82 H157 V91 L166 107Z M172 107 V86 H186 V107Z" fill="#6b4a12" />
      <rect x="222" y="52" width="62" height="150" rx="5" fill="#cfc7ab" stroke="#8b8264" strokeWidth="3" />
      <rect x="234" y="64" width="38" height="40" rx="4" fill="#41545a" />
      <circle cx="273" cy="134" r="4" fill="#6b6040" />
      {range(7, (i) => (
        <circle key={i} cx={302 + (i % 4) * 24} cy={86 + Math.floor(i / 4) * 26} r="4.5" fill="#4a4231" />
      ))}
      <rect x="310" y="58" width="68" height="16" rx="3" fill="#41545a" />
      <path d="M0 208 H404 V226 H4Z" fill="#6b6452" />
      {[84, 330].map((x) => (
        <g key={x} transform={`translate(${x} 226)`}>
          <circle r="36" fill="#1f1a14" />
          <circle r="17" fill="#a49b82" />
          <circle r="6" fill="#4a4231" />
        </g>
      ))}
      <circle cx="14" cy="192" r="10" fill="#ffe9a0" />
    </g>
  );
}

/** Folding lab table with glassware. */
function LabTable() {
  return (
    <g transform="translate(4 560)">
      <path d="M30 116 L14 262 M210 116 L228 262 M54 116 L70 262 M186 116 L170 262" stroke="#4a3a22" strokeWidth="9" />
      <rect x="4" y="104" width="240" height="16" rx="4" fill="#8a7448" />
      <rect x="4" y="104" width="240" height="5" rx="2" fill="#c9b27a" />
      <g stroke="#eef8f0" strokeWidth="4" fill="rgba(235,250,245,0.28)">
        <path d="M44 24 H70 M48 24 V52 L20 98 Q18 104 26 104 H88 Q96 104 94 98 L66 52 V24" />
        <path d="M128 10 H152 M131 10 V44 A32 32 0 1 0 149 44 V10" />
        <path d="M188 40 H226 M192 40 V98 Q192 104 198 104 H216 Q222 104 222 98 V40" />
        <path d="M66 34 Q100 -14 130 18" fill="none" />
      </g>
      <path d="M36 78 H78 L92 100 Q92 102 86 102 H28 Q22 102 24 98Z" fill="#59c4ea" />
      <path d="M110 74 H170 A30 30 0 0 1 110 74Z" fill="#d8b02a" />
      <path d="M194 66 H220 V98 Q220 102 214 102 H200 Q194 102 194 98Z" fill="#5f9c46" />
      <g fill="#ffffff" opacity="0.85">
        {range(6, (i) => (
          <circle
            key={i}
            className="bb-bubble"
            cx={[46, 62, 74, 130, 148, 206][i]}
            cy={[94, 96, 92, 92, 96, 94][i]}
            r={3 + (i % 3)}
            style={{ '--d': `${-i * 0.5}s` } as Vars}
          />
        ))}
      </g>
    </g>
  );
}

function Pylon({ x, y, s }: { x: number; y: number; s: number }) {
  return (
    <path
      d="M0 0 L16 -150 L32 0 M-22 -122 H54 M-16 -96 H48 M5 -46 H27 M3 -28 L27 -76 M29 -28 L5 -76"
      transform={`translate(${x} ${y}) scale(${s})`}
      fill="none"
      stroke="#5b4a34"
      strokeWidth="4"
    />
  );
}

/** Desert at noon-gold: mesas, an old camper van and a lab table under the open sky. */
export function ChemBackdrop() {
  return (
    <Scenery focus="right">
      <defs>
        <linearGradient id="bb-sky" x2="0" y2="1">
          <stop offset="0" stopColor="#2f6b62" />
          <stop offset="0.35" stopColor="#8fa55a" />
          <stop offset="0.62" stopColor="#e9c55a" />
          <stop offset="0.72" stopColor="#f8dc8c" />
        </linearGradient>
        <linearGradient id="bb-sand" x2="0" y2="1">
          <stop offset="0" stopColor="#d49a4c" />
          <stop offset="1" stopColor="#7a4518" />
        </linearGradient>
        <linearGradient id="bb-van" x2="0" y2="1">
          <stop offset="0" stopColor="#f6f0da" />
          <stop offset="1" stopColor="#c9bf9d" />
        </linearGradient>
        <radialGradient id="bb-sun">
          <stop offset="0" stopColor="#fffbe0" />
          <stop offset="0.25" stopColor="#fff0a8" stopOpacity="0.9" />
          <stop offset="1" stopColor="#fff0a8" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="1600" height="900" fill="url(#bb-sky)" />
      <circle cx="420" cy="380" r="330" fill="url(#bb-sun)" />
      <g fill="#fbeec0" opacity="0.5">
        {range(6, (i) => (
          <ellipse
            key={i}
            className="bb-cloud"
            cx={120 + i * 290}
            cy={90 + (i % 3) * 66}
            rx={rnd('bb-cloud', i, 130, 210)}
            ry={rnd('bb-cloud-h', i, 7, 14)}
          />
        ))}
      </g>
      <path
        d="M0 600 L0 470 L60 466 L78 432 H250 L272 486 L380 512 L470 508 L486 474 H640 L668 520 L820 540 L930 536 L950 490 L962 440 H1130 L1150 496 L1220 520 L1330 500 L1352 456 H1520 L1540 502 L1600 512 V620Z"
        fill="#b9793f"
      />
      <path
        d="M78 432 H250 L256 448 H72Z M486 474 H640 L646 488 H480Z M962 440 H1130 L1134 456 H956Z M1352 456 H1520 L1526 472 H1346Z"
        fill="#e2a65a"
      />
      <path d="M0 540 Q240 500 520 552 T1080 556 T1600 536 V640 H0Z" fill="#96592a" />
      <g opacity="0.8">
        <Pylon x={560} y={572} s={0.7} />
        <Pylon x={760} y={572} s={0.5} />
        <Pylon x={890} y={570} s={0.36} />
        <path d="M556 487 Q680 520 757 511 Q830 530 888 526" stroke="#5b4a34" strokeWidth="1.5" fill="none" />
      </g>
      <path d="M0 580 Q420 556 800 574 T1600 566 V900 H0Z" fill="url(#bb-sand)" />
      <path d="M770 574 H812 L1090 900 H470Z" fill="#6d5840" />
      <path d="M789 580 H793 L796 616 H787Z M785 640 H797 L801 690 H781Z M778 720 H803 L810 800 H771Z M766 838 H814 L820 900 H760Z" fill="#f0d27a" />
      <g fill="none" stroke="#8d5522" strokeWidth="4" opacity="0.55">
        {range(9, (i) => (
          <path key={i} d={`M${rnd('bb-dune', i, 0, 1400)} ${640 + i * 28} q90 -16 190 0`} />
        ))}
      </g>
      <Saguaro x={318} y={690} s={0.86} />
      <Saguaro x={1120} y={640} s={0.5} />
      <Saguaro x={470} y={610} s={0.3} />
      <Camper />
      <LabTable />
      <g>
        <ellipse cx="1500" cy="860" rx="110" ry="14" fill="#3a2410" opacity="0.4" />
        <Crystal x={1448} y={862} s={0.9} tilt={-14} />
        <Crystal x={1486} y={864} s={1.5} />
        <Crystal x={1532} y={864} s={1.1} tilt={12} />
        <Crystal x={1564} y={864} s={0.6} tilt={22} />
      </g>
      <g transform="translate(300 842)">
        <ellipse cx="0" cy="8" rx="76" ry="10" fill="#3a2410" opacity="0.4" />
        <rect x="-56" y="-86" width="58" height="92" rx="6" fill="#3f7a52" />
        <path d="M-56 -58 H2 M-56 -28 H2" stroke="#28533a" strokeWidth="5" />
        <path d="M-27 -54 L-13 -31 H-41Z" fill="#f0cf4a" stroke="#3a2a08" strokeWidth="3" />
        <rect x="12" y="-52" width="50" height="58" rx="6" fill="#d8b02a" />
        <path d="M12 -32 H62 M12 -12 H62" stroke="#8a6a0c" strokeWidth="4" />
      </g>
    </Scenery>
  );
}

/** An invented element from the periodic table of luck. */
export function ChemCardBack() {
  return (
    <CardBackSvg>
      <defs>
        <radialGradient id="bbc-bg" cy="0.45">
          <stop offset="0" stopColor="#2f6b3f" />
          <stop offset="1" stopColor="#0c2616" />
        </radialGradient>
        <linearGradient id="bbc-tile" x2="0.4" y2="1">
          <stop offset="0" stopColor="#4f9a58" />
          <stop offset="1" stopColor="#1c4f2b" />
        </linearGradient>
      </defs>
      <rect width="300" height="400" fill="url(#bbc-bg)" />
      <g fill="none" stroke="#7fc98a" strokeWidth="2.5" opacity="0.3">
        {range(35, (i) => {
          const x = (i % 5) * 72 + (Math.floor(i / 5) % 2) * 36 - 12;
          const y = Math.floor(i / 5) * 62 + 14;
          return <path key={i} d={`M${x} ${y - 40} l36 20 v42 l-36 20 l-36 -20 v-42Z`} />;
        })}
      </g>
      <rect x="16" y="16" width="268" height="368" rx="16" fill="none" stroke="#e5c02c" strokeWidth="4" />
      <g fill="none" stroke="#e5c02c" strokeWidth="4" strokeLinecap="round">
        <Corners d="M0 26 V8 Q0 0 8 0 H26 M12 12 h.1" />
      </g>
      <rect x="76" y="118" width="148" height="164" rx="6" fill="url(#bbc-tile)" stroke="#f4f8ee" strokeWidth="5" />
      <g fill="#f4f8ee" fontFamily="'Sofia Sans Extra Condensed', 'Arial Narrow', sans-serif" fontWeight="800">
        <text x="90" y="150" fontSize="28">77</text>
        <text x="210" y="150" fontSize="22" textAnchor="end">99,1</text>
        <text x="150" y="228" fontSize="96" textAnchor="middle">Жр</text>
        <text x="150" y="264" fontSize="25" textAnchor="middle">жеребій</text>
      </g>
      <g transform="translate(150 106) scale(0.9)">
        <Crystal x={-26} y={0} s={0.7} tilt={-14} />
        <Crystal x={0} y={0} s={1.05} />
        <Crystal x={27} y={0} s={0.75} tilt={14} />
      </g>
      <g transform="translate(150 352)" fill="none" stroke="#b9ecff" strokeWidth="4">
        <path d="M-30 0 L-15 -26 H15 L30 0 L15 26 H-15Z M-18 0 L-9 -16 H9" strokeLinejoin="round" />
      </g>
    </CardBackSvg>
  );
}
