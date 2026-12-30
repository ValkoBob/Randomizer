import { burst, Gauntlet } from '../art/heroes';
import { range, rnd, type Vars } from '../art/kit';
import { Avatar } from './Avatar';
import { cellState } from './cellState';
import type { SceneProps } from './EliminationStage';
import { useCells } from './useCells';

const CELL = { ratio: 1.08, caption: 24, gap: 14, maxW: 142, minCaptionW: 58 };
const FLAKES = 22;

/** Comic panels: the gauntlet snaps its fingers and a hero blows away as dust, until one panel is left. */
export function DustScene(props: SceneProps) {
  const { participants, out, target, winnerId, done } = props;
  const { stageRef, ready, labelled, bodyHeight, cellStyle } = useCells(participants.length, CELL);
  const lastOut = target ? null : out[out.length - 1];

  return (
    <div className="mv-page" ref={stageRef}>
      {ready &&
        participants.map((p, i) => (
          <div key={p.id} className={cellState('mv-panel', p.id, props)} title={p.name} style={cellStyle(i)}>
            {done && winnerId === p.id && (
              <svg className="mv-pow" viewBox="-100 -100 200 200" aria-hidden="true">
                <path d={burst(16, 98, 74)} />
              </svg>
            )}
            <div className="mv-frame" style={{ height: bodyHeight, '--hue': ['#ffd21f', '#38a6ee', '#ff8f4a', '#7bd45a'][i % 4] } as Vars}>
              <Avatar participant={p} className="mv-photo" />
              {lastOut === p.id &&
                range(FLAKES, (k) => (
                  <i
                    key={k}
                    className="mv-flake"
                    style={
                      {
                        left: `${rnd(p.id, k, 4, 92)}%`,
                        top: `${rnd(`${p.id}y`, k, 4, 92)}%`,
                        '--s': rnd(`${p.id}s`, k, 0.5, 1.5).toFixed(2),
                        '--dx': `${rnd(`${p.id}x`, k, 60, 170).toFixed(0)}px`,
                        '--dy': `${rnd(`${p.id}z`, k, -110, 10).toFixed(0)}px`,
                        '--late': rnd(`${p.id}t`, k, 0, 0.3).toFixed(2),
                      } as Vars
                    }
                  />
                ))}
            </div>
            {labelled && <span className="mv-name">{p.name}</span>}
          </div>
        ))}
      {ready && !done && (
        <div key={out.length} className={`mv-hand${target ? ' is-raised' : out.length ? ' is-snap' : ''}`} aria-hidden="true">
          <svg viewBox="-80 -110 160 200">
            {!target && out.length > 0 && <path className="mv-flash" d={burst(10, 46, 22)} transform="translate(-12 -84)" />}
            <Gauntlet />
          </svg>
        </div>
      )}
    </div>
  );
}
