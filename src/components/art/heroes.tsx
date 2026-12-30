import { CardBackSvg, Corners, range, rnd, Scenery } from './kit';

/** Jagged comic burst with `points` spikes, centred at (0, 0). */
export function burst(points: number, outer: number, inner: number) {
  return `M${range(points * 2, (i) => {
    const radius = i % 2 ? inner : outer * (i % 4 ? 0.88 : 1);
    const angle = (i * Math.PI) / points;
    return `${(Math.sin(angle) * radius).toFixed(1)} ${(-Math.cos(angle) * radius).toFixed(1)}`;
  }).join(' L')}Z`;
}

const STONES = ['#2fd06a', '#ff4a3a', '#2f8fff', '#b55cff'];

/** Golden gauntlet about to snap, about 120 wide and 170 tall, cuff at the bottom. */
export function Gauntlet() {
  return (
    <g strokeLinejoin="round" stroke="#5e3606" strokeWidth="4">
      <path d="M-44 84 L-34 18 H36 L46 84Z" fill="#d99a1e" />
      <path d="M-50 84 L-46 62 H48 L52 84Z M-40 40 L-38 28 H40 L42 40Z" fill="#ffcf4a" />
      <path d="M-42 22 Q-52 -18 -36 -38 H36 Q48 -12 40 22Z" fill="#f2b52c" />
      <path d="M-38 -28 Q-40 -78 -28 -84 Q-14 -86 -14 -62 V-30Z" fill="#f2b52c" />
      <path d="M12 -30 Q14 -54 28 -54 Q42 -52 38 -24Z M26 -22 Q30 -42 42 -38 Q52 -32 42 -8Z" fill="#d99a1e" />
      <path d="M-14 -34 Q-14 -92 0 -96 Q16 -96 14 -74 L12 -30Z" fill="#ffcf4a" />
      <path d="M-42 8 Q-72 -16 -60 -44 Q-46 -76 -14 -86 Q-4 -84 -10 -72 Q-34 -58 -38 -38 Q-38 -22 -24 -8Z" fill="#ffcf4a" />
      <circle cx="-2" cy="0" r="14" fill="#ffe27a" />
      <circle cx="-2" cy="0" r="8" fill="#ff9a1e" />
      {STONES.map((colour, i) => (
        <circle key={colour} cx={-29 + i * 20} cy={-30 + Math.abs(i - 1.5) * 3} r="6.5" fill={colour} strokeWidth="2.5" />
      ))}
    </g>
  );
}

/** Round shield of my own: a compass rose in teal and orange rings. */
export function RoseShield() {
  return (
    <>
      <circle r="50" fill="#0c5b66" />
      <circle r="42" fill="#ffd21f" />
      <circle r="34" fill="#1590a0" />
      <path d={burst(4, 32, 8)} fill="#fff" />
      <path d="M0 -32 L5.7 -5.7 L0 0Z M32 0 L5.7 5.7 L0 0Z M0 32 L-5.7 5.7 L0 0Z M-32 0 L-5.7 -5.7 L0 0Z" fill="#ff7a1e" />
      <path d="M-38 -26 Q-24 -44 0 -46" stroke="#fff" strokeWidth="4" fill="none" opacity="0.55" strokeLinecap="round" />
    </>
  );
}

/** Skyscraper in comic ink, standing on y 0. */
function Block({ seed, x, w, h, fill }: { seed: string; x: number; w: number; h: number; fill: string }) {
  const cols = Math.floor((w - 14) / 24);
  const rows = Math.floor((h - 24) / 34);
  return (
    <g transform={`translate(${x} 0)`} stroke="#14213d" strokeWidth="4">
      <rect y={-h} width={w} height={h + 20} fill={fill} />
      <path d={`M${w * 0.72} ${-h} H${w} V20 H${w * 0.72}Z`} fill="#14213d" opacity="0.2" stroke="none" />
      <g stroke="none">
        {range(cols * rows, (i) => (
          <rect key={i} x={12 + (i % cols) * 24} y={-h + 16 + Math.floor(i / cols) * 34} width="14" height="20" fill={rnd(`${seed}-w`, i, 0, 1) > 0.7 ? '#ffe680' : '#d9f1ff'} />
        ))}
      </g>
    </g>
  );
}

/** Flying hero in an armour of my own colours, about 230 long, heading up and to the right. */
function Flyer() {
  return (
    <g stroke="#14213d" strokeWidth="4" strokeLinejoin="round">
      <path d="M-96 -9 L-210 -30 L-150 -4 L-250 6 L-146 12 L-200 34 L-92 13Z" fill="#7fe9ff" className="mv-jet" />
      <path d="M-96 -16 L-30 -20 L-26 -2 L-94 -2Z M-90 2 L-28 -2 L-24 16 L-88 16Z" fill="#6a3fc4" />
      <path d="M-34 -24 Q10 -32 42 -20 Q54 0 40 16 Q6 28 -30 18Z" fill="#8f5cf0" />
      <path d="M4 -26 Q38 -28 42 -20 Q54 0 40 16 L16 22Z" fill="#c9d3ea" />
      <circle cx="24" cy="-2" r="7" fill="#7fe9ff" />
      <path d="M36 -16 L92 -24 L122 -20 L122 -8 L94 -8 L40 2Z" fill="#8f5cf0" />
      <path d="M100 -26 H128 V-4 H100Z" fill="#c9d3ea" />
      <path d="M-10 10 L-44 38 L-34 48 L10 22Z" fill="#6a3fc4" />
      <path d="M42 -34 Q58 -52 78 -38 Q86 -22 70 -12 Q52 -8 44 -16Z" fill="#8f5cf0" />
      <path d="M62 -36 L80 -34 L82 -26 L66 -25Z" fill="#7fe9ff" />
    </g>
  );
}

/** Stone giant holding up a slab, feet at (0, 0), about 230 tall. */
function StoneGiant() {
  return (
    <g stroke="#14213d" strokeWidth="5" strokeLinejoin="round">
      <path d="M-58 0 L-52 -80 L-6 -86 L-10 0Z M12 0 L8 -86 L54 -80 L62 0Z" fill="#a86f3c" />
      <path d="M-74 -166 L-40 -186 H42 L76 -166 L58 -74 H-56Z" fill="#c98a4c" />
      <path d="M-70 -160 L-104 -176 L-112 -250 L-78 -256 L-66 -204 L-42 -184Z M72 -160 L106 -176 L114 -250 L80 -256 L68 -204 L44 -184Z" fill="#c98a4c" />
      <path d="M-26 -186 L-28 -222 L-10 -234 H14 L30 -220 L28 -186Z" fill="#dba062" />
      <path d="M-20 -212 H-4 M8 -212 H22 M-12 -196 H14" strokeWidth="6" />
      <path d="M-50 -150 L-20 -140 L-28 -110 M20 -168 L34 -132 L10 -112 L18 -88 M-40 -50 L-22 -40 M26 -52 L44 -34" fill="none" strokeWidth="3.5" />
      <path d="M-150 -256 L-128 -300 L110 -312 L152 -274 L140 -254Z" fill="#8e9bb5" />
      <path d="M-92 -302 L-76 -258 M40 -308 L22 -256" strokeWidth="3.5" />
    </g>
  );
}

/** Bright comic-book city: a sparkling portal, a flying hero and a stone giant holding a slab. */
export function HeroesBackdrop() {
  return (
    <Scenery>
      <defs>
        <linearGradient id="mv-sky" x2="0" y2="1">
          <stop offset="0" stopColor="#1557b8" />
          <stop offset="0.6" stopColor="#38a6ee" />
          <stop offset="1" stopColor="#ffe27a" />
        </linearGradient>
        <pattern id="mv-dots" width="16" height="16" patternUnits="userSpaceOnUse" patternTransform="rotate(28)">
          <circle cx="8" cy="8" r="3.6" fill="#0d3a86" />
        </pattern>
        <linearGradient id="mv-fade" x2="0" y2="1">
          <stop offset="0" stopColor="#fff" />
          <stop offset="0.62" stopColor="#000" />
        </linearGradient>
        <mask id="mv-mask">
          <rect width="1600" height="900" fill="url(#mv-fade)" />
        </mask>
        <radialGradient id="mv-hole">
          <stop offset="0" stopColor="#3a1a68" />
          <stop offset="0.8" stopColor="#7a2f8a" />
          <stop offset="1" stopColor="#ff8f2e" />
        </radialGradient>
      </defs>
      <rect width="1600" height="900" fill="url(#mv-sky)" />
      <g fill="#fff" opacity="0.13">
        {range(18, (i) => (
          <path key={i} d="M800 560 L760 -700 H840Z" transform={`rotate(${i * 20} 800 560)`} />
        ))}
      </g>
      <rect width="1600" height="900" fill="url(#mv-dots)" mask="url(#mv-mask)" opacity="0.55" />
      <g fill="#fff" stroke="#14213d" strokeWidth="4">
        {[
          [380, 190, 1],
          [1130, 130, 0.8],
          [700, 330, 0.7],
        ].map(([x, y, s]) => (
          <path key={x} className="mv-cloud" d="M-90 30 Q-120 26 -110 0 Q-100 -22 -74 -14 Q-62 -50 -22 -42 Q8 -66 38 -38 Q80 -44 84 -8 Q116 -4 104 22 Q100 32 84 30Z" transform={`translate(${x} ${y}) scale(${s})`} />
        ))}
      </g>
      <g transform="translate(0 760)">
        <g opacity="0.55">
          {range(13, (i) => (
            <Block key={i} seed={`mv-far${i}`} x={-20 + i * 126} w={rnd('mv-fw', i, 86, 118)} h={rnd('mv-fh', i, 190, 340)} fill="#4f8fd8" />
          ))}
        </g>
        <Block seed="mv-a" x={300} w={120} h={330} fill="#ff8f4a" />
        <Block seed="mv-b" x={450} w={160} h={230} fill="#f2574a" />
        <Block seed="mv-c" x={1000} w={150} h={260} fill="#ffc23a" />
        <Block seed="mv-d" x={1170} w={120} h={370} fill="#f2574a" />
        <g transform="translate(790 0)" stroke="#14213d" strokeWidth="4">
          <path d="M-70 20 L-54 -340 Q0 -420 58 -330 L70 20Z" fill="#c9d3ea" />
          <path d="M10 20 L20 -372 Q42 -362 58 -330 L70 20Z" fill="#8fa3c8" />
          <path d="M-100 -230 Q0 -270 104 -230 L84 -204 Q0 -232 -82 -204Z" fill="#eaf1ff" />
          <path d="M0 -384 V-450" strokeWidth="7" />
          <path d="M-46 -160 H52 M-50 -110 H56 M-54 -60 H60" stroke="#38a6ee" strokeWidth="12" />
        </g>
      </g>
      <path d="M0 772 H1600 V900 H0Z" fill="#3b4a6b" stroke="#14213d" strokeWidth="5" />
      <path d="M0 836 H1600" stroke="#ffe27a" strokeWidth="9" strokeDasharray="70 46" />
      <g transform="translate(176 560)">
        <ellipse rx="104" ry="150" fill="url(#mv-hole)" />
        <g className="mv-ring">
          {range(44, (i) => {
            const a = (i / 44) * Math.PI * 2;
            return (
              <path
                key={i}
                d={`M0 0 h${rnd('mv-rs', i, 16, 44).toFixed(0)}`}
                stroke={i % 3 ? '#ffb02e' : '#fff0a8'}
                strokeWidth={rnd('mv-rw', i, 3, 7).toFixed(1)}
                strokeLinecap="round"
                transform={`translate(${(Math.cos(a) * 106).toFixed(1)} ${(Math.sin(a) * 152).toFixed(1)}) rotate(${((a * 180) / Math.PI + 62).toFixed(0)})`}
              />
            );
          })}
        </g>
        <g fill="#fff" opacity="0.8">
          {range(9, (i) => (
            <circle key={i} cx={rnd('mv-in', i, -56, 56)} cy={rnd('mv-iy', i, -96, 96)} r={rnd('mv-ir', i, 1.5, 4)} />
          ))}
        </g>
      </g>
      <g className="mv-flyer">
        <g transform="translate(1270 300) rotate(-20) scale(1.05)">
          <Flyer />
        </g>
      </g>
      <g transform="translate(1428 850) scale(0.98)">
        <StoneGiant />
      </g>
      <g className="mv-shield" transform="translate(236 800)">
        <RoseShield />
      </g>
      <g fill="#5d6d92" stroke="#14213d" strokeWidth="4">
        <path d="M1290 880 l24 -34 h38 l20 34Z M1510 884 l18 -26 h34 l24 26Z M96 884 l16 -24 h40 l18 24Z" />
      </g>
    </Scenery>
  );
}

/** Red comic cover: speed rays, a burst and the rose shield. */
export function HeroesCardBack() {
  return (
    <CardBackSvg>
      <defs>
        <pattern id="mvc-dots" width="13" height="13" patternUnits="userSpaceOnUse" patternTransform="rotate(28)">
          <circle cx="6.5" cy="6.5" r="3" fill="#a30d1c" />
        </pattern>
      </defs>
      <rect width="300" height="400" fill="#e2282e" />
      <rect width="300" height="400" fill="url(#mvc-dots)" opacity="0.6" />
      <g fill="#ffd21f" opacity="0.5">
        {range(12, (i) => (
          <path key={i} d="M150 200 L132 -120 H168Z" transform={`rotate(${i * 30 + 15} 150 200)`} />
        ))}
      </g>
      <rect x="16" y="16" width="268" height="368" rx="16" fill="none" stroke="#14213d" strokeWidth="12" />
      <rect x="16" y="16" width="268" height="368" rx="16" fill="none" stroke="#fff" strokeWidth="6" />
      <g fill="#2a7de1" stroke="#14213d" strokeWidth="3">
        <Corners d="M0 0 H54 L30 14 L34 34 L14 30 L0 54Z" />
      </g>
      <g transform="translate(150 200)" stroke="#14213d" strokeWidth="6" strokeLinejoin="round">
        <path d={burst(14, 122, 82)} fill="#ffd21f" />
        <path d={burst(14, 98, 72)} fill="#fff" strokeWidth="3" />
      </g>
      <g transform="translate(150 200) scale(1.3)">
        <RoseShield />
      </g>
    </CardBackSvg>
  );
}
