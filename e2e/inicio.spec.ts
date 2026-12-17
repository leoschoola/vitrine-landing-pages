import { test, expect, PROJETOS } from './helpers';

test.describe('Página inicial', () => {
  test('título, descrição e tags de compartilhamento (WhatsApp, redes sociais)', async ({ page }) => {
    await page.goto('/');
    await expect(page).toHaveTitle('Rua das Vitrines — Landing pages para negócio de verdade');
    await expect(page.locator('html')).toHaveAttribute('lang', 'pt-BR');
    await expect(page.locator('meta[name="description"]')).toHaveAttribute('content', /landing pages feitas do zero/);
    await expect(page.locator('meta[property="og:image"]')).toHaveAttribute('content', /\/og-image\.png$/);
    await expect(page.locator('meta[name="twitter:card"]')).toHaveAttribute('content', 'summary_large_image');
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', 'https://vitrine-landing-pages-six.vercel.app/');

    const og = await page.request.get('/og-image.png');
    expect(og.status()).toBe(200);
    expect(og.headers()['content-type']).toContain('image/png');
  });

  test('mostra hero, os 8 projetos, "quem faz" e a chamada final', async ({ page }) => {
    await page.goto('/');
    await expect(page.getByRole('heading', { level: 1 })).toContainText('negócio de verdade.');
    await expect(page.locator('h1')).toHaveCount(1);
    await expect(page.locator('#projects-grid .card')).toHaveCount(PROJETOS.length);
    for (const p of PROJETOS) {
      await expect(page.getByRole('heading', { level: 3, name: p.nome })).toBeVisible();
    }
    await expect(page.getByRole('heading', { name: 'Leonardo Schoola' })).toBeVisible();
    await expect(page.getByRole('heading', { name: /Quer ver como ficaria/ })).toBeVisible();
    await expect(page.locator('footer')).toContainText('Rua das Vitrines — catálogo de projetos');
  });

  test('todas as imagens carregam e têm texto alternativo', async ({ page }) => {
    await page.goto('/');
    for (const img of await page.locator('#projects-grid img').all()) {
      await img.scrollIntoViewIfNeeded();
      await expect(img).toHaveAttribute('alt', /.{4,}/);
      await expect.poll(() => img.evaluate((el: HTMLImageElement) => el.complete && el.naturalWidth > 0)).toBe(true);
    }
  });

  test('fontes do Google carregam (Fraunces e IBM Plex Sans)', async ({ page }) => {
    await page.goto('/');
    await page.evaluate(() => document.fonts.ready);
    const familias = await page.evaluate(() => [...document.fonts].filter(f => f.status === 'loaded').map(f => f.family));
    expect(familias.join(',')).toContain('Fraunces');
    expect(familias.join(',')).toContain('IBM Plex Sans');
  });
});

test.describe('Sem JavaScript (HTML pré-renderizado, como o Google e a prévia de links veem)', () => {
  test.use({ javaScriptEnabled: false });

  test('o conteúdo e os links dos 8 projetos já vêm no HTML', async ({ page }) => {
    await page.goto('/');
    await expect(page.getByRole('heading', { level: 1 })).toContainText('negócio de verdade.');
    for (const p of PROJETOS) {
      await expect(page.locator(`#projects-grid a[href="${p.href}"]`)).toHaveCount(1);
    }
    await expect(page.getByRole('link', { name: /Chamar no WhatsApp/ }).first()).toHaveAttribute('href', /^https:\/\/wa\.me\//);
  });
});
