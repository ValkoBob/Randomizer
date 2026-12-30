import { CardBackSvg, Corners, range, rnd, Scenery } from './kit';

/** Round toothy maw of the sand worm, seen from above; radius 50 around (0,0). */
export function Maw() {
  return (
    <g>
      <circle r="50" fill="#7a4a26" />
      <circle r="50" fill="none" stroke="#c08a52" strokeWidth="5" />
      <circle r="43" fill="#3a1508" />
      {[
        { n: 22, r: 43, len: 17, w: 4.4, fill: '#f4e2bd' },
        { n: 16, r: 31, len: 14, w: 3.8, fill: '#d9b98a' },
        { n: 11, r: 20, len: 10, w: 3.2, fill: '#a87f55' },
      ].map(({ n, r, len, w, fill }) => (
        <g key={r} fill={fill}>
          {range(n, (i) => (
            <path key={i} d={`M${-w} ${-r} Q0 ${-r + 3} ${w} ${-r} L0 ${-r + len}Z`} transform={`rotate(${((i + (r === 31 ? 0.5 : 0)) * 360) / n})`} />
          ))}
        </g>
      ))}
      <circle r="9" fill="#120402" />
    </g>
  );
}

/** Desert walker in a hooded cloak and breathing tube, back foot trailing; feet at (0,0), about 100 tall. */
export function Walker({ cloak = '#6b4a34' }: { cloak?: string }) {
  return (
    <g>
      <path d="M-7 -30 L-13 0 H-5 L1 -26Z M4 -30 L12 -2 L20 -1 L12 -32Z" fill="#33241c" />
      <path d="M-4 -86 Q-22 -60 -34 -14 Q-20 -20 -12 -14 Q-2 -22 8 -15 Q14 -20 20 -16 Q18 -62 8 -84Z" fill={cloak} />
      <path d="M-4 -86 Q-22 -60 -34 -14 Q-26 -18 -20 -17 Q-10 -58 2 -84Z" fill="#000" opacity="0.22" />
      <path d="M-9 -80 Q-14 -102 3 -104 Q18 -102 15 -82 Q4 -74 -9 -80Z" fill={cloak} />
      <path d="M3 -97 Q15 -98 14 -84 Q8 -80 2 -84Z" fill="#e0b088" />
      <path d="M7 -92 h6" stroke="#2f8fd8" strokeWidth="3" strokeLinecap="round" />
      <path d="M12 -87 Q18 -78 10 -68" fill="none" stroke="#1d1512" strokeWidth="2" />
    </g>
  );
}

/** Flying machine with four long dragonfly wings; nose to the left. */
function Flyer() {
  return (
    <g>
      <g className="du-wings" fill="#f6e2b8" opacity="0.6">
        <path d="M-6 -8 Q-70 -62 -130 -58 Q-80 -34 0 -2Z" />
        <path d="M14 -8 Q60 -70 128 -72 Q84 -36 22 -2Z" />
        <path d="M-2 -6 Q-28 -70 -74 -92 Q-38 -46 8 -4Z" />
        <path d="M14 -6 Q30 -64 68 -92 Q50 -40 20 -4Z" />
      </g>
      <path d="M-46 4 Q-40 -16 -8 -16 Q24 -14 40 -4 L118 -8 L122 0 L40 10 Q0 22 -30 16 Q-44 14 -46 4Z" fill="#4a3226" />
      <path d="M-44 3 Q-36 -13 -14 -13 L-10 2Z" fill="#8fd0f0" />
      <path d="M-18 16 l-6 14 h-10 M14 15 l6 14 h10" fill="none" stroke="#4a3226" strokeWidth="4" />
    </g>
  );
}

/** Worm rising out of the sand in an arch, mouth open to the left. */
function ArchedWorm() {
  const spine = 'M330 230 C330 40 180 -40 70 60';
  return (
    <g>
      <path d={spine} fill="none" stroke="#5e3218" strokeWidth="118" />
      <path d={spine} fill="none" stroke="#a8683a" strokeWidth="102" />
      <path d="M352 230 C352 20 186 -70 52 38" fill="none" stroke="#d99c5e" strokeWidth="24" opacity="0.6" />
      <path d={spine} fill="none" stroke="#5e3218" strokeWidth="104" strokeDasharray="4 19" opacity="0.6" />
      <g transform="translate(62 68) rotate(-42) scale(0.62 1.2)">
        <Maw />
      </g>
    </g>
  );
}

function Rock({ x, y, s, seed }: { x: number; y: number; s: number; seed: string }) {
  const tops = range(7, (i) => ({ x: i * 34, y: -rnd(seed, i, 60, 170) * Math.sin(((i + 0.8) / 7.6) * Math.PI) }));
  const outline = tops.map((t) => `L${t.x} ${t.y.toFixed(0)} L${t.x + 22} ${(t.y + 8).toFixed(0)}`).join(' ');
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d={`M-30 30 ${outline} L260 30Z`} fill="#6a2f1c" />
      {tops.map((t, i) => (
        <path key={i} d={`M${t.x + 12} ${(t.y + 5).toFixed(0)} L${t.x + 22} ${(t.y + 8).toFixed(0)} L${t.x + 34} 30 H${t.x + 14}Z`} fill="#3f1a12" opacity="0.6" />
      ))}
    </g>
  );
}

export function DuneBackdrop() {
  return (
    <Scenery>
      <defs>
        <linearGradient id="du-sky" x2="0" y2="1">
          <stop offset="0" stopColor="#27456b" />
          <stop offset="0.36" stopColor="#b56a4a" />
          <stop offset="0.68" stopColor="#f6b45e" />
        </linearGradient>
        <radialGradient id="du-sun">
          <stop offset="0" stopColor="#fff6d6" />
          <stop offset="0.24" stopColor="#ffe2a0" stopOpacity="0.85" />
          <stop offset="1" stopColor="#ffb85c" stopOpacity="0" />
        </radialGradient>
        {[
          ['du-far', '#e79a52', '#c06a32'],
          ['du-mid', '#e88f3e', '#a34f1e'],
          ['du-near', '#c96a26', '#5e2408'],
        ].map(([id, from, to]) => (
          <linearGradient key={id} id={id} x2="0" y2="1">
            <stop offset="0" stopColor={from} />
            <stop offset="1" stopColor={to} />
          </linearGradient>
        ))}
      </defs>
      <rect width="1600" height="900" fill="url(#du-sky)" />
      <circle cx="800" cy="500" r="430" fill="url(#du-sun)" />
      <g>
        <circle cx="1330" cy="130" r="66" fill="#f3dfc0" />
        <path d="M1330 64 a66 66 0 0 1 0 132 a90 90 0 0 0 0 -132Z" fill="#b98f74" opacity="0.6" />
        <circle cx="1312" cy="112" r="11" fill="#d8b899" />
        <circle cx="1326" cy="152" r="7" fill="#d8b899" />
        <circle cx="1456" cy="214" r="28" fill="#cfe0ee" />
        <path d="M1456 186 a28 28 0 0 1 0 56 a40 40 0 0 0 0 -56Z" fill="#7f97ae" opacity="0.7" />
      </g>
      <Rock x={-40} y={560} s={1.25} seed="du-rock-l" />
      <Rock x={1130} y={552} s={0.7} seed="du-rock-m" />
      <path d="M0 566 Q260 508 520 556 T1040 540 T1600 556 V900 H0Z" fill="url(#du-far)" />
      <path d="M520 556 Q700 590 900 566 Q760 640 420 640 Q520 600 520 556Z" fill="#8f4420" opacity="0.4" />
      <g transform="translate(1296 440) scale(1.08)">
        <ArchedWorm />
      </g>
      <g fill="#f2c07a">
        {range(26, (i) => (
          <circle key={i} cx={1560 + rnd('du-sx', i, -120, 120)} cy={690 - rnd('du-sy', i, 0, 46)} r={rnd('du-sr', i, 8, 24)} opacity="0.55" />
        ))}
      </g>
      <path d="M0 690 Q240 600 560 676 Q860 742 1130 690 Q1380 646 1600 704 V900 H0Z" fill="url(#du-mid)" />
      <path d="M560 676 Q620 760 480 900 H0 V780 Q380 760 560 676Z" fill="#7a3414" opacity="0.38" />
      <g>
        {['#6b4a34', '#7a5a3a', '#4f4038'].map((cloak, i) => (
          <g key={cloak} transform={`translate(${128 + i * 74} ${664 - [2, 14, 14][i]}) scale(${1.02 - i * 0.1})`}>
            <Walker cloak={cloak} />
          </g>
        ))}
      </g>
      <g className="du-flyer">
        <g transform="translate(190 250) rotate(5)">
          <Flyer />
        </g>
      </g>
      <path d="M0 800 Q380 730 760 820 Q1180 900 1600 796 V900 H0Z" fill="url(#du-near)" />
      <g fill="none" stroke="#ffcf8a" strokeWidth="2.5" opacity="0.3">
        {range(5, (i) => (
          <path key={i} d={`M${-20 + i * 16} ${824 + i * 17} Q380 ${756 + i * 20} 740 ${842 + i * 15}`} />
        ))}
        {range(4, (i) => (
          <path key={i} d={`M1000 ${868 + i * 14} Q1330 ${866 + i * 14} 1620 ${818 + i * 18}`} />
        ))}
      </g>
      <g className="du-spice" fill="#ffd98a">
        {range(80, (i) => (
          <circle key={i} cx={rnd('du-px', i, 0, 1600)} cy={rnd('du-py', i, 560, 890)} r={rnd('du-pr', i, 1.2, 3.6)} opacity={rnd('du-po', i, 0.35, 1)} />
        ))}
      </g>
    </Scenery>
  );
}

export function DuneCardBack() {
  return (
    <CardBackSvg>
      <defs>
        <linearGradient id="duc-bg" x2="0" y2="1">
          <stop offset="0" stopColor="#1d3a5c" />
          <stop offset="0.5" stopColor="#b8602c" />
          <stop offset="1" stopColor="#6e2f0e" />
        </linearGradient>
      </defs>
      <rect width="300" height="400" fill="url(#duc-bg)" />
      <g fill="none" stroke="#ffd08a" strokeWidth="2.5" opacity="0.4">
        {range(9, (i) => (
          <path key={i} d={`M0 ${286 + i * 13} Q80 ${258 + i * 13} 150 ${284 + i * 13} T300 ${278 + i * 13}`} />
        ))}
      </g>
      <rect x="16" y="16" width="268" height="368" rx="16" fill="none" stroke="#f2c987" strokeWidth="4" />
      <rect x="24" y="24" width="252" height="352" rx="10" fill="none" stroke="#f2c987" strokeWidth="1.5" opacity="0.7" />
      <g fill="none" stroke="#f2c987" strokeWidth="3" strokeLinecap="round">
        <Corners d="M6 44 Q6 6 44 6 M14 44 Q14 14 44 14" inset={26} />
      </g>
      <g fill="#f3dfc0">
        <circle cx="122" cy="74" r="15" />
        <circle cx="172" cy="64" r="8" fill="#cfe0ee" />
      </g>
      <g transform="translate(150 200)">
        <g stroke="#f2c987" strokeWidth="3" strokeLinecap="round">
          {range(24, (i) => (
            <path key={i} d={`M0 -92 V${i % 2 ? -99 : -106}`} transform={`rotate(${i * 15})`} />
          ))}
        </g>
        <circle r="86" fill="#3a1508" stroke="#f2c987" strokeWidth="4" />
        <g transform="scale(1.56)">
          <Maw />
        </g>
      </g>
    </CardBackSvg>
  );
}
