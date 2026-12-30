import { useMemo, type CSSProperties } from 'react';
import { fitGrid } from '../../elimination';
import { Funnel } from '../Twister';
import { Avatar } from './Avatar';
import type { SceneProps } from './EliminationStage';
import { useStageSize } from './useStageSize';

type Vars = CSSProperties & Record<`--${string}`, string | number>;

const CELL = { ratio: 1, caption: 28, gap: 20, maxW: 150, minCaptionW: 62 };
const PADDING = 18;

/** Guests of the night club stand in marquee lights; a green whirlwind dances up to them one by one and sweeps them away. */
export function TwisterScene({ participants, out, target, winnerId, done }: SceneProps) {
  const [stageRef, stage] = useStageSize();
  const { slots, w, h, labelled } = useMemo(
    () => fitGrid(participants.length, Math.max(0, stage.width - PADDING * 2), Math.max(0, stage.height - PADDING * 2), CELL),
    [participants.length, stage],
  );
  const caption = labelled ? CELL.caption : 0;
  const place = (i: number) => ({ x: slots[i].x + PADDING, y: slots[i].y + PADDING });

  // The whirlwind stays by the last guest it took until it picks the next one.
  const at = participants.findIndex((p) => p.id === (target ?? out[out.length - 1]));
  const funnelW = Math.max(60, w * 1.1);
  const funnelH = (funnelW * 270) / 220;
  const spot = at >= 0 ? { x: place(at).x, y: place(at).y + h / 2 - caption + 6 } : { x: stage.width / 2, y: stage.height * 0.62 };
  const grown = Math.max(1, Math.min(2.1, (stage.height * 0.5) / Math.max(1, h), (stage.width * 0.55) / Math.max(1, w)));

  return (
    <div className="club" ref={stageRef}>
      <span className="club-rays" aria-hidden="true" />
      <span className="club-spot" aria-hidden="true" />
      {stage.width > 0 && (
        <>
          {participants.map((p, i) => {
            const isOut = out.includes(p.id);
            const isWinner = done && p.id === winnerId;
            const className = ['guest', p.id === target && 'is-target', isOut && 'is-out', isWinner && 'is-winner'].filter(Boolean).join(' ');
            const { x, y } = place(i);
            return (
              <div
                key={p.id}
                className={className}
                title={p.name}
                style={
                  {
                    width: w,
                    height: h,
                    left: x - w / 2,
                    top: y - h / 2,
                    '--to-x': `${stage.width / 2 - x}px`,
                    '--to-y': `${stage.height / 2 - y}px`,
                    '--grown': grown,
                  } as Vars
                }
              >
                <div className="guest-light" style={{ height: h - caption }}>
                  <Avatar participant={p} className="guest-photo" />
                </div>
                {labelled && <span className="guest-name">{p.name}</span>}
              </div>
            );
          })}
          <div
            className={`whirl ${target ? 'is-busy' : ''}`}
            style={{ width: funnelW, height: funnelH, transform: `translate(${spot.x - funnelW / 2}px, ${spot.y - funnelH}px)` }}
          >
            <Funnel />
          </div>
        </>
      )}
    </div>
  );
}
