import { CardBackSvg, Corners, range, rnd, Scenery, type Vars } from './kit';

/** Plain domino mask, about 100 wide, centred at (0, 0): the sign the city throws on the clouds. */
export function DominoMask() {
  return (
    <path
      fillRule="evenodd"
      d="M0 -9 Q18 -23 50 -19 Q55 9 33 20 Q14 25 0 8 Q-14 25 -33 20 Q-55 9 -50 -19 Q-18 -23 0 -9Z M12 2 Q24 -10 38 -5 Q33 9 21 10 Q14 9 12 2Z M-12 2 Q-24 -10 -38 -5 Q-33 9 -21 10 Q-14 9 -12 2Z"
    />
  );
}

/** Stepped art-deco tower standing on (x, 760) with a few lit windows. */
function Tower({ seed, x, w, h, fill, spire = false }: { seed: string; x: number; w: number; h: number; fill: string; spire?: boolean }) {
  const cols = Math.floor((w - 16) / 18);
  const rows = Math.floor((h - 50) / 26);
  return (
    <g transform={`translate(${x} 760)`}>
      <path d={`M0 0 V${-h * 0.72} H${w * 0.12} V${-h * 0.88} H${w * 0.26} V${-h} H${w * 0.74} V${-h * 0.88} H${w * 0.88} V${-h * 0.72} H${w} V0Z`} fill={fill} />
      {spire && <path d={`M${w * 0.34} ${-h} L${w * 0.5} ${-h - 130} L${w * 0.66} ${-h}Z M${w * 0.49} ${-h - 120} h${w * 0.02} v-46 h${-w * 0.02}Z`} fill={fill} />}
      <g fill="#ffd98a">
        {range(cols * rows, (i) => {
          if (rnd(`${seed}-lit`, i, 0, 1) > 0.27) return null;
          const cx = 12 + (i % cols) * 18;
          const cy = -h * 0.7 + 12 + Math.floor(i / cols) * 26;
          return cy < -14 ? <rect key={i} x={cx} y={cy} width="8" height="13" opacity={rnd(`${seed}-dim`, i, 0.35, 0.95)} /> : null;
        })}
      </g>
    </g>
  );
}

/** Caped guard seen from behind, feet at (0, 0), about 190 tall; the cape blows to the left. */
function CapedGuard() {
  return (
    <g>
      <path d="M-14 0 L-10 -70 H12 L18 0 H6 L2 -52 L-4 0Z" fill="#141c33" />
      <path className="dc-cape" d="M-20 -146 Q0 -156 22 -146 Q30 -90 20 -30 Q-4 -20 -34 -34 Q-60 -14 -96 -30 Q-76 -44 -66 -66 Q-88 -60 -104 -70 Q-52 -92 -20 -146Z" fill="#8f1f33" />
      <path d="M-20 -146 Q0 -156 22 -146 Q26 -120 24 -96 Q-10 -98 -34 -118Z" fill="#b22c43" />
      <path d="M20 -142 Q36 -120 30 -84 L20 -86 Q24 -114 14 -132Z" fill="#26345c" />
      <circle cy="-166" r="17" fill="#26345c" />
      <path d="M-17 -168 Q0 -176 17 -168 V-160 Q0 -166 -17 -160Z" fill="#141c33" />
    </g>
  );
}

/** Art-deco city at night: a searchlight throws a mask on the clouds, a caped guard waits on the ledge. */
export function VigilBackdrop() {
  return (
    <Scenery>
      <defs>
        <linearGradient id="dc-sky" x2="0" y2="1">
          <stop offset="0" stopColor="#0a1230" />
          <stop offset="0.55" stopColor="#24386e" />
          <stop offset="0.85" stopColor="#7a5a86" />
        </linearGradient>
        <linearGradient id="dc-beam" x1="0" y1="1" x2="0.72" y2="0">
          <stop offset="0" stopColor="#fff3c0" stopOpacity="0.75" />
          <stop offset="1" stopColor="#fff3c0" stopOpacity="0.16" />
        </linearGradient>
        <radialGradient id="dc-disc">
          <stop offset="0" stopColor="#fff8dc" />
          <stop offset="0.8" stopColor="#ffe796" />
          <stop offset="1" stopColor="#ffe796" stopOpacity="0.55" />
        </radialGradient>
      </defs>
      <rect width="1600" height="900" fill="url(#dc-sky)" />
      {range(60, (i) => (
        <circle key={i} cx={rnd('dc-star', i, 0, 1600)} cy={rnd('dc-star-y', i, 0, 330)} r={rnd('dc-star-r', i, 0.8, 2)} fill="#dfe6ff" opacity="0.7" />
      ))}
      <g fill="#41548e">
        {range(11, (i) => (
          <ellipse key={i} className="dc-cloud" cx={rnd('dc-cl', i, 480, 1420)} cy={rnd('dc-cl-y', i, 130, 270)} rx={rnd('dc-cl-w', i, 90, 190)} ry={rnd('dc-cl-h', i, 24, 50)} opacity="0.6" style={{ '--d': `${-i * 5}s` } as Vars} />
        ))}
      </g>
      <g fill="#2b3f78">
        {range(13, (i) => (
          <Tower key={i} seed={`dc-far${i}`} x={-30 + i * 128} w={rnd('dc-fw', i, 90, 130)} h={rnd('dc-fh', i, 240, 430)} fill="#2b3f78" />
        ))}
      </g>
      <g className="dc-beam">
        <path d="M150 640 L1130 160 L1230 290 L176 662Z" fill="url(#dc-beam)" />
        <g transform="translate(1190 218) rotate(-6) scale(0.86)">
          <ellipse rx="142" ry="96" fill="url(#dc-disc)" />
          <g transform="scale(1.75)" fill="#1a2650">
            <DominoMask />
          </g>
        </g>
      </g>
      <Tower seed="dc-a" x={250} w={150} h={400} fill="#1a2650" />
      <Tower seed="dc-b" x={420} w={190} h={300} fill="#1f2d5c" />
      <Tower seed="dc-c" x={960} w={180} h={330} fill="#1f2d5c" />
      <Tower seed="dc-d" x={1130} w={170} h={450} fill="#1a2650" spire />
      <Tower seed="dc-e" x={640} w={270} h={220} fill="#1a2650" />
      <rect y="756" width="1600" height="144" fill="#141d40" />
      <path d="M0 812 H1600" stroke="#0a1230" strokeWidth="26" />
      <g className="dc-train">
        <rect x="560" y="770" width="330" height="34" rx="12" fill="#c9d3ea" />
        <path d="M560 790 H890" stroke="#d3263a" strokeWidth="5" />
        {range(9, (i) => (
          <rect key={i} x={576 + i * 34} y="776" width="22" height="9" rx="2" fill="#ffd98a" />
        ))}
      </g>
      <g stroke="#0a1230" strokeWidth="12">
        {range(9, (i) => (
          <path key={i} d={`M${100 + i * 190} 820 V900`} />
        ))}
      </g>
      <g>
        <path d="M0 900 V690 H292 V712 H270 V900Z" fill="#0e1530" />
        <path d="M0 690 H292 V704 H0Z" fill="#3a4a7c" />
        <g transform="translate(62 690)">
          <path d="M-34 0 L-26 -74 M34 0 L26 -74 M0 0 V-74 M-32 -26 L30 -50 M32 -26 L-30 -50" stroke="#26345c" strokeWidth="7" />
          <path d="M-46 -74 H46 V-158 H-46Z" fill="#5a3f3c" />
          <path d="M-52 -156 L0 -196 L52 -156Z" fill="#38425e" />
          <path d="M-46 -96 H46 M-46 -134 H46" stroke="#38425e" strokeWidth="5" />
          <path d="M-24 -74 V-156 M0 -74 V-156 M24 -74 V-156" stroke="#472f2e" strokeWidth="3" />
        </g>
        <g transform="translate(172 690)">
          <path d="M-36 0 L-14 -34 H14 L36 0Z" fill="#38425e" />
          <g transform="rotate(62 0 -44)">
            <path d="M-32 -16 Q-32 14 0 16 Q32 14 32 -16Z" fill="#5d6a8b" />
            <rect x="-38" y="-30" width="76" height="16" rx="5" fill="#8b99bd" />
            <ellipse cy="-30" rx="34" ry="8" fill="#fff8dc" />
          </g>
        </g>
      </g>
      <g>
        <path d="M1330 900 V724 H1310 V700 H1600 V900Z" fill="#0e1530" />
        <path d="M1310 700 H1600 V714 H1310Z" fill="#3a4a7c" />
        <path d="M1352 740 H1600 M1352 762 H1600" stroke="#1f2d5c" strokeWidth="6" />
        <g transform="translate(1448 700) scale(1.3)">
          <CapedGuard />
        </g>
      </g>
    </Scenery>
  );
}

/** Midnight blue art-deco rays with the domino mask on a gold disc. */
export function VigilCardBack() {
  return (
    <CardBackSvg>
      <defs>
        <radialGradient id="dcc-bg">
          <stop offset="0" stopColor="#2f56a8" />
          <stop offset="1" stopColor="#0c1634" />
        </radialGradient>
      </defs>
      <rect width="300" height="400" fill="url(#dcc-bg)" />
      <g stroke="#ffd75a" strokeWidth="1.6" opacity="0.4">
        {range(36, (i) => (
          <path key={i} d="M150 122 V-90" transform={`rotate(${i * 10} 150 200)`} />
        ))}
      </g>
      <path d="M34 372 V300 H52 V268 H70 V318 H88 V286 H106 V330 H194 V286 H212 V318 H230 V268 H248 V300 H266 V372Z M34 28 V74 H52 V100 H70 V62 H88 V84 H106 V50 H194 V84 H212 V62 H230 V100 H248 V74 H266 V28Z" fill="#0a1230" />
      <rect x="16" y="16" width="268" height="368" rx="16" fill="none" stroke="#ffd75a" strokeWidth="6" />
      <rect x="27" y="27" width="246" height="346" rx="9" fill="none" stroke="#d3263a" strokeWidth="2.5" />
      <g fill="#ffd75a">
        <Corners d="M0 0 H48 V8 H34 V16 H22 V26 H12 V38 H6 V52 H0Z" />
      </g>
      <circle cx="150" cy="200" r="80" fill="#0a1230" stroke="#ffd75a" strokeWidth="5" />
      <circle cx="150" cy="200" r="66" fill="#ffd75a" />
      <g transform="translate(150 200) scale(1.16)" fill="#12204a">
        <DominoMask />
      </g>
    </CardBackSvg>
  );
}
