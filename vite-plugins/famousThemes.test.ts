import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { collectFamous, famousModule } from './famousThemes';

let dir: string;

const put = (path: string, content = 'x') => {
  mkdirSync(join(dir, path, '..'), { recursive: true });
  writeFileSync(join(dir, path), content);
};

beforeEach(() => {
  dir = mkdtempSync(join(tmpdir(), 'famous-'));
});
afterEach(() => rmSync(dir, { recursive: true, force: true }));

describe('collectFamous', () => {
  it('finds the logo, photo and card picture of each theme', () => {
    put('wizard/logo.svg');
    put('agent/photo.jpg');
    put('agent/card.webp');
    expect(collectFamous(dir)).toEqual({
      wizard: { logo: '/famous-themes/wizard/logo.svg', credits: [] },
      agent: { photo: '/famous-themes/agent/photo.jpg', card: '/famous-themes/agent/card.webp', credits: [] },
    });
  });

  it('ignores files it does not know and folders without pictures', () => {
    put('wizard/notes.txt');
    put('wizard/logo.exe');
    put('credits.json', '{}');
    expect(collectFamous(dir)).toEqual({});
  });

  it('credits photos by author and licence, but not a file the user dropped in', () => {
    put('rings/photo.jpg');
    put('dune/photo.jpg');
    put('credits.json', JSON.stringify({ 'rings/photo.jpg': { author: 'Andres Iga', license: 'CC0', licenseUrl: 'https://example.org/cc0', source: 'https://example.org/a' } }));
    expect(collectFamous(dir).rings.credits).toEqual([{ author: 'Andres Iga', license: 'CC0', licenseUrl: 'https://example.org/cc0', source: 'https://example.org/a' }]);
    expect(collectFamous(dir).dune.credits).toEqual([]);
  });

  it('survives a missing folder and a broken credits file', () => {
    expect(collectFamous(join(dir, 'nope'))).toEqual({});
    put('mask/logo.svg');
    put('credits.json', '{oops');
    expect(Object.keys(collectFamous(dir))).toEqual(['mask']);
  });
});

describe('famousModule', () => {
  it('imports every picture, so the published build gets its own copy of each', () => {
    put('wizard/logo.svg');
    put('rings/photo.jpg');
    put('credits.json', JSON.stringify({ 'rings/photo.jpg': { author: 'Andres Iga', license: 'CC0', licenseUrl: 'https://example.org/cc0', source: 'https://example.org/a' } }));
    expect(famousModule(dir).split('\n')).toEqual([
      'import rings_photo from "/famous-themes/rings/photo.jpg?url";',
      'import wizard_logo from "/famous-themes/wizard/logo.svg?url";',
      'export default {',
      '"rings": { photo: rings_photo, credits: [{"author":"Andres Iga","license":"CC0","licenseUrl":"https://example.org/cc0","source":"https://example.org/a"}] },',
      '"wizard": { logo: wizard_logo, credits: [] },',
      '};',
    ]);
  });

  it('is an empty list when the folder is missing', () => {
    expect(famousModule(join(dir, 'nope'))).toBe('export default {\n};');
  });
});
