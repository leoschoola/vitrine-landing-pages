import { test, expect, PROJETOS } from './helpers';

test.describe('Landing pages publicadas', () => {
  for (const p of PROJETOS) {
    test(`${p.href} abre, renderiza e não é bloqueada pela CSP`, async ({ page }) => {
      const resposta = await page.goto(p.href);
      expect(resposta?.status()).toBe(200);
      await expect(page).toHaveTitle(/.+/);
      // São apps React: o conteúdo aparece depois que o script roda.
      await expect.poll(async () => (await page.locator('body').innerText()).trim().length, { timeout: 10_000 })
        .toBeGreaterThan(100);
      await page.waitForLoadState('networkidle');
    });
  }

  test('o card abre a landing page em nova aba', async ({ page, context }) => {
    await page.goto('/');
    const [novaAba] = await Promise.all([
      context.waitForEvent('page'),
      page.locator('#projects-grid a[href="/petshop/"]').click(),
    ]);
    await novaAba.waitForLoadState();
    expect(new URL(novaAba.url()).pathname).toBe('/petshop/');
    // rel="noopener": a aba nova não consegue controlar a vitrine
    expect(await novaAba.evaluate(() => window.opener)).toBeNull();
    await novaAba.close();
  });
});
