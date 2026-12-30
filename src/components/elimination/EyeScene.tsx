import { useMemo, type CSSProperties } from 'react';
import { aim, fitGrid, seededUnit } from '../../elimination';
import { FireEye } from '../art/rings';
import { Avatar } from './Avatar';
import type { SceneProps } from './EliminationStage';
import { useStageSize } from './useStageSize';

type Vars = CSSProperties & Record<`--${string}`, string | number>;

const CELL = { ratio: 1, caption: 28, gap: 14, maxW: 168, minCaptionW: 62 };

const CLOAKS = [
  ['#5d7045', '#2a381d'],
  ['#6f6a5c', '#35322a'],
  ['#7a5638', '#382414'],
  ['#4d6470', '#212f38'],
];

function Cloak({ tone }: { tone: number }) {
  const [light, dark] = CLOAKS[tone];
  return (
    <svg viewBox="0 0 200 200" className="wanderer-cloak" aria-hidden="true">
      <path d="M100 4 Q156 10 166 74 Q166 104 158 118 Q190 140 196 200 H4 Q10 140 42 118 Q34 104 34 74 Q44 10 100 4 Z" fill={dark} />
      <path d="M100 4 Q44 10 34 74 Q34 104 42 118 Q10 140 4 200 H64 Q70 158 84 146 Q46 128 46 84 Q50 34 100 26 Q150 34 154 84 Q154 128 116 146 Q130 158 136 200 H196 Q190 140 158 118 Q166 104 166 74 Q156 10 100 4 Z" fill={light} />
      <path d="M58 200 Q62 164 82 148 M142 200 Q138 164 118 148 M30 200 Q32 160 52 134 M170 200 Q168 160 148 134" fill="none" stroke="rgba(0,0,0,0.28)" strokeWidth="3" />
      <circle cx="100" cy="86" r="56" fill="#140d08" />
    </svg>
  );
}

const Leaf = () => (
  <svg viewBox="0 0 40 40" className="wanderer-clasp" aria-hidden="true">
    <path d="M20 2 Q38 16 20 38 Q2 16 20 2 Z" fill="#8fbf5a" stroke="#f0e2a0" strokeWidth="2.5" />
    <path d="M20 8 V34 M20 18 L27 13 M20 18 L13 13 M20 26 L27 21 M20 26 L13 21" stroke="#f0e2a0" strokeWidth="1.8" />
  </svg>
);

/** The end of the road: a mountain of fire behind the winner. */
const Volcano = () => (
  <svg viewBox="0 0 600 400" className="doom" aria-hidden="true">
    <defs>
      <radialGradient id="doom-glow" cx="0.5" cy="0.5">
        <stop offset="0" stopColor="#ffe08a" />
        <stop offset="0.3" stopColor="#ff7a1f" stopOpacity="0.75" />
        <stop offset="1" stopColor="#c22a08" stopOpacity="0" />
      </radialGradient>
      <linearGradient id="doom-rock" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#54282a" />
        <stop offset="1" stopColor="#170a0d" />
      </linearGradient>
    </defs>
    <ellipse className="doom-glow" cx="300" cy="190" rx="290" ry="200" fill="url(#doom-glow)" />
    <path d="M10 400 Q150 340 214 214 Q300 244 386 214 Q450 340 590 400 Z" fill="url(#doom-rock)" />
    <path d="M214 214 Q300 190 386 214 Q300 246 214 214 Z" fill="#ffd65c" />
    <path className="doom-lava" d="M250 226 Q236 280 214 312 Q190 350 176 398 M302 232 Q314 290 296 330 Q284 362 296 398 M352 226 Q366 276 392 312 Q418 346 430 398" fill="none" stroke="#ff9a2b" strokeWidth="11" strokeLinecap="round" />
  </svg>
);

/** Wanderers in cloaks hide from a fiery eye. Whoever its beam catches is out; the last one reaches the mountain. */
export function EyeScene({ participants, out, target, winnerId, done }: SceneProps) {
  const [stageRef, stage] = useStageSize();
  const eyeH = Math.max(62, Math.min(124, stage.height * 0.23));
  const { slots, w, h, labelled } = useMemo(() => fitGrid(participants.length, stage.width, stage.height - eyeH, CELL), [participants.length, stage, eyeH]);
  const caption = labelled ? CELL.caption : 0;

  // The beam rests on the last one caught until the eye finds the next.
  const seen = participants.findIndex((p) => p.id === (target ?? out[out.length - 1]));
  const eye = { x: stage.width / 2, y: eyeH * 0.53 };
  const spot = seen >= 0 ? { x: slots[seen].x, y: slots[seen].y + eyeH - caption / 2 } : { x: stage.width * 0.2, y: stage.height * 0.6 };
  const beam = aim(eye, spot);
  const grown = Math.max(1, Math.min(2.2, (stage.height * 0.52) / Math.max(1, h), (stage.width * 0.6) / Math.max(1, w)));

  return (
    <div className="wilds" ref={stageRef}>
      {stage.width > 0 && (
        <>
          <Volcano />
          <div
            className={`gaze ${target ? 'is-locked' : ''}`}
            style={{ left: eye.x, top: eye.y, width: beam.length + w * 0.6, height: w, marginTop: -w / 2, transform: `rotate(${beam.angle}deg)` }}
            aria-hidden="true"
          />
          {participants.map((p, i) => {
            const isOut = out.includes(p.id);
            const isWinner = done && p.id === winnerId;
            const className = ['wanderer', p.id === target && 'is-target', isOut && 'is-out', isWinner && 'is-winner'].filter(Boolean).join(' ');
            const y = slots[i].y + eyeH;
            return (
              <div
                key={p.id}
                className={className}
                title={p.name}
                style={
                  {
                    width: w,
                    height: h,
                    left: slots[i].x - w / 2,
                    top: y - h / 2,
                    '--to-x': `${stage.width / 2 - slots[i].x}px`,
                    '--to-y': `${stage.height * 0.42 - y}px`,
                    '--grown': grown,
                    '--lag': `${(-seededUnit(p.id, 11) * 3).toFixed(2)}s`,
                  } as Vars
                }
              >
                <div className="wanderer-body" style={{ height: h - caption }}>
                  <Cloak tone={Math.floor(seededUnit(p.id, 12) * CLOAKS.length)} />
                  <Avatar participant={p} className="wanderer-face" />
                  <Leaf />
                </div>
                {labelled && <span className="wanderer-name">{p.name}</span>}
              </div>
            );
          })}
          <div className="eye" style={{ height: eyeH, '--look': Math.cos((beam.angle * Math.PI) / 180).toFixed(2) } as Vars} aria-hidden="true">
            <FireEye />
          </div>
        </>
      )}
    </div>
  );
}
