---
name: Shape Real
description: Ficha de treino com memória para personal e aluno, vestida no código de cores das anilhas de competição.
colors:
  plate-red: "#d3241c"
  plate-blue: "#1e4fd0"
  plate-yellow: "#f3b905"
  plate-yellow-hover: "#ffc81a"
  plate-green: "#12843f"
  plate-white: "#fbfbf9"
  plate-chrome: "#a9afb6"
  cromo-claro: "#d9dde1"
  cromo-sombra: "#6b7179"
  trava: "#5b6169"
  molde-10: "#0e7136"
  molde-15: "#e2ab00"
  molde-20: "#1a45b8"
  molde-25: "#bd1f18"
  borracha: "#161616"
  iron: "#12151a"
  iron-2: "#232830"
  chalk: "#f1f2ee"
  paper: "#ffffff"
  white: "#ffffff"
  steel: "#535b67"
  pencil: "#858c96"
  rule: "#d9dcd5"
  rule-strong: "#b8bcb4"
typography:
  display:
    fontFamily: "Big Shoulders Display, Archivo Variable, ui-sans-serif, system-ui, sans-serif"
    fontSize: "3.25rem"
    fontWeight: 900
    lineHeight: 0.9
    letterSpacing: "0"
    fontFeature: '"lnum" 1'
  headline:
    fontFamily: "Big Shoulders Display, Archivo Variable, ui-sans-serif, system-ui, sans-serif"
    fontSize: "2.5rem"
    fontWeight: 900
    lineHeight: 0.98
    letterSpacing: "0"
  headline-fechamento:
    fontFamily: "Big Shoulders Display, Archivo Variable, ui-sans-serif, system-ui, sans-serif"
    fontSize: "2.25rem"
    fontWeight: 900
    lineHeight: 0.98
    letterSpacing: "0"
  numeral:
    fontFamily: "Big Shoulders Display, Archivo Variable, ui-sans-serif, system-ui, sans-serif"
    fontSize: "3.4rem"
    fontWeight: 900
    lineHeight: 0.9
    letterSpacing: "0"
    fontFeature: '"tnum" 1, "lnum" 1'
  title:
    fontFamily: "Big Shoulders Display, Archivo Variable, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.75rem"
    fontWeight: 900
    lineHeight: 0.9
    letterSpacing: "0"
  molde:
    fontFamily: "Big Shoulders Display, Archivo Variable, ui-sans-serif, system-ui, sans-serif"
    fontSize: "12rem"
    fontWeight: 900
    lineHeight: 1
    letterSpacing: "0"
  numeral-app:
    fontFamily: "Big Shoulders Display, Archivo Variable, ui-sans-serif, system-ui, sans-serif"
    fontSize: "2rem"
    fontWeight: 900
    lineHeight: 1
    letterSpacing: "0"
    fontFeature: '"tnum" 1, "lnum" 1'
  title-secao:
    fontFamily: "Big Shoulders Display, Archivo Variable, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.6rem"
    fontWeight: 900
    lineHeight: 0.98
    letterSpacing: "0.005em"
  title-sm:
    fontFamily: "Big Shoulders Display, Archivo Variable, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.5rem"
    fontWeight: 900
    lineHeight: 1
    letterSpacing: "0.005em"
  title-painel:
    fontFamily: "Big Shoulders Display, Archivo Variable, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.375rem"
    fontWeight: 900
    lineHeight: 1
    letterSpacing: "0.005em"
  aba:
    fontFamily: "Big Shoulders Display, Archivo Variable, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 900
    lineHeight: 1
    letterSpacing: "0.005em"
  molde-app:
    fontFamily: "Big Shoulders Display, Archivo Variable, ui-sans-serif, system-ui, sans-serif"
    fontSize: "15rem"
    fontWeight: 900
    lineHeight: 1
    letterSpacing: "0"
  wordmark:
    fontFamily: "Big Shoulders Display, Archivo Variable, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.45rem"
    fontWeight: 900
    lineHeight: 1
    letterSpacing: "0.01em"
  body-lead:
    fontFamily: "Archivo Variable, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.625
  body:
    fontFamily: "Archivo Variable, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 400
    lineHeight: 1.625
  button:
    fontFamily: "Archivo Variable, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 700
    lineHeight: 1.375
  label:
    fontFamily: "Archivo Variable, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.8125rem"
    fontWeight: 600
    lineHeight: 1.5
  label-coluna:
    fontFamily: "Archivo Variable, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.6875rem"
    fontWeight: 700
    letterSpacing: "0.06em"
    fontVariation: '"wdth" 112'
rounded:
  marca: "2px"
  selo: "4px"
  ficha: "6px"
  aba: "8px"
  cartao: "10px"
spacing:
  gutter: "16px"
  acoes: "12px"
  bloco: "32px"
  secao: "64px"
  secao-lg: "96px"
components:
  button-hero:
    backgroundColor: "{colors.plate-yellow}"
    textColor: "{colors.iron}"
    typography: "{typography.button}"
    rounded: "{rounded.ficha}"
    padding: "12px 28px"
    height: "56px"
  button-hero-hover:
    backgroundColor: "{colors.plate-yellow-hover}"
  button-campo:
    backgroundColor: "{colors.white}"
    textColor: "{colors.iron}"
    typography: "{typography.button}"
    rounded: "{rounded.ficha}"
    padding: "12px 24px"
    height: "56px"
  button-campo-hover:
    backgroundColor: "{colors.chalk}"
  button-contorno:
    textColor: "{colors.white}"
    typography: "{typography.button}"
    rounded: "{rounded.ficha}"
    padding: "12px 24px"
    height: "56px"
  controle-barra:
    textColor: "{colors.white}"
    rounded: "{rounded.ficha}"
    size: "44px"
  piso:
    backgroundColor: "{colors.borracha}"
    textColor: "{colors.white}"
  cabecalho:
    backgroundColor: "{colors.borracha}"
    textColor: "{colors.white}"
    height: "64px"
    padding: "0 16px"
  campo-10:
    backgroundColor: "{colors.plate-green}"
    textColor: "{colors.white}"
    padding: "64px 16px"
  campo-10-molde:
    textColor: "{colors.molde-10}"
    typography: "{typography.molde}"
  campo-15:
    backgroundColor: "{colors.plate-yellow}"
    textColor: "{colors.iron}"
    padding: "64px 16px"
  campo-15-molde:
    textColor: "{colors.molde-15}"
    typography: "{typography.molde}"
  campo-20:
    backgroundColor: "{colors.plate-blue}"
    textColor: "{colors.white}"
    padding: "64px 16px"
  campo-20-molde:
    textColor: "{colors.molde-20}"
    typography: "{typography.molde}"
  campo-25:
    backgroundColor: "{colors.plate-red}"
    textColor: "{colors.white}"
    padding: "64px 16px"
  campo-25-molde:
    textColor: "{colors.molde-25}"
    typography: "{typography.molde}"
  leitura-carga:
    textColor: "{colors.white}"
    typography: "{typography.numeral}"
  aba-sistema:
    textColor: "{colors.white}"
    rounded: "{rounded.aba}"
    padding: "10px 16px"
    height: "44px"
  aba-sistema-ativa:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.iron}"
  folha-sistema:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.iron}"
    rounded: "{rounded.cartao}"
    padding: "20px"
  cartao-plano:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.iron}"
    rounded: "{rounded.cartao}"
    padding: "24px"
  cartao-plano-destaque:
    backgroundColor: "{colors.borracha}"
    textColor: "{colors.white}"
    rounded: "{rounded.cartao}"
    padding: "24px"
  selo:
    backgroundColor: "{colors.plate-yellow}"
    textColor: "{colors.iron}"
    rounded: "{rounded.selo}"
    padding: "2px 6px"
  aviso-beta:
    backgroundColor: "{colors.plate-yellow}"
    textColor: "{colors.iron}"
    typography: "{typography.body}"
    rounded: "{rounded.ficha}"
    padding: "12px 16px"
  marcador:
    rounded: "{rounded.marca}"
    size: "10px"
  moldura-app:
    backgroundColor: "{colors.borracha}"
    textColor: "{colors.white}"
    height: "64px"
  menu-item-ativo:
    backgroundColor: "{colors.plate-yellow}"
    textColor: "{colors.iron}"
    rounded: "{rounded.ficha}"
    height: "44px"
  campo-do-treino:
    textColor: "{colors.white}"
    padding: "16px 16px 20px"
  campo-do-treino-molde:
    typography: "{typography.molde-app}"
  letra-do-treino:
    textColor: "{colors.white}"
    typography: "{typography.title-sm}"
    rounded: "{rounded.selo}"
    height: "44px"
  placar:
    backgroundColor: "{colors.borracha}"
    textColor: "{colors.white}"
    typography: "{typography.numeral}"
    padding: "16px 16px 20px"
  placar-azul:
    backgroundColor: "{colors.plate-blue}"
    textColor: "{colors.white}"
    typography: "{typography.headline}"
  aba-secao:
    textColor: "{colors.chalk}"
    typography: "{typography.aba}"
    rounded: "{rounded.ficha}"
    height: "44px"
  aba-secao-ativa:
    backgroundColor: "{colors.plate-yellow}"
    textColor: "{colors.iron}"
  trilho-abas:
    backgroundColor: "{colors.borracha}"
    rounded: "{rounded.cartao}"
    padding: "4px"
  horario-refeicao:
    backgroundColor: "{colors.borracha}"
    textColor: "{colors.white}"
    typography: "{typography.aba}"
    rounded: "{rounded.selo}"
    height: "32px"
---

# Design System: Shape Real

## Overview

**Creative North Star: "O Código das Anilhas"**

A página é uma barra carregada. O código de cores das anilhas de competição (25 vermelho, 20 azul, 15 amarelo, 10 verde, 5 branco, 1,25 cromado) é o sistema inteiro: cada carga veste a cor da sua anilha, e a cor ocupa seções de ponta a ponta, não detalhes. O piso é borracha preta de academia; as seções de leitura são giz e papel; o cromo da barra vira trilho entre seções claras. A voz dos títulos e dos números é a das letras moldadas na borracha: Big Shoulders Display 900, condensada, em caixa alta. Todo o resto fala em Archivo.

A densidade é baixa e os elementos são grandes, porque a tela é o celular na mão entre uma série e outra: ações de 56 px, controles de 44 px, números enormes. A prova é o app funcionando, não promessa: a barra da primeira dobra se carrega com a mesma calculadora de anilhas do app (`src/lib/domain/plates.ts`), e todo dado de exemplo leva o rótulo "Exemplo" ou "Dados ilustrativos". Recusas confirmadas na direção: a página creme anterior, com detalhes vermelhos miúdos e mocks de planilha; e o herói de academia escuro, com neon e foto de atleta.

**Escopo.** Este mundo cobre o produto inteiro desde a fase 2 (11/12/2026): a página inicial pública (`src/app/(site)/page.tsx` e `src/components/landing/*`), o cabeçalho e o rodapé do site, a marca, a imagem de prévia de link e as telas do app (Hoje, Sessão, Fichas, Histórico, Evolução, Dieta, Conta, o painel do personal e os links do aluno). No app, a cor de anilha deixa de ser só seção e vira o **código dos treinos**: cada letra de treino veste a anilha da sua posição (ver Colors). Continuam incumbentes, de propósito: os campos de formulário (Input, Select, Textarea, Stepper), a BarbellView de `brand.tsx`, os gráficos da Evolução e o rodapé claro da Sessão, com o descanso. Iron continua sendo a tinta e a ação cheia no claro.

**Key Characteristics:**
- Cor de anilha em campo inteiro, na ordem da carga: 10 verde, 15 amarelo, 20 azul, 25 vermelho.
- Piso de borracha na primeira dobra, no cabeçalho e no rodapé; giz e papel nas seções de leitura.
- Big Shoulders Display 900 em caixa alta para títulos, números e marca; Archivo para parágrafo, rótulo e botão.
- Uma barra de verdade, desenhada de lado, que se carrega sozinha e responde ao −/+ com a calculadora do app.
- O número da anilha moldado ao fundo de cada campo, um tom mais escuro que o campo.
- Cromo na barra, nas travas e no trilho entre seções claras.
- Plano: sem vidro, quase sem sombra; a profundidade vem das camadas de cor.

## Colors

Saturação total do código de competição sobre borracha preta e giz: cada cor diz uma carga antes de dizer qualquer outra coisa.

### Primary
- **Vermelho 25** (#d3241c): o campo do fechamento, a anilha de 25 na barra, a primeira anilha do PlateMark e o ponto da palavra SHAPE·REAL (pelo `--color-brand`, mesmo valor) e o + das perguntas frequentes. Branco sobre ele: 5,2:1 (medido). Nunca é cor de botão.
- **Azul 20** (#1e4fd0): o campo do painel do personal, o marcador da lista de Evolução e o anel de foco no claro. Branco sobre ele: 6,8:1 (medido). Sobre a borracha fica abaixo de 3:1, por isso nunca vira cor de número ali.
- **Amarelo 15** (#f3b905): o campo do aluno no celular; a única ação cheia sobre a borracha; a última linha do título da primeira dobra; o aviso do beta, o selo "Para personais" e a seleção de texto. Iron sobre ele: 10,2:1 (medido).
- **Amarelo Aceso** (#ffc81a): só o hover da ação amarela da primeira dobra.
- **Verde 10** (#12843f): o campo do sistema de treino; o ✓ da regra de progressão na primeira dobra; as letras dos treinos (A, B, C) na folha do seletor; os dias treinados no mock do painel. Branco sobre ele: 4,77:1 (medido), no limite do AA.
- **Branco 5** (#fbfbf9): a anilha de 5 kg da calculadora. Nenhuma barra que a página mostra sozinha a usa (ver Dívida conhecida em Components).

### Secondary
- **Cromo** (#a9afb6): a barra, as mangas, a anilha de 1,25 e a faixa de 4 px do trilho.
- **Cromo Claro** (#d9dde1) e **Sombra do Cromo** (#6b7179): topo e base do degradê vertical da barra (Cromo no meio). A Sombra do Cromo também é o fio de 1 px do trilho e a cor das presilhas, na barra e no PlateMark.
- **Trava** (#5b6169): as travas internas e o anel da ponta da barra.

### Tertiary
- **Molde 10, 15, 20 e 25** (#0e7136, #e2ab00, #1a45b8, #bd1f18): o número moldado ao fundo de cada campo, um tom abaixo da cor do campo. Com texto branco, onde o número passa por baixo o contraste só sobe; no amarelo, iron sobre o Molde 15 ainda dá 8,8:1 (calculado).

### Neutral
- **Borracha** (#161616): o piso preto neutro, sem o azul do iron. Na página inicial: primeira dobra, cabeçalho, rodapé e o cartão do plano em destaque. No app: a moldura (menu lateral, cabeçalho e menu de baixo do celular), o cabeçalho da Sessão, o placar da Dieta, o trilho das abas de seção, as plaquinhas (horário da refeição, número do exercício na Sessão), o círculo da inicial do aluno e, desde a revisão final de 11/12, o selo de recorde (sempre com troféu + palavra; o vermelho é o treino A).
- **Iron** (#12151a): a tinta. Texto sobre giz, papel, branco e amarelo; casas dos dias de treino na folha do seletor. É o token incumbente do app, com o valor de sempre. Desde 11/12 é também a cor de "feito" (`done`): série marcada, exercício concluído, aviso de confirmação, ✓ do relatório. O verde é o treino D.
- **Iron 2** (#232830): o painel escuro do mock do personal, sobre o campo azul.
- **Giz** (#f1f2ee): fundo das seções Dieta e Perguntas frequentes. Sobre a borracha, é o texto secundário em opacidades fixas: 85% no parágrafo, 75% em rótulos de dado, 70% em letra miúda, 60% em separadores.
- **Papel** (#ffffff): seções Evolução e Planos, a folha do seletor e, no app, as folhas (`.folha`: papel erguido sobre o giz com a sombra Objeto erguido, sem borda cinza).
- **Branco** (#ffffff): texto e ação cheia sobre verde, azul e vermelho, e os anéis translúcidos sobre escuro e campos (70% no contorno da ação alternativa, 35% no controle quieto, 10% no hover e nas divisórias).
- **Aço** (#535b67): texto secundário no claro (6,1:1 sobre giz, calculado).
- **Lápis** (#858c96): "Dados ilustrativos" no claro; folga na semana de exemplo.
- **Pauta** (#d9dcd5) e **Pauta Forte** (#b8bcb4): linhas das listas pautadas (FAQ, folha do seletor, linhas dentro das folhas do app), contorno das anilhas claras e das casas vazias. Não é borda de cartão no app.

### Named Rules
**A Regra do Campo Inteiro.** Cor de anilha numa superfície ocupa a seção de ponta a ponta. Fora dos campos, ela só aparece como peça de anilha: a anilha desenhada, a lasca ao lado do número, o marcador quadrado, o selo e, sobre a borracha, o amarelo da ação e da última linha do título.

**A Regra da Carga Crescente.** Os campos descem na ordem 10 verde, 15 amarelo, 20 azul, 25 vermelho: cada etapa pesa mais, até o fechamento vermelho. As seções de leitura (papel e giz) entram entre o 20 e o 25.

**A Regra da Tinta por Campo.** Branco no verde, no azul e no vermelho; iron no amarelo. O anel de foco acompanha: azul no claro, giz no escuro e nos campos verde, azul e vermelho, iron no amarelo.

**A Regra do Código dos Treinos.** No app, a letra do treino é a anilha da sua posição na ficha, em ordem de carga: A 25 vermelho, B 20 azul, C 15 amarelo, D 10 verde, E 5 branco, F 1,25 cromado, e recomeça no G. A mesma letra tem a mesma cor em toda tela (Hoje, Sessão, Fichas, Histórico, link do aluno) e no campo inteiro do próximo treino. Treino livre e treino sem ficha ficam cromados. A fonte é `src/lib/ui/cor-do-treino.ts`; a cor entra pelo estilo `var(--plate-*)`, nunca por classe `bg-plate-red` (a regra (a) de `color-usage.test.ts` continua valendo fora da anilha). Tinta: branco no vermelho, azul e verde; iron no amarelo, no branco e no cromado; o teste `cor-do-treino.test.ts` mede 4,5:1 ou mais em todas.

**A Regra da Cor que Não Julga.** Cor de anilha diz qual treino, nunca se está bom ou ruim. Acima ou abaixo da meta, atrasado ou em dia, feito ou recorde: sinal, palavra e ícone, em iron, borracha e aço. Por isso "feito" é iron e o recorde é borracha com troféu (revisão final de 11/12). Ficam de fora, por serem outra coisa: o botão do WhatsApp (verde da marca dele), o vinho de erro e o azul dos links. O azul do link e o azul do treino B ainda dividem matiz: dívida anotada.

## Typography

**Display Font:** Big Shoulders Display (com Archivo Variable de reserva)
**Body Font:** Archivo Variable (com ui-sans-serif e system-ui)
**Label/Mono Font:** Archivo Variable a 112% de largura, só nos rótulos de coluna

**Character:** As letras moldadas na borracha das anilhas, condensadas e pesadas, contra uma sans larga e calma que faz todo o trabalho de leitura. A display nunca escreve parágrafo; a Archivo nunca grita.

As duas fontes são servidas pelo próprio site, com `font-display: swap`, sem preload e com a versão no nome do arquivo (`-v1`), porque o service worker guarda os `.woff2` citados no CSS. Archivo: recorte latino do pt-BR com pesos 400–800 e larguras 100–118%, 51,1 KB (medido); a latin-ext só baixa se aparecer um caractere raro. Big Shoulders Display: pesos 700–900, os mesmos caracteres, 20,5 KB (medido), licença OFL (`public/fonts/OFL.txt`). O que ficar fora do recorte cai na Archivo.

### Hierarchy
- **Display** (900; 3,25rem, 5rem a partir de 640 px, 4,5rem a partir de 1024 px, 5,25rem a partir de 1280 px; entrelinha 0,9; caixa alta): só o h1 da primeira dobra. Cada frase é um bloco sem quebra; a última, em Amarelo 15. A 360 px, cada linha ocupa 328 px numa caixa de 328 px (medido).
- **Headline** (900; 2,5rem, 3,5rem a partir de 640 px, 4,25rem a partir de 1024 px; entrelinha 0,98; `text-balance`): títulos de seção. A 360 px dá de 2 a 4 linhas sem palavra cortada (medido).
- **Headline de fechamento** (900; 2,25rem, 4rem a partir de 640 px, 5rem a partir de 1024 px; entrelinha 0,98; centrado): só o título do campo vermelho; 3 linhas a 360 px (medido).
- **Numeral** (900; 3,4rem, 4rem a partir de 640 px; algarismos tabulares e alinhados): a carga na leitura da barra. "kg" em caixa baixa a 1,6rem; a carga anterior riscada a 1,6rem em giz 55%. Os preços usam a mesma voz a 3,25rem.
- **Title** (900; 1,75rem; 2 a 2,25rem em nome de plano e de sistema): termos da lista do campo amarelo, nome do sistema, nome do plano, letra do treino.
- **Molde** (900; 12rem, 20rem a partir de 640 px, 26rem a partir de 1024 px; entrelinha 1): o número moldado do campo. Decorativo e escondido do leitor de tela.
- **Escala do app** (900; caixa alta pela classe `.plate-type`, com +0,005em): título de página a 2,5rem (3,25rem a partir de 640 px); título do próximo treino a 2,25rem (2,5rem a partir de 640 px); números de destaque a 2rem (Numeral app) e 2,5rem no placar do personal; calorias do placar da Dieta a 3,4rem (Numeral); título de seção a 1,6rem; título de diálogo, relógio da sessão e letra média a 1,5rem; título de painel, número do exercício e letra da semana a 1,375rem; abas, horário da refeição e letra pequena a 1,125rem; o molde do campo do treino a 12rem (15rem a partir de 640 px).
- **Wordmark** (900; 1,45rem; entrelinha 1; +0,01em): SHAPE·REAL, com o ponto em Vermelho 25.
- **Body lead** (Archivo 400; 1,0625rem; entrelinha 1,625): o parágrafo sob cada título, até 42rem de largura (34rem na primeira dobra).
- **Body** (Archivo 400; 0,9375rem; 1,625 em texto corrido, 1,375 em listas): listas, termos, respostas das perguntas frequentes (até 65 caracteres por linha).
- **Botão** (Archivo 700; 1,0625rem; 1,375): ações cheias e de contorno.
- **Label** (Archivo 600; 0,8125rem): rótulos de dado sobre a borracha ("Exemplo · Rafael · Supino reto com barra", "por lado"), em giz 75%.
- **Rótulo de coluna** (Archivo 700; 0,6875rem; 112% de largura; +0,06em; caixa alta): cabeçalhos do mock do painel e o selo "beta" da marca. É a classe incumbente `.col-head`, reaproveitada.

### Named Rules
**A Regra da Placa.** Big Shoulders só em títulos, números de destaque, letras de treino, abas e marca, sempre em 900 e em caixa alta. A unidade fica em caixa baixa: número com `.num` dentro de `.plate-type` não sobe a caixa, e a unidade num `<span class="unidade">` também não ("55 kg × 6", "3.020 kcal"). Parágrafo, rótulo e botão são Archivo.

**A Regra do Título sem Sobretítulo.** Nada de rótulo pequeno empilhado sobre um título. Quando a seção precisa de nome para o leitor de tela e o título visível já diz o que é, o nome vai dentro do título, em `sr-only` ("Próximo treino: Treino B — Costas…").

**A Regra da Frase por Linha.** No h1, quem quebra a linha é o texto: cada frase num bloco sem quebra, para que a troca da fonte reserva pela de placa não mude a altura. Antes de mudar um tamanho de título, meça a frase mais longa a 360 px.

**A Regra do Ç.** Título de várias linhas usa entrelinha 0,98 (`--display-leading`), não 0,9: a 0,9 o Ç de uma linha encostava no acento da linha de baixo (medido).

## Layout

O conteúdo vive num contêiner de 72rem com margem lateral de 16 px; os campos de cor sangram de ponta a ponta da janela por trás dele. Cada seção tem 64 px de respiro em cima e embaixo, 96 px a partir de 1024 px. Do título ao parágrafo, 16 px; do texto ao conteúdo (seletor, mock, demonstração), 32 a 40 px.

- **Primeira dobra.** A ordem do HTML é a do celular: título, barra (de ponta a ponta da tela), leitura da carga, ações, parágrafo, controles −/+, garantias. A 360 × 740 a barra inteira e a ação principal cabem na primeira tela (medido). A partir de 1024 px, uma grade de duas colunas (48 px entre elas) com as áreas `h1 fig / p fig / ctas ctl / solo ctl` põe texto e ações à esquerda e a barra à direita, sangrando até a borda direita da janela.
- **Seções com mock.** Uma coluna no celular; a partir de 1024 px, texto à esquerda e mock à direita (1fr com o celular desenhado em largura própria; 1fr com 1,15fr no painel; 1fr com 1,1fr na evolução), com 48 a 80 px entre as colunas.
- **Planos.** No celular, uma faixa que rola para o lado com encaixe, cada plano com 85% da tela, em vez de três cartões empilhados; a partir de 1024 px, três colunas.
- **Perguntas frequentes.** A partir de 1024 px, título à esquerda (1fr) e perguntas à direita (2fr).
- **Abas do seletor.** Rolam para o lado no celular, sangrando até a borda da tela.
- **Ações.** Largura total e empilhadas com 12 px no celular; lado a lado a partir de 640 px.
- **Cabeçalho.** Fixo, 64 px de altura; os links de seção aparecem a partir de 768 px.
- Medido: sem rolagem horizontal a 360, 390 e 1440 px; todo alvo de toque com pelo menos 44 px.

### Named Rules
**A Regra do Celular Primeiro.** A ordem do DOM é a do celular. O desktop reorganiza com áreas de grade, nunca com outra ordem no HTML.

## Elevation & Depth

O mundo é plano. A profundidade vem de camadas de cor empilhadas como anilhas na manga: campos saturados um depois do outro, o número moldado atrás do conteúdo (um tom abaixo do campo), e o trilho cromado costurando as seções claras. O cabeçalho é sólido, sem vidro nem desfoque. Só ganham sombra os objetos que pousam sobre um campo.

### Shadow Vocabulary
- **Folha sobre campo** (`box-shadow: 0 18px 40px -24px rgb(0 0 0 / 0.55)`): a folha branca do seletor de sistema sobre o campo verde.
- **Objeto erguido** (`box-shadow: 0 1px 0 rgb(18 21 26 / 0.04), 0 8px 24px -12px rgb(18 21 26 / 0.18)`): o celular desenhado sobre o campo amarelo. É o token incumbente `--shadow-lift`.
- **Trilho** (`border-top: 4px solid` Cromo, com `box-shadow: inset 0 1px 0` Sombra do Cromo): a costura entre seções claras vizinhas (antes de Dieta, Planos e Perguntas frequentes). Não é elevação; é o cromo da barra.

### Named Rules
**A Regra do Piso Plano.** Seção não tem sombra nem degradê. Só a folha e o objeto que pousam num campo ganham sombra; entre duas seções claras vai o trilho.

## Shapes

A forma de referência é a anilha vista de lado: uma laje alta de cantos arredondados (3,5 num desenho de 400 de largura) sobre uma manga de aço. A altura acompanha o peso (25 e 20 com 100%, 15 com 92%, 10 com 84%, 5 com 66%, 2,5 com 52%, 1,25 com 44%) e a largura também (17 de 10 kg para cima, 12 na de 5, 9,5 na de 2,5, 10 na de 1,25). Cada anilha tem um filete de brilho branco a 22% no topo e contorno preto a 35% (55% nas pequenas, para a cromada não sumir na manga).

- Ações, controles e o aviso do beta: cantos suaves de 6 px (`--radius-ficha`).
- Folhas e cartões: 10 px. Topo das abas e painel da dieta: 8 px.
- Selos: 4 px. Marcador de lista: quadrado de 10 px com cantos de 2 px.
- No escuro e nos campos, contorno é anel por dentro, não borda: 2 px de branco a 70% na ação alternativa, 1 px de branco a 35% no controle quieto.
- Marca: o PlateMark é a ponta de uma barra carregada num quadrado de 32: manga cromada, anilhas de 25, 20 e 15 no código de cores e a presilha. Funciona no claro e no escuro.

## Components

### Buttons
Grandes, chapados e sem sombra: um toque de polegar entre séries.
- **Shape:** cantos suaves (6 px).
- **Ação cheia na borracha:** Amarelo 15 com texto iron, 56 px de altura, Archivo 700 a 1,0625rem, seta de 20 px à direita, largura total no celular. Hover em Amarelo Aceso. Uma por região visível.
- **Ação cheia nos campos:** branco com texto iron, 56 px, hover em giz.
- **Alternativa (contorno):** texto branco, anel interno de 2 px em branco a 70%, hover com fundo branco a 10%. Na primeira dobra tem 48 px e texto de 1rem no celular, 56 px a partir de 640 px.
- **Ativo:** desce 1 px. A transição é só de cor, 150 ms.
- **Foco:** anel de 2 px a 2 px de distância, na cor da superfície (Regra da Tinta por Campo).
- **Porta secundária:** "Treino sozinho: minha ficha em 1 minuto" é um link sublinhado (sublinhado branco a 40–50% que fica cheio no hover), com 44 px de altura mínima, logo abaixo das ações.
- **Controles −/+ da barra:** 44 × 44 px, anel de 1 px em branco a 35%, ícone de 20 px, hover com fundo branco a 10%; 35% de opacidade quando chegam ao limite (20 kg e 300 kg).
- **Incumbentes:** dentro da folha do seletor e dos cartões de plano, a página usa o Button/LinkButton do app (secondary em papel com borda Pauta Forte; inverse em giz). Ficam como estão até a fase 2.

### Chips
- **Selo:** "Para personais" em Amarelo 15 com texto iron, 0,75rem 700, cantos de 4 px. O selo "beta" da marca usa o mesmo amarelo (pelo `--color-warn-fill`, mesmo valor) com o rótulo de coluna em iron.
- **Aviso do beta:** faixa em Amarelo 15 com texto iron, cantos de 6 px, 12 × 16 px de respiro, na seção Planos.

### Cards / Containers
- **Corner Style:** 10 px.
- **Folha do seletor:** papel, sem o canto superior esquerdo (onde encosta a aba ativa), 20 px de respiro (28 px a partir de 640 px), sombra Folha sobre campo.
- **Cartão de plano:** papel com borda Pauta Forte, 24 px de respiro. O do personal, em destaque, é borracha com texto branco, ✓ em amarelo e o selo.
- **Mocks:** sempre com o rótulo "Dados ilustrativos". O painel do personal é Iron 2 com borda branca a 15% sobre o azul; a evolução é papel com borda Pauta Forte; o celular desenhado tem moldura iron de 10 px e cantos de 38 px.

### Inputs / Fields
- **Style:** o único campo da página é a caixa de texto da demonstração de dieta, que é o Textarea incumbente do app (papel, borda Lápis, 6 px, texto de 16 px para o Safari do iPhone não ampliar a tela). Este mundo ainda não tem campo próprio.

### Navigation
- **Cabeçalho:** borracha sólida, fixo no topo, 64 px, divisória branca a 10% embaixo. Marca à esquerda, com alvo de 44 px. Links de seção (Archivo 500 a 0,9375rem, giz a 85%, sublinhado no hover) a partir de 768 px; "Entrar" a partir de 640 px; "Começar grátis" com anel de 1 px em branco a 35%, 44 px de altura ("Começar" no celular).
- **Rodapé:** borracha; marca, uma frase em giz a 70%, links de 44 px em giz a 85% e o aviso de saúde a 0,75rem em giz a 60% sobre uma divisória branca a 10%.
- As âncoras levam aos campos: "Como funciona" ao 10, "Para personais" ao 20, "Planos" à seção de preços.

### Campo de anilha
A assinatura das seções: uma seção inteira na cor de uma anilha, com o número dela moldado ao fundo.
- O número fica no canto superior direito, saindo pela borda, no tom Molde do campo, atrás do conteúdo e escondido do leitor de tela.
- Cada campo declara a superfície: escura no verde, no azul e no vermelho; "amarelo" no amarelo, onde o anel de foco vira iron.
- Listas dentro e perto dos campos usam o marcador quadrado de 10 px em cor de anilha (amarelo no azul, azul no papel) no lugar de ícone.
- No campo amarelo, os termos da lista são Title em Big Shoulders sobre uma régua iron de 2 px.
- **Dívida conhecida:** o número moldado é cortado na costura entre seções (a seção corta o que passa da borda de cima). Está aceito por enquanto; não é regra para novas seções.

### Barra carregada
A assinatura da primeira dobra: uma barra olímpica de lado que se carrega até a próxima carga do aluno.
- **Desenho:** 400 × 140, barra e mangas com o degradê de cromo, travas em Trava, ponta esquerda acabada (no desktop a figura sangra só para a direita). No celular ocupa a tela de ponta a ponta.
- **Exemplo:** supino reto com barra, 100 kg, 4 × 8 em todas as séries; a regra do app sobe 2,5 kg para 102,5 kg; por lado, 25 + 15 vira 25 + 15 + 1,25. O HTML do servidor já sai com a barra e a frase certas, sem JavaScript.
- **Movimento:** na primeira pintura, só com CSS, a 25 e a 15 deslizam para a manga vindas de fora (44 px, de transparente a visível, 520 ms, `cubic-bezier(0.16, 1, 0.3, 1)`, 90 ms entre uma anilha e a outra). A de 1,25 entra uma vez, 700 ms depois de a barra ficar com 60% ou mais à vista (sem IntersectionObserver, 1,2 s depois de abrir). Os botões −/+ mudam a carga de 2,5 em 2,5 kg com a mesma calculadora do app, e só as anilhas novas deslizam.
- **Movimento reduzido:** a barra já aparece assentada e carregada, com a 1,25 na hora; nada desliza.
- **Leitura:** rótulo "Exemplo · Rafael · Supino reto com barra"; a carga em Numeral, com a anterior riscada ao lado; "por lado" com cada anilha numa lasca de 6 × 20 px da cor dela antes do número. A leitura é anunciada ao leitor de tela quando muda, e o desenho tem um texto alternativo com a carga e as anilhas.
- **Dívida conhecida:** na carga que a página mostra sozinha (100 para 102,5 kg) e na imagem de prévia, as anilhas de 5 (branca) e de 20 (azul) não aparecem em nenhuma barra; só surgem se a pessoa carregar a barra com o +.

### Abas do seletor de sistema
- Abas em Big Shoulders a 1,3rem, 44 px de altura, topo com cantos de 8 px, sobre o campo verde. A ativa é papel com texto iron e encosta na folha; as outras têm texto branco e hover com fundo branco a 10%.
- Na folha, a semana de exemplo são casas de 44 px em iron com a letra do treino em giz; a folga é uma casa com borda tracejada Pauta Forte e "off" em Lápis. As letras dos treinos na lista pautada são Verde 10.

### Moldura do app
- Menu lateral (a partir de 1024 px, 15rem), cabeçalho e menu de baixo do celular em borracha sólida com `data-surface="dark"`; divisórias em branco a 10%.
- Item ativo: pílula de Amarelo 15 com texto iron, 44 px de altura; os outros em giz a 80% (70% no menu de baixo), hover com fundo branco a 10%.
- O conteúdo fica em giz; papel só nas folhas. Folha = papel com a sombra Objeto erguido (`--shadow-lift`), sem borda e sem filete cinza embaixo do título; as linhas pautadas ficam só entre as linhas de uma lista. Aberta ou em foco (exercício da Sessão), ganha borda iron.

### Campo do treino (Hoje)
- O próximo treino é um campo inteiro na cor da anilha do dia, de ponta a ponta no celular e com cantos de 10 px a partir de 640 px, com a letra moldada atrás (no tom Molde, 12rem e 15rem a partir de 640 px, escondida do leitor de tela).
- Ordem: seletor de dia (as letras como plaquinhas; a escolhida com anel de 2,5 px na tinta do campo), título "Treino B — Costas…", a linha da ficha (nome, personal, exercícios, duração, validade) e a ação "Começar treino B" (branca nos campos escuros, iron nos claros, 56 px, largura total).
- Avisos e a lista de exercícios vão em folhas de papel sobre o campo, com cantos de 6 px.

### Letra do treino e barra da semana
- **Letra:** plaquinha chapada na cor do treino com a letra em Big Shoulders, sem brilho nem chanfro (o filete de brilho é do desenho da anilha, não da plaquinha); anel interno de 1 px em Pauta Forte nas claras (branco e cromado). Tamanhos de 28, 32, 44 e 64 px de altura. Aparece em Fichas, Histórico, Sessão, link do aluno, na semana do Hoje, no último treino do aluno e na lista de alunos do personal.
- **Barra da semana:** uma barra cromada de lado recebe uma anilha por treino feito, na cor do treino e com a altura da carga dela; as que faltam para a meta são anilhas vazias: só o contorno cheio em Pauta Forte, com a manga aparecendo por dentro (nunca tracejado, nunca com fundo, que parecia a anilha branca do treino E). A anilha de hoje desliza ao entrar (respeita o movimento reduzido). É desenho (`role="img"` com o texto da semana); os dias têm texto para o leitor de tela.
- **Dias da semana (Hoje):** sete colunas com a sigla do dia; dia treinado mostra a plaquinha do treino feito, dia sem treino é uma casa de giz sem borda, e hoje ganha anel interno de 2 px em iron. A barra diz quantos; os dias dizem quando. Embaixo, os números da semana ("Treinos na semana 2 de 3 · 1 parcial", que a barra não mostra).
- **Semana na lista do personal:** as mesmas plaquinhas, de 28 px, dos treinos recebidos na semana (na ordem em que foram feitos) e casas de giz para os que faltam até a meta: o personal vê as mesmas letras e cores que o aluno. A inicial do aluno fica num círculo de borracha, nunca numa plaquinha quadrada (na lista e no cabeçalho da página do aluno). Na página do aluno, "Treinos recebidos" usa as mesmas plaquinhas, semana a semana.
- **Hoje no computador:** à esquerda, o campo do treino e logo embaixo a semana; à direita, recordes, dieta e o último treino.

### Placar
- **Dieta:** borracha, de ponta a ponta no celular. Calorias em Numeral; uma barra de 10 px divide as calorias das metas entre proteína (Amarelo 15), carboidrato (Branco 5) e gordura (Cromo), na proporção de 4, 4 e 9 kcal por grama; embaixo, as três metas em gramas lado a lado, cada uma com o marcador quadrado da sua cor. A barra é desenho; os números ficam num `dl`.
- **Personal:** campo azul (anilha de 20) com três números (alunos, quem mandou treino na semana, sem notícias), divisórias em branco a 20%.
- **Refeição:** horário numa plaquinha de borracha de 32 px à esquerda do nome; o subtotal fica numa faixa de giz com as calorias em iron.

### Abas de seção
- Trilho de borracha com 4 px de respiro e cantos de 10 px; abas de 44 px em Big Shoulders a 1,125rem; a ativa é Amarelo 15 com texto iron (a mesma linguagem do menu), as outras em giz a 80% com hover branco a 10%.
- No celular, grade: 3 colunas na página do aluno (personal), para as seis abas; 2 colunas na Evolução; a última aba, sozinha na linha, ocupa a linha inteira. Nada rola para o lado nem corta rótulo. A partir de 640 px, uma linha. Escolhas de formulário (sexo, pose, frequência) continuam no Segmented incumbente.

### Marca
- PlateMark de 28 px e a palavra SHAPE·REAL em Wordmark, com o ponto em Vermelho 25 e o selo "beta" enquanto o app estiver em beta. A marca já é a mesma no app inteiro.

### Imagem de prévia de link
- `src/app/opengraph-image.png`, 1200 × 630: título da primeira dobra, a ponta da barra com 25 + 15 + 1,25 e a marca. A fonte é `.impeccable/assets/opengraph-image.html`, renderizada localmente com o Chromium do Playwright usando os arquivos de `public/fonts`; o texto alternativo fica em `src/app/opengraph-image.alt.txt`. Para mudar a imagem, edite o HTML e renderize de novo; não edite o PNG à mão.
- O fundo da prévia é Iron, não Borracha. A diferença é pequena, mas na próxima renderização o fundo deve ser Borracha.

## Do's and Don'ts

### Do:
- **Faça** de cada seção de destaque um campo inteiro de anilha, na ordem 10, 15, 20, 25, com o número moldado no tom Molde.
- **Use** branco no verde (4,77:1), no azul (6,8:1) e no vermelho (5,2:1) e iron no amarelo (10,2:1), todos medidos; o anel de foco segue a superfície.
- **Desenhe** toda barra com a calculadora real (`platesFor`) e rotule todo dado de exemplo ("Exemplo", "Dados ilustrativos").
- **Mantenha** uma ação cheia por região: amarela sobre a borracha, branca nos campos; a alternativa é o contorno.
- **Meça** a frase mais longa a 360 px antes de mudar um tamanho de título; use 0,98 de entrelinha em título de várias linhas.
- **Dê** pelo menos 44 px a todo alvo de toque e 56 px às ações cheias.
- **Respeite** o movimento reduzido: tudo assentado, nada desliza.
- **Separe** seções claras vizinhas com o trilho cromado.

### Don't:
- **Não** use cor de anilha como filete decorativo, degradê ou palavra destacada no meio de uma frase; a cor é campo ou peça de anilha.
- **Não** pinte número de azul, verde ou vermelho sobre a borracha; a cor vai na lasca ao lado do número.
- **Não** faça botão vermelho: vermelho é anilha, marca e fechamento.
- **Não** monte grade de cartões com ícone; lista leva o marcador quadrado de anilha.
- **Não** use a Big Shoulders em parágrafo, rótulo ou botão, nem em peso abaixo de 900.
- **Não** ponha vidro, desfoque ou sombra em seção; o cabeçalho é sólido.
- **Não** volte à página creme com detalhes vermelhos miúdos e mocks de planilha, nem ao herói escuro com neon e foto de atleta.
- **Não** use cor de anilha para estado (meta batida, atraso, erro); ela diz qual treino ou qual carga.
- **Não** pinte a letra do treino por classe nem invente cor fora de `cor-do-treino.ts`; o código é um só no app inteiro.
- **Não** ponha sobretítulo acima de título, nem rótulo de coluna fazendo papel de título.
- **Não** troque os campos de formulário, os gráficos ou o rodapé da Sessão "para combinar" sem medir de novo a leitura entre séries; ficaram incumbentes de propósito.
