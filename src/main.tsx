import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import { App, type Pagina } from './App';
import './styles/global.css';
import './styles/pagina.css';

const raiz = document.getElementById('root');
if (!raiz) {
  throw new Error('Elemento #root não encontrado');
}

// O build gera o HTML de cada página (scripts/prerender.mjs) e marca qual é em data-pagina.
const pagina: Pagina = raiz.dataset.pagina === '404' ? '404' : 'inicio';
const app = (
  <StrictMode>
    <App pagina={pagina} />
  </StrictMode>
);

// Com HTML pré-renderizado, o React só "hidrata" (liga os eventos); no `npm run dev` renderiza do zero.
if (raiz.hasChildNodes() && raiz.firstElementChild) {
  hydrateRoot(raiz, app);
} else {
  createRoot(raiz).render(app);
}
