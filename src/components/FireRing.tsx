import type { CSSProperties } from 'react';

type Vars = CSSProperties & Record<`--${string}`, string | number>;

const SPARKS = Array.from({ length: 22 }, (_, i) => ({
  x: 8 + ((i * 41) % 84),
  drift: -40 + ((i * 53) % 80),
  size: 4 + ((i * 5) % 6),
  delay: (i * 0.173) % 1.8,
}));

const BAND = 'A150 52 0 0';

/** Володар перснів: a golden ring turns over the deck, the marks on it glow like embers. */
export function FireRing() {
  return (
    <div className="fire-ring">
      <span className="fire-ring-glow" />
      <svg viewBox="0 0 400 210">
        <defs>
          <linearGradient id="fr-front" x1="0" x2="1">
            <stop offset="0" stopColor="#7a4a0c" />
            <stop offset="0.18" stopColor="#f0bd4c" />
            <stop offset="0.34" stopColor="#fff4c4" />
            <stop offset="0.55" stopColor="#e0a530" />
            <stop offset="0.8" stopColor="#b87a1c" />
            <stop offset="1" stopColor="#5c3507" />
          </linearGradient>
          <linearGradient id="fr-back" x1="0" x2="1">
            <stop offset="0" stopColor="#5c3507" />
            <stop offset="0.6" stopColor="#c98d28" />
            <stop offset="1" stopColor="#6d420a" />
          </linearGradient>
        </defs>
        <path d={`M50 76 ${BAND} 1 350 76 V126 ${BAND} 0 50 126 Z`} fill="url(#fr-back)" />
        <path className="fire-ring-marks is-back" d={`M54 100 ${BAND} 1 346 100`} />
        <path d={`M50 76 ${BAND} 0 350 76 V126 ${BAND} 1 50 126 Z`} fill="url(#fr-front)" />
        <path d={`M50 76 ${BAND} 0 350 76 M50 126 ${BAND} 0 350 126`} fill="none" stroke="#fff3c0" strokeWidth="2.5" opacity="0.8" />
        <path className="fire-ring-marks" d={`M52 95 ${BAND} 0 348 95`} />
        <path className="fire-ring-marks is-second" d={`M52 106 ${BAND} 0 348 106`} />
      </svg>
      {SPARKS.map((s, i) => (
        <i key={i} style={{ left: `${s.x}%`, '--s': `${s.size}px`, '--dx': `${s.drift}px`, '--d': `${-s.delay}s` } as Vars} />
      ))}
    </div>
  );
}
