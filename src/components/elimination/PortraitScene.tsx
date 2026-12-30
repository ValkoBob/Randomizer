import type { Vars } from '../art/kit';
import { Avatar } from './Avatar';
import { cellState } from './cellState';
import type { SceneProps } from './EliminationStage';
import { useCells } from './useCells';

const CELL = { ratio: 1.24, caption: 0, gap: 16, maxW: 150, minCaptionW: 64 };

/** A lone hand walking on its fingers. */
function LoneHand() {
  return (
    <svg viewBox="0 0 120 90">
      <path d="M8 18 L32 10 L40 44 L14 48Z" fill="#cfc4bd" />
      <path d="M8 18 L14 48" stroke="#8d2f3c" strokeWidth="5" />
      <g className="we-fingers is-odd" stroke="#cfc4bd" strokeWidth="13" strokeLinecap="round" strokeLinejoin="round" fill="none">
        <path d="M56 36 L62 62 L58 82" />
        <path d="M84 32 L98 54 L98 80" />
      </g>
      <path d="M26 12 Q56 0 84 16 Q98 28 90 42 Q66 56 32 48Z" fill="#e3d9d2" />
      <g className="we-fingers" stroke="#e3d9d2" strokeWidth="13" strokeLinecap="round" strokeLinejoin="round" fill="none">
        <path d="M70 38 L80 62 L78 83" />
        <path d="M88 26 L110 44 L113 72" />
        <path d="M44 42 L40 62 L30 76" />
      </g>
      <path d="M44 14 L58 42 M46 24 L56 19 M50 32 L60 27 M54 40 L64 35" stroke="#6b5560" strokeWidth="2.6" strokeLinecap="round" />
    </svg>
  );
}

/** Family portraits on a dark wall: the hand knocks them off their nails until one is left. */
export function PortraitScene(props: SceneProps) {
  const { participants, out, target, done } = props;
  const { stageRef, stage, ready, slots, w, h, labelled, bodyHeight, cellStyle } = useCells(participants.length, CELL);
  const at = participants.findIndex((p) => p.id === (target ?? out[out.length - 1]));
  const hand = Math.max(44, Math.min(96, w * 0.72));
  // Between the falls the hand rests on the nail; before the first one it waits at the edge of the wall.
  const spot = at < 0 ? { x: -hand, y: stage.height * 0.4 } : { x: slots[at].x - w * 0.12, y: slots[at].y - h / 2 - hand * 0.32 };

  return (
    <div className="we-wall" ref={stageRef}>
      {ready &&
        participants.map((p, i) => (
          <div key={p.id} className={cellState('we-place', p.id, props)} title={p.name} style={cellStyle(i)}>
            <span className="we-ghost" />
            <div className="we-portrait" style={{ height: bodyHeight, '--tilt': `${(i % 3) - 1}deg` } as Vars}>
              <svg className="we-wire" viewBox="0 0 100 20" preserveAspectRatio="none" aria-hidden="true">
                <path d="M16 20 L50 3 L84 20" fill="none" stroke="#b8b4c4" strokeWidth="1.6" />
                <circle cx="50" cy="3" r="3" fill="#efeaf8" />
              </svg>
              <div className="we-frame">
                <Avatar participant={p} className="we-face" />
                <svg className="we-crack" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
                  <path d="M46 38 L20 6 M46 38 L4 52 M46 38 L30 98 M46 38 L72 94 M46 38 L98 58 M46 38 L78 4 M28 16 L62 18 M16 48 L36 78 M66 82 L80 52" fill="none" stroke="#fff" strokeWidth="1.8" vectorEffect="non-scaling-stroke" />
                </svg>
              </div>
              {labelled && <span className="we-plate">{p.name}</span>}
            </div>
          </div>
        ))}
      {ready && !done && (
        <div className={`we-hand${target ? ' is-walking' : ' is-tapping'}`} style={{ width: hand, left: spot.x - hand / 2, top: spot.y - hand * 0.2 }} aria-hidden="true">
          <LoneHand />
        </div>
      )}
    </div>
  );
}
