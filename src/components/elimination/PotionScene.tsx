import { Potion, ThreeMoons } from '../art/coven';
import { range, rnd, type Vars } from '../art/kit';
import { Avatar } from './Avatar';
import { cellState } from './cellState';
import type { SceneProps } from './EliminationStage';
import { useCells } from './useCells';

const CELL = { ratio: 1.12, caption: 24, gap: 16, maxW: 155, minCaptionW: 58 };
const COLOURS = ['#4fc7a4', '#ff6a9a', '#6a9aff', '#ffb03c', '#b06ae0'];

/** The attic: potions fly at ornate mirrors one by one, coloured fire takes each, and one stays under the spell of protection. */
export function PotionScene(props: SceneProps) {
  const { participants, out, target } = props;
  const { stageRef, ready, labelled, bodyHeight, cellStyle } = useCells(participants.length, CELL);
  const lastOut = target ? null : out[out.length - 1];

  return (
    <div className="ch-attic" ref={stageRef}>
      <svg className="ch-rosette" viewBox="-52 -52 104 104" aria-hidden="true">
        <ThreeMoons />
      </svg>
      {ready &&
        participants.map((p, i) => {
          const colour = COLOURS[i % COLOURS.length];
          return (
            <div key={p.id} className={cellState('ch-spot', p.id, props)} title={p.name} style={{ ...cellStyle(i), '--potion': colour } as Vars}>
              <div className="ch-body" style={{ height: bodyHeight }}>
                <span className="ch-halo">
                  <svg viewBox="-52 -52 104 104" aria-hidden="true">
                    <ThreeMoons />
                  </svg>
                </span>
                <svg className="ch-ash" viewBox="0 0 100 112" aria-hidden="true">
                  <path d="M12 106 Q24 88 38 92 Q48 78 60 90 Q78 88 88 106Z" fill="#4a3a52" />
                  <path d="M26 106 Q38 94 50 98 Q62 92 74 106Z" fill="#776480" />
                  <path className="ch-steam" d="M44 84 q-10 -12 0 -24 t0 -24 M58 86 q10 -12 0 -24 t0 -24" fill="none" stroke="var(--potion)" strokeWidth="4" strokeLinecap="round" opacity="0.7" />
                </svg>
                <div className="ch-mirror">
                  <svg viewBox="0 0 100 112" aria-hidden="true">
                    <path d="M50 0 L57 9 H43Z M50 112 L58 101 H42Z M0 54 L9 46 V62Z M100 54 L91 46 V62Z" fill="#ffe09a" />
                    <ellipse cx="50" cy="55" rx="44" ry="49" fill="#d9a04a" />
                    <ellipse cx="50" cy="55" rx="44" ry="49" fill="none" stroke="#8a5420" strokeWidth="2" />
                    <ellipse cx="50" cy="55" rx="40.5" ry="45.5" fill="none" stroke="#ffe9b8" strokeWidth="3" strokeDasharray="1 6" strokeLinecap="round" />
                  </svg>
                  <Avatar participant={p} className="ch-photo" />
                </div>
                {target === p.id && (
                  <svg className="ch-potion" viewBox="-40 -58 80 104" aria-hidden="true">
                    <Potion colour={colour} />
                  </svg>
                )}
                {lastOut === p.id && (
                  <span className="ch-burst" aria-hidden="true">
                    {range(5, (j) => (
                      <b key={j} style={{ '--x': `${(j - 2) * 19}%`, '--s': 1 - Math.abs(j - 2) * 0.18 } as Vars} />
                    ))}
                    {range(10, (j) => (
                      <i
                        key={j}
                        style={
                          {
                            '--x': `calc(var(--size) * ${rnd(p.id, j, -0.9, 0.9)})`,
                            '--y': `calc(var(--size) * ${rnd(p.id, j + 10, -0.9, 0.4)})`,
                            '--r': `${rnd(p.id, j + 20, -300, 300)}deg`,
                          } as Vars
                        }
                      />
                    ))}
                  </span>
                )}
              </div>
              {labelled && <span className="ch-name">{p.name}</span>}
            </div>
          );
        })}
    </div>
  );
}
