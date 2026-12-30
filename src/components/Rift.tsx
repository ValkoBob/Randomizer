import { fork, World } from './art/doom';
import { range, type Vars } from './art/kit';

/** Shuffle of the doomsday theme: the sky tears open behind the deck while two worlds circle it on a collision course. */
export function Rift() {
  return (
    <div className="dm-rift" aria-hidden="true">
      <span className="dm-tear" />
      {range(6, (i) => (
        <svg key={i} className="dm-arc" viewBox="-60 0 120 200" style={{ '--r': `${i * 60 + 15}deg`, '--d': `${-i * 0.17}s` } as Vars}>
          <path d={fork(`dm-arc${i}`, 0, 190, 6)} />
        </svg>
      ))}
      <span className="dm-orbit">
        <svg viewBox="-52 -52 104 104">
          <World />
        </svg>
      </span>
      <span className="dm-orbit is-second">
        <svg viewBox="-52 -52 104 104" style={{ '--sea': '#a5442e' } as Vars}>
          <World land="#e0a04a" />
        </svg>
      </span>
    </div>
  );
}
