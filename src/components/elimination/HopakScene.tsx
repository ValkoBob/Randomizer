import { useEffect, useMemo, type CSSProperties } from 'react';
import { fitGrid, seededUnit } from '../../elimination';
import { Cossack } from '../ShuffleFx';
import { Avatar } from './Avatar';
import type { SceneProps } from './EliminationStage';
import { useStageSize } from './useStageSize';

type Vars = CSSProperties & Record<`--${string}`, string | number>;

/** The dancer is 120×200 and leaves room at the sides for the arms. */
const CELL = { ratio: 0.78 * (200 / 120), caption: 32, gap: 12, maxW: 150, minCaptionW: 88 };

/** Length of one dance cycle in themes.css (`--beat`): the dancers' phases are spread over it. */
const BEAT_S = 2.4;
/** The tired dancer's dance slows down in these steps, ~120 ms apart. */
const TIRED_RATES = [0.75, 0.5, 0.32];

/** Hopak till you drop: the dancers wear out one by one; the last one still dancing wins. */
export function HopakScene({ participants, out, target, winnerId, done }: SceneProps) {
  const [floorRef, stage] = useStageSize();
  const { slots, w, h, labelled } = useMemo(() => fitGrid(participants.length, stage.width, stage.height, CELL), [participants.length, stage]);

  // Running out of steam: slow the dance down from wherever it is. Swapping to another
  // CSS animation would snap the limbs into a new pose; changing the playback rate doesn't.
  useEffect(() => {
    if (!target) return;
    const svg = floorRef.current?.querySelector('.hopak-dancer.is-target .dancer-svg');
    if (!svg || typeof svg.getAnimations !== 'function') return;
    const animations = svg.getAnimations({ subtree: true });
    const timers = TIRED_RATES.map((rate, i) =>
      window.setTimeout(() => animations.forEach((a) => a.updatePlaybackRate(rate)), i * 120),
    );
    return () => timers.forEach((t) => window.clearTimeout(t));
  }, [target, floorRef]);

  return (
    <div ref={floorRef} className="hopak-floor">
      {stage.width > 0 && participants.map((p, i) => {
        const fallen = out.includes(p.id);
        const className = ['hopak-dancer', fallen && 'is-fallen', p.id === target && 'is-target', done && p.id === winnerId && 'is-winner']
          .filter(Boolean)
          .join(' ');
        const style = {
          width: w,
          height: h,
          left: slots[i].x - w / 2,
          top: slots[i].y - h / 2,
          '--lag': `${(-seededUnit(p.id, 9) * BEAT_S).toFixed(2)}s`,
          // Which side they collapse to
          '--dir': seededUnit(p.id, 10) < 0.5 ? -1 : 1,
        } as Vars;
        return (
          <div key={p.id} className={className} title={p.name} style={style}>
            <div className="hopak-figure">
              <div className="hopak-performer" aria-hidden="true">
                <Cossack />
              </div>
              {p.id === target && <span className="hopak-sweat" aria-hidden="true">💦</span>}
              {fallen && <span className="hopak-dizzy" aria-hidden="true">💫</span>}
            </div>
            {labelled ? (
              <div className="hopak-name">
                <Avatar participant={p} className="hopak-avatar" />
                <span>{p.name}</span>
              </div>
            ) : (
              <Avatar participant={p} className="hopak-badge" />
            )}
          </div>
        );
      })}
    </div>
  );
}
