import { describe, expect, it } from 'vitest';
import { getFamous } from './famous';

describe('getFamous', () => {
  it('is null when the folder has no pictures for the theme', () => {
    expect(getFamous('wizard', {})).toBeNull();
  });

  it('names the film and says how to keep its logo readable', () => {
    const files = { logo: '/l.svg', credits: [] };
    expect(getFamous('wizard', { wizard: files })).toEqual({ ...files, name: 'Гаррі Поттер', logoLook: 'ink' });
    expect(getFamous('space', { space: files })?.logoLook).toBe('glow');
    expect(getFamous('dune', { dune: files })?.logoLook).toBe('night');
    expect(getFamous('hunter', { hunter: files })?.logoLook).toBe('flip');
    expect(getFamous('heroes', { heroes: files })?.logoLook).toBeUndefined();
  });

  it('falls back to the theme label when no film stands behind it', () => {
    expect(getFamous('halloween', { halloween: { credits: [] } })?.name).toBeTruthy();
  });
});
