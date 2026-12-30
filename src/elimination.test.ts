import { describe, expect, it } from 'vitest';
import {
  aim, ELIMINATION_FINALE_MS, ELIMINATION_INTRO_MS, eliminationStepMs, fitGrid, gobletLayout,
  plankLayout, RACE_FINISH, raceLanes, raceProgress, seededUnit, treeLayout,
} from './elimination';

describe('eliminationStepMs', () => {
  it('includes the entrance and finale in the 11 s budget', () => {
    expect(eliminationStepMs(7)).toBe(1100);
    expect(eliminationStepMs(1)).toBe(1600);
    for (const losers of [5, 7, 10, 30, 60, 200]) {
      const duration = ELIMINATION_INTRO_MS + losers * eliminationStepMs(losers) + ELIMINATION_FINALE_MS;
      expect(duration).toBeCloseTo(11000);
    }
    expect(eliminationStepMs(0)).toBe(0);
  });
});

describe('seededUnit', () => {
  it('is stable and within [0, 1)', () => {
    expect(seededUnit('Олена', 3)).toBe(seededUnit('Олена', 3));
    expect(seededUnit('Олена', 3)).not.toBe(seededUnit('Олена', 4));
    for (let step = 0; step < 50; step++) {
      const v = seededUnit(`p:${step}`, step);
      expect(v).toBeGreaterThanOrEqual(0);
      expect(v).toBeLessThan(1);
    }
  });
});

describe('treeLayout', () => {
  it.each([1, 2, 5, 8, 13, 30, 60])('hangs exactly %i ornaments inside the tree', (n) => {
    const { slots, size } = treeLayout(n);
    expect(slots).toHaveLength(n);
    expect(size).toBeGreaterThan(0);
    for (const { x, y } of slots) {
      expect(x).toBeGreaterThan(5);
      expect(x).toBeLessThan(95);
      expect(y).toBeGreaterThan(10);
      expect(y).toBeLessThan(80);
    }
  });

  it('does not let neighbouring balls overlap', () => {
    for (const n of [6, 12, 25, 40]) {
      const { slots, size } = treeLayout(n);
      // size is % of width; y is % of height (360 vs 300 wide), so compare in viewBox units.
      const pts = slots.map((s) => [s.x * 3, s.y * 3.6]);
      const d = size * 3;
      for (let i = 0; i < pts.length; i++) {
        for (let j = i + 1; j < pts.length; j++) {
          expect(Math.hypot(pts[i][0] - pts[j][0], pts[i][1] - pts[j][1])).toBeGreaterThanOrEqual(d * 0.99);
        }
      }
    }
  });

  it('is empty for nobody', () => {
    expect(treeLayout(0).slots).toEqual([]);
  });
});

describe('raceProgress', () => {
  it('starts everyone on the line and moves the field forward', () => {
    expect(raceProgress('a', 0, 5, false, false)).toBe(raceProgress('b', 0, 5, false, false));
    expect(raceProgress('a', 4, 5, false, false)).toBeGreaterThan(raceProgress('a', 1, 5, false, false));
  });

  it('keeps everyone before the line until the winner crosses it', () => {
    for (let step = 0; step <= 9; step++) {
      expect(raceProgress(`h${step}`, step, 9, false, false)).toBeLessThan(RACE_FINISH);
    }
    expect(raceProgress('w', 9, 9, true, true)).toBeGreaterThan(RACE_FINISH);
  });

  it('never sends an active horse backwards, including large fields', () => {
    for (const total of [2, 14, 58, 118, 398]) {
      for (let horse = 0; horse < 60; horse++) {
        let previous = raceProgress(`horse:${horse}`, 0, total, false, false);
        for (let tick = 1; tick <= total; tick++) {
          const current = raceProgress(`horse:${horse}`, tick, total, false, false);
          expect(current).toBeGreaterThan(previous);
          expect(current).toBeLessThan(RACE_FINISH);
          previous = current;
        }
      }
    }
  });

  it('clamps progress and never lets an eliminated horse cross the finish', () => {
    expect(raceProgress('a', -5, 10, false, false)).toBe(4);
    expect(raceProgress('a', 20, 10, false, false)).toBe(76);
    expect(raceProgress('a', 0, 0, false, false)).toBe(4);
    expect(raceProgress('a', 10, 10, true, false)).toBeLessThan(RACE_FINISH);
  });
});

describe('gobletLayout', () => {
  const stages = [
    [960, 540],
    [343, 480],
  ];
  const cases = stages.flatMap(([w, h]) => [1, 2, 3, 8, 13, 30, 60].map((n) => [n, w, h]));

  it.each(cases)('floats %i notes around the goblet on a %i×%i stage without overlaps', (n, width, height) => {
    const { slots, w, h, cup } = gobletLayout(n, width, height);
    expect(slots).toHaveLength(n);
    slots.forEach((a, i) => {
      expect(a.x - w / 2).toBeGreaterThanOrEqual(-0.01);
      expect(a.x + w / 2).toBeLessThanOrEqual(width + 0.01);
      expect(a.y - h / 2).toBeGreaterThanOrEqual(-0.01);
      expect(a.y + h / 2).toBeLessThanOrEqual(height + 0.01);
      const besideCup = Math.abs(a.x - width / 2) >= (w + cup.w) / 2 - 0.01;
      const aboveCup = a.y + h / 2 <= height - cup.h + 0.01;
      expect(besideCup || aboveCup).toBe(true);
      for (const b of slots.slice(i + 1)) {
        expect(Math.abs(a.x - b.x) >= w - 0.01 || Math.abs(a.y - b.y) >= h - 0.01).toBe(true);
      }
    });
  });

  it('keeps names readable for a usual group, on a phone too', () => {
    expect(gobletLayout(12, 960, 540).labelled).toBe(true);
    expect(gobletLayout(8, 343, 480).labelled).toBe(true);
  });

  it('gives every participant a slot even in a huge group', () => {
    expect(gobletLayout(500, 343, 480).slots).toHaveLength(500);
    expect(gobletLayout(0, 343, 480).slots).toEqual([]);
  });
});

const STAGES = [
  [960, 540],
  [343, 480],
] as const;
const CROWDS = [1, 2, 8, 13, 30, 60];

describe('fitGrid', () => {
  const cell = { ratio: 1.2, caption: 26, gap: 12, maxW: 170, minCaptionW: 56 };

  it.each(STAGES)('fits everyone on a %i×%i stage without overlaps', (width, height) => {
    for (const n of CROWDS) {
      const { slots, w, h } = fitGrid(n, width, height, cell);
      expect(slots).toHaveLength(n);
      expect(w).toBeGreaterThan(20);
      expect(w).toBeLessThanOrEqual(cell.maxW);
      for (const { x, y } of slots) {
        expect(x - w / 2).toBeGreaterThanOrEqual(-0.01);
        expect(x + w / 2).toBeLessThanOrEqual(width + 0.01);
        expect(y - h / 2).toBeGreaterThanOrEqual(-0.01);
        expect(y + h / 2).toBeLessThanOrEqual(height + 0.01);
      }
      for (let i = 0; i < n; i++) {
        for (let j = i + 1; j < n; j++) {
          const apart = Math.abs(slots[i].x - slots[j].x) >= w || Math.abs(slots[i].y - slots[j].y) >= h;
          expect(apart).toBe(true);
        }
      }
    }
  });

  it('shows the names while there is room for them', () => {
    expect(fitGrid(8, 960, 540, cell).labelled).toBe(true);
    expect(fitGrid(8, 343, 480, cell).labelled).toBe(true);
    expect(fitGrid(60, 343, 480, cell).labelled).toBe(false);
  });

  it('puts a small group side by side in full rows', () => {
    expect(fitGrid(2, 960, 540, cell).cols).toBe(2);
    expect(fitGrid(8, 960, 540, cell).cols).toBe(4);
  });

  it('survives an unmeasured stage', () => {
    expect(fitGrid(8, 0, 0, cell).slots).toHaveLength(8);
    expect(fitGrid(0, 960, 540, cell).slots).toEqual([]);
  });
});

describe('raceLanes', () => {
  it.each(STAGES)('fits every lane on a %i×%i track', (width, height) => {
    for (const n of CROWDS) {
      const { cols, rows, laneH, horseH } = raceLanes(n, width, height);
      expect(cols * rows).toBeGreaterThanOrEqual(n);
      expect(rows * laneH).toBeLessThanOrEqual(height);
      expect(laneH).toBeGreaterThanOrEqual(16);
      expect(horseH).toBeLessThanOrEqual(laneH);
    }
  });

  it('keeps a small race in one column', () => {
    expect(raceLanes(8, 960, 500).cols).toBe(1);
    expect(raceLanes(8, 343, 420).cols).toBe(1);
  });
});

describe('aim', () => {
  it('measures the distance to the target', () => {
    expect(aim({ x: 10, y: 20 }, { x: 40, y: 60 }).length).toBeCloseTo(50);
  });

  it.each([
    [{ x: 5, y: 0 }, 0],
    [{ x: 0, y: 5 }, 90],
    [{ x: -5, y: 5 }, 135],
    [{ x: 5, y: -5 }, -45],
  ])('turns towards %o', (target, angle) => {
    expect(aim({ x: 0, y: 0 }, target).angle).toBeCloseTo(angle);
  });
});

describe('plankLayout', () => {
  const inside = (x: number, y: number, w: number, h: number, width: number, height: number) =>
    x - w / 2 >= -0.5 && x + w / 2 <= width + 0.5 && y - h / 2 >= -0.5 && y + h / 2 <= height + 0.5;

  it.each([
    [2, 940, 480],
    [8, 940, 480],
    [40, 940, 480],
    [8, 340, 440],
    [40, 340, 440],
  ])('keeps %i sailors on the deck and off the sea (%ix%i)', (n, width, height) => {
    const { slots, w, h, deckH, tip, walkerW } = plankLayout(n, width, height);
    expect(slots).toHaveLength(n);
    for (const { x, y } of slots) expect(inside(x, y, w, h, width, deckH)).toBe(true);
    // The walker stands on the tip of the plank, below the deck and inside the stage.
    expect(tip.y - walkerW).toBeGreaterThanOrEqual(deckH - 1);
    expect(tip.x + walkerW / 2).toBeLessThanOrEqual(width);
    expect(tip.y).toBeLessThan(height);
  });

  it('copes with an unmeasured stage', () => {
    expect(plankLayout(3, 0, 0).slots).toHaveLength(3);
  });
});
