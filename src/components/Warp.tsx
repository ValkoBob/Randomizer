import { range, rnd, type Vars } from './art/kit';

/** A star fighter from above, nose up. The pilot's portrait covers its middle. */
export function Fighter() {
  return (
    <svg viewBox="0 0 200 172" className="starship" aria-hidden="true">
      <g className="starship-jets" fill="#7fe0ff">
        <path d="M22 132 L31 170 L40 132 Z" />
        <path d="M160 132 L169 170 L178 132 Z" />
        <path d="M84 146 L100 172 L116 146 Z" />
      </g>
      <path d="M70 62 L8 112 L4 136 L74 128 Z M130 62 L192 112 L196 136 L126 128 Z" fill="#c3cbd8" stroke="#5b6678" strokeWidth="3" strokeLinejoin="round" />
      <path d="M64 74 L22 108 L20 122 L66 110 Z M136 74 L178 108 L180 122 L134 110 Z" fill="#d9603a" />
      <g fill="#8a95a8" stroke="#4b5566" strokeWidth="2.5">
        <rect x="21" y="92" width="20" height="46" rx="7" />
        <rect x="159" y="92" width="20" height="46" rx="7" />
        <path d="M5 60 h6 v62 h-6 Z M189 60 h6 v62 h-6 Z" />
      </g>
      <path d="M100 2 C116 14 126 44 130 82 L128 142 Q100 158 72 142 L70 82 C74 44 84 14 100 2 Z" fill="#eef1f6" stroke="#5b6678" strokeWidth="3" />
      <path d="M100 2 C108 8 114 18 118 32 L82 32 C86 18 92 8 100 2 Z" fill="#d9603a" />
    </svg>
  );
}

/** The hunter: a dark claw of a ship, guns down. */
export function Raider() {
  return (
    <svg viewBox="0 0 180 120" className="raider-ship" aria-hidden="true">
      <path d="M70 10 L78 -6 H102 L110 10 Z" fill="#ff8a5a" opacity="0.75" />
      <path d="M66 22 C30 14 6 40 10 112 C22 84 38 70 68 68 Z M114 22 C150 14 174 40 170 112 C158 84 142 70 112 68 Z" fill="#343a4c" stroke="#8089a3" strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M58 32 C36 32 22 48 20 74 M122 32 C144 32 158 48 160 74" fill="none" stroke="#ff4b3a" strokeWidth="3" opacity="0.85" />
      <path d="M90 4 C116 6 124 30 118 54 C112 78 102 92 90 100 C78 92 68 78 62 54 C56 30 64 6 90 4 Z" fill="#232838" stroke="#8089a3" strokeWidth="2.5" />
      <ellipse cx="90" cy="48" rx="15" ry="19" fill="#ff3a2c" />
      <ellipse cx="86" cy="41" rx="5" ry="7" fill="#ffd0b0" />
      <path d="M76 84 v18 M104 84 v18" stroke="#8089a3" strokeWidth="5" strokeLinecap="round" />
    </svg>
  );
}

/** Star Wars mood: the deck jumps to light speed while two energy blades cross over it. */
export function Warp() {
  return (
    <div className="warp">
      {range(30, (i) => (
        <span
          key={i}
          className={`warp-star ${i % 4 === 0 ? 'is-warm' : ''}`}
          style={{ '--turn': `${i * 12 + rnd('warp-turn', i, -5, 5)}deg`, '--d': `${-rnd('warp-delay', i, 0, 1.1)}s` } as Vars}
        />
      ))}
      <span className="warp-flash" />
      <span className="warp-blade is-blue" />
      <span className="warp-blade is-red" />
    </div>
  );
}
