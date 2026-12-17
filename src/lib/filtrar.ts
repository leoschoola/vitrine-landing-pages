import type { Category, Project } from '../data/projects';

export type Filtro = Category | 'todos';

/** Projetos visíveis para o filtro escolhido, mantendo a ordem original. */
export function filtrarProjetos(projetos: readonly Project[], filtro: Filtro): Project[] {
  return filtro === 'todos' ? [...projetos] : projetos.filter(p => p.category === filtro);
}
