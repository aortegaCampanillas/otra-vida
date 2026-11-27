// Servidor de vista previa para desarrollo. En Render sirve los archivos su CDN.

import { readFile, stat } from 'node:fs/promises';
import { createServer } from 'node:http';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const DIST = fileURLToPath(new URL('../dist', import.meta.url));
const PORT = Number(process.env.PORT ?? 3000);

// La misma política de seguridad que render.yaml.
const CSP =
  "default-src 'self'; img-src 'self' data: blob:; object-src 'none'; base-uri 'self'; form-action 'self'; frame-ancestors 'none'";

const TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.png': 'image/png',
  '.svg': 'image/svg+xml',
};

async function resolve(url) {
  const { pathname } = new URL(url, 'http://localhost');
  let file = path.join(DIST, decodeURIComponent(pathname));
  if (!file.startsWith(DIST)) return null;
  const info = await stat(file);
  if (info.isDirectory()) {
    if (!pathname.endsWith('/')) return { redirect: `${pathname}/` };
    file = path.join(file, 'index.html');
  }
  return { file, body: await readFile(file) };
}

createServer(async (req, res) => {
  let found = null;
  try {
    found = await resolve(req.url);
  } catch {
    // Ruta inexistente o mal codificada: se responde con la página 404.
  }
  if (found?.redirect) {
    res.writeHead(301, { Location: found.redirect }).end();
    return;
  }
  const file = found?.file ?? path.join(DIST, '404.html');
  res.writeHead(found ? 200 : 404, {
    'Content-Type': TYPES[path.extname(file)] ?? 'application/octet-stream',
    'Content-Security-Policy': CSP,
    'X-Content-Type-Options': 'nosniff',
  });
  res.end(found?.body ?? (await readFile(file)));
}).listen(PORT, () => console.log(`Vista previa en http://localhost:${PORT}`));
