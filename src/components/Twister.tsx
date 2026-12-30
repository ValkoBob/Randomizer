import type { CSSProperties } from 'react';

type Vars = CSSProperties & Record<`--${string}`, string | number>;

const BANDS = Array.from({ length: 13 }, (_, i) => {
  const t = i / 12;
  return { y: 26 + t * 226, rx: 8 + 88 * (1 - t) ** 1.25, ry: 4 + 17 * (1 - t) ** 1.25, sway: Math.sin(i * 0.9) * 9 };
});

/** A cartoon green whirlwind. Its tip stands on the bottom edge of the box. */
export function Funnel({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 220 270" className={`funnel ${className}`} aria-hidden="true">
      <ellipse cx="110" cy="256" rx="46" ry="9" fill="#d8ffb0" opacity="0.45" />
      {[...BANDS].reverse().map((band, i) => {
        const level = BANDS.length - 1 - i;
        return (
          <g key={level} className="funnel-band" style={{ '--d': `${-level * 0.13}s`, '--sway': `${band.sway}px` } as Vars}>
            <ellipse cx="110" cy={band.y} rx={band.rx} ry={band.ry} fill={level % 2 ? '#1f9f35' : '#36c944'} opacity="0.86" />
            <ellipse cx="110" cy={band.y - band.ry * 0.25} rx={band.rx * 0.82} ry={band.ry * 0.6} fill="#0f6a2a" opacity="0.6" />
            <ellipse className="funnel-streak" cx="110" cy={band.y} rx={band.rx} ry={band.ry} fill="none" stroke={level % 3 ? '#c9ff7a' : '#fff27a'} strokeWidth={2 + band.rx * 0.035} strokeLinecap="round" pathLength="100" strokeDasharray="26 14 8 52" />
          </g>
        );
      })}
    </svg>
  );
}

const FLYING = ['♪', '♠', '♫', '★', '♥', '♬', '♦', '♪'];

/** Маска: the whirlwind dances over the deck and throws notes and card suits around. */
export function Twister() {
  return (
    <div className="twister">
      <div className="twister-dance">
        <Funnel />
      </div>
      {FLYING.map((sign, i) => (
        <span key={i} className={`twister-bit ${i % 2 ? 'is-pink' : ''}`} style={{ '--d': `${-i * 0.3}s`, '--y': `${12 + ((i * 37) % 70)}%` } as Vars}>
          {sign}
        </span>
      ))}
    </div>
  );
}
