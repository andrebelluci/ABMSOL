# Loop State

Atualize este arquivo ao fim de cada sessão de agente.

## Projeto

- **Nome:** ABMSOL — Soluções Digitais (nome em verificação INPI/domínio)
- **Slug:** abmsol
- **Nicho:** serviços (estúdio + suporte de TI)
- **Brief aprovado em:** 2026-10-22 (BRIEF + rodada 2)

## Status atual

| Etapa | Status | Data |
|-------|--------|------|
| Plano aprovado (`docs/PLAN.md`) | ✅ | 2026-10-20 |
| Fase 0 scaffold + INTAKE | ✅ | 2026-10-20 |
| BRIEF gerado | ✅ | 2026-10-20 |
| BRIEF revisado | ✅ aprovado com ressalvas menores (`docs/BRIEF-REVIEW.md`) | 2026-10-20 |
| BRIEF aprovado (humano) | ✅ BRIEF e rodada 2 aprovados (P15) | 2026-10-22 |
| Limpeza de integridade (`docs/qa/LIMPEZA-INTEGRIDADE.md`) | ✅ aplicada | 2026-10-22 |
| Pré-Fase 00 (`docs/qa/PRE-FASE00.md`) | ✅ gate liberado | 2026-10-22 |
| BRIEF revisado (rodada 2, itens A–K — `docs/CHANGELOG-REVISAO.md`) | ✅ aplicado, **aguardando aprovação do André** | 2026-10-20 |
| Fase 00 upgrade Next 16 | ✅ Next 16.4.2 + React 19.2.9; `docs/qa/baseline-next16.md` | 2026-10-22 |
| Fase 01 design-system | ✅ tokens, tipo D1, primitivos, `/_design`; wordmark A/B aguarda o André | 2026-10-22 |
| Fase 02 chrome | ✅ header, Trail Index, rodapé, Lenis condicional, fade de entrada | 2026-10-26 |
| Fase 03a hero + Sol-Índice (camadas 0/1, lançamento) | ✅ hero tipográfico, sol em camadas 0/1, trilha | 2026-10-26 |
| Fase 04 sections-home | ✅ serviços, processo, plano e CTA final | 2026-10-27 |
| Fase 05 inner-pages | ✅ serviços, 3 conceitos, sobre, contato, privacidade, 404; sem blog e sem termos | 2026-10-28 |
| Fase 06 seo-perf-qa-deploy (fecha o lançamento) | código na branch `fase-00-next16`; a Vercel publica pelo Git (`docs/qa/fase-06.md`) | 2026-10-28 |
| Fase 03b cursor-nó v2 + sol camada 2 (pós-lançamento) | ✅ no desktop ≥ 1280; sonda de FPS no código; CPU 4×/6× ainda com o André (`docs/qa/fase-03b.md`) | 2026-10-29 |
| Fase 07 pós-lançamento | domínio e sitemap feitos; `DESIGN.md` preenchido; sem submissão Awwwards; refino visual em aberto | 2026-10-29 |

## Fase 0 — o que foi feito

- `npm install`; removidas `three`, `@types/three`, `axios`, `react-hook-form`, `zod`, `vanilla-tilt` (D9). `@playwright/test` não instalado (D10).
- Removidos: `lib/three.ts`, `types/vanilla-tilt.d.ts`, `lib/events.ts`, `lib/structure.ts`, `components/layout/LoadingScreen.tsx`, `WhatsAppChat.tsx`, `components/legal/CookieConsent.tsx`; limpos `AppShell`, `lib/legal.ts`.
- Nome da marca só em `site.config.json` (`lib/site.ts` → `lib/brand.ts`, `lib/contact.ts`); WhatsApp `5517991446829`; `noindex` no layout até o domínio final (D7).
- Criado `.eslintrc.json` (`next/core-web-vitals`) para o lint rodar sem prompt.
- Regras: `abmsol-design.mdc`, `abmsol-motion-perf.mdc`, `abmsol-content.mdc`.
- `docs/INTAKE.md`, `docs/BRIEF.md`, `docs/DIFFERENTIATION.md`, `docs/phases/01..06`, `docs/assets/references/REFERENCE-LOG.md`, `docs/BRIEF-REVIEW.md`.
- `npm run build` e `npm run lint` verdes.

## Bloqueios (precisa humano)

Lista completa em `docs/INTAKE.md` § Pendências (P1 a P14). Bloqueantes agora:

- ~~P1 logo em vetor~~ recebido (20/10); resta aprovar a versão simplificada na Fase 01 · **P2** fotos do André · **P3** texto de "Quem assina" e diferenciais públicos · **P9** referências do André · **P10** definição do diagnóstico gratuito.
- Ainda sem página: **P6** checks reais, **P7** detalhe de cada serviço, **P8** brief real dos 3 conceitos (a fase 05 publicou marcas fictícias), **P13** FAQ, **P14** origem do nome, **P2/P3** foto e texto de quem assina.
- Seguem para quando o André tiver o dado: P4 (e-mail e dados legais), P5 (revisão jurídica), P11 (Umami). P12: domínio comprado, `abmsol.com.br` (28/10/2026); INPI e @ seguem em aberto. A fase 06 não inventou e-mail, FAQ nem id do Umami.
- ~~Pendência técnica `scene2d.dll`~~ → em quarentena (`D:\andre\quarentena\`). `design-taste-frontend` **não será reinstalada**; `gpt-taste` **vetada** (quarentena); `gsap-core`, `gsap-scrolltrigger` e `vercel-react-best-practices` estão **fora de uso**. **Reinstalar qualquer skill é pendência futura, só com aprovação do André após verificar fonte e hash.**
- **P22:** AllSucos/LimaCitrus **não** servem de fonte para os projetos conceito (P8) sem auditoria.

## Decisões do André (20/10/2026)

- Ambição visual elevada para **awwwards** (teto técnico mantido: SVG + GSAP + canvas 2D).
- Nav mobile "Trail Index sheet" mantida, com execução de nível Awwwards.
- Tipografia (incluindo Rajdhani): decisão sobre o wordmark **pendente do André** (A: Rajdhani em texto vivo · B: SVG em curvas, padrão), com amostras e KB reais na Fase 01.

## Rodada de revisão 2 (itens A–K) — resumo

- **Ordem de execução:** 00 → 01 → 02 → 03a → 04 → 05 → 06 (lançamento) → 03b → 07.
- Next 14 → **16** (fase 00; se bloquear, parar e avisar, nunca voltar para a 14). Cursor-nó v2 (F1–F9) e sol camada 2 saem do lançamento (03b); atributos `data-cursor-*` desde 02/04/05.
- Wordmark em SVG inline; Rajdhani fora do `next/font` e do orçamento por padrão; header usa `mark-simple` ≥ 28–32 px.
- Sol `aria-hidden`/sem tab stop; fade de entrada por `template.tsx`; Trail Index sheet com "Menu"/`inert`/oculta `WhatsAppBar`; "LGPD" → "boas práticas de privacidade" (nunca prometer conformidade legal).
- Nomes reais de outros clientes trocados por codinomes nos docs do repositório (mapa entregue no chat, fora do repo).

### Status das pendências P15 a P21 (decisões de 22/10/2026)

| ID | Status |
|----|--------|
| P15 | ✅ BRIEF e rodada 2 aprovados. **Gate condicional (22/10):** Fase 00 só depois dos passos 1–6 e da revisão de `docs/qa/PRE-FASE00.md` |
| P16 | ⏳ Header no ar com o desenho oficial e o texto vivo de `abmsol_svg.svg` (Rajdhani Medium). A rota `/_design` saiu na fase 06. O componente de curvas continua em `components/brand/Wordmark.tsx`, sem página. A troca formal continua com o André se ele quiser revisitar |
| P17 | ✅ Confirmado: cursor v2 e camada 2 do sol na 03b (pós-lançamento) |
| P18 | 👤 Ação do André (Google Meu Negócio); sem ação do agente |
| P19 | 👤 Ação do André (Instagram); só entra no rodapé quando existir e tiver conteúdo |
| P20 | ✅ Repositório **privado**; sem limpeza dos docs herdados agora. **Não publicar sem uma cópia saneada** |
| P21 | ✅ `scene2d.dll` em quarentena; `design-taste-frontend` NÃO será reinstalada; `gpt-taste` vetada e em quarentena; skills GSAP corrompidas fora de uso; reinstalar qualquer skill só com aprovação do André após verificar fonte e hash |
| P22 | ⏳ **Não usar AllSucos/LimaCitrus como fonte dos projetos conceito (P8)** sem auditoria (dano disseminado: 48 arquivos, BRIEF/INTAKE corrompidos, pastas estranhas em `docs/phases/`) |

## Ferramenta de validação

- 22/10/2026: André autorizou o **Cursor Browser (MCP `cursor-ide-browser`)** para toda validação visual, de teclado, de contraste e de desempenho (CDP: `Emulation.setCPUThrottlingRate`, `Runtime.evaluate`, capturas). Nenhum `@playwright/test`; nada instalado.

## QA

- 28/10/2026: `/qa-static-export` da fase 05. Build PASS (11 páginas, sitemap com 8 URLs). Lint PASS. Não bloqueia a fase 06.
- 28/10/2026: fase 06. Build PASS (10 páginas, sitemap com 8 URLs, orçamento dentro dos tetos). Lint PASS. `noindex` no export. Publicação pela integração Git da Vercel. Detalhe em `docs/qa/fase-06.md`.
- 29/10/2026: fase 03b. Build PASS, lint PASS, orçamento dentro dos tetos. Cursor-nó e sol camada 2 só no desktop. Detalhe em `docs/qa/fase-03b.md`.

## Próximo passo

1. Apex ajustado na Vercel e sitemap enviado no Search Console (29/10/2026). `DESIGN.md` preenchido. Sem submissão ao Awwwards: o André quer refinar o site que já está no ar.
2. `llms.txt` responde em `/llms.txt`. O Umami só entra com P11.
3. Próximo trabalho: refino visual do que já foi construído (cursor, sol, scroll), com o site ao vivo e uma gravação curta de desktop.


---

## Redesign visual pós-publicação — dezembro/2026

- **Branch de trabalho:** `design-review/abmsol-visual-refresh` (criada a partir de `main`; nenhuma alteração na main).
- **Autorização:** André delegou autonomia para atualizar documentação e executar o redesign nessa branch, mantendo a identidade original. Feedback/correções serão comunicados pelo André.
- **Direção aprovada pelo responsável:** preservar marinho, dourado, menta, linguagem editorial/assimétrica, Sol-Índice e logo 3D original. Não trocar por identidade clara genérica nem redesenhar a marca.
- **Logo 3D:** investigar por que o modelo atual parece mais “cheinho”; comparar fontes `docs/assets/model_flat.glb` e `docs/assets/model_profundity.glb` com os derivados em `public/models/` e pipeline `scripts/prepare-sun-models.mjs`. Remover somente as alterações geométricas que engrossam/inflam o símbolo, mantendo o modelo original tridimensional. Não sobrescrever fontes.
- **Fonte de verdade:** código, conteúdo e rotas atuais do site publicado. O BRIEF e as fases pré-lançamento são documentação histórica; seus itens só valem quando confirmados no produto atual.
- **Escopo inicial:** auditoria visual/técnica das páginas atuais; sistema visual e ritmo; home; serviços; projetos; sobre; blog; responsividade, acessibilidade e performance.
- **Regras:** mudanças pequenas e reversíveis; sem merge na main, sem deploy de produção; lint/build e comparação visual antes/depois. Distinguir projetos reais, próprios e conceitos; não inventar métricas, clientes ou credenciais.
- **Próximo passo:** revisar assets e pipeline do Sol 3D, atualizar a especificação visual com base no código atual e iniciar a primeira entrega de design system/refino visual.


### Auditoria inicial da logo — 15/12/2026

- `public/logo/mark.svg` preserva os paths do desenho-fonte `docs/assets/logo_desenho_svg.svg`; não foi encontrada evidência de engrossamento geométrico no SVG exportado.
- `public/models/sun-depth.glb` e `docs/assets/model_profundity.glb` possuem o mesmo SHA Git. O modelo de profundidade usado no render é idêntico ao arquivo-fonte versionado.
- A sensação de volume adicional deve ser investigada no render (iluminação, material, câmera/perspectiva e ângulo), antes de alterar a malha. Nenhuma geometria original será sobrescrita.
