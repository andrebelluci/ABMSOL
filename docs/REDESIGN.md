# Redesign visual ABMSOL — plano de execução

**Branch:** `design-review/abmsol-visual-refresh`  
**Base:** `main`  
**Responsável:** implementação assistida; André revisa antes de integrar.

## Objetivo

Evoluir o site que já está publicado, preservando a identidade ABMSOL e melhorando a qualidade editorial, legibilidade, ritmo visual, demonstração de projetos e conversão. Não é uma reconstrução do projeto inicial.

## Princípios inegociáveis

- Preservar o marinho, dourado, menta, tipografia de personalidade, linhas técnicas, Sol-Índice e logo 3D original.
- Recuperar a geometria original da logo, removendo apenas as modificações que engrossaram/inflaram o símbolo. Não remover a tridimensionalidade.
- Não introduzir glassmorphism, gradientes genéricos, carrosséis como conteúdo principal, excesso de cards ou animações sem propósito.
- Não inventar clientes, métricas, depoimentos, credenciais, preços ou resultados.
- Trabalhar somente nesta branch. Sem merge ou deploy de produção.

## Fases desta revisão

### R0 — Auditoria do produto atual
- Inventariar rotas, componentes, tokens, breakpoints, imagens, modelos e comportamento real.
- Comparar capturas atuais em desktop e mobile.
- Registrar problemas por impacto: conversão, legibilidade, consistência, acessibilidade e performance.
- Distinguir dívida visual de decisões intencionais da identidade.

### R1 — Logo e sistema visual
- Comparar GLBs-fonte com os modelos derivados e localizar a origem do volume adicional.
- Ajustar o pipeline de forma reversível e preservar fontes.
- Refinar tokens, contraste, escala tipográfica, espaçamento, largura de leitura, superfícies e estados.
- Não aplicar clareamento global: alternância tonal seletiva para criar ritmo.

### R2 — Home
- Reorganizar hierarquia e narrativa sem descaracterizar o hero.
- Melhorar apresentação da oferta, evidências e CTA.
- Rever ritmo entre seções e comportamento responsivo do Sol-Índice/3D.

### R3 — Páginas comerciais e institucionais
- Serviços: oferta mais escaneável e clara.
- Projetos: demonstrações maiores e classificação honesta (entregue, próprio, conceito).
- Sobre: trajetória e confiança com melhor composição.
- Blog: leitura editorial, capas e metadados consistentes.

### R4 — QA e consolidação
- Validar 375, 768, 1280 e 1920 px.
- Teclado, foco, reduced-motion, contraste WCAG, alvos de toque e ausência de overflow horizontal.
- Executar lint e build; registrar resultados reais e limitações.
- Criar Pull Request para revisão do André. Nenhum merge automático.

## Entrega por etapa

Cada etapa terá commit(s) descritivos, resumo das mudanças, arquivos afetados, testes executados e itens ainda não verificados. Mudanças grandes serão divididas para facilitar revisão e rollback.

## Primeira tarefa técnica

Antes de alterar a geometria do sol, inspecionar `docs/assets/model_flat.glb`, `docs/assets/model_profundity.glb`, `public/models/sun-flat.glb`, `public/models/sun-depth.glb`, `scripts/prepare-sun-models.mjs` e `components/sun/SunPlate.tsx`. A alteração de espessura só será feita depois de identificar a transformação responsável e comparar a aparência em ângulos equivalentes.


## Evidência inicial — auditoria da marca

- `public/logo/mark.svg` mantém os mesmos caminhos geométricos do desenho-fonte `docs/assets/logo_desenho_svg.svg`; a diferença observada no código é normalização/limpeza do SVG, não um engrossamento evidente dos paths.
- O GLB `public/models/sun-depth.glb` tem o mesmo SHA Git do arquivo-fonte `docs/assets/model_profundity.glb` (13739784 bytes). Portanto, esse modelo de profundidade não foi alterado pelo pipeline versionado.
- O modelo plano derivado é separado e menor; não deve ser confundido com a geometria usada no render 3D principal.
- A aparência mais “cheinha” pode vir de iluminação, material, ângulo/perspectiva, escala de câmera ou comparação com a versão original em outro ângulo. Não há evidência suficiente para editar a malha neste momento.
- Próximo passo seguro: comparar capturas do render atual com o GLB-fonte em ângulo, escala e luz controlados. Só então ajustar material/iluminação/câmera ou, se a comparação provar, a geometria. Não modificar o GLB original por suposição.
