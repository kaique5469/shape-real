# Crítica adversarial do plano de design (11/12/2026)

Revisão de `out/plano-de-design.md` contra os relatórios das frentes, o código em `/home/user/shape-real/app` (só leitura) e medições novas. Nada no repositório foi editado.

**Marcas:**
- **MEDIDO:** vi ou medi agora (código, fonte, cálculo, roteiro).
- **ESTIMADO:** conta com a base à vista.
- **HIPÓTESE:** precisa de teste.
- **DE MEMÓRIA:** não conferi nesta sessão.

**O que medi para esta crítica** (scripts em `out/critica/`):
- `contraste.py`: todos os pares de cor citados, mais os que o plano não calculou, e a simulação de daltonismo (Machado 2009).
- `medir-texto.js`: largura dos textos do plano com as fontes do repositório (`public/fonts/*.woff2`), no Chromium sem rede.
- `medir-espaco.js`: tamanho do `localStorage` das duas demonstrações no ar. Rodou com `guarda.js`, `BLOCK_INGEST=1` e `/ingest/` interceptado. Só modo de demonstração.
- fontTools nas fontes: recursos OpenType e avanço dos algarismos.

**O que não deu para ver:**
- `www.planalto.gov.br` e `www2.camara.leg.br` são recusados pela rede desta sessão (precisam ser liberados nas configurações de rede). O texto da Lei 8.234 abaixo vem só do resumo do buscador.
- Não há iPhone nem Android de verdade aqui. O Playwright não abre teclado virtual. Tudo que depende do teclado é HIPÓTESE.

---

## 0. O que o plano acerta (para calibrar o resto)

- **As referências de código estão certas** (MEDIDO, conferi cerca de 20):
  - `celebrateRecord` em `sessao/page.tsx:544` não olha `log.pain`;
  - `RECORD_LINE_MS = 2500` (l. 135);
  - `AnimatedNumber` na l. 1728;
  - `NumberCell` com `h-12` na l. 1685;
  - relógio na l. 955 e descanso na l. 1061;
  - `LIMIAR_PARCIAL = 0.5` em `completude.ts:27`;
  - `extra()` em `transfer.ts:96`;
  - `program-signature.ts`, `attention.ts` e `color-usage.test.ts` existem;
  - Hoje: l. 255, 621–646 e 683–704.
- **A errata do `tnum` está certa** (MEDIDO). O woff2 da Big Shoulders só tem `liga`. O maior avanço de algarismo é 0,448em (o "4") e o menor é 0,236em (o "1"). A Archivo tem `tnum`.
- **O daltonismo confere** (MEDIDO): A×D em deuteranopia dá 1,17:1.
- **Os contrastes principais conferem** (MEDIDO): 6,81, 4,77, 16,27, 8,27, 5,15, 4,58, 3,39, 4,05, 6,51, 14,95, 13,40, 8,30, 9,38, 5,33 e 2,66.
- As grandes decisões fazem sentido:
  - número honesto;
  - "Cor que Não Julga" estendida;
  - faixa de descanso em vez de tela cheia;
  - dieta do personal tirada do editor de gramas;
  - rascunho de resposta só com fatos.

O problema do plano não é a direção. É que (1) ele quebra as próprias regras em pontos visíveis, (2) tira coisas que o código hoje protege por motivo legal, e (3) a ordem não conversa com o kit do piloto.

---

## (a) Tira mesmo o produto do genérico? Onde vira template, onde vira carnaval

### a1. O cartão e a capa do treino C são exatamente o amarelo e preto que o plano proíbe — MÉDIA

- **Trecho (3.6):** "Amarelo + preto abaixo de 25% da primeira tela… em qualquer tela do app". A exceção do treino C fica só na regra 2.
- **Trecho (4.4, cartão):** "campo na cor do treino … recorde numa faixa borracha". A capa também tem "piso borracha" e faixa borracha.
- **Trecho (R1):** "`cobertura.py` … em Hoje (com treino A ou B)". O C fica de fora do teste.
- **Evidência:**
  - A maquete `out/momentos-mock/png/cartao-stories-semana-C.png` (vista agora) é campo amarelo, faixa preta e "PAGO" em Big Shoulders 900 caixa alta. É a assinatura que a regra 3.6 descreve, e vai para os stories, fora do app.
  - No Hoje do treino C, pela geometria do próprio plano a 390×844 (moldura 56 + menu 72 em borracha + campo 358×300 amarelo), amarelo e preto dão **~48% da primeira tela**, contra o teto de 25% (ESTIMADO).
  - O C é um terço dos dias de quem faz ABC.
- **Correção:** trocar a regra por área por uma regra por **vizinhança**:
  - campo amarelo nunca contém peça borracha;
  - capa e cartão do C usam faixa giz `#f1f2ee` com tinta iron no lugar do piso e da faixa de recorde borracha;
  - os 16 px de giz entre campo e moldura continuam;
  - R1, R4, R5 e R6 capturam o **treino C** de propósito.

### a2. O numeral moldado "20" é um número falso ao lado de números verdadeiros — MÉDIA

- **Trecho:**
  - Hoje: "numeral moldado em tom molde `20`";
  - capa: caixa "20";
  - cartão: "letra de 280 px em tinta e '20' moldado".
- **Evidência:**
  - `PRODUCT.md`, princípio 3: "Every number shown must be one the app really computes".
  - Princípio 5 do próprio plano: "Todo número é calculado pelo app".
  - No cartão, "20" ao lado de "52 MIN · 25 SÉRIES · 6,3 T" se lê como dado (20 kg? 20º treino?).
  - O `DESIGN.md` do app molda a **letra** no campo do treino (`campo-do-treino-molde`, l. 266 e 496). O número moldado é da página inicial.
- **Correção:** no app, molde = letra do treino. O peso da anilha só aparece onde é carga de verdade (`BarbellView`, "15 + 2,5 por lado").

### a3. "PARA HOJE" em campo azul quebra os princípios 1, 3 e 4 — MÉDIA

- **Trecho (4.6):** "campo azul 20 com até 3 folhas de pendência, cada uma com 'Responder {aluno}'" (verde, 56 px).
- **Evidência:**
  - Princípio 1: cor de anilha só para treino ou carga, e a fila é ferramenta.
  - Princípio 3: campo "só em tela sobre um treino".
  - Princípio 4: "no máximo 1 botão primário visível por região". Aqui são 3 botões verdes cheios.
  - A tabela do kit (3.3) diz que o Placar é **borracha** e "existe (Dieta, Alunos)". O plano se contradiz.
  - O conjunto (azul cheio, folhas brancas, 3 verdes, círculos cinza) é o template de CRM mais comum que existe.
- **Correção:**
  - "PARA HOJE" vira `SecaoCabecalho` com régua iron e folha papel;
  - só a 1ª pendência tem o botão cheio do WhatsApp; as outras são `Linha` de 64 px com ação de 44;
  - o azul fica para o treino B.

### a4. A R1 tira cor antes de pôr qualquer coisa: por 2 a 3 semanas o app fica mais genérico — MÉDIA

- **Trecho:** R1 "Ferramenta neutra (1 dia)" vem logo depois da R0. A primeira coisa que soma ao miolo (Histórico por semana, lombada) é a R7.
- **Evidência:**
  - O próprio plano mediu que em 6 das 8 telas as únicas cores saturadas da primeira tela são o amarelo e o preto da moldura.
  - Depois da R1 e até a R7, Histórico, Evolução, Dieta e Conta ficam giz, iron e plaquinhas de 32 a 40 px. Isso chega perto da direção recusada pelo dono, "página creme com detalhes … miúdos" (ESTIMADO, julgamento visual).
  - Escopo subestimado: **18 arquivos `.tsx`** do app usam `plate-blue-ink`, `plate-yellow` ou `warn-fill` como cor de ferramenta, fora da página inicial (MEDIDO). Por exemplo, o link "Abrir dieta" em `hoje/page.tsx:684` é `text-plate-blue-ink`, e `colar-link.tsx` usa fundo `plate-blue/5`. A regra (g) proposta olha 3 arquivos.
- **Correção:**
  - dividir a R1:
    - **R1a:** contraste, `NumeroPlaca` e vagas `#858c96`, já;
    - **R1b:** pílula giz, abas, selo cromo e o resto da moldura, **no mesmo deploy** da primeira superfície que soma (R2 com a `FichaCarregada`, ou R7);
  - estender a regra (g) a todo `src/app` e `src/components` (menos `landing/` e `(site)/`), com lista de exceções nomeadas.

### a5. Onde ainda pareceria template a 390 px (ESTIMADO, leitura das maquetes e esboços)

| Tela | Por que lê como template | Ajuste mínimo |
|---|---|---|
| Conta, Dieta (lista de refeições), Turma | A `Linha` de 56 px (ícone de 40 + título + meta + chevron) é a lista do iOS/Material. Vira o padrão de ~70% das telas | Variante "linha de ficha": valor à direita em Archivo tabular alinhado na vírgula; chevron só em navegação, nunca em linha que abre folha |
| Histórico (`out/mock/mock-historico-1tela.png`) | Quadrado colorido com letra + título + meta = "avatar de letra" do Material. O que salva é a barra da semana | Manter a barra; a plaquinha ganha o furo central de anilha (desenho, não cor) para não ser avatar |
| Evolução | Gráfico de escada iron é bom, mas genérico sem a leitura acima | Já está no plano (leitura com `NumeroGrande` e barra): não cortar na R8 |

### a6. Onde exagera (carnaval e "app de game") — BAIXA a MÉDIA

1. **Capa:** são seis superfícies numa tela (campo, carimbo girado com borda dupla, piso borracha, faixa borracha, folha "Como foi" e barra papel de 136). Somam-se a coreografia de 1.400 ms, a presilha com vibração e, na 1ª semana, uma folha de baixo **por cima** da capa. É um "achievement unlocked" sem o nome. **Correção:** "Como foi" sai da capa e vai para depois do envio; a folha "Primeira semana fechada" vira uma linha na própria capa.
2. **Campo do Hoje:** cabem nele 3 plaquinhas, numeral, título, subtítulo e botão branco. As plaquinhas de outra cor dentro do campo quase somem: vermelho sobre azul 1,31:1, verde sobre vermelho 1,09:1, azul sobre vermelho 1,31:1 (MEDIDO). O estado "selecionado" não está especificado. **Correção:** o seletor de treino sai do campo e vira um trilho giz acima dele, com a ativa em anel iron de 2 px.
3. **Dois códigos de cor na Sessão:** a `BarbellView` pinta as anilhas pelo peso (25 vermelho, 15 amarelo…) dentro de uma tela cujo cabeçalho, faixa e descanso estão na cor do treino. Num treino B, a anilha vermelha de 25 kg "diz" treino A (ESTIMADO). **Correção:** na Sessão, a barra compacta em cromo/iron com o número em cada anilha. A cor de carga fica na Evolução e na calculadora.

---

## (b) Viabilidade técnica

### b1. A faixa de ajuste "visível acima do teclado" não está garantida — ALTA

- **Trecho (4.2):** "a `FaixaDeAjuste` aparece logo abaixo da linha, dentro da página, porque ela rola junto e fica visível acima do teclado". Na decisão 5.2, "não depende de `visualViewport`".
- **Evidência:**
  - Ao focar um campo, iPhone e Android rolam até o **campo** ficar visível, não até o que vem abaixo dele (DE MEMÓRIA). Uma faixa de 56 px **abaixo** do campo tende a cair atrás do teclado.
  - O que protegeria é o `useKeepFocusedRowVisible` (`lib/hooks.ts:99–146`, MEDIDO). Ele só age no evento `window.resize` e mede `li[data-set]` e o rodapé.
  - No Safari do iPhone, abrir o teclado em geral não muda `innerHeight` (DE MEMÓRIA). E o `layout.tsx` não define `interactive-widget` (MEDIDO pela frente sessao-hoje).
  - A frente sessao-hoje marcou isso como **HIPÓTESE** (§4.7, "talvez precise mirar o `li`"). Ela também previa "rodapé recolhe com o teclado". **O plano perdeu as duas coisas.**
  - A faixa de descanso de 96 px e o rodapé de 72 continuam fixos no desenho.
  - E a R4 tira os −/+ (o caminho que hoje funciona sem teclado) antes de qualquer teste em aparelho.
- **Correção:**
  1. a faixa entra **acima** da linha em foco: o rolar nativo deixa o campo logo acima do teclado e a faixa acima dele, sem medir nada;
  2. ou os −/+ da carga ficam no toque até o teste em aparelho;
  3. voltar a regra "com foco num campo, rodapé e faixa do descanso recolhem (160 ms), e o relógio do descanso vai para o cabeçalho";
  4. no "Feito quando" da R4: "testado em 1 iPhone com Safari e com app instalado, e em 1 Android com Chrome; a faixa e a linha visíveis com o teclado aberto".

### b2. A fila só sabe o que o personal já abriu — MÉDIA

- **Trecho (4.6):** "`/alunos` abre em 'PARA HOJE'… 'Mandou o treino B · hoje 08:12' [Responder Beatriz]".
- **Evidência:**
  - No modo local, o treino entra no painel só depois que o personal toca no link no WhatsApp (ou cola) e registra em `/receber`. O próprio `attention.ts:7–9` diz: "No modo local o personal só conhece os treinos que o aluno mandou por link" (MEDIDO).
  - Então o item "Mandou o treino B" é algo que ele **acabou de ver**, e a hora é a do fim do treino, não a da chegada.
  - Fora da demonstração, a fila vai mostrar sobretudo ausências: sem notícias, ficha vencendo, sem ficha.
  - A métrica "respostas ÷ recebidos" mede quem já se engajou.
- **Correção:**
  - "Responder {aluno}" entra como primário em **`/receber`**, que é onde o personal está quando o treino chega, e entra logo;
  - a fila do piloto fica com 5 tipos: dor, treino recebido sem resposta, sem notícias, ficha vencendo e sem ficha;
  - o texto da fila diz a verdade: "Treinos que você registrou e ainda não respondeu".

### b3. A prévia em `opengraph-image.tsx` não lê as fontes do app — BAIXA

- **Trecho (4.5):** "`src/app/abrir/opengraph-image.tsx` (1200×630)".
- **Evidência:** a documentação do Next 16 no repositório (`node_modules/next/dist/docs/01-app/03-api-reference/04-functions/image-response.md:52`) diz: "Only `ttf`, `otf`, and `woff` font formats are supported" (MEDIDO). O repositório só tem recortes `.woff2` (`public/fonts/`).
- **Correção:** `opengraph-image.png` e `.alt.txt` estáticos, como a raiz já faz (`src/app/opengraph-image.png`). Custa menos e não depende de servidor nem de fonte.

### b4. Estados do `/abrir` sem o cartão do iPhone — BAIXA

- **Trecho:** a tabela de 8 estados do 4.5.
- **Evidência:** hoje o `/abrir` mostra o `ColarNoAppCard` ("Usa o Shape Real pela tela de início?") no Safari do iPhone, porque o app instalado não enxerga os dados do Safari (`abrir/page.tsx:264`, `colar-link.tsx:176–200`, MEDIDO). O esboço não tem lugar para ele.
- **Correção:** um 9º estado, "iPhone no Safari", com o cartão em linha (sem o fundo azul, que é ferramenta pintada de anilha), entre o h1 e a barra. Medir o y do botão com ele.

### b5. Chaves novas escapam de "Apagar dados deste aparelho" — MÉDIA

- **Trecho:**
  - 3.1: `useValorAnterior` "em `localStorage`";
  - 4.6: `sr:resposta:{id}`;
  - hipótese 2: `sr:exp-descanso`.
- **Evidência:** `local.ts:557–560` só apaga `sr:v1:*`, `sr:sent:*` e `sr:draft:*` (MEDIDO). `sr:resposta:{id}` (id de aluno e hora da resposta) e o "valor anterior" (que pode ser **peso corporal**) ficariam depois do "Apagar tudo".
- **Correção:** prefixos `sr:v1:anterior:*` e `sr:v1:resposta:*`, com teste em `conta-apagar`.

### b6. Pequenas

- `scripts/cobertura.py` não existe no repositório. Está em `out/scripts/`. Para valer como "Feito quando", precisa entrar no repo ou virar teste em Node (BAIXA).
- `packedAllFromText` não existe no código (MEDIDO). É novo; a frente pessoal o marca como HIPÓTESE no iOS (BAIXA).
- `requestIdleCallback` não existe no Safari. O código já tem o padrão de reserva em `pwa.tsx:133–134`; o cartão deve usá-lo (BAIXA).

---

## (c) Acessibilidade e celular

### c1. A 360 px, cinco textos do plano não cabem — MÉDIA

Medido com as fontes do repositório (`medir-texto.js`):

| Onde | Texto | Largura | Espaço | Resultado |
|---|---|---|---|---|
| `BotaoDaVez`, 17 px 700 | "Série 2 feita · 52,5 kg × 6" | **193,7 px** | 360 − 32 − 104 − 8 − 48 de padding ≈ **168** (ESTIMADO; a 390 ≈ 198) | quebra ou corta a 360; caso longo ("Série 10 feita · 142,5 kg × 12") 224 px, não cabe nem a 390 |
| Coluna "Última", 13 px tabular | "102,5×10", "142,5×12" | **56,6 px** | 52 | estoura em carga ≥ 100 kg com decimal (leg press, agachamento) |
| Cabeçalho halter | "CARGA (POR HALTER)" | **145,7 px** | 96 | não cabe |
| Carimbo da capa, 88 px | "REGISTRADO", "TREINO LIVRE" | **391 / 423 px** | ~300 dentro da borda | não cabe; diminuir só o parcial seria julgamento (fere "Cor que Não Julga") |
| h1 do `/abrir`, 40 px | "SUA FICHA JÁ ESTÁ AQUI." / "SUA FICHA NOVA CHEGOU." | **359 / 370 px** | 328 | h1 de 3 linhas (+36 px) |
| Campo do Hoje, 36 px | "TREINO B EM ANDAMENTO" / "META DA SEMANA BATIDA" | **339 / 333 px** | 296 a 360 | 2 linhas |

**Correção:**
- `BotaoDaVez`: "Feita · 52,5 × 6" (115,8 px) com "Série 2 de 3" na linha de cima em `meta`.
- "Última": duas linhas na célula de 56 ("102,5" sobre "× 10").
- "(por halter)" vai para a linha de meta do exercício.
- Carimbo: "TREINO B / FEITO" para todos, no mesmo tamanho, com "13 de 25 séries" fora do carimbo.
- h1 de 32 px nos estados longos.
- Medir o `/abrir` com o h1 de 3 linhas e a linha de autorização (ver d1).

### c2. Alvos: o esboço da Sessão contradiz o próprio critério de "Feito" — MÉDIA

- **Trecho (R4):** "todos os alvos da Sessão com 56 px ou mais".
- **No esboço da Sessão (4.2):** ladrilhos 44, plaquinha 44, "+ Série (44)", "Trocar só hoje (44)", "Desfazer (44)".
- **Evidência:** o ✓ de 56 numa linha de 56 encosta no ✓ de cima e no de baixo, com 0 px entre eles. Hoje há ~8 px (MEDIDO na captura `cel-36-sessao.png`). Com a mão suada, o toque na divisa pega a série vizinha (HIPÓTESE).
- **Correção:**
  - definir os alvos por categoria: **ação de série** (✓, faixa, botão da vez, descanso) ≥ 56; **navegação e secundárias** ≥ 44 com 8 px de folga;
  - linha de 64 px com ✓ de 56 (+24 px por exercício de 3 séries).

### c3. iPhone: sem vibração e com o bipe calado pelo modo silencioso — MÉDIA

- **Trecho:**
  - 3.1: "vibração só em três lugares";
  - 4.2: "Vibra `[180,80,180]` … o bipe segue a regra dos 5 s".
- **Evidência:**
  - `navigator.vibrate` não existe no Safari do iPhone, e o Web Audio fica mudo com a chave de silencioso (DE MEMÓRIA).
  - O código só faz `navigator.vibrate?.(…)` e o bipe por `AudioContext` (`sessao/page.tsx:363–411`, MEDIDO).
  - Com o rodapé recolhido pelo teclado (b1), o iPhone fica sem nenhum aviso.
  - Hoje o código também vibra a cada série (30 ms), no recorde e no cronômetro de prancha (l. 561, 562 e 624). O plano diz "só em três lugares" sem dizer que tira esses.
- **Correção:**
  - escrever o caminho do iPhone: o aviso confiável é visual (faixa iron + "BORA: SÉRIE 2." + relógio no cabeçalho quando a faixa recolhe);
  - usar `navigator.audioSession.type = "playback"` onde existir (DE MEMÓRIA, Safari recente);
  - nunca prometer vibração em texto;
  - listar as vibrações que saem e as que ficam.

### c4. Contraste: pares que o plano não calculou — BAIXA

Recalculado (`contraste.py`):
- Lápis `#858c96` sobre **giz**: **3,02:1**. É onde ficam os chips da Conta ("borda lápis (3,39:1)": esse valor é sobre papel) e as vagas da barra no Hoje. Passa raspando.
- `#a07800` sobre giz: 3,60:1. Ok para gráfico.
- Giz a 35% sobre borracha (régua "por vir" da Dieta): **3,01:1**, no limite.
- Valores com pequeno erro (conclusão igual):
  - branco a 80% sobre **vermelho** dá **3,76** e sobre **verde 3,64** (o plano inverteu: 3,64 / 3,76);
  - a 75%: 3,45 / 3,39 (plano: 3,34 / 3,29);
  - branco a 80% sobre azul: 4,96 (plano: 4,81).

**Correção:** vagas e chips com contorno `#676e78` (4,58:1 no giz) ou fundo papel; régua "por vir" com giz a 45%.

### c5. Teclado físico e leitor de tela — BAIXA

- A faixa de ajuste soma 5 paradas de Tab por célula (25 séries × 2 células × 5 = 250 paradas a mais).
- **Correção:** a faixa só com `pointer: coarse`; no teclado, setas ↑/↓ no campo (±2,5 na carga, ±1 nas reps), anunciadas em `aria-describedby`.

---

## (d) Privacidade e legal

### d1. O `/abrir` novo perde o texto de autorização de dados de saúde — ALTA

- **Trecho (4.5):** o esboço vai do botão "Salvar no meu celular" direto para "Sem cadastro. Fica tudo neste celular.". Os 8 estados não citam autorização.
- **Evidência:**
  - Hoje, logo acima do botão: "Ao salvar, você autoriza guardar neste celular seus dados de treino e saúde enviados por {personal}." (`abrir/page.tsx:198–202`, mostrado nas l. 365 e 407; MEDIDO).
  - O comentário da l. 170: "O toque no botão, com o texto de autorização logo acima, registra a autorização de dados de saúde."
  - Tirar o texto tira a base do consentimento (LGPD art. 11, consentimento específico e destacado; HIPÓTESE jurídica, mas é a linha que o app escolheu).
- **Correção:**
  - a linha de autorização em `rotulo` 14 iron logo acima do botão, em todos os estados que gravam;
  - teste de render: "o texto de autorização precede o botão primário";
  - o critério "borda inferior do botão até y 480 a 360 px" tem de ser medido com essa linha e com o h1 de 3 linhas (c1). Pela soma, o botão vai para ~y 540 a 560 no Android e, no Safari do iPhone com o `ColarNoAppCard`, pode sair da primeira tela (ESTIMADO).

### d2. O fechamento cria uma pergunta de saúde nova, contra uma decisão registrada — ALTA

- **Trecho (4.7):** "Sentiu dor ou incômodo? [Não] [Sim] → Onde? (até 80)".
- **Evidência:**
  - O `personal.md` (§14, risco 6) diz: "O fechamento não pergunta sono, estresse nem dor … Qualquer pergunta de saúde nova exige revisão (decisões 4 e 5)".
  - O `DECISIONS.md` (04/12, "Decisões 4 e 5"): "Nada de conteúdo novo de saúde que dependa de revisão entrou no app", porque o dono não tem revisor (MEDIDO).
  - "Onde?" em texto livre é dado de saúde novo, que viaja no link.
  - O mesmo bloqueio vale para outros itens com conteúdo de saúde novo, que o plano agenda sem dizer que dependem de revisor:
    - fichas de "Orientações gerais" (frases do Guia Alimentar "A CONFERIR"), que estão **dentro da R0-D**;
    - medidas caseiras `units[]` (R9);
    - séries de aproximação 50%×8 e 75%×4 (R11).
- **Correção:**
  - o fechamento leva só o que já existe: "Vai junto: dor marcada no treino A de 09/12" (calculado do `pain` das sessões, sem texto novo);
  - a R0-D sai **sem** as fichas de orientação (só campo livre do personal, que responde por ele);
  - R9 e R11 ganham a etiqueta "bloqueado pelas decisões 4 e 5".

### d3. Dieta: citação de lei na interface, brecha da autodeclaração e um item que sumiu — MÉDIA

- **Trecho (4.8):** "Plano alimentar e metas de calorias são do nutricionista (Lei 8.234/1991)". No mesmo lugar, o plano marca o enquadramento como HIPÓTESE.
- **Evidência:**
  - Pelo resumo do buscador, o inciso do art. 3º sobre prescrever dietas fala em "dietas para enfermos" ([Justia](https://brasil.justia.com/nacionales/leis/8-234-de-17-9-91/gdoc)). O STF manteve o "privativas" com a ressalva das atribuições de outras profissões, na ADI 803 ([Migalhas](https://www.migalhas.com.br/quentes/266284/stf-e-constitucional-lei-que-estabelece-atividades-privativas-de-nutricionistas), [Senado](https://legis.senado.leg.br/norma/26347592)). Não abri o texto oficial: Planalto e Câmara são recusados pela rede.
  - Pôr a lei como fato numa tela do **comprador** é afirmar mais do que o plano sustenta, e é hostil a quem paga.
  - O personal continua digitando as metas que o aluno vê ("570 de 1.650 kcal · Metas da nutricionista Ana Souza"), atrás de uma caixa de autodeclaração. O editor de metas não sai: muda de nome.
  - O item P1-6 do `dieta.md` (cardápio automático para **quem treina sozinho** escondido até revisão jurídica) não está em rodada nenhuma.
- **Correção:**
  - aviso sem citação: "Plano alimentar e metas são com o nutricionista. Aqui você registra o plano que ele passou.";
  - no aluno, procedência honesta: "Registrado por Camila (personal) a partir do plano de Ana Souza (nutricionista), 02/12";
  - número editado depois do registro marca "editado em {data}";
  - o P1-6 volta para a R0-D.

### d4. Analytics: tipo da fila e horários — MÉDIA

- **Trecho:**
  - R10: "`coach_reply_opened` em `fechamento`", o que pressupõe uma propriedade de tipo;
  - 4.8: `food_logged {origem, where}`.
- **Evidência:**
  - Se o tipo carregar "dor" ou "treino_ruim", vai para a medição o dado de saúde de um terceiro (o aluno), ligado ao aparelho do personal.
  - `PRODUCT.md`: "Health data (pain …) never goes to analytics".
- **Correção:**
  - enumeração fechada sem categorias de saúde (`treino`, `ausencia`, `ficha`, `fechamento`, `outro`), com teste em `analytics.allowlist.test.ts`;
  - `food_logged` só por dia: um contador diário em vez de um evento por refeição, para não mapear o horário das refeições.

### d5. Cartão: o nome da personal ligado sem o consentimento dela — BAIXA

- **Trecho:** "Mostrar o nome da personal, ligado (HIPÓTESE de consentimento)".
- **Correção:** desligado até a personal ligar "Meu nome no cartão dos alunos" na assinatura dela (que já vai na ficha). Isso resolve a hipótese 8 por desenho.

### d6. CREF: número de aparência real e placa com cara de credencial — BAIXA

- **Evidência:**
  - Os esboços usam "CREF 012345-G/SP", formato válido e plausível. Hoje ele só aparece em testes (`hooks.test.ts:71`, `questionario-flow.test.ts:55`; MEDIDO). Se a demonstração ganhar a placa, publica um número que pode ser de alguém.
  - A `PlacaDoPersonal` mostra em destaque um registro que o app não confere.
- **Correção:**
  - demonstração sem CREF, ou "CREF 000000-G/XX (exemplo)";
  - na placa, "CREF informado por {nome}" na leitura de tela e numa dica.

### d7. Fotos: o plano não toca no que já sai por padrão — BAIXA

- **Evidência:** o relatório inclui as fotos de antes e depois **ligadas por padrão** (`report-view.tsx:53`, `useState(true)`; MEDIDO). O plano protege o cartão e o fechamento, mas deixa o PDF.
- **Correção:** `useState(false)`, uma linha, junto da R0.

---

## (e) Prioridade e o piloto

### e1. A ordem não serve ao piloto de 14 dias — ALTA

- **Trecho (6):** "Antes do primeiro personal: R0 a R3", depois "Na primeira semana: R4 e R5".
- **Evidência:**
  1. **Custo antes do piloto:** R0 (1–2 dias) + R0-D (2–3) + R1 (1) + R2 (2–3) + R3 (3–4) = **9 a 13 dias** antes de o primeiro personal entrar. O kit do piloto (`docs/piloto.md`) está pronto, e a pergunta do piloto é se o personal usa, não se a fila tem 14 tipos.
  2. **O item mais barato e de maior efeito está tarde:** "painel primeiro no `/testar`" é a etapa "Testou" do funil (`tester_started`, meta 6 de 10). Fica no fim da R3. O primeiro aluno está a 1.544 px (MEDIDO pela frente).
  3. **R4 e R5 durante o piloto:** trocar a Sessão (a tela que decide "Pegou: aluno registrou 2 treinos") no meio dos 14 dias muda a interface de quem acabou de aprender e mistura antes e depois numa amostra de poucos alunos. A R4 ainda tem três HIPÓTESES abertas: a faixa com teclado (b1), sem −/+ (hipótese 9) e o botão da vez duplicando o ✓ (hipótese 10).
  4. **O plano ignora a árvore de decisão do piloto:** no dia 14, "Seguir" leva a "contas na nuvem e preço" (`piloto.md` §1). Na nuvem, o treino chega sozinho: a fila muda de natureza (`attention.ts` já separa os dois modos), o fechamento por link (R10) e o IndexedDB local (R11) podem virar trabalho jogado fora.
- **Correção:**
  - um **pré-piloto de ~5 dias**:
    - R0;
    - R0-D, se o dono disser sim;
    - painel primeiro no `/testar`;
    - `/abrir` mínimo (linha de autorização, "JÁ ESTÁ AQUI", prévia PNG estática);
    - "Responder" em `/receber`;
    - foto do relatório desligada;
  - **Sessão congelada** durante os 14 dias, com R4 e R5 logo depois e o teste em aparelho;
  - **R9 a R11 dependem da decisão do dia 14.**

### e2. A regra do próprio plano manda subir a R11, e o app já mede o espaço — MÉDIA

- **Trecho:** hipótese 14: "abaixo de 12 meses → a R11 sobe para logo depois da R5". Na decisão 21: "4 a 6 meses, ESTIMADO sobre tamanho não medido".
- **Evidência (MEDIDO agora, demonstrações no ar):**
  - Uma sessão guardada tem **1.736 a 3.150 caracteres** (mediana ~2.700).
  - A demonstração do personal tem 43 sessões e 140.051 caracteres no total.
  - A do aluno tem 22 sessões e 73.342 caracteres.
- **Projeção (ESTIMADO):** personal com 20 alunos × 3 treinos/semana ≈ 162 mil caracteres por semana.
  - Teto WebKit de 2,5 M (HIPÓTESE do próprio código, `espaco.ts:17`): aviso de 70% em **~10 semanas**, cheio em **~15 semanas**.
  - Teto Chrome de 5 M: ~21 e ~30 semanas.
  - Com 30 alunos × 3,5 treinos: cheio no iPhone em ~8 semanas.
- Pela regra do plano, a R11 sobe. Para o piloto de 14 dias não faz falta: ~13% do teto WebKit (ESTIMADO).
- O app já manda `storage_band` (faixa de espaço, `analytics-props.ts:92`) e já avisa a 70% e 90%.
- **Correção:**
  - trocar "4 a 6 meses" pela projeção acima;
  - usar `storage_band` do piloto como o portão;
  - decidir a R11 junto com a decisão nuvem ou local (e1).

### e3. Métricas e testes A/B sem amostra — MÉDIA

- **Trecho:**
  - A/B "faixa × campo recolhível, sorteio local 50/50";
  - meta de "80%" de salvar a ficha;
  - guarda da R1 "sem queda contra a semana anterior".
- **Evidência:**
  - Meta do piloto: 2 de 10 personais com aluno que pegou o hábito (`piloto.md`).
  - Isso dá algumas dezenas de sessões em 14 dias (ESTIMADO). Um A/B com ~25 sessões por braço não detecta diferença menor que dezenas de pontos (ESTIMADO).
  - O kit avisa: "com 10 pessoas, uma ativação a mais ou a menos muda a taxa em 10 pontos".
- **Correção:** no piloto, só contagem do funil e observação (5 conversas). A/B e metas percentuais ficam para depois de centenas de sessões.

---

## (f) Afirmações sem base

| # | Trecho do plano | O que é de fato | Grav. |
|---|---|---|---|
| f1 | "o relógio da Sessão anda de 14 a 16 px por segundo (CALCULADO)" | Os 16,1 px do `sistema-visual.md` são a diferença entre "1:30" e "1:11", 19 s de distância, a 40 px. De um segundo para o outro, o máximo é ~0,21em: **~8 px a 40 px** e **~5 px no relógio de 24 px** (MEDIDO pelos avanços). A conclusão (`NumeroPlaca`) continua certa | baixa |
| f2 | Guardas e métricas com `session_started`, `session_finished` e `app_feature_used` | **Não existem** na allowlist (`analytics-props.ts`, MEDIDO). Os reais são `workout_started` e `workout_completed`. O painel do piloto usa `workout_completed`. Como está, a guarda da R1 não se calcula | média |
| f3 | "cota … 4 a 6 meses, ESTIMADO sobre tamanho não medido" | Estimativa sem base é HIPÓTESE. Agora medido (e2) | média |
| f4 | R6: "imagem gerada em menos de 50 ms num Android de entrada", com base em "5–21 ms, MEDIDO" | Os 5–21 ms são só o desenho. A mesma medição dá **84–88 ms de PNG** com CPU 4× (`momentos.md:51` e 833). A meta já falha pela medição citada, e CPU 4× no Chromium não é um Android de entrada | média |
| f5 | Contrastes do branco translúcido | Inverteu vermelho e verde, e a 75% os valores diferem ~0,1 (c4). A conclusão se mantém | baixa |
| f6 | "Lei 8.234/1991 … MEDIDO o texto", e a citação vai para a interface | Ver d3: o inciso de prescrição fala em "enfermos" (resumo do buscador; texto oficial bloqueado aqui) | média |
| f7 | "4:5 é o retrato do feed (DE MEMÓRIA)" | 4:5 segue como a recomendação de envio. Desde 2025 a grade do perfil corta em 3:4, com área segura de ~1012×1350 ([Oktopost](https://www.oktopost.com/blog/instagram-grid-size-guide/), [Neal Schaffer](https://nealschaffer.com/instagram-post-size/); o [Buffer](https://buffer.com/resources/instagram-grid/) diverge). O cartão 4:5 precisa da área segura 3:4 | baixa |
| f8 | "7 momentos de pico (MEDIDO no estudo anterior)" | É uma contagem de classificação de analista, não uma medida | baixa |
| f9 | Rascunhos "textos completos em `personal.md` §7.5" e a decisão 24 ("o rascunho traz só fatos") | O §7.5 tem ações inventadas pelo app: n.º 5 "Na próxima, comece pelo {letra}" e n.º 2 "Vou ajustar a ficha e te mando". Contradiz a decisão 24 | baixa |
| f10 | Regra 3.6 com tetos de 10% e 25% | Os números são arbitrários, e a memória da Smart Fit é DE MEMÓRIA. O rebrand de 09/2026 trocou a paleta (VERIFICADO PARCIAL em `sistema-visual.md:643`). A regra é razoável como gosto, não como medida | baixa |

---

## Resumo por gravidade

- **Alta (4):**
  - b1: faixa de ajuste e teclado;
  - d1: autorização no `/abrir`;
  - d2: dor no fechamento e conteúdo de saúde sem revisor;
  - e1: ordem contra o piloto.
- **Média (12):**
  - a1: C amarelo e preto;
  - a2: numeral "20";
  - a3: "PARA HOJE" azul;
  - a4: R1 subtrai primeiro;
  - b2: fila só com o que já foi aberto;
  - b5: chaves fora do "Apagar";
  - c1: overflow a 360;
  - c2: alvos;
  - c3: iPhone;
  - d3: dieta;
  - d4: analytics;
  - e2 e e3, com f2, f3, f4 e f6.
- **Baixa:** o resto.

---

## As 5 mudanças que eu faria no plano

1. **Refazer a ordem em torno do piloto.**
   - Um **pré-piloto de ~5 dias**:
     - R0;
     - R0-D (com o sim do dono, sem as fichas de orientação);
     - painel primeiro no `/testar`;
     - `/abrir` mínimo com a linha de autorização, o estado "JÁ ESTÁ AQUI" e a prévia PNG estática;
     - "Responder" em `/receber`;
     - fotos do relatório desligadas.
   - **Sessão congelada** nos 14 dias.
   - R4 e R5 logo depois, com teste em iPhone e Android.
   - R9 a R11 dependem do dia 14 (nuvem ou local).
   - A fila do piloto com 5 tipos, não 14.
2. **Fazer o plano obedecer às próprias regras de cor:**
   - "PARA HOJE" sem campo azul e com um primário só;
   - molde = letra, nunca "20";
   - capa e cartão do treino C sem borracha (faixas giz);
   - regra do amarelo por vizinhança, testada no C;
   - regra (g) em todo o app (18 arquivos hoje);
   - neutralizar a moldura só no mesmo deploy da primeira superfície que soma.
3. **Sessão desenhada para o teclado e para 360 px:**
   - faixa de ajuste **acima** da linha (ou −/+ da carga até o teste em aparelho);
   - rodapé e faixa do descanso recolhem com o teclado, e o relógio vai para o cabeçalho;
   - linha de 64 com ✓ de 56;
   - botão da vez "Feita · 52,5 × 6";
   - "Última" em duas linhas;
   - alvos por categoria (série ≥ 56, navegação ≥ 44 com folga);
   - caminho do iPhone sem vibração por escrito.
4. **Passe de privacidade e legal antes de qualquer tela:**
   - linha de autorização no `/abrir` com teste;
   - nenhuma pergunta de saúde nova (dor no fechamento vem das sessões);
   - itens de conteúdo de saúde marcados "bloqueado pelas decisões 4 e 5";
   - enumeração de analytics sem categorias de saúde;
   - chaves novas com prefixo `sr:v1:`;
   - nome da personal no cartão só com o sim dela;
   - aviso da dieta sem citar lei, com procedência "registrado por … a partir do plano de …";
   - o cardápio automático de quem treina sozinho de volta à R0-D;
   - CREF de exemplo impossível.
5. **Higiene de evidência:**
   - métricas com os eventos que existem (`workout_started` e `workout_completed`);
   - sem A/B nem meta percentual no piloto;
   - "4 a 6 meses" trocado pela projeção medida, com `storage_band` como portão;
   - meta do cartão revista pelo PNG de 84–88 ms;
   - corrigir "px por segundo" e os contrastes trocados;
   - área segura 3:4 no 4:5;
   - os rascunhos do §7.5 que prescrevem ação, fora.

---

## Arquivos desta crítica

- `<rascunho>/out/critica.md` (este arquivo)
- `<rascunho>/out/critica/contraste.py`
- `<rascunho>/out/critica/medir-texto.js`
- `<rascunho>/out/critica/medir-espaco.js`

**Fontes da web:**
- [Justia, Lei 8.234/91](https://brasil.justia.com/nacionales/leis/8-234-de-17-9-91/gdoc)
- [Migalhas, ADI 803](https://www.migalhas.com.br/quentes/266284/stf-e-constitucional-lei-que-estabelece-atividades-privativas-de-nutricionistas)
- [Senado, ADI 803](https://legis.senado.leg.br/norma/26347592)
- [Oktopost](https://www.oktopost.com/blog/instagram-grid-size-guide/)
- [Neal Schaffer](https://nealschaffer.com/instagram-post-size/)
- [Buffer](https://buffer.com/resources/instagram-grid/)
