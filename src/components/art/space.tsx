import { CardBackSvg, Corners, range, rnd, Scenery, type Vars } from './kit';

/** A small fighter seen from the side, nose to the right; its wheels stand on (0, 0). */
function ParkedFighter() {
  return (
    <g>
      <ellipse cx="0" cy="4" rx="190" ry="13" fill="#4a1d1c" opacity="0.45" />
      <path d="M-86 -28 V2 M64 -28 V2 M-98 2 H-74 M52 2 H76" stroke="#3a3440" strokeWidth="9" strokeLinecap="round" />
      <path d="M-150 -72 L-172 -122 L-104 -92 Z" fill="#a9a2ac" stroke="#58515e" strokeWidth="3" />
      <path d="M-168 -42 C-168 -76 -120 -86 -60 -86 L40 -82 C110 -74 170 -52 206 -38 C150 -24 60 -20 -40 -20 L-140 -22 C-160 -24 -168 -30 -168 -42 Z" fill="url(#sp-hull)" stroke="#58515e" strokeWidth="3" />
      <path d="M-24 -84 C-10 -116 44 -116 74 -76 Z" fill="#24354e" stroke="#58515e" strokeWidth="4" />
      <path d="M-8 -88 C4 -106 24 -108 36 -104 L22 -84 Z" fill="#9ed4ee" opacity="0.75" />
      <path d="M96 -72 C140 -62 176 -48 206 -38 C178 -31 144 -27 110 -25 Z" fill="#c9502f" />
      <path d="M-120 -83 L-96 -85 L-84 -21 L-110 -21 Z" fill="#c9502f" />
      <path d="M-70 -48 L30 -48 L-20 -26 L-126 -26 Z" fill="#8b8592" stroke="#58515e" strokeWidth="3" />
      <rect x="-190" y="-66" width="32" height="38" rx="6" fill="#5d5764" />
      <rect x="-196" y="-60" width="9" height="26" rx="3" fill="#ffb45e" opacity="0.8" />
      <path d="M-60 -70 H20 M-60 -62 H-6" stroke="#8b8592" strokeWidth="3" />
    </g>
  );
}

/** A dome-roofed desert house with its door open; the floor is at y = 0. */
function Dome({ x, y, r, lit = false }: { x: number; y: number; r: number; lit?: boolean }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <path d={`M${-r} 0 C${-r} ${-r * 1.12} ${r} ${-r * 1.12} ${r} 0 Z`} fill="url(#sp-dome)" />
      <path d={`M${r * 0.25} ${-r * 0.8} C${r * 0.8} ${-r * 0.6} ${r} ${-r * 0.3} ${r} 0 H${r * 0.35} C${r * 0.5} ${-r * 0.3} ${r * 0.45} ${-r * 0.6} ${r * 0.25} ${-r * 0.8} Z`} fill="#7a4038" opacity="0.45" />
      <path d={`M${-r * 0.24} 0 V${-r * 0.36} A${r * 0.24} ${r * 0.24} 0 0 1 ${r * 0.24} ${-r * 0.36} V0 Z`} fill={lit ? '#ffd98a' : '#4a2430'} stroke="#9c6650" strokeWidth={r * 0.06} />
      {lit && <ellipse cy="5" rx={r * 0.5} ry="8" fill="#ffd98a" opacity="0.45" />}
    </g>
  );
}

function Droid() {
  return (
    <g transform="translate(560 806)">
      <ellipse cx="0" cy="4" rx="46" ry="8" fill="#4a1d1c" opacity="0.5" />
      <path d="M-26 -14 L-38 2 H-14 Z M26 -14 L38 2 H14 Z" fill="#7f8796" />
      <rect x="-31" y="-66" width="62" height="54" rx="13" fill="#e9e4dc" stroke="#6b6470" strokeWidth="3" />
      <rect x="-20" y="-54" width="16" height="11" rx="2" fill="#3f86c4" />
      <rect x="4" y="-54" width="16" height="30" rx="2" fill="#3f86c4" />
      <rect x="-20" y="-38" width="16" height="14" rx="2" fill="#d2703a" />
      <g className="sp-look">
        <path d="M-24 -69 L-19 -96 H19 L24 -69 Z" fill="#3f86c4" stroke="#6b6470" strokeWidth="3" strokeLinejoin="round" />
        <circle cx="4" cy="-83" r="9" fill="#161a26" />
        <circle className="sp-blink" cx="4" cy="-83" r="4.5" fill="#ff6a4a" />
        <path d="M-10 -96 V-114" stroke="#6b6470" strokeWidth="3" />
        <circle cx="-10" cy="-116" r="4" fill="#ffd76a" />
      </g>
    </g>
  );
}

function SkyFighter({ className, flip = false }: { className: string; flip?: boolean }) {
  return (
    <g className={className}>
      <g transform={flip ? 'scale(-1 1)' : undefined}>
        <path className="sp-bolt" d="M40 0 H74 M96 0 H130" stroke={flip ? '#7dff8a' : '#ff6a4d'} strokeWidth="4" strokeLinecap="round" />
        <path d="M-34 -4 L28 -3 L36 1 L-32 7 Z" fill={flip ? '#2a2c44' : '#d9dce6'} />
        <path d="M-26 -3 L-34 -20 L-10 -4 Z M-26 5 L-36 18 L-6 5 Z" fill={flip ? '#3d3f5c' : '#c9502f'} />
        <circle cx="-36" cy="1" r="5" fill="#8fe6ff" />
      </g>
    </g>
  );
}

/** Twilight in the desert of another planet: two suns, a ringed neighbour and a battle high above. */
export function SpaceBackdrop() {
  return (
    <Scenery focus="center">
      <defs>
        <linearGradient id="sp-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#050a22" />
          <stop offset="0.34" stopColor="#1b1f55" />
          <stop offset="0.56" stopColor="#5a3278" />
          <stop offset="0.7" stopColor="#c2566a" />
          <stop offset="0.8" stopColor="#ffab5e" />
        </linearGradient>
        <radialGradient id="sp-sun">
          <stop offset="0" stopColor="#fffbe0" />
          <stop offset="0.75" stopColor="#ffe08a" />
          <stop offset="1" stopColor="#ffb84a" />
        </radialGradient>
        <radialGradient id="sp-glow">
          <stop offset="0" stopColor="#ffd98a" stopOpacity="0.75" />
          <stop offset="1" stopColor="#ff9a5a" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="sp-planet" cx="0.72" cy="0.78" r="0.95">
          <stop offset="0" stopColor="#ffd6a0" />
          <stop offset="0.35" stopColor="#d8866a" />
          <stop offset="0.75" stopColor="#6a3f86" />
          <stop offset="1" stopColor="#251f56" />
        </radialGradient>
        <linearGradient id="sp-hull" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f4e6d8" />
          <stop offset="1" stopColor="#9b8a92" />
        </linearGradient>
        <linearGradient id="sp-dome" x1="0" y1="0" x2="1" y2="0.6">
          <stop offset="0" stopColor="#c08a72" />
          <stop offset="0.5" stopColor="#f6d3a4" />
          <stop offset="1" stopColor="#c98e6c" />
        </linearGradient>
        <linearGradient id="sp-dune-far" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#c9705a" />
          <stop offset="1" stopColor="#96484c" />
        </linearGradient>
        <linearGradient id="sp-dune-mid" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#e0935a" />
          <stop offset="1" stopColor="#9a4d42" />
        </linearGradient>
        <linearGradient id="sp-dune-near" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#b8623f" />
          <stop offset="1" stopColor="#4c1f2c" />
        </linearGradient>
        <clipPath id="sp-ring-front">
          <path d="M900 236 L1460 116 V420 H900 Z" />
        </clipPath>
      </defs>

      <rect width="1600" height="900" fill="url(#sp-sky)" />
      <path d="M0 330 C300 200 560 260 820 130 S1360 30 1600 -40 V90 C1340 150 1120 200 900 280 S360 400 0 440 Z" fill="#7a5ab8" opacity="0.16" />
      {range(150, (i) => (
        <circle
          key={i}
          className={i % 6 === 0 ? 'sp-twinkle' : undefined}
          cx={rnd('sp-x', i, 0, 1600)}
          cy={rnd('sp-y', i, 0, 1) ** 1.4 * 560}
          r={rnd('sp-r', i, 0.7, 2.4)}
          fill={i % 5 === 0 ? '#ffe2b8' : '#e8f0ff'}
          opacity={rnd('sp-o', i, 0.4, 1)}
          style={{ '--d': `${-rnd('sp-d', i, 0, 4)}s` } as Vars}
        />
      ))}

      {/* The neighbour planet: the ring passes behind it and comes back in front */}
      <g transform="rotate(-12 1180 250)">
        <g fill="none" stroke="#e8b890">
          <ellipse cx="1180" cy="250" rx="236" ry="50" strokeWidth="17" opacity="0.55" />
          <ellipse cx="1180" cy="250" rx="204" ry="41" strokeWidth="8" opacity="0.8" />
        </g>
      </g>
      <circle cx="1180" cy="250" r="128" fill="url(#sp-planet)" />
      <path d="M1058 212 C1120 196 1210 196 1288 180 M1053 256 C1140 250 1230 236 1306 232 M1066 306 C1150 304 1220 292 1298 292" fill="none" stroke="#ffe2b8" strokeWidth="9" opacity="0.13" />
      <g clipPath="url(#sp-ring-front)">
        <g transform="rotate(-12 1180 250)" fill="none" stroke="#f2c8a0">
          <path d="M944 250 A236 50 0 0 0 1416 250" strokeWidth="17" opacity="0.8" />
          <path d="M976 250 A204 41 0 0 0 1384 250" strokeWidth="8" />
        </g>
      </g>
      <circle cx="700" cy="150" r="34" fill="#c9b8d8" />
      <path d="M676 126 A34 34 0 1 0 724 174 A40 40 0 0 1 676 126 Z" fill="#4a4486" opacity="0.8" />

      {/* A freighter and two fighters chasing each other */}
      <g className="sp-cruise">
        <path d="M150 214 L196 184 H330 L356 160 H416 L432 184 L520 196 L548 214 L500 236 H210 Z" fill="#3c3a66" />
        <path d="M150 214 H548 L500 236 H210 Z" fill="#26244c" />
        <path d="M364 170 H408 M210 204 H500" stroke="#ffd98a" strokeWidth="4" strokeDasharray="6 9" />
        <path d="M146 198 h-26 M146 212 h-40 M154 228 h-26" stroke="#8fe6ff" strokeWidth="7" strokeLinecap="round" opacity="0.85" />
      </g>
      <SkyFighter className="sp-ace" />
      <SkyFighter className="sp-foe" />

      <circle cx="746" cy="640" r="300" fill="url(#sp-glow)" />
      <circle cx="694" cy="600" r="46" fill="url(#sp-sun)" />
      <circle cx="812" cy="646" r="31" fill="#ffcf8a" />

      <path d="M0 690 L70 640 L150 636 L176 598 L262 594 L290 652 L420 676 L560 690 Z M1040 694 L1130 650 L1160 604 L1230 600 L1256 634 L1350 628 L1372 584 L1470 580 L1500 640 L1600 660 V700 Z" fill="#8a4766" />
      <path d="M0 700 C180 660 360 676 540 690 S960 672 1180 686 1460 660 1600 676 V900 H0 Z" fill="url(#sp-dune-far)" />
      <path d="M0 742 C160 706 330 716 520 744 C700 768 860 708 1060 716 C1280 724 1420 760 1600 726 V900 H0 Z" fill="url(#sp-dune-mid)" />
      <path d="M520 744 C700 768 860 708 1060 716 C940 736 880 780 800 812 C700 800 600 776 520 744 Z" fill="#8a4040" opacity="0.4" />

      {/* Homestead */}
      <path d="M318 744 V604 M296 640 H340 M304 622 H332" stroke="#5a3448" strokeWidth="6" />
      <circle className="sp-blink" cx="318" cy="600" r="6" fill="#ff6a4a" />
      <Dome x={130} y={762} r={66} />
      <Dome x={404} y={762} r={46} />
      <Dome x={250} y={782} r={98} lit />

      {/* The traveller on the dune */}
      <g transform="translate(884 742)">
        <ellipse cx="0" cy="2" rx="30" ry="5" fill="#4a1d1c" opacity="0.5" />
        <path d="M-20 0 C-22 -34 -16 -58 -8 -68 C-12 -88 14 -92 13 -70 C22 -56 24 -30 24 0 Z" fill="#4a2c34" />
        <path d="M6 -90 C16 -86 15 -76 12 -68 C22 -54 24 -28 24 0 H12 C14 -30 10 -56 6 -90 Z" fill="#e8a06a" opacity="0.55" />
        <path d="M14 -46 L36 -44" stroke="#4a2c34" strokeWidth="9" strokeLinecap="round" />
        <g className="sp-saber">
          <path d="M38 -40 L64 -128" stroke="#58c4ff" strokeWidth="15" strokeLinecap="round" opacity="0.35" />
          <path d="M38 -40 L64 -128" stroke="#eafaff" strokeWidth="5" strokeLinecap="round" />
        </g>
        <path d="M34 -30 L39 -46" stroke="#c9c4cc" strokeWidth="6" strokeLinecap="round" />
      </g>

      <path d="M0 822 C220 776 420 806 640 826 C860 846 1060 772 1290 784 C1430 792 1520 812 1600 800 V900 H0 Z" fill="url(#sp-dune-near)" />
      <g fill="none" stroke="#f0a070" strokeWidth="3" opacity="0.28" strokeLinecap="round">
        <path d="M60 842 C200 820 320 832 440 846 M700 862 C860 850 980 818 1120 812 M300 876 C460 866 600 884 760 886 M1180 860 C1320 836 1440 850 1560 842" />
      </g>
      <Droid />
      <g transform="translate(1270 812)">
        <ParkedFighter />
      </g>
    </Scenery>
  );
}

export function SpaceCardBack() {
  return (
    <CardBackSvg>
      <defs>
        <radialGradient id="spc-bg">
          <stop offset="0" stopColor="#5fc4ff" />
          <stop offset="0.22" stopColor="#2358a8" />
          <stop offset="0.7" stopColor="#0c1a4a" />
          <stop offset="1" stopColor="#050a22" />
        </radialGradient>
      </defs>
      <rect width="300" height="400" fill="url(#spc-bg)" />
      <g strokeLinecap="round">
        {range(54, (i) => {
          const angle = (i / 54) * Math.PI * 2 + rnd('spc-a', i, -0.05, 0.05);
          const from = rnd('spc-f', i, 74, 150);
          const to = from + rnd('spc-l', i, 24, 110);
          return (
            <path
              key={i}
              d={`M${150 + Math.cos(angle) * from} ${200 + Math.sin(angle) * from} L${150 + Math.cos(angle) * to} ${200 + Math.sin(angle) * to}`}
              stroke={i % 5 === 0 ? '#ffd76a' : '#cfeaff'}
              strokeWidth={rnd('spc-w', i, 1, 3.4)}
              opacity={rnd('spc-o', i, 0.35, 0.95)}
            />
          );
        })}
      </g>
      <circle cx="150" cy="200" r="72" fill="#081238" stroke="#ffd76a" strokeWidth="4" />
      <circle cx="150" cy="200" r="64" fill="none" stroke="#ffd76a" strokeWidth="1.5" strokeDasharray="3 7" />
      {/* The fighter from the scene, simplified to an emblem */}
      <g fill="#ffd76a">
        <path d="M150 140 C162 156 167 180 168 206 L166 240 Q150 250 134 240 L132 206 C133 180 138 156 150 140 Z" />
        <path d="M128 202 L98 226 L96 242 L128 236 Z M172 202 L202 226 L204 242 L172 236 Z" />
        <path d="M95 198 h5 v32 h-5 Z M200 198 h5 v32 h-5 Z" />
      </g>
      <ellipse cx="150" cy="194" rx="9" ry="20" fill="#081238" />
      <path d="M140 248 L150 264 L160 248 Z" fill="#6fd0ff" />
      <g fill="none" stroke="#ffd76a" strokeWidth="3" strokeLinecap="round">
        <rect x="16" y="16" width="268" height="368" rx="16" opacity="0.8" />
        <Corners d="M0 46 V14 L14 0 H46 M10 40 V20 L20 10 H40" inset={26} />
      </g>
    </CardBackSvg>
  );
}
