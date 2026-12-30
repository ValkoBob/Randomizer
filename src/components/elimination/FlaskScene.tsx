import { range, rnd, type Vars } from '../art/kit';
import { Avatar } from './Avatar';
import { cellState } from './cellState';
import type { SceneProps } from './EliminationStage';
import { useCells } from './useCells';

const CELL = { ratio: 1.35, caption: 24, gap: 12, maxW: 150, minCaptionW: 58 };

/** A row of flasks on burners: they boil over and burst until a single one yields a crystal. */
export function FlaskScene(props: SceneProps) {
  const { participants, out, target } = props;
  const { stageRef, ready, labelled, bodyHeight, cellStyle } = useCells(participants.length, CELL);
  const lastOut = target ? null : out[out.length - 1];

  return (
    <div className="bb-lab" ref={stageRef}>
      {ready &&
        participants.map((p, i) => (
          <div key={p.id} className={cellState('bb-flask', p.id, props)} title={p.name} style={cellStyle(i)}>
            <div className="bb-flask-body" style={{ height: bodyHeight }}>
              <span className="bb-flame" />
              <Avatar participant={p} className="bb-flask-photo" />
              <svg className="bb-glass" viewBox="0 0 100 135" aria-hidden="true">
                <g className="bb-whole">
                  <path className="bb-liquid-fill" d="M8 84 q11 -6 22 0 t21 0 t21 0 t20 0 A42 42 0 0 1 8 84Z" />
                  <path d="M34 3 H66 M39 4 V36 A44 44 0 1 0 61 36 V4" />
                  <path className="bb-shine" d="M17 66 Q20 50 32 44" />
                </g>
                <path className="bb-broken" d="M9 88 L18 78 L25 92 L36 80 L46 95 L57 82 L66 94 L77 80 L84 90 L91 82 A43 43 0 0 1 9 88Z" />
                <g className="bb-crystals">
                  <path d="M20 112 L14 84 L25 66 L35 86 L36 118Z M64 118 L64 88 L76 70 L86 88 L80 110Z" fill="#59c4ea" />
                  <path d="M20 112 L14 84 L25 66 L25 114Z M64 118 L64 88 L76 70 L74 114Z" fill="#c6f1ff" />
                </g>
                <path className="bb-stand" d="M26 121 H74 M32 121 L24 134 M68 121 L76 134" />
              </svg>
              {lastOut === p.id && (
                <span className="bb-burst" aria-hidden="true">
                  {range(9, (j) => (
                    <i
                      key={j}
                      style={
                        {
                          '--turn': `${j * 40 + rnd(p.id, j, -14, 14)}deg`,
                          '--far': `calc(var(--size) * ${rnd(p.id, j + 9, 0.6, 1.05)})`,
                        } as Vars
                      }
                    />
                  ))}
                </span>
              )}
            </div>
            {labelled && <span className="bb-flask-name">{p.name}</span>}
          </div>
        ))}
    </div>
  );
}
