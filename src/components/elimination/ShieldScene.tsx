import { useMemo, type CSSProperties } from 'react';
import { fitGrid, seededUnit } from '../../elimination';
import { Avatar } from './Avatar';
import type { SceneProps } from './EliminationStage';
import { useStageSize } from './useStageSize';

type Vars = CSSProperties & Record<`--${string}`, string | number>;

const CELL = { ratio: 1.18, caption: 28, gap: 16, maxW: 158, minCaptionW: 60 };

/** Striped tournament lance; the point is at the right edge, in the middle. */
function Lance() {
  return (
    <svg viewBox="0 0 520 48" className="lance-svg" aria-hidden="true">
      <defs>
        <linearGradient id="lance-steel" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f4f6f8" />
          <stop offset="1" stopColor="#6d7680" />
        </linearGradient>
        <linearGradient id="lance-round" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity="0.5" />
          <stop offset="0.45" stopColor="#fff" stopOpacity="0" />
          <stop offset="1" stopColor="#000" stopOpacity="0.4" />
        </linearGradient>
        <pattern id="lance-stripes" width="44" height="48" patternUnits="userSpaceOnUse" patternTransform="skewX(-35)">
          <rect width="44" height="48" fill="#f5e8c8" />
          <rect width="22" height="48" fill="#a3202b" />
        </pattern>
      </defs>
      <path d="M0 17 H130 V31 H0 Z" fill="#6b4320" />
      <path d="M150 13 L486 20 V28 L150 35 Z" fill="url(#lance-stripes)" />
      <path d="M0 17 H130 V31 H0 Z M150 13 L486 20 V28 L150 35 Z" fill="url(#lance-round)" />
      <path d="M118 4 Q140 10 158 13 V35 Q140 38 118 44 Q126 24 118 4 Z" fill="#c9962f" stroke="#7c5210" strokeWidth="1.5" />
      <path d="M484 17 L520 24 L484 31 Z" fill="url(#lance-steel)" stroke="#4a525a" strokeWidth="1" />
      <path className="lance-pennant" d="M440 28 Q420 40 398 36 Q408 44 396 48 Q426 50 452 28 Z" fill="#24508f" />
    </svg>
  );
}

/** Coats of arms on the tilt: a lance knocks them down one by one; the shield that still hangs wins. */
export function ShieldScene({ participants, out, target, winnerId, done }: SceneProps) {
  const [stageRef, stage] = useStageSize();
  const { slots, w, h, labelled } = useMemo(() => fitGrid(participants.length, stage.width, stage.height, CELL), [participants.length, stage]);
  const shieldH = h - (labelled ? CELL.caption : 0);
  const beams = [...new Set(slots.map((s) => s.y))];
  const grown = Math.max(1, Math.min(2.2, (stage.height * 0.62) / Math.max(1, h), (stage.width * 0.7) / Math.max(1, w)));

  const struckId = target ?? out[out.length - 1];
  const struck = participants.findIndex((p) => p.id === struckId);
  const lanceW = Math.max(220, Math.min(520, stage.width * 0.55));

  return (
    <div className="tourney">
      <div className="tourney-awning" aria-hidden="true" />
      <div className="tourney-field" ref={stageRef}>
        {stage.width > 0 && (
          <>
            {beams.map((y) => (
              <span key={y} className="tourney-beam" style={{ top: y - h / 2 + shieldH * 0.02 }} aria-hidden="true" />
            ))}
            {participants.map((p, i) => {
              const isOut = out.includes(p.id);
              const isWinner = done && p.id === winnerId;
              const className = ['crest', p.id === target && 'is-target', isOut && 'is-out', isWinner && 'is-winner'].filter(Boolean).join(' ');
              return (
                <div
                  key={p.id}
                  className={className}
                  title={p.name}
                  style={
                    {
                      width: w,
                      height: h,
                      left: slots[i].x - w / 2,
                      top: slots[i].y - h / 2,
                      '--to-x': `${stage.width / 2 - slots[i].x}px`,
                      '--to-y': `${stage.height / 2 - slots[i].y}px`,
                      '--grown': grown,
                      '--drop': `${stage.height - slots[i].y + h / 2}px`,
                      '--spin': `${((seededUnit(p.id, 13) < 0.5 ? -1 : 1) * (40 + seededUnit(p.id, 14) * 70)).toFixed(0)}deg`,
                      '--lag': `${(-seededUnit(p.id, 15) * 4).toFixed(2)}s`,
                    } as Vars
                  }
                >
                  <span className="crest-peg" aria-hidden="true" />
                  <div className="crest-shield" style={{ height: shieldH }}>
                    <Avatar participant={p} className="crest-face" />
                    {isOut && (
                      <svg viewBox="0 0 100 118" className="crest-crack" aria-hidden="true">
                        <path d="M50 52 L38 34 L44 22 L34 6 M50 52 L68 44 L74 26 L88 18 M50 52 L62 72 L56 88 L66 108 M50 52 L30 62 L22 78" />
                      </svg>
                    )}
                  </div>
                  {isOut && (
                    <svg viewBox="-50 -50 100 100" className="crest-burst" aria-hidden="true">
                      <path d="M0 -46 L8 -14 L34 -32 L17 -5 L47 4 L17 12 L30 38 L6 18 L-6 46 L-9 17 L-36 30 L-17 8 L-47 -4 L-16 -10 L-28 -36 L-7 -15 Z" />
                    </svg>
                  )}
                  {labelled && <span className="crest-name">{p.name}</span>}
                </div>
              );
            })}
            {struck >= 0 && !done && (
              <div
                key={struckId}
                className={`lance ${target ? 'is-striking' : 'is-back'} ${seededUnit(participants[struck].id, 16) < 0.5 ? 'from-right' : ''}`}
                style={{ width: lanceW, left: slots[struck].x - lanceW, top: slots[struck].y - (h - shieldH) / 2 }}
                aria-hidden="true"
              >
                <Lance />
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
