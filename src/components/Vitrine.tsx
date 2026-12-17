import { useState } from 'react';
import { categories, type Project } from '../data/projects';
import { filtrarProjetos, type Filtro } from '../lib/filtrar';
import { CardProjeto } from './CardProjeto';

interface VitrineProps {
  projects: readonly Project[];
}

/** Barra de filtros por categoria + grade de projetos. */
export function Vitrine({ projects }: VitrineProps) {
  const [filtro, setFiltro] = useState<Filtro>('todos');
  const visiveis = filtrarProjetos(projects, filtro);
  const filtrado = filtro !== 'todos';

  return (
    <>
      <div className="wrap">
        <div className="filter-bar" role="group" aria-label="Filtrar projetos por categoria">
          {categories.map(c => (
            <button
              key={c.id}
              type="button"
              className={`filter-btn${filtro === c.id ? ' active' : ''}`}
              aria-pressed={filtro === c.id}
              aria-controls="projects-grid"
              onClick={() => setFiltro(c.id)}
            >
              {c.label}
            </button>
          ))}
        </div>
      </div>

      <section className="projects-section" aria-label="Projetos">
        <div className="wrap">
          {/* Anuncia a mudança para leitores de tela sem mexer no layout. */}
          <p className="visualmente-oculto" aria-live="polite">
            {visiveis.length === 1 ? '1 projeto' : `${visiveis.length} projetos`}
          </p>
          <div className={`grid${filtrado ? ' filtered' : ''}`} id="projects-grid">
            {visiveis.map(p => (
              <CardProjeto key={p.href} project={p} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
