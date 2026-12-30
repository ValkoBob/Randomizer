import { useMemo, type CSSProperties } from 'react';
import { GOBLET_VIEWBOX, gobletLayout, seededUnit } from '../../elimination';
import { Avatar } from './Avatar';
import type { SceneProps } from './EliminationStage';
import { useStageSize } from './useStageSize';

type Vars = CSSProperties & Record<`--${string}`, string | number>;

/** Cup, stem and foot in one outline. */
const BODY =
  'M38 146 Q40 160 100 161 Q160 160 162 146 Q164 206 120 226 Q112 230 111 238 Q126 243 111 249 Q110 262 116 268 Q148 274 152 287 Q100 297 48 287 Q52 274 84 268 Q90 262 89 249 Q74 243 89 238 Q88 230 80 226 Q36 206 38 146 Z';

/** Font size that keeps the longest word of the name on one line of the note, px. */
function nameSize(name: string, note: { w: number; h: number }) {
  const longest = Math.max(1, ...name.split(/\s+/).map((word) => word.length));
  return Math.max(9, Math.min(note.h * 0.29, (note.w * 0.52) / (longest * 0.6)));
}

const EMBERS = [
  { x: 82, d: 0 },
  { x: 96, d: 0.7 },
  { x: 110, d: 1.3 },
  { x: 120, d: 0.35 },
  { x: 90, d: 1.7 },
  { x: 104, d: 2.1 },
];

/** Three tongues, one inside another; the colours come from CSS (blue at rest, red when a note burns). */
function Flame({ className }: { className: string }) {
  return (
    <g className={`flame ${className}`}>
      <path className="flame-outer" d="M58 146 Q36 116 58 84 Q62 100 72 100 Q64 60 98 14 Q96 48 116 62 Q126 72 124 92 Q136 88 136 70 Q160 108 142 146 Q100 160 58 146 Z" />
      <path className="flame-mid" d="M68 147 Q54 122 72 98 Q76 110 84 108 Q80 76 100 44 Q100 70 114 82 Q124 94 119 108 Q128 106 129 96 Q142 124 132 147 Q100 156 68 147 Z" />
      <path className="flame-inner" d="M80 148 Q70 128 86 110 Q90 118 95 112 Q94 94 102 78 Q104 98 114 108 Q124 126 119 148 Q100 154 80 148 Z" />
    </g>
  );
}

function Goblet({ burnt }: { burnt: number }) {
  return (
    <svg viewBox={`0 0 ${GOBLET_VIEWBOX.width} ${GOBLET_VIEWBOX.height}`} className="goblet-svg" aria-hidden="true">
      <defs>
        <linearGradient id="goblet-metal" x1="0" x2="1">
          <stop offset="0" stopColor="#2a2230" />
          <stop offset="0.18" stopColor="#8d7a63" />
          <stop offset="0.34" stopColor="#e6d3a8" />
          <stop offset="0.52" stopColor="#9b8259" />
          <stop offset="0.8" stopColor="#4a3a35" />
          <stop offset="1" stopColor="#1d1826" />
        </linearGradient>
        <linearGradient id="goblet-shade" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#5fc0ff" stopOpacity="0.55" />
          <stop offset="0.3" stopColor="#2a62c8" stopOpacity="0.12" />
          <stop offset="1" stopColor="#0a0716" stopOpacity="0.55" />
        </linearGradient>
        <linearGradient id="goblet-stone" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#6c6a86" />
          <stop offset="1" stopColor="#25233c" />
        </linearGradient>
        <radialGradient id="goblet-halo">
          <stop offset="0" stopColor="#6cc4ff" stopOpacity="0.55" />
          <stop offset="0.5" stopColor="#2f7dff" stopOpacity="0.18" />
          <stop offset="1" stopColor="#2f7dff" stopOpacity="0" />
        </radialGradient>
      </defs>

      <ellipse className="goblet-halo" cx="100" cy="100" rx="100" ry="100" fill="url(#goblet-halo)" />

      {/* Pedestal */}
      <path d="M26 296 H174 L182 320 H18 Z" fill="url(#goblet-stone)" />
      <path d="M34 286 H166 L174 298 H26 Z" fill="#8a88a6" />
      <path d="M60 298 L56 320 M112 298 L114 320 M150 298 L156 320" stroke="#1d1b30" strokeWidth="1.4" opacity="0.6" />

      {/* Far edge of the rim, behind the flame */}
      <ellipse cx="100" cy="146" rx="62" ry="13" fill="#241a24" stroke="#b79c6b" strokeWidth="3" />
      <ellipse cx="100" cy="147" rx="52" ry="8" fill="#bfe8ff" opacity="0.85" />
      <Flame className="flame-idle" />
      {burnt > 0 && <Flame key={burnt} className="flame-flare" />}
      <g className="goblet-embers">
        {EMBERS.map(({ x, d }, i) => (
          <circle key={i} cx={x} cy="120" r={i % 2 ? 1.6 : 2.3} style={{ animationDelay: `${-d}s` }} />
        ))}
      </g>

      {/* Cup, stem and foot */}
      <path d={BODY} fill="url(#goblet-metal)" />
      {/* Carving: arches around the cup, beads and leaves */}
      <g fill="none" stroke="#33262a" strokeWidth="1.8" opacity="0.75">
        <path d="M41 172 Q100 189 159 172 M46 188 Q100 205 154 188" />
        <path d="M56 194 Q58 212 80 222 M76 199 Q78 216 92 226 M100 201 V228 M124 199 Q122 216 108 226 M144 194 Q142 212 120 222" />
        <path d="M54 283 Q100 291 146 283 M88 268 Q100 272 112 268" />
      </g>
      <g fill="#f3e2b4" opacity="0.8">
        {[50, 64, 80, 100, 120, 136, 150].map((x) => (
          <circle key={x} cx={x} cy={182.5 + 6 * (1 - ((x - 100) / 55) ** 2)} r="2.1" />
        ))}
      </g>
      <g stroke="#f3e2b4" strokeWidth="1.2">
        <path d="M100 206 L107 214 L100 222 L93 214 Z" fill="#4fb4ff" />
        <circle cx="100" cy="243.5" r="5" fill="#8f1d2c" />
      </g>
      <path d={BODY} fill="url(#goblet-shade)" />
      <path d="M38 146 Q40 160 100 161 Q160 160 162 146" fill="none" stroke="#ffe9b8" strokeWidth="3.4" strokeLinecap="round" />
    </svg>
  );
}

/** Notes with names float around the goblet; the flame takes them one by one and gives the last one back. */
export function GobletScene({ participants, out, target, winnerId, done }: SceneProps) {
  const [stageRef, stage] = useStageSize();
  const { slots, w, h, labelled, cup } = useMemo(() => gobletLayout(participants.length, stage.width, stage.height), [participants.length, stage]);
  const flame = { x: stage.width / 2, y: stage.height - cup.h * (1 - GOBLET_VIEWBOX.flameY / GOBLET_VIEWBOX.height) };
  const outSet = new Set(out);
  // The returned note is always large enough to read.
  const big = { w: Math.min(240, stage.width * 0.66), h: Math.min(240, stage.width * 0.66) * 0.4 };

  return (
    <div className="goblet-stage" ref={stageRef}>
      <div className="goblet" style={{ width: cup.w, height: cup.h }}>
        <Goblet burnt={out.length} />
      </div>
      {stage.width > 0 &&
        participants.map((p, i) => {
          const isOut = outSet.has(p.id);
          const isWinner = done && p.id === winnerId;
          const slot = slots[i];
          const size = isWinner ? big : { w, h };
          const className = ['note', p.id === target && 'is-target', isOut && 'is-burnt', isWinner && 'is-winner', !labelled && !isWinner && 'is-compact']
            .filter(Boolean)
            .join(' ');
          return (
            <div
              key={p.id}
              className={className}
              title={p.name}
              style={
                {
                  width: size.w,
                  height: size.h,
                  left: slot.x - size.w / 2,
                  top: slot.y - size.h / 2,
                  '--dx': `${flame.x - slot.x}px`,
                  '--dy': `${flame.y - slot.y}px`,
                  '--up': `${Math.max(big.h * 0.6, flame.y - cup.h * 0.42) - slot.y}px`,
                  '--from': w / big.w,
                  '--tilt': `${((seededUnit(p.id) - 0.5) * 6).toFixed(1)}deg`,
                  '--lag': `${(-seededUnit(p.id, 1) * 4).toFixed(2)}s`,
                } as Vars
              }
            >
              <div className="note-paper">
                <Avatar participant={p} className="note-seal" />
                {(labelled || isWinner) && <span className="note-name" style={{ fontSize: nameSize(p.name, size) }}>{p.name}</span>}
              </div>
            </div>
          );
        })}
    </div>
  );
}
