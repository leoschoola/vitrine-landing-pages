import { test as base, expect } from '@playwright/test';

export { expect };

/** Mesmos dados da vitrine (src/data/projects.ts), duplicados de propósito: o E2E testa o site, não o código. */
export const PROJETOS = [
  { href: '/barbearia/', nome: 'Dom Cortes', categoria: 'Comércio local' },
  { href: '/petshop/', nome: 'PetLux', categoria: 'Comércio local' },
  { href: '/estetica-automotiva/', nome: 'F.N.D Acessórios', categoria: 'Comércio local' },
  { href: '/almoco-ja/', nome: 'Almoço Já!', categoria: 'Comércio local' },
  { href: '/fotografa/', nome: 'Isabela Moura', categoria: 'Autônomos' },
  { href: '/vet-camila-duarte/', nome: 'Dra. Camila Duarte', categoria: 'Autônomos' },
  { href: '/calculadora-leilao/', nome: 'Calculadora do Arrematador', categoria: 'Ferramentas' },
  { href: '/portfolio-topolski/', nome: '@atopolski', categoria: 'Arte' },
] as const;

/**
 * Fixture automático em todo teste: falha se a página lançar erro JavaScript ou se
 * o navegador bloquear algo pela Content-Security-Policy.
 */
export const test = base.extend<{ semErrosNaPagina: void }>({
  semErrosNaPagina: [async ({ page }, use) => {
    const erros: string[] = [];
    page.on('pageerror', erro => erros.push(`erro JS: ${erro.message}`));
    page.on('console', msg => {
      if (msg.type() === 'error' && /Content Security Policy|Refused to|hydrat/i.test(msg.text())) {
        erros.push(msg.text());
      }
    });
    await use();
    expect(erros, 'erros na página').toEqual([]);
  }, { auto: true }],
});
