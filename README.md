# 🏪 Rua das Vitrines — Landing pages para negócio de verdade

Catálogo de **landing pages feitas do zero para negócios locais e autônomos**: barbearia, pet shop, estética automotiva, marmitaria, fotógrafa, veterinária, uma ferramenta de captação de contato e um portfólio de direção de arte.

| | |
|---|---|
| 🔗 **Site** | https://vitrine-landing-pages-six.vercel.app |
| 🧩 **Stack** | React 19 + TypeScript · Vite · HTML pré-renderizado · Vercel |
| ✅ **Testes** | 34 unitários (Vitest) · 62 E2E (Playwright, desktop e celular) |

## O que tem no site

- **Vitrine com filtros** por segmento (comércio local, autônomos, ferramentas, arte), em layout editorial.
- **8 landing pages publicadas**, cada uma abrindo pelo próprio link (`/barbearia/`, `/petshop/`, `/fotografa/`...).
- **Contato direto pelo WhatsApp**, com mensagem já preenchida.
- **Página 404** própria.

| Página | Segmento | Destaque |
|---|---|---|
| [Dom Cortes](https://vitrine-landing-pages-six.vercel.app/barbearia/) | Barbearia | Agenda pelo WhatsApp e prova social |
| [PetLux](https://vitrine-landing-pages-six.vercel.app/petshop/) | Pet shop & clínica | Página híbrida loja + clínica |
| [F.N.D Acessórios](https://vitrine-landing-pages-six.vercel.app/estetica-automotiva/) | Estética automotiva | Tom premium para ticket alto |
| [Almoço Já!](https://vitrine-landing-pages-six.vercel.app/almoco-ja/) | Marmitaria | Cardápio com preço e CTA de pedido |
| [Isabela Moura](https://vitrine-landing-pages-six.vercel.app/fotografa/) | Fotografia | Estética editorial |
| [Dra. Camila Duarte](https://vitrine-landing-pages-six.vercel.app/vet-camila-duarte/) | Veterinária | Autoridade e cobertura por bairro |
| [Calculadora do Arrematador](https://vitrine-landing-pages-six.vercel.app/calculadora-leilao/) | Ferramenta | Resolve uma dúvida real e captura o contato |
| [@atopolski](https://vitrine-landing-pages-six.vercel.app/portfolio-topolski/) | Direção de arte | Estética de capa de disco |

> Os negócios das páginas são fictícios ou anonimizados.

## Como funciona

```mermaid
flowchart LR
    subgraph Build ["npm run build"]
        A[vite build<br/>JS + CSS do navegador] --> C
        B[vite build --ssr<br/>entry-server.tsx] --> C[scripts/prerender.mjs<br/>renderToString]
        C --> D[dist/index.html e dist/404.html<br/>já com o conteúdo]
    end
    D --> E[Vercel]
    E --> F[Navegador recebe o HTML pronto<br/>e o React hidrata os filtros]
```

A página é uma aplicação React, mas o **HTML é gerado no build** com `renderToString`: quem acessa recebe a página pronta, sem tela em branco. O Google e a prévia de links do WhatsApp leem o conteúdo completo. Depois o React "hidrata" esse HTML e liga os filtros. Antes o site era feito em Astro, que também entregava HTML pronto, então a migração manteve o desempenho e o SEO.

As landing pages ficam prontas em `public/<pasta>/` e são copiadas como estão para o build.

```
src/
├── components/     # Cabecalho, Vitrine (filtros + grade), CardProjeto, Secoes, Rodape, LinkExterno
├── data/           # projects.ts (os 8 projetos e as categorias) e contato.ts (WhatsApp)
├── lib/            # filtrarProjetos
├── styles/         # global.css e pagina.css
├── App.tsx         # Página inicial e 404
├── main.tsx        # Hidratação no navegador
└── entry-server.tsx# Renderização no build
scripts/
├── prerender.mjs   # Gera index.html e 404.html com o conteúdo
└── servir-dist.mjs # Serve o build como a Vercel (cabeçalhos + 404), para testes
e2e/                # Testes Playwright
```

**Para adicionar um projeto:** coloque o build da landing page em `public/<pasta>/`, a capa em `public/images/` e um item em `src/data/projects.ts`. Os testes unitários conferem se os arquivos existem e se os textos de SEO ("8 páginas") batem com a quantidade.

## Segurança

| Proteção | Como |
|---|---|
| Injeção de script (XSS) | **Content-Security-Policy** com `script-src 'self'`; nenhum script inline no HTML; React escapa todo o conteúdo |
| Clickjacking | `frame-ancestors 'none'` + `X-Frame-Options: DENY` |
| Abas abertas controlando o site | Todo link externo usa `rel="noopener noreferrer"` (componente `LinkExterno`) |
| Código-fonte exposto | Build sem source maps |
| Outros cabeçalhos | `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`, HSTS |

Os cabeçalhos ficam em [`vercel.json`](vercel.json). Os testes E2E rodam contra o build servido com esses mesmos cabeçalhos e **falham se o navegador bloquear qualquer recurso** do site ou das landing pages.

## Testes

| Tipo | Ferramenta | O que cobre |
|---|---|---|
| Unitários (34) | Vitest + Testing Library | Filtro, card, links seguros, WhatsApp, integridade dos dados (arquivos existem em `public/`), pré-renderização e hidratação sem divergências |
| E2E (62) | Playwright, desktop e Pixel 5 | Conteúdo e meta tags, página sem JavaScript, filtros (mouse e teclado), as 8 landing pages sob a CSP, abertura em nova aba, 404, cabeçalhos de segurança, layout responsivo |

A cada push e pull request, o **GitHub Actions** roda lint, checagem de tipos, testes unitários, build e E2E. O **Dependabot** acompanha as dependências.

## Rodando localmente

Precisa de Node 22.22+ ou 24.15+.

```bash
npm install
npm run dev              # desenvolvimento em http://localhost:5173

npm run build            # build de produção (com pré-renderização) em dist/
npm run preview          # serve dist/ como a Vercel, em http://localhost:4173

npm run lint
npm run typecheck
npm test                 # unitários
npx playwright install chromium   # primeira vez
npm run test:e2e         # E2E (faz o build e sobe o servidor sozinho)
```

## Autor

**Leonardo Schoola** — Desenvolvedor Front-end estudando Back-end

[LinkedIn](https://www.linkedin.com/in/leonardoschoola) · [GitHub](https://github.com/leoschoola)
