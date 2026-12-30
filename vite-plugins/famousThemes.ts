import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join, resolve, sep } from 'node:path';
import type { Plugin } from 'vite';

/** Git-ignored folder with well-known logos and photos: <theme id>/{logo,photo,card}.<ext>. */
const FOLDER = 'famous-themes';
const MODULE_ID = 'virtual:famous-themes';
const SLOT_FILE = /^(logo|photo|card)\.(svg|png|jpe?g|webp|avif)$/i;

type Credit = { author: string; license: string; source: string };
type FamousFiles = { logo?: string; photo?: string; card?: string; credits: Credit[] };

function readCredits(dir: string): Record<string, Credit> {
  try {
    return JSON.parse(readFileSync(join(dir, 'credits.json'), 'utf8'));
  } catch {
    return {};
  }
}

export function collectFamous(dir: string): Record<string, FamousFiles> {
  if (!existsSync(dir)) return {};
  const credits = readCredits(dir);
  const found: Record<string, FamousFiles> = {};
  for (const theme of readdirSync(dir)) {
    if (!statSync(join(dir, theme)).isDirectory()) continue;
    for (const file of readdirSync(join(dir, theme))) {
      const slot = SLOT_FILE.exec(file)?.[1].toLowerCase() as 'logo' | 'photo' | 'card' | undefined;
      if (!slot) continue;
      const entry = (found[theme] ??= { credits: [] });
      entry[slot] = `/${FOLDER}/${theme}/${file}`;
      const credit = credits[`${theme}/${file}`];
      if (credit && slot !== 'logo') {
        entry.credits.push({ author: credit.author, license: credit.license, source: credit.source });
      }
    }
  }
  return found;
}

/** Other people hold the rights to these pictures, so a published build always gets an empty list. */
export function famousModule(command: 'serve' | 'build', dir: string): string {
  return `export default ${command === 'serve' ? JSON.stringify(collectFamous(dir)) : '{}'};`;
}

export function famousThemes(): Plugin {
  const resolvedId = `\0${MODULE_ID}`;
  let command: 'serve' | 'build' = 'build';
  let dir = '';
  return {
    name: 'famous-themes',
    configResolved(config) {
      command = config.command;
      dir = resolve(config.root, FOLDER);
    },
    resolveId: (id) => (id === MODULE_ID ? resolvedId : undefined),
    load: (id) => (id === resolvedId ? famousModule(command, dir) : undefined),
    configureServer(server) {
      const refresh = (path: string) => {
        if (!resolve(path).startsWith(dir + sep)) return;
        const module = server.moduleGraph.getModuleById(resolvedId);
        if (module) server.moduleGraph.invalidateModule(module);
        server.ws.send({ type: 'full-reload' });
      };
      server.watcher.add(dir);
      server.watcher.on('add', refresh).on('unlink', refresh).on('change', refresh);
    },
  };
}
