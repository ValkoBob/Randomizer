import { range, rnd, type Vars } from '../art/kit';
import { ShurikenShape } from '../art/ninja';
import { Avatar } from './Avatar';
import { cellState } from './cellState';
import type { SceneProps } from './EliminationStage';
import { useCells } from './useCells';

const CELL = { ratio: 1.22, caption: 24, gap: 14, maxW: 150, minCaptionW: 58 };

/** Shadow clones: a star hits one after another, each turns into smoke and a log, and only the real ninja stays. */
export function CloneScene(props: SceneProps) {
  const { participants, out, target } = props;
  const { stageRef, ready, labelled, bodyHeight, cellStyle } = useCells(participants.length, CELL);
  const lastOut = target ? null : out[out.length - 1];

  return (
    <div className="nj-dojo" ref={stageRef}>
      <div className="nj-dojo-sun" aria-hidden="true" />
      {ready &&
        participants.map((p, i) => (
          <div key={p.id} className={cellState('nj-clone', p.id, props)} title={p.name} style={cellStyle(i)}>
            <div className="nj-clone-body" style={{ height: bodyHeight }}>
              <span className="nj-aura" />
              <svg className="nj-log" viewBox="0 0 100 122" aria-hidden="true">
                <path d="M26 34 V108 Q50 122 74 108 V34Z" fill="#8a5a2f" />
                <path d="M36 44 V104 M50 48 V110 M63 44 V92" stroke="#5f3a1a" strokeWidth="4" strokeLinecap="round" />
                <ellipse cx="50" cy="34" rx="24" ry="11" fill="#dcb074" />
                <path d="M38 34 a12 5 0 1 0 24 0 a12 5 0 1 0 -24 0 M46 34 a4 2 0 1 0 8 0" fill="none" stroke="#8a5a2f" strokeWidth="2.5" />
                <path d="M74 62 L88 50 L91 58 L74 74Z" fill="#7a4d26" />
              </svg>
              <svg className="nj-figure" viewBox="0 0 100 122" aria-hidden="true">
                <path className="nj-knot" d="M84 24 Q100 22 99 40 L92 34 M84 26 Q96 36 90 52 L85 42" fill="#24407c" />
                <path d="M14 122 Q14 82 38 78 H62 Q86 82 86 122Z" fill="#f07a24" />
                <path d="M34 80 L50 104 L66 80Z" fill="#22335e" />
                <path d="M14 122 Q14 98 24 88 L30 122Z M86 122 Q86 98 76 88 L70 122Z" fill="#22335e" />
              </svg>
              <Avatar participant={p} className="nj-clone-photo" />
              <svg className="nj-band" viewBox="0 0 100 122" aria-hidden="true">
                <path d="M13 26 Q50 2 87 26 L84 13 Q50 -12 16 13Z" fill="#24407c" />
                <path d="M32 15 Q50 6 68 15 L66 4 Q50 -5 34 4Z" fill="#d5dde6" stroke="#5c6b7c" strokeWidth="1.6" />
              </svg>
              {target === p.id && (
                <svg className="nj-hit" viewBox="-54 -54 108 108" aria-hidden="true">
                  <ShurikenShape />
                </svg>
              )}
              {lastOut === p.id && (
                <span className="nj-poof" aria-hidden="true">
                  {range(9, (j) => (
                    <i
                      key={j}
                      style={
                        {
                          '--x': `calc(var(--size) * ${rnd(p.id, j, -0.62, 0.62)})`,
                          '--y': `calc(var(--size) * ${rnd(p.id, j + 9, -0.6, 0.5)})`,
                          '--s': rnd(p.id, j + 18, 0.7, 1.25),
                        } as Vars
                      }
                    />
                  ))}
                </span>
              )}
            </div>
            {labelled && <span className="nj-clone-name">{p.name}</span>}
          </div>
        ))}
    </div>
  );
}
