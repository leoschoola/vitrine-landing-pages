/**
 * Serve a pasta dist/ como a Vercel serve, para testar o build de produção localmente:
 * - aplica os cabeçalhos do vercel.json (CSP, X-Frame-Options...);
 * - /pasta/ entrega /pasta/index.html (as landing pages);
 * - endereço inexistente responde 404 com o dist/404.html.
 *
 * Uso: node scripts/servir-dist.mjs [porta]   (padrão 4173)
 */
import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { extname, join, normalize, resolve, sep } from 'node:path';

const PORTA = Number(process.argv[2] ?? 4173);
const RAIZ = resolve('dist');
const config = JSON.parse(await readFile('vercel.json', 'utf8'));

const TIPOS = {
  '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css',
  '.json': 'application/json', '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp',
  '.svg': 'image/svg+xml', '.ico': 'image/x-icon', '.mp4': 'video/mp4', '.txt': 'text/plain',
};

/** Converte o "source" do vercel.json (/(.*), /:pagina/assets/(.*)) em regex. */
function casa(source, caminho) {
  const regex = source.replace(/\(\.\*\)/g, '.*').replace(/:[a-z]+/g, '[^/]+');
  return new RegExp(`^${regex}$`).test(caminho);
}

async function ehArquivo(caminho) {
  try {
    return (await stat(caminho)).isFile();
  } catch {
    return false;
  }
}

createServer(async (req, res) => {
  const caminho = decodeURIComponent(new URL(req.url, 'http://x').pathname);
  for (const regra of config.headers ?? []) {
    if (casa(regra.source, caminho)) {
      for (const { key, value } of regra.headers) res.setHeader(key, value);
    }
  }

  let arquivo = normalize(join(RAIZ, caminho));
  if (arquivo !== RAIZ && !arquivo.startsWith(RAIZ + sep)) {
    res.writeHead(400).end();
    return;
  }
  if (caminho.endsWith('/')) arquivo = join(arquivo, 'index.html');

  let status = 200;
  if (!(await ehArquivo(arquivo))) {
    status = 404;
    arquivo = join(RAIZ, '404.html');
  }
  res.writeHead(status, { 'Content-Type': TIPOS[extname(arquivo)] ?? 'application/octet-stream' });
  res.end(await readFile(arquivo));
}).listen(PORTA, () => console.log(`dist servido em http://localhost:${PORTA}`));
