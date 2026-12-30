import { CardBackSvg, Corners, range, rnd, Scenery, type Vars } from './kit';

/** Riveted iron mask under a green hood, about 100 wide and 130 tall, centred at (0, 0). */
export function IronMask() {
  return (
    <g strokeLinejoin="round">
      <path d="M0 -70 Q54 -66 56 -8 Q56 40 40 66 H-40 Q-56 40 -56 -8 Q-54 -66 0 -70Z" fill="#1f7a45" />
      <path d="M0 -54 Q40 -50 42 -6 Q42 40 26 66 H-26 Q-42 40 -42 -6 Q-40 -50 0 -54Z" fill="#0c2417" />
      <path d="M0 -46 Q32 -44 34 -8 Q32 34 14 52 H-14 Q-32 34 -34 -8 Q-32 -44 0 -46Z" fill="#a9b4bb" />
      <path d="M0 -46 Q32 -44 34 -8 Q32 34 14 52 H0Z" fill="#7d8a93" />
      <path d="M-28 -14 L-6 -8 V0 Q-20 4 -27 -4Z M28 -14 L6 -8 V0 Q20 4 27 -4Z" fill="#08130d" />
      <path d="M-22 -7 L-10 -4 M22 -7 L10 -4" stroke="#7dffa0" strokeWidth="4" strokeLinecap="round" />
      <path d="M-14 26 H14 V38 H-14Z" fill="#08130d" />
      <path d="M-7 26 V38 M0 26 V38 M7 26 V38" stroke="#7d8a93" strokeWidth="2.5" />
      <path d="M-30 -20 L-4 -14 M30 -20 L4 -14 M0 -46 V-14 M-3 4 L-6 16 H6 L3 4" stroke="#4d5961" strokeWidth="3" fill="none" />
      {[-24, 24].map((x) => (
        <g key={x} fill="#4d5961">
          <circle cx={x} cy="-28" r="2.6" />
          <circle cx={x * 0.95} cy="14" r="2.6" />
          <circle cx={x * 0.7} cy="34" r="2.6" />
        </g>
      ))}
    </g>
  );
}

/** Iron hand with spread fingers reaching up, wrist at (0, 0), about 150 tall. */
export function IronHand() {
  return (
    <g stroke="#2a343a" strokeWidth="4" strokeLinejoin="round">
      <path d="M-44 60 L-30 -8 H30 L44 60Z" fill="#1f7a45" />
      <path d="M-34 10 L-30 -14 H30 L34 10Z" fill="#c9a640" />
      <path d="M-28 -14 Q-38 -46 -30 -64 H28 Q38 -44 26 -14Z" fill="#8d9aa3" />
      <path d="M-30 -60 L-48 -104 L-37 -110 L-16 -64Z M-14 -64 L-20 -126 H-7 L2 -64Z M4 -64 L12 -128 L25 -125 L19 -63Z M20 -62 L42 -106 L53 -99 L32 -52Z M30 -40 L62 -58 L68 -47 L30 -18Z" fill="#a9b4bb" />
      <path d="M-41 -88 L-29 -93 M-18 -98 H-3 M8 -98 L22 -96 M31 -85 L43 -78" fill="none" />
      <circle cx="0" cy="-38" r="10" fill="#7dffa0" />
    </g>
  );
}

/** Small world, radius 50: seas, two continents and a cloud band; `--sea` colours the seas. */
export function World({ land = '#6fc06a' }: { land?: string }) {
  return (
    <g>
      <circle r="50" fill="var(--sea, #2d7fb8)" />
      <path d="M-44 -22 Q-30 -46 -6 -46 Q4 -34 -10 -22 Q-8 -8 -24 -6 Q-34 8 -46 2Z M6 0 Q26 -16 46 -8 Q50 14 34 34 Q20 40 18 22 Q2 16 6 0Z M-30 24 Q-14 18 -8 32 Q-14 46 -24 43Z" fill={land} />
      <path d="M-46 14 Q-10 4 14 16 M10 -30 Q28 -36 40 -28" stroke="#fff" strokeWidth="5" fill="none" strokeLinecap="round" opacity="0.65" />
      <path d="M0 -50 A50 50 0 0 1 0 50 A64 64 0 0 0 0 -50Z" fill="#04150c" opacity="0.32" />
    </g>
  );
}

/** Forked lightning drawn from the top (0, 0) down to about (dx, dy). */
export function fork(seed: string, dx: number, dy: number, steps = 7) {
  return `M0 0 L${range(steps, (i) => {
    const t = (i + 1) / steps;
    const jitter = i === steps - 1 ? 0 : rnd(seed, i, -34, 34);
    return `${(dx * t + jitter).toFixed(0)} ${(dy * t + jitter * 0.3).toFixed(0)}`;
  }).join(' L')}`;
}

/** Castle on a cliff, base line at y 0, about 300 wide. */
function Castle() {
  return (
    <g>
      <g fill="#12291f">
        <path d="M-150 0 V-120 H-110 V-150 H-60 V-200 H-20 V-240 H40 V-180 H84 V-130 H140 V0Z" />
        <path d="M-160 -118 L-130 -210 L-100 -118Z M-72 -198 L-40 -310 L-8 -198Z M12 -238 L36 -340 L60 -238Z M78 -128 L112 -226 L146 -128Z" fill="#1b3d2c" />
        <path d="M36 -340 V-376 L64 -366 L36 -354Z" fill="#c9a640" />
      </g>
      <g fill="#b6ff9c">
        <path d="M-134 -90 q6 -12 12 0 v18 h-12Z M-46 -168 q6 -12 12 0 v18 h-12Z M28 -206 q7 -13 14 0 v20 h-14Z M104 -96 q6 -12 12 0 v18 h-12Z M-10 -110 q7 -13 14 0 v22 h-14Z M56 -70 q6 -12 12 0 v18 h-12Z M-86 -60 q6 -12 12 0 v18 h-12Z" />
      </g>
    </g>
  );
}

/** Armoured ruler on a high throne, seat base at (0, 0), about 330 tall. */
function Ruler() {
  return (
    <g strokeLinejoin="round">
      <path d="M-104 0 V-270 L-78 -330 L-52 -276 L0 -360 L52 -276 L78 -330 L104 -270 V0Z" fill="#2c3a34" />
      <path d="M-84 0 V-250 H84 V0Z" fill="#16221c" />
      <path d="M-104 -96 H-66 V0 H-104Z M66 -96 H104 V0 H66Z" fill="#3c4d45" />
      <path d="M-54 -200 Q0 -226 54 -200 Q92 -120 82 0 H-82 Q-92 -120 -54 -200Z" fill="#1f7a45" />
      <path d="M-30 -196 H30 L38 -96 H-38Z" fill="#8d9aa3" />
      <path d="M-38 -108 H38 V-90 H-38Z" fill="#c9a640" />
      <path d="M-38 -90 L-50 -14 H-14 L-6 -84Z M38 -90 L50 -14 H14 L6 -84Z" fill="#6f7d86" />
      <path d="M-54 -14 H-10 V0 H-60Z M54 -14 H10 V0 H60Z" fill="#4d5961" />
      <path d="M-52 -190 L-86 -126 L-94 -98 H-68 L-36 -150Z M52 -190 L86 -126 L94 -98 H68 L36 -150Z" fill="#a9b4bb" />
      <circle cx="-34" cy="-190" r="12" fill="#c9a640" />
      <circle cx="34" cy="-190" r="12" fill="#c9a640" />
      <g transform="translate(0 -244) scale(0.72)">
        <IronMask />
      </g>
    </g>
  );
}

/** Judgement day: two worlds grind together in a torn green sky above an iron ruler and a castle. */
export function DoomBackdrop() {
  return (
    <Scenery>
      <defs>
        <linearGradient id="dm-sky" x2="0" y2="1">
          <stop offset="0" stopColor="#061410" />
          <stop offset="0.55" stopColor="#0f4a33" />
          <stop offset="1" stopColor="#7fae4a" />
        </linearGradient>
        <radialGradient id="dm-glow">
          <stop offset="0" stopColor="#eaffc8" />
          <stop offset="0.35" stopColor="#7dff9a" stopOpacity="0.7" />
          <stop offset="1" stopColor="#7dff9a" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="1600" height="900" fill="url(#dm-sky)" />
      {range(70, (i) => (
        <circle key={i} cx={rnd('dm-st', i, 0, 1600)} cy={rnd('dm-sy', i, 0, 420)} r={rnd('dm-sr', i, 0.8, 2.2)} fill="#e6ffe9" opacity="0.7" />
      ))}
      <g className="dm-clash">
        <circle cx="1010" cy="190" r="290" fill="url(#dm-glow)" />
        <g transform="translate(880 190) scale(2.7) rotate(-20)">
          <World />
        </g>
        <g transform="translate(1160 190) scale(3) rotate(24)" style={{ '--sea': '#a5442e' } as Vars}>
          <World land="#e0a04a" />
        </g>
        <path d="M1012 40 L998 92 L1024 128 L1000 180 L1026 232 L1004 276 L1022 340" stroke="#f4ffd8" strokeWidth="12" fill="none" strokeLinejoin="round" />
        <g fill="#8a7a58">
          {range(16, (i) => (
            <path key={i} d="M-9 -4 L2 -10 L10 0 L3 9 L-8 6Z" transform={`translate(${rnd('dm-rx', i, 930, 1100).toFixed(0)} ${rnd('dm-ry', i, 0, 400).toFixed(0)}) scale(${rnd('dm-rs', i, 0.6, 1.9).toFixed(2)}) rotate(${i * 50})`} />
          ))}
        </g>
      </g>
      <g fill="#0c3324" opacity="0.85">
        {range(12, (i) => (
          <ellipse key={i} cx={rnd('dm-cx', i, 0, 1600)} cy={rnd('dm-cy', i, 370, 470)} rx={rnd('dm-cw', i, 130, 260)} ry={rnd('dm-ch', i, 24, 50)} />
        ))}
      </g>
      <g className="dm-strike" stroke="#c9ffb4" strokeWidth="6" fill="none" strokeLinejoin="round">
        <path d={fork('dm-f1', -80, 370)} transform="translate(420 0)" />
        <path d={fork('dm-f2', 60, 300, 5)} transform="translate(388 120)" strokeWidth="3" />
      </g>
      <path d="M0 640 L170 540 L330 620 L520 500 L700 610 L880 520 L1080 620 L1270 530 L1430 610 L1600 540 V900 H0Z" fill="#123d2b" />
      <path d="M0 720 L240 650 L480 730 L760 670 L1040 740 L1300 670 L1600 730 V900 H0Z" fill="#0d2b1f" />
      <path d="M0 900 V660 L60 640 L250 650 L296 730 L320 900Z" fill="#0a1f16" />
      <g transform="translate(140 656) scale(0.98)">
        <Castle />
      </g>
      <path d="M0 850 Q800 800 1600 850 V900 H0Z" fill="#081811" />
      <g transform="translate(1448 858)">
        <path d="M-170 42 V20 H-136 V0 H136 V20 H152 V42Z" fill="#3c4d45" />
        <path d="M-136 0 H136 V8 H-136Z" fill="#c9a640" />
        <Ruler />
      </g>
      <g className="dm-embers" fill="#9dffb0">
        {range(26, (i) => (
          <circle key={i} cx={rnd('dm-ex', i, 0, 1600)} cy={rnd('dm-ey', i, 520, 880)} r={rnd('dm-er', i, 1.5, 4)} opacity="0.7" />
        ))}
      </g>
    </Scenery>
  );
}

/** Green iron plate with golden corners and the masked ruler. */
export function DoomCardBack() {
  return (
    <CardBackSvg>
      <defs>
        <radialGradient id="dmc-bg">
          <stop offset="0" stopColor="#2f8a54" />
          <stop offset="1" stopColor="#082217" />
        </radialGradient>
      </defs>
      <rect width="300" height="400" fill="url(#dmc-bg)" />
      <g stroke="#7dffa0" strokeWidth="2.5" fill="none" opacity="0.55" strokeLinejoin="round">
        {range(8, (i) => (
          <path key={i} d={fork(`dmc-${i}`, 0, 190, 6)} transform={`translate(150 200) rotate(${i * 45 + 20})`} />
        ))}
      </g>
      <rect x="16" y="16" width="268" height="368" rx="16" fill="none" stroke="#8d9aa3" strokeWidth="10" />
      <rect x="25" y="25" width="250" height="350" rx="10" fill="none" stroke="#c9a640" strokeWidth="3" />
      <g fill="#e8eef0">
        {range(8, (i) => (
          <g key={i}>
            <circle cx={50 + i * 28.6} cy="16" r="3" />
            <circle cx={50 + i * 28.6} cy="384" r="3" />
          </g>
        ))}
      </g>
      <g fill="#c9a640">
        <Corners d="M0 0 H50 L38 12 H20 V20 H12 V38 L0 50Z" />
      </g>
      <circle cx="150" cy="200" r="92" fill="#0a1f16" stroke="#c9a640" strokeWidth="6" />
      <circle cx="150" cy="200" r="82" fill="none" stroke="#7dffa0" strokeWidth="2" strokeDasharray="4 8" />
      <g transform="translate(150 202)">
        <IronMask />
      </g>
    </CardBackSvg>
  );
}
