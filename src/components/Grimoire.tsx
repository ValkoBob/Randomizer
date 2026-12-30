import { ThreeMoons } from './art/coven';
import { range, rnd, type Vars } from './art/kit';

/** Shuffle of the coven theme: a book of spells flips its own pages while signs rise around the deck. */
export function Grimoire() {
  return (
    <div className="ch-magic" aria-hidden="true">
      <div className="ch-book">
        <span className="ch-page is-left" />
        <span className="ch-page is-right" />
        {range(3, (i) => (
          <span key={i} className="ch-page is-turning" style={{ '--d': `${-i * 0.3}s` } as Vars} />
        ))}
      </div>
      {range(3, (i) => (
        <span key={i} className="ch-sign" style={{ '--from': `${i * 120}deg` } as Vars}>
          <svg viewBox="-52 -52 104 104">
            <ThreeMoons />
          </svg>
        </span>
      ))}
      {range(18, (i) => (
        <i key={i} className="ch-spark" style={{ '--x': `${rnd('ch-spark', i, -190, 190)}px`, '--d': `${-rnd('ch-spark-d', i, 0, 1.8)}s` } as Vars} />
      ))}
    </div>
  );
}
