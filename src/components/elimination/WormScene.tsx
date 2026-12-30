import { Maw } from '../art/dune';
import { range, rnd, type Vars } from '../art/kit';
import { Avatar } from './Avatar';
import { cellState } from './cellState';
import type { SceneProps } from './EliminationStage';
import { useCells } from './useCells';

const CELL = { ratio: 1, caption: 24, gap: 16, maxW: 132, minCaptionW: 58 };

/** Walkers on the sand seen from above: the sand sinks, the worm's maw opens underneath and swallows one. */
export function WormScene(props: SceneProps) {
  const { participants, out, target } = props;
  const { stageRef, ready, labelled, bodyHeight, cellStyle } = useCells(participants.length, CELL);
  const lastOut = target ? null : out[out.length - 1];

  return (
    <div className="du-sands" ref={stageRef}>
      <svg className="du-ripples" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
        {range(3, (i) => (
          <path key={i} className="du-ridge" d={`M-2 ${24 + i * 32} Q${20 + i * 8} ${4 + i * 32} ${46 + i * 6} ${20 + i * 32} T102 ${12 + i * 32} V${34 + i * 32} Q60 ${38 + i * 32} ${34 + i * 5} ${28 + i * 32} T-2 ${24 + i * 32}Z`} />
        ))}
        {range(70, (i) => {
          const x = rnd('du-rx', i, 0, 100);
          const y = rnd('du-ry', i, 2, 98);
          const wide = rnd('du-rw', i, 1.6, 4);
          return <path key={i} d={`M${x} ${y} q${wide / 2} -2.4 ${wide} 0 t${wide} 0 t${wide} 0`} />;
        })}
      </svg>
      {ready &&
        participants.map((p, i) => {
          const eaten = lastOut === p.id;
          return (
            <div key={p.id} className={cellState('du-cell', p.id, props)} title={p.name} style={cellStyle(i)}>
              <div className="du-body" style={{ height: bodyHeight, '--lean': `${rnd('du-ln', i, -7, 7).toFixed(1)}deg` } as Vars}>
                <span className="du-pit" />
                {eaten && (
                  <svg className="du-maw" viewBox="-54 -54 108 108" aria-hidden="true">
                    <Maw />
                  </svg>
                )}
                <div className="du-hood">
                  <Avatar participant={p} className="du-photo" />
                </div>
                {eaten &&
                  range(12, (k) => (
                    <i key={k} className="du-spray" style={{ '--a': `${k * 30 + rnd('du-sa', k, -10, 10)}deg`, '--s': `${rnd('du-ss', k, 8, 18).toFixed(0)}px` } as Vars} />
                  ))}
              </div>
              {labelled && <span className="du-name">{p.name}</span>}
            </div>
          );
        })}
      {ready && <span className="du-gust" aria-hidden="true" />}
    </div>
  );
}
