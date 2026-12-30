import { useMemo, type CSSProperties } from 'react';
import { fitGrid, seededUnit } from '../../elimination';
import { Pumpkin, PumpkinDefs } from '../art/Pumpkin';
import { Avatar } from './Avatar';
import type { SceneProps } from './EliminationStage';
import { useStageSize } from './useStageSize';

type Vars = CSSProperties & Record<`--${string}`, string | number>;

const CELL = { ratio: 0.94, caption: 28, gap: 16, maxW: 190, minCaptionW: 62 };

/** Puffs its cheeks to the right: its lips are at the right edge of the drawing. */
function Ghost() {
  return (
    <svg viewBox="0 0 120 130" className="ghost-svg" aria-hidden="true">
      <defs>
        <linearGradient id="ghost-sheet" x1="0" y1="0" x2="0.3" y2="1">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="0.6" stopColor="#d5dcff" />
          <stop offset="1" stopColor="#8f97e0" stopOpacity="0.25" />
        </linearGradient>
      </defs>
      <path
        d="M58 8 Q98 8 102 52 Q104 78 92 92 Q84 112 66 104 Q56 122 42 110 Q28 126 18 112 Q10 120 4 116 Q18 100 17 60 Q18 8 58 8 Z"
        fill="url(#ghost-sheet)"
      />
      <path d="M24 70 Q10 74 6 88 Q20 92 32 82 Z M70 78 Q62 92 70 98 Q82 94 84 80 Z" fill="#c6ceff" />
      <ellipse cx="62" cy="42" rx="6" ry="9" fill="#1b1238" />
      <ellipse cx="86" cy="42" rx="5" ry="8" fill="#1b1238" />
      <circle cx="64" cy="39" r="2" fill="#fff" />
      <circle cx="88" cy="39" r="1.8" fill="#fff" />
      <ellipse className="ghost-cheek" cx="58" cy="60" rx="10" ry="8" fill="#ffb9d8" opacity="0.75" />
      <ellipse cx="96" cy="60" rx="6" ry="7" fill="#1b1238" />
    </svg>
  );
}

/** Jack-o'-lanterns on the shelves: a ghost blows the candles out one by one, the last one lit wins. */
export function PumpkinScene({ participants, out, target, winnerId, done }: SceneProps) {
  const [stageRef, stage] = useStageSize();
  const { slots, w, h, labelled } = useMemo(() => fitGrid(participants.length, stage.width, stage.height, CELL), [participants.length, stage]);
  const caption = labelled ? CELL.caption : 0;
  const pumpkinH = h - caption;
  const shelves = [...new Set(slots.map((s) => s.y))].map((y) => {
    const xs = slots.filter((s) => s.y === y).map((s) => s.x);
    return { y: y + h / 2 - caption, left: Math.min(...xs) - w / 2, right: Math.max(...xs) + w / 2 };
  });

  // The ghost stays by the last candle until it picks the next one.
  const visited = participants.findIndex((p) => p.id === (target ?? out[out.length - 1]));
  const ghostW = Math.max(46, Math.min(110, w * 0.72));
  const ghost =
    visited >= 0
      ? { x: slots[visited].x - w * 0.42 - ghostW * 0.5, y: slots[visited].y - h * 0.22 }
      : { x: stage.width * 0.08, y: stage.height * 0.12 };
  const grown = Math.max(1, Math.min(2.4, (stage.height * 0.62) / Math.max(1, h), (stage.width * 0.7) / Math.max(1, w)));

  return (
    <div className="lanterns" ref={stageRef}>
      <svg width="0" height="0" className="lanterns-defs" aria-hidden="true">
        <PumpkinDefs />
      </svg>
      {stage.width > 0 && (
        <>
          {shelves.map(({ y, left, right }) => (
            <span key={y} className="lantern-shelf" style={{ top: y - pumpkinH * 0.07, left: left - 14, width: right - left + 28 }} aria-hidden="true" />
          ))}
          {participants.map((p, i) => {
            const isOut = out.includes(p.id);
            const isWinner = done && p.id === winnerId;
            const className = ['lantern', p.id === target && 'is-target', isOut && 'is-out', isWinner && 'is-winner'].filter(Boolean).join(' ');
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
                    '--lag': `${(-seededUnit(p.id, 11) * 3).toFixed(2)}s`,
                    '--badge': `${Math.max(16, w * 0.36)}px`,
                  } as Vars
                }
              >
                <div className="lantern-body" style={{ height: pumpkinH }}>
                  <svg viewBox="0 0 200 180" className="lantern-svg" aria-hidden="true">
                    <Pumpkin face={Math.floor(seededUnit(p.id, 12) * 4)} />
                  </svg>
                  {isOut && (
                    <svg viewBox="0 0 40 80" className="lantern-smoke" aria-hidden="true">
                      <path d="M20 78 Q6 62 20 50 Q34 38 20 26 Q10 16 22 4" />
                    </svg>
                  )}
                  <Avatar participant={p} className="lantern-badge" />
                </div>
                {labelled && <span className="lantern-name">{p.name}</span>}
              </div>
            );
          })}
          <div
            className={`ghost ${target ? 'is-blowing' : ''} ${done ? 'is-gone' : ''}`}
            style={{ width: ghostW, transform: `translate(${ghost.x - ghostW / 2}px, ${ghost.y - ghostW / 2}px)` }}
            aria-hidden="true"
          >
            <Ghost />
            <svg viewBox="0 0 60 40" className="ghost-breath">
              <path d="M2 14 Q24 4 50 12 M2 20 H56 M2 26 Q24 36 50 28" />
            </svg>
          </div>
        </>
      )}
    </div>
  );
}
