# Changelog

## 0.9.9 — 2026-12-07

Loja nova, Mercado Livre honesto e dependências em dia.

- **Livrarias Curitiba** (VTEX, catálogo legado): livraria com papelaria e material escolar. Frete real por CEP (caderno 10 matérias para 88010-000: R$ 18,70 e frete R$ 6,35, 8 dias úteis). Uma linha em `LOJAS_VTEX`.
- **Mercado Livre**: `/products/{id}/items` passou a dar 403 para o aplicativo e a API não entrega mais preço, o que fazia a loja aparecer "ok, 0 resultados". Agora, se todos os produtos da busca derem 403, `buscarPelaApi` lança `BloqueioError` e a loja aparece como **bloqueada**. Teste em `tests/unit/lojas-rede.test.ts`.
- Dependências: Next.js 15.5.28 -> 15.5.29 (corrige 3 avisos moderados de segurança) e `npm audit fix` (cross-spawn, undici, minimatch): de 9 vulnerabilidades para 0. Em dia dentro das faixas: Playwright 1.65.2, vitest 5.1.2, Tailwind 4.3.5, `@netlify/blobs` 11.1.12, lru-cache 11.5.4.
- Avaliadas e descartadas: Super Pague Menos (pouco estoque de papelaria, não entrega), Lepok (403), Papelaria Universitária (iSET, loja de arte com preços altos), Tilibra Express (marca única), Gimba (atacado B2B).
- Mantidos: Next.js 15 (16 exige migração), ESLint 9, TypeScript 5.9.

## 0.9.8 — 2026-12-03

Imagem de compartilhamento e link para o site principal.

- Nova `public/og.png` (1200x630, PNG leve) com a identidade do KitEscola; o layout raiz declara `og:image` (com largura, altura e texto alternativo) e `twitter:image`, e o cartão do Twitter passa a `summary_large_image`. URL absoluta: `https://kitescola.biazin.com.br/og.png`.
- Rodapé: links "Mais ferramentas gratuitas" (https://biazin.com.br/) e "KitEscola em biazin.com.br" (https://biazin.com.br/ferramentas/kitescola/). O beacon do Cloudflare segue no HTML.
- A CSP não mudou (a imagem é do próprio site, `img-src 'self'`) e `/og.png` é servido sem Turnstile, para os robôs de redes sociais.
- Testes: metadata com og:image/twitter:image e dimensões do PNG em `tests/unit/seo.test.ts`; `tests/e2e/compartilhamento.spec.ts` (metas, `/og.png` 200 `image/png`, links do rodapé).

## 0.9.7 — 2026-11-28

Métricas de visitas sem cookies, pelo Cloudflare Web Analytics.

- O layout raiz inclui o beacon (`<script defer ... data-cf-beacon>`) no HTML de todas as páginas. O token do site é público.
- A CSP libera `https://static.cloudflareinsights.com` em `script-src` e `https://cloudflareinsights.com` em `connect-src`; nada mais foi aberto.
- Testes: `tests/unit/analytics.test.ts` (beacon no layout e CSP) e `tests/e2e/beacon.spec.ts` (beacon e cabeçalho no HTML servido, sem violação de CSP no console).

## 0.9.6 — 2026-11-07

Visibilidade para agentes de IA (GEO).

- `robots.txt` libera os rastreadores de IA conhecidos (GPTBot, ClaudeBot, PerplexityBot, Google-Extended e outros), com `/api/` bloqueado para todos.
- Novo `/llms.txt` (padrão llmstxt.org): resumo do site, recursos, como rodar no computador e como os preços são consultados.
- Testes conferem os rastreadores no robots e o conteúdo do llms.txt.

## 0.9.5 — 2026-11-05

Rodapé com o link "This site is powered by Netlify" e link para o código de conduta, exigidos pelo programa de código aberto da Netlify. Novo `CODE_OF_CONDUCT.md` na raiz.

## 0.9.4 — 2026-10-30

Acabamento para buscadores (SEO), sem mudança de comportamento.

- Novos `/sitemap.xml` (a home, única página pública) e `/robots.txt` (libera o site, bloqueia `/api/` e aponta para o sitemap). Antes, `/sitemap.xml` dava 404.
- Title novo, com o termo de busca primeiro: "Comparar preço de material escolar · KitEscola" (46 caracteres).
- Meta description com 141 caracteres, canonical, Open Graph (`pt_BR`), cartão do Twitter e `robots: index, follow`.
- Dados estruturados JSON-LD `WebApplication` (gratuito, pt-BR).
- Textos centralizados em `src/lib/seo.ts`, com teste de tamanho e do conteúdo do sitemap e do robots.

## 0.9.3 — 2026-10-23

Atualização de dependências, sem mudança de comportamento.

- React e React DOM 19.1.9 -> 19.3.1.
- `@netlify/blobs` 11.1.4 -> 11.1.6; `@playwright/test` e `playwright-core` 1.63 -> 1.64.1; `@types/node` 24.13 -> 24.19.2.
- Mantidos: Next.js 15.5 (16 exige migração), ESLint 9 (o `eslint-config-next` 15 ainda não roda no ESLint 10), TypeScript 5.9 (7.0 é outro compilador).
- Testes (126), typecheck, build e e2e passam. `npm audit`: 0 vulnerabilidades.

## 0.9.2 — 2026-10-21

Correção de segurança.

- **A proteção anti-robô estava desligada em produção desde a 0.9.0** (14/10/2026). Duas causas se somaram:
  - O adaptador Next.js da Netlify copia o `.env.local` para dentro da função, e esse arquivo tinha `KITESCOLA_LOCAL=1`, que desliga a proteção no computador.
  - A trava "ignorar `KITESCOLA_LOCAL` na Netlify" dependia da variável `NETLIFY`, que só existe no build, não quando a função roda.
- `modoLocal()` agora também reconhece a função em execução (AWS Lambda: `AWS_LAMBDA_FUNCTION_NAME`, `LAMBDA_TASK_ROOT`, `AWS_EXECUTION_ENV`) e se recusa a desligar a proteção lá. Há teste de regressão.
- `KITESCOLA_LOCAL` saiu do `.env.local`. Agora fica no `.env.development.local` (só o `next dev` lê); `iniciar.bat` e o e2e já definem a variável sozinhos.
- Novo `npm run publicar`:
  - publica a partir de uma cópia limpa do git (worktree), sem nenhum `.env` local;
  - confere que nenhum `.env` foi para o deploy;
  - testa no site no ar que `/api/buscar` e `/api/passe` recusam quem não passou pelo Turnstile;
  - se alguma rota responder 200, volta sozinho para o deploy anterior.
- **Limites (Netlify Blobs) travavam a função** quando a proteção passou a valer de fato: o Blobs não responde dentro da função do Next.js na Netlify (nem com consistência `strong`, nem com `eventual`). Mudanças:
  - Cada operação tem prazo de 3 s.
  - Se o armazenamento falhar, os contadores seguem sem contar (com registro no log) em vez de bloquear todo mundo.
  - Novo **limite de rajada pela própria Netlify** (`netlify/edge-functions/limite-api.ts`): 20 chamadas por minuto por IP em `/api/*`, com resposta 429. Não depende de armazenamento.
  - A barreira principal continua sendo o Turnstile em cada busca.

## 0.9.1 — 2026-10-21

- Repositório público, com licença **MIT** e histórico novo, começando nesta versão. O histórico de desenvolvimento anterior (0.1.0 a 0.9.0) ficou num repositório privado.
- Páginas de teste da Amazon e da Kalunga (`tests/fixtures`) reduzidas aos cartões de produto. Saíram cabeçalho, scripts, formulários e dados de sessão anônima, e os arquivos caíram de 2,4 MB para 0,8 MB. Os testes dos parsers continuam os mesmos.
- Next.js 15.5.28 e `npm audit fix` (sharp, source-map-js, @vitest/mocker). `npm audit --omit=dev` sem vulnerabilidades. Resta só `braces` (alerta sem correção, para todas as versões), que entra apenas pelo plugin de ESLint, em desenvolvimento.
- Amazon online: segue desligada na Netlify (não há navegador). O caminho oficial agora é a **Creators API**, que substituiu a PA-API 5 em 2026 e exige conta no Amazon Associados com vendas indicadas.

## 0.9.0 — 2026-10-14

Correções de segurança (varredura de 2026-10-14; nenhum problema crítico ou alto).

- **Proteção exigida por padrão** (`src/lib/protecao.ts`): antes, sem `TURNSTILE_SECRET_KEY` a verificação ficava desligada, e só `KITESCOLA_EXIGIR_TURNSTILE=1` fechava a porta. Agora a proteção só é desligada com `KITESCOLA_LOCAL=1`, e essa variável é ignorada quando a função roda na Netlify. `KITESCOLA_EXIGIR_TURNSTILE` deixou de ter efeito.
- **Passe com nonce e limites de uso** (`src/lib/limites.ts`): cada passe vale no máximo 10 chamadas de `/api/otimizar` e `/api/importar`. Limite por IP por hora em cada rota (busca 60, passe 60, otimizar 60, importar 30). Os contadores ficam no **Netlify Blobs** (`@netlify/blobs`, nova dependência), porque a função roda em várias instâncias. Se o armazenamento falhar, a rota responde 503.
- **Nova rota `/api/passe`**: emite passe com Turnstile para a importação da planilha (que acontece antes da busca).
- **`/api/importar`**: exige passe; confere o tamanho antes de montar o formulário e corta o corpo que passar de 5 MB enquanto chega; lê no máximo 500 linhas por aba e 5 abas (`sheetRows`).
- **Entrada validada** (`src/lib/entrada.ts`): `/api/otimizar` confere cada oferta (antes, um `null` em `ofertas` dava erro 500); `sku` e `seller` só aceitam `^[\w-]{1,40}$` (vão para o corpo da simulação VTEX); fretes conferidos.
- **Erros sem detalhe técnico**: a busca não envia mais `String(e)` nem o texto de erro das lojas ao navegador; o detalhe vai só para o log do servidor.
- **Links dos resultados** só para `http:` e `https:` (`javascript:` vira texto sem link).
- **IP**: na Netlify, `x-forwarded-for` e `cf-connecting-ip` são ignorados (eram forjáveis). Fora dela, continuam como antes.
- **Pendência conhecida**: a CSP ainda tem `script-src 'unsafe-inline'`, necessário para o bootstrap do Next.js sem nonces. Não foi alterada nesta versão.
- Requisito: Node 22.12 ou superior (exigido pelo `@netlify/blobs`).

Para atualizar na Netlify: não definir `KITESCOLA_LOCAL`; conferir que `TURNSTILE_SECRET_KEY`, `NEXT_PUBLIC_TURNSTILE_SITE_KEY` e `KITESCOLA_SEGREDO` existem; `KITESCOLA_EXIGIR_TURNSTILE` pode ser removida.

## 0.8.0 — 2026-09-26

- **eFácil** incluída: busca pelos dados da página (nome, preço, disponibilidade, foto) e frete estimado. O cálculo de frete da loja exige sessão na plataforma dela.
- **Magalu** continua de fora: bloqueia (403) qualquer acesso automatizado, até navegador.
- Relevância: tesoura, lápis etc. de outros usos (unha, cabelo, costura, cozinha, maquiagem...) não passam mais por material escolar; "escolar" deixou de ser palavra obrigatória (ex.: "mochila escolar" aceita "Mochila Infantil").

## 0.7.0 — 2026-09-26

- **Shopee pronta** pela API oficial de afiliados (GraphQL `productOfferV2`, assinatura SHA256): busca por palavra-chave, link de afiliado e frete estimado por vendedor. Liga sozinha quando `SHOPEE_APP_ID` e `SHOPEE_SECRET` estiverem configurados.
- Lojas VTEX mais resistentes: um 403/429 passageiro é repetido uma vez; se a busca inteligente estiver bloqueada ou só devolver um redirecionamento (ex.: "caderno" → página de promoção), usa a busca do catálogo.
- **Le Biscuit removida**: o Cloudflare da loja barra requisições automatizadas de servidor de propósito.

## 0.6.0 — 2026-09-25

- Nova aba **Tudo em uma loja**: ranking de todas as lojas para a lista inteira, num pedido só, com o frete do carrinho completo confirmado pela loja e a diferença para o carrinho mais barato.
- Log da função: um resumo por busca (lojas, estado, ofertas e tempo de cada uma, sem IP nem CEP), para acompanhar pela Netlify.
- React 19.1.9 (o site recebeu varredura automática de "Server Actions"; o Next 15.5.26 já estava corrigido).

## 0.5.0 — 2026-09-25

- Pronto para rodar online (Netlify): `netlify.toml`, cabeçalhos de segurança (CSP, HSTS, nosniff) e rotas com limite de 60 s.
- Proteção anti-robô: cada busca exige um token do Cloudflare Turnstile, conferido no servidor. A busca devolve um passe assinado (HMAC, 10 min, preso ao IP) que libera o `/api/otimizar`. Online (`KITESCOLA_EXIGIR_TURNSTILE=1`), sem as chaves configuradas a busca fica fechada em vez de aberta.
- Online, a Amazon fica desligada (não há navegador na Netlify); o Mercado Livre vai pela API.

## 0.4.0 — 2026-09-25

- Quantidade maior que 1: busca também "kit <item>" em cada loja e escolhe o que sai mais barato no total (ex.: 10 colas → 1 kit com 12). O frete continua simulado com o que será comprado de fato.
- Carrinhos e tabela mostram a quantidade pedida, o tamanho do kit e o **preço por unidade**.
- Relevância: "cola bastão" não aceita mais bastão de cola quente para pistola (grupo quente/pistola/silicone só vale se o item pedir).

## 0.3.0 — 2026-09-25

- Mercado Livre pela **API oficial** (token de aplicativo, client_credentials): busca no catálogo filtrada por categoria e preço por vendedor, com "frete grátis" por anúncio. Acaba o bloqueio anti-robô e a busca completa cai de ~75 s para ~15 s. O navegador fica de reserva quando não há credenciais ou a API falha.

## 0.2.0 — 2026-09-25

- Comparação por loja: novas linhas **Frete** (valor, real/estimado e prazo) e **Total na loja**, com o menor total em destaque e aviso quando a loja não tem todos os itens.
- Melhores carrinhos: sempre até **3 opções** (mais barato; menos lojas; tudo em uma loja; e as próximas mais baratas), renomeadas depois da confirmação do frete.
- Frete VTEX por **pacote de vendedor**: comprar um item só não usa mais o rateio do frete (que saía mais barato que o real); em marketplace, cada vendedor paga o seu frete.

## 0.1.0 — 2026-09-24

Primeira versão.

- Lista de materiais: digitada, colada como texto livre ou importada de planilha (XLSX/XLS/ODS/CSV).
- Busca em 12 lojas: Kalunga, 9 lojas VTEX (Carrefour, Americanas, Atacadão, Ri Happy, PB Kids, Le Biscuit, Savegnago, Bistek, Giassi), Amazon e Mercado Livre (as duas últimas via Edge/Chrome).
- Frete real por CEP nas lojas VTEX (com entrega e preço regional conferidos por item); estimado nas demais.
- Opção de retirada grátis em loja.
- Otimizador de carrinho: mais barato no total, menos lojas e tudo em uma loja.
- Sugestões por série e itens complementares.
- Testes unitários com páginas reais salvas, e2e com lojas simuladas e script `sonda` para teste real.
