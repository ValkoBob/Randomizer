const UINT32_RANGE = 2 ** 32;

/** Uniform random integer in [0, n) from crypto, without modulo bias. */
export function randomInt(n: number): number {
  if (!Number.isInteger(n) || n <= 0) throw new RangeError(`randomInt: invalid n=${n}`);
  const limit = UINT32_RANGE - (UINT32_RANGE % n);
  const buf = new Uint32Array(1);
  let value: number;
  do {
    crypto.getRandomValues(buf);
    value = buf[0];
  } while (value >= limit);
  return value % n;
}

/** Fisher–Yates shuffle, returns a new array. */
export function shuffle<T>(items: readonly T[]): T[] {
  const result = [...items];
  for (let i = result.length - 1; i > 0; i--) {
    const j = randomInt(i + 1);
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

/** Where to cut the deck for a riffle: near the middle, ±2 cards. */
export function riffleCut(n: number): number {
  if (n < 2) return n;
  const cut = Math.floor(n / 2) + randomInt(5) - 2;
  return Math.min(n - 1, Math.max(1, cut));
}

/** Interleave two halves like a real riffle (Gilbert–Shannon–Reeds model). */
export function interleave<T>(left: readonly T[], right: readonly T[]): T[] {
  const result: T[] = [];
  let l = 0;
  let r = 0;
  while (l < left.length || r < right.length) {
    const leftRemaining = left.length - l;
    const rightRemaining = right.length - r;
    if (randomInt(leftRemaining + rightRemaining) < leftRemaining) result.push(left[l++]);
    else result.push(right[r++]);
  }
  return result;
}

/**
 * One visible pass over the deck: the half that slides left and the order after merging.
 * A few riffles alone keep the top card on top too often, so the last pass is a full
 * Fisher–Yates shuffle; the cards are face down, it looks the same.
 */
export function shufflePass<T>(deck: readonly T[], isLast: boolean): { left: T[]; next: T[] } {
  const cut = riffleCut(deck.length);
  const left = deck.slice(0, cut);
  return { left, next: isLast ? shuffle(deck) : interleave(left, deck.slice(cut)) };
}

/** With fewer participants, skipping the last winner would make the result known in advance. */
const MIN_FOR_NO_REPEAT = 3;

/** Uniformly random winner; `lastWinnerId`, if given and in the round, is skipped. */
export function pickWinner(ids: readonly string[], lastWinnerId: string | null = null): string {
  const candidates = ids.length >= MIN_FOR_NO_REPEAT ? ids.filter((id) => id !== lastWinnerId) : ids;
  return candidates[randomInt(candidates.length)];
}

export type ScanStep = { pos: number; delay: number };

/**
 * Steps for the highlight running over the cards: a few full laps that slow down
 * and stop exactly on `winnerPos`. It begins on the card at `start`. `delay` is how long the highlight stays on the step.
 */
export function buildScanSchedule(count: number, winnerPos: number, start = 0, minDelay = 60, maxDelay = 520): ScanStep[] {
  if (count <= 0) return [];
  const laps = count <= 6 ? 3 : count <= 15 ? 2 : 1;
  const total = laps * count + ((winnerPos - start + count) % count) + 1;
  const steps: ScanStep[] = [];
  for (let k = 0; k < total; k++) {
    const t = total === 1 ? 1 : k / (total - 1);
    steps.push({ pos: (start + k) % count, delay: Math.round(minDelay + (maxDelay - minDelay) * t ** 3) });
  }
  return steps;
}
