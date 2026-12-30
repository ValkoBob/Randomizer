import { CardBackSvg, Corners, range, rnd, Scenery, type Vars } from './kit';

/** A skull seen from the front, about 100 units wide, centred on (0, 0). */
export function Skull({ bone = '#f6ecd2', hole = '#1a1410' }: { bone?: string; hole?: string }) {
  return (
    <g>
      <path d="M0 -50 C34 -50 50 -28 48 -2 C47 12 40 20 32 24 L30 44 Q15 52 0 52 T-30 44 L-32 24 C-40 20 -47 12 -48 -2 C-50 -28 -34 -50 0 -50 Z" fill={bone} />
      <path d="M-20 -8 m-15 0 a15 14 0 1 0 30 0 a15 14 0 1 0 -30 0 M20 -8 m-15 0 a15 14 0 1 0 30 0 a15 14 0 1 0 -30 0 M0 8 L8 22 H-8 Z" fill={hole} />
      <path d="M-18 34 V48 M-6 35 V51 M6 35 V51 M18 34 V48" stroke={hole} strokeWidth="3.5" strokeLinecap="round" />
    </g>
  );
}

/** A sail full of wind, hanging from its yard at (x, y). */
function Sail({ x, y, w, h }: { x: number; y: number; w: number; h: number }) {
  const l = x - w / 2;
  const r = x + w / 2;
  return (
    <g>
      <path
        d={`M${l} ${y} H${r} C${r + w * 0.26} ${y + h * 0.4} ${r + w * 0.2} ${y + h * 0.8} ${r + 4} ${y + h} L${x + w * 0.2} ${y + h * 0.9} L${x} ${y + h * 1.02} L${x - w * 0.22} ${y + h * 0.88} L${l - 4} ${y + h} C${l + w * 0.2} ${y + h * 0.7} ${l + w * 0.18} ${y + h * 0.3} ${l} ${y} Z`}
        fill="url(#pr-sail)"
      />
      <path
        d={`M${x - w * 0.18} ${y + 4} C${x + w * 0.02} ${y + h * 0.4} ${x} ${y + h * 0.7} ${x - w * 0.16} ${y + h * 0.88} M${x + w * 0.2} ${y + 4} C${x + w * 0.42} ${y + h * 0.4} ${x + w * 0.38} ${y + h * 0.7} ${x + w * 0.22} ${y + h * 0.88}`}
        fill="none"
        stroke="#7a6a72"
        strokeWidth="2"
        opacity="0.6"
      />
      <path d={`M${l - 10} ${y} H${r + 10}`} stroke="#2c1a16" strokeWidth="6" strokeLinecap="round" />
    </g>
  );
}

/** The black-sailed galleon; its waterline is at y = 0, bow to the right. */
function Galleon() {
  return (
    <g className="pr-sway">
      <g stroke="#3a241c" strokeLinecap="round" fill="none">
        <path d="M-96 -70 V-292 M8 -66 V-350 M104 -66 V-284" strokeWidth="8" />
        <path d="M176 -84 L262 -140" strokeWidth="7" />
        <path d="M8 -346 L-96 -288 L-184 -120 M8 -346 L104 -280 L258 -138 M-96 -288 L-20 -70 M8 -346 L-80 -72 M8 -346 L92 -72 M104 -280 L176 -84" strokeWidth="1.6" opacity="0.8" />
      </g>
      <path d="M252 -132 L112 -262 L150 -92 Z" fill="url(#pr-sail)" opacity="0.94" />
      <Sail x={-96} y={-272} w={74} h={72} />
      <Sail x={-96} y={-190} w={98} h={92} />
      <Sail x={8} y={-328} w={78} h={74} />
      <Sail x={8} y={-244} w={118} h={136} />
      <Sail x={104} y={-262} w={70} h={66} />
      <Sail x={104} y={-184} w={92} h={88} />
      <g transform="translate(16 -178) scale(0.5)">
        <path d="M-60 -52 L60 60 M60 -52 L-60 60" stroke="#e2d5bd" strokeWidth="11" strokeLinecap="round" />
        <Skull bone="#e2d5bd" hole="#221a22" />
      </g>
      <path className="pr-flag" d="M8 -386 C30 -396 44 -374 70 -384 V-352 C44 -344 30 -364 8 -354 Z M8 -390 V-346" fill="#1a1218" stroke="#3a241c" strokeWidth="4" />

      <path d="M-202 -140 L-116 -128 L-112 -84 H126 L134 -102 L204 -92 C190 -40 172 -10 150 14 H-160 C-184 -30 -200 -80 -202 -140 Z" fill="url(#pr-hull)" />
      <path d="M-202 -140 L-116 -128 L-112 -84 H126 L134 -102 L204 -92" fill="none" stroke="#d9a441" strokeWidth="6" strokeLinejoin="round" />
      <path d="M-194 -84 L-112 -66 H188 M-186 -48 L-110 -34 H178 M-176 -16 H164" fill="none" stroke="#2a1510" strokeWidth="3" opacity="0.7" />
      <g fill="#ffd27a" stroke="#d9a441" strokeWidth="3">
        <rect x="-186" y="-122" width="17" height="22" rx="3" />
        <rect x="-160" y="-118" width="17" height="22" rx="3" />
        <rect x="-134" y="-114" width="15" height="21" rx="3" />
      </g>
      {range(6, (i) => (
        <g key={i}>
          <rect x={-92 + i * 42} y="-58" width="22" height="19" fill="#160c0a" stroke="#8a5a2a" strokeWidth="3" />
          <path d={`M${-81 + i * 42} -49 h20`} stroke="#4a4a52" strokeWidth="8" strokeLinecap="round" />
        </g>
      ))}
    </g>
  );
}

/** A palm leaf growing from (0, 0) to the right. */
const FROND = 'M0 0 C40 -34 100 -34 158 22 L138 16 L140 32 L118 12 L116 32 L96 6 L90 28 L74 2 L64 22 L52 0 L40 16 L30 0 L16 8 Z';

function Palm({ x, y, height, lean, size = 1 }: { x: number; y: number; height: number; lean: number; size?: number }) {
  const w = 13 * size;
  return (
    <g transform={`translate(${x} ${y})`}>
      <path d={`M${-w} 0 C${-w * 0.8} ${-height * 0.4} ${lean * 0.4 - w} ${-height * 0.8} ${lean - w * 0.45} ${-height} L${lean + w * 0.45} ${-height} C${lean * 0.4 + w} ${-height * 0.76} ${w * 0.9} ${-height * 0.36} ${w * 1.3} 0 Z`} fill="url(#pr-trunk)" />
      <g transform={`translate(${lean} ${-height}) scale(${size})`}>
        <g className="pr-leaves">
          {[-168, -140, -104, -70, -36, -8, 22].map((turn, i) => (
            <path
              key={turn}
              d={FROND}
              transform={`rotate(${turn}) scale(${rnd('pr-frond', i, 0.88, 1.14)} ${turn < -90 ? -1 : 1})`}
              fill={i % 2 ? '#1f6b4a' : '#2f8a56'}
            />
          ))}
        </g>
        <circle cx="-9" cy="6" r="10" fill="#6a3f1f" />
        <circle cx="10" cy="8" r="11" fill="#7d4c26" />
      </g>
    </g>
  );
}

function Chest() {
  return (
    <g transform="translate(1408 846)">
      <ellipse cx="0" cy="4" rx="112" ry="13" fill="#7a5a34" opacity="0.5" />
      <path d="M-82 -62 L-94 -104 C-88 -150 80 -156 92 -104 L84 -62 Z" fill="#5a2f18" stroke="#d9a441" strokeWidth="6" strokeLinejoin="round" />
      <path d="M-76 -64 L-84 -98 C-70 -130 68 -134 80 -98 L76 -64 Z" fill="#2a130a" />
      <path d="M-78 -58 C-66 -90 -44 -78 -34 -96 C-18 -110 -2 -86 14 -100 C34 -112 42 -84 58 -84 C70 -84 76 -70 78 -58 Z" fill="#f2c14a" />
      {range(16, (i) => (
        <ellipse key={i} cx={rnd('pr-coin-x', i, -62, 62)} cy={rnd('pr-coin-y', i, -88, -62)} rx="10" ry="6.5" fill={i % 3 ? '#ffd968' : '#ffeeb0'} stroke="#b07a1c" strokeWidth="1.6" />
      ))}
      <path d="M-20 -88 l9 -10 12 0 8 10 -14 15 Z" fill="#e0483a" stroke="#ffd0c4" strokeWidth="2" />
      <path d="M36 -84 l8 -9 11 0 7 9 -13 14 Z" fill="#3fc2b0" stroke="#d8fff6" strokeWidth="2" />
      <path d="M-86 -60 H86 L80 2 H-80 Z" fill="#7a4322" stroke="#d9a441" strokeWidth="6" strokeLinejoin="round" />
      <path d="M-82 -38 H82 M-80 -18 H80" stroke="#4c260f" strokeWidth="3" />
      <path d="M-52 -58 V0 M52 -58 V0" stroke="#d9a441" strokeWidth="9" />
      <path d="M-15 -66 H15 V-38 Q0 -26 -15 -38 Z" fill="#f2c14a" stroke="#8a5a14" strokeWidth="3" />
      <path d="M0 -54 V-43" stroke="#5a3408" strokeWidth="5" strokeLinecap="round" />
      <g fill="#ffd968" stroke="#b07a1c" strokeWidth="1.6">
        <ellipse cx="-108" cy="2" rx="12" ry="6" />
        <ellipse cx="-92" cy="8" rx="12" ry="6" />
        <ellipse cx="104" cy="6" rx="12" ry="6" />
      </g>
      {[[-44, -92], [24, -106], [62, -74]].map(([cx, cy], i) => (
        <path key={i} className="pr-glint" d={`M${cx} ${cy - 13} L${cx + 3} ${cy - 3} L${cx + 13} ${cy} L${cx + 3} ${cy + 3} L${cx} ${cy + 13} L${cx - 3} ${cy + 3} L${cx - 13} ${cy} L${cx - 3} ${cy - 3} Z`} fill="#fffbe6" style={{ '--d': `${-i * 0.9}s` } as Vars} />
      ))}
    </g>
  );
}

/** A lagoon before sunset: a black-sailed galleon, a skull-shaped rock and a chest on the beach. */
export function PiratesBackdrop() {
  return (
    <Scenery focus="center">
      <defs>
        <linearGradient id="pr-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#0b3a4e" />
          <stop offset="0.28" stopColor="#1c7480" />
          <stop offset="0.48" stopColor="#7fbfa6" />
          <stop offset="0.62" stopColor="#ffd98c" />
        </linearGradient>
        <linearGradient id="pr-sea" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f0c878" />
          <stop offset="0.12" stopColor="#59b8a6" />
          <stop offset="0.6" stopColor="#1a8088" />
          <stop offset="1" stopColor="#2aa39c" />
        </linearGradient>
        <linearGradient id="pr-sand" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f3d79a" />
          <stop offset="1" stopColor="#b98a4c" />
        </linearGradient>
        <linearGradient id="pr-sail" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#4a3f4c" />
          <stop offset="1" stopColor="#1c161e" />
        </linearGradient>
        <linearGradient id="pr-hull" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#6a3a20" />
          <stop offset="1" stopColor="#25120c" />
        </linearGradient>
        <linearGradient id="pr-trunk" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#a5713e" />
          <stop offset="1" stopColor="#573318" />
        </linearGradient>
        <linearGradient id="pr-rock" x1="0" y1="0" x2="1" y2="0.7">
          <stop offset="0" stopColor="#d9c49a" />
          <stop offset="0.55" stopColor="#8f8a78" />
          <stop offset="1" stopColor="#4a5654" />
        </linearGradient>
        <radialGradient id="pr-glow">
          <stop offset="0" stopColor="#fff6cf" stopOpacity="0.95" />
          <stop offset="0.3" stopColor="#ffe08e" stopOpacity="0.6" />
          <stop offset="1" stopColor="#ffd98c" stopOpacity="0" />
        </radialGradient>
      </defs>

      <rect width="1600" height="900" fill="url(#pr-sky)" />
      <circle cx="800" cy="500" r="420" fill="url(#pr-glow)" />
      <circle cx="800" cy="500" r="54" fill="#fffbe2" />

      <g className="pr-clouds" fill="#ffeec2">
        <path d="M80 330 C110 296 160 300 180 316 C210 280 280 284 296 318 C340 310 372 328 380 346 H60 C62 338 70 332 80 330 Z" opacity="0.55" />
        <path d="M980 250 C1010 214 1070 222 1090 240 C1124 196 1200 208 1214 246 C1256 236 1296 256 1300 274 H960 C962 262 970 254 980 250 Z" opacity="0.4" />
        <path d="M560 392 C590 370 640 374 654 388 C690 366 736 376 744 394 C772 390 790 400 794 410 H540 Z" opacity="0.6" />
        <path d="M1180 420 C1220 392 1280 400 1296 414 C1330 394 1380 404 1392 424 C1420 420 1440 432 1444 442 H1150 Z" opacity="0.6" />
      </g>
      <g className="pr-gulls" fill="none" stroke="#234a50" strokeWidth="4" strokeLinecap="round">
        <path d="M640 300 q14 -14 26 0 q12 -14 26 0 M706 334 q10 -10 19 0 q9 -10 19 0 M948 330 q12 -12 22 0 q10 -12 22 0" />
      </g>

      {/* Islands on the horizon */}
      <path d="M520 566 C560 540 600 534 640 546 C672 530 710 548 740 566 Z M930 566 C964 548 1010 536 1050 550 C1080 544 1110 556 1130 566 Z" fill="#4d9488" />
      <rect y="562" width="1600" height="338" fill="url(#pr-sea)" />
      <path d="M730 566 H870 L960 790 H640 Z" fill="#fff0b8" opacity="0.32" />
      <g stroke="#fff6d2" strokeWidth="4" strokeLinecap="round" opacity="0.6">
        {range(34, (i) => {
          const y = 574 + rnd('pr-wave-y', i, 0, 1) ** 1.3 * 210;
          const x = rnd('pr-wave-x', i, 0, 1600);
          const len = 12 + (y - 560) * 0.24;
          return <path key={i} className="pr-wave" d={`M${x} ${y} q${len / 2} -5 ${len} 0`} fill="none" style={{ '--d': `${-rnd('pr-wave-d', i, 0, 5)}s` } as Vars} />;
        })}
      </g>

      <g transform="translate(236 676)">
        <Galleon />
        <path d="M-190 6 C-150 -6 -110 14 -60 4 S40 14 90 4 150 10 190 2 L200 34 H-196 Z" fill="#39a19a" opacity="0.85" />
        <path d="M-180 10 q24 -10 48 0 t48 0 48 0 48 0 48 0 48 0 48 0" fill="none" stroke="#e6fff2" strokeWidth="4" opacity="0.7" />
      </g>

      {/* The rock that looks like a skull */}
      <g transform="translate(1400 0)">
        <path d="M-182 646 C-206 590 -176 570 -166 520 C-172 420 -120 338 -34 330 C30 306 116 332 142 404 C176 450 160 520 172 566 C206 596 202 630 210 646 Z" fill="url(#pr-rock)" />
        <path d="M-34 330 C30 306 116 332 142 404 C176 450 160 520 172 566 C206 596 202 630 210 646 H96 C130 560 128 420 -34 330 Z" fill="#2f4644" opacity="0.45" />
        <path d="M-128 470 C-120 428 -50 424 -36 462 C-32 500 -62 520 -92 514 C-116 512 -132 496 -128 470 Z M18 466 C32 424 98 432 104 474 C104 508 72 520 46 512 C24 506 12 490 18 466 Z M-18 516 L10 560 L-40 558 Z" fill="#14282c" />
        <path d="M-106 646 C-112 604 -84 588 -10 590 C62 588 92 606 90 646 Z" fill="#14282c" />
        <path d="M-88 598 L-80 624 L-66 592 L-54 622 L-38 590 L-24 624 L-8 590 L8 624 L24 591 L38 622 L52 594 L64 622 L74 602" fill="#8f8a78" />
        <circle className="pr-ember" cx="-80" cy="478" r="12" fill="#ffb84a" />
        <circle className="pr-ember" cx="62" cy="482" r="12" fill="#ffb84a" />
        <path d="M-60 342 C-40 312 -4 330 10 318 C40 300 84 318 100 346 C60 338 10 346 -60 342 Z M-168 520 C-150 510 -140 530 -150 548 Z" fill="#3f8a5a" />
        <path d="M-196 650 q24 -10 48 0 t48 0 48 0 48 0 48 0 48 0 48 0 48 0" fill="none" stroke="#e6fff2" strokeWidth="5" opacity="0.75" />
      </g>

      {/* Beach */}
      <path d="M0 812 C200 776 380 806 560 822 C760 840 940 800 1120 780 C1300 762 1480 774 1600 758 V900 H0 Z" fill="#e6fff2" opacity="0.7" />
      <path d="M0 824 C200 788 380 818 560 834 C760 852 940 812 1120 792 C1300 774 1480 786 1600 770 V900 H0 Z" fill="url(#pr-sand)" />
      {range(60, (i) => (
        <circle key={i} cx={rnd('pr-sand-x', i, 0, 1600)} cy={rnd('pr-sand-y', i, 846, 898)} r={rnd('pr-sand-r', i, 1.4, 3.4)} fill="#9a6f38" opacity="0.4" />
      ))}
      {/* A dotted trail to the cross */}
      <path d="M620 878 C720 850 800 880 900 858 S1040 866 1090 850" fill="none" stroke="#a63a24" strokeWidth="5" strokeDasharray="14 14" strokeLinecap="round" opacity="0.75" />
      <path d="M580 862 l34 28 m0 -28 l-34 28" stroke="#a63a24" strokeWidth="9" strokeLinecap="round" />

      <g className="pr-crab" fill="#d9512c">
        <g transform="translate(800 852)">
          <path d="M-22 4 l-14 10 M-20 10 l-10 10 M22 4 l14 10 M20 10 l10 10 M-18 -6 l-14 -14 M18 -6 l14 -14" stroke="#a83a1c" strokeWidth="5" strokeLinecap="round" />
          <ellipse rx="25" ry="15" />
          <path d="M-32 -20 c-14 -2 -14 -20 0 -20 l-4 11 12 -4 c2 9 -4 13 -8 13 Z M32 -20 c14 -2 14 -20 0 -20 l4 11 -12 -4 c-2 9 4 13 8 13 Z" />
          <circle cx="-8" cy="-17" r="5" fill="#fff" />
          <circle cx="8" cy="-17" r="5" fill="#fff" />
          <circle cx="-7" cy="-17" r="2.4" fill="#1a1410" />
          <circle cx="9" cy="-17" r="2.4" fill="#1a1410" />
        </g>
      </g>

      <Palm x={1552} y={820} height={330} lean={-84} size={1.15} />
      <Palm x={34} y={850} height={250} lean={44} />
      <Chest />
    </Scenery>
  );
}

export function PiratesCardBack() {
  return (
    <CardBackSvg>
      <defs>
        <radialGradient id="prc-bg">
          <stop offset="0" stopColor="#1d8286" />
          <stop offset="0.7" stopColor="#0e4650" />
          <stop offset="1" stopColor="#072730" />
        </radialGradient>
      </defs>
      <rect width="300" height="400" fill="url(#prc-bg)" />
      <g fill="none" stroke="#7fd0c0" strokeWidth="2" opacity="0.2">
        {range(17, (row) => (
          <path key={row} d={`M${row % 2 ? -20 : 0} ${row * 25 + 4} ${'q10 -12 20 0 t20 0 '.repeat(8)}`} />
        ))}
      </g>
      {/* Compass rose */}
      <g transform="translate(150 200)">
        <circle r="104" fill="#0a333c" stroke="#e2b44c" strokeWidth="5" />
        <circle r="92" fill="none" stroke="#e2b44c" strokeWidth="1.8" strokeDasharray="2 10" />
        {range(8, (i) => (
          <path key={i} d={i % 2 ? 'M0 -84 L9 -20 L0 0 L-9 -20 Z' : 'M0 -100 L15 -24 L0 0 L-15 -24 Z'} transform={`rotate(${i * 45})`} fill={i % 2 ? '#8a6a2c' : '#e2b44c'} />
        ))}
        <circle r="62" fill="#0a333c" stroke="#e2b44c" strokeWidth="3" />
        {/* Crossed sabres */}
        {[1, -1].map((side) => (
          <g key={side} transform={`scale(${side} 1)`} strokeLinecap="round">
            <path d="M-62 -52 C-30 -40 24 2 50 54" fill="none" stroke="#dfe8e6" strokeWidth="9" />
            <path d="M-62 -52 C-30 -40 24 2 50 54" fill="none" stroke="#8aa3a4" strokeWidth="2.5" />
            <path d="M34 62 C46 60 60 50 62 38 M50 54 L62 70" fill="none" stroke="#e2b44c" strokeWidth="8" />
          </g>
        ))}
        <g transform="translate(0 -2) scale(0.76)">
          <Skull hole="#0a333c" />
          <path d="M-52 -20 C-46 -62 46 -62 52 -20 C20 -32 -20 -32 -52 -20 Z M46 -28 l24 6 -10 8 14 12 -26 -12 Z" fill="#b8352a" />
        </g>
      </g>
      <g fill="none" stroke="#e2b44c" strokeWidth="3" strokeLinecap="round">
        <rect x="16" y="16" width="268" height="368" rx="16" opacity="0.85" />
        <Corners d="M0 48 C0 20 20 0 48 0 M12 36 C10 18 18 10 36 12 M0 14 a14 14 0 1 1 14 -14" />
      </g>
    </CardBackSvg>
  );
}
