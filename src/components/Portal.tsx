import { burst, RoseShield } from './art/heroes';
import { range, rnd, type Vars } from './art/kit';

/** Shuffle of the heroes theme: a ring of sparks opens around the deck while a shield flies laps through it. */
export function Portal() {
  return (
    <div className="mv-portal" aria-hidden="true">
      <span className="mv-gate" />
      <div className="mv-wheel">
        {range(40, (i) => (
          <i key={i} style={{ '--r': `${i * 9}deg`, '--l': `${rnd('mv-l', i, 20, 62)}px`, '--d': `${-rnd('mv-d', i, 0, 0.5)}s` } as Vars} />
        ))}
      </div>
      <span className="mv-throw">
        <svg viewBox="-52 -52 104 104">
          <RoseShield />
        </svg>
      </span>
      {['БАМ!', 'ВЖУХ!', 'ХРЯСЬ!'].map((word, i) => (
        <span key={word} className="mv-word" style={{ '--x': `${[-168, 172, -140][i]}px`, '--y': `${[-120, -40, 128][i]}px`, '--t': `${[-12, 9, 6][i]}deg`, '--d': `${i * 0.6}s` } as Vars}>
          <svg viewBox="-80 -80 160 160">
            <path d={burst(12, 78, 54)} />
          </svg>
          <b>{word}</b>
        </span>
      ))}
    </div>
  );
}
