import { describe, expect, it } from 'vitest';
import { buildScanSchedule, pickWinner, randomInt, shuffle, shufflePass } from './random';

describe('randomInt', () => {
  it('stays within [0, n) and hits every value', () => {
    const seen = new Set<number>();
    for (let i = 0; i < 2000; i++) {
      const v = randomInt(7);
      expect(v).toBeGreaterThanOrEqual(0);
      expect(v).toBeLessThan(7);
      seen.add(v);
    }
    expect(seen.size).toBe(7);
  });

  it('rejects invalid n', () => {
    expect(() => randomInt(0)).toThrow(RangeError);
    expect(() => randomInt(1.5)).toThrow(RangeError);
  });
});

describe('shuffle and riffle', () => {
  const items = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h'];

  it('shuffle returns a permutation without mutating the input', () => {
    const copy = [...items];
    const result = shuffle(items);
    expect(items).toEqual(copy);
    expect([...result].sort()).toEqual(copy);
  });

  it('a shuffle pass keeps every card', () => {
    for (const isLast of [false, true]) {
      const { left, next } = shufflePass(items, isLast);
      expect([...next].sort()).toEqual(items);
      expect(left.length).toBeGreaterThan(0);
      expect(left.length).toBeLessThan(items.length);
    }
  });

  // Riffles alone left the first card on top far too often (13% instead of 5% for 20 cards).
  it.each([8, 20])('three passes put any of %i cards first equally often', (n) => {
    const runs = 20000;
    const deck = Array.from({ length: n }, (_, i) => i);
    const first = new Array<number>(n).fill(0);
    for (let run = 0; run < runs; run++) {
      let current = deck;
      for (let pass = 0; pass < 3; pass++) current = shufflePass(current, pass === 2).next;
      first[current[0]]++;
    }
    for (const count of first) expect(Math.abs(count / runs - 1 / n)).toBeLessThan(0.02);
  });
});

describe('pickWinner', () => {
  const tally = (ids: string[], last: string | null, runs = 20000) => {
    const wins = new Map(ids.map((id) => [id, 0]));
    for (let i = 0; i < runs; i++) {
      const winner = pickWinner(ids, last);
      wins.set(winner, (wins.get(winner) ?? 0) + 1);
    }
    return ids.map((id) => (wins.get(id) ?? 0) / runs);
  };

  it('gives everyone the same chance', () => {
    for (const share of tally(['a', 'b', 'c', 'd', 'e'], null)) expect(Math.abs(share - 0.2)).toBeLessThan(0.02);
  });

  it('skips the last winner from three participants on, evenly among the rest', () => {
    const [a, b, c] = tally(['a', 'b', 'c'], 'a');
    expect(a).toBe(0);
    expect(Math.abs(b - 0.5)).toBeLessThan(0.02);
    expect(Math.abs(c - 0.5)).toBeLessThan(0.02);
  });

  it('lets the last winner win again when only two play, or the result would be known', () => {
    const [a] = tally(['a', 'b'], 'a');
    expect(Math.abs(a - 0.5)).toBeLessThan(0.02);
  });

  it('ignores a last winner who is not in this round', () => {
    for (const share of tally(['a', 'b', 'c', 'd'], 'gone')) expect(Math.abs(share - 0.25)).toBeLessThan(0.02);
  });
});

describe('buildScanSchedule', () => {
  it('ends on the winner after full laps', () => {
    for (let winner = 0; winner < 8; winner++) {
      const steps = buildScanSchedule(8, winner);
      expect(steps.at(-1)?.pos).toBe(winner);
      expect(steps.length).toBe(2 * 8 + winner + 1);
    }
  });

  it('can start from any card and still ends on the winner', () => {
    for (let start = 0; start < 5; start++) {
      for (let winner = 0; winner < 5; winner++) {
        const steps = buildScanSchedule(5, winner, start);
        expect(steps[0].pos).toBe(start);
        expect(steps.at(-1)?.pos).toBe(winner);
        expect(steps.length).toBeGreaterThan(3 * 5);
      }
    }
  });

  it('slows down: delays never decrease', () => {
    const steps = buildScanSchedule(5, 3);
    for (let i = 1; i < steps.length; i++) {
      expect(steps[i].delay).toBeGreaterThanOrEqual(steps[i - 1].delay);
    }
  });

  it('is empty when there are no cards', () => {
    expect(buildScanSchedule(0, 0)).toEqual([]);
  });
});
