import { defineConfig, devices } from '@playwright/test';

/**
 * Testes E2E contra o build de produção (pré-renderizado), servido com os mesmos
 * cabeçalhos de segurança do vercel.json (scripts/servir-dist.mjs).
 *
 * E2E_URL aponta para um site já no ar (ex.: a própria Vercel) em vez de subir o local.
 * Sem screenshots, vídeos ou trace.
 */
const PORTA = 4173;
const URL_BASE = process.env.E2E_URL ?? `http://localhost:${PORTA}`;

export default defineConfig({
  testDir: './e2e',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: 0,
  workers: process.env.CI ? 2 : 4,
  timeout: 30_000,
  expect: { timeout: 7_000 },
  reporter: [['list']],
  use: {
    baseURL: URL_BASE,
    locale: 'pt-BR',
    screenshot: 'off',
    video: 'off',
    trace: 'off',
  },
  projects: [
    { name: 'desktop', use: { ...devices['Desktop Chrome'] } },
    { name: 'celular', use: { ...devices['Pixel 5'] } },
  ],
  webServer: process.env.E2E_URL
    ? undefined
    : {
        command: `npm run build && node scripts/servir-dist.mjs ${PORTA}`,
        url: `http://localhost:${PORTA}`,
        reuseExistingServer: !process.env.CI,
        timeout: 180_000,
      },
});
