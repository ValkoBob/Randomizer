import { range, rnd, type Vars } from './art/kit';

/** Shuffle of the desert theme: bands of sand and glittering spice whirl around the deck. */
export function Sandstorm() {
  return (
    <div className="du-storm" aria-hidden="true">
      <span className="du-haze" />
      {range(5, (i) => (
        <svg key={i} className="du-band" viewBox="-110 -110 220 220" style={{ '--t': `${1.1 + i * 0.28}s`, '--w': `${56 + i * 11}%` } as Vars}>
          <g transform={`rotate(${i * 71})`}>
            <path d="M-100 0 A100 100 0 0 1 62 -78 A112 112 0 0 0 -100 0Z" />
            <path d="M100 6 A100 100 0 0 1 -40 92 A116 116 0 0 0 100 6Z" opacity="0.7" />
          </g>
        </svg>
      ))}
      {range(44, (i) => (
        <i
          key={i}
          className="du-grain"
          style={
            {
              '--a': `${rnd('du-ga', i, 0, 360).toFixed(0)}deg`,
              '--r': rnd('du-gr', i, 0.45, 1).toFixed(2),
              '--t': `${rnd('du-gt', i, 0.8, 1.9).toFixed(2)}s`,
              '--s': `${rnd('du-gs', i, 3, 8).toFixed(1)}px`,
            } as Vars
          }
        />
      ))}
    </div>
  );
}
