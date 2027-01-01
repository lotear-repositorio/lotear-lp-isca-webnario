## ⏳ Aguardando confirmação — 01/01/2027 (nova tela de obrigado)

**Arquivos:** `index.html`, `webinar/index.html` (rollback: commit `46eade5`).

Depois do cadastro aparece um só botão, "Quero meu guia no WhatsApp", que abre o WhatsApp com a mensagem já escrita. A automação "Funil de Webinar - Mandou Primeira Mensagem" na Clint reconhece o texto "Oi! Me inscrevi no Webinar": não mudar um sem o outro.
- Saem os botões "Confirmar presença" e "Talvez" e a espera de 15 s. `webinar_presenca` fica "Não respondeu" para novos cadastros.
- `/r/`, `/sala-admin` e `functions/` sem mudança.
- `lotear_audit.py`: 28/28 na principal; 24/28 em `/webinar`, como antes.

---

## ⏳ Aguardando confirmação — 22/12/2026 (contraste, ícone e foto)

**Arquivos:** `webinar/index.html`, `favicon.ico` (novo), `assets/viviane.webp` (novo) (rollback: commit `10d60fe`).

Na página `/webinar`: letra do botão escura, rodapé mais claro e foto em webp. `favicon.ico` vale para o site inteiro.
`index.html`, `functions/` e o link da sala sem mudança. Publicado com o ok do Carlos, com os anúncios em análise na Meta.

---

## ⏳ Aguardando confirmação — 22/12/2026 (página da aula em /webinar)

**Arquivos:** `webinar/index.html` (novo), `functions/api/update-webinar.js`, `webinar-admin.html` (rollback: commit `28f80ce`).

Página só para anúncios novos (`noindex`). A principal, `/r/` e `/sala-admin` não mudaram.
- Mesmo envio da principal: `/api/lead`, tag, data, eventos do Pixel, campos e WhatsApp. Só mudam `page_url` e `event_id`.
- A troca de data no admin grava nas duas páginas; se a segunda falhar, o painel avisa.
- `lotear_audit.py` na página nova: 24/28; os 4 ❌ conferem textos da página principal. `index.html` sem mudança.

---

## ✅ Confirmado resolvido — 15/12/2026 (legenda do R2V)

> Confirmado por Carlos em 15/12/2026, após ver na página: "Apareceu, ok".

**Arquivos:** `index.html` (rollback: commit `ee66d72b95bc09b56c1d5170432db4de18ebbd61`,
`index.html` SHA `c4b682492e04331eac4c1254bb5a33cbf2943c6b`)

Aprovado por Carlos antes do fim da janela de medição (22/12), por ser correção de erro.
Única mudança visível: no glossário, `R2V` passa de "Residencial de 2 Vias" (errado) para "Residencial Vertical".
Considerar esta data ao ler a conversão de 15/12 a 22/12.

`lotear_audit.py`: 28/28.

---

## ✅ Confirmado resolvido — 15/12/2026 (SEO e IAs, parte A)

> Confirmado por Carlos em 15/12/2026, após abrir a página no ar: "ok".

**Arquivos:** `index.html` (só o `<head>`), `functions/api/update-webinar.js`, `functions/sala-admin/index.js`,
`_headers`, `robots.txt`, `sitemap.xml` (rollback: commit `3c88ead5c07040d5974c3c14723ac0549d29fb7e`,
`index.html` SHA `5e2b4656029554746cedf3dd0e0abba9c5b83946`)

Aprovado por Carlos em mockup. Nada muda no que o lead vê.
- JSON-LD do Webinar com a data certa e quem apresenta; JSON-LD novo com Lotear, CRECI, Instagram e Viviane.
- A troca semanal no /admin grava a data também no `startDate` do JSON-LD (lido por Google e IAs sem JavaScript).
- `sitemap.xml` com o guia.
- `noindex` nas telas de admin, no PDF do guia e nos `.md`. `robots.txt` sem `Disallow`, para o robô conseguir ler o `noindex`.

`lotear_audit.py`: 28/28. Cadastro simulado em 3 semanas: `tag_data`, `data_hora_webinar`, Pixel e link da agenda idênticos à versão anterior.
Falta conferir: a próxima troca real de data no /admin.

---

## ✅ Confirmado resolvido — 15/12/2026 (ordem das seções)

> Confirmado por Carlos em 15/12/2026, após cadastro real pelo celular: "Tudo testado ate o item 5. Perfeito, muito rapido e sem erros. Agendamento no google certinho".

**Arquivos:** `index.html` (rollback: commit `7af05c018355202168314d90f70b059129ea6519`, `index.html` SHA `1b0f14205a140fc991779c8c188e7817cf40f43a`)

Aprovado por Carlos em mockup: seção "No Webinar, você vai ver" (com Viviane)
sobe para logo depois do cadastro, antes de "O que você vai aprender".
Só mudou o bloco de lugar. Nenhum texto, estilo ou script alterado.

`lotear_audit.py`: 28/28. Teste em navegador (390px) com envio e Pixel simulados: OK.

---

## ✅ Confirmado resolvido — 15/12/2026 (conversão e Webinar)

> Confirmado por Carlos em 15/12/2026, após cadastro real pelo celular: "Tudo testado ate o item 5. Perfeito, muito rapido e sem erros. Agendamento no google certinho".

**Arquivos:** `index.html`, `assets/viviane.jpg` (rollback: commit `9c765ca8484b4b709cd38af68239172cbe0b9f96`,
`index.html` SHA `5a04220f029db3f4369c3111d7e2c53030dcd01c`)

Aprovado por Carlos em mockup:
- Botão envia no primeiro toque (erro de `btn` indefinido) e trava contra toque duplo.
- `name`/`autocomplete` nos campos; máscara aceita telefone preenchido com +55.
- Celular: cadastro inteiro na primeira tela; Webinar e data no selo do topo.
- Seção "No Webinar, você vai ver" com Viviane Rodrigues (foto e experiência).
- Tela pós-cadastro com dia, horário, temas e "Colocar na minha agenda".
- Depoimento fictício removido (botão flutuante do WhatsApp passa a surgir no rodapé ou aos 30s).
- Textos: aviso do WhatsApp, "Webinar", acentos, e 5 frases sem vocabulário financeiro.
- Rodapé com CRECI e Política de Privacidade.

`lotear_audit.py`: 28/28. Teste em navegador (390px) com envio e Pixel simulados: OK.
Em observação: contagem de leads no Gerenciador de Anúncios (conferir em 16/12).

---

## ⏳ Aguardando confirmação — 15/12/2026 (senha no /admin)

**Arquivos:** `functions/api/update-webinar.js`, `admin.html`, `admin/index.html`,
`webinar-admin.html` (rollback: commit `7decfb7762be4278a59f1d525cdfbeb5f8220103`)

`POST /api/update-webinar` não pedia senha e gravava `date`/`time` sem validar
no `index.html`. Agora exige a senha `ADMIN_PASSWORD` (a mesma do `/sala-admin`)
e só aceita data `dd/mm/aaaa` e hora `hh:mm`. As 3 páginas de admin ganharam
o campo Senha. `index.html` não foi alterado.

---

## ✅ Timeout ajustado para 15s — 12/08/2026

**Commit:** `index.html`: `3b249f1` (rollback SHA: `5532a3355c3cfeac53cef9c2d961ab1f8f772441`)

Carlos reportou que muitos leads não estavam respondendo a tempo — 5s
era curto demais pra ler a pergunta e decidir entre os 2 botões.
Aumentado pra 15s. Diff de 1 caractere (`5000` → `15000`).

`lotear_audit.py`: 28/28. Sem mudança de comportamento além do tempo.

---

## ✅ Confirmado por Carlos — 12/08/2026

> "Ok! Esta foi comitado assim? ja esta tudo certo?" — confirmado.

**Commit:** `index.html`: `a61674a` (rollback SHA: `b9effea55e64f983cab603c7e4730907bb73e9cb`)

Erro achado por Carlos antes do teste: o redirecionamento direto usava
o link do botão flutuante (`wa-float`, `wa.link/dq4v89`) em vez do link
correto da tela de sucesso (`wa-cta-btn`, `wa.link/wwr04p`), que é o
fluxo já validado. Corrigido — 1 linha alterada, resto intocado.

`lotear_audit.py`: 28/28. Diff de 1 linha, confirmado.

Continua ⏳ aguardando teste de Carlos em Android, iPhone e via DM do
Instagram — só agora com o link certo.

---

## ✅ Confirmado por Carlos — 12/08/2026 (redirect + timeout)

**Commit:**
- `index.html`: `323a368` (rollback SHA: `7c0c38c2e004f0aff8c235e1690bc3fa734629f6`)

### Clique nos botões vai direto pro WhatsApp + timeout de 5s

Objetivo: garantir que 100% dos leads cheguem no WhatsApp, mesmo quem
não clica em "Confirmado" nem "Talvez" na tela de confirmação de
presença. Antes dessa mudança, quem não clicava ficava preso na tela
indefinidamente, sem nunca ver o botão de sucesso do WhatsApp.

**O que muda:**
- Clique em "Confirmado" ou "Talvez" → cancela o timer, grava no
  Clint (igual antes), e redireciona direto pro WhatsApp
  (`window.location.href`), pulando a tela de sucesso intermediária
- Se ninguém clicar em 5 segundos → timer revela a tela de sucesso
  normal, com botão manual do WhatsApp — **não redireciona sozinho**,
  só evita que a pessoa fique presa na tela

**Por que não auto-redireciona no timeout:** navegadores mobile
bloqueiam redirecionamento automático sem gesto direto do usuário.
Fazer isso no timeout arriscaria falhar silenciosamente em alguns
aparelhos, sem erro visível. O redirecionamento direto só acontece
no clique real (gesto do usuário), que não tem essa restrição.

**O que NÃO muda:** pixel, CAPI, link da página, `/admin`
(`webinarDate` idêntico, testado), campo `webinar_presenca`, blocos
protegidos (SCROLL-FIX, WA-FLOAT).

**Validação técnica feita:**
- `lotear_audit.py`: 28/28
- `node --check` — sintaxe OK
- Simulação isolada da lógica (clique vs. timeout) — sem conflito
  entre os dois caminhos
- Diff final: só as linhas da mudança pretendida

**Confirmado:**
- Links finais verificados direto na fonte (sem cache): Confirmado/Talvez
  → `wa.link/wwr04p`, botão flutuante → `wa.link/dq4v89` (correto,
  intocado)
- Carlos validou e aprovou

---

## ✅ Confirmado por Carlos — 05/08/2026 (4)

**Commits:**
- `index.html`: `5788c83` (rollback SHA: `75827f26a1dd45e555d478719d14f2c763703fb4`)

### Card 03 (Benefícios) — adiciona NR ao texto

Segundo lugar na página que enumera as siglas, achado por Carlos após o
commit do glossário. Card "03 · O glossário do mercado" na seção de
Benefícios cita as siglas em texto corrido — estava desatualizado desde
a adição do pill NR.

```
Antes: "HIS, HMP e R2V — o que cada sigla significa..."
Depois: "HIS, HMP, R2V e NR — o que cada sigla significa..."
```

**Nota operacional:** durante a preparação deste commit, a leitura via
`raw.githubusercontent.com` retornou conteúdo desatualizado (cache de CDN,
~alguns minutos de atraso) sem o pill NR do commit anterior — a leitura
via `api.github.com/contents` (sem cache) confirmou o conteúdo real antes
de aplicar o diff. Nenhum dado foi perdido; SHA reconfirmado 2x antes do
PUT.

**Validação técnica:**
- `lotear_audit.py`: 28/28
- `node --check` — sintaxe OK
- Diff final: 1 linha alterada, nada mais

---

## ✅ Confirmado por Carlos — 05/08/2026 (3)

> "Li e esta ok"

**Commits:**
- `index.html`: `e558414` (rollback SHA: `893d74063a165247232c66c3cac0f9b83e4dcebc`)

### Glossário — adiciona sigla NR

Adicionado 4º pill no glossário (`.gloss-pills`), mesmo padrão visual dos
existentes (HIS, HMP, R2V):

```
NR → Não Residencial
```

**O que NÃO mudou:** CSS do componente, layout, regex do `/admin`.

**Validação técnica:**
- `lotear_audit.py`: 28/28
- `node --check` — sintaxe OK
- Nenhum commit concorrente entre leitura do SHA e o PUT

---

## ✅ Confirmado por Carlos — 05/08/2026 (2)

> "Ok! validado"

**Commits:**
- `index.html`: `b6d3f4c` (rollback SHA: `7972e369245cebe59ce12687cc97b1efdd559cb2`)

### Compliance no depoimento + seção FAQ

**O que mudou:**
- Depoimento de Ricardo M.: "impacto no retorno" → "impacto no valor" — "retorno" é
  palavra proibida pela política de compliance da Lotear, estava ao vivo desde antes
  desta sessão
- Nova seção FAQ com 4 perguntas (gratuidade, contato comercial pós-cadastro,
  necessidade de capital imediato, atendimento fora de SP) — inserida entre o
  glossário e o footer
- Decisão explícita de Carlos: **não incluir a palavra "investidor" em nenhum lugar
  visível da página** — risco de Special Ad Category "Financial Products and
  Services" empilhar em cima de "Housing" (já declarada), o que restringiria
  segmentação por idade/gênero/CEP — quebraria a estratégia de segmentação por
  faixa etária em uso hoje

**O que NÃO mudou:**
- Regex do `/admin` (`webinarDate`) — testado, idêntico
- 0 ocorrências de "investidor" na página, mantido assim
- Rótulo do depoimento já estava "Comprador", não precisou de correção

**Validação técnica:**
- `lotear_audit.py`: 28/28
- `node --check` — sintaxe OK
- Nenhum commit concorrente entre leitura do SHA e o PUT

---

## ✅ Confirmado por Carlos — 05/08/2026

> "Funil de Webnario - Presença é so o nome de exibição ... e esse é mapeado para o que vem do webinar_presenca"

Testado no mobile: fluxo completo confirmado (formulário → confirmação →
Clint com campo `webinar_presenca` chegando corretamente, valor "Confirmado"
validado no card do Clint).

**Commits:**
- `functions/api/lead.js`: `47a5bb8` (rollback SHA: `87b7a5d7e879c1a6fd37870394912641538fc91d`)
- `functions/api/confirm-presence.js` (novo): `d9a967e` (rollback: deletar o arquivo)
- `index.html`: `4821aad` (rollback SHA: `0102530a86f416604e5fe8220bd41aaaeb2a6be5`)

### Passo de confirmação de presença no webinário

Objetivo: elevar taxa de comparecimento (hoje ~10%) transformando a inscrição
no webinário de passiva (bundle automático com o guia) para ativa (a pessoa
confirma ou sinaliza "talvez").

**O que muda:**
- Novo passo entre o submit e a tela de sucesso: card "Confirma sua presença?"
  com botões Confirmar presença / Talvez
- Não bloqueante — se a pessoa fechar a aba, o fluxo de WhatsApp de sempre
  dispara normalmente (a chamada `/api/lead` já ocorreu antes desse passo)
- Novo campo `webinar_presenca` no Clint: `Confirmado` | `Talvez` | `Não respondeu`
  (default `Não respondeu` no backend, cobre quem não interage)
- Novo endpoint `POST /api/confirm-presence`: recebe `{phone, webinar_presenca}`,
  repassa pro mesmo webhook Clint (upsert por telefone) — chamada leve,
  `.catch()` silencioso, mesmo padrão de graceful degradation do Z-API

**O que NÃO muda (verificado antes do commit):**
- `webinar_accept` continua fixo em `'Sim'` no CAPI — não mexido
- Regex do `/admin` (`webinarDate:{date:'...',time:'...'}`) — string idêntica
  byte a byte antes/depois, testado com diff
- 8 eventos Pixel/CAPI existentes — nenhum novo disparado, nenhum alterado
- Blocos protegidos SCROLL-FIX, WA-FLOAT, PIXEL BUFFER — intactos
- CTA, H1, formulário de 3 campos — sem alteração de copy nesta entrega

**Validação técnica feita:**
- `lotear_audit.py`: 28/28 (antes e depois do fetch do SHA final)
- `node --check` nos 3 arquivos — sintaxe OK
- Diff da string `webinarDate` — idêntica
- Reconferido: nenhum commit concorrente entre a leitura do SHA e o PUT

**Resolvido:**
- Confirmação visual de Carlos no mobile — OK
- Campo Clint confirmado: "Funil de Webnario - Presença" é o nome de exibição
  do campo `webinar_presenca` — mapeamento correto, sem ambiguidade

---

## ✅ Confirmado por Carlos — 18/07/2026 (6)

> "ok"

PageSpeed Insights: Navegação agêntica 2/3 → 3/3.

**Commits:**
- llms.txt (novo): `d4673e7` (SHA: `d4673e72669cb86f49ada93503160607b9711818`)
- **Rollback:** deletar o arquivo llms.txt

### SEO — llms.txt (categoria "Navegação agêntica" do PSI, experimental)

Único item reprovado dos 3 avaliados nessa categoria nova do PageSpeed
Insights. Os outros 2 (WebMCP) ficam fora da pontuação — protocolo
nascente, sem adoção real ainda, não mexemos.

**Impacto no lead: zero** — não toca em `index.html`, arquivo novo isolado.

**Teste local:** servido como `text/plain`, status 200, H1 e link presentes

---

## ✅ Confirmado por Carlos — 18/07/2026 (5)

> "ok"

PageSpeed Insights: SEO 92 → 100.

**Commits:**
- robots.txt (novo): `51b6360` (SHA: `51b6360181d8d272be87b891cace8c9556644d9f`)
- **Rollback:** deletar o arquivo robots.txt

### SEO — robots.txt real

PageSpeed Insights apontava "robots.txt não é válido" — a rota caía no
fallback do SPA e devolvia `index.html` como se fosse o robots.txt.
Criado arquivo `robots.txt` de verdade na raiz, com bônus de bloquear
indexação de `/admin`, `/admin.html`, `/webinar-admin.html`, `/sala-admin`.

**Impacto no lead: zero** — não toca em `index.html`, arquivo novo isolado.

**Teste local:** servido como `text/plain`, status 200, conteúdo correto

---

## ✅ Confirmado por Carlos — 18/07/2026 (4)

> "sim"

Lighthouse (Desempenho): 72 → 85. LCP 2,1s 🟢, FCP 1,3s 🟢, CLS 0,001 🟢
(confirma que o H1 não sofreu layout shift). Cadeia de fontes bloqueando
renderização sumiu da árvore crítica; latência do caminho crítico caiu de
626ms para 435ms.

**Commits:**
- index.html: `97cae07` (SHA: `97cae07d922c74ca6fe8d18154d7cd678c00babf`)
- **Rollback index.html:** `aa67f14493bef372da9e3f6916bc9a6850684ece`

### Performance — Google Fonts assíncrono

Lighthouse apontou "Solicitações que bloquearam a renderização" no CSS das
fontes, 1.610ms de economia estimada. Troca o `<link rel="stylesheet">`
bloqueante pela técnica padrão preload + `media=print`/`onload` swap +
fallback `<noscript>`.

**Trade-off avisado ao Carlos:** texto pode aparecer um instante em fonte
de sistema antes de trocar pra Playfair Display/DM Sans (FOUT). H1 usa
`<br>` manual — confirmado que as 3 linhas não mudam mesmo com a troca de fonte.

**Impacto no lead: zero** — nenhum bloco protegido, form ou tracking alterado.

**Auditoria:** `lotear_audit.py` 28/28 ✅
**Teste local:** zero erros de console, `font-family` aplicada corretamente,
H1 com 2 `<br>` intactos verificado em mobile (375×812) e desktop

---

## ✅ Confirmado por Carlos — 18/07/2026 (3)

> "ok Ficou mais rapido"

**Commits:**
- index.html: `89af6d0` (SHA: `89af6d0028abafffdf355bb31f7cf09ca716d4e8`)
- **Rollback index.html:** `418b20229df9f35c7aa3f34047c66160eefbb956`

### Performance — preconnect Google Fonts

Adiciona `<link rel="preconnect">` para `fonts.googleapis.com` e
`fonts.gstatic.com` antes do stylesheet de fontes. Reduz latência de
DNS/TLS na primeira busca das fontes (Playfair Display, DM Sans, DM Mono).

**Impacto no lead: zero** — só 2 tags de rede no `<head>`, nenhum bloco
protegido, form ou tracking alterado.

**Auditoria:** `lotear_audit.py` 28/28 ✅
**Teste local:** zero erros de console, preconnects presentes no DOM

---

## ✅ Confirmado por Carlos — 18/07/2026 (2)

> "Confirmado"

Preview testado no WhatsApp após habilitar "Prévia de link" nas configurações
de privacidade do app (estava desligado — configuração do cliente, não do
site). Com a opção ligada, imagem/título/descrição aparecem corretamente.

**Commits:**
- index.html + assets/og-image.jpg: `29f0d7a` (SHA: `29f0d7afb5dd60e9f64a713dafe38cb127631d15`)
- **Rollback index.html:** `e07fc5efd92f35d41c4beb97f80532a8f529c78d`

### SEO — og:image e twitter:image

Complementa o commit anterior (`7acf8e1`), que ficou sem imagem. Adiciona
`assets/og-image.jpg` (foto do hero, 1200×630, 102KB) e referencia em
`og:image`/`twitter:image`. `twitter:card` sobe de `summary` para
`summary_large_image`.

**Impacto no lead: zero** — só adiciona um arquivo estático novo e 6 meta tags.
Nenhum bloco protegido, form ou tracking alterado.

**Auditoria:** `lotear_audit.py` 28/28 ✅
**Teste local:** imagem carrega 200 / image/jpeg / 102721 bytes, zero erros de console

---

## ✅ Confirmado por Carlos — 18/07/2026

> "Visualmente esta certo"

**Commits:**
- index.html: `7acf8e1` (SHA: `7acf8e1da4d50a2962cac50561b42cbf4e6df61e`)
- **Rollback index.html:** `42ec88edb7890fdbd68ee09ca465081d1291bfd8`

### SEO — meta description, Open Graph, Twitter Card e Event schema (JSON-LD)

**Objetivo:** habilitar preview correto do link (WhatsApp/Instagram/Facebook) e
rich result de evento no Google, sem depender de banco/CMS.

**O que mudou (só adições no `<head>` + 1 função JS):**
- `meta description` + `link rel="canonical"`
- `og:*` e `twitter:*` (sem `og:image` ainda — pendente imagem 1200×630)
- `<script type="application/ld+json" id="event-schema">` com Event schema
- `_updateEventSchema()`: lê `CONFIG.webinarDate` (a mesma variável que o
  `/admin` já atualiza via `update-webinar.js`) e recalcula o `startDate`
  em toda carga de página — acompanha as trocas semanais de data automaticamente

**Impacto no lead: zero**
- Nenhum bloco protegido (SCROLL-FIX, WA-FLOAT, tracking, form) alterado
- Nenhuma nova requisição de rede — tudo inline no mesmo HTML
- `functions/api/update-webinar.js` não foi tocado (caminho de escrita no GitHub intacto)
- +1KB gzip no documento (68906 → 69967 bytes)

**Auditoria:** `lotear_audit.py` 28/28 ✅
**Teste local:** servidor estático com JS executando — zero erros de console,
JSON-LD válido, `_updateEventSchema()` testado com data simulada (29/07/2026 21:30)
recalculando `startDate` corretamente

---

## ✅ Confirmado por Carlos — 29/06/2026

**Commits:**
- index.html: `27ad48302b88` (SHA: `4ffa67cfc306a037271529f99cfda1b3401f3ea7`)
- functions/api/lead.js: `7b7eb9ca18d4` (SHA: `769c428225d85fa11b6081a69bd346ca8a148310`)
- functions/api/pixel.js: `9d808e22aa52` (SHA: `74c2b6b0ececb81f7c68e812ae23619d50d2b90c`) — NOVO
- **Rollback index.html:** `04a03780fd0375b6e1de7f737a8ca553678fa444`
- **Rollback lead.js:** `4119ca81a1091e38c4d534e7f6c174a6e413b888`
- **Rollback pixel.js:** deletar o arquivo

### Pixel Buffering — Enriquecimento CAPI de eventos de topo de funil

**Objetivo:** Elevar EMQ de PageView/ScrollDepth/ViewContent/AddToWishlist/InitiateCheckout
de 6.1-6.5 para ~8.5 via reenvio CAPI com dados completos do lead no submit.

**Arquitetura (3 peças):**
- `index.html`: STATE._evBuf + _bufPixel() + hooks nos 4 eventos + buffered_events no payload
- `functions/api/pixel.js` (novo): armazena eventos no Cloudflare KV por chave fbp:{_fbp}
- `functions/api/lead.js`: enrichBufferedEvents() + context.waitUntil()

**Cloudflare KV configurado:**
- Namespace: `lotear-pixel-buffer`
- Binding: `PIXEL_BUFFER_KV`
- TTL por sessão: 7200s (2h)
- Limite: 20 eventos por sessão

**Impacto no lead: zero**
- _bufPixel() é fire-and-forget com .catch() silencioso
- enrichBufferedEvents roda em background via context.waitUntil()
- Frontend recebe Response no mesmo tempo de hoje
- Falha em qualquer ponto = silenciosa, Lead/CR não afetados

**Code review:** 63/63 + auditoria 28/28 — zero bloqueantes, zero avisos

---

## ✅ Confirmado por Carlos — 28/06/2026 (~12:40h)

**Commits:**
- index.html: `895f2c93866e...` (SHA: `fa9a415cd5913f1d44185b2546b44615e2c0bc76`)
- functions/api/check-whatsapp.js: `b3a986076229...` (criado anteriormente)
- **SHA anterior index.html (rollback):** `4e41464515763438cfd7532da52ca93d95d0d00e`

### Validação WhatsApp via Z-API — v2 (corrigida)

**Problema da v1 (madrugada 28/06):** quebrou máscara de telefone e botão WA no iOS Safari.
Causa raiz: DOMContentLoaded aninhado + segundo listener input no campo fw.
Rollback imediato executado às ~03h.

**v2 implementada com protocolo correto:**
- Zero novo DOMContentLoaded
- Zero segundo listener input no fw
- Blur listener e variáveis de estado no escopo global, antes do DCL
- Reset _waState dentro do listener input existente (antes de setSelectionRange)
- Auditoria: 40/40 (28 originais + 12 regras anti-conflito iOS)

**Checklist mobile confirmado por Carlos:**
- ✅ Máscara (21) 99443-9393 funcionando no iOS
- ✅ Cursor preservado ao apagar dígito do meio
- ✅ Ícone ✓ verde ao sair do campo com número válido
- ✅ Borda âmbar + mensagem com número sem WA
- ✅ Submit bloqueado com número inválido
- ✅ Botão WA aparece (scroll e 30s)
- ✅ Sem scroll infinito
- ✅ Success state funcionando
- ✅ Chrome Android — mesmo comportamento

### Rollback disponível
`git revert 895f2c93866e` ou SHA anterior: `4e41464515763438cfd7532da52ca93d95d0d00e`

---

## ✅ Confirmado resolvido por Carlos — 27/06/2026

**Commits:**
- index.html: `8968fa716a5e5a9215639270677ea78369a6adc2` (SHA: `3f8cf495856c6a579733cc17acbc4f5d2b428153`)
- lotear_audit.py: `fbf0e07b10b4d3837ddea309a25a0bf2be787b27` (novo arquivo)
- CLAUDE.md: `0c3a0b74c1acdb29ffd7f3e5a1efe9545bd67e06` (novo arquivo)

**SHA anterior index.html (rollback):** `d153cbf0b54740b7ae4865378f231500e95db90a`

### 3 entregas neste commit

**1. Fix — Máscara de telefone (backspace)**
- **Causa:** listener `input` reescrevia o campo inteiro e jogava cursor para o final
- **Sintoma:** impossível corrigir dígitos antes do traço com backspace
- **Fix:** `digitsBeforeCursor` calculado antes de reformatar → `setSelectionRange` restaura posição exata após reformatação

**2. Proteção — Comentários de seção no CSS**
- `/* ═══ SCROLL-FIX — NÃO REMOVER ESTE BLOCO ═══ */` ao redor dos blocos de scroll
- `/* ═══ WA-FLOAT — NÃO REMOVER ESTE BLOCO ═══ */` ao redor do CSS do botão WA
- Qualquer edição que remover esses blocos aparece visivelmente no diff do GitHub

**3. Protocolo permanente — `lotear_audit.py` + `CLAUDE.md`**
- `lotear_audit.py`: 28 itens verificados automaticamente. Uso: `python3 lotear_audit.py /tmp/index_novo.html`
- `CLAUDE.md`: protocolo de desenvolvimento gravado no repo — blocos protegidos, restrições de vocabulário, elementos críticos, rollback

### Auditoria pré-commit
28/28 ✅

### Rollback
`git revert 8968fa716a5e5a9215639270677ea78369a6adc2`
SHA anterior: `d153cbf0b54740b7ae4865378f231500e95db90a`

---

## ✅ Confirmado resolvido por Carlos — 27/06/2026

**Commit:** 35b8add8233d80ddf6d6e8d47caefa3ae1bcec71
**SHA anterior (rollback):** f1d5757f06c11bea3ff48b8c87b1625390aa6b66

**Motivo:** Fix definitivo multicamada do scroll infinito mobile (iOS Safari)

### Por que reaparecia
iOS Safari ignora `overscroll-behavior-y:none` sozinho em determinadas condições.
Edições anteriores removiam partes do CSS ao limpar blocos do modal, quebrando a proteção.

### Solução multicamada — 5 camadas independentes
| Camada | O que faz | Onde |
|---|---|---|
| 1 | `html{overflow-y:scroll}` — força scroll no elemento raiz | CSS |
| 2 | `html,body{height:100%}` — ancora ao viewport | CSS |
| 3 | `body{overflow-y:auto;-webkit-overflow-scrolling:touch;position:relative}` | CSS |
| 4 | `overscroll-behavior-y:none` em html, html,body e body | CSS (3 ocorrências) |
| 5 | `touchmove` + `preventDefault` no body/html | JS |

Com 5 camadas, a remoção de qualquer uma delas não quebra o comportamento.

### Impacto
Zero em tracking, wa-float, formulário, conversão, webinário.

### Rollback
`git revert 35b8add8233d80ddf6d6e8d47caefa3ae1bcec71`
SHA anterior: `f1d5757f06c11bea3ff48b8c87b1625390aa6b66`

---

## ✅ Confirmado resolvido por Carlos — 27/06/2026

**Commit:** 222583465d74377b0e301ff62eb8809a3908452b
**SHA anterior (rollback):** b8f422ccac3fa8c357097652d4fe56ef70b8f647

**Motivo:** Restauração de conversão — gap criativo/página corrigido

### Diagnóstico
Conversão caiu de 30% → 8% após mudanças do webinário.
Causa raiz: mismatch de expectativa — criativo promete guia simples,
LP pedia guia + webinário + empreendimento antes de o lead preencher.

### 4 mudanças cirúrgicas
1. **H1** restaurado: "O mapa certo para comprar Studios em São Paulo."
2. **form-sub** restaurado: "...receba o guia direto no WhatsApp em instantes."
3. **CTA** restaurado: "Baixar o guia agora"
4. **wb-box** reposicionado: antes dos campos → após o botão (bônus pós-decisão)

### Auditoria pré-commit: 23/23 ✅
Todos os itens críticos verificados programaticamente antes do commit:
overscroll (html+body), wa-float (CSS+visible+JS), tracking (pixel+CAPI+eventIds),
sem modal/wcChecked/acceptWebinar, 3 campos, success-state, webinar-confirm-note.

### O que NÃO mudou
webinar_accept=Sim automático, tag_data, eventIdLead/CR, ln condicional,
Meta Pixel 2152403845552453 — inscrição no webinário mantida intacta.

### Rollback
`git revert 222583465d74377b0e301ff62eb8809a3908452b`
SHA anterior: `b8f422ccac3fa8c357097652d4fe56ef70b8f647`

---

## ✅ Confirmado resolvido por Carlos — 27/06/2026

**Commit:** 9351b00d47ab207b953816f05c65784a40d0c8da
**SHA anterior (rollback):** 3f8cf495856c6a579733cc17acbc4f5d2b428153

### Mudanças
1. **Link WA:** `wa.link/tollet` → `wa.link/dq4v89` (número com automação Clint)
2. **Trigger WA:** `setTimeout(3s)` → `IntersectionObserver` no footer
   - Botão aparece apenas quando lead rola até o final da página
   - `waObserver.disconnect()` após aparecer — fica fixo
   - Fallback: 90% de scroll se footer não for encontrado

### Auditoria pré-commit: 28/28 ✅

### Rollback
`git revert 9351b00d47ab207b953816f05c65784a40d0c8da`

---

## ⏳ Aguardando confirmação — 2026-06-27 (6)

**Commit:** 6625d62cba6650a174bc72e78f4aa5478b7e5116
**SHA anterior (rollback):** 833cce421a30de427f33a56e8bf2f151dc8d353a

### Mudança
WA trigger: footer-only → 30s + scroll até depoimento (combinados)
- Gatilho 1: 30 segundos de permanência na página
- Gatilho 2: scroll até .testimonial-block
- Flag waShown evita duplo disparo
- Auditoria: 28/28 ✅

### Rollback
`git revert 6625d62cba6650a174bc72e78f4aa5478b7e5116`

---

## ⏳ Aguardando confirmação — 2026-06-28

**Commits:**
- index.html: `2917e821e810...` (SHA: `38e040c085e82e388535049f5528c296f13eef67`)
- functions/api/check-whatsapp.js: `b3a986076229...` (novo arquivo)
- **SHA anterior index.html (rollback):** `4e41464515763438cfd7532da52ca93d95d0d00e`

### Funcionalidade: Validação WhatsApp via Z-API

**Fluxo (Opção A — conforme decisão de Carlos):**
1. Lead preenche WhatsApp e sai do campo (blur) → valida automaticamente
2. Lead não saiu do campo → valida no momento do clique em Baixar
3. Número SEM WhatsApp confirmado → submit bloqueado + mensagem âmbar
4. Z-API indisponível → graceful pass (campanha nunca para)

**4 inserções cirúrgicas (zero remoções):**
- CSS: estados wa-validating / wa-valid / wa-invalid + spinner
- HTML: 3 ícones de estado + mensagem de erro no campo fw
- JS: IIFE _validate() + blur listener + reset ao editar
- submitLead: lógica Opção A antes da validação básica

**Performance:** zero bibliotecas novas, zero requests extras no load.
Credenciais Z-API server-side (Cloudflare env vars — nunca no frontend).

**Auditoria:** 28/28 ✅ + 28 verificações extras ✅

**Para ativar completamente:**
O Cloudflare já tem as variáveis de ambiente configuradas:
- ZAPI_INSTANCE_ID, ZAPI_TOKEN, ZAPI_CLIENT_TOKEN ✅

**Verificar após deploy:**
- Scroll infinito: ok (SCROLL-FIX intacto)
- Botão WA: ok (WA-FLOAT intacto)
- Validação WA: preencher telefone, sair do campo, verificar ícone

### Rollback
`git revert 2917e821e810` — SHA anterior: `4e41464515763438cfd7532da52ca93d95d0d00e`

---

## ✅ Sessão encerrada — 27/06/2026

**Decisões confirmadas por Carlos:**
1. **Empreendimento ao vivo (webinário 01/07):** genérico — sem nomear NIK ou ON Paulista. Mensagens D+2 e D+3 referenciam "empreendimento da curadoria Lotear".
2. **Template A:** Opção B — Utility mínimo entrega o guia e confirma inscrição. Marketing D+0 separado 2h depois faz o gancho do webinário e pede interação (abre janela de conversa para os Marketing seguintes funcionarem).
3. **Confirmação visual:** scroll infinito, WA flutuante, whatsapp-note, 1 negócio no Clint — todos ok.

**Estado da LP — SHA final: b8f422ccac3fa8c357097652d4fe56ef70b8f647**
Tamanho: 111.8 KB (era 255.9 KB). Todos os itens da LP implementados e confirmados.

**Pendente para próxima sessão:**
- SEO técnico base (meta description, OG, schema, canonical, alt) — ~3h, zero risco
- Configurar automação Clint: Template A (Utility) + Template B (Marketing D+0) + D+1 + D+2 + D+3 + pós-evento
- Verificar no Clint: existe campo/tag "compareceu" para bifurcar pós-evento 7A/7B?
- Montar bloco de análise ao vivo nos slides (genérico — sem empreendimento nomeado)
- Atualizar data nos slides: "01 de julho de 2026 · 20h" (está "17 de Junho")

---

## ✅ Confirmado resolvido por Carlos — 27/06/2026

**Commits:**
- index.html: `f22a5a4139c9df827d0ce44b0ea3c97291bf5872`
- lead.js: `483d133292f60083cdf40125958bc8c48d166e0d`

**SHAs anteriores (rollback):**
- index.html: `9eae51d409a176e340055ccdb737ca4f622fab15`
- lead.js: `b526b7b49264490c48bc2117a692c562d108c185`

**Motivo:** Correção de 3 problemas de tracking Meta (Events Manager warnings)

### Problema 1 — value/currency ausentes no CAPI
- **Impacto:** 37% dos eventos Lead + 100% dos CompleteRegistration sem `custom_data`
- **Causa:** `sendMetaCAPI()` não incluía `custom_data: {value, currency}` no payload
- **Fix (lead.js):** parâmetros `value=0, currency='BRL'` adicionados à função + `custom_data` no payload

### Problema 2 — eventId único para dois eventos distintos
- **Impacto:** deduplicação incorreta entre Lead e CompleteRegistration
- **Causa:** `var eventId = generateUUID()` único usado em ambos os `fbq('track')`
- **Fix (index.html):** `eventIdLead` e `eventIdCR` separados; payload CAPI usa `eventIdCR`

### Problema 3 — ln enviado como string vazia
- **Impacto:** cobertura de sobrenome 20% com dado inválido nos 80% restantes
- **Causa:** `ln: lastName.toLowerCase()` passava `''` quando lead digitava só 1 nome
- **Fix (index.html):** spread condicional `...(lastName ? { ln: lastName.toLowerCase() } : {})`
- **Nota:** 20% de cobertura é estrutural (formulário campo único). Enviar dado incorreto
  piora o EMQ — ausência é preferível. Adicionar campo separado de sobrenome seria UX ruim.

### Impacto na página
Zero. Nenhum DOM, CSS, fluxo de submit ou payload Clint alterado.

### Rollback
```
git revert f22a5a4139c9df827d0ce44b0ea3c97291bf5872  # index.html
git revert 483d133292f60083cdf40125958bc8c48d166e0d  # lead.js
```

---

## ✅ Confirmado resolvido por Carlos — 27/06/2026

**Commit:** 383769f90a896e5fa40ef5cde7af909cd0c76d20
**SHA anterior (rollback):** 4d0c98ed95a7c4e09b798556e09ffa0d1916081c
**Motivo:** Restauração de 3 regressões introduzidas pela limpeza CSS do modal (commit 40d4320)

### Causa raiz comum
Durante a remoção dos ~30 blocos CSS do modal, CSS de elementos não relacionados
foi apagado junto (wa-float base e overscroll do body estavam na mesma região do arquivo).

### Bug 1 — Scroll infinito (mobile) — REABERTO
- **Status original:** ✅ Confirmado resolvido em 20/06/2026 (commit 992bf9c)
- **Causa do retorno:** `body{overscroll-behavior-y:none}` removido na limpeza CSS do modal
- **Fix:** `body{max-width:100%;overflow-x:hidden;overscroll-behavior-y:none}` restaurado
- **Ref CHANGELOG:** solução definitiva de 20/06/2026 — html E body precisam da propriedade

### Bug 2 — Botão WhatsApp flutuante sumiu — REABERTO
- **Status original:** ✅ funcionando antes do commit 40d4320
- **Causa:** CSS `.wa-float` base (`position:fixed`, `display:flex`, `opacity:0`, `transition`) e
  `.wa-float.visible` removidos. JS tenta `classList.add('visible')` via setTimeout 3s, mas
  sem a regra CSS o elemento permanece `opacity:0`
- **Fix:** CSS `.wa-float` base + `.wa-float.visible{opacity:1;transform:translateY(0)}` reinseridos

### Bug 3 — Ícone e texto desalinhados no success-state — NOVO
- **Causa:** SVG e texto soltos no `div.whatsapp-note` sem wrapper — `gap:8px` do flexbox
  não age de forma consistente entre nó SVG e nó texto (especialmente mobile Safari)
- **Fix:** cada parte envolvida em `<span>`:
  `<span class="wn-icon"><svg>...</svg></span><span>Chegará pelo WhatsApp</span>`

### Rollback
`git revert 383769f90a896e5fa40ef5cde7af909cd0c76d20`
SHA anterior: `4d0c98ed95a7c4e09b798556e09ffa0d1916081c`

---

## ✅ Confirmado resolvido por Carlos — 27/06/2026

**Commit:** 40d4320dab852862264e381af2b98bf54d8fbbbf
**SHA anterior (rollback):** 05e8a021d89fa0a8c5360a5860b6ec9610e4c3b6
**Motivo:** Remoção do modal webinário — sem utilidade após inscrição automática

### Diagnóstico
O modal perguntava "Quer garantir sua vaga?" mas o lead já estava inscrito
automaticamente desde o submitLead() (webinar_accept=Sim). O popup aparecia
1.8s após o submit como ruído puro, sem efeito funcional.

### Removido
- HTML: `div#modal-overlay` completo (modal-content + modal-success)
- JS: `openWebinarModal()`, `acceptWebinar()`, `skipWebinar()`, event listener de clique fora
- JS: `setTimeout(openWebinarModal, 1800)` do `submitLead()`
- CSS: ~30 seletores do modal (`.modal-*`, `.webinar-card`, `.webinar-bullets`, `.btn-webinar-*`, `.confirm-detail`)
- HTML: `step-3 'Webinário'` do funil visual (só era ativado pelo modal)
- JS: `wc-date-label` do `_populateWebinarDates`

### Adicionado ao success-state
- Bloco `.webinar-confirm-note`: "Vaga no webinário de [data] confirmada"
- Data populada dinamicamente via `_wDate().short` no `submitLead()`
- CSS `.webinar-confirm-note`: verde, flex, ícone calendário inline

### Rollback
`git revert 40d4320dab852862264e381af2b98bf54d8fbbbf`
SHA anterior: `05e8a021d89fa0a8c5360a5860b6ec9610e4c3b6`

---

## ✅ Confirmado resolvido por Carlos — 27/06/2026

**Commit:** 66367cb7b00042bdabf4e2e3d4deb179b9574d5e
**SHA anterior (rollback):** adc40fd30bc10616e25ff2c673976d09232033b0
**Motivo:** Correção de duplicação de negócios na Clint (2 webhooks por cadastro)

### Causa raiz
`submitLead()` fazia fetch para `/api/lead` → 1 negócio na Clint.
`acceptWebinar(true)` chamado logo depois fazia **segundo fetch** → 2º negócio.
Introduzido no commit anterior (7b5215f) ao adicionar `acceptWebinar(true)` automático sem remover o fetch da função.

### O que foi alterado

**submitLead():**
- Removida `var wcChecked` (lia `#wc-input` inexistente desde remoção do checkbox)
- `webinar_accept` sempre `'Sim'` (sem condicional)
- `tag_data` e `data_hora_webinar` sempre preenchidos
- `fbq('CompleteRegistration')` disparado sempre com mesmo `eventId` do Lead (deduplicação correta)
- Removida chamada `acceptWebinar(true)` — era a origem do segundo webhook

**acceptWebinar():**
- Função reduzida a UI-only: sem fetch para `/api/lead`, sem pixel browser, sem CAPI
- Mantém apenas: `btn.disabled`, transição `modal-content → modal-success`
- Lead já registrado no Clint pelo `submitLead()` — `acceptWebinar` é só confirmação visual

### Fluxo de webhooks após fix
| Ação | Webhooks Clint | Eventos Meta pixel | Eventos CAPI |
|---|---|---|---|
| Cadastro (submitLead) | 1 × webinar_accept=Sim | Lead + CompleteRegistration (mesmo eventId) | 1 × CompleteRegistration |
| Clique no modal (acceptWebinar) | 0 | 0 | 0 |

### Rollback
`git revert 66367cb7b00042bdabf4e2e3d4deb179b9574d5e`
Ou restaurar SHA `adc40fd30bc10616e25ff2c673976d09232033b0`.

---

## ✅ Confirmado resolvido por Carlos — 27/06/2026

**Commit:** 7b5215feb3f550b29979a3e39eec042549440473
**SHA anterior (rollback):** 3a4eba1ced42ff196edc4cd008fd869d957975bf
**Motivo:** Otimização de imagens WebP + mudanças copy webinário + eliminação vocabulário Meta financial classifier

### Imagens (base64 no CSS)
- **hero-visual** (`.hero-photo`): JPEG 87.1 KB → WebP q=75 38.5 KB | PSNR 37.3 dB | redução 56%
- **ebook-float** (`.ebook-cover`): JPEG 64.2 KB + redimensionado 477→240px → WebP q=75 11.3 KB | PSNR 33.4 dB | redução 82%
- **HTML total**: 255.9 KB → 121.0 KB (53% menor)

### Copy / Anti-classifier Meta
- `L429` Nav CTA: `'Baixar o Guia'` → `'Garantir minha vaga →'`
- `L452` H1: `'O mapa certo para comprar Studios em São Paulo.'` → `'O que ninguém te explica antes de comprar seu primeiro studio em SP.'`
- `L458` Badge: `'+1.200 investidores já têm'` → `'+1.200 pessoas já têm'`
- `L485` form-sub: inclui webinário como parte automática do cadastro
- Novo elemento `div.wb-box` + CSS `.wb-box/.wb-date/.wb-title/.wb-desc` inserido após form-sub
- `L514` Removido `div.wc-wrap` (checkbox opt-in webinário)
- `L517` CTA botão: `'Baixar o guia agora'` → `'Receber o guia + garantir minha vaga no webinário'`
- `L549` Urgency strip: `'investidores já baixaram'` → `'pessoas já têm o guia'`
- Modal `webinar-title-text`: `'Como investir em studios'` → `'Como entender e comprar studios'`
- `h2` benefícios: `'investidor'` → `'você'`
- Depoimento: `'Investidor'` → `'Comprador'`

### Lógica JS
- `submitLead()`: `acceptWebinar(true)` chamado automaticamente — 100% dos leads inscritos no webinário sem opt-in separado
- `acceptWebinar(silent)`: parâmetro `silent=true` pula atualizações visuais do modal quando chamado via submitLead
- `_populateWebinarDates()`: adiciona população do novo `#wb-date-display`

### Rollback
Se houver problema visual ou funcional:
```
git revert 7b5215feb3f550b29979a3e39eec042549440473
```
Ou restaurar diretamente o SHA anterior via GitHub API com SHA `3a4eba1ced42ff196edc4cd008fd869d957975bf`.

---

## Aguardando confirmacao -- 2026-06-22 (3)

**Commits:** cad8c01d7c (lead.js) + 2283b650d8 (index.html)
**Motivo:** Adicao do campo tag_data no payload enviado para a Clint

### O que mudou

**functions/api/lead.js**
- Desestrutura `tag_data` do body recebido (default: string vazia)
- Inclui `tag_data` no `clintPayload` enviado para o webhook Clint

**index.html — submitLead() (download do ebook)**
- Envia `tag_data: ''` (vazio) — lead ainda nao se inscreveu no webinar

**index.html — acceptWebinar() (inscricao no webinar)**
- Envia `tag_data: 'Funil de Webinar - Inscrito - DD-MM-AAAA'`
- Data formatada automaticamente a partir de `CONFIG.webinarDate.date`
- Exemplo com webinar 25/06/2026: `'Funil de Webinar - Inscrito - 25-06-2026'`
- Quando a data do webinar for alterada via /admin, o campo se atualiza sozinho

### Campos que chegam na Clint apos a mudanca
name, email, phone, city, state, country, utm_source/medium/campaign/content/term,
webinar_accept, data_hora_webinar, **tag_data** (novo), event_id, page_url

---

## Aguardando confirmacao -- 2026-06-22 (2)

**Commit:** e19a056e0190ff7b3f97434ca3fb7f6860459d26
**Motivo:** Correcao do evento CompleteRegistration (webinar) -- deduplicacao quebrada e dados incompletos

### Problemas corrigidos

**1. Deduplicacao pixel browser x CAPI estava quebrada**
- ANTES: fbq() disparava sem eventID; CAPI gerava generateUUID() proprio -- dois IDs diferentes, Meta contava como 2 eventos
- DEPOIS: crEventId gerado uma vez, compartilhado entre fbq({ eventID: crEventId }) e event_id do payload CAPI

**2. Advanced Matching ausente no CompleteRegistration**
- ANTES: fbq('track', 'CompleteRegistration') sem reinicializar o pixel com dados do lead
- DEPOIS: fbq('init') com em/ph/fn/ln/ct/st/zp/country/external_id executado imediatamente antes do track

**3. Dados do evento incompletos**
- ANTES: apenas content_name e status
- DEPOIS: content_name, content_category, status, value, currency (BRL)

**4. event_name ausente no payload CAPI**
- ANTES: CAPI nao sabia qual evento processar server-side
- DEPOIS: event_name: 'CompleteRegistration' incluido no payload

### Dados agora enviados no CompleteRegistration

| Campo | Descricao |
|---|---|
| em | email normalizado (lowercase) |
| ph | telefone formato E164 (+55...) |
| fn/ln | primeiro e ultimo nome (lowercase) |
| ct/st/zp/country | cidade, estado, CEP, pais (via geolocalizacao) |
| external_id | UUID unico compartilhado com CAPI |
| eventID | mesmo crEventId no pixel e no CAPI |
| content_category | guia_studios_sp |
| value/currency | 0 / BRL |
| utm_source/medium/campaign/content/term | UTMs da URL |
| fbp/fbc | cookies Meta |
| page_url | URL completa |
| webinar_accept | Sim |
| data_hora_webinar | data/hora do webinar formatada |
| event_name | CompleteRegistration (para CAPI server-side) |

---

## Aguardando confirmacao -- 2026-06-22

**Commit:** a0a5dd6bff24e044cd9366138affe9037569d0e3
**Motivo:** Reducao de linguagem financeira para reclassificacao Meta

### Alteracoes

- `<title>`: 'O Mapa do Investidor' -> 'O Guia do Comprador'
- H1: 'para investir' -> 'para comprar Studios'
- Beneficio 02: removido 'potencial de valorizacao'
- Beneficio 04: removido 'investidor iniciante'
- Bullet webinar: removido 'Analise de rentabilidade real'
- Footer: removido 'patrimonio'
- Head: adicionadas metatags category=real estate e industry=imobiliario
- Popup: sem alteracoes (conteudo ja neutro)

**Contexto:** Restricao Level 1 Core Setup DESATIVADO. Analise pendente no Events Manager.
Alteracoes sao preventivas para evitar ativacao automatica da restricao.

---

# CHANGELOG — guia.soulotear.com.br

**Repositório:** `lotear-repositorio/lotear-lp-isca-webnario`  
**Arquivo principal:** `index.html`  
**Deploy:** Cloudflare Pages — automático via commit no branch `main`  
**Token GitHub:** `ghp_[TOKEN_NO_PROJECT_KNOWLEDGE]`

---

## ⚠️ PROTOCOLO OBRIGATÓRIO — LEIA ANTES DE QUALQUER AÇÃO

Este arquivo é a memória permanente da landing page. As regras abaixo **não são opcionais**.

### REGRA 1 — Ler antes de agir
Toda sessão que envolva qualquer alteração em `index.html` ou `functions/api/lead.js` **começa** com:
```
GET https://api.github.com/repos/lotear-repositorio/lotear-lp-isca-webnario/contents/CHANGELOG.md
```
Ler o conteúdo antes de propor qualquer mudança. Sem exceção.

### REGRA 2 — Atualizar após qualquer commit
Imediatamente após um commit bem-sucedido ao repositório, atualizar este arquivo com:
- Data e hora (horário de Brasília, formato `AAAA-MM-DD HH:MM BRT`)
- Problema reportado (palavras do usuário, não interpretação)
- Diagnóstico real (causa raiz no código, não sintoma)
- Tentativas anteriores que não resolveram (se houver)
- O que foi alterado: arquivo, linha exata, antes/depois
- SHA do commit
- Status: **⏳ Aguardando confirmação de Carlos**

### REGRA 3 — Nunca marcar como resolvido sem confirmação explícita
O status só muda para `✅ Confirmado resolvido` quando Carlos disser explicitamente que o problema sumiu (ex: "resolvido", "funcionou", "ok"). Frases como "vamos ver", "parece ok" ou ausência de resposta **não** contam. Se Carlos não confirmar na mesma sessão, o status permanece `⏳ Aguardando confirmação`.

### REGRA 4 — Problema reaberto
Se um problema marcado como `✅ Confirmado resolvido` voltar a ocorrer:
1. Alterar a entrada original para `❌ Reaberto em [data]`
2. Criar nova entrada no topo referenciando a anterior
3. Não apagar o histórico de tentativas anteriores — ele é o diagnóstico mais valioso

### REGRA 5 — Entradas no topo
Novas entradas sempre acima das anteriores (mais recente primeiro).

---

## Histórico de alterações
<!-- deploy trigger 2026-06-21 -->

---

### 2026-06-21 — webinarDate dinâmico + data_hora_webinar no webhook + remoção fetch WA

**Status:** ✅ Confirmado resolvido por Carlos — 27/06/2026

**Problemas reportados / funcionalidades implementadas:**
1. Data do webinário estava hardcoded em 7 pontos do index.html — impossível atualizar sem commit manual em cada ponto
2. Campo data_hora_webinar não estava sendo enviado para Clint via webhook
3. Clique no botão WhatsApp flutuante disparava fetch para /api/lead com payload vazio, criando ruído na Clint sem valor

**Diagnóstico / decisão:**
- Criar CONFIG.webinarDate como única fonte de verdade; LP, popup e payload leem dessa variável
- Formato de exibição ("25 de junho de 2026 · 20h") mantido; formato Clint ("25/06/2026 20:00") gerado pelo helper _wDate()
- fetch do trackWAClick removido; evento Meta Pixel (fbq Contact) mantido — clique WA é engajamento, não captação

**O que foi alterado (index.html — commit 64ab306):**
- L713: CONFIG recebe webinarDate:{date:'25/06/2026',time:'20:00'}
- Antes do CONFIG: inseridos helpers MESES_PT[], _wDate(), _populateWebinarDates()
- DOMContentLoaded: adicionada chamada _populateWebinarDates()
- L675: webinar-date estático → <div id=webinar-date-display> populado por JS
- L551: urgência hero → <strong id=urg-date-short> populado por JS
- L701: parágrafo confirmação → <span id=confirm-date-short> populado por JS
- L702: confirm-detail → <div id=confirm-detail> populado por JS
- payload submitLead: adicionado data_hora_webinar: _wDate().clint
- payload acceptWebinar: adicionado data_hora_webinar: _wDate().clint
- trackWAClick: removido payload e fetch; mantido apenas fbq('Contact')

**admin.html criado (commit 1f90346):**
- Disponível em guia.soulotear.com.br/admin
- ATENÇÃO: token GitHub substituído por placeholder 'COLOQUE_SEU_TOKEN_GITHUB_AQUI'
- Carlos deve abrir o arquivo local (baixado nesta sessão) que contém o token real, ou editar o admin.html no GitHub inserindo o token antes de usar

**SHAs dos commits:**
- index.html: 64ab3061617cdefb74670fcd7f768d966a76920e
- admin.html: 1f90346d34b2630921699db1f5fbae591818ebb5

---


### 2026-06-20 — Badge sem slideUp no mobile + scroll infinito após conteúdo

**Problema reportado por Carlos:**
> "Nada resolvido. o badge nao esta com Slideup no mobile e ainda esta com scroll continuando depois do conteudo da pagina ter acabado."  
> (confirmado resolvido em sessão de 20/06/2026)

**Contexto:** Dois bugs independentes na mesma sessão de trabalho. Múltiplas tentativas anteriores sem sucesso.

---

#### BUG 1 — Badge `.ebook-float` sem animação slideUp no mobile

**Status:** ✅ Confirmado resolvido por Carlos — 20/06/2026

**Problema reportado originalmente:**
Badge com foto da capa do ebook e texto dentro da seção hero piscava ao carregar no mobile e depois parou de animar.

**Causa raiz:**
No desktop, `.ebook-float` tem `animation: slideUp .7s .4s both` (L87 do CSS). O `fill-mode: both` mantém o elemento em `opacity: 0` durante os 400ms de delay. Quando o breakpoint `@media(max-width:960px)` redeclarava `animation`, o browser **resetava o timer** — causando um flash de `opacity:0` antes de resolver. Tentativas anteriores pararam a animação com `animation:none;opacity:1` para eliminar o piscar, sacrificando o efeito.

**Tentativas anteriores que não resolveram:**
1. Adição de `overflow-x:hidden` ao `html` (não relacionado ao badge)
2. `animation:none;opacity:1` no breakpoint 960px — eliminou o piscar mas também eliminou a animação

**Solução definitiva (commit `992bf9c`):**
```css
/* ADICIONADO — novo keyframe independente do desktop */
@keyframes slideBadge {
  from { opacity: 0; transform: translateY(10px) }
  to   { opacity: 1; transform: translateY(0) }
}

/* ANTES (L298 no breakpoint 960px): */
.ebook-float { ...animation:none;opacity:1 }

/* DEPOIS (L299 no breakpoint 960px): */
.ebook-float { ...animation:slideBadge .5s .2s both }
```

**Por que funciona:** `slideBadge` é um keyframe completamente separado do `slideUp` do desktop. O browser não tem nada para "resetar" — aplica uma animação nova, sem conflito com o timer de 400ms do desktop. O delay de 200ms garante que o badge aparece depois da foto carregar, sem piscar.

**SHA do commit:** `992bf9c6467caa261d88aa2b562f0137a0c9bc7f`  
**Arquivo alterado:** `index.html`  
**Linhas:** L279 (keyframe novo inserido), L299 (regra do breakpoint 960px)

---

#### BUG 2 — Scroll infinito após o conteúdo da página no mobile

**Status:** ✅ Confirmado resolvido por Carlos — 20/06/2026

**Problema reportado originalmente:**
Em dispositivos mobile (iOS Safari e Android Chrome), a página continuava scrollando além do footer — "scroll infinito" após o conteúdo acabar.

**Causa raiz:**
iOS Safari e Android Chrome implementam **momentum/bounce scroll**: quando o usuário chega ao fim da página, o browser continua a inercia do movimento e "quica" de volta, dando a impressão de scroll infinito. O comportamento é controlado pela propriedade `overscroll-behavior-y`.

O `overscroll-behavior-y: none` havia sido adicionado apenas ao `body` em commit anterior. **Insuficiente**: iOS Safari aplica o bounce scroll no elemento `html`, não no `body`. Ambos precisam ter a propriedade.

**Tentativas anteriores que não resolveram:**
1. `overflow-x:hidden` no `html` — não relacionado ao eixo Y
2. `overscroll-behavior-y:none` apenas no `body` (L44) — insuficiente para iOS Safari

**Solução definitiva (commit `992bf9c`):**
```css
/* ANTES (L26): */
html { scroll-behavior:smooth; overflow-x:hidden }

/* DEPOIS (L26): */
html { scroll-behavior:smooth; overflow-x:hidden; overscroll-behavior-y:none }
```

O `body` já tinha `overscroll-behavior-y:none` de commit anterior (L44). A adição ao `html` fecha o comportamento em todos os browsers mobile.

**SHA do commit:** `992bf9c6467caa261d88aa2b562f0137a0c9bc7f`  
**Arquivo alterado:** `index.html`  
**Linha:** L26

---

### 2026-06-19 — Commits intermediários (histórico da sessão)

**Status:** ✅ Absorvidos pela solução definitiva de 2026-06-20

**SHA `11fbf090`** — Tentativa de fix do scroll (overscroll no html). Não confirmado resolvido.  
**SHA `0656efa2`** — Tentativa anterior do badge (animation:none;opacity:1). Badge parou de piscar mas perdeu animação.  
**Commits anteriores desta série** — Diversas tentativas de diagnóstico e fix incremental, nenhuma confirmada por Carlos como solução.

---

## Referência rápida

| Elemento | Localização no código |
|---|---|
| Badge `.ebook-float` — desktop | `index.html` L87, `@keyframes slideUp` L279 |
| Badge `.ebook-float` — mobile 960px | `index.html` L299 (breakpoint `@media(max-width:960px)`) |
| Badge `.ebook-float` — mobile 480px | Herda do 960px — sem regra própria |
| `overscroll-behavior-y` | `html` L26, `body` L44 |
| Meta Pixel | L16 — ID `2152403845552453` — **não alterar** |
| Webhook Clint | Cloudflare Function `/api/lead` — fora do `index.html` |
| `.hero-veil-base` | L71 — **não alterar visual** |
| Data do webinário | `index.html` L674 — `25 de junho de 2026 · 20h` — **não alterar** |
| Badge textos | L455: `+1.200 investidores já têm` / L456: `Tudo que você precisa antes de decidir` — **não alterar** |

