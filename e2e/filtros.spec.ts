import { test, expect, PROJETOS } from './helpers';

const CATEGORIAS = ['Comércio local', 'Autônomos', 'Ferramentas', 'Arte'] as const;

test.describe('Filtros por categoria', () => {
  for (const categoria of CATEGORIAS) {
    test(`"${categoria}" mostra só os projetos da categoria`, async ({ page }) => {
      await page.goto('/');
      await page.getByRole('button', { name: categoria }).click();

      const esperados = PROJETOS.filter(p => p.categoria === categoria).map(p => p.nome);
      await expect(page.locator('#projects-grid .card-name')).toHaveText(esperados);
      await expect(page.getByRole('button', { name: categoria })).toHaveAttribute('aria-pressed', 'true');
      await expect(page.getByRole('button', { name: 'Todos' })).toHaveAttribute('aria-pressed', 'false');
    });
  }

  test('"Todos" volta a mostrar os 8 projetos no layout editorial', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('button', { name: 'Autônomos' }).click();
    await expect(page.locator('#projects-grid .card')).toHaveCount(2);

    await page.getByRole('button', { name: 'Todos' }).click();
    await expect(page.locator('#projects-grid .card')).toHaveCount(PROJETOS.length);
    await expect(page.locator('#projects-grid')).not.toHaveClass(/filtered/);
  });

  test('só um filtro fica ativo por vez', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('button', { name: 'Ferramentas' }).click();
    await expect(page.locator('.filter-btn.active')).toHaveCount(1);
    await expect(page.locator('.filter-btn[aria-pressed="true"]')).toHaveText('Ferramentas');
  });

  test('funciona pelo teclado (Tab até o filtro e Enter)', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('button', { name: 'Arte' }).focus();
    await page.keyboard.press('Enter');
    await expect(page.locator('#projects-grid .card')).toHaveCount(1);
    await expect(page.locator('#projects-grid .card-name')).toHaveText('@atopolski');
  });

  test('anuncia a quantidade para leitores de tela', async ({ page }) => {
    await page.goto('/');
    const aviso = page.locator('[aria-live="polite"]');
    await expect(aviso).toHaveText('8 projetos');
    await page.getByRole('button', { name: 'Arte' }).click();
    await expect(aviso).toHaveText('1 projeto');
  });
});
