import { fork, IronHand } from '../art/doom';
import { range, rnd, type Vars } from '../art/kit';
import { Avatar } from './Avatar';
import { cellState } from './cellState';
import type { SceneProps } from './EliminationStage';
import { useCells } from './useCells';

const CELL = { ratio: 1, caption: 24, gap: 16, maxW: 136, minCaptionW: 58 };
/** Jagged seam every world breaks along; both halves share it so they fit together. */
const SEAM = [56, 40, 60, 42, 58, 44];
const seam = SEAM.map((x, i) => `${x}% ${(i * 100) / (SEAM.length - 1)}%`);
const LEFT = `polygon(-20% 0%, ${seam.join(', ')}, -20% 100%)`;
const RIGHT = `polygon(120% 0%, ${seam.join(', ')}, 120% 100%)`;

/** Little worlds with people inside: green lightning splits them one by one, a single world survives. */
export function WorldsScene(props: SceneProps) {
  const { participants, out, target, done } = props;
  const { stageRef, stage, ready, slots, w, h, labelled, bodyHeight, cellStyle } = useCells(participants.length, CELL);
  const lastOut = target ? null : out[out.length - 1];
  const struckIndex = participants.findIndex((p) => p.id === (target ?? lastOut));
  const struck = struckIndex < 0 ? null : slots[struckIndex];

  return (
    <div className="dm-void" ref={stageRef}>
      {range(46, (i) => (
        <i key={i} className="dm-star" style={{ left: `${rnd('dm-vx', i, 1, 99)}%`, top: `${rnd('dm-vy', i, 2, 98)}%`, '--s': `${rnd('dm-vs', i, 1, 3.4).toFixed(1)}px` } as Vars} />
      ))}
      {ready &&
        participants.map((p, i) => (
          <div key={p.id} className={cellState('dm-cell', p.id, props)} title={p.name} style={cellStyle(i)}>
            <div className="dm-body" style={{ height: bodyHeight, '--sea': ['#2d7fb8', '#a5442e', '#5b4bb0', '#1f8f7a'][i % 4] } as Vars}>
              <span className="dm-ringed" />
              {[LEFT, RIGHT].map((clip, half) => (
                <div key={half} className={`dm-half${half ? ' is-right' : ''}`} style={{ '--clip': clip } as Vars}>
                  <div className="dm-globe">
                    <Avatar participant={p} className="dm-photo" />
                    <span className="dm-shine" />
                  </div>
                </div>
              ))}
              {lastOut === p.id && <span className="dm-burst" />}
            </div>
            {labelled && <span className="dm-name">{p.name}</span>}
          </div>
        ))}
      {ready && struck && !done && lastOut && (
        <svg key={out.length} className="dm-flash" width={stage.width} height={stage.height} aria-hidden="true">
          <g transform={`translate(${stage.width - w * 0.4} ${stage.height - 70})`}>
            <path d={fork(`dm-hit${out.length}`, struck.x - stage.width + w * 0.4, struck.y - stage.height + 70 - (h - bodyHeight) / 2, 9)} />
          </g>
        </svg>
      )}
      {ready && !done && (
        <div className={`dm-hand${target ? ' is-raised' : ''}`} aria-hidden="true">
          <svg viewBox="-76 -134 152 194">
            <IronHand />
          </svg>
        </div>
      )}
    </div>
  );
}
