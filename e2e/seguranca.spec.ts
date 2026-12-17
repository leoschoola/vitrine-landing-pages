import { test, expect } from './helpers';

test.describe('Segurança e publicação', () => {
  test('cabeçalhos de segurança na página e nas landing pages', async ({ request }) => {
    for (const caminho of ['/', '/barbearia/', '/images/barbearia.webp']) {
      const h = (await request.get(caminho)).headers();
      expect(h['content-security-policy'], caminho).toContain("script-src 'self'");
      expect(h['content-security-policy'], caminho).toContain("frame-ancestors 'none'");
      expect(h['content-security-policy'], caminho).toContain("object-src 'none'");
      expect(h['x-frame-options'], caminho).toBe('DENY');
      expect(h['x-content-type-options'], caminho).toBe('nosniff');
      expect(h['referrer-policy'], caminho).toBe('strict-origin-when-cross-origin');
    }
  });

  test('HTML sem script inline e sem source maps publicados', async ({ request }) => {
    const html = await (await request.get('/')).text();
    expect(html).not.toMatch(/<script(?![^>]*\ssrc=)[^>]*>/); // todo <script> carrega arquivo externo
    expect(html).not.toMatch(/\sstyle="/);

    const script = html.match(/\/assets\/index-[\w-]+\.js/)?.[0];
    expect(script).toBeTruthy();
    // Não existe .map: localmente dá 404; a Vercel responde 403. Nunca 200.
    const mapa = await request.get(`${script}.map`);
    expect([403, 404]).toContain(mapa.status());
  });

  test('endereço inexistente responde 404 com página própria', async ({ page }) => {
    const resposta = await page.goto('/pagina-que-nao-existe');
    expect(resposta?.status()).toBe(404);
    await expect(page.getByRole('heading', { level: 1 })).toContainText('Essa vitrine');
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'noindex');
    await page.getByRole('link', { name: /Ver todos os projetos/ }).click();
    await expect(page.locator('#projects-grid .card')).toHaveCount(8);
  });

  test('links externos abrem em nova aba sem dar acesso à vitrine (noopener noreferrer)', async ({ page }) => {
    await page.goto('/');
    const externos = page.locator('a[target="_blank"]');
    expect(await externos.count()).toBeGreaterThan(8);
    for (const link of await externos.all()) {
      await expect(link).toHaveAttribute('rel', 'noopener noreferrer');
    }
  });

  test('botões de WhatsApp levam ao número certo com a mensagem preenchida', async ({ page }) => {
    await page.goto('/');
    const links = page.locator('a[href^="https://wa.me/"]');
    await expect(links).toHaveCount(4);
    for (const link of await links.all()) {
      const url = new URL((await link.getAttribute('href'))!);
      expect(url.pathname).toBe('/5511997978901');
      expect(url.searchParams.get('text')).toContain('Rua das Vitrines');
    }
  });
});
