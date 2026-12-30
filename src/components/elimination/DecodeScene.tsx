import { useMemo } from 'react';
import { fitGrid } from '../../elimination';
import { range, rnd, type Vars } from '../art/kit';
import { glyph } from '../art/matrix';
import { CodeRain } from '../CodeRain';
import { Avatar } from './Avatar';
import { cellState } from './cellState';
import type { SceneProps } from './EliminationStage';
import { useStageSize } from './useStageSize';

const SHARDS = 14;

/** A wall of monitors: false signals glitch and fall apart into code until one real person is left. */
export function DecodeScene(props: SceneProps) {
  const { participants, out, target } = props;
  const [stageRef, stage] = useStageSize();
  const { slots, w, h, labelled, caption } = useMemo(() => {
    const cell = { ratio: 0.86, caption: 24, gap: 12, maxW: 168, minCaptionW: 58 };
    const layout = fitGrid(participants.length, Math.max(1, stage.width - 32), Math.max(1, stage.height - 32), cell);
    return {
      ...layout,
      slots: layout.slots.map(({ x, y }) => ({ x: x + 16, y: y + 16 })),
      caption: layout.labelled ? cell.caption : 0,
    };
  }, [participants.length, stage]);

  const grown = Math.max(1, Math.min(2.4, (stage.height * 0.62) / Math.max(1, h), (stage.width * 0.56) / Math.max(1, w)));
  const lastOut = target ? null : out[out.length - 1];

  return (
    <div className="mx-wall" ref={stageRef}>
      <CodeRain columns={26} className="is-backdrop" />
      <div className="mx-door" aria-hidden="true" />
      {stage.width > 0 &&
        participants.map((p, i) => {
          const { x, y } = slots[i];
          return (
            <div
              key={p.id}
              className={cellState('mx-node', p.id, props)}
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
                  '--size': `${w}px`,
                } as Vars
              }
            >
              <div className="mx-node-screen" style={{ height: h - caption }}>
                <span className="mx-node-void">{glyph(p.id, 0)}</span>
                <Avatar participant={p} className="mx-node-photo" />
                <span className="mx-node-lines" />
              </div>
              {labelled && <span className="mx-node-name">{p.name}</span>}
              {lastOut === p.id && (
                <span className="mx-shards" aria-hidden="true">
                  {range(SHARDS, (j) => (
                    <i
                      key={j}
                      style={
                        {
                          left: `${rnd(p.id, j, 4, 88)}%`,
                          top: `${rnd(p.id, j + 20, 2, 66)}%`,
                          '--fall': `${rnd(p.id, j + 40, 70, 190)}px`,
                          '--wait': rnd(p.id, j + 60, 0, 0.16),
                        } as Vars
                      }
                    >
                      {glyph(p.id, j + 1)}
                    </i>
                  ))}
                </span>
              )}
            </div>
          );
        })}
    </div>
  );
}
