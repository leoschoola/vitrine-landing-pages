import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import { App, type Pagina } from './App';

/** Usado só no build (scripts/prerender.mjs) para gerar o HTML estático de cada página. */
export function render(pagina: Pagina = 'inicio'): string {
  return renderToString(
    <StrictMode>
      <App pagina={pagina} />
    </StrictMode>,
  );
}
