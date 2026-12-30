import { BareTree, CardBackSvg, Corners, growTree, range, rnd, Scenery, type Vars } from './kit';

const TREE_LEFT = growTree('we-left', 60, 900, 150, 30, 6, 0.1);
const TREE_RIGHT = growTree('we-right', 1550, 900, 160, 32, 6, -0.12);

/** Perched raven facing right, feet at (0, 0), about 90 units tall. */
export function Raven({ fill = '#0c0a12' }: { fill?: string }) {
  return (
    <>
      <path
        d="M-6 0 L-8 -14 Q-34 -20 -62 14 Q-52 -30 -28 -50 Q-20 -84 6 -88 Q24 -90 28 -76 L54 -68 L28 -62 Q34 -26 8 -14 L8 0 H2 L0 -14 L0 0Z"
        fill={fill}
      />
      <path d="M-28 -46 Q-10 -30 -30 -4 M-18 -44 Q0 -28 -16 -10" stroke="#5c5278" strokeWidth="2.5" fill="none" />
      <circle cx="16" cy="-76" r="3.4" fill="#efe9ff" />
    </>
  );
}

/** Pointed arch window, base centre at (0, 0). */
function Arch({ x, y, w = 24, h = 56, lit = true }: { x: number; y: number; w?: number; h?: number; lit?: boolean }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <path
        className={lit ? 'we-window' : undefined}
        d={`M${-w / 2} 0 V${-h * 0.6} Q${-w / 2} ${-h * 0.85} 0 ${-h} Q${w / 2} ${-h * 0.85} ${w / 2} ${-h * 0.6} V0Z`}
        fill={lit ? '#e9dcae' : '#15121f'}
        style={{ '--d': `${-((x * 7) % 9)}s` } as Vars}
      />
      <path d={`M0 0 V${-h} M${-w / 2} ${-h * 0.42} H${w / 2}`} stroke="#15121f" strokeWidth="3" />
    </g>
  );
}

function Spire({ x, y, w, h }: { x: number; y: number; w: number; h: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <path d={`M${-w / 2} 0 V${-h} H${w / 2} V0Z`} fill="#2a2539" />
      <path d={`M0 0 V${-h} H${w / 2} V0Z`} fill="#1e1a2b" />
      <path d={`M${-w / 2 - 8} ${-h} L0 ${-h - w * 1.9} L${w / 2 + 8} ${-h}Z`} fill="#15121f" />
      <path d={`M0 ${-h - w * 1.9} v-26 M-7 ${-h - w * 1.9 - 15} h14`} stroke="#15121f" strokeWidth="4" />
    </g>
  );
}

/** The round web window: one half colourless, the other full of colour. */
function WebWindow() {
  const colours = ['#e58fb1', '#f2c46d', '#8fc7a4', '#7fb3dc', '#b48fe0', '#e59a78'];
  const point = (angle: number, r: number) => `${(Math.cos(angle) * r).toFixed(1)} ${(Math.sin(angle) * r).toFixed(1)}`;
  return (
    <g transform="translate(800 372)">
      <circle r="98" fill="#15121f" />
      {range(12, (i) => {
        const from = -Math.PI / 2 + (i * Math.PI) / 6;
        const to = from + Math.PI / 6;
        return (
          <path
            key={i}
            d={`M0 0 L${point(from, 88)} A88 88 0 0 1 ${point(to, 88)}Z`}
            fill={i < 6 ? colours[i] : i % 2 ? '#8d86a3' : '#6d6685'}
            opacity="0.92"
          />
        );
      })}
      <g fill="none" stroke="#15121f" strokeWidth="4">
        {range(12, (i) => (
          <path key={i} d={`M0 0 L${point((i * Math.PI) / 6, 88)}`} />
        ))}
        {[30, 56, 80].map((r) => (
          <path
            key={r}
            d={`M${range(12, (i) => {
              const a = (i * Math.PI) / 6;
              return `${point(a, r)} Q${point(a + Math.PI / 12, r * 0.84)} `;
            }).join('')}${point(0, r)}`}
          />
        ))}
      </g>
      <circle r="92" fill="none" stroke="#3a3350" strokeWidth="9" />
    </g>
  );
}

function Academy() {
  return (
    <g>
      <Spire x={420} y={690} w={70} h={190} />
      <Spire x={1180} y={690} w={70} h={190} />
      <Spire x={530} y={690} w={92} h={290} />
      <Spire x={1070} y={690} w={92} h={290} />
      <path d="M380 690 V560 H1220 V690Z" fill="#231f31" />
      <path d="M580 690 V430 L800 200 L1020 430 V690Z" fill="#2a2539" />
      <path d="M800 200 L1020 430 V690 H800Z" fill="#1e1a2b" opacity="0.7" />
      <path d="M560 440 L800 186 L1040 440" fill="none" stroke="#15121f" strokeWidth="16" />
      <Spire x={640} y={400} w={44} h={90} />
      <Spire x={960} y={400} w={44} h={90} />
      <WebWindow />
      {[420, 530, 1070, 1180].map((x, i) => (
        <g key={x}>
          <Arch x={x} y={i % 3 ? 470 : 570} lit={i !== 1} />
          <Arch x={x} y={650} lit={i !== 2} />
        </g>
      ))}
      {[640, 700, 900, 960].map((x, i) => (
        <Arch key={x} x={x} y={650} w={34} h={92} lit={i !== 2} />
      ))}
      <path d="M752 690 V600 Q752 552 800 530 Q848 552 848 600 V690Z" fill="#0f0c18" />
      <path d="M800 536 V690 M766 600 h20 M814 600 h20" stroke="#4a4164" strokeWidth="4" />
    </g>
  );
}

/** A cello on the balcony with a music stand. */
function CelloBalcony() {
  return (
    <g>
      <path d="M-40 760 H262 V790 H-40Z" fill="#4a435c" />
      <path d="M-40 790 H250 V900 H-40Z" fill="#231f31" />
      <g transform="translate(118 560) rotate(9)">
        <path d="M0 -170 V20" stroke="#120d14" strokeWidth="11" />
        <path d="M-9 -186 Q0 -208 12 -190 Q14 -174 2 -170 Q-8 -172 -9 -186Z" fill="#3a1c18" />
        <path
          d="M0 -50 Q-44 -52 -46 -8 Q-46 18 -30 32 Q-40 44 -56 56 Q-76 90 -58 134 Q-38 168 0 168 Q38 168 58 134 Q76 90 56 56 Q40 44 30 32 Q46 18 46 -8 Q44 -52 0 -50Z"
          fill="#6b2c22"
          stroke="#2a100e"
          strokeWidth="5"
        />
        <path d="M-30 -20 Q-36 6 -18 26 M-40 84 Q-48 116 -26 140" stroke="#b86a4c" strokeWidth="5" fill="none" opacity="0.7" />
        <path d="M-24 50 q-12 16 0 34 M24 50 q12 16 0 34" stroke="#160808" strokeWidth="5" fill="none" />
        <path d="M-7 -60 H7 L10 46 H-10Z M-16 82 H16 L12 90 H-12Z M-9 104 H9 L5 142 H-5Z" fill="#120d14" />
        <path d="M-3 -164 L-6 86 M3 -164 L6 86" stroke="#d9d2e6" strokeWidth="1.6" />
        <path d="M0 168 V206" stroke="#b8b4c4" strokeWidth="4" />
        <path d="M-92 26 L78 66" stroke="#8a5a3a" strokeWidth="5" />
        <path d="M-90 34 L78 74" stroke="#efe9ff" strokeWidth="2" />
      </g>
      <g fill="#5c5472">
        <path d="M-40 690 H258 V706 H-40Z" />
        {range(9, (i) => (
          <path key={i} d={`M${-26 + i * 34} 706 q12 14 3 27 t3 27 h12 q-9 -14 -1 -27 t-3 -27Z`} opacity="0.95" />
        ))}
      </g>
      <g transform="translate(226 690) scale(0.95)">
        <Raven />
      </g>
    </g>
  );
}

/** Headstones, an iron gate and a crypt with a raven on top. */
function Graveyard() {
  return (
    <g>
      <g transform="translate(1440 790)">
        <path d="M-74 0 V-160 L20 -224 L114 -160 V0Z" fill="#3a3448" />
        <path d="M-92 -156 L20 -236 L132 -156 L122 -142 L20 -214 L-82 -142Z" fill="#544c68" />
        <path d="M-28 0 V-88 Q-28 -124 20 -138 Q68 -124 68 -88 V0Z" fill="#100d18" />
        <path d="M-8 0 V-118 M20 0 V-136 M48 0 V-118 M-28 -52 H68" stroke="#6d6685" strokeWidth="5" />
        <path d="M-62 0 V-140 H-46 V0Z M86 0 V-140 H102 V0Z" fill="#6d6685" />
        <circle cx="20" cy="-172" r="12" fill="#100d18" />
        <g transform="translate(18 -234) scale(-0.95 0.95)">
          <Raven />
        </g>
      </g>
      {[
        [1300, 812, 0.8, -5],
        [1366, 850, 1.1, 4],
        [1546, 858, 1.05, -4],
        [330, 838, 0.8, 5],
      ].map(([x, y, s, r], i) => (
        <g key={x} transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
          <path d="M-32 0 V-66 Q-32 -98 0 -98 Q32 -98 32 -66 V0Z" fill="#77708c" />
          <path d="M12 0 V-94 Q32 -90 32 -66 V0Z" fill="#544c68" />
          {i % 2 ? (
            <path d="M-6 -78 V-30 M-20 -62 H8" stroke="#2a2539" strokeWidth="6" />
          ) : (
            <path d="M-20 -62 H10 M-20 -48 H4 M-20 -34 H10" stroke="#2a2539" strokeWidth="5" />
          )}
        </g>
      ))}
    </g>
  );
}

/** Gothic academy on a moonlit night: a web window, a cello on the balcony, an old graveyard and ravens. */
export function RavenBackdrop() {
  return (
    <Scenery>
      <defs>
        <linearGradient id="we-sky" x2="0" y2="1">
          <stop offset="0" stopColor="#120f1c" />
          <stop offset="0.5" stopColor="#3b3354" />
          <stop offset="0.8" stopColor="#8a7fa6" />
        </linearGradient>
        <radialGradient id="we-halo">
          <stop offset="0" stopColor="#e8e1ff" stopOpacity="0.6" />
          <stop offset="1" stopColor="#e8e1ff" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="we-fog">
          <stop offset="0" stopColor="#cfc6e4" stopOpacity="0" />
          <stop offset="0.5" stopColor="#cfc6e4" stopOpacity="0.5" />
          <stop offset="1" stopColor="#cfc6e4" stopOpacity="0" />
        </linearGradient>
      </defs>
      <rect width="1600" height="900" fill="url(#we-sky)" />
      <circle cx="1150" cy="190" r="260" fill="url(#we-halo)" />
      <circle cx="1150" cy="190" r="92" fill="#efeaf8" />
      <g fill="#cbc3dc">
        <circle cx="1122" cy="172" r="17" />
        <circle cx="1176" cy="220" r="24" />
        <circle cx="1172" cy="152" r="9" />
      </g>
      <g fill="#1d1829" opacity="0.75">
        {range(6, (i) => (
          <ellipse
            key={i}
            className="we-cloud"
            cx={rnd('we-cloud', i, 0, 1600)}
            cy={rnd('we-cloud-y', i, 60, 290)}
            rx={rnd('we-cloud-w', i, 150, 290)}
            ry={rnd('we-cloud-h', i, 14, 30)}
            style={{ '--d': `${-i * 9}s` } as Vars}
          />
        ))}
      </g>
      <path className="we-bolt" d="M330 40 L292 150 L330 146 L284 262 L372 126 L332 130 L372 40Z" fill="#f4efff" />
      <path d="M0 640 Q200 560 420 620 T860 600 T1260 610 T1600 570 V900 H0Z" fill="#2c2640" />
      <Academy />
      <path d="M0 720 Q400 660 800 686 T1600 700 V900 H0Z" fill="#1c1829" />
      <path d="M752 688 H848 L980 900 H620Z" fill="#4c4462" />
      {range(7, (i) => (
        <path key={i} d={`M${748 - i * 18} ${706 + i * 30} H${852 + i * 18}`} stroke="#2c2640" strokeWidth="4" />
      ))}
      <BareTree limbs={TREE_LEFT} stroke="#0e0b16" />
      <BareTree limbs={TREE_RIGHT} stroke="#0e0b16" />
      <Graveyard />
      <CelloBalcony />
      {range(4, (i) => (
        <ellipse
          key={i}
          className="we-mist"
          cx={200 + i * 420}
          cy={790 + (i % 2) * 60}
          rx="460"
          ry="46"
          fill="url(#we-fog)"
          style={{ '--d': `${-i * 6}s` } as Vars}
        />
      ))}
    </Scenery>
  );
}

/** Black and white stripes with a cameo of a raven and roses. */
export function RavenCardBack() {
  return (
    <CardBackSvg>
      <rect width="300" height="400" fill="#17141f" />
      {range(10, (i) => (
        <rect key={i} x={i * 30 + 15} width="15" height="400" fill="#2b2638" />
      ))}
      <rect x="16" y="16" width="268" height="368" rx="16" fill="none" stroke="#d9d2e6" strokeWidth="5" />
      <rect x="25" y="25" width="250" height="350" rx="10" fill="none" stroke="#8f7fb8" strokeWidth="2" />
      <g fill="none" stroke="#d9d2e6" strokeWidth="3">
        <Corners d="M0 52 Q14 14 52 0 M0 34 Q8 8 34 0 M0 0 L30 30 M0 18 Q4 4 18 0" />
      </g>
      <g transform="translate(150 200)">
        <ellipse rx="92" ry="116" fill="#17141f" />
        <ellipse rx="86" ry="110" fill="#efeaf8" stroke="#8f7fb8" strokeWidth="5" />
        <ellipse rx="74" ry="98" fill="none" stroke="#17141f" strokeWidth="2.5" strokeDasharray="2 7" strokeLinecap="round" />
        <g transform="translate(4 48) scale(1.25)">
          <Raven fill="#17141f" />
        </g>
        <path d="M-56 52 Q0 38 56 52" stroke="#17141f" strokeWidth="6" fill="none" strokeLinecap="round" />
        {[-34, 0, 34].map((x) => (
          <g key={x} transform={`translate(${x} ${x ? 64 : 70})`}>
            <circle r="13" fill="#2f2450" />
            <path d="M-6 0 a6 6 0 1 1 6 6 M-2 1 a3 3 0 1 1 4 1" stroke="#b9a7e6" strokeWidth="2.4" fill="none" />
          </g>
        ))}
      </g>
    </CardBackSvg>
  );
}
