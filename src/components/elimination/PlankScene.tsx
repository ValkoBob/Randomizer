import { useMemo } from 'react';
import { plankLayout } from '../../elimination';
import { range, type Vars } from '../art/kit';
import { Avatar } from './Avatar';
import { cellState } from './cellState';
import type { SceneProps } from './EliminationStage';
import { useStageSize } from './useStageSize';

const CAPTION = 20;

/** Teeth along a jaw from (x1, y1) to (x2, y2), pointing to its left-hand side. */
function teeth(x1: number, y1: number, x2: number, y2: number, count: number, size: number): string {
  const dx = (x2 - x1) / count;
  const dy = (y2 - y1) / count;
  const length = Math.hypot(dx, dy);
  const tooth = `l${dx / 2 + (dy / length) * size} ${dy / 2 - (dx / length) * size} L`;
  return range(count, (i) => `M${x1 + dx * i} ${y1 + dy * i} ${tooth}${x1 + dx * (i + 1)} ${y1 + dy * (i + 1)} Z`).join(' ');
}

function Shark() {
  return (
    <svg viewBox="0 0 120 150" className="shark-svg">
      <path d="M12 96 L-8 128 L20 122 Z" fill="#3f5c67" />
      <path d="M6 150 C0 96 6 36 34 2 L60 88 L98 34 C112 76 112 114 106 150 Z" fill="#5d7f8c" />
      <path d="M60 88 L98 34 C112 76 112 114 106 150 H52 C50 128 52 106 60 88 Z" fill="#e8eef0" />
      <path d="M34 2 C44 34 54 50 68 54 C80 54 90 46 98 34 L60 90 Z" fill="#9c2232" />
      <path d={`${teeth(36, 8, 59, 84, 6, 11)} ${teeth(62, 85, 97, 36, 5, 10)}`} fill="#fff" />
      <circle cx="26" cy="54" r="6" fill="#10181c" />
      <circle cx="28" cy="52" r="2" fill="#fff" />
      <path d="M16 42 L34 48" stroke="#2f4650" strokeWidth="5" strokeLinecap="round" />
      <path d="M22 104 q8 12 4 28 M34 106 q8 12 4 28 M46 108 q7 12 4 26" stroke="#3f5c67" strokeWidth="4" fill="none" strokeLinecap="round" />
    </svg>
  );
}

function CaptainHat() {
  return (
    <svg viewBox="0 0 160 90" className="pirate-hat" aria-hidden="true">
      <path d="M4 74 C20 20 50 4 80 4 S140 20 156 74 C120 54 40 54 4 74 Z" fill="#1e171d" stroke="#f2c14a" strokeWidth="6" strokeLinejoin="round" />
      <path d="M62 32 L98 54 M98 32 L62 54" stroke="#f6ecd2" strokeWidth="5" strokeLinecap="round" />
      <path d="M80 14 c13 0 17 9 16 17 l-6 7 v7 h-20 v-7 l-6 -7 c-1 -8 3 -17 16 -17 Z" fill="#f6ecd2" />
      <circle cx="74" cy="30" r="4" fill="#1e171d" />
      <circle cx="86" cy="30" r="4" fill="#1e171d" />
      <path d="M130 34 C150 6 158 2 156 -8 C140 -4 124 10 122 28 Z" fill="#d9512c" />
    </svg>
  );
}

/** The crew waits on deck; one by one they walk the plank down to the sharks. The last one is the captain. */
export function PlankScene(props: SceneProps) {
  const { participants, out } = props;
  const [stageRef, stage] = useStageSize();
  const layout = useMemo(() => plankLayout(participants.length, stage.width, stage.height), [participants.length, stage]);
  const { slots, w, h, labelled, deckH, tip, walkerW } = layout;
  const caption = labelled ? CAPTION : 0;
  const side = stage.height - deckH;
  const lastOut = out[out.length - 1];
  const grown = Math.max(1, Math.min(2.6, (stage.height * 0.5) / Math.max(1, h)));

  return (
    <div className="brig" ref={stageRef}>
      {stage.width > 0 && (
        <>
          <div className="brig-deck" style={{ height: deckH }} aria-hidden="true">
            <span className="brig-rail" />
          </div>
          <div className="brig-side" style={{ top: deckH }} aria-hidden="true">
            <span className="brig-sky" />
            <span className="brig-hull">
              {range(3, (i) => (
                <i key={i} />
              ))}
            </span>
            <span className="brig-plank" style={{ top: side * 0.5, width: tip.x + walkerW * 0.55 - stage.width * 0.4 }} />
            <span className="brig-fin" />
            <span className="brig-fin is-second" />
          </div>
          {participants.map((p, i) => {
            const { x, y } = slots[i];
            const top = y - caption / 2;
            return (
              <div
                key={p.id}
                className={cellState('pirate', p.id, props)}
                title={p.name}
                style={
                  {
                    width: w,
                    height: h,
                    left: x - w / 2,
                    top: y - h / 2,
                    '--plank-x': `${tip.x - x}px`,
                    '--plank-y': `${tip.y - walkerW / 2 - top}px`,
                    '--fall': `${side * 0.62}px`,
                    '--small': walkerW / Math.max(1, w),
                    '--to-x': `${stage.width / 2 - x}px`,
                    '--to-y': `${stage.height * 0.46 - top}px`,
                    '--grown': grown,
                  } as Vars
                }
              >
                <span className="pirate-mark" style={{ height: h - caption }} aria-hidden="true" />
                <div className="pirate-body" style={{ height: h - caption }}>
                  <Avatar participant={p} className="pirate-photo" />
                  <CaptainHat />
                </div>
                {labelled && <span className="pirate-name">{p.name}</span>}
              </div>
            );
          })}
          {lastOut && (
            <div key={lastOut} className="brig-bite" style={{ left: tip.x, height: side * 1.05 } as Vars} aria-hidden="true">
              <Shark />
              <span className="brig-splash">
                {range(7, (i) => (
                  <i key={i} style={{ '--a': `${-66 + i * 22}deg` } as Vars} />
                ))}
              </span>
            </div>
          )}
          <div className="brig-sea" style={{ height: side * 0.3 }} aria-hidden="true" />
        </>
      )}
    </div>
  );
}
