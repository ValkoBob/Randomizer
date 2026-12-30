import { range, rnd, type Vars } from './art/kit';
import { glyph } from './art/matrix';

type Props = { columns?: number; className?: string };

/** Shuffle of the code theme: columns of glyphs pour over the deck. Also rains behind the scene. */
export function CodeRain({ columns = 17, className = '' }: Props = {}) {
  return (
    <div className={`mx-rain ${className}`} aria-hidden="true">
      {range(columns, (i) => (
        <span
          key={i}
          className="mx-rain-col"
          style={
            {
              left: `${((i + 0.5) / columns) * 100}%`,
              '--t': `${rnd('mx-rain-t', i, 0.8, 1.7)}s`,
              '--d': `${-rnd('mx-rain-d', i, 0, 2)}s`,
              '--o': rnd('mx-rain-o', i, 0.5, 1),
            } as Vars
          }
        >
          {range(12, (j) => (
            <i key={j}>{glyph(`mx-rain-${i}`, j)}</i>
          ))}
        </span>
      ))}
    </div>
  );
}
