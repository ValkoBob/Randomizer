import type { CSSProperties } from 'react';

type Vars = CSSProperties & Record<`--${string}`, string | number>;

// Sparks leave the wand's tip in a fan; angle in deg, distance in px.
const SPARKS = Array.from({ length: 26 }, (_, i) => ({
  angle: -165 + ((i * 47) % 150),
  distance: 90 + ((i * 61) % 150),
  size: 8 + ((i * 7) % 11),
  delay: (i * 0.137) % 1.4,
}));

/** Гаррі Поттер: a wand swishes over the deck and throws sparks. */
export function Spell() {
  return (
    <div className="spell">
      <svg className="spell-swirl" viewBox="0 0 400 300">
        <ellipse cx="200" cy="150" rx="180" ry="62" pathLength="100" />
        <ellipse cx="200" cy="150" rx="150" ry="98" pathLength="100" />
      </svg>
      <div className="spell-wand">
        <svg viewBox="0 0 220 40">
          <defs>
            <linearGradient id="wand-wood" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#a8713f" />
              <stop offset="0.5" stopColor="#6d4122" />
              <stop offset="1" stopColor="#371c0c" />
            </linearGradient>
          </defs>
          <path d="M6 18.5 L142 13 L142 27 L6 21.5 Q3 20 6 18.5 Z" fill="url(#wand-wood)" />
          <path d="M140 11 Q148 8 153 13 Q160 9 168 12 Q188 8 206 13 Q216 20 206 27 Q188 32 168 28 Q160 31 153 27 Q148 32 140 29 Z" fill="url(#wand-wood)" />
          <path d="M146 11 V29 M160 12 V28 M200 13 V27" stroke="#e8c15a" strokeWidth="2" opacity="0.75" />
        </svg>
        <span className="spell-tip">
          {SPARKS.map((s, i) => (
            <i
              key={i}
              style={{ '--a': `${s.angle}deg`, '--r': `${s.distance}px`, '--s': `${s.size}px`, '--d': `${-s.delay}s` } as Vars}
            />
          ))}
        </span>
      </div>
    </div>
  );
}
