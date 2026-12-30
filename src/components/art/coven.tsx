import { CardBackSvg, Corners, range, rnd, Scenery, type Vars } from './kit';

/** Three crescent moons back to back inside a ring: the sign of three sisters. Radius about 50. */
export function ThreeMoons({ stroke = 'currentColor' }: { stroke?: string }) {
  return (
    <g fill="none" stroke={stroke} strokeLinejoin="round">
      <circle r="45" strokeWidth="4" />
      {[0, 120, 240].map((angle) => (
        <path
          key={angle}
          d="M-9.5 -5.5 A19 19 0 1 1 9.5 -5.5 A15 15 0 1 0 -9.5 -5.5Z"
          transform={`rotate(${angle})`}
          fill={stroke}
          strokeWidth="0"
        />
      ))}
      <circle r="6" fill={stroke} strokeWidth="0" />
    </g>
  );
}

/** Glass potion bottle about 60 wide, neck up, centred at (0, 0). */
export function Potion({ colour }: { colour: string }) {
  return (
    <>
      <path d="M-9 -40 H9 V-18 Q30 -6 30 16 Q30 40 0 40 Q-30 40 -30 16 Q-30 -6 -9 -18Z" fill="#efe6ff" opacity="0.5" />
      <path d="M-27 6 Q-10 0 2 6 T27 5 Q34 37 0 37 Q-34 37 -27 6Z" fill={colour} />
      <circle cx="-9" cy="18" r="4" fill="#fff" opacity="0.6" />
      <circle cx="9" cy="25" r="3" fill="#fff" opacity="0.6" />
      <path d="M-9 -40 H9 V-18 Q30 -6 30 16 Q30 40 0 40 Q-30 40 -30 16 Q-30 -6 -9 -18Z" fill="none" stroke="#fff6ff" strokeWidth="3" />
      <rect x="-10" y="-53" width="20" height="15" rx="4" fill="#9a6a3c" />
      <path d="M-20 0 Q-24 8 -23 18" stroke="#fff" strokeWidth="4" fill="none" strokeLinecap="round" />
    </>
  );
}

function SashWindow({ x, y, w = 46, h = 82, arched = false, dark = false }: { x: number; y: number; w?: number; h?: number; arched?: boolean; dark?: boolean }) {
  const top = arched ? `Q${w / 2} ${-h - w * 0.45} ${w} ${-h}` : `H${w}`;
  return (
    <g transform={`translate(${x} ${y})`}>
      <path d={`M-7 7 V${-h - 4} ${arched ? `Q${w / 2} ${-h - w * 0.62} ${w + 7} ${-h - 4}` : `H${w + 7}`} V7Z`} fill="#fff2ec" />
      <path d={`M0 0 V${-h} ${top} V0Z`} fill={dark ? '#4c3468' : '#ffd98a'} className={dark ? undefined : 'ch-window'} style={{ '--d': `${-(x % 7)}s` } as Vars} />
      {!dark && <path d={`M0 0 V${-h} Q${w * 0.34} ${-h * 0.5} 0 0Z M${w} 0 V${-h} Q${w * 0.66} ${-h * 0.5} ${w} 0Z`} fill="#e59a78" opacity="0.8" />}
      <path d={`M${w / 2} 0 V${-h} M0 ${-h * 0.5} H${w}`} stroke="#fff2ec" strokeWidth="4" />
    </g>
  );
}

/** Red Victorian house with a turret, bay window and porch. */
function Manor() {
  return (
    <g transform="translate(800 730)">
      <path d="M-250 0 V-300 H250 V0Z" fill="#a83e48" />
      <g stroke="#8a2f3c" strokeWidth="2" opacity="0.7">
        {range(19, (i) => (
          <path key={i} d={`M-250 ${-14 - i * 15} H250`} />
        ))}
      </g>
      <path d="M-280 -292 L-190 -410 H190 L280 -292Z" fill="#43304f" />
      <path d="M-130 -300 L0 -470 L130 -300Z" fill="#c24e56" />
      <path d="M-150 -290 L0 -486 L150 -290 L134 -290 L0 -462 L-134 -290Z" fill="#fff2ec" />
      <g transform="translate(0 -356)">
        <circle r="37" fill="#fff2ec" />
        <circle r="30" fill="#ffd98a" />
        <g transform="scale(0.55)" color="#7a2a6a">
          <ThreeMoons />
        </g>
      </g>
      <path d="M-300 0 V-340 H-190 V0Z" fill="#b84852" />
      <path d="M-316 -336 L-245 -486 L-174 -336Z" fill="#43304f" />
      <path d="M-245 -486 v-24" stroke="#fff2ec" strokeWidth="4" />
      <circle cx="-245" cy="-516" r="8" fill="#ffd98a" />
      <path d="M-308 -340 H-182 V-328 H-308Z M-262 -292 H262 V-280 H-262Z M-304 -172 H-186 V-162 H-304Z" fill="#fff2ec" />
      <SashWindow x={-270} y={-206} w={50} h={90} arched />
      <SashWindow x={-270} y={-34} w={50} h={96} />
      <SashWindow x={-140} y={-184} arched />
      <SashWindow x={-23} y={-184} arched dark />
      <SashWindow x={94} y={-184} arched />
      <SashWindow x={186} y={-184} w={38} arched />
      <path d="M116 0 V-136 L138 -152 H216 L238 -136 V0Z" fill="#c24e56" />
      <path d="M106 -134 L136 -164 H218 L248 -134Z" fill="#43304f" />
      <SashWindow x={128} y={-34} w={24} h={78} />
      <SashWindow x={162} y={-34} w={32} h={78} />
      <SashWindow x={204} y={-34} w={24} h={78} />
      <path d="M-176 -140 H92 L74 -170 H-158Z" fill="#43304f" />
      <path d="M-170 -140 H86 V-128 H-170Z" fill="#fff2ec" />
      {[-162, -98, 14, 70].map((x) => (
        <path key={x} d={`M${x} 0 V-128 h10 V0Z M${x - 8} -128 q13 22 26 0Z`} fill="#fff2ec" />
      ))}
      <path d="M-72 0 V-104 H0 V0Z" fill="#fff2ec" />
      <path d="M-64 0 V-97 H-8 V0Z" fill="#5a2a5c" />
      <path d="M-56 -46 V-88 H-16 V-46Z" fill="#ffd98a" />
      <g transform="translate(-36 -67) scale(0.33)" color="#7a2a6a">
        <ThreeMoons />
      </g>
      <circle cx="-16" cy="-34" r="3" fill="#ffd98a" />
      <path d="M-162 -44 H-72 M0 -44 H80" stroke="#fff2ec" strokeWidth="6" />
      <path d="M-154 -40 V0 M-138 -40 V0 M-122 -40 V0 M-106 -40 V0 M-90 -40 V0 M16 -40 V0 M32 -40 V0 M48 -40 V0 M64 -40 V0" stroke="#fff2ec" strokeWidth="4" />
      <path d="M-86 0 H14 V14 H-86Z M-98 14 H26 V28 H-98Z M-110 28 H38 V44 H-110Z" fill="#e6cfd6" />
    </g>
  );
}

/** Attic table with an open book of spells, potions and candles. */
function SpellTable() {
  return (
    <g>
      <path d="M-40 730 H292 L308 758 H-40Z" fill="#7a4a34" />
      <path d="M-40 758 H308 V776 H-40Z" fill="#54301f" />
      <path d="M4 776 h28 l-6 124 h-16Z M240 776 h28 l-6 124 h-16Z" fill="#54301f" />
      <g transform="translate(118 724)">
        <path d="M-118 4 Q-60 -26 0 -2 Q60 -26 118 4 V12 H-118Z" fill="#5a2a5c" />
        <path d="M-108 0 L-92 -78 Q-44 -100 0 -72 Q44 -100 92 -78 L108 0 Q56 -24 0 -2 Q-56 -24 -108 0Z" fill="#f6e6c4" />
        <path d="M0 -72 V-2" stroke="#b8905c" strokeWidth="5" />
        <g transform="translate(-50 -48) scale(0.52 0.46)" color="#7a2a6a">
          <ThreeMoons />
        </g>
        <path d="M22 -66 Q50 -78 80 -66 M24 -52 Q54 -64 84 -52 M26 -38 Q58 -50 88 -38 M28 -24 Q58 -36 70 -28" stroke="#7d5c3a" strokeWidth="4" fill="none" />
        <g className="ch-glow" fill="#ffe9a8">
          {range(7, (i) => (
            <circle key={i} cx={-78 + i * 26} cy={-104 - ((i * 37) % 46)} r={3 + (i % 3)} />
          ))}
        </g>
      </g>
      <g transform="translate(252 694) scale(0.78)">
        <Potion colour="#4fc7a4" />
      </g>
      <g transform="translate(10 640)">
        <path d="M-14 90 V28 H12 V90Z" fill="#fff2ec" />
        <path className="ch-flame" d="M-1 28 Q-15 10 -1 -14 Q13 10 -1 28Z" fill="#ffc04a" />
      </g>
    </g>
  );
}

/** Low table by the fence: a copper cauldron, herbs and more potions. */
function CauldronCorner() {
  return (
    <g transform="translate(1450 760)">
      <ellipse cx="0" cy="92" rx="150" ry="16" fill="#20122e" opacity="0.5" />
      <path d="M-60 88 L-20 66 M60 88 L20 66 M-34 92 L14 70 M34 92 L-14 70" stroke="#6b4030" strokeWidth="14" strokeLinecap="round" />
      <path className="ch-flame" d="M-52 78 Q-58 48 -34 36 Q-32 54 -20 30 Q-6 48 0 18 Q12 46 24 30 Q28 54 40 40 Q56 58 48 78Z" fill="#ff9a4a" />
      <path className="ch-flame" d="M-24 78 Q-26 58 -10 52 Q0 38 8 54 Q24 58 22 78Z" fill="#ffe08a" />
      <path d="M-92 -58 Q-116 46 -30 46 H30 Q116 46 92 -58Z" fill="#7b4358" />
      <path d="M-92 -58 Q-104 18 -52 38 Q-78 0 -66 -58Z" fill="#a8637c" />
      <ellipse cy="-58" rx="98" ry="22" fill="#54293c" />
      <ellipse cy="-58" rx="84" ry="15" fill="#b06ae0" />
      <circle className="ch-bubble" cx="-30" cy="-62" r="11" fill="#d8a4ff" />
      <circle className="ch-bubble" cx="18" cy="-66" r="15" fill="#d8a4ff" style={{ '--d': '-0.7s' } as Vars} />
      <circle className="ch-bubble" cx="50" cy="-60" r="8" fill="#d8a4ff" style={{ '--d': '-1.2s' } as Vars} />
      <path className="ch-steam" d="M-30 -88 q-26 -34 0 -66 t0 -66 M24 -92 q26 -34 0 -66 t0 -66" stroke="#e6c4ff" strokeWidth="13" strokeLinecap="round" fill="none" opacity="0.5" />
      <g transform="translate(-128 44) scale(0.95)">
        <Potion colour="#ff7a9a" />
      </g>
      <g transform="translate(124 50) scale(0.85)">
        <Potion colour="#5aa8ff" />
      </g>
    </g>
  );
}

/** A red Victorian house on a hill at dusk; a bridge over the bay, a book of spells and a cauldron. */
export function CovenBackdrop() {
  return (
    <Scenery>
      <defs>
        <linearGradient id="ch-sky" x2="0" y2="1">
          <stop offset="0" stopColor="#2a1a52" />
          <stop offset="0.45" stopColor="#8a3f86" />
          <stop offset="0.75" stopColor="#ff9f86" />
        </linearGradient>
        <linearGradient id="ch-lawn" x2="0" y2="1">
          <stop offset="0" stopColor="#4a7a58" />
          <stop offset="1" stopColor="#1f3a38" />
        </linearGradient>
      </defs>
      <rect width="1600" height="900" fill="url(#ch-sky)" />
      {range(46, (i) => (
        <circle key={i} cx={rnd('ch-star', i, 0, 1600)} cy={rnd('ch-star-y', i, 0, 330)} r={rnd('ch-star-r', i, 1, 2.8)} fill="#fff2d8" opacity={rnd('ch-star-o', i, 0.4, 1)} />
      ))}
      <g transform="translate(1210 180)">
        <circle r="150" fill="#ffe2f0" opacity="0.16" />
        <path d="M22 -78 A80 80 0 1 0 70 44 A66 66 0 1 1 22 -78Z" fill="#fff2d8" />
      </g>
      <path d="M0 560 H1600 V700 H0Z" fill="#a8587c" />
      <path d="M0 574 H1600 M120 600 H480 M1100 610 H1520 M40 630 H330" stroke="#ffc4a4" strokeWidth="4" opacity="0.5" />
      <g stroke="#7a2438" fill="none">
        <path d="M-20 520 H560 M1040 520 H1620" strokeWidth="11" />
        <path d="M180 600 V300 M216 600 V300 M1400 600 V300 M1436 600 V300" strokeWidth="13" />
        <path d="M180 350 H216 M180 420 H216 M1400 350 H1436 M1400 420 H1436" strokeWidth="11" />
        <path d="M-60 420 Q80 520 198 304 Q380 560 600 470 M1660 420 Q1530 520 1418 304 Q1230 560 1000 470" strokeWidth="6" />
        {range(9, (i) => (
          <path key={i} d={`M${244 + i * 34} 520 V${380 + Math.min(120, i * 24)} M${1372 - i * 34} 520 V${380 + Math.min(120, i * 24)}`} strokeWidth="3" />
        ))}
      </g>
      <path d="M0 690 Q300 620 520 690 T1080 690 T1600 660 V900 H0Z" fill="#53406e" />
      {[
        [300, 700, '#e0a86a'],
        [390, 712, '#7fa8b8'],
        [1130, 712, '#c4a0d0'],
        [1220, 700, '#e6c98a'],
      ].map(([x, y, fill], i) => (
        <g key={x} transform={`translate(${x} ${y})`}>
          <path d={`M0 0 V${-150 - (i % 2) * 20} H78 V0Z`} fill={fill as string} opacity="0.85" />
          <path d={`M-6 ${-148 - (i % 2) * 20} L39 ${-206 - (i % 2) * 20} L84 ${-148 - (i % 2) * 20}Z`} fill="#43304f" />
          <path d="M12 -100 h20 v36 h-20Z M46 -100 h20 v36 h-20Z M12 -44 h20 v36 h-20Z" fill="#ffd98a" opacity="0.9" />
        </g>
      ))}
      <path d="M0 740 Q400 700 800 716 T1600 734 V900 H0Z" fill="url(#ch-lawn)" />
      <path d="M730 772 H870 L1010 900 H590Z" fill="#c9a4b0" />
      <Manor />
      <g fill="#2f5a48">
        {[470, 520, 1070, 1120].map((x, i) => (
          <circle key={x} cx={x} cy={742} r={36 - (i % 2) * 8} />
        ))}
      </g>
      <g fill="#ff8ab0">
        {range(18, (i) => (
          <circle key={i} cx={(i % 2 ? 1062 : 446) + rnd('ch-rose', i, 0, 90)} cy={rnd('ch-rose-y', i, 716, 764)} r="5" />
        ))}
      </g>
      <SpellTable />
      <CauldronCorner />
    </Scenery>
  );
}

/** Green leather book of spells with the three-moon sign in a gold frame. */
export function CovenCardBack() {
  return (
    <CardBackSvg>
      <defs>
        <radialGradient id="chc-bg">
          <stop offset="0" stopColor="#5b7f5a" />
          <stop offset="1" stopColor="#24402f" />
        </radialGradient>
      </defs>
      <rect width="300" height="400" fill="url(#chc-bg)" />
      <path d="M0 0 H22 V400 H0Z" fill="#1a3024" />
      <g stroke="#1a3024" strokeWidth="2" opacity="0.4" fill="none">
        {range(12, (i) => (
          <path key={i} d={`M22 ${i * 36} Q110 ${i * 36 - 22} 190 ${i * 36 + 8} T300 ${i * 36}`} />
        ))}
      </g>
      <rect x="16" y="16" width="268" height="368" rx="16" fill="none" stroke="#e8c06a" strokeWidth="6" />
      <rect x="27" y="27" width="246" height="346" rx="9" fill="none" stroke="#e8c06a" strokeWidth="2" />
      <g fill="#e8c06a">
        <Corners d="M0 0 H54 Q30 8 28 28 Q8 30 0 54Z M20 20 m-5 0 a5 5 0 1 0 10 0 a5 5 0 1 0 -10 0" />
      </g>
      <g transform="translate(150 200)" color="#8a2a4a">
        <circle r="94" fill="#1a3024" />
        <circle r="87" fill="#f0dca8" stroke="#e8c06a" strokeWidth="6" />
        <g transform="scale(1.6)">
          <ThreeMoons />
        </g>
      </g>
      <path d="M150 62 l5 15 l15 5 l-15 5 l-5 15 l-5 -15 l-15 -5 l15 -5Z M150 298 l5 15 l15 5 l-15 5 l-5 15 l-5 -15 l-15 -5 l15 -5Z" fill="#e8c06a" />
    </CardBackSvg>
  );
}
