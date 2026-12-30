import { DominoMask } from './art/vigil';
import { range, type Vars } from './art/kit';

/** Shuffle of the night city theme: searchlights cross behind the deck and lightning laps around it. */
export function Beacon() {
  return (
    <div className="dc-beacon" aria-hidden="true">
      {range(3, (i) => (
        <span key={i} className="dc-ray" style={{ '--d': `${-i * 0.7}s`, '--x': `${(i - 1) * 130}px` } as Vars} />
      ))}
      <svg className="dc-track" viewBox="-120 -120 240 240">
        <ellipse className="dc-lap is-gold" rx="106" ry="84" pathLength="100" />
        <ellipse className="dc-lap is-red" rx="112" ry="90" pathLength="100" />
        <ellipse className="dc-lap is-blue" rx="100" ry="78" pathLength="100" />
      </svg>
      {range(4, (i) => (
        <svg key={i} className="dc-bolt" viewBox="-20 -30 40 60" style={{ '--r': `${i * 90 + 30}deg`, '--d': `${-i * 0.23}s` } as Vars}>
          <path d="M6 -28 L-14 4 H-2 L-7 28 L14 -6 H2Z" />
        </svg>
      ))}
      <svg className="dc-sign" viewBox="-60 -40 120 80">
        <ellipse rx="58" ry="37" />
        <DominoMask />
      </svg>
    </div>
  );
}
