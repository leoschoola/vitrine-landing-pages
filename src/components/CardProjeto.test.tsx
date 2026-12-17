import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { CardProjeto } from './CardProjeto';
import type { Project } from '../data/projects';

const base: Project = {
  href: '/barbearia/',
  image: '/images/barbearia.webp',
  imageAlt: 'Dom Cortes Barbearia',
  tag: 'Barbearia',
  name: 'Dom Cortes',
  description: 'Site institucional',
  category: 'comercio',
};

describe('CardProjeto', () => {
  it('mostra tag, nome, descrição e imagem com texto alternativo', () => {
    render(<CardProjeto project={base} />);
    expect(screen.getByText('Barbearia')).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 3, name: 'Dom Cortes' })).toBeInTheDocument();
    expect(screen.getByText('Site institucional')).toBeInTheDocument();

    const img = screen.getByRole('img', { name: 'Dom Cortes Barbearia' });
    expect(img).toHaveAttribute('src', '/images/barbearia.webp');
    expect(img).toHaveAttribute('loading', 'lazy');
  });

  it('é um link para a landing page que abre em nova aba com segurança', () => {
    render(<CardProjeto project={base} />);
    const link = screen.getByRole('link');
    expect(link).toHaveAttribute('href', '/barbearia/');
    expect(link).toHaveAttribute('target', '_blank');
    expect(link).toHaveAttribute('rel', 'noopener noreferrer');
    expect(link).toHaveAttribute('data-cat', 'comercio');
  });

  it('card comum não tem as classes de destaque nem de foto pelo topo', () => {
    const { container } = render(<CardProjeto project={base} />);
    expect(screen.getByRole('link')).toHaveClass('card');
    expect(screen.getByRole('link')).not.toHaveClass('card--hero');
    expect(container.querySelector('.card-img')).not.toHaveClass('card-img--top');
  });

  it('card de destaque e foto enquadrada pelo topo usam classes (sem style inline, por causa da CSP)', () => {
    const { container } = render(<CardProjeto project={{ ...base, hero: true, imageTop: true }} />);
    expect(screen.getByRole('link')).toHaveClass('card', 'card--hero');
    expect(container.querySelector('.card-img')).toHaveClass('card-img--top');
    expect(container.querySelector('[style]')).toBeNull();
  });
});
