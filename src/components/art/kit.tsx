import type { CSSProperties, ReactNode } from 'react';
import { seededUnit } from '../../elimination';

export type Vars = CSSProperties & Record<`--${string}`, string | number>;

/** Every backdrop is drawn on this canvas; its bottom edge stays at the bottom of the screen. */
export const WIDTH = 1600;
export const HEIGHT = 900;

/** A "random" number that is the same on every render. */
export const rnd = (key: string, i: number, from: number, to: number) => from + seededUnit(key, i) * (to - from);

export const range = <T,>(n: number, map: (i: number) => T) => Array.from({ length: n }, (_, i) => map(i));

/** `focus`: which side of the picture a tall phone screen shows. */
export function Scenery({ focus = 'center', children }: { focus?: 'left' | 'center' | 'right'; children: ReactNode }) {
  return (
    <svg className={`scenery is-${focus}`} viewBox={`0 0 ${WIDTH} ${HEIGHT}`} preserveAspectRatio="xMidYMax slice">
      {children}
    </svg>
  );
}

export function CardBackSvg({ children }: { children: ReactNode }) {
  return (
    <svg className="card-back-art" viewBox="0 0 300 400" preserveAspectRatio="xMidYMid slice">
      {children}
    </svg>
  );
}

/** Draws the same corner ornament in all four corners of a card back. */
export function Corners({ d, inset = 28 }: { d: string; inset?: number }) {
  return (
    <>
      <path d={d} transform={`translate(${inset} ${inset})`} />
      <path d={d} transform={`translate(${300 - inset} ${inset}) scale(-1 1)`} />
      <path d={d} transform={`translate(${inset} ${400 - inset}) scale(1 -1)`} />
      <path d={d} transform={`translate(${300 - inset} ${400 - inset}) scale(-1 -1)`} />
    </>
  );
}

type Limb = { d: string; w: number };

/** A bare tree grown branch by branch, so that no two look alike. */
export function growTree(seed: string, x: number, y: number, length: number, width: number, depth: number, lean = 0): Limb[] {
  const limbs: Limb[] = [];
  let n = 0;
  const grow = (x0: number, y0: number, angle: number, len: number, w: number, level: number) => {
    const i = n++;
    const bend = rnd(`${seed}-bend`, i, -0.28, 0.28);
    const x1 = x0 + Math.sin(angle) * len;
    const y1 = y0 - Math.cos(angle) * len;
    const mx = (x0 + x1) / 2 + Math.cos(angle) * len * bend;
    const my = (y0 + y1) / 2 + Math.sin(angle) * len * bend;
    limbs.push({ d: `M${x0.toFixed(1)} ${y0.toFixed(1)} Q${mx.toFixed(1)} ${my.toFixed(1)} ${x1.toFixed(1)} ${y1.toFixed(1)}`, w });
    if (level <= 0) return;
    const forks = rnd(`${seed}-forks`, i, 0, 1) > 0.65 ? 3 : 2;
    for (let k = 0; k < forks; k++) {
      const side = forks === 3 ? k - 1 : k * 2 - 1;
      const next = angle + side * rnd(`${seed}-a${k}`, i, 0.28, 0.72) + rnd(`${seed}-j${k}`, i, -0.12, 0.12);
      grow(x1, y1, next, len * rnd(`${seed}-l${k}`, i, 0.62, 0.84), w * 0.64, level - 1);
    }
  };
  grow(x, y, lean, length, width, depth);
  return limbs;
}

export function BareTree({ limbs, stroke }: { limbs: Limb[]; stroke: string }) {
  return (
    <g fill="none" stroke={stroke} strokeLinecap="round">
      {limbs.map(({ d, w }, i) => (
        <path key={i} d={d} strokeWidth={Math.max(0.8, w).toFixed(1)} />
      ))}
    </g>
  );
}
