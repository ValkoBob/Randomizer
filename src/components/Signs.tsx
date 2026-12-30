import { SIGNS } from './art/hunter';
import { range, rnd, type Vars } from './art/kit';

const COLOURS = ['#ff9a3c', '#6ad4ff', '#ffe07a', '#c28aff', '#8affb0'];

/** Shuffle of the hunter theme: burning signs circle the deck inside a ring of runes. */
export function Signs() {
  return (
    <div className="wt-magic" aria-hidden="true">
      <svg className="wt-ring" viewBox="-110 -110 220 220">
        <circle r="104" />
        <circle r="88" />
        {range(20, (i) => (
          <path key={i} d={SIGNS[i % SIGNS.length]} transform={`rotate(${i * 18}) translate(0 -96) scale(0.22)`} />
        ))}
      </svg>
      {range(5, (i) => (
        <span key={i} className="wt-sign" style={{ '--from': `${i * 72}deg`, '--sign': COLOURS[i] } as Vars}>
          <svg viewBox="-34 -34 68 68">
            <path d={SIGNS[i]} />
          </svg>
        </span>
      ))}
      {range(16, (i) => (
        <i key={i} className="wt-spark" style={{ '--x': `${rnd('wt-spark', i, -180, 180)}px`, '--d': `${-rnd('wt-spark-d', i, 0, 1.6)}s` } as Vars} />
      ))}
    </div>
  );
}
