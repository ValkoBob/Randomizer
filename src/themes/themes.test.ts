import { describe, expect, it } from 'vitest';
import { getTheme, seasonalTheme, THEMES } from './themes';

describe('THEMES', () => {
  it('have unique ids', () => {
    const ids = THEMES.map((t) => t.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it('fill every text, phase label and confetti colour', () => {
    for (const theme of THEMES) {
      for (const [key, value] of Object.entries(theme)) {
        if (typeof value === 'string') expect(value.trim(), `${theme.id}.${key}`).not.toBe('');
      }
      for (const phase of ['flipDown', 'gather', 'shuffle', 'deal', 'scan', 'reveal'] as const) {
        expect(theme.phaseLabels[phase], `${theme.id}.${phase}`).toBeTruthy();
      }
      expect(theme.confetti.colors.length).toBeGreaterThan(0);
    }
  });

  it('describe each elimination with all three labels', () => {
    for (const theme of THEMES) {
      const { startLabel, outLabel, lastLabel } = theme.elimination;
      for (const label of [startLabel, outLabel, lastLabel]) expect(label.trim(), theme.id).not.toBe('');
      expect(outLabel, theme.id).toContain('{name}');
    }
  });

  it('give every theme an avatar palette with enough colours to tell people apart', () => {
    for (const theme of THEMES) {
      expect(theme.avatarPalette.length, theme.id).toBeGreaterThanOrEqual(4);
      expect(new Set(theme.avatarPalette.map(String)).size, theme.id).toBe(theme.avatarPalette.length);
    }
  });

  it('give every theme its own elimination scene', () => {
    const kinds = THEMES.map((t) => t.elimination.kind);
    expect(new Set(kinds).size).toBe(THEMES.length);
    expect(getTheme('halloween').elimination.kind).toBe('pumpkins');
    expect(getTheme('medieval').elimination.kind).toBe('shields');
  });
});

describe('film themes', () => {
  it.each([
    ['wizard', 'goblet', 'spell'],
    ['rings', 'eye', 'ring'],
    ['agent', 'lasers', 'scope'],
    ['mask', 'twister', 'twister'],
    ['space', 'dogfight', 'warp'],
    ['pirates', 'plank', 'compass'],
    ['dino', 'chase', 'stomp'],
    ['matrix', 'decode', 'rain'],
    ['chem', 'flasks', 'reaction'],
    ['ninja', 'clones', 'shuriken'],
    ['raven', 'portraits', 'flock'],
    ['coven', 'potions', 'grimoire'],
    ['hunter', 'notices', 'signs'],
    ['vigil', 'grapple', 'beacon'],
    ['heroes', 'dust', 'portal'],
    ['doom', 'worlds', 'rift'],
    ['dune', 'worm', 'sandstorm'],
  ])('%s has its own scene and shuffle effect', (id, kind, shuffleFx) => {
    const theme = getTheme(id);
    expect(theme.id).toBe(id);
    expect(theme.elimination.kind).toBe(kind);
    expect(theme.shuffleFx).toBe(shuffleFx);
  });
});

describe('getTheme', () => {
  it('finds a theme by id', () => {
    expect(getTheme('mafia').id).toBe('mafia');
  });

  it('falls back to Halloween for unknown or missing ids', () => {
    expect(getTheme('nope').id).toBe('halloween');
    expect(getTheme(null).id).toBe('halloween');
  });
});

describe('seasonalTheme', () => {
  it.each([
    [new Date(2026, 9, 31), 'halloween'],
    [new Date(2026, 11, 14), 'halloween'],
    [new Date(2026, 11, 15), 'newyear'],
    [new Date(2026, 11, 25), 'newyear'],
    [new Date(2027, 0, 5), 'newyear'],
    [new Date(2027, 0, 15), 'newyear'],
    [new Date(2027, 0, 16), 'halloween'],
    [new Date(2026, 5, 1), 'halloween'],
  ])('%s → %s', (date, expected) => {
    expect(seasonalTheme(date)).toBe(expected);
  });
});
