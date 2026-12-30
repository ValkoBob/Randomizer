# Fair Random and Wizard Theme Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Stages 1–2 of the spec: an even visible shuffle, «Не двічі поспіль», and the Harry Potter theme as a style sample.

**Architecture:** Randomness stays in pure functions in `src/random.ts`; `Table` only calls them. A theme gets drawn art through one registry (`ThemeArt.tsx`), so later themes add a file and a line. The goblet scene is a new `EliminationKind` placed by a pure layout function.

**Tech Stack:** React 18, TypeScript, motion, vitest, plain CSS and inline SVG.

**Spec:** `docs/superpowers/specs/2026-12-30-fair-random-and-film-themes-design.md`

## Global Constraints

- No new dependencies; no logos, stills, actors' faces or film fonts.
- Interface copy in Ukrainian; fonts must contain і, ї, є, ґ.
- «Не двічі поспіль» is on by default and applies from 3 participants in the round.
- Leave changes uncommitted until the user asks.

## Review Focus

1. Last winner is not in the current pool (other mode, removed, excluded): everyone keeps an equal chance.
2. Two participants: the last winner can still win, otherwise the result is predictable.
3. 40–60 participants or a phone-sized stage: every parchment stays inside and none overlap.
4. Reduced motion: burnt parchments disappear and the winner is visible.
5. A theme without drawn art still shows its emoji card back and gradient avatars.

---

### Task 1: Randomness

**Files:** `src/random.ts`, `src/random.test.ts`, `src/components/Table.tsx`, `src/App.tsx`, `src/components/ParticipantsPanel.tsx`

**Produces:**
- `pickWinner(ids: readonly string[], lastWinnerId?: string | null): string`
- `shufflePass<T>(deck: readonly T[], isLast: boolean): { left: T[]; next: T[] }`; the last pass is a full Fisher–Yates
- `buildScanSchedule(count, winnerPos, start = 0, minDelay = 60, maxDelay = 520)`
- `TableProps.lastWinnerId: string | null`

- [x] Failing tests: each card is first after three passes in 1/n ± 2 points over 20 000 runs (n = 8, 20); `pickWinner` never returns the last winner for n ≥ 3 and is even among the rest; it may for n = 2; an unknown last winner changes nothing; a schedule with any start begins there and ends on the winner.
- [x] Run `yarn test`, see them fail; implement; run again, all pass.
- [x] Wire `Table` and `App` (`usePersistentState('noRepeatWinner', true)`), add the checkbox «Не двічі поспіль» to the winners section.

### Task 2: Drawn art and avatar palette

**Files:** `src/themes/themes.ts`, `src/themes/themes.test.ts`, `src/components/Monogram.tsx`, `src/components/Card.tsx`, `src/App.tsx`, create `src/components/art/ThemeArt.tsx`

**Produces:**
- `Theme.avatarPalette?: [from: string, to: string][]`
- `ThemeBackdrop()` and `CardBackArt()`; the latter falls back to `cardBackIcon`
- `paletteIndex(name: string, size: number): number` in `names.ts`

- [x] Failing tests: `paletteIndex` is stable and in range; every palette has at least 4 pairs. Implement, pass.

### Task 3: Wizard theme

**Files:** `src/themes/themes.ts`, create `src/components/art/wizard.tsx`, `src/themes/wizard.css`; `src/main.tsx`, `index.html`, `src/components/ShuffleFx.tsx`

- [x] Theme `wizard`, label «Гаррі Поттер»: night castle with lit windows, floating candles, a burgundy card back with a gold owl, initials as a wax seal on parchment, golden sparks while shuffling.

### Task 4: Goblet scene

**Files:** `src/elimination.ts`, `src/elimination.test.ts`, create `src/components/elimination/GobletScene.tsx`; `EliminationStage.tsx`, `src/themes/wizard.css`

**Produces:** `gobletLayout(n: number, width: number, height: number): { slots: { x: number; y: number }[]; w: number; h: number }` — centres and note size in px.

- [x] Failing tests for n = 1, 2, 8, 13, 30, 60 on 960×540 and 343×480: exactly n slots, all inside the stage and not over the goblet or its flame, no overlaps. Implement, pass.
- [x] Scene: the target trembles, flies into the flame and burns with a red flash; the last one dives in and rises above the goblet.

### Task 5: Check and document

- [x] README tables; `yarn test` and `yarn build` pass.
- [x] In the browser: 8 and 40 names at 1280×800, 8 names at 375×812, one round to the end, no console errors; restore the browser's test data.
