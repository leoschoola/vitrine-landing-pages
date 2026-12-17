/**
 * Pré-renderização: gera o HTML final das páginas no build, como o Astro fazia.
 *
 * O navegador (e o Google, e a prévia do WhatsApp) recebe a página já pronta,
 * sem esperar o JavaScript; depois o React "hidrata" esse HTML e liga os filtros.
 *
 * Roda depois de `vite build` (cliente) e `vite build --ssr` (servidor).
 */
import { readFile, rm, writeFile } from 'node:fs/promises';
import { pathToFileURL } from 'node:url';
import { resolve } from 'node:path';

const DIST = resolve('dist');
const SSR = resolve('dist-ssr');

const { render } = await import(pathToFileURL(resolve(SSR, 'entry-server.js')).href);
const modelo = await readFile(resolve(DIST, 'index.html'), 'utf8');

if (!modelo.includes('<!--app-html-->')) {
  throw new Error('index.html sem o marcador <!--app-html-->');
}

function gerar(pagina, ajustes = html => html) {
  const html = modelo
    .replace('<div id="root"><!--app-html--></div>', `<div id="root" data-pagina="${pagina}">${render(pagina)}</div>`);
  return ajustes(html);
}

await writeFile(resolve(DIST, 'index.html'), gerar('inicio'));

// 404.html: a Vercel usa este arquivo para qualquer endereço que não existe.
await writeFile(
  resolve(DIST, '404.html'),
  gerar('404', html => html
    .replace(/<title>[^<]*<\/title>/, '<title>Página não encontrada — Rua das Vitrines</title>')
    .replace(/<link rel="canonical"[^>]*>\s*/, '')
    .replace('<meta charset="UTF-8" />', '<meta charset="UTF-8" />\n    <meta name="robots" content="noindex" />')),
);

await rm(SSR, { recursive: true, force: true });
console.log('pré-renderização concluída: index.html e 404.html');
