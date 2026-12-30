import { createContext, useContext } from 'react';
import files, { type FamousFiles } from 'virtual:famous-themes';
import { THEMES, type ThemeId } from './themes';

/** How a logo is kept readable: black ink turned light, the same with its colours kept,
 * dark letters on a light plate, a black box dropped,
 * or a black box kept because the letters are too thin to stand alone. */
export type LogoLook = 'ink' | 'flip' | 'plate' | 'glow' | 'night';

export type Famous = FamousFiles & { name: string; logoLook?: LogoLook };

/** What people know the drawn film themes by. */
const NAMES: Partial<Record<ThemeId, string>> = {
  wizard: 'Гаррі Поттер',
  rings: 'Володар перснів',
  agent: 'Агент 007',
  mask: 'Маска',
  space: 'Зоряні війни',
  pirates: 'Пірати Карибського моря',
  dino: 'Парк Юрського періоду',
  matrix: 'Матриця',
  chem: 'Breaking Bad',
  ninja: 'Naruto',
  raven: 'Wednesday',
  coven: 'Усі жінки відьми',
  hunter: 'Відьмак',
  vigil: 'DC',
  heroes: 'Marvel',
  doom: 'Месники: Думсдей',
  dune: 'Дюна',
};

const LOGO_LOOKS: Partial<Record<ThemeId, LogoLook>> = {
  wizard: 'ink',
  rings: 'ink',
  pirates: 'ink',
  coven: 'ink',
  agent: 'ink',
  raven: 'ink',
  hunter: 'flip',
  chem: 'plate',
  space: 'glow',
  dune: 'night',
};

/** The well-known version of a theme, or null when its pictures are not on this computer. */
export function getFamous(id: ThemeId, available: Record<string, FamousFiles> = files): Famous | null {
  const found = available[id];
  if (!found) return null;
  const label = THEMES.find((theme) => theme.id === id)!.label;
  return { ...found, name: NAMES[id] ?? label, logoLook: LOGO_LOOKS[id] };
}

export const FAMOUS_THEMES = THEMES.filter((theme) => getFamous(theme.id));

/** Set while the well-known version of the current theme is on. */
export const FamousContext = createContext<Famous | null>(null);

export const useFamous = () => useContext(FamousContext);
