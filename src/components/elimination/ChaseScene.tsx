import { useMemo } from 'react';
import { aim, fitGrid } from '../../elimination';
import { ParkGate, Rex } from '../art/dino';
import { range, rnd, type Vars } from '../art/kit';
import { Avatar } from './Avatar';
import { cellState } from './cellState';
import type { SceneProps } from './EliminationStage';
import { useStageSize } from './useStageSize';

/** The jeep from the front; the driver's portrait sits behind the windscreen. */
function Jeep() {
  return (
    <svg viewBox="0 0 100 104" className="jeep-svg" aria-hidden="true">
      <path d="M10 74 H28 V100 Q19 104 10 100 Z M72 74 H90 V100 Q81 104 72 100 Z" fill="#191c18" />
      <path d="M12 80 h14 M12 87 h14 M12 94 h14 M74 80 h14 M74 87 h14 M74 94 h14" stroke="#3d443a" strokeWidth="2.4" />
      <path d="M6 66 C6 60 10 58 16 58 H84 C90 58 94 60 94 66 V82 H6 Z" fill="#e8dfc4" />
      <path d="M6 72 H94 V82 H6 Z" fill="#c9bd98" />
      <path d="M34 58 L38 82 H46 L44 58 Z M66 58 L62 82 H54 L56 58 Z" fill="#c8402c" />
      <circle cx="19" cy="70" r="7.5" fill="#fff6c4" stroke="#6b6248" strokeWidth="2.4" />
      <circle cx="81" cy="70" r="7.5" fill="#fff6c4" stroke="#6b6248" strokeWidth="2.4" />
      <path d="M40 66 V79 M45 66 V79 M50 66 V79 M55 66 V79 M60 66 V79" stroke="#3d443a" strokeWidth="2.6" strokeLinecap="round" />
      <rect x="2" y="82" width="96" height="9" rx="4" fill="#4a5046" />
      <rect x="36" y="80" width="28" height="11" rx="2" fill="#e9b45a" stroke="#4a5046" strokeWidth="1.6" />
    </svg>
  );
}

/** Jeeps race for the gate while a tyrannosaur picks them off, one per step. */
export function ChaseScene(props: SceneProps) {
  const { participants, out, target } = props;
  const [stageRef, stage] = useStageSize();
  const { slots, w, h, labelled, caption } = useMemo(() => {
    const cell = { ratio: 1.04, caption: 23, gap: 12, maxW: 150, minCaptionW: 58 };
    const layout = fitGrid(participants.length, Math.max(1, stage.width - 32), Math.max(1, stage.height - 32), cell);
    return {
      ...layout,
      slots: layout.slots.map(({ x, y }) => ({ x: x + 16, y: y + 16 })),
      caption: layout.labelled ? cell.caption : 0,
    };
  }, [participants.length, stage]);

  const grown = Math.max(1, Math.min(2.3, (stage.height * 0.5) / Math.max(1, h), (stage.width * 0.56) / Math.max(1, w)));
  const preyId = target ?? out[out.length - 1];
  const prey = slots[participants.findIndex((p) => p.id === preyId)];
  // The beast comes from the nearer side, and never upside down.
  const fromLeft = prey ? prey.x < stage.width / 2 : true;
  const rexSize = Math.max(0.5, Math.min(1.15, w / 92));
  const path = prey && aim({ x: fromLeft ? 0 : stage.width, y: stage.height * 0.42 }, { x: prey.x, y: prey.y - caption / 2 });

  return (
    <div className="getaway" ref={stageRef}>
      <div className="getaway-road" aria-hidden="true" />
      <svg className="getaway-gate" viewBox="-230 -380 460 384" aria-hidden="true">
        <path d="M-126 4 V-324 H126 V4 Z" fill="#ffe6a0" />
        <ParkGate open />
      </svg>
      {stage.width > 0 && (
        <>
          {participants.map((p, i) => {
            const { x, y } = slots[i];
            return (
              <div
                key={p.id}
                className={cellState('jeep', p.id, props)}
                title={p.name}
                style={
                  {
                    width: w,
                    height: h,
                    left: x - w / 2,
                    top: y - h / 2,
                    '--to-x': `${stage.width / 2 - x}px`,
                    '--to-y': `${stage.height * 0.6 - y}px`,
                    '--grown': grown,
                    '--d': `${-rnd(p.id, 0, 0, 1)}s`,
                    '--spin': `${rnd(p.id, 1, 50, 140) * (fromLeft ? 1 : -1)}deg`,
                  } as Vars
                }
              >
                <div className="jeep-body" style={{ height: h - caption }}>
                  <span className="jeep-frame" />
                  <Avatar participant={p} className="jeep-photo" />
                  <Jeep />
                </div>
                {labelled && <span className="jeep-name">{p.name}</span>}
              </div>
            );
          })}
          {path && prey && !props.done && (
            <div
              key={preyId}
              className={`rex ${target ? '' : 'is-snap'}`}
              style={
                {
                  left: prey.x,
                  top: prey.y - caption / 2,
                  transform: `rotate(${path.angle}deg) scale(${rexSize}, ${fromLeft ? rexSize : -rexSize})`,
                  '--reach': `${-(path.length / rexSize + 300)}px`,
                } as Vars
              }
              aria-hidden="true"
            >
              <svg viewBox="-900 -200 1100 400" className="rex-svg">
                <Rex id="dn-chase" neck={900} />
              </svg>
            </div>
          )}
          <div className="getaway-leaves" aria-hidden="true">
            {range(10, (i) => (
              <i key={i} style={{ '--y': `${rnd('dn-leaf-y', i, 0, 100)}%`, '--d': `${-rnd('dn-leaf-d', i, 0, 3)}s`, '--side': i % 2 ? '100%' : '0%', '--r': `${rnd('dn-leaf-r', i, -40, 40)}deg` } as Vars} />
            ))}
          </div>
        </>
      )}
    </div>
  );
}
