import { BeastMedal, Sword } from '../art/hunter';
import type { Vars } from '../art/kit';
import { Avatar } from './Avatar';
import { cellState } from './cellState';
import type { SceneProps } from './EliminationStage';
import { useCells } from './useCells';

const CELL = { ratio: 1.3, caption: 0, gap: 16, maxW: 140, minCaptionW: 58 };

/** A village notice board: a silver blade slices the contracts in two, and the last one gets the wax seal. */
export function NoticeScene(props: SceneProps) {
  const { participants, target, winnerId, done } = props;
  const { stageRef, ready, labelled, bodyHeight, cellStyle } = useCells(participants.length, CELL);

  return (
    <div className="wt-board" ref={stageRef}>
      {ready &&
        participants.map((p, i) => {
          const sheet = (
            <>
              <Avatar participant={p} className="wt-photo" />
              {labelled ? <span className="wt-name">{p.name}</span> : <span className="wt-lines" />}
            </>
          );
          return (
            <div key={p.id} className={cellState('wt-notice', p.id, props)} title={p.name} style={cellStyle(i)}>
              <div className="wt-sheet" style={{ height: bodyHeight, '--tilt': `${((i * 5) % 7) - 3}deg` } as Vars}>
                <span className="wt-scrap" />
                <div className="wt-half is-top">{sheet}</div>
                <div className="wt-half is-bottom" aria-hidden="true">
                  {sheet}
                </div>
                <span className="wt-nail" />
                {target === p.id && (
                  <span className="wt-strike" aria-hidden="true">
                    <svg viewBox="-40 -156 80 226">
                      <Sword silver />
                    </svg>
                    <b />
                  </span>
                )}
                {done && winnerId === p.id && (
                  <svg className="wt-seal" viewBox="-52 -52 104 104" aria-hidden="true">
                    <BeastMedal />
                  </svg>
                )}
              </div>
            </div>
          );
        })}
    </div>
  );
}
