import type { Project } from '../data/projects';
import { LinkExterno } from './LinkExterno';

interface CardProjetoProps {
  project: Project;
}

export function CardProjeto({ project }: CardProjetoProps) {
  const classes = ['card', project.hero && 'card--hero'].filter(Boolean).join(' ');
  const classesImagem = ['card-img', project.imageTop && 'card-img--top'].filter(Boolean).join(' ');

  return (
    <LinkExterno className={classes} href={project.href} data-cat={project.category}>
      <div className={classesImagem}>
        <img src={project.image} alt={project.imageAlt} loading="lazy" decoding="async" />
      </div>
      <div className="card-info">
        <span className="card-tag">{project.tag}</span>
        <h3 className="card-name">{project.name}</h3>
        <p className="card-desc">{project.description}</p>
        <span className="card-link" aria-hidden="true">Ver projeto →</span>
      </div>
    </LinkExterno>
  );
}
