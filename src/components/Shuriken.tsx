import { ShurikenShape } from './art/ninja';
import { range, rnd, type Vars } from './art/kit';

/** Shuffle of the ninja theme: throwing stars circle the deck through puffs of smoke. */
export function Shuriken() {
  return (
    <div className="nj-stars" aria-hidden="true">
      {range(6, (i) => (
        <span
          key={i}
          className="nj-smoke"
          style={{ '--x': `${rnd('nj-smoke', i, -130, 130)}px`, '--y': `${rnd('nj-smoke-y', i, -90, 110)}px`, '--d': `${-i * 0.28}s` } as Vars}
        />
      ))}
      {range(5, (i) => (
        <span key={i} className="nj-orbit" style={{ '--from': `${i * 72}deg`, '--tilt': `${i * 36}deg` } as Vars}>
          <svg viewBox="-54 -54 108 108">
            <ShurikenShape />
          </svg>
        </span>
      ))}
    </div>
  );
}
