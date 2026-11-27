// Genera el sitio estático en dist/.

import { cp, mkdir, rm, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

import { pages } from './pages.js';

const ROOT = fileURLToPath(new URL('..', import.meta.url));

export async function build(outDir = path.join(ROOT, 'dist')) {
  await rm(outDir, { recursive: true, force: true });
  await cp(path.join(ROOT, 'public'), outDir, { recursive: true });

  const files = Object.entries(pages());
  for (const [file, content] of files) {
    const target = path.join(outDir, file);
    await mkdir(path.dirname(target), { recursive: true });
    await writeFile(target, String(content));
  }
  return files.length;
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) {
  console.log(`Sitio generado en dist/ (${await build()} páginas)`);
}
