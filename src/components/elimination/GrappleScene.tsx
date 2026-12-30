import type { Vars } from '../art/kit';
import { DominoMask } from '../art/vigil';
import { Avatar } from './Avatar';
import { cellState } from './cellState';
import type { SceneProps } from './EliminationStage';
import { useCells } from './useCells';

const CELL = { ratio: 1.12, caption: 24, gap: 16, maxW: 138, minCaptionW: 58 };

/** Lit windows of a skyscraper: a grappling hook yanks people out until one window still glows. */
export function GrappleScene(props: SceneProps) {
  const { participants, out, target, winnerId, done } = props;
  const { stageRef, ready, slots, h, labelled, bodyHeight, cellStyle } = useCells(participants.length, CELL);
  const lastOut = target ? null : out[out.length - 1];

  return (
    <div className="dc-tower" ref={stageRef}>
      {ready && done && <span className="dc-spot" aria-hidden="true" />}
      {ready &&
        participants.map((p, i) => {
          const hooked = target === p.id || lastOut === p.id;
          return (
            <div key={p.id} className={cellState('dc-cell', p.id, props)} title={p.name} style={cellStyle(i)}>
              <div className="dc-window" style={{ height: bodyHeight }}>
                <span className="dc-room" />
                <span className="dc-blind" />
                <div className="dc-person">
                  <Avatar participant={p} className="dc-photo" />
                </div>
                {hooked && (
                  <span className="dc-rope" aria-hidden="true" style={{ '--drop': `${slots[i].y - h / 2 + bodyHeight * 0.24 + 20}px` } as Vars}>
                    <svg viewBox="-24 -20 48 52">
                      <path d="M0 -20 V20 M0 20 Q-20 22 -19 2 L-23 8 M0 20 Q20 22 19 2 L23 8 M0 20 V30" />
                    </svg>
                  </span>
                )}
                {done && winnerId === p.id && (
                  <svg className="dc-badge" viewBox="-60 -40 120 80" aria-hidden="true">
                    <ellipse rx="57" ry="37" />
                    <DominoMask />
                  </svg>
                )}
              </div>
              {labelled && <span className="dc-name">{p.name}</span>}
            </div>
          );
        })}
    </div>
  );
}
