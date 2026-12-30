import { useMemo } from 'react';
import { aim, fitGrid } from '../../elimination';
import { range, rnd, type Vars } from '../art/kit';
import { Fighter, Raider } from '../Warp';
import { Avatar } from './Avatar';
import { cellState } from './cellState';
import type { SceneProps } from './EliminationStage';
import { useStageSize } from './useStageSize';

const CELL = { ratio: 0.86, caption: 24, gap: 14, maxW: 190, minCaptionW: 72 };
const PADDING = 14;

/** A squadron over a planet; an enemy ship slides above the row and shoots the pilots down one by one. */
export function DogfightScene(props: SceneProps) {
  const { participants, out, target } = props;
  const [stageRef, stage] = useStageSize();
  const sky = stage.height * 0.18;
  const { slots, w, h, labelled } = useMemo(
    () => fitGrid(participants.length, Math.max(0, stage.width - PADDING * 2), Math.max(0, stage.height - sky - PADDING), CELL),
    [participants.length, stage, sky],
  );
  const caption = labelled ? CELL.caption : 0;
  const place = (i: number) => ({ x: slots[i].x + PADDING, y: slots[i].y + sky });

  // The hunter stays over its last victim until it picks the next one.
  const at = participants.findIndex((p) => p.id === (target ?? out[out.length - 1]));
  const raiderW = Math.min(150, sky * 1.35);
  const raider = { x: at >= 0 ? place(at).x : stage.width / 2, y: sky * 0.5 };
  const shot = target && at >= 0 ? aim({ x: raider.x, y: raider.y + raiderW * 0.3 }, { x: place(at).x, y: place(at).y - caption / 2 }) : null;
  const grown = Math.max(1, Math.min(2.4, (stage.height * 0.55) / Math.max(1, h), (stage.width * 0.6) / Math.max(1, w)));

  return (
    <div className="orbit" ref={stageRef}>
      <div className="orbit-sky" aria-hidden="true">
        {range(70, (i) => (
          <i key={i} style={{ left: `${rnd('orbit-x', i, 0, 100)}%`, top: `${rnd('orbit-y', i, 0, 92)}%`, '--s': `${rnd('orbit-s', i, 1, 3.2)}px` } as Vars} />
        ))}
        <span className="orbit-planet" />
        <span className="orbit-jump" />
      </div>
      {stage.width > 0 && (
        <>
          {participants.map((p, i) => {
            const { x, y } = place(i);
            return (
              <div
                key={p.id}
                className={cellState('wingman', p.id, props)}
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
                    '--d': `${-rnd('wingman', i, 0, 3)}s`,
                  } as Vars
                }
              >
                <div className="wingman-ship" style={{ height: h - caption }}>
                  <Fighter />
                  <Avatar participant={p} className="wingman-photo" />
                </div>
                <span className="wingman-boom" aria-hidden="true" />
                {labelled && <span className="wingman-name">{p.name}</span>}
              </div>
            );
          })}
          {shot && (
            <span
              key={target}
              className="raider-shot"
              style={{ left: raider.x, top: raider.y + raiderW * 0.3, width: shot.length, transform: `rotate(${shot.angle}deg)` }}
              aria-hidden="true"
            >
              <i />
              <i />
              <i />
            </span>
          )}
          <div className="raider" style={{ width: raiderW, transform: `translate(${raider.x - raiderW / 2}px, ${raider.y - raiderW / 3}px)` }}>
            <Raider />
          </div>
        </>
      )}
    </div>
  );
}
