import { range, rnd, type Vars } from './art/kit';

/** Shuffle of the dinosaur theme: a giant foot stamps next to the deck and shakes the ground. */
export function Stomp() {
  return (
    <div className="dn-stomp">
      <svg viewBox="-150 -420 300 460" className="dn-stomp-foot">
        <path d="M-60 -420 C-52 -300 -76 -200 -66 -110 C-70 -84 -84 -72 -92 -54 L-40 -10 H48 L96 -54 C84 -76 74 -90 70 -114 C62 -200 82 -300 76 -420 Z" fill="#7f8a45" />
        <path d="M30 -420 C40 -300 24 -200 34 -110 C40 -80 56 -60 60 -20 L96 -54 C84 -76 74 -90 70 -114 C62 -200 82 -300 76 -420 Z" fill="#5f7433" />
        <path d="M-92 -56 C-120 -52 -138 -26 -140 4 C-110 16 -76 10 -56 -6 Z M96 -56 C122 -52 140 -26 142 4 C112 16 78 10 58 -6 Z" fill="#6f7f3c" />
        <path d="M-40 -62 C-52 -30 -48 6 -36 18 C-12 28 18 28 40 18 C54 4 56 -32 44 -62 Z" fill="#8f9a52" />
        <path d="M-140 2 L-150 32 L-112 12 Z M-24 20 L0 44 L26 20 Z M142 2 L150 32 L114 12 Z" fill="#f4ead0" />
        <path d="M-52 -350 q32 14 58 2 M-50 -290 q36 16 68 2 M-62 -220 q40 16 76 0 M-64 -150 q42 16 84 0 M-44 -96 q40 16 78 0" fill="none" stroke="#33441c" strokeWidth="7" strokeLinecap="round" opacity="0.6" />
      </svg>
      <span className="dn-stomp-ring" />
      <span className="dn-stomp-ring is-late" />
      {range(12, (i) => (
        <span
          key={i}
          className="dn-dust"
          style={{ '--x': `${rnd('dn-dust-x', i, 70, 250) * (i % 2 ? 1 : -1)}px`, '--y': `${rnd('dn-dust-y', i, -90, -14)}px`, '--s': rnd('dn-dust-s', i, 0.8, 1.9) } as Vars}
        />
      ))}
    </div>
  );
}
