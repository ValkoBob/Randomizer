import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join, resolve, sep } from 'node:path';
import type { Plugin } from 'vite';

/** Folder with well-known logos and photos: <theme id>/{logo,photo,card}.<ext>. */
const FOLDER = 'famous-themes';
const MODULE_ID = 'virtual:famous-themes';
const SLOT_FILE = /^(logo|photo|card)\.(svg|png|jpe?g|webp|avif)$/i;

type Credit = { author: string; license: string; licenseUrl: string; source: string };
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
        const { author, license, licenseUrl, source } = credit;
        entry.credits.push({ author, license, licenseUrl, source });
      }
    }
  }
  return found;
}

/** Importing each picture lets Vite copy it into the build and fix its address for any base path. */
export function famousModule(dir: string): string {
  const imports: string[] = [];
  const themes = Object.entries(collectFamous(dir)).map(([theme, { credits, ...pictures }]) => {
    const slots = Object.entries(pictures).map(([slot, path]) => {
      const name = `${theme.replace(/\W/g, '_')}_${slot}`;
      imports.push(`import ${name} from ${JSON.stringify(`${path}?url`)};`);
      return `${slot}: ${name}, `;
    });
    return `${JSON.stringify(theme)}: { ${slots.join('')}credits: ${JSON.stringify(credits)} },`;
  });
  return [...imports, 'export default {', ...themes, '};'].join('\n');
}

export function famousThemes(): Plugin {
  const resolvedId = `\0${MODULE_ID}`;
  let dir = '';
  return {
    name: 'famous-themes',
    configResolved(config) {
      dir = resolve(config.root, FOLDER);
    },
    resolveId: (id) => (id === MODULE_ID ? resolvedId : undefined),
    load: (id) => (id === resolvedId ? famousModule(dir) : undefined),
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
