import { act } from 'react';
import { hydrateRoot } from 'react-dom/client';
import { describe, expect, it, vi } from 'vitest';
import { render } from './entry-server';
import { App } from './App';
import { projects } from './data/projects';

describe('pré-renderização (entry-server)', () => {
  it('gera o HTML da página inicial com todos os projetos (funciona sem JavaScript e para SEO)', () => {
    const html = render('inicio');
    for (const p of projects) {
      expect(html).toContain(`href="${p.href}"`);
    }
    expect(html).toContain('negócio de verdade.');
  });

  it('gera a página 404 sem a vitrine', () => {
    const html = render('404');
    expect(html).toContain('Essa vitrine');
    expect(html).not.toContain('projects-grid');
  });

  it('o HTML gerado não tem style inline (a CSP de produção bloquearia)', () => {
    expect(render('inicio')).not.toMatch(/\sstyle="/);
  });

  it('o React hidrata o HTML pré-renderizado sem divergências', async () => {
    const erros = vi.spyOn(console, 'error').mockImplementation(() => {});
    const raiz = document.createElement('div');
    raiz.innerHTML = render('inicio');
    document.body.appendChild(raiz);

    await act(async () => {
      hydrateRoot(raiz, <App pagina="inicio" />, {
        onRecoverableError: erro => {
          throw erro;
        },
      });
    });

    expect(erros).not.toHaveBeenCalled();
    erros.mockRestore();
    raiz.remove();
  });
});
