/** Pure helpers for the elimination scenes: timings and layouts that always fit the stage. */

export const ELIMINATION_INTRO_MS = 1400;
export const ELIMINATION_FINALE_MS = 1900;
export const ELIMINATION_BUDGET_MS = 11000 - ELIMINATION_INTRO_MS - ELIMINATION_FINALE_MS;

/** At most ~11 s including the entrance/finale; small groups finish sooner. */
export function eliminationStepMs(losers: number): number {
  if (losers <= 0) return 0;
  return Math.min(1600, ELIMINATION_BUDGET_MS / losers);
}

/** Stable pseudo-random number in [0, 1) for a key and a step: same inputs, same jitter on every render. */
export function seededUnit(key: string, step = 0): number {
  let h = 2166136261;
  for (const ch of `${key}#${step}`) {
    h ^= ch.codePointAt(0) ?? 0;
    h = Math.imul(h, 16777619);
  }
  // mulberry32 finaliser
  h = Math.imul(h ^ (h >>> 15), h | 1);
  h ^= h + Math.imul(h ^ (h >>> 7), h | 61);
  return ((h ^ (h >>> 14)) >>> 0) / 4294967296;
}

/** Direction (deg, clockwise from "right") and distance (px) from one point of the stage to another. */
export function aim(from: { x: number; y: number }, to: { x: number; y: number }): { angle: number; length: number } {
  const dx = to.x - from.x;
  const dy = to.y - from.y;
  return { angle: (Math.atan2(dy, dx) * 180) / Math.PI, length: Math.hypot(dx, dy) };
}

/* ───────── Сітка ───────── */

export type GridCell = {
  /** Height of the picture relative to its width. */
  ratio: number;
  /** Height of the name under the picture, px. */
  caption: number;
  gap: number;
  maxW: number;
  /** Below this width a name would be unreadable, so its place goes to the pictures. */
  minCaptionW: number;
};

export type GridLayout = {
  cols: number;
  /** Size of one cell, px; `h` includes the caption. */
  w: number;
  h: number;
  labelled: boolean;
  /** Centres of the cells, px; an incomplete last row is centred. */
  slots: { x: number; y: number }[];
};

function widestCell(n: number, width: number, height: number, { ratio, gap, maxW }: GridCell, caption: number) {
  let best = { cols: 1, rows: Math.max(1, n), w: 0 };
  for (let cols = 1; cols <= Math.max(1, n); cols++) {
    const rows = Math.ceil(n / cols);
    const byWidth = (width - gap * (cols - 1)) / cols;
    const byHeight = ((height - gap * (rows - 1)) / rows - caption) / ratio;
    const w = Math.min(maxW, byWidth, byHeight);
    // Equally large cells: take the arrangement with fewer rows.
    if (w > best.w + 0.01 || (Math.abs(w - best.w) <= 0.01 && rows < best.rows)) best = { cols, rows, w };
  }
  return best;
}

/** The largest equal cells that fit `n` participants into the stage without scrolling. */
export function fitGrid(n: number, width: number, height: number, cell: GridCell): GridLayout {
  const withNames = widestCell(n, width, height, cell, cell.caption);
  const labelled = withNames.w >= cell.minCaptionW;
  const { cols, w } = labelled ? withNames : widestCell(n, width, height, cell, 0);
  const h = w * cell.ratio + (labelled ? cell.caption : 0);
  const rows = Math.ceil(n / cols);
  const top = (height - rows * h - (rows - 1) * cell.gap) / 2;
  const slots = Array.from({ length: Math.max(0, n) }, (_, i) => {
    const row = Math.floor(i / cols);
    const inRow = Math.min(cols, n - row * cols);
    return {
      x: width / 2 + ((i % cols) - (inRow - 1) / 2) * (w + cell.gap),
      y: top + h / 2 + row * (h + cell.gap),
    };
  });
  return { cols, w, h, labelled, slots };
}

/* ───────── Ялинка ───────── */

/** The tree drawing's viewBox; slots and the floor are given in % of it. */
export const TREE_VIEWBOX = { width: 300, height: 360 };
const TREE_TOP_Y = 64;
const TREE_BOTTOM_Y = 272;
export const TREE_FLOOR_Y = 352;

/** Half-width of the branches at height y (viewBox units), a bit inside the outline. */
function treeHalfWidth(y: number): number {
  return 18 + ((y - TREE_TOP_Y) / (TREE_BOTTOM_Y - TREE_TOP_Y)) * 104;
}

export type TreeSlot = { x: number; y: number };
export type TreeLayout = { slots: TreeSlot[]; size: number };

/** Split `n` into parts proportional to `weights`, at least 1 each (largest remainder). */
function apportion(n: number, weights: number[]): number[] {
  const rest = n - weights.length;
  const sum = weights.reduce((a, b) => a + b, 0);
  const exact = weights.map((w) => (rest * w) / sum);
  const counts = exact.map((e) => 1 + Math.floor(e));
  let left = n - counts.reduce((a, b) => a + b, 0);
  const byRemainder = exact.map((e, i) => [e - Math.floor(e), i] as const).sort((a, b) => b[0] - a[0]);
  for (const [, i] of byRemainder) {
    if (left-- <= 0) break;
    counts[i]++;
  }
  return counts;
}

/**
 * Where to hang `n` ornaments: rows from the top of the tree down, wider rows get more.
 * x, y are the ornament centres and `size` its diameter, all in % of the tree's width/height.
 */
export function treeLayout(n: number): TreeLayout {
  if (n <= 0) return { slots: [], size: 0 };
  const rows = Math.max(1, Math.min(n, Math.round(Math.sqrt(2 * n))));
  const ys = Array.from({ length: rows }, (_, k) =>
    rows === 1 ? (TREE_TOP_Y + TREE_BOTTOM_Y) * 0.6 : TREE_TOP_Y + ((TREE_BOTTOM_Y - TREE_TOP_Y) * k) / (rows - 1),
  );
  const counts = apportion(n, ys.map(treeHalfWidth));

  const slots: TreeSlot[] = [];
  let minSpacing = Infinity;
  ys.forEach((y, row) => {
    const span = treeHalfWidth(y) * 1.7;
    const spacing = span / counts[row];
    // A lone ball has no neighbours in its row: it may stick out of the narrow top a little.
    minSpacing = Math.min(minSpacing, counts[row] === 1 ? span + 20 : spacing);
    // Every other row is nudged sideways so the balls don't line up in columns.
    const nudge = row % 2 ? spacing * 0.12 : -spacing * 0.12;
    for (let i = 0; i < counts[row]; i++) {
      const x = counts[row] === 1 ? TREE_VIEWBOX.width / 2 : TREE_VIEWBOX.width / 2 - span / 2 + spacing * (i + 0.5) + nudge;
      slots.push({ x: (x / TREE_VIEWBOX.width) * 100, y: (y / TREE_VIEWBOX.height) * 100 });
    }
  });

  const rowGap = rows === 1 ? Infinity : (TREE_BOTTOM_Y - TREE_TOP_Y) / (rows - 1);
  const diameter = Math.min(44, minSpacing * 0.82, rowGap * 0.78);
  return { slots, size: (diameter / TREE_VIEWBOX.width) * 100 };
}

/* ───────── Скачки ───────── */

const RACE_START = 4;
const RACE_LAST_STRETCH = 76;
export const RACE_FINISH = 90;

/**
 * Horse position (% of the track) after `step` of `total` knock-outs.
 * Everyone moves forward together, jostling a little; the winner crosses the line at the end.
 */
export function raceProgress(id: string, step: number, total: number, finished: boolean, isWinner: boolean): number {
  // Reach the end of the strip, leaving room for the SVG's muzzle to cross on narrow tracks.
  if (finished && isWinner) return 100;
  const t = total <= 0 ? 0 : Math.max(0, Math.min(1, step / total));
  // A smooth, individual pace: its derivative stays positive, even with hundreds of ticks.
  // Independent random jitter at each tick used to make horses run backwards.
  const pace = t + (seededUnit(id, 6) - 0.5) * 0.16 * Math.sin(Math.PI * t);
  return RACE_START + (RACE_LAST_STRETCH - RACE_START) * pace;
}

/** A lane lower than this is hard to follow, so the track splits into columns. */
const COMFORTABLE_LANE = 34;

/** Splits the track into as few columns as keep every horse visible without scrolling. */
export function raceLanes(n: number, width: number, height: number): { cols: number; rows: number; laneH: number; horseH: number } {
  const options = [1, 2, 3, 4].map((cols) => {
    const rows = Math.max(1, Math.ceil(n / cols));
    const laneH = Math.min(76, Math.floor(height / rows));
    // A horse is wider than it is tall and still needs a track to run along.
    return { cols, rows, laneH, horseH: Math.min(laneH * 0.88, (width / cols) * 0.16) };
  });
  return options.find((o) => o.horseH >= COMFORTABLE_LANE * 0.88) ?? options.reduce((a, b) => (b.horseH > a.horseH ? b : a));
}

/* ───────── Келих ───────── */

/** The goblet drawing's viewBox, flame included; the names fly into the flame. */
export const GOBLET_VIEWBOX = { width: 200, height: 320, flameY: 96 };

export type GobletLayout = {
  /** Centres of the floating notes, in px of the stage. */
  slots: { x: number; y: number }[];
  /** Size of one note, px. */
  w: number;
  h: number;
  /** Wide notes with a name; otherwise there is only room for the seal with initials. */
  labelled: boolean;
  cup: { w: number; h: number };
};

type NoteRun = { x: number; y: number; length: number; capacity: number };

const range = (from: number, to: number, step: number) =>
  Array.from({ length: Math.floor((from - to) / step) + 1 }, (_, i) => from - i * step);

/** From the most readable to the tiniest. */
const NOTE_SIZES = [
  ...range(172, 104, 4).map((w) => ({ w, h: Math.round(w * 0.4), gap: 14, labelled: true })),
  ...range(64, 6, 2).map((w) => ({ w, h: w, gap: Math.min(10, w * 0.25), labelled: false })),
];

/** Horizontal runs of free space: full-width rows above the flame, two halves beside the goblet. */
function noteRuns(width: number, height: number, cup: { w: number; h: number }, note: (typeof NOTE_SIZES)[number]): NoteRun[] {
  const { w, h, gap } = note;
  const run = (x: number, y: number, length: number): NoteRun => ({ x, y, length, capacity: Math.max(0, Math.floor((length + gap) / (w + gap))) });
  const above: NoteRun[] = [];
  const beside: NoteRun[] = [];
  const side = (width - cup.w) / 2 - gap;
  for (let top = 0; top + h <= height; top += h + gap) {
    const y = top + h / 2;
    if (top + h + gap <= height - cup.h) above.unshift(run(0, y, width));
    else beside.push(run(0, y, side), run(width - side, y, side));
  }
  // Closest to the flame first: a small group gathers around it.
  return [...beside.slice(0, 2), ...above, ...beside.slice(2)].filter((r) => r.capacity > 0);
}

const capacityOf = (runs: NoteRun[]) => runs.reduce((sum, r) => sum + r.capacity, 0);

/** Where to float `n` notes around the goblet so that they are as large as the stage allows. */
export function gobletLayout(n: number, width: number, height: number): GobletLayout {
  const cupHeight = Math.min(height * 0.74, width * 0.7);
  const cup = { w: (cupHeight * GOBLET_VIEWBOX.width) / GOBLET_VIEWBOX.height, h: cupHeight };
  const note = NOTE_SIZES.find((size) => capacityOf(noteRuns(width, height, cup, size)) >= n) ?? NOTE_SIZES[NOTE_SIZES.length - 1];
  const all = noteRuns(width, height, cup, note);

  // Take only as many runs as leave some air, then fill them evenly.
  const runs: NoteRun[] = [];
  for (const run of all) {
    if (capacityOf(runs) >= n * 1.5) break;
    runs.push(run);
  }
  const counts = runs.map(() => 0);
  const filled = (i: number) => (counts[i] >= runs[i].capacity ? Infinity : (counts[i] + 0.5) / runs[i].capacity);
  for (let k = 0; k < Math.min(n, capacityOf(runs)); k++) {
    let best = 0;
    for (let i = 1; i < runs.length; i++) if (filled(i) < filled(best)) best = i;
    counts[best]++;
  }

  const free = runs.flatMap(({ x, y, length }, i) => Array.from({ length: counts[i] }, (_, k) => ({ x: x + (length * (k + 0.5)) / counts[i], y })));
  // Past the physical limit the notes start to share places instead of disappearing.
  const slots = Array.from({ length: Math.max(0, n) }, (_, i) => free[i % free.length] ?? { x: width / 2, y: height / 2 });
  return { slots, w: note.w, h: note.h, labelled: note.labelled, cup };
}

/* ───────── Піратська дошка ───────── */

export type PlankLayout = {
  /** Sailors' centres on the deck, px from the stage corner. */
  slots: { x: number; y: number }[];
  w: number;
  h: number;
  labelled: boolean;
  /** The deck fills the top of the stage down to here; the ship's side and the sea are below. */
  deckH: number;
  /** Where the walker's feet are at the end of the plank. */
  tip: { x: number; y: number };
  walkerW: number;
};

/** The crew on deck, and the plank over the sea underneath it. */
export function plankLayout(n: number, width: number, height: number): PlankLayout {
  const deckH = height * 0.64;
  const pad = Math.min(14, height * 0.03);
  const grid = fitGrid(n, Math.max(0, width - 2 * pad), Math.max(0, deckH - 2 * pad), {
    ratio: 1, caption: 20, gap: 8, maxW: 120, minCaptionW: 56,
  });
  const walkerW = Math.min(grid.w, (height - deckH) * 0.42);
  return {
    slots: grid.slots.map(({ x, y }) => ({ x: x + pad, y: y + pad })),
    w: grid.w,
    h: grid.h,
    labelled: grid.labelled,
    deckH,
    tip: { x: width * 0.7, y: deckH + (height - deckH) * 0.5 },
    walkerW,
  };
}
