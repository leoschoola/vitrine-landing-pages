import { test, expect } from './helpers';

test.describe('Layout responsivo', () => {
  test('nenhuma página tem rolagem horizontal', async ({ page }) => {
    for (const caminho of ['/', '/pagina-que-nao-existe']) {
      await page.goto(caminho);
      await page.waitForLoadState('networkidle');
      const sobra = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
      expect(sobra, caminho).toBeLessThanOrEqual(0);
    }
  });

  test('grade de projetos: colunas certas para a largura da tela', async ({ page }) => {
    await page.goto('/');
    const larguraTela = page.viewportSize()!.width;
    const colunas = await page.locator('#projects-grid').evaluate(el =>
      getComputedStyle(el).gridTemplateColumns.split(' ').length);

    if (larguraTela <= 560) expect(colunas).toBe(1);
    else if (larguraTela <= 900) expect(colunas).toBe(2);
    else expect(colunas).toBe(12);
  });

  test('card de destaque fica com imagem ao lado do texto no desktop e empilhado no celular', async ({ page }) => {
    await page.goto('/');
    const direcao = await page.locator('.card--hero').evaluate(el => getComputedStyle(el).flexDirection);
    expect(direcao).toBe(page.viewportSize()!.width > 900 ? 'row' : 'column');
  });

  test('cabeçalho fica fixo no topo ao rolar', async ({ page }) => {
    await page.goto('/');
    await page.mouse.wheel(0, 2000);
    await expect.poll(() => page.locator('header').evaluate(el => el.getBoundingClientRect().top)).toBe(0);
    await expect(page.getByRole('link', { name: 'Contratar →' })).toBeVisible();
  });
});
