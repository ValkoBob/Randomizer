import { range, rnd, type Vars } from './art/kit';

/** Shuffle of the pirate theme: a compass whose needle has gone mad, and coins flying around it. */
export function Compass() {
  return (
    <div className="pr-compass">
      <svg viewBox="-160 -160 320 320" className="pr-compass-dial">
        <circle r="150" fill="#6a4318" />
        <circle r="146" fill="none" stroke="#f2c14a" strokeWidth="9" />
        <circle r="124" fill="#f0dfb4" stroke="#8a5a14" strokeWidth="5" />
        <g className="pr-compass-rose">
          {range(16, (i) => (
            <path key={i} d={i % 4 === 0 ? 'M0 -104 L15 -20 L0 0 L-15 -20 Z' : i % 2 === 0 ? 'M0 -80 L10 -22 L0 0 L-10 -22 Z' : 'M0 -112 V-100'} transform={`rotate(${i * 22.5})`} fill={i % 4 === 0 ? '#2b7f80' : '#c79a4c'} stroke="#6a4318" strokeWidth="2" />
          ))}
          {['Пн', 'Сх', 'Пд', 'Зх'].map((side, i) => (
            <text key={side} transform={`rotate(${i * 90}) translate(23 -90)`} textAnchor="middle" fontSize="15" fill="#5a3408" className="pr-compass-side">
              {side}
            </text>
          ))}
        </g>
        <g className="pr-compass-needle">
          <path d="M0 -112 L13 0 H-13 Z" fill="#c8302a" stroke="#5a120c" strokeWidth="2" />
          <path d="M0 112 L13 0 H-13 Z" fill="#33404a" stroke="#161d22" strokeWidth="2" />
        </g>
        <circle r="13" fill="#f2c14a" stroke="#6a4318" strokeWidth="4" />
        <path d="M-96 -62 A114 114 0 0 1 20 -112" fill="none" stroke="#fff" strokeWidth="11" strokeLinecap="round" opacity="0.4" />
      </svg>
      {range(14, (i) => (
        <span key={i} className="pr-coin" style={{ '--turn': `${i * 26}deg`, '--far': `${rnd('pr-fly', i, 150, 330)}px`, '--d': `${-rnd('pr-fly-d', i, 0, 1.6)}s` } as Vars} />
      ))}
    </div>
  );
}
