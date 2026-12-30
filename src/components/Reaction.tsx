import { range, rnd, type Vars } from './art/kit';

/** Shuffle of the chemistry theme: a flask changes colour and boils over the deck. */
export function Reaction() {
  return (
    <div className="bb-reaction" aria-hidden="true">
      <svg viewBox="0 0 300 320">
        <g className="bb-molecules" fill="none" stroke="#e8f6d8" strokeWidth="4">
          {range(4, (i) => (
            <g key={i} transform={`rotate(${i * 90} 150 170) translate(150 26)`}>
              <path d="M-18 0 L-9 -16 H9 L18 0 L9 16 H-9Z M18 0 H34" />
              <circle cx="40" r="6" fill="#59c4ea" />
            </g>
          ))}
        </g>
        <clipPath id="bb-flask-clip">
          <path d="M126 70 V138 L66 252 Q58 270 78 270 H222 Q242 270 234 252 L174 138 V70Z" />
        </clipPath>
        <g clipPath="url(#bb-flask-clip)">
          <rect x="50" y="60" width="200" height="220" fill="rgba(230,250,240,0.25)" />
          <path className="bb-liquid" d="M40 186 q28 -14 56 0 t56 0 t56 0 t56 0 V290 H40Z" />
          {range(12, (i) => (
            <circle
              key={i}
              className="bb-boil"
              cx={rnd('bb-boil', i, 90, 210)}
              cy="262"
              r={rnd('bb-boil-r', i, 4, 11)}
              fill="#ffffff"
              style={{ '--d': `${-rnd('bb-boil-d', i, 0, 1)}s` } as Vars}
            />
          ))}
        </g>
        <path
          d="M112 66 H188 M126 70 V138 L66 252 Q58 270 78 270 H222 Q242 270 234 252 L174 138 V70"
          fill="none"
          stroke="#f4fff4"
          strokeWidth="8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path d="M112 156 L84 212" stroke="#ffffff" strokeWidth="6" strokeLinecap="round" opacity="0.7" />
      </svg>
      {range(7, (i) => (
        <span key={i} className="bb-puff" style={{ '--x': `${rnd('bb-puff', i, -90, 90)}px`, '--d': `${-i * 0.22}s` } as Vars} />
      ))}
    </div>
  );
}
