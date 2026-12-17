import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { App } from './App';
import { projects } from './data/projects';

function cardsVisiveis() {
  return within(document.getElementById('projects-grid')!).getAllByRole('link');
}

describe('App — página inicial', () => {
  it('renderiza cabeçalho, hero, todos os projetos, sobre e chamada final', () => {
    render(<App />);
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Landing pages paranegócio de verdade.');
    expect(screen.getByText(/8 páginas construídas do zero/)).toBeInTheDocument();
    expect(cardsVisiveis()).toHaveLength(projects.length);
    expect(screen.getByRole('heading', { name: 'Leonardo Schoola' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /Quer ver como ficaria/ })).toBeInTheDocument();
  });

  it('começa com o filtro "Todos" ativo e grade sem a classe de filtro', () => {
    render(<App />);
    expect(screen.getByRole('button', { name: 'Todos' })).toHaveAttribute('aria-pressed', 'true');
    expect(document.getElementById('projects-grid')).not.toHaveClass('filtered');
  });

  it('filtrar por categoria mostra só os projetos dela e marca o botão', async () => {
    const usuario = userEvent.setup();
    render(<App />);

    await usuario.click(screen.getByRole('button', { name: 'Autônomos' }));

    expect(cardsVisiveis().map(c => within(c).getByRole('heading').textContent)).toEqual([
      'Isabela Moura',
      'Dra. Camila Duarte',
    ]);
    expect(screen.getByRole('button', { name: 'Autônomos' })).toHaveAttribute('aria-pressed', 'true');
    expect(screen.getByRole('button', { name: 'Todos' })).toHaveAttribute('aria-pressed', 'false');
    expect(document.getElementById('projects-grid')).toHaveClass('grid', 'filtered');
    expect(screen.getByText('2 projetos')).toBeInTheDocument();
  });

  it('anuncia "1 projeto" no singular e volta a mostrar tudo em "Todos"', async () => {
    const usuario = userEvent.setup();
    render(<App />);

    await usuario.click(screen.getByRole('button', { name: 'Arte' }));
    expect(cardsVisiveis()).toHaveLength(1);
    expect(screen.getByText('1 projeto')).toBeInTheDocument();

    await usuario.click(screen.getByRole('button', { name: 'Todos' }));
    expect(cardsVisiveis()).toHaveLength(projects.length);
    expect(document.getElementById('projects-grid')).not.toHaveClass('filtered');
  });

  it('filtros funcionam pelo teclado', async () => {
    const usuario = userEvent.setup();
    render(<App />);

    screen.getByRole('button', { name: 'Ferramentas' }).focus();
    await usuario.keyboard('{Enter}');

    expect(cardsVisiveis()).toHaveLength(1);
    expect(screen.getByRole('button', { name: 'Ferramentas' })).toHaveAttribute('aria-pressed', 'true');
  });

  it('todos os links externos abrem em nova aba com rel="noopener noreferrer"', () => {
    render(<App />);
    const externos = screen.getAllByRole('link').filter(l => l.getAttribute('target') === '_blank');
    expect(externos.length).toBeGreaterThan(projects.length);
    for (const link of externos) {
      expect(link).toHaveAttribute('rel', 'noopener noreferrer');
    }
  });

  it('os 4 botões de WhatsApp apontam para o mesmo número', () => {
    render(<App />);
    const whatsapp = screen.getAllByRole('link').filter(l => l.getAttribute('href')?.startsWith('https://wa.me/'));
    expect(whatsapp).toHaveLength(4);
    for (const link of whatsapp) {
      expect(link.getAttribute('href')).toMatch(/^https:\/\/wa\.me\/5511997978901\?text=/);
    }
  });

  it('números do "Quem faz" usam a quantidade real de projetos', () => {
    render(<App />);
    const projetosNum = screen.getByText('projetos').previousElementSibling;
    expect(projetosNum).toHaveTextContent(String(projects.length));
  });
});

describe('App — página 404', () => {
  it('mostra a mensagem e o link para a página inicial, sem a vitrine', () => {
    render(<App pagina="404" />);
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Essa vitrine não existe.');
    expect(screen.getByRole('link', { name: /Ver todos os projetos/ })).toHaveAttribute('href', '/');
    expect(document.getElementById('projects-grid')).toBeNull();
  });
});
