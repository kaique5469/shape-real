# Sistema visual do miolo: kit de componentes no Código das Anilhas

Estudo de 11/12/2026, frente "miolo genérico". Só estudo: nada em `/home/user/shape-real` foi editado.

**Legenda.**
- **MEDIDO:** conferido agora, no código, nos arquivos de fonte, nas capturas do app no ar (versão 0bb551e, as do estudo anterior) ou com script.
- **CALCULADO:** saída de script com fórmula conhecida (contraste WCAG 2.x, métricas da fonte).
- **ESTIMADO:** conta aproximada, com a conta à vista.
- **HIPÓTESE:** julgamento, com a confiança.
- **DE MEMÓRIA:** lembrança minha, não conferida nesta sessão.

**Arquivos deste estudo** (todos em `<rascunho>/out/`):
- `scripts/contraste.mjs` e `scripts/contraste2.mjs`: contraste WCAG de todos os pares. As saídas estão em `scripts/contraste-saida.md` e `scripts/contraste2-saida.md`. O `scripts/confere.mjs` reconfere os valores citados que não estavam nessas saídas.
- `scripts/fontes.py`: recursos OpenType e larguras dos algarismos das duas fontes.
- `scripts/amarelo-preto.py` e `scripts/cobertura.py`: área de cada cor nas capturas.
- `mock/kit.html`, renderizado em `mock/mock-historico.png`, `mock/mock-evolucao.png`, `mock/mock-aluno.png` e `mock/mock-kit.png`: maquete local de três telas com o kit. Foi feita em arquivo, sem rede e sem tocar no site no ar.

---

## 0. Em uma frase

O miolo parece template por três motivos. Primeiro, a única cor saturada que ele mostra é a moldura amarela e preta: menu, abas, selo beta e faixa da demonstração. Segundo, cada item de lista vira uma folha branca igual às outras. Terceiro, a voz da placa (Big Shoulders) foi espalhada por títulos, abas e números sem escala, e nem é tabular. O kit abaixo resolve com uma regra: **ferramenta é neutra, treino é colorido.** O miolo volta a ser a ficha de papel (pauta, colunas, carga riscada), e as peças de anilha entram só onde dizem qual treino ou qual carga.

## 1. Achados medidos agora

### 1.1 A Big Shoulders não tem algarismos tabulares (MEDIDO, `scripts/fontes.py`)

O arquivo do app (`public/fonts/big-shoulders-ptbr-v1.woff2`) tem um só recurso OpenType, `liga`. Não tem `tnum` nem `pnum`.
- **Algarismos proporcionais:** no peso 900, o "1" avança 473 unidades e o "0" avança 879, em 2000 por em.
- **O original também não tem:** conferi o original do fontsource 5.2.5, baixado só para isso em `repos/bsd`. O recorte não perdeu nada.
- **Classes sem efeito:** as 24 combinações de `.num` com `.plate-type` no app não fazem efeito (MEDIDO, por busca no código). O `font-variant-numeric: tabular-nums` não tem o que ativar nessa fonte.

**Consequências (CALCULADO pelas métricas):**
- **Relógio da sessão** (`sessao/page.tsx:955`, 1,5rem): entre "0:00" e "1:11" a largura muda 14,6 px, e o título ao lado anda.
- **Contagem do descanso** (`sessao/page.tsx:1061`, 2,5rem): entre "1:30" e "1:11" muda 16,1 px por segundo.
- **Colunas:** números em coluna (placar, estatísticas, "Recordes recentes") não alinham.
- **DESIGN.md:** o documento afirma `"tnum" 1` no Numeral e no Numeral app. É falso para este arquivo.

### 1.2 A cor de anilha que o miolo mostra hoje é quase só a moldura amarela e preta (MEDIDO, `scripts/amarelo-preto.py`)

Mesma classificação de pixels do estudo anterior, nas capturas de 390 px:

| Tela | Amarelo, 1ª tela | Preto, 1ª tela | Amarelo + preto, 1ª tela | Outras anilhas, 1ª tela |
|---|---|---|---|---|
| Hoje | 8% | 15% | 23% | 33% (o campo azul do treino B) |
| Histórico | 7% | 16% | 23% | 1% |
| Evolução | 9% | 28% | 37% | 0% |
| Dieta | 7% | 36% | **44%** | 0% |
| Conta | 7% | 15% | 22% | 0% |
| Lista de alunos | 7% | 17% | 24% | 12% (o placar azul) |
| Página do aluno | 8% | 32% | **40%** | 0% |
| Sessão | 6% | 16% | 22% | 1% |
| Página inicial | 9% | 78% | **87%** | 1% |

- **Telas sem outra cor:** em 6 das 8 telas do app, amarelo e preto são as únicas cores saturadas da primeira tela.
- **A Evolução inteira:** os 4,7% de "cor de anilha" que o estudo anterior contou (rolando, com a mesma régua) são 100% amarelo de moldura: a faixa da demonstração, a pílula do menu e a pílula da aba ativa. Não há nenhuma anilha de conteúdo.
- **O caminho do personal:** a demonstração é a porta de entrada do personal. Ela abre com a faixa amarela, o cabeçalho preto, o selo BETA amarelo e o menu preto com a pílula amarela. É o par da Smart Fit (seção 8), e é a primeira coisa que o comprador vê.
- **"Preto" inclui texto:** a medida conta como preto todo pixel com os três canais abaixo de 60, então o texto iron entra junto. O amarelo não tem esse viés.

### 1.3 Contraste: falhas reais em uso (CALCULADO, `scripts/contraste.mjs`)

| Par em uso | Razão | Onde está | Situação |
|---|---|---|---|
| Lápis #858c96 como texto no papel | 3,39:1 | `evolution-view.tsx:504` e `aluno-pagina.tsx:703` ("—" de vazio); `.pencil-strike` (carga antiga riscada); "Dados ilustrativos" na página inicial | **Falha** AA em texto abaixo de 24 px |
| Lápis no giz | 3,02:1 | idem | **Falha** |
| Vaga da Barra da semana: contorno #b8bcb4 de 1,5 px no papel | 1,93:1 | `treino-visual.tsx`, no BarraDaSemana | **Falha** 1.4.11: a vaga é informação ("falta 1"), não decoração |
| Casa vazia da semana na lista do personal (giz com anel Pauta) | ≈1,4:1 | `treino-visual.tsx`, no SemanaEmLetras | Decorativa (o texto diz "2 de 3"), mas some no sol |
| Branco 70–85% sobre o vermelho | 3,16–4,08:1 | texto secundário em campo vermelho (treino A) | **Falha** em texto pequeno |
| Branco 70–85% sobre o verde | 3,15–3,92:1 | texto secundário em campo verde (treino D) | **Falha** em texto pequeno |
| Azul 20 sobre borracha ou iron | 2,66 / 2,69:1 | qualquer marca azul no escuro | **Falha** até como gráfico |
| Amarelo 15 sobre papel ou giz | 1,79 / 1,59:1 | proibido como texto; como faixa ou barra, também falha 3:1 | Precisa do contorno (ver 3.2) |
| Branco sobre amarelo | 1,79:1 | (pedido no briefing) | **Falha**: no amarelo, a tinta é sempre iron (10,24:1) |
| Verde 10 sobre giz | 4,25:1 | (pedido no briefing) | Só texto grande; no giz use o verde-tinta #0d6b32 (5,90:1) |

O que passa e pode ficar como está:
- **Tinta do código:** branco no vermelho 5,20:1, no azul 6,81:1 e no verde 4,77:1; iron no amarelo 10,24:1, no branco da anilha 17,66:1 e no cromo 8,27:1.
- **Giz translúcido na borracha:** todas as opacidades em uso passam, de 55% (5,57:1) a 85% (11,80:1).
- **Branco translúcido sobre o azul:** passa a partir de 80% (4,81:1). A 75% dá 4,41:1 e falha (CALCULADO em `scripts/confere.mjs`).

### 1.4 Uma cor com dois ou três significados (MEDIDO no código)

- **Amarelo 15 tem seis papéis:**
  - o treino C;
  - a pílula do menu (`(painel)/layout.tsx`, duas vezes `bg-plate-yellow`);
  - a pílula da aba (`ui.tsx`, no Segmented `abas`);
  - o selo beta (`brand.tsx`, `bg-warn-fill`);
  - a faixa da demonstração (`layout.tsx`, `bg-warn-fill`);
  - a seleção de texto (`globals.css`, `::selection`) e a "atenção" sólida (`--color-warn-fill`, mesmo hex).

  A Regra da Cor que Não Julga já proíbe a cor de anilha como estado. A "atenção" e o "fim do descanso" em amarelo sólido quebram a regra, e no treino C se confundem com o próprio treino.
- **O verde 10 é também o botão do WhatsApp:** `bg-plate-green` aparece em 9 lugares (`send-to-coach.tsx`, `report-view.tsx`, `diet-view.tsx`, `invite-dialog.tsx`…). O DESIGN.md trata o botão como "verde da marca dele", mas o token é o do treino D.
- **O azul 20 é também a linha do peso corporal** (`evolution-view.tsx:436`, `color="var(--color-plate-blue)"`), além do link e do foco (dívida já anotada).
- **O amarelo da Dieta:** no placar, a proteína é amarela sobre a borracha. É o único lugar do miolo com amarelo sobre preto.

### 1.5 Escala tipográfica solta (MEDIDO por busca)

- **Tamanhos da Big Shoulders:** 15 tamanhos diferentes no app (1,125 / 1,35 / 1,375 / 1,5 / 1,6 / 1,65 / 1,75 / 1,9 / 2 / 2,2 / 2,25 / 2,5 / 3,2 / 3,25 / 3,4rem), mais `text-xl`, `text-2xl` e `text-3xl` em números. Com tantos tamanhos, nada se destaca.
- **Texto pequeno:** `text-xs` (12 px) aparece em 100 lugares, quase sempre como metadado, e o menu de baixo usa 11 px. Para quem lê no banco da academia, com o celular apoiado, é pequeno demais (HIPÓTESE, confiança média).
- **Rótulo de coluna como título:** 6 títulos são `<h2>`/`<h3>` com `col-head`: a semana do Histórico em `history-view.tsx:121` e cinco no `report-view.tsx`. O próprio DESIGN.md proíbe isso ("nem rótulo de coluna fazendo papel de título").

### 1.6 Uma folha por item (MEDIDO nas capturas)

- **Histórico:** uma folha por treino, cerca de 25 folhas iguais na demonstração.
- **Lista de alunos:** uma folha por aluno.
- **Página do aluno:** nove folhas empilhadas.

É o padrão "lista de cartões" de qualquer modelo de painel. O PDF do dono pede o mesmo conserto por outro caminho ("sem fazer o aluno escolher entre seis cards iguais").

---

## 2. O princípio do kit

### 2.1 Ferramenta é neutra, treino é colorido

| Camada | O que é | Cores permitidas |
|---|---|---|
| **Moldura** | cabeçalho, menu de baixo, menu lateral | borracha, giz, branco, cromo |
| **Ferramenta** | botão, aba, campo, aviso, selo de sistema, link, foco | iron, giz, papel, aço; vinho só para erro; azul só no anel de foco |
| **Conteúdo de treino** | letra do treino, semana, sessão, histórico, ficha, recorde | cor de anilha **pela regra do código** (qual treino) ou pela calculadora (qual carga) |
| **Conteúdo neutro** | dieta, medidas, conta, perfil | iron, aço, giz; nada de anilha |

O que a regra resolve:
1. **O amarelo deixa de ser marca** e volta a ser só o treino C e a anilha de 15. Isso tira o par da Smart Fit (seção 8) sem depender do teste no piloto.
2. **O que é colorido se destaca.** As letras A, B e C viram as únicas peças saturadas da lista, e por isso se leem mais.
3. **Não vira carnaval:** a cor só aparece onde carrega informação. Esse limite é verificável no código (seção 12, teste da regra g).

### 2.2 O miolo é a ficha de papel

O comentário de abertura do `globals.css` descreve um mundo que a fase 2 abandonou: "a ficha de treino de papel das academias brasileiras (grade, colunas séries × reps × carga, carga antiga riscada a lápis)". O kit traz esse mundo de volta para as listas e tabelas:
- **Pauta:** a folha é uma página pautada, com uma linha por item, não um cartão por item.
- **Títulos:** o título de seção leva a régua iron de 2 px, a mesma dos termos do campo amarelo da página inicial.
- **Números:** tabelas de série com colunas e números em Archivo tabular; a carga anterior riscada.

A casca continua borracha e campo; o miolo é papel pautado com peças de anilha.

### 2.3 Orçamento por tela (regras verificáveis)

- **Um campo por tela, no máximo**, e só quando a tela é sobre um treino: Hoje, chegada da ficha, descanso, fim do treino. Histórico, Evolução, Dieta, Conta e página do aluno não têm campo.
- **Uma barra desenhada por seção, no máximo**, sempre calculada (`platesFor`) ou da semana real.
- **Plaquinhas:** uma por linha de lista, nunca duas cores de treino na mesma linha. A exceção é a semana em letras, em que cada plaquinha é um treino.
- **Amarelo e preto juntos** abaixo de 25% da primeira tela, em qualquer tela do app, e amarelo abaixo de 10% (fora do campo do treino C). Mede-se com `scripts/cobertura.py` na conferência.

**O que a maquete mostrou (MEDIDO em `mock/*-1tela.png`, com a mesma régua):**
- **Amarelo na primeira tela:** caiu de 7–9% para 0–1%.
- **Amarelo + preto:** ficou em 18–23%, com iron do texto incluído (antes era de 22% a 40%).
- **Cor de anilha de conteúdo:** 3% no Histórico, nas plaquinhas e barras. Na Evolução fica em 0,3%, a barra carregada.

**Não proponho subir a "% de cor de anilha" como meta.** No miolo de hoje essa porcentagem é moldura amarela; subir à força seria pintar listas, e foi isso que o estudo anterior chamou de risco para a leitura entre séries.

---

## 3. Tokens

### 3.1 Mudanças no `@theme` de `src/app/globals.css`

| Token | Valor | Hoje | Por quê | Contraste (CALCULADO) |
|---|---|---|---|---|
| `--color-warn-fill` | **retirar** dos componentes; manter só por compatibilidade, apontando para iron | #f3b905 (= amarelo 15) | "Atenção" sólida em cor de anilha quebra a Cor que Não Julga e confunde com o treino C | n/a |
| `--color-selo-sistema` (novo) | #a9afb6 (= cromo) | não existe | selo "beta" e faixa da demonstração | iron sobre ele: 8,27:1 |
| `--color-contorno-clara` (novo) | `rgb(18 21 26 / 0.55)` | contornos variados (#b8bcb4, preto 22–55%) | contorno de anilha clara (amarela, branca, cromada) em gráfico e faixa | contorno no amarelo: #775f11, 6,12:1 no papel e 5,45:1 no giz; no branco: 4,18:1 e 3,72:1; no cromo: 6,94:1 e 6,17:1 |
| `--color-vaga` (novo) | #858c96 (= lápis) | #b8bcb4 | contorno da anilha vazia e da casa vazia | 3,39:1 no papel; 3,02:1 no giz |
| `--color-plate-yellow-ink` (novo, uso raro) | #7a5800 | não existe | amarelo como **tinta** no claro, se algum dia for necessário (rótulo de legenda sem a letra junto) | 6,51:1 papel; 5,79:1 giz; 5,32:1 giz 2 |
| `--color-plate-yellow-mark` (novo) | #a07800 | não existe | marca de 2 px amarela no claro (ponto, linha de gráfico de treino C) | 4,05:1 papel; 3,60:1 giz; 3,31:1 giz 2 |
| `--color-text-apagado` | = `--color-suggest` #676e78 | lápis como texto | "—", carga riscada, "Dados ilustrativos" | 5,15:1 papel; 4,58:1 giz |
| `--color-whatsapp` (novo) | #12843f por enquanto (alias) | `bg-plate-green` direto | separa o significado no código; o valor pode mudar depois do piloto (seção 5.7) | branco: 4,77:1 |
| `--color-link` (novo) | = iron #12151a, sublinhado | azul `info-ink` | tira a dívida "azul do link = treino B" | 18,29:1 papel |
| `::selection` | fundo #d9dde1 (cromo claro), tinta iron | amarelo 15 | o amarelo deixa de ser ferramenta | iron sobre #d9dde1: 13,40:1 |

**Só se a Sessão escura vier** (seção 9), tokens `*-luz` para marca e texto sobre iron e iron 2:

| Token | Valor | borracha | iron | iron 2 |
|---|---|---|---|---|
| `--color-plate-blue-luz` | #6f93f0 | 6,12:1 | 6,19:1 | 5,01:1 |
| `--color-plate-red-luz` | #f0675f | 5,87:1 | 5,93:1 | 4,80:1 |
| `--color-plate-green-luz` | #22a957 | 5,93:1 | 5,99:1 | 4,85:1 |
| `--color-steel-luz` | #8a94a1 | 5,89:1 | 5,95:1 | 4,82:1 |

As plaquinhas continuam com as cores cheias no escuro: a tinta da letra não muda. As versões claras servem só para linha, ponto e texto colorido.

### 3.2 A regra do contorno de anilha clara

- **Contorno obrigatório:** amarelo, branco e cromo sobre papel ou giz não passam 3:1 sozinhos. Toda peça dessas cores que **carrega informação sem letra** (barra de gráfico, anilha da Barra da semana, marcador de legenda) leva contorno interno de 1 px em `--color-contorno-clara`.
- **Contorno opcional:** com a letra por cima (plaquinha), quem informa é a letra, e o contorno é opcional (hoje é o anel Pauta Forte, que pode ficar).
- **Vermelho, azul e verde** passam sozinhos no papel (5,20 / 6,81 / 4,77:1) e no giz (4,62 / 6,05 / 4,25:1); o contorno a 22% fica como acabamento.

### 3.3 Tokens de escala tipográfica (Tailwind v4, `@theme`)

Em Tailwind v4, `--text-<nome>` e `--text-<nome>--line-height` viram a classe `text-<nome>` (DE MEMÓRIA da documentação do Tailwind v4; confirmar em `node_modules/tailwindcss` antes de escrever). Escala completa na seção 4.

---

## 4. Tipografia

### 4.1 Escala completa do app (celular primeiro)

| Nome (token) | Fonte | Tamanho | Entrelinha | Peso | Caixa e espaçamento | Uso | Substitui |
|---|---|---|---|---|---|---|---|
| `placa-xl` | Big Shoulders | 88 px | 0,9 | 900 | números, sem caixa alta na unidade; −0,01em | numeral do descanso e do fim do treino (frente dos momentos) | — |
| `placa-l` | Big Shoulders | 56 px | 0,9 | 900 | −0,01em | número do placar (Dieta 3,4rem, Alunos 2,5rem), leitura da Evolução | 3,2 / 3,25 / 3,4rem |
| `placa-titulo` | Big Shoulders | 40 px (52 px a partir de 640 px) | 0,98 | 900 | caixa alta, +0,005em | título de página | 2,5 / 3,25rem (igual) |
| `placa-campo` | Big Shoulders | 36 px (40 px a partir de 640 px) | 0,98 | 900 | caixa alta | título do campo do treino | 2,2 / 2,25rem |
| `placa-numero` | Big Shoulders | 32 px | 1 | 900 | números | estatística média, nome do aluno no cabeçalho | 1,9 / 2rem, text-2xl, text-3xl |
| `placa-secao` | Big Shoulders | 24 px | 1 | 900 | caixa alta, +0,005em | título de seção (com régua), título de diálogo | 1,5 / 1,6 / 1,65rem |
| `placa-folha` | Big Shoulders | 22 px | 1 | 900 | caixa alta | título dentro de folha, número em linha de lista | 1,35 / 1,375rem |
| `placa-letra` | Big Shoulders | 18 px (mínimo) | 1 | 900 | caixa alta | horário da refeição, letra da plaquinha de 32 px | 1,125rem |
| `lead` | Archivo | 17 px | 1,55 | 400 | normal | parágrafo de abertura (só nas primeiras visitas) | 1,0625rem |
| `corpo` | Archivo | 15 px | 1,5 | 400 | normal | texto corrido, respostas, orientações | 0,9375rem (entrelinha 1,625 → 1,5) |
| `linha` | Archivo | 16 px | 1,3 | 600 | normal | título da linha de lista, nome do exercício | font-bold 15–16 px |
| `botao` | Archivo | 16 px (17 px no lg de 56 px) | 1,25 | 700 | normal | botões | font-semibold 15 px |
| `aba` | Archivo | 15 px | 1,1 | 700 | normal (sem caixa alta) | abas de seção e escolhas | Big Shoulders 1,125rem |
| `rotulo` | Archivo | 14 px | 1,3 | 600 | normal | rótulo de campo, legenda de número | text-sm semibold |
| `meta` | Archivo | 13 px | 1,35 | 500 | normal, tabular | metadado de linha, legenda de gráfico, contagem | text-xs (12 px) e 0,8125rem |
| `serie` | Archivo | 20 px (Sessão) / 15 px (leitura) | 1 | 700 | tabular, wdth 100 | carga e repetições em tabela de séries | text-lg bold |
| `coluna` | Archivo | 12 px | 1,2 | 700 | caixa alta, wdth 112%, +0,06em | cabeçalho de coluna, selo "beta" | 0,6875rem (11 px) |
| `menu` | Archivo | 12 px | 1 | 600 (700 no ativo) | normal | rótulo do menu de baixo | 0,6875rem (11 px) |

São 8 tamanhos de Big Shoulders no lugar dos 15 de hoje, e 8 de Archivo. O mínimo de texto legível passa a ser 13 px. Só o cabeçalho de coluna e o menu ficam em 12 px: um é caixa alta larga, o outro tem o ícone junto.

### 4.2 Limites da Big Shoulders

1. **Só números de destaque, títulos e letras de treino.** Fica de fora:
   - parágrafo, rótulo, botão, metadado;
   - **aba** (mudança proposta: aba é controle, e controle é Archivo);
   - texto em linha de lista que não seja o número principal da linha.
2. **Nunca texto corrido:** no máximo 6 palavras por bloco e no máximo 3 linhas a 360 px. Título de seção numa linha só a 360 px: até cerca de 28 caracteres a 24 px (ESTIMADO: média de 0,42em por letra em caixa alta, 328 px úteis).
3. **No máximo 3 tamanhos de Big Shoulders visíveis na mesma tela.** É o antídoto da voz saturada.
4. **Número que muda no lugar** (relógio, descanso, contagem, número que anima) nunca em Big Shoulders cru, porque os algarismos são proporcionais (1.1). Duas saídas:
   - **`NumeroPlaca`** (novo, `src/components/numero.tsx`, menos de 50 linhas): cada algarismo num `inline-block` de `width: 0.45em; text-align: center`. O maior avanço da fonte é 0,448em (MEDIDO: 896/2000 no "4"). Vírgula, ponto e dois-pontos ficam na largura natural. O leitor de tela recebe o texto inteiro num `sr-only`, e as caixas ficam `aria-hidden`.
   - **Archivo 700 tabular** (`tnum`, 579 unidades em todos os algarismos, MEDIDO) quando o número é pequeno, em tabela ou dentro de controle.
5. **Unidade sempre fora da placa:** "kg", "g", "kcal" e "de" em Archivo 600, a 40–45% do tamanho do número, em aço, alinhados pela linha de base ("55 kg", "2 de 3"). Hoje a unidade fica em Big Shoulders minúscula; em Archivo ela se lê melhor e marca o contraste das duas vozes.
6. **Peso só 900**; 800 e 700 não entram (o recorte tem 700–900, mas o mundo é um peso só).

### 4.3 Archivo nas tabelas de séries

- **Tabular sempre:** classe `.num` (`tnum`). Algarismos de 0,579em, alinhados à direita nas tabelas de leitura e centralizados nos controles.
- **"×" com espaços finos:** "55 × 6". O caractere × existe na Archivo (636 unidades, MEDIDO).
- **Unidade só no cabeçalho de coluna** ("CARGA (KG)"), nunca repetida na célula.
- **Carga anterior** riscada em `--color-text-apagado` (#676e78, 5,15:1), não em lápis.
- **Largura:** a Archivo do app vai de 100% a 118% (MEDIDO: eixo `wdth` 100–118). Não existe Archivo condensada no recorte. Para caber mais colunas, o que encolhe é o espaçamento, não a fonte.

---

## 5. Kit de componentes

Para cada peça: o que é, esquema, medidas, tokens, tipos, estados, quando usar e quando NÃO usar, exemplo numa tela real e onde entra no código.

### 5.1 Motivo de anilha (as peças e suas regras)

| Peça | Significa | Medidas | Usar | NÃO usar |
|---|---|---|---|---|
| **Plaquinha** (`LetraDoTreino`, existe) | qual treino (letra) ou qual exercício dentro do treino (número, na Sessão) | 28 px (semana em letras), 40 px (linha de lista), 44 px (tocável, seletor), 64 px (destaque). Raio 4 / 5 / 5 / 7 px. Letra em `placa-letra` (18 px), `placa-folha` (22–24 px), 24 px e 40 px | toda linha que é um treino; a semana do aluno para o personal | inicial de pessoa (vai no círculo de borracha); estado (feito, atrasado); categoria que não é treino |
| **Lombada** (nova: a anilha de perfil) | "esta folha inteira é do treino X" | 6 px de largura, altura total da folha, cantos da folha à esquerda (10 px); branco e cromo com contorno `--color-contorno-clara` | folha alta (≥ 160 px) de um treino só, em que a plaquinha sai da tela ao rolar: dia da ficha, detalhe aberto do Histórico, último treino com as séries | linha curta (a plaquinha basta); folha de dieta, medidas ou conta; duas lombadas lado a lado; como enfeite de cartão |
| **Numeral moldado** (existe nos campos) | o peso da anilha ou a letra do treino, gravado na borracha | 12rem (15rem a partir de 640 px), um tom abaixo do campo (`molde`) | só em campo de cor inteira: Hoje, chegada da ficha, descanso, fim do treino | papel ou giz (vira marca d'água genérica); mais de um por tela |
| **Barra** (`BarraDaSemana`, `BarbellView`, existem) | a semana (treinos feitos e vagas) ou a carga (anilhas por lado) | semana: 88 px de altura no Hoje, 44 × 132 px no cabeçalho de seção, 64 px na folha; carga: 64 px | resumo da semana; leitura de uma carga de barra; estado vazio (barra vazia) | anilhas decorativas sem conta; carga de halter ou máquina (não há anilha por lado) |
| **Marcador quadrado** (existe) | legenda de série ou categoria | 10 × 10 px, raio 2 px; cores claras com contorno | legenda de gráfico, macros, "por lado" | no lugar de ícone em lista de recursos |

**Regra de exclusividade (como os anéis da Apple, citados no estudo anterior):** a barra da semana só significa "treinos da semana"; a barra de carga só significa "anilhas por lado desta carga". Nenhuma das duas vira enfeite de vazio, de carregamento ou de ilustração, exceto o estado vazio (5.11), em que a barra vazia é literal: zero treinos.

### 5.2 Linha de lista (`Linha`)

```
┌────────────────────────────────────────────────────────────┐
│ 16 │[A]│ 12 │ Peito, ombros e tríceps          │[🏆5]│ ⌄ │ 16 │
│    │40 │    │ qua., 09/12 · 73 min · 6.330 kg  │     │20 │    │
└────────────────────────────────────────────────────────────┘
 altura mínima 64 px com duas linhas, 56 px com uma; pauta de 1 px entre linhas
```

- **Início (40 px):**
  - plaquinha de 40 px (treino);
  - círculo de borracha de 44 px (aluno);
  - ícone de 20 px numa caixa de 40 px, em iron (sistema, como na Conta);
  - ou nada.
- **Título:** `linha`, Archivo 600, 16 px, entrelinha 1,3, iron. Quebra em até 2 linhas (`text-pretty`) e nunca corta o nome do treino ou do aluno.
- **Metadado:** `meta`, Archivo 500, 13 px, aço, tabular, com " · " entre os itens. Uma linha; se passar, quebra, nunca corta (a regra R4-11 b já existe).
- **Fim:**
  - valor (Archivo 700, 15 px, tabular; ou `placa-folha`, 22 px, quando o número é o assunto da linha);
  - selo de recorde;
  - seta de 20 px em aço (navega ou abre);
  - ou botão de 44 px.
- **Espaçamento:** 10 px em cima e embaixo, 16 px nas laterais, 12 px entre as colunas.
- **Pauta:** 1 px `--color-rule` entre as linhas, de ponta a ponta da folha.
- **Estados:**
  - em repouso: papel;
  - hover (só ponteiro fino): fundo #f8f9f6 (giz a 50% sobre o papel), 150 ms;
  - pressionado: giz 2, 100 ms;
  - foco: contorno azul de 2 px **por dentro** (`outline-offset: -2px`, porque a folha corta o que vaza);
  - aberto: seta girada 180° em 200 ms e detalhe abaixo, sobre pauta;
  - carregando: esqueleto da linha (bloco de 40 × 36 px e barras de 60% e 40% da largura, 12 e 10 px de altura);
  - desabilitado: opacidade 0,5 e sem toque.
- **Alvo de toque:** a linha inteira, com 56 px ou mais.
- **Usar:** lista de treinos, de alunos, de recordes, de medidas e de opções da Conta.
- **NÃO usar:** em grade de cartões; com dois valores coloridos; com metadado em Big Shoulders.
- **Exemplos:**
  - Histórico: linha do treino com plaquinha, título "Peito, ombros e tríceps", metadado, selo e seta.
  - Hoje, Recordes recentes: troféu em iron como início, "Supino reto com barra" e, no fim, "55 kg × 6" em Archivo 700 tabular, com a data em `meta` embaixo.
- **Código:** componente novo em `src/components/ui.tsx` (`Linha`, com `inicio`, `titulo`, `meta`, `fim` e `href` ou `onClick`). Substitui os botões de linha de `history-view.tsx`, a lista de `alunos/page.tsx`, a lista de recordes de `hoje/page.tsx` e os blocos de `aluno-pagina.tsx`.

### 5.3 Folha (cartão)

A `.folha` de hoje (papel, sombra Objeto erguido, 10 px) fica. O que muda é a **regra de uso** e três variantes.

| Variante | Desenho | Uso |
|---|---|---|
| **Folha** | papel, raio 10 px, `--shadow-lift`, sem borda; listas dentro, de ponta a ponta, com pauta | um assunto: "Semana de 07/12", "Últimos treinos deste exercício" |
| **Folha do treino** | Folha + lombada de 6 px na cor do treino | o dia da ficha, o último treino com as séries |
| **Placar** | borracha de ponta a ponta no celular (raio 10 px a partir de 640 px), números em `placa-l` brancos, divisórias brancas a 20% | uma por tela, só com 2 a 4 números de resumo (Dieta, Alunos) |

- **Regra nova: uma folha por assunto, nunca por item.** Itens de uma lista ficam numa folha só, separados por pauta. No máximo 3 folhas seguidas sem um cabeçalho de seção entre elas.
- **Espaçamento:** 16 px por dentro; 12 px entre folhas do mesmo assunto; 28 px entre seções (com régua).
- **Estados:**
  - aberta ou em foco: borda iron de 1 px (existe na Sessão);
  - carregando: esqueleto com a mesma altura da folha pronta, para não pular;
  - erro: o aviso de erro dentro da folha, no lugar do conteúdo.
- **Usar:** como unidade de leitura sobre o giz.
- **NÃO usar:** uma por linha de histórico; folha dentro de folha; folha de cor de anilha (cor inteira é campo, não folha).
- **Código:** `.folha` em `globals.css` (fica). O `Panel` de `ui.tsx` ganha `lombada?: CorDoTreino`, que desenha a faixa com `style={{ background: cor.fundo }}` e `aria-hidden`.

### 5.4 Cabeçalho de seção (`SecaoCabecalho`)

```
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━  régua iron de 2 px, largura do conteúdo
SEMANA DE 07/12                   ║▌▌▯ ═══  barra da semana, 44 × 132 px
2 de 3 treinos
```

- **Régua:** iron de 2 px em cima, 10 px de respiro até o título. É o mesmo gesto dos termos do campo amarelo da página inicial ("Title em Big Shoulders sobre uma régua iron de 2 px").
- **Título:** `placa-secao` (Big Shoulders 900, 24 px, caixa alta), iron, num `<h2>` de verdade.
- **Contagem ou complemento:** `meta` 600, aço, tabular, embaixo do título ("2 de 3 treinos") ou à direita, quando não há figura.
- **À direita**, uma coisa só:
  - uma figura (barra da semana de 44 px, plaquinhas);
  - ou uma ação, como link Archivo 600 de 15 px em iron, sublinhado, com alvo de 44 px ("Histórico", "Abrir dieta").
- **Espaçamento:** 28 px acima da régua (0 na primeira seção da página) e 10 px até a folha.
- **Dentro de folha** (quando a seção mora numa folha só): sem régua, título em `placa-folha` de 22 px, com 16 px nas laterais e 12 px acima.
- **Estados:** não é interativo; a ação tem os estados de link (hover com sublinhado de 2 px, foco azul).
- **Usar:** entre grupos de folhas no giz: semanas do Histórico, "Precisa de você", "Semana", "Último treino" na página do aluno, "Cardápio do dia" na Dieta.
- **NÃO usar:**
  - rótulo de coluna como título (hoje há 6 casos, 1.5);
  - sobretítulo acima do título;
  - régua sem conteúdo embaixo;
  - duas réguas seguidas.
- **Código:** `ui.tsx`. Troca o `<h2 className="col-head">` de `history-view.tsx:121`, os cinco `<h3 className="col-head">` de `report-view.tsx`, o `h2` de 1,6rem do cardápio em `diet-view.tsx` e os títulos de seção de `aluno-pagina.tsx`.

### 5.5 Abas (`Segmented` com `abas`)

```
┌──────────────────────────────────────┐  trilho: giz 2 #e7e9e3, raio 10 px, 4 px por dentro
│ ▓▓▓ Cargas ▓▓▓ │  Peso e medidas     │  ativa: iron #12151a, texto giz, sombra press
│     Fotos      │      Volume         │  inativas: texto aço #535b67 (5,61:1 no giz 2)
│        Resumo do período             │  última sozinha: ocupa a linha (regra que já existe)
└──────────────────────────────────────┘
```

- **Medidas:** altura mínima de 44 px (48 px com ponteiro grosso, `pointer-coarse:min-h-12`), raio de 7 px, 4 px entre as abas. Grade igual à de hoje: 2 colunas na Evolução e 3 na página do aluno; uma linha só a partir de 640 px.
- **Texto:** `aba`, Archivo 700 de 15 px, **sem caixa alta** ("Peso e medidas").
- **Estados:**
  - **ativa:** iron, texto giz (16,27:1), contra o trilho a 14,95:1. A forma da ativa passa 3:1 (1.4.11); papel sobre giz 2 daria só 1,25:1.
  - **inativa:** texto aço.
  - **hover:** texto iron e fundo papel a 60%.
  - **foco:** azul de 2 px (6,05:1 no giz).
  - **troca:** o conteúdo entra com opacidade de 0 a 1 em 120 ms, sem deslizar; com movimento reduzido, troca seca.
- **Usar:** quando a mesma tela mostra visões diferentes do mesmo dado (Evolução, página do aluno).
- **NÃO usar:**
  - amarelo ou cor de anilha na ativa;
  - Big Shoulders;
  - rolagem para o lado;
  - abas para escolha de formulário (fica o Segmented comum, que já usa iron na ativa: os dois passam a ser da mesma família).
- **Código:** `ui.tsx`, ramo `abas` do `Segmented`. Trocar `bg-borracha` por `bg-chalk-2`, `bg-plate-yellow text-iron` por `bg-iron text-chalk shadow-press`, `text-chalk/80` por `text-steel` e `plate-type text-[1.125rem]` por `text-[0.9375rem] font-bold`. Tirar o `data-surface="dark"`: o trilho fica claro e o foco volta ao azul.

### 5.6 Barra de navegação inferior (e menu lateral)

```
┌─────────────────────────────────────────────────┐ borracha, fio branco 10% em cima
│  ╭─────╮                                        │ 72 px + área segura
│  │ ▣  │    ▤       ⌁       ◒       ◯            │ ícone de 22 px; pílula 52 × 30, raio 15
│  ╰─────╯                                        │ ativa: pílula GIZ #f1f2ee, ícone iron
│  Hoje   Treinos  Evolução  Dieta   Conta        │ rótulo Archivo 12 px; ativo branco 700
└─────────────────────────────────────────────────┘ inativo giz 70% (8,30:1)
```

- **Medidas:** altura de 72 px (era cerca de 64 px) + `env(safe-area-inset-bottom)`. Cada item ocupa a coluna inteira: com 5 itens a 360 px, são 72 × 72 px de alvo. Ícone de 22 px, traço de 2; 4 px entre o ícone e o rótulo.
- **Estados:**
  - **ativo:** pílula giz com ícone iron (16,27:1) e rótulo branco 700;
  - **inativo:** giz a 70%;
  - **pressionado:** pílula branca a 10%, 100 ms;
  - **troca:** a cor da pílula muda em 150 ms, sem indicador deslizando;
  - **foco:** contorno giz de 2 px por dentro (`outline-offset: -4px`);
  - **novidade** (ex.: "Respostas novas" no Alunos): círculo de giz de 16 px com o número em iron (Archivo 700, 11 px, tabular) no canto do ícone. Nunca vermelho, porque vermelho é o treino A.
- **Menu lateral (a partir de 1024 px):** mesma lógica, com a pílula de 44 px em giz e texto iron no lugar do amarelo.
- **Usar:** em todas as telas do painel, menos a Sessão (modo foco, como hoje).
- **NÃO usar:** amarelo, cor de anilha, selo vermelho, rótulo abaixo de 12 px.
- **Código:** `src/app/(painel)/layout.tsx`, duas trocas de `bg-plate-yellow text-iron` por `bg-chalk text-iron` (menu de baixo e lateral) e `text-[0.6875rem]` por `text-xs`; `py-2.5` vira `h-[72px]`.

### 5.7 Chips e selos

| Peça | Medidas | Cores | Texto | Uso | Não usar |
|---|---|---|---|---|---|
| **Selo de recorde** (`RecordMark`, existe) | 22 px de altura, 7 px nas laterais, raio 4 px, troféu de 12 px | borracha, branco (17,47:1) | Archivo 700, 12 px, tabular ("5", ou "5 recordes" no completo) | linha do Histórico, último treino, tabela de séries | sem o troféu; em outra cor |
| **Selo de estado** (sem fundo) | linha de 20 px, ícone de 16 px | ícone em `warn-ink` (atenção), `info-ink` (novidade) ou aço (neutro); texto iron | Archivo 600, 13 px | "Sem notícias há 11 dias", "Questionário pendente · 3 dias", "Respostas novas" | pílula colorida; cor de anilha; só ícone |
| **Selo de sistema** | 20 px, 6 px nas laterais, raio 4 px | **cromo** (#a9afb6) com iron (8,27:1) | `coluna` (12 px, caixa alta, 112%) | "beta" na marca | amarelo (seção 8) |
| **Selo "Exemplo"** | 20 px, raio 4 px | giz 2 com iron (14,95:1) | Archivo 700, 12 px | aluno de exemplo, dado ilustrativo | esconder |
| **Chip de escolha** (Segmented comum) | 44 px (48 com ponteiro grosso), raio 6 px | inativo: papel com borda **lápis** (3,39:1, era Pauta Forte com 1,93:1); ativo: iron com texto giz | Archivo 600, 15 px | sexo, pose, frequência, dias por semana (Conta) | cor de anilha |
| **Plaquinha** | ver 5.1 | código dos treinos | Big Shoulders 900 | letra do treino | ver 5.1 |
| **Botão do WhatsApp** | 48 px (56 px no destaque), raio 6 px | `--color-whatsapp` (hoje = verde 10, branco 4,77:1) | Archivo 700, 16 px, com o ícone de mensagem e a palavra "WhatsApp" sempre escrita | enviar ficha, treino ou relatório | ao lado de uma plaquinha D na mesma linha |

Sobre o WhatsApp (HIPÓTESE, confiança média):
- **Por que o verde atual:** o verde da marca do WhatsApp (#25d366, DE MEMÓRIA) com texto branco dá 1,98:1, e com iron dá 9,22:1.
- **Saída de baixo custo:** criar o token agora (alias, sem mudança visual) e testar no piloto se um botão iron com a palavra "WhatsApp" é reconhecido tão bem quanto o verde.
- **Se for:** o verde sai das ações, e o código fica limpo.

### 5.8 Número grande (`NumeroGrande`)

```
 2 de 3          4              7
 Treinos na      Semanas        Recordes em
 semana          seguidas       30 dias
```

- **Anatomia:** número em cima, legenda embaixo (é um `dl`: `dt` legenda, `dd` número; a ordem visual vem por CSS `flex-col-reverse`).
  - Número: `NumeroPlaca` em Big Shoulders 900.
  - Unidade: Archivo 600, aço, na linha de base.
  - Legenda: `meta` 500, 13 px, aço, até 2 linhas.
  - Variação opcional embaixo: Archivo 600, 13 px, iron, com a seta ↑ ou ↓ de 14 px em iron, **nunca verde ou vermelho** ("+0,1 kg desde 01/12").
- **Tamanhos:**
  - P: 28 px, dentro de linha;
  - M: 40 px, em linha de 2 a 3 números;
  - G: 56 px, em placar e leitura;
  - XG: 88 px, nos momentos.
- **Grade:** 2 a 3 colunas iguais, divisória de 1 px `rule` (no papel) ou branco a 20% (no placar); 12 px nas laterais, 14 px em cima e 16 px embaixo. Alinhado à esquerda: números de alturas diferentes alinham pela base.
- **Animação:** do valor anterior até o novo em 600 ms, `cubic-bezier(0.16, 1, 0.3, 1)`.
  - O "valor anterior" é o último que a pessoa viu, guardado no aparelho (`localStorage`, chave por estatística, com try/catch).
  - Sem valor guardado, o número nasce no valor final: **nunca anima do zero**.
  - Com `prefers-reduced-motion`, nasce no final.
  - As caixas do `NumeroPlaca` impedem que a largura pule durante a animação.
  - O leitor de tela lê só o final (o `AnimatedNumber` de `sessao/page.tsx:1728` já faz isso; mover para `src/components/numero.tsx`).
- **Estados:**
  - **sem dado:** "—" em `--color-text-apagado` (não em lápis);
  - **carregando:** bloco de esqueleto com a altura do número;
  - **velho:** se o número depende de um treino que ainda não chegou ao personal, a legenda diz "até 30/11", sem cor.
- **Usar:** resumo de semana, placar, medidas.
- **NÃO usar:** mais de 4 números juntos; número sem legenda; número colorido por "bom ou ruim".
- **Exemplos:** Hoje (Semanas seguidas, Treinos em 30 dias, Treinos na semana); página do aluno (Medidas: Peso 55,2 kg, % gordura 22,7, Cintura 86,8 cm, com variação em iron).
- **Código:** `src/components/numero.tsx` (novo: `NumeroPlaca`, `NumeroGrande`, `useValorAnterior`). Usar em `hoje/page.tsx:621-646`, `alunos/page.tsx:499-512`, `aluno-pagina.tsx:703` e no placar da Dieta.

### 5.9 Tabela de séries

**Na Sessão (para registrar).** É a frente da Sessão, mas o componente é do kit:

| # | Anterior | Carga (kg) | Reps | Feito |
|---|---|---|---|---|
| 24 px | flexível | flexível | flexível | 56 px |

- **Linha de 56 px** (hoje 48 px, `h-12`; o briefing pede 56 px ou mais no treino). Ficam 8 px entre as linhas.
- **Números:** `serie` (Archivo 700, 20 px, tabular), centrados nos controles.
- **Anterior:** "55 × 9" em `meta`, `--color-text-apagado`. Quando a carga de hoje é diferente, o valor anterior aparece riscado (`.pencil-strike` com a cor nova).
- **"Feito":** caixa de 56 × 56 px. É a resposta ao "Anterior | Meta | Feito na mesma linha" do PDF.

**Nas leituras (Histórico, Evolução, página do aluno):**
- **Linha:** 44 px; exercício em Archivo 600, 15 px, à esquerda.
- **Séries:** em Archivo 500, 15 px, tabular, aço, alinhadas à direita: "55 × 9 · 55 × 9 · 55 × 9". "(por lado)" em `meta`.
- **Melhor série:** em Archivo 700 iron, com o troféu de 14 px em borracha antes, quando foi recorde.
- **Cabeçalho:** `coluna` (12 px, caixa alta, 112%) em aço, com 10 px em cima e 6 px embaixo.

**Estados e regras gerais:**
- **Linha sem série feita:** "Sem série feita" em `--color-text-apagado`, nunca célula vazia (já existe).
- **Exercício trocado no treino:** "Leg press 45° (no lugar de Agachamento livre)" (já existe).
- **Usar** para toda série registrada.
- **NÃO usar:** Big Shoulders na célula; unidade repetida em cada célula; cor na carga.
- **Código:** `history-view.tsx`, na tabela do detalhe; `evolution-view.tsx:261-280` ("Últimos treinos deste exercício"); e, na Sessão, o `NumberCell` de `sessao/page.tsx:1685`, de `h-12` para `h-14`.

### 5.10 Gráfico (Evolução e Histórico)

**Tokens de gráfico** (novos, no `@theme`):

| Token | Valor | Uso | Contraste |
|---|---|---|---|
| `--chart-tinta` | iron #12151a | série principal (linha de 2,5 px, pontos) | 18,29:1 papel |
| `--chart-comparacao` | aço #535b67, tracejado 4 3 | segunda série (1RM estimada, meta) | 6,86:1 |
| `--chart-grade` | pauta #d9dcd5, 1 px, só horizontal, no máximo 4 linhas | grade | decorativa |
| `--chart-eixo` | pauta forte #b8bcb4, 1 px | linha de base | decorativa (os rótulos informam) |
| `--chart-rotulo` | aço, Archivo 500, 12 px, tabular | marcas dos eixos | 6,86:1 |
| `--chart-faixa` | giz 2 #e7e9e3 | faixa alvo (10 a 20 séries por músculo) | decorativa |
| `--chart-recorde` | borracha #161616, com anel de papel de 2 px | ponto de recorde | 18,10:1 |

**Regras:**
1. **Sem degradê de preenchimento** sob a linha. É o "gráfico padrão de biblioteca" que o estudo anterior apontou (`charts.tsx`, `linearGradient` com 12%).
2. **Carga como escada.** Carga sobe em saltos de anilha (2,5 kg ou mais), então a linha é em degraus (horizontal até o treino seguinte, depois vertical), não uma rampa que inventa cargas que ninguém levantou.
   - **Pontos:** círculo vazio de 8 px (papel, contorno iron de 2 px) por treino; ponto cheio em borracha de 9 px quando foi recorde.
   - **Ponto escolhido:** 12 px iron com anel de papel e uma linha vertical iron **sólida** de 1 px (hoje é tracejada em pauta forte).
   - **A 1RM estimada:** não é carga levantada. Vira série de comparação tracejada, desligada por padrão.
3. **Leitura acima do gráfico, não embaixo.** Hoje há uma legenda de 14 px embaixo; a proposta é:
   - data e "melhor série" em `meta`;
   - a carga em `NumeroGrande` G (56 px: "55 kg × 6");
   - ao lado, para exercícios de barra, a **barra carregada** com as anilhas por lado (`BarbellView`: "15 + 2,5"). É o único ponto de cor da Evolução, e é cor de carga, pela calculadora;
   - embaixo, a variação: "↑ +5 kg desde 19/10, com as mesmas repetições", Archivo 600, 14 px, iron.
4. **Ao arrastar o dedo,** a leitura troca na hora, sem animar. Ao trocar de exercício, o número anima do anterior em 400 ms.
5. **Eixos:**
   - Y com no máximo 4 marcas, de 2,5 em 2,5 kg quando cabe (`niceTicks` existe), no formato "52,5".
   - X com no máximo 3 a 4 datas ("19/10"; primeira à esquerda, última à direita, como hoje).
   - Altura de 200 px no celular e 240 px a partir de 640 px.
   - Margem esquerda calculada pelo rótulo mais largo (existe).
6. **Cor de treino só quando a série É um treino:**
   - **Volume semanal:** as barras viram **anilhas empilhadas** por treino da semana, em segmentos na cor de cada treino com 2 px de papel entre eles e contorno nas claras.
   - **Peso corporal:** fica iron. Hoje é azul (`evolution-view.tsx:436`), e azul é o treino B.
7. **Séries por músculo** (`HBars`): barra iron dentro da faixa e aço fora; faixa alvo em giz 2, com marcas de 1 px iron em 10 e 20. Já é assim; só ganham as marcas.
8. **Estados:**
   - **vazio:** com 0 treino, estado vazio (5.11); com 1 treino, um degrau só e a frase "Com mais um treino deste exercício, a escada aparece aqui.";
   - **carregando:** a folha com a altura final e o esqueleto da leitura;
   - **erro:** aviso de erro dentro da folha.
9. **Acessibilidade:** `role="img"` com resumo ("Supino reto com barra: de 50 kg em 19/10 para 55 kg em 09/12, 6 recordes"); a tabela "Últimos treinos" logo abaixo é o equivalente em texto (já existe).

**Histórico:** não precisa de gráfico. A semana vira cabeçalho de seção com a barra da semana à direita (5.4), e as linhas dos treinos ficam numa folha por semana. É o "diário de barras" do estudo anterior, sem uma tela nova.

**Código:** `src/components/charts.tsx` (`LineChart` ganha `modo: "linha" | "degrau"` e perde o `linearGradient`; `BarChart` ganha `segmentos`); `evolution-view.tsx` (cor do peso; leitura nova acima do gráfico; `BarbellView` de `brand.tsx` na leitura).

### 5.11 Estado vazio (`Vazio`)

```
┌──────────────────────────────────────────┐ folha (papel, sombra), SEM tracejado
│   ║▯▯▯ ═══════════                        │ barra vazia: manga cromada, 3 vagas em lápis
│   NENHUM TREINO AINDA                     │ placa-secao, 24 px
│   Quando você finalizar um treino, ele    │ corpo, 15 px, aço, até 40 caracteres por linha
│   aparece aqui com cada série e carga.    │
│   [ Ir para o treino de hoje ]            │ ação primária iron, 48 px
└──────────────────────────────────────────┘
```

- **Medidas:** 24 px por dentro; desenho de 240 × 64 px; 16 px do desenho ao título, 8 px ao texto e 20 px à ação.
- **Desenho:** a `BarraDaSemana` com zero feitos e 3 vagas (contorno `--color-vaga`, 3,39:1), `aria-hidden`. A barra vazia é literal: não há treino. Para o que não é treino (dieta, medidas, alunos), **sem desenho**: só título, texto e ação.
- **Por que sem tracejado:** a borda tracejada (hoje `border-dashed border-rule-strong`) lê como "solte um arquivo aqui". A folha normal basta.
- **Textos exatos, por tela:**

| Tela | Título | Texto | Ação |
|---|---|---|---|
| Histórico (aluno) | NENHUM TREINO AINDA | Quando você finalizar um treino, ele aparece aqui com cada série, carga e repetição. | Ir para o treino de hoje |
| Histórico do aluno (personal, local) | NENHUM TREINO RECEBIDO | (texto de `textoSemTreinoDoAluno`, que já existe e fica) | — |
| Evolução › Cargas | NADA PARA COMPARAR AINDA | Termine dois treinos com o mesmo exercício e a escada de carga aparece aqui. | Ir para o treino de hoje |
| Recordes recentes (Hoje) | OS RECORDES APARECEM AQUI | Quando uma série passar a sua melhor marca naquele exercício, ela entra nesta lista. | — |
| Lista de alunos | NENHUM ALUNO AINDA | Adicione um aluno e mande a ficha pelo WhatsApp. Ele abre no celular, sem cadastro. | Adicionar aluno |
| Medidas | NENHUMA MEDIDA AINDA | Registre peso e medidas para ver a evolução ao longo das semanas. | Registrar medidas |

O texto dos recordes precisa bater com a regra de recorde de `progression.ts`; conferir antes de publicar.

- **Código:** `Empty` de `ui.tsx` (tirar `border-dashed` e `bg-paper/60`; ficar `.folha`) e `BarraVazia` em `treino-visual.tsx` (a `BarraDaSemana` com `feitos=[]` e `meta=3`).

### 5.12 Aviso, erro, offline e carregando

| Estado | Desenho | Texto (padrão: o que aconteceu + o que fazer) | Código |
|---|---|---|---|
| **Aviso (atenção)** | `warn-surface` #fdf5dc, borda `warn-line`, ícone de triângulo em `warn-ink` (5,44:1), texto iron (16,79:1), raio 6 px, 12 × 14 px por dentro | "A ficha vence em 3 dias. Peça a renovação ao seu personal." | `Alert tone="warn"` (fica) |
| **Faixa sólida de atenção** (hoje amarela: BETA, fim do descanso, "Alterações não salvas") | **iron** com texto giz (16,27:1) e ícone giz; o fim do descanso vai para a frente dos momentos (campo do treino) | "Alterações não salvas. Salvar · Descartar" | `globals.css` (`--color-warn-fill` sai de uso) |
| **Erro** | `danger-surface`, borda `danger-line`, ícone em `danger` (6,86:1), texto iron, `role="alert"`, botão secundário "Tentar de novo" | "Não consegui abrir o histórico. Seus treinos continuam salvos neste aparelho." + **Tentar de novo** | `Alert tone="error"` + ação |
| **Offline** | faixa iron de largura total abaixo do cabeçalho, ícone de wi-fi cortado, texto giz, 13–14 px (já existe e está certa) | "Sem internet. O que você registrar continua salvo neste aparelho." | `pwa.tsx` `OfflineBar` (fica) |
| **Carregando** | esqueleto com a forma final (linha de 64 px com plaquinha e duas barras; folha com a altura final). Pulso de opacidade de 1 a 0,55 em 1,4 s, `ease-in-out`, alternado; com movimento reduzido, parado. Só aparece depois de 150 ms, para não piscar em carga rápida (HIPÓTESE de boa prática) | — | `Skeleton` de `ui.tsx` + variantes `SkeletonLinha` e `SkeletonFolha` |
| **Sucesso** | sem toast verde. A confirmação é iron ("Treino salvo.") num `role="status"`, ou o próprio objeto mudando (a anilha nova desliza na barra, 520 ms, já existe) | "Treino salvo neste aparelho." | `Alert tone="done"` (fica) |

---

## 6. O kit em telas reais

A maquete está em `mock/mock-kit.png`, com as telas a 390 px e dados fictícios da demonstração.

**Histórico** (`history-view.tsx`):
- **Cabeçalho:** "HISTÓRICO" em `placa-titulo`, com "Exportar" como link à direita. O parágrafo "Cada treino com séries…" só aparece nas 3 primeiras visitas.
- **Semanas:** cada semana é um cabeçalho com régua, "SEMANA DE 07/12", "2 de 3 treinos" e a barra da semana de 44 px à direita.
- **Treinos:** os treinos da semana ficam numa folha só, em linhas de 64 px com pauta, o selo de recorde e a seta.
- **Detalhe aberto:** tabela de leitura (5.9) com lombada.
- **Resultado:** cerca de 25 folhas viram 8 (uma por semana); a cor que sobra é o código (A, B, C) e as barras.

**Evolução, aba Cargas** (`evolution-view.tsx`):
- **Abas** em giz 2 com a ativa iron e o campo "Exercício" logo abaixo.
- **Folha única:** a leitura ("55 kg × 6", com a barra "15 + 2,5" e a variação), a escada e a tabela "Últimos treinos".
- **O que sai:** a folha "Antes e agora" é absorvida pela leitura e pela variação. A informação (antes 50 kg × 6, agora 55 kg × 6) cabe na frase "+5 kg desde 19/10, com as mesmas repetições".

**Página do aluno, aba Resumo** (`aluno-pagina.tsx`), alinhada ao PDF ("quem precisa de resposta hoje"):
1. **Cabeçalho:** o nome em `placa-numero` e a linha "5×5 Força · 3×/semana".
2. **Abas.**
3. **"PRECISA DE VOCÊ" (contagem):** uma folha por pendência, com selo de estado e uma ação. A seção some quando não há nada.
4. **"SEMANA":** barra da semana de 64 px + 3 números grandes (Treinos na semana, Semanas seguidas, Recordes em 30 dias).
5. **"ÚLTIMO TREINO":** folha do treino com lombada, linha com a plaquinha B e a tabela de 3 exercícios.
6. **Ficha ativa, medidas e relatório:** numa folha só, como três linhas de navegação.

Nove folhas viram quatro seções.

**Lista de alunos** (`alunos/page.tsx`):
- **Lista:** uma folha com as linhas: círculo de borracha de 44 px, nome, selos de estado, semana em letras de 28 px com as casas vazias em contorno lápis, e a seta.
- **Placar azul:** fica. É campo de anilha de 20 da página do personal, com regra própria no DESIGN.md.
- **Faixa "Beatriz precisa de uma mensagem":** sai do `warn-surface` amarelado e vira a seção "Precisa de você", com o mesmo desenho da página do aluno.

**Dieta** (`diet-view.tsx`):
- **Placar de borracha:** fica, mas a proteína deixa de ser Amarelo 15. As macros no placar passam a três tons do metal da barra: proteína giz #f1f2ee, carboidrato cromo #a9afb6 (8,18:1 na borracha), gordura sombra do cromo #6b7179, cada um com o marcador e a palavra. A sombra do cromo dá 3,67:1 na borracha: serve como marcador e barra, não como texto, então a palavra "Gordura" vai em giz. Assim o único amarelo sobre preto do miolo sai, e o amarelo deixa de significar "proteína".
- **Refeições:** cada refeição vira um cabeçalho de seção dentro de uma folha (horário na plaquinha de borracha, que fica) com linhas de alimento. O subtotal fica em `meta`.

**Conta** (`conta/page.tsx`):
- **Sem cor de anilha nenhuma, de propósito:** é ferramenta.
- **Seções:** com régua (PERFIL, VERSÃO BETA, APP NO CELULAR, CÓPIA DE SEGURANÇA, SEUS DADOS), campos em folha.
- **Escolhas:** os chips de "Dias por semana" com borda lápis.
- **Ação destrutiva:** "Apagar dados deste aparelho" continua `danger`, com ícone.

---

## 7. Contraste: o quadro completo

O script calcula a razão WCAG 2.x (luminância relativa sRGB, (L1 + 0,05) / (L2 + 0,05)) para cerca de 130 pares. Também calcula a cor real dos textos translúcidos (composição sobre o fundo) e simula deuteranopia (Machado 2009). As tabelas inteiras estão em `scripts/contraste-saida.md` e `scripts/contraste2-saida.md`. Resumo do que decide o kit:

| Par | Razão | Veredito | Decisão |
|---|---|---|---|
| iron / papel, giz, giz 2 | 18,29 / 16,27 / 14,95 | AAA | tinta padrão |
| aço / papel, giz, giz 2 | 6,86 / 6,10 / 5,61 | AA | secundário; aba inativa no trilho giz 2 |
| suggest / papel, giz | 5,15 / 4,58 | AA | **vira o texto apagado** (no lugar do lápis) |
| lápis / papel, giz | 3,39 / 3,02 | só texto grande; passa como gráfico | **só borda, contorno e vaga** |
| amarelo 15 / papel, giz | 1,79 / 1,59 | falha | nunca texto; como peça, com contorno de 55% |
| amarelo-tinta #7a5800 / papel, giz, giz 2 | 6,51 / 5,79 / 5,32 | AA | token novo, uso raro |
| amarelo-marca #a07800 / papel, giz | 4,05 / 3,60 | passa 3:1 | linha e ponto do treino C no claro |
| verde 10 / papel, giz | 4,77 / 4,25 | AA no papel; só grande no giz | texto verde, quando houver, em verde-tinta #0d6b32 (6,63 / 5,90) |
| branco / vermelho, azul, verde | 5,20 / 6,81 / 4,77 | AA | tinta do código (fica) |
| iron / amarelo, branco, cromo | 10,24 / 17,66 / 8,27 | AAA | tinta do código (fica) |
| branco / amarelo, cromo | 1,79 / 2,21 | falha | proibido |
| iron / vermelho, verde, azul | 3,52 / 3,83 / 2,69 | só grande; azul falha | proibido em texto pequeno |
| branco 75% / vermelho, verde, azul | 3,34 / 3,29 / 4,41 | só grande | **texto secundário em campo vermelho e verde: branco 100%; no azul, 80% ou mais** (4,81) |
| iron 70% / amarelo | 5,15 | AA | texto secundário no campo amarelo pode ser iron 75% |
| giz 55–85% / borracha | 5,57 a 11,80 | AA a AAA | moldura (fica) |
| azul 20 / borracha, iron | 2,66 / 2,69 | falha até como gráfico | no escuro, só `blue-luz` #6f93f0 (6,12 / 6,19) |
| cromo / borracha | 8,18 | AAA | selo beta e faixa da demo (iron sobre cromo: 8,27) |
| giz / borracha | 16,09 | AAA | pílula ativa do menu |
| iron / giz 2 (aba ativa contra o trilho) | 14,95 | passa 3:1 | aba ativa |
| vermelho × azul, vermelho × verde (vizinhas) | 1,31 / 1,09 | falha | a cor nunca é a única informação: **a letra é obrigatória** em toda plaquinha |

**Daltonismo (CALCULADO, simulação de deuteranopia):**
- O vermelho 25 vira #897a0e e o verde 10 vira #786f44: luminância de 1,17:1 entre os dois.
- Para quem tem deuteranopia, A e D são a mesma cor; B continua azul e C amarelo-claro.
- A letra sempre escrita na plaquinha (regra que já existe) é o que salva. A Barra da semana, que não tem letra, depende do texto alternativo e dos dias da semana embaixo (já existe no Hoje).
- **Regra nova:** a barra da semana nunca aparece sem o texto "2 de 3" ou as letras ao lado.

**Números grandes:** a Big Shoulders 900 a partir de 24 px conta como "texto grande" (WCAG: 18,66 px em negrito), e 3:1 bastaria. Mesmo assim o kit mantém 4,5:1 em tudo, porque o celular na academia pega sol e reflexo (HIPÓTESE de uso, confiança alta).

---

## 8. Risco de associação com a Smart Fit

### 8.1 O que deu para conferir

- **O rebrand (VERIFICADO PARCIAL, resumo do buscador; as páginas foram bloqueadas pela rede desta sessão):** a Smart Fit lançou em setembro de 2026 um novo posicionamento ("É mais que Fit. É Smart Fit.", criado pela agência Milà). Ele veio com nova identidade visual, **nova paleta de cores**, a família tipográfica própria **Smart Fit Muscle Display** e um sistema de ícones (Smart Fit Pictos). As fontes são reportagens de Meio & Mensagem e Nosso Meio. Nenhuma página que abri trazia os códigos das cores da paleta nova.
- **Não deu para abrir:** `meioemensagem.com.br`, `nossomeio.com.br` e `smartfit.com.br` não resolvem na rede desta sessão. Não vi a fonte Muscle Display nem a paleta nova.
- **DE MEMÓRIA, não conferido:** a identidade histórica da Smart Fit no Brasil é amarelo e preto: logotipo amarelo, unidades com preto e amarelo e peças de campanha em fundo amarelo com texto preto. Um site de terceiros (Made Good Designs) descreve "amarelo e preto" e uma "sans condensada", mas avisa que é homenagem, não material da marca.
- **Leitura (HIPÓTESE, confiança média):** mesmo que a paleta nova tenha mudado, a memória do público é amarelo e preto e letra condensada pesada em caixa alta. O nosso app junta exatamente os três na moldura e na primeira dobra: faixa amarela, cabeçalho preto, Big Shoulders 900 em caixa alta e pílula amarela.

### 8.2 Regras para o Amarelo 15 não carregar a marca sozinho

1. **Ferramenta neutra** (seção 2.1): amarelo fora do menu, das abas, do selo beta, da faixa da demonstração, da seleção de texto e da "atenção" sólida. É a regra que mais tira amarelo (de 7–9% para 0–1% da primeira tela, medido na maquete).
2. **Proporção:** amarelo abaixo de 10% da primeira tela em qualquer tela do app. A exceção é o campo do treino C (Hoje, chegada da ficha, descanso, fim do treino), que é conteúdo e diz "C".
3. **Vizinhança:**
   - **Nunca encostado na borracha:** o campo amarelo nunca toca a borracha. Entre os dois há pelo menos 16 px de giz ou papel (no Hoje, a saudação "BOA TARDE, RAFAEL." já faz isso), ou o campo ocupa a tela inteira.
   - **Nunca sozinho:** num campo amarelo, o seletor de dia mostra as outras plaquinhas (A vermelha, B azul): o amarelo aparece como uma anilha entre várias, não como cor de marca.
4. **Nunca como par dominante:** amarelo + preto abaixo de 25% da primeira tela, com o texto iron incluído. Nunca título em Big Shoulders amarelo sobre preto no app. Nunca botão amarelo sobre preto no app.
5. **Sempre acompanhado:** onde houver amarelo de conteúdo acima de 2% da tela, há outra anilha visível (vermelha, azul ou verde) ou a letra "C" escrita no amarelo.
6. **Na página inicial** (fora da minha frente, recado para quem cuida dela): a primeira dobra mede 87% de amarelo + preto. A ação amarela na borracha pode ficar como única ação cheia. Duas mudanças baratas diluem o par:
   - a última linha do título em giz;
   - um exemplo da barra que mostre vermelha, azul e amarela juntas. Por exemplo "Agachamento livre, 140 → 142,5 kg: 25 + 20 + 15 + 1,25 por lado", em vez de 100 → 102,5 kg (25 + 15 + 1,25). Isso também resolve a dívida anotada no DESIGN.md: a anilha azul de 20 não aparece na barra padrão.
7. **Como medir:**
   - rodar `scripts/cobertura.py` nas capturas de cada entrega (critério: as regras 2 e 4);
   - no piloto, perguntar "isso lembra alguma marca?" antes de mostrar o nome, como o estudo anterior sugeriu.

**Onde discordo do estudo anterior:** ele propôs tirar o amarelo do menu **só se** o piloto confirmar a associação. Eu tiraria agora, por um motivo que não depende da Smart Fit: o amarelo na ferramenta quebra o próprio Código dos Treinos. Ele é o treino C e também "aba ativa", "você está aqui", "beta", "atenção" e "texto selecionado". O teste do piloto continua útil para a página inicial.

---

## 9. Modo escuro na Sessão: faz sentido?

**Recomendação: não como padrão, e não agora. Opcional, depois do piloto, se a pergunta aparecer.**

**Contra o escuro como padrão:**
- A cena de uso do DESIGN.md é "piso de academia sob luz fluorescente". Fundo claro com tinta iron dá 16–18:1, e o reflexo de luz forte aparece mais em tela escura (HIPÓTESE de uso, confiança média).
- A decisão de 11/12 já deixou o rodapé claro de propósito, porque trocar exige refazer o descanso, o aviso de pausa e o de rascunho e medir de novo a leitura.
- **Risco de marca:** Sessão escura com o treino C traz amarelo sobre preto em toda a tela mais usada do app.
- **Risco de direção:** o dono recusou "herói escuro com neon". Um modo escuro utilitário não é isso, mas a fronteira é fácil de cruzar com cor de anilha acesa no preto.

**A favor de um escuro opcional:**
- Academia de bairro à noite, com luz baixa, ou o celular no banco entre séries. Tela clara cheia ofusca, e muita gente usa o sistema no escuro (HIPÓTESE; não tenho número).
- **Bateria:** em tela OLED, escuro gasta menos (DE MEMÓRIA; o ganho depende do aparelho).

**Se vier** (P2, depois de perguntar no piloto):
- **Interruptor:** só na Sessão. "Tela escura no treino" em Conta › Preferências, com três opções: Desligado (padrão), Ligado e Automático (segue `prefers-color-scheme`).
- **Marcação:** `data-tema="escuro"` no contêiner da Sessão, que também recebe `data-surface="dark"` (o anel de foco vira giz, regra que já existe).
- **Superfícies:**
  - fundo iron #12151a;
  - folha iron 2 #232830, que contra o fundo dá 1,24:1. A separação vem de um contorno branco a 10% e do espaço, não de sombra.
- **Tintas:**
  - giz (13,17:1 na folha);
  - secundário giz 70% (7,19:1);
  - borda de campo branco 45% (4,22:1; **não** 35%, que dá 3,11:1, no limite);
  - pauta branco 10%, decorativa.
- **Ação principal:** giz com texto iron (o `inverse` que já existe), nunca amarelo.
- **Plaquinhas:** mesmas cores (a tinta da letra não muda). Marca linear ou texto colorido usam os tokens `*-luz` (seção 3.1).
- **Descanso:** fica com a frente dos momentos (campo do treino em tela cheia), igual nos dois temas.
- **Teste:** contraste de cada par do tema escuro em `tokens.test.ts`, como já se faz no claro.

---

## 10. Onde discordo, e por quê

**Do DESIGN.md:**
1. **"Numeral … algarismos tabulares" e `fontFeature "tnum" 1`:** é falso para a Big Shoulders do app e para a original (MEDIDO, 1.1). Precisa de errata, e o relógio da Sessão precisa do `NumeroPlaca`.
2. **"Abas … em Big Shoulders" e "Abas de seção: a ativa é Amarelo 15":** aba é controle. A Regra da Placa diz que controle é Archivo, e o amarelo na aba é ferramenta pintada com cor de conteúdo. Proponho Archivo 700, trilho giz 2 e ativa iron.
3. **"Moldura: item ativo em pílula de Amarelo 15":** mesmo motivo, mais o risco da seção 8.
4. **"Lápis: 'Dados ilustrativos' no claro":** 3,39:1 é falha AA em texto de 12–13 px (CALCULADO). O lápis fica para borda, vaga e contorno.
5. **"Ficaram incumbentes, de propósito: … os gráficos da Evolução":** incumbente não quer dizer neutro. A linha do peso corporal é azul (= treino B) e o degradê é o padrão de biblioteca. O gráfico de carga precisa entrar no mundo (escada e leitura com barra).
6. **"Não use cor de anilha como filete decorativo":** concordo com o espírito. Proponho uma exceção única e regrada, a lombada: anilha de perfil, só em folha alta de um treino, sempre com a letra na mesma folha.
7. **O WhatsApp como exceção "verde da marca dele":** o token usado é o do treino D, não o verde do WhatsApp. Pelo menos o token precisa ser separado.
8. **Placar da Dieta com proteína em Amarelo 15:** dá ao amarelo um sentido de comida e põe amarelo sobre preto no miolo.

**Do estudo anterior (`docs/estudo-visual.md`):**
1. **"Cor de anilha rolando: 0–3%" como sintoma:** concordo com o diagnóstico, não com a régua. A cor que ele contou no miolo era, na maior parte, moldura amarela (a Evolução tem 4,7% e tudo é amarelo de ferramenta). A meta não é subir essa porcentagem: é trocar cor de ferramenta por peça de anilha com significado, e trocar folha por item por folha pautada.
2. **"Evolução como escada de anilhas no tempo":** concordo com a escada. Discordo de desenhar anilhas em cada ponto. Com mais de 20 treinos a 360 px viram confete e somem na leitura. A escada fica em iron; a cor entra uma vez, na barra carregada da leitura.
3. **Smart Fit:** ele condiciona a troca do amarelo do menu ao teste no piloto. Eu trocaria já (seção 8.2).
4. **"Menos caixa alta fora de títulos e números":** concordo, e vou além: as abas saem da Big Shoulders, e a escala cai de 15 para 8 tamanhos.

**Do PDF do dono:**
1. **O que ele não cobre:** o PDF não trata de sistema visual (benchmark de recursos e fluxo), então não há onde discordar no visual. Onde ele toca o miolo, concordo:
   - "sem fazer o aluno escolher entre seis cards iguais" (é a regra "uma folha por assunto");
   - "Anterior | Meta | Feito na mesma linha" (tabela de séries, 5.9);
   - "painel do personal abrindo em quem precisa de resposta hoje" (seção "Precisa de você", 6).
2. **"O repositório é o blog estático":** errado. O app Next.js está em `/home/user/shape-real/app` (MEDIDO).
3. **As ferramentas que ele sugere:** Impeccable, Playwright MCP e Figma MCP aparecem como passos de processo. O kit não depende de nenhuma delas.

---

## 11. Emendas ao `app/DESIGN.md`

**No front matter (YAML):**
1. **`typography`:** substituir as 16 entradas da escala do app pelas da seção 4.1 (`placa-xl`, `placa-l`, `placa-titulo`, `placa-campo`, `placa-numero`, `placa-secao`, `placa-folha`, `placa-letra`, `lead`, `corpo`, `linha`, `botao`, `aba`, `rotulo`, `meta`, `serie`, `coluna`, `menu`). Tirar `fontFeature: '"tnum" 1'` das entradas em Big Shoulders.
2. **`colors`:** acrescentar `selo-sistema` (#a9afb6), `contorno-clara` (iron 55%), `vaga` (#858c96), `plate-yellow-ink` (#7a5800), `plate-yellow-mark` (#a07800), `text-apagado` (#676e78), `whatsapp` (#12843f, alias) e, se a Sessão escura vier, os quatro `*-luz`.
3. **`components`:**
   - `menu-item-ativo` → fundo `chalk`, tinta `iron`;
   - `aba-secao` / `aba-secao-ativa` / `trilho-abas` → trilho `chalk-2`, ativa `iron` com texto `chalk`, tipografia `aba`;
   - `selo` (beta) → `selo-sistema` com `iron`;
   - novos: `linha`, `folha-treino`, `secao-cabecalho`, `numero-grande`, `vazio`.

**No texto:**
4. **Overview, "Escopo":** tirar "os gráficos da Evolução" da lista de incumbentes. Acrescentar: "o miolo (listas, tabelas, seções) fala a língua da ficha de papel: pauta, colunas, carga riscada; as peças de anilha marcam qual treino e qual carga".
5. **Colors › Named Rules, nova "A Regra da Ferramenta Neutra":** "Moldura e ferramentas (menu, abas, botões, campos, avisos, selos de sistema, links, seleção de texto) não usam cor de anilha. Cor de anilha é conteúdo: qual treino ou qual carga."
6. **Colors › Named Rules, nova "A Regra do Amarelo Acompanhado"** (seção 8.2): proporção (abaixo de 10% da primeira tela fora do campo C), vizinhança (nunca encostado na borracha), par (amarelo + preto abaixo de 25% da primeira tela) e medição com o script na conferência.
7. **Colors › Amarelo 15:** tirar "a última linha do título da primeira dobra; o aviso do beta, o selo 'Para personais' e a seleção de texto". Fica: treino C, anilha de 15, campo do aluno na página inicial e a única ação cheia da primeira dobra.
8. **Colors › Neutral › Lápis:** "nunca texto; texto apagado é `text-apagado` (#676e78, 5,15:1 no papel)". Atualizar `.pencil-strike`.
9. **Colors, nova regra "Contorno de anilha clara"** (seção 3.2).
10. **Typography › Hierarchy:** errata do Numeral (Big Shoulders sem algarismos tabulares, medido) e a regra do `NumeroPlaca` para número que muda no lugar. A Regra da Placa perde "abas" e ganha "no máximo 3 tamanhos de Big Shoulders por tela; unidade em Archivo".
11. **Elevation, nova "A Regra da Folha por Assunto":** itens de lista numa folha só, separados por pauta; no máximo 3 folhas seguidas sem cabeçalho de seção.
12. **Components:**
    - novas subseções Linha de lista, Cabeçalho de seção (régua iron de 2 px), Número grande, Tabela de séries, Gráfico (tokens e escada), Estado vazio (barra vazia) e Lombada;
    - Abas de seção e Moldura do app reescritas (5.5 e 5.6);
    - Chips: selo beta em cromo;
    - Placar da Dieta: macros em giz, cromo e sombra do cromo.
13. **Do's and Don'ts:**
    - **Don't**, acrescentar: "Não pinte ferramenta de anilha", "Não ponha uma folha por item de lista", "Não use Big Shoulders em aba nem em número que muda no lugar sem o NumeroPlaca", "Não use lápis como texto".
    - **Don't "filete decorativo"**: acrescentar "(exceto a lombada, regrada em Components)".
    - **Do**, acrescentar: "Meça amarelo e preto na primeira tela de cada entrega".
14. **Regra da Cor que Não Julga:** a "atenção" sólida deixa de ser amarela (passa a iron), e a dívida "azul do link = treino B" se resolve com links em iron sublinhado.

Cada emenda pede uma entrada no `DECISIONS.md` com data e motivo, como as anteriores.

---

## 12. Pacote priorizado

Esforço: **P** até 1 dia, **M** de 2 a 4 dias, **G** mais de uma semana.

| # | Item | Prioridade | Esforço | Onde no código | Teste ou medida |
|---|---|---|---|---|---|
| 1 | **Tirar o amarelo da moldura e das ferramentas:** pílula do menu de baixo e lateral em giz com tinta iron; abas em trilho giz 2 com ativa iron e Archivo 700 de 15 px; selo beta e faixa da demo em cromo; `::selection` em cromo claro | P0 | P | `(painel)/layout.tsx` (2× `bg-plate-yellow`, faixa `bg-warn-fill`), `ui.tsx` (`Segmented abas`), `brand.tsx` (`Logo`), `globals.css` (`::selection`) | Nova regra (g) em `color-usage.test.ts`: nenhuma classe `plate-yellow` ou `warn-fill` em `layout.tsx`, `ui.tsx` e `brand.tsx`. Captura: amarelo abaixo de 10% e amarelo + preto abaixo de 25% da primeira tela |
| 2 | **`NumeroPlaca`** (algarismo em caixa de 0,45em) para relógio, descanso e contagens; mover o `AnimatedNumber` para lá | P0 | P | `src/components/numero.tsx` (novo); `sessao/page.tsx:955, 1061, 1115, 1563, 1728` | Teste de unidade: a largura renderizada de "1:11" e "0:00" é igual (jsdom não mede; usar teste de estrutura: um span por algarismo com a classe da caixa). Roteiro: o título da Sessão não anda durante 10 s |
| 3 | **Contraste:** lápis vira `text-apagado` como texto; vagas da barra e casas vazias da semana em lápis; texto secundário em campo vermelho ou verde sempre branco 100% | P0 | P | `evolution-view.tsx:504`, `aluno-pagina.tsx:703`, `globals.css` (`.pencil-strike`), `treino-visual.tsx` (BarraDaSemana `#b8bcb4` → `#858c96`; SemanaEmLetras `ring-rule` → `ring-pencil`) | `tokens.test.ts` com os pares novos; regra nova: nenhum `text-pencil` em `.tsx` do app |
| 4 | **Escala tipográfica em tokens** e troca dos 15 tamanhos de Big Shoulders por 8; menu a 12 px; metadado de 12 para 13 px | P1 | M | `globals.css` (`@theme --text-*`), cerca de 60 lugares com `text-[…rem]` em `plate-type` | Teste: nenhum `text-[` arbitrário junto de `plate-type` fora da escala (o detector do estudo anterior achou 40) |
| 5 | **`SecaoCabecalho` com régua, `Linha`, regra "uma folha por assunto"** no Histórico (semana com barra; uma folha por semana) | P1 | M | `ui.tsx` (novos); `history-view.tsx` (linhas 121–235) | Captura a 360 px: título nunca corta; número de folhas por tela; roteiros do Histórico sem mudança de texto |
| 6 | **Página do aluno em 4 seções** ("Precisa de você", Semana com números grandes, Último treino com lombada, Ficha/Medidas/Relatório como linhas) | P1 | M | `aluno-pagina.tsx` | Captura; roteiro do personal (as ações continuam acessíveis) |
| 7 | **Gráfico:** tokens, sem degradê, escada de carga, ponto escolhido sólido, leitura acima com `NumeroGrande` e `BarbellView`, peso corporal em iron | P1 | M | `charts.tsx`, `evolution-view.tsx:246-280, 436` | Teste de `chart-scale` (existe) + teste do caminho em degraus; resumo para leitor de tela |
| 8 | **Separar significados:** `--color-whatsapp` (alias), links em iron sublinhado, faixa sólida de atenção em iron, macros da Dieta em giz, cromo e sombra | P1 | P | `globals.css`, 9 botões do WhatsApp (busca por `bg-plate-green`), `diet-view.tsx` (placar), `hoje/page.tsx` (links azuis "Evolução", "Abrir dieta") | Regra (a2) em `color-usage.test.ts`: `bg-plate-green` só em `treino-visual.tsx` e na landing |
| 9 | **Estado vazio com barra vazia** e textos da tabela 5.11; esqueletos com a forma final | P1 | P | `ui.tsx` (`Empty`, `Skeleton`), `treino-visual.tsx` (`BarraVazia`) | Captura de cada vazio a 360 px |
| 10 | **Tabela de séries:** linha de 56 px na Sessão (com a frente da Sessão); leituras em Archivo tabular | P1 | M | `sessao/page.tsx:1521, 1685`; `history-view.tsx` (detalhe) | Medir altura de 56 px; leitura entre séries com o celular no banco (teste de corredor) |
| 11 | **Volume semanal em anilhas empilhadas por treino** | P2 | M | `charts.tsx` (`BarChart` com `segmentos`), `evolution-view.tsx:735` | Contorno das claras; resumo para leitor de tela |
| 12 | **Sessão escura opcional** (seção 9) | P2 | G | `sessao/page.tsx`, `globals.css` (`[data-tema=escuro]`), `preferences.tsx` | Contraste de todos os pares no `tokens.test.ts`; pergunta no piloto antes de fazer |
| 13 | **Plaquinha numerada do exercício na cor do treino** na Sessão (hoje borracha), coordenar com a frente da Sessão | P2 | P | `sessao/page.tsx:1412` | Captura do treino C: amarelo abaixo de 10% da primeira tela |

**Primeira entrega sugerida:** itens 1, 2 e 3, todos P. Não mudam layout nem texto, só tiram a ferramenta amarela, consertam o relógio e corrigem contraste. Os roteiros de conferência continuam valendo quase sem ajuste (HIPÓTESE: eles leem texto e papéis ARIA, não cor).

---

## 13. O que não verifiquei

- **Smart Fit:** a paleta nova e a fonte Muscle Display (as páginas de Meio & Mensagem, Nosso Meio e smartfit.com.br não abrem nesta rede). O amarelo e preto histórico é DE MEMÓRIA.
- **O kit no app de verdade:** a maquete é HTML parado com as fontes do app, não o app. Alturas, quebras de linha a 360 px e o comportamento com letra ampliada (131%) precisam de captura no app quando for implementado.
- **A conta das "% de cor":** a classificação de pixels conta texto iron como "preto" e não separa iron de borracha (1,01:1 entre os dois). Serve para comparar antes e depois com a mesma régua, não como medida absoluta.
- **Tailwind v4:** que `--text-*--line-height` gere a classe com a entrelinha junto é DE MEMÓRIA; conferir na versão instalada antes de escrever.
- **Reconhecimento do botão iron do WhatsApp:** é HIPÓTESE; só o piloto responde.
- **Os 150 ms de atraso do esqueleto e o reflexo maior em tela escura sob luz forte** são HIPÓTESE de boa prática, sem medida aqui.
- **Não rodei Playwright contra o site no ar:** as capturas usadas são as do estudo anterior (versão 0bb551e). Também não rodei a suíte de testes, porque não mexi no código.
- **O texto do estado vazio dos recordes** precisa ser conferido contra a regra de recorde em `src/lib/domain/progression.ts`.
