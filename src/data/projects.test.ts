import { existsSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import { categories, projects } from './projects';

const publico = (caminho: string) => resolve('public', `.${caminho}`);

/** Garante que os dados da vitrine continuam consistentes com os arquivos publicados. */
describe('dados dos projetos', () => {
  it('cada projeto aponta para uma landing page que existe em public/', () => {
    for (const p of projects) {
      expect(p.href, p.name).toMatch(/^\/[a-z0-9-]+\/$/);
      expect(existsSync(publico(`${p.href}index.html`)), `${p.href}index.html`).toBe(true);
    }
  });

  it('cada imagem de capa existe em public/', () => {
    for (const p of projects) {
      expect(existsSync(publico(p.image)), p.image).toBe(true);
    }
  });

  it('links e nomes não se repetem', () => {
    expect(new Set(projects.map(p => p.href)).size).toBe(projects.length);
    expect(new Set(projects.map(p => p.name)).size).toBe(projects.length);
  });

  it('todo projeto tem texto alternativo na imagem (acessibilidade)', () => {
    for (const p of projects) {
      expect(p.imageAlt.trim().length, p.name).toBeGreaterThan(3);
    }
  });

  it('existe exatamente um card de destaque, e ele é o último (ocupa a linha inteira)', () => {
    const destaques = projects.filter(p => p.hero);
    expect(destaques).toHaveLength(1);
    expect(projects.at(-1)?.hero).toBe(true);
  });

  it('toda categoria do filtro tem pelo menos um projeto', () => {
    for (const c of categories.filter(c => c.id !== 'todos')) {
      expect(projects.some(p => p.category === c.id), c.label).toBe(true);
    }
  });

  it('a quantidade de projetos bate com os textos fixos de SEO no index.html ("8 páginas")', () => {
    const html = readFileSync(resolve('index.html'), 'utf8');
    const mencoes = [...html.matchAll(/(\d+) páginas/g)].map(m => Number(m[1]));
    expect(mencoes.length).toBeGreaterThan(0);
    for (const n of mencoes) {
      expect(n, 'atualize as meta tags do index.html ao mudar a quantidade de projetos').toBe(projects.length);
    }
  });
});
