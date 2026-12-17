import { describe, expect, it } from 'vitest';
import { filtrarProjetos } from './filtrar';
import { projects } from '../data/projects';

describe('filtrarProjetos', () => {
  it('"todos" devolve todos os projetos na ordem original', () => {
    expect(filtrarProjetos(projects, 'todos').map(p => p.href)).toEqual(projects.map(p => p.href));
  });

  it('"todos" devolve uma cópia (não expõe o array original para mutação)', () => {
    expect(filtrarProjetos(projects, 'todos')).not.toBe(projects);
  });

  it.each([
    ['comercio', ['Dom Cortes', 'PetLux', 'F.N.D Acessórios', 'Almoço Já!']],
    ['autonomo', ['Isabela Moura', 'Dra. Camila Duarte']],
    ['ferramenta', ['Calculadora do Arrematador']],
    ['arte', ['@atopolski']],
  ] as const)('filtra a categoria %s', (categoria, nomes) => {
    expect(filtrarProjetos(projects, categoria).map(p => p.name)).toEqual(nomes);
  });

  it('lista vazia continua vazia', () => {
    expect(filtrarProjetos([], 'arte')).toEqual([]);
  });
});
