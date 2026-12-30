import { range, rnd, type Vars } from './art/kit';

/** Shuffle of the raven theme: a flock circles the deck and sheds feathers. */
export function Flock() {
  return (
    <div className="we-flock" aria-hidden="true">
      {range(8, (i) => (
        <span
          key={i}
          className="we-bird"
          style={{ '--from': `${i * 45}deg`, '--r': rnd('we-bird', i, 0.8, 1.2), '--t': `${rnd('we-bird-t', i, 1.7, 2.3)}s` } as Vars}
        >
          <svg viewBox="-60 -40 120 80">
            <path className="we-wing" d="M-4 0 Q-10 -36 -56 -34 L-44 -24 L-50 -18 L-36 -14 L-40 -6 L-22 -2 L-6 10Z" fill="#0c0a12" stroke="#6d6096" strokeWidth="1.5" />
            <path className="we-wing" d="M4 0 Q10 -36 56 -34 L44 -24 L50 -18 L36 -14 L40 -6 L22 -2 L6 10Z" fill="#0c0a12" stroke="#6d6096" strokeWidth="1.5" />
            <path d="M0 -18 L5 -8 Q10 6 4 18 L10 32 L0 28 L-10 32 L-4 18 Q-10 6 -5 -8Z" fill="#0c0a12" stroke="#6d6096" strokeWidth="1.5" />
          </svg>
        </span>
      ))}
      {range(10, (i) => (
        <i
          key={i}
          className="we-feather"
          style={{ '--x': `${rnd('we-feather', i, -190, 190)}px`, '--d': `${-rnd('we-feather-d', i, 0, 2.4)}s` } as Vars}
        />
      ))}
    </div>
  );
}
