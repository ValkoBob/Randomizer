import { useMemo, type CSSProperties } from 'react';
import { aim, fitGrid } from '../../elimination';
import { Avatar } from './Avatar';
import type { SceneProps } from './EliminationStage';
import { useStageSize } from './useStageSize';

type Vars = CSSProperties & Record<`--${string}`, string | number>;

const CELL = { ratio: 1, caption: 28, gap: 18, maxW: 150, minCaptionW: 62 };

/** Idle beams criss-crossing the corridor: height on the left wall → height on the right one. */
const NET = [
  [0.08, 0.34],
  [0.3, 0.06],
  [0.42, 0.72],
  [0.66, 0.4],
  [0.74, 0.95],
  [0.96, 0.7],
];

const VaultDoor = () => (
  <svg viewBox="0 0 400 400" className="vault-door" aria-hidden="true">
    <defs>
      <radialGradient id="vault-gold">
        <stop offset="0" stopColor="#fffbe0" />
        <stop offset="0.45" stopColor="#ffd56b" />
        <stop offset="1" stopColor="#8a5a12" />
      </radialGradient>
      <linearGradient id="vault-steel" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#d5e0e0" />
        <stop offset="0.4" stopColor="#6f8588" />
        <stop offset="0.6" stopColor="#a9babb" />
        <stop offset="1" stopColor="#36484c" />
      </linearGradient>
    </defs>
    <circle cx="200" cy="200" r="194" fill="#0b1a1e" />
    <circle cx="200" cy="200" r="184" fill="url(#vault-steel)" />
    {Array.from({ length: 24 }, (_, i) => (
      <circle key={i} cx="200" cy="28" r="6" fill="#26373b" transform={`rotate(${i * 15} 200 200)`} />
    ))}
    <circle cx="200" cy="200" r="154" fill="url(#vault-gold)" />
    <g className="vault-rays" stroke="#fff6cf" strokeWidth="10" opacity="0.45">
      {Array.from({ length: 16 }, (_, i) => (
        <path key={i} d="M200 110 V52" transform={`rotate(${i * 22.5} 200 200)`} />
      ))}
    </g>
    {[-1, 1].map((side) => (
      <g key={side} className={`vault-leaf ${side < 0 ? 'is-left' : 'is-right'}`}>
        <path d={side < 0 ? 'M200 46 A154 154 0 0 0 200 354 Z' : 'M200 46 A154 154 0 0 1 200 354 Z'} fill="url(#vault-steel)" stroke="#26373b" strokeWidth="4" />
        <path d={side < 0 ? 'M200 126 A74 74 0 0 0 200 274' : 'M200 126 A74 74 0 0 1 200 274'} fill="#4e6468" stroke="#d3a54c" strokeWidth="6" />
        <path d={side < 0 ? 'M200 200 H92 M200 200 L124 124 M200 200 L124 276' : 'M200 200 H308 M200 200 L276 124 M200 200 L276 276'} stroke="#26373b" strokeWidth="9" strokeLinecap="round" />
      </g>
    ))}
  </svg>
);

const Cage = () => (
  <svg viewBox="0 0 100 100" className="spy-cage" preserveAspectRatio="none" aria-hidden="true">
    <path d="M10 2 V98 M26 2 V98 M42 2 V98 M58 2 V98 M74 2 V98 M90 2 V98" stroke="#93a5a8" strokeWidth="4.5" />
    <path d="M2 6 H98 M2 94 H98" stroke="#5c7074" strokeWidth="8" />
  </svg>
);

/** Agents sneak through a laser corridor. A beam gives one away, the alarm goes off, the cage drops; the last one opens the vault. */
export function LaserScene({ participants, out, target, winnerId, done }: SceneProps) {
  const [stageRef, stage] = useStageSize();
  // Walls with emitters take a strip on both sides.
  const wall = Math.max(14, Math.min(34, stage.width * 0.035));
  const { slots, w, h, labelled } = useMemo(
    () => fitGrid(participants.length, Math.max(0, stage.width - wall * 2 - 12), stage.height - 24, CELL),
    [participants.length, stage, wall],
  );
  const caption = labelled ? CELL.caption : 0;
  const place = (i: number) => ({ x: slots[i].x + wall + 6, y: slots[i].y + 12 });

  const seen = participants.findIndex((p) => p.id === target);
  let shots: { x: number; y: number; angle: number; length: number }[] = [];
  if (seen >= 0) {
    const spot = { x: place(seen).x, y: place(seen).y - caption / 2 };
    // One beam from each wall meets on the agent.
    shots = [
      { x: wall, y: stage.height * (seen % 2 ? 0.12 : 0.88) },
      { x: stage.width - wall, y: stage.height * (seen % 2 ? 0.88 : 0.12) },
    ].map((from) => ({ ...from, ...aim(from, spot) }));
  }
  const net = NET.map(([left, right]) => {
    const from = { x: wall, y: left * stage.height };
    return { ...from, ...aim(from, { x: stage.width - wall, y: right * stage.height }) };
  });
  const grown = Math.max(1, Math.min(2, (stage.height * 0.46) / Math.max(1, h), (stage.width * 0.55) / Math.max(1, w)));

  return (
    <div className={`corridor ${target ? 'is-alarm' : ''}`} ref={stageRef} style={{ '--wall': `${wall}px` } as Vars}>
      {stage.width > 0 && (
        <>
          <VaultDoor />
          {net.map((beam, i) => (
            <i
              key={i}
              className="laser is-idle"
              style={{ left: beam.x, top: beam.y, width: beam.length, transform: `rotate(${beam.angle}deg)`, '--d': `${-i * 0.7}s` } as Vars}
              aria-hidden="true"
            />
          ))}
          {participants.map((p, i) => {
            const isOut = out.includes(p.id);
            const isWinner = done && p.id === winnerId;
            const className = ['spy', p.id === target && 'is-target', isOut && 'is-out', isWinner && 'is-winner'].filter(Boolean).join(' ');
            const { x, y } = place(i);
            return (
              <div
                key={p.id}
                className={className}
                title={p.name}
                style={
                  {
                    width: w,
                    height: h,
                    left: x - w / 2,
                    top: y - h / 2,
                    '--to-x': `${stage.width / 2 - x}px`,
                    '--to-y': `${stage.height / 2 - y + (caption * grown) / 2}px`,
                    '--grown': grown,
                  } as Vars
                }
              >
                <div className="spy-frame" style={{ height: h - caption }}>
                  <Avatar participant={p} className="spy-photo" />
                  <Cage />
                </div>
                {labelled && <span className="spy-name">{p.name}</span>}
              </div>
            );
          })}
          {shots.map((beam, i) => (
            <i key={`${target}-${i}`} className="laser is-shot" style={{ left: beam.x, top: beam.y, width: beam.length, transform: `rotate(${beam.angle}deg)` }} aria-hidden="true" />
          ))}
          <span className="corridor-alarm" aria-hidden="true" />
        </>
      )}
    </div>
  );
}
