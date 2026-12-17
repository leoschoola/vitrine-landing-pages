/// <reference types="vitest/config" />
import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import fs from 'node:fs';
import path from 'node:path';

/**
 * As landing pages ficam prontas em public/<nome>/index.html. Em produção a Vercel
 * serve /<nome>/ direto; no `npm run dev` este middleware faz o mesmo.
 */
function landingPagesNoDev(): Plugin {
  return {
    name: 'landing-pages-no-dev',
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        const url = req.url?.split('?')[0] ?? '';
        if (url.endsWith('/') && url !== '/') {
          const publico = path.resolve('public');
          const arquivo = path.resolve(publico, `.${url}`, 'index.html');
          // Impede sair da pasta public (path traversal).
          if (arquivo.startsWith(publico + path.sep) && fs.existsSync(arquivo)) {
            res.setHeader('Content-Type', 'text/html; charset=utf-8');
            fs.createReadStream(arquivo).pipe(res);
            return;
          }
        }
        next();
      });
    },
  };
}

export default defineConfig({
  plugins: [react(), landingPagesNoDev()],
  build: {
    // Sem source maps em produção: não publica o código-fonte original.
    sourcemap: false,
  },
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: ['./src/test/setup.ts'],
    include: ['src/**/*.test.{ts,tsx}'],
    css: false,
  },
});
