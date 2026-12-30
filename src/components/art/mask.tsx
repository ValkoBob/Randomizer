import { CardBackSvg, HEIGHT, range, rnd, Scenery, type Vars, WIDTH } from './kit';

/** A draped curtain half: folds hang from the top and are tied to the side. */
function Curtain({ flip = false }: { flip?: boolean }) {
  return (
    <g transform={flip ? `translate(${WIDTH} 0) scale(-1 1)` : undefined}>
      <path d="M0 0 H470 Q452 250 300 440 Q210 540 150 590 Q206 720 214 900 H0 Z" fill="url(#mk-velvet)" />
      <g fill="none" stroke="#3a0622" strokeWidth="10" opacity="0.55" strokeLinecap="round">
        <path d="M60 0 Q64 330 84 590 M130 0 Q126 330 108 586 M206 0 Q196 320 124 582 M286 0 Q262 310 136 580 M372 0 Q330 280 144 578" />
        <path d="M44 610 Q40 760 34 900 M86 612 Q92 760 90 900 M124 610 Q146 760 150 900" />
      </g>
      <g fill="none" stroke="#ff7b98" strokeWidth="4" opacity="0.38" strokeLinecap="round">
        <path d="M92 0 Q92 330 96 580 M168 0 Q160 330 116 578 M246 0 Q230 310 130 574 M330 0 Q300 290 140 570 M430 0 Q384 260 160 566" />
        <path d="M64 612 Q66 760 62 900 M106 612 Q120 760 122 900" />
      </g>
      <path d="M0 574 Q80 604 158 574 L164 604 Q80 636 0 606 Z" fill="#f5c542" />
      <path d="M150 590 q16 18 8 44 l-8 60 h-14 l2 -62 q-6 -26 12 -42 Z" fill="#e0a92c" />
    </g>
  );
}

/** Round club table with a glowing lamp and a glass. */
function ClubTable({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx="0" cy="-70" rx="190" ry="96" fill="url(#mk-lampglow)" />
      <path d="M-118 0 Q-128 90 -140 160 H140 Q128 90 118 0 Z" fill="#f3e6f7" />
      <path d="M-84 14 Q-90 90 -98 160 M-34 20 Q-36 90 -40 160 M22 20 Q26 90 28 160 M76 14 Q84 90 92 160" stroke="#b79bc9" strokeWidth="7" fill="none" />
      <ellipse rx="118" ry="24" fill="#fffaff" />
      <ellipse cy="-2" rx="60" ry="11" fill="#ffe6a0" opacity="0.8" />
      <path d="M-5 -4 V-54 H5 V-4 Z M-22 -2 H22 V-9 H-22 Z" fill="#c8922a" />
      <path className="art-flicker" d="M-24 -96 H24 L42 -50 H-42 Z" fill="#ffd45e" />
      <path d="M-42 -50 H42 V-44 H-42 Z" fill="#e8742c" />
      <path d="M56 -8 V-34 M42 -58 H70 L56 -34 Z M46 -6 H66" stroke="#dff6ff" strokeWidth="3" fill="rgba(200,255,140,0.6)" />
    </g>
  );
}

const Saxophonist = () => (
  <g className="mk-sway">
    <ellipse cx="0" cy="4" rx="92" ry="12" fill="#12021f" opacity="0.5" />
    <path d="M-42 0 L-30 -150 H34 L46 0 H14 L4 -104 L-8 0 Z" fill="#241046" />
    <path d="M-58 0 H-8 V-13 H-34 Z M12 0 H64 Q58 -13 40 -13 H12 Z" fill="#f6efe0" />
    <path d="M-52 -118 Q-58 -226 -34 -268 Q0 -288 36 -268 Q60 -226 54 -118 Q0 -104 -52 -118 Z" fill="#4c2a94" />
    <path d="M-10 -276 L0 -236 L12 -276 Z" fill="#f6efe0" />
    <path d="M-2 -272 L-6 -218 L1 -206 L8 -218 L4 -272 Z" fill="#ff4f8b" />
    <path d="M-28 -316 Q-30 -282 0 -276 Q30 -282 28 -316 Z" fill="#a86a4a" />
    <path d="M-56 -314 Q0 -330 56 -314 Q0 -302 -56 -314 Z M-32 -320 Q-34 -362 -10 -358 Q0 -350 10 -358 Q34 -362 32 -320 Z" fill="#241046" />
    <path d="M-32 -322 Q0 -334 32 -322 V-330 Q0 -342 -32 -330 Z" fill="#ffe03a" />
    <path d="M22 -290 Q50 -296 52 -270 L60 -160 Q62 -118 90 -120 Q112 -122 108 -170 L134 -186 Q136 -92 90 -90 Q42 -90 38 -158 L34 -262 Q34 -276 20 -278 Z" fill="url(#mk-brass)" stroke="#8a5a10" strokeWidth="2.5" />
    <g fill="#fff0b0">
      <circle cx="47" cy="-232" r="5" /><circle cx="49" cy="-210" r="5" /><circle cx="51" cy="-188" r="5" />
    </g>
    <path d="M44 -250 Q82 -230 76 -196 Q64 -182 44 -190 L46 -206 Q56 -204 56 -210 Q48 -224 30 -226 Z M-46 -248 Q-66 -196 -34 -170 Q4 -152 48 -152 L48 -170 Q10 -174 -16 -190 Z" fill="#6a3fc0" />
  </g>
);

const Bassist = () => (
  <g className="mk-sway" style={{ '--d': '-0.7s' } as Vars}>
    <ellipse cx="0" cy="4" rx="100" ry="12" fill="#12021f" opacity="0.5" />
    <path d="M-10 0 L0 -150 H60 L74 0 H42 L32 -104 L22 0 Z" fill="#241046" />
    <path d="M-26 0 H22 V-13 H-4 Z M40 0 H92 Q86 -13 68 -13 H40 Z" fill="#f6efe0" />
    <path d="M-20 -118 Q-26 -226 -4 -268 Q30 -288 66 -268 Q90 -226 84 -118 Q30 -104 -20 -118 Z" fill="#9a2560" />
    <path d="M20 -276 L30 -236 L42 -276 Z" fill="#f6efe0" />
    <path d="M2 -316 Q0 -282 30 -276 Q60 -282 58 -316 Z" fill="#d29a74" />
    <path d="M-26 -314 Q30 -330 86 -314 Q30 -302 -26 -314 Z M-2 -320 Q-4 -362 20 -358 Q30 -350 40 -358 Q64 -362 62 -320 Z" fill="#241046" />
    <path d="M-2 -322 Q30 -334 62 -322 V-330 Q30 -342 -2 -330 Z" fill="#35d13c" />
    <path d="M-62 -4 V-20 M-62 -20 Q-124 -22 -116 -84 Q-112 -112 -94 -122 Q-114 -134 -106 -166 Q-94 -196 -62 -196 Q-30 -196 -18 -166 Q-10 -134 -30 -122 Q-12 -112 -8 -84 Q0 -22 -62 -20 Z" fill="url(#mk-wood)" stroke="#4d1c08" strokeWidth="3" />
    <path d="M-69 -178 L-66 -364 H-58 L-55 -178 Z" fill="#2a0f06" />
    <path d="M-68 -364 Q-78 -392 -58 -390 Q-46 -384 -56 -364 Z M-78 -372 H-46" fill="#4d1c08" stroke="#f5c542" strokeWidth="4" />
    <path d="M-65 -360 V-66 M-62 -360 V-66 M-59 -360 V-66" stroke="#ffe9b0" strokeWidth="1.2" />
    <path d="M-84 -96 q-8 12 0 26 M-40 -96 q8 12 0 26 M-76 -66 H-48" stroke="#2a0f06" strokeWidth="4" fill="none" />
    <path d="M-10 -248 Q-54 -262 -70 -292 L-54 -302 Q-32 -276 4 -270 Z M70 -246 Q84 -190 40 -164 Q-4 -140 -50 -142 L-50 -160 Q-4 -164 20 -186 Z" fill="#c0387c" />
  </g>
);

/** Маска: a 1940s night club with velvet curtains, a sunburst stage and a swing band. */
export function MaskBackdrop() {
  return (
    <Scenery focus="center">
      <defs>
        <radialGradient id="mk-wall" cx="0.5" cy="0.62" r="0.75">
          <stop offset="0" stopColor="#8a2fc4" />
          <stop offset="0.45" stopColor="#4a1583" />
          <stop offset="1" stopColor="#1a0636" />
        </radialGradient>
        <linearGradient id="mk-velvet" x1="0" x2="1">
          <stop offset="0" stopColor="#6b0c36" />
          <stop offset="0.5" stopColor="#b61d52" />
          <stop offset="1" stopColor="#7c1040" />
        </linearGradient>
        <linearGradient id="mk-floor" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#7a2f9e" />
          <stop offset="1" stopColor="#1f0838" />
        </linearGradient>
        <linearGradient id="mk-brass" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fff2b0" />
          <stop offset="0.5" stopColor="#f0b52c" />
          <stop offset="1" stopColor="#a8690e" />
        </linearGradient>
        <linearGradient id="mk-wood" x1="0" x2="1">
          <stop offset="0" stopColor="#d9742c" />
          <stop offset="1" stopColor="#7a2f10" />
        </linearGradient>
        <radialGradient id="mk-lampglow">
          <stop offset="0" stopColor="#ffd45e" stopOpacity="0.6" />
          <stop offset="1" stopColor="#ffd45e" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="mk-beam" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f3ffb8" stopOpacity="0.5" />
          <stop offset="1" stopColor="#c8ff6a" stopOpacity="0" />
        </linearGradient>
        <clipPath id="mk-arch">
          <path d="M340 700 V470 Q340 120 800 120 Q1260 120 1260 470 V700 Z" />
        </clipPath>
      </defs>
      <rect width={WIDTH} height={HEIGHT} fill="url(#mk-wall)" />

      {/* Sunburst shell behind the stage */}
      <g clipPath="url(#mk-arch)">
        <rect x="340" y="120" width="920" height="580" fill="#3f1178" />
        {range(19, (i) => (
          <path key={i} d="M800 690 L754 40 H846 Z" transform={`rotate(${-90 + i * 10} 800 690)`} fill={i % 2 ? '#2f9e3f' : '#6b22ac'} opacity={i % 2 ? 0.62 : 0.7} />
        ))}
        <circle cx="800" cy="690" r="150" fill="#ffd94a" opacity="0.9" />
        <circle cx="800" cy="690" r="118" fill="#ff8a3a" opacity="0.75" />
      </g>
      {[0, 26, 52].map((grow, i) => (
        <path key={grow} d={`M${340 - grow} 700 V470 Q${340 - grow} ${120 - grow} 800 ${120 - grow} Q${1260 + grow} ${120 - grow} ${1260 + grow} 470 V700`} fill="none" stroke={['#ffd94a', '#ff4f8b', '#ffd94a'][i]} strokeWidth={[10, 5, 5][i]} />
      ))}
      <g>
        {range(38, (i) => {
          const a = Math.PI * (i / 37);
          return <circle key={i} className="art-twinkle" cx={800 - Math.cos(a) * 473} cy={i === 0 || i === 37 ? 660 : 470 - Math.sin(a) * 363} r="6" fill="#fff6c0" style={{ '--d': `${-(i % 4) * 0.6}s` } as Vars} />;
        })}
      </g>

      {/* Stage floor with steps */}
      <path d="M190 700 H1410 L1600 900 H0 Z" fill="url(#mk-floor)" />
      <g stroke="#e58cff" strokeWidth="2" opacity="0.24">
        {range(17, (i) => (
          <path key={i} d={`M${190 + i * 76.25} 700 L${i * 100} 900`} />
        ))}
        <path d="M152 740 H1448 M96 800 H1504" />
      </g>
      <path d="M190 690 H1410 V704 H190 Z" fill="#ffd94a" />
      <ellipse cx="800" cy="790" rx="300" ry="52" fill="#d9ff7a" opacity="0.26" />

      {/* Spotlights */}
      <g className="mk-beams">
        <path className="mk-beam" d="M470 0 L300 760 H620 Z" fill="url(#mk-beam)" />
        <path className="mk-beam is-right" d="M1130 0 L980 760 H1300 Z" fill="url(#mk-beam)" />
      </g>

      <g transform="translate(330 756) scale(1.06)">
        <Saxophonist />
      </g>
      <g transform="translate(1262 756) scale(1.06)">
        <Bassist />
      </g>
      {/* Vintage microphone, centre stage */}
      <g transform="translate(800 790)">
        <path d="M-40 0 H40 L26 -12 H-26 Z M-4 -10 V-250 H4 V-10 Z" fill="#d7dfe8" />
        <rect x="-26" y="-326" width="52" height="80" rx="24" fill="#d7dfe8" stroke="#6d7888" strokeWidth="4" />
        <path d="M-24 -302 H24 M-26 -286 H26 M-24 -270 H24 M-10 -324 V-248 M10 -324 V-248" stroke="#6d7888" strokeWidth="4" />
      </g>

      <Curtain />
      <Curtain flip />
      {/* Scalloped pelmet */}
      <path d={`M0 0 H${WIDTH} V46 ${range(16, (i) => `Q${WIDTH - 50 - i * 100} 104 ${WIDTH - 100 - i * 100} 46`).join(' ')} Z`} fill="#8a1244" />
      <path d={`M0 46 ${range(16, (i) => `Q${50 + i * 100} 104 ${100 + i * 100} 46`).join(' ')}`} fill="none" stroke="#f5c542" strokeWidth="7" />

      <ClubTable x={150} y={800} />
      <ClubTable x={1450} y={800} />
      <g fill="#c9ff7a" fontSize="44" fontFamily="serif">
        {[[250, 300, '♪'], [1370, 330, '♫'], [214, 200, '♫'], [1420, 210, '♪']].map(([x, y, note], i) => (
          <text key={i} className="mk-note" x={x} y={y} style={{ '--d': `${-i * 1.3}s` } as Vars}>
            {note}
          </text>
        ))}
      </g>
    </Scenery>
  );
}

/** Zoot-suit pinstripes and a grinning carnival mask. */
export function MaskCardBack() {
  return (
    <CardBackSvg>
      <defs>
        <radialGradient id="mkc-cloth" cx="0.5" cy="0.45" r="0.8">
          <stop offset="0" stopColor="#ffe95e" />
          <stop offset="0.6" stopColor="#f6c81e" />
          <stop offset="1" stopColor="#c98a08" />
        </radialGradient>
        <radialGradient id="mkc-face" cx="0.4" cy="0.3" r="0.85">
          <stop offset="0" stopColor="#a6f56a" />
          <stop offset="0.5" stopColor="#3cbf43" />
          <stop offset="1" stopColor="#0d6a2c" />
        </radialGradient>
        <radialGradient id="mkc-night">
          <stop offset="0" stopColor="#7c2bb8" />
          <stop offset="1" stopColor="#2a0a4e" />
        </radialGradient>
        <pattern id="mkc-stripes" width="20" height="20" patternUnits="userSpaceOnUse">
          <path d="M5 0 V20" stroke="#8a5a06" strokeWidth="1.6" opacity="0.55" />
          <path d="M9 0 V20" stroke="#fff9c4" strokeWidth="1" opacity="0.7" />
        </pattern>
      </defs>
      <rect width="300" height="400" fill="url(#mkc-cloth)" />
      <rect width="300" height="400" fill="url(#mkc-stripes)" />
      <g fill="none" stroke="#4a1583">
        <rect x="14" y="14" width="272" height="372" rx="14" strokeWidth="5" />
        <rect x="23" y="23" width="254" height="354" rx="9" strokeWidth="1.6" />
      </g>
      <g fill="#4a1583" fontSize="46" fontFamily="serif" textAnchor="middle">
        <text x="54" y="74">♪</text>
        <text x="246" y="74">♫</text>
        <text x="54" y="364">♫</text>
        <text x="246" y="364">♪</text>
      </g>
      <g fill="#4a1583">
        {range(24, (i) => (
          <path key={i} transform={`rotate(${i * 15} 150 200)`} d="M150 76 L160 104 H140 Z" />
        ))}
      </g>
      <circle cx="150" cy="200" r="100" fill="url(#mkc-night)" stroke="#4a1583" strokeWidth="5" />
      <g fill="#ffe03a">
        {range(24, (i) => (
          <circle key={i} cx={150 + Math.cos((i * Math.PI) / 12) * 90} cy={200 + Math.sin((i * Math.PI) / 12) * 90} r={rnd('mkc-bulb', i, 2.6, 3.4)} />
        ))}
      </g>
      <g>
        <path d="M92 172 Q70 168 58 150 M208 172 Q230 168 242 150" stroke="#ff4f8b" strokeWidth="7" fill="none" strokeLinecap="round" />
        <path d="M150 124 Q212 122 212 172 Q212 232 184 260 Q166 276 150 276 Q134 276 116 260 Q88 232 88 172 Q88 122 150 124 Z" fill="url(#mkc-face)" stroke="#07451c" strokeWidth="3" />
        <path d="M102 168 Q120 142 142 170 Q122 186 102 168 Z M198 168 Q180 142 158 170 Q178 186 198 168 Z" fill="#1a0636" stroke="#ffe03a" strokeWidth="3" />
        <path d="M98 150 Q118 126 144 148 M202 150 Q182 126 156 148" stroke="#07451c" strokeWidth="6" fill="none" strokeLinecap="round" />
        <path d="M150 172 Q140 196 143 202 Q150 208 157 202 Q160 196 150 172 Z" fill="#0d6a2c" opacity="0.65" />
        <path d="M102 210 Q150 232 198 210 Q190 258 150 260 Q110 258 102 210 Z" fill="#fffdf0" stroke="#07451c" strokeWidth="4" strokeLinejoin="round" />
        <path d="M106 232 Q150 250 194 232 M126 219 L130 254 M150 223 V260 M174 219 L170 254" stroke="#07451c" strokeWidth="2.4" fill="none" />
        <path d="M108 142 Q120 130 136 130" stroke="#eaffc4" strokeWidth="5" fill="none" strokeLinecap="round" opacity="0.8" />
      </g>
    </CardBackSvg>
  );
}
