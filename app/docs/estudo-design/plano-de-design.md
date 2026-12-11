# Plano de design do Shape Real (versão final)

Versão de 11/12/2026. É o plano de design (`plano-de-design.md`) reescrito para ficar coerente com as decisões finais da direção (`decisoes-finais.md`), que responderam à crítica adversarial (`critica.md`). A estrutura é a mesma (seções 1 a 8). Cada trecho afetado foi reescrito no lugar. No fim, a seção "Mudanças depois da crítica" lista o que mudou, uma linha por decisão.

Base:
- os sete relatórios desta rodada: `tarefas.md`, `momentos.md`, `sessao-hoje.md`, `personal.md`, `dieta.md`, `codigo-aberto.md` e `sistema-visual.md`;
- `critica.md` e `decisoes-finais.md` (onde há conflito, valem as decisões finais);
- `app/docs/estudo-visual.md`, `app/DESIGN.md`, `app/PRODUCT.md`, `app/DECISIONS.md`, `app/docs/piloto.md` e o PDF do dono (`estudo-basico.pdf`, 7 páginas);
- conferências novas desta versão no código (só leitura): `analytics-props.ts`, `attention.ts`, `completude.ts`, `abrir/page.tsx`, `receber/page.tsx`, `report-view.tsx`.

Só estudo: nada em `/home/user/shape-real` foi editado.

Nomes de pessoas, só da demonstração: Beatriz Lima (aluna), Camila Duarte (personal, "CREF 000000-G/SP", um número impossível de propósito), Marcos Antunes e Juliana Prado (alunos), Ana Souza (nutricionista). Datas na semana de 07 a 13/12/2026; hoje é sexta, 11/12.

**Marcas de evidência** (mantidas das frentes e da crítica):
- **MEDIDO:** alguém viu, mediu ou calculou (código, fonte, captura, conta).
- **ESTIMADO:** conta com a base à vista.
- **HIPÓTESE:** precisa de teste.
- **DE MEMÓRIA:** não conferido nesta rodada.

Onde não há marca, é decisão de direção, não fato.

**Etiquetas de dependência** (para o dono achar rápido o que espera por quem):
- **[SIM DO DONO]:** só entra se o dono disser sim. Hoje é a R0-D (a dieta do personal) e tudo o que vem dela.
- **[BLOQUEADO 4 E 5]:** conteúdo de saúde novo que precisa de revisor. As "decisões 4 e 5" são as do `app/DECISIONS.md` de 04/12: o dono ainda não tem revisor profissional nem jurídico, e por isso nada de conteúdo novo de saúde que dependa de revisão entra no app (MEDIDO, `DECISIONS.md:2147`). Fica pronto no papel e só entra depois da revisão.
- **[DIA 14]:** depende da decisão do dia 14 do piloto, contas na nuvem ou continuar só no celular (`piloto.md` §1).

Para não confundir com as decisões 4 e 5 do `DECISIONS.md`, as decisões finais desta rodada aparecem como **DF 1 a DF 28** (a numeração de `decisoes-finais.md`).

---

## 1. Em uma frase

**O Shape Real vira a ficha de papel da academia brasileira com as anilhas do código. A ferramenta fica neutra (papel, giz e iron). A cor de anilha só aparece para dizer qual treino e qual carga. E os poucos momentos que importam ganham o campo inteiro: a ficha chegando, o descanso, o recorde, o treino pago e a semana fechada.**

Por que isso tira o app do "genérico": hoje a cor mora no lugar errado.
- Em 6 das 8 telas do app, as únicas cores saturadas da primeira tela são o amarelo e o preto da moldura: menu, abas, selo beta e faixa da demonstração (MEDIDO, `sistema-visual.md` 1.2).
- O miolo é uma folha branca por item: cerca de 25 folhas iguais no Histórico (MEDIDO).
- A Big Shoulders aparece em 15 tamanhos (MEDIDO).
- Os momentos de pico não têm desenho. O estudo anterior identificou 7 (é uma contagem de analista, não uma medida).

A mudança é inverter isso:
- a moldura e as ferramentas perdem a cor, **no mesmo deploy** em que o conteúdo de treino ganha cor com significado (para o app nunca passar uma fase mais apagado que hoje; DF 4);
- as listas viram ficha pautada, com o valor à direita como numa ficha de papel (DF 5);
- os picos viram eventos do mundo das anilhas, com intensidade pela raridade.

E a ordem serve ao piloto: primeiro o que o personal e o aluno veem nos dias 1 e 2, com a Sessão parada durante os 14 dias (DF 28, seção 6).

---

## 2. Princípios (seis)

| # | Princípio | Exemplo concreto | Como se confere |
|---|---|---|---|
| 1 | **Ferramenta neutra, treino colorido.** Moldura, menu, abas, botões, avisos, selos e links não usam cor de anilha. Cor de anilha é conteúdo: qual treino (letra) ou qual carga (barra) | O menu de baixo perde a pílula amarela: a ativa vira **giz `#f1f2ee` com ícone iron**. No Histórico, as únicas peças saturadas passam a ser as plaquinhas A, B e C | Regra (g) em `color-usage.test.ts`, valendo em **todo `src/app` e `src/components`, menos `landing/` e `(site)/`**, com uma lista de exceções nomeadas (18 arquivos hoje, MEDIDO pela crítica). Teste `cobertura` em Node, no repositório, pela **regra do amarelo por vizinhança** (3.6) |
| 2 | **O miolo é a ficha de papel.** Uma folha por assunto, nunca por item; pauta entre linhas; valor à direita em coluna; carga anterior riscada | Histórico: uma folha por semana em vez de uma por treino (de ~25 para ~8 folhas na demonstração, ESTIMADO pela maquete). Sessão: tabela `# · Última · Carga · Reps · ✓` | Captura a 360/390 px; contagem de folhas por tela |
| 3 | **Campo inteiro só no momento, com intensidade pela raridade.** No máximo um campo de cor por tela, e só em tela sobre um treino. Ferramenta (como a fila do personal) não tem campo | O Hoje tem o campo azul do treino B. Na série feita, só o carimbo de 260 ms no ✓. O recorde leva até 1.200 ms, o treino pago até 1.400 ms e a semana fechada mais 400 ms. A capa "TREINO B / PAGO" aparece 3 vezes por semana, não 25 vezes por treino. "PARA HOJE" no painel é cabeçalho de seção, não campo (DF 3) | Revisão de coreografia; teste de reduced-motion: estado final sem animação |
| 4 | **Um próximo passo por tela.** Uma ação cheia por região. O resto é secundário ou link | No Hoje, um botão só ("Começar treino B" ou "Continuar treino B", nunca os dois; MEDIDO que hoje aparecem juntos). Na Sessão, o botão da vez: "Feita · 52,5 × 6", com "Série 2 de 3" na linha de cima. Em `/receber`, "Responder Beatriz". Na fila, só a 1ª pendência tem botão cheio | Roteiro: no máximo 1 botão primário visível por região |
| 5 | **Número honesto.** Todo número é calculado pelo app e anima do valor anterior, nunca do zero. Some quando pode estar errado. Não vai para analytics nem para imagem sem a pessoa pedir. Nada de número decorativo | A barra W deixa de desenhar anilhas com barra de 20 kg (MEDIDO: número errado em 3 exercícios). O numeral moldado é sempre a **letra** do treino, nunca "20" (DF 2). O relógio usa `NumeroPlaca` porque a Big Shoulders não tem algarismos tabulares (MEDIDO). A dieta perde "faltam 18 ovos" (MEDIDO). O cartão sai sem cargas por padrão | Testes de unidade; teste de privacidade do cartão; allowlist do analytics |
| 6 | **Feito para a academia.** Mão suada, sol, sinal ruim, tela de 360 px e iPhone no silencioso | Linha da série de **64 px** com ✓ de 56×56 (hoje 44×48, MEDIDO), sobrando 8 px entre um ✓ e o outro. Texto sobre campo vermelho ou verde sempre em branco 100% (o branco a 80% reprova: 3,76:1 no vermelho e 3,64:1 no verde, MEDIDO pela crítica). "Sem internet · tudo salvo neste celular" no cabeçalho, fixo (hoje rola para fora da vista, MEDIDO). No iPhone, o aviso do fim do descanso é visual, nunca só vibração (DF 15) | Script de alvos com `boundingBox`, **por categoria** (DF 14): ação de série ≥ 56 px; navegação e secundárias ≥ 44 px com 8 px de folga. Textos medidos a 360 px com as fontes do repositório. `tokens.test.ts` |

---

## 3. O sistema: emendas ao "Código das Anilhas"

Cada emenda pede uma entrada no `app/DECISIONS.md` com data e motivo. Vão numa entrada só, "Emendas do plano de design de 11/12", que também registra as DF 1 a DF 28.

### 3.1 Tokens (`src/app/globals.css`, `@theme`)

**Cor**

| Token | Valor | Muda o quê | Contraste (MEDIDO: `sistema-visual.md`, conferido e corrigido pela crítica em `contraste.py`) |
|---|---|---|---|
| `--color-warn-fill` | sai dos componentes; fica como alias de iron, só por compatibilidade | "atenção" sólida e fim de descanso deixam de ser Amarelo 15 | — |
| `--color-selo-sistema` (novo) | `#a9afb6` (cromo) | selo "beta" e faixa da demonstração (R1b) | iron sobre ele: 8,27:1 |
| `--color-text-apagado` (novo) | `#676e78` (= suggest) | "—", carga riscada, "Dados ilustrativos" (no lugar do lápis); **contorno de vaga e de chip sobre giz** (DF 16) | 5,15:1 no papel; 4,58:1 no giz |
| `--color-vaga` (novo) | `#858c96` (= lápis) | contorno da anilha vazia e da casa vazia **só sobre papel** | 3,39:1 no papel (hoje `#b8bcb4` dá 1,93:1 e reprova o 1.4.11). Sobre giz dá só 3,02:1 (MEDIDO pela crítica): lá a vaga usa `--color-text-apagado` |
| `--color-contorno-clara` (novo) | `rgb(18 21 26 / .55)` | contorno de 1 px em amarelo, branco e cromo sem letra por cima; também na faixa giz dentro do campo amarelo do C (giz contra amarelo dá 1,59:1, MEDIDO agora) | no amarelo: 6,12:1 no papel |
| `--color-plate-yellow-mark` (novo) | `#a07800` | linha ou ponto do treino C no claro | 4,05:1 no papel; 3,60:1 no giz (serve para gráfico) |
| `--color-plate-yellow-ink` (novo, raro) | `#7a5800` | amarelo como texto no claro, se um dia for preciso | 6,51:1 |
| `--color-whatsapp` (novo) | `#12843f` (alias, mesmo valor de hoje) | separa o botão do WhatsApp do treino D no código | branco: 4,77:1 |
| `--color-link` (novo) | iron `#12151a`, sublinhado | tira "azul do link = treino B" | 18,29:1 |
| `--color-giz-por-vir` (novo) | giz a **45%** sobre borracha | régua "por vir" das refeições no placar da Dieta (DF 16; antes 35%) | 4,15:1 (MEDIDO agora); a 35% dava 3,01:1 |
| `::selection` | fundo `#d9dde1`, tinta iron | sai o amarelo | 13,40:1 |

Os tokens `*-luz` da Sessão escura **não entram agora** (ver 7).

**Movimento** (nomes novos para curvas que já existem, e duas novas):

| Token | Valor | Uso |
|---|---|---|
| `--ease-assenta` | `cubic-bezier(0.16, 1, 0.3, 1)` | tudo que entra e assenta. É a curva de `animate-stamp` e de `anilha-entra` |
| `--ease-trava` | `cubic-bezier(0.5, 0, 0.75, 0)` | presilha que trava, risco sobre a marca antiga |
| `--dur-toque` | 100 ms | pressionado |
| `--dur-troca` | 160 ms | faixa de ajuste, toast, troca de aba (só opacidade); rodapé e faixa do descanso que recolhem quando um campo ganha foco (DF 7) |
| `--dur-carimbo` | 260 ms | `animate-stamp` (existe) |
| `--dur-folha` | 300 ms | folha de baixo sobe; molde sobe |
| `--dur-numero` | 460 ms | número que anda do anterior ao novo |
| `--dur-anilha` | 520 ms (passo de 90 ms) | `anilha-entra` e `anilha-nova` (existem) |

**Regras de movimento:**
- toda animação termina num estado que também está no estilo base, com `animation-fill-mode: both` (padrão de `momentos.md`);
- com `prefers-reduced-motion`, nada se desloca: só aparece no estado final (o `globals.css` já zera as durações);
- número que muda anima do último valor que a pessoa viu (`useValorAnterior`, em `localStorage` com try/catch, **sob a chave `sr:v1:anterior:*`**, para sair junto em "Apagar dados deste aparelho"; DF 11). Sem valor guardado, nasce no final;
- nenhum som novo.

**Vibração (lista fechada, DF 15).** No Safari do iPhone, `navigator.vibrate` não existe e o som do Web Audio fica mudo com a chave de silencioso (DE MEMÓRIA). Por isso nenhum texto do app promete vibração, e todo aviso que vibra também se vê.

| Onde | Padrão | Situação |
|---|---|---|
| série marcada | 30 ms | já existe (`sessao/page.tsx:562`, MEDIDO); fica |
| fim do descanso | `[180,80,180]` | já existe (l. 411, MEDIDO); fica |
| carimbo da capa | `[120]` | novo (R5) |
| presilha da semana fechada | `[15,30,15]` | novo (R5) |
| recorde ao vivo | — | **sai** (hoje vibra `[40,60,120]`, l. 561, MEDIDO); o carimbo da capa já celebra |
| cronômetro de prancha e isometria | `[120,60,120]`, como hoje (l. 624, MEDIDO) | as decisões não falam dele: não mexer |

Onde existir, `navigator.audioSession.type = "playback"` antes do bipe (DE MEMÓRIA: Safari recente), para o bipe do fim do descanso não ser calado à toa.

### 3.2 Tipografia

**Errata (MEDIDO):** a Big Shoulders do app não tem `tnum`, nem a original; o woff2 só tem `liga`. O `"tnum" 1` do `DESIGN.md` é falso. O avanço dos algarismos vai de 0,236em (o "1") a 0,448em (o "4"). Por isso um número que muda no lugar "anda": de um segundo para o outro, até ~8 px num relógio de 40 px e ~5 px num de 24 px (MEDIDO pela crítica, a partir dos avanços; a versão anterior dizia 14 a 16 px por segundo, o que era a diferença entre "1:30" e "1:11"). A conclusão continua: relógio e contagem usam `NumeroPlaca`.

**Escala nova:** 8 tamanhos de Big Shoulders no lugar de 15, mais 8 de Archivo. São tokens `--text-*` do Tailwind v4; conferir em `node_modules/tailwindcss` se a entrelinha vai junto.

| Token | Fonte e tamanho | Uso |
|---|---|---|
| `placa-xl` | BS 900, 88 px, entrelinha 0,9 | relógio no campo, "PAGO" do carimbo da capa |
| `placa-l` | BS 900, 56 px | placar da Dieta, relógio da faixa de descanso, leitura da Evolução |
| `placa-titulo` | BS 900, 40 px (52 a partir de 640) | título de página; h1 do `/abrir` nos estados curtos |
| `placa-campo` | BS 900, 36 px | título do campo do treino; linha de cima do carimbo; números da capa |
| `placa-numero` | BS 900, 32 px | nome do aluno, número grande M; **h1 do `/abrir` nos estados longos** (DF 13) |
| `placa-secao` | BS 900, 24 px | título de seção (com régua), saudação, título de folha de baixo, **letra da plaquinha de 44 do trilho** |
| `placa-folha` | BS 900, 22 px | título dentro de folha; título da Sessão |
| `placa-letra` | BS 900, 18 px (mínimo) | letra da plaquinha de 32 px, horário de refeição |
| `lead` | Archivo 400, 17 px, 1,55 | abertura (só nas primeiras visitas) |
| `linha` | Archivo 600, 16 px, 1,3 | título de linha, nome de exercício |
| `botao` | Archivo 700, 16 px (17 no botão de 56) | botões |
| `corpo` / `aba` | Archivo 400 / 700, 15 px | texto corrido / abas |
| `rotulo` | Archivo 600, 14 px | rótulo de campo; linha de autorização do `/abrir` |
| `meta` | Archivo 500, 13 px, tabular | metadado (o mínimo de texto passa de 12 para 13 px); "Série 2 de 3" acima do botão da vez |
| `serie` | Archivo 700/800, 20 px, tabular | carga e reps na Sessão |
| `coluna` / `menu` | Archivo 700 / 600, 12 px | cabeçalho de coluna e sobrelinha em caixa alta ("EM ANDAMENTO") / rótulo do menu (hoje 11 px) |

**Regras:**
1. No máximo **3 tamanhos de Big Shoulders** visíveis na mesma tela.
2. Big Shoulders só em títulos, números de destaque e letra de treino. **Abas e botões em Archivo.**
3. Número que muda no lugar (relógio, descanso, contagem, número que anima) usa `NumeroPlaca` ou Archivo tabular, nunca Big Shoulders crua.
4. A unidade fica fora da placa: "kg", "g", "kcal" e "de" em Archivo 600, a 40–45% do número, em aço, na linha de base.
5. **Texto que precisa caber a 360 px é medido** com as fontes do repositório (`public/fonts/*.woff2`), como a crítica fez em `medir-texto.js`. Quando não cabe, muda o texto ou a composição, nunca o tamanho de um caso só (diminuir só o treino parcial seria julgar).

**Os cinco textos que não cabiam a 360 px e como ficam (DF 13; larguras MEDIDAS pela crítica):**

| Onde | Antes | Agora |
|---|---|---|
| botão da vez, 17 px 700 | "Série 2 feita · 52,5 kg × 6" (193,7 px em ~168 de espaço) | "Feita · 52,5 × 6" no botão (115,8 px) e "Série 2 de 3" em `meta` na linha de cima |
| coluna "Última", 13 px | "102,5×10" (56,6 px em 52) | duas linhas na célula: "102,5" sobre "× 10" |
| cabeçalho da carga com halter | "CARGA (POR HALTER)" (145,7 px em 96) | "CARGA (KG)" no cabeçalho; "carga por halter" na linha de meta do exercício |
| carimbo da capa, 88 px | "REGISTRADO", "TREINO LIVRE" (391 e 423 px em ~300) | "PAGO" para todo treino finalizado; "TREINO B" ou "TREINO LIVRE" na linha de cima, a 36 px (DF 26) |
| h1 do `/abrir`, 40 px | "SUA FICHA JÁ ESTÁ AQUI." (359 px em 328) | 32 px nos estados longos |
| campo do Hoje, 36 px | "TREINO B EM ANDAMENTO" (339 px) | "EM ANDAMENTO" vira sobrelinha `coluna` 12 acima de "TREINO B" |

### 3.3 O kit do miolo

| Peça | Desenho decidido | Arquivo |
|---|---|---|
| `NumeroPlaca` | cada algarismo num `inline-block` de `0.45em`, centrado (o maior avanço é 0,448em, MEDIDO); texto inteiro em `sr-only`, caixas `aria-hidden` | `src/components/numero.tsx` (novo) |
| `NumeroGrande` | `dl`: número em `NumeroPlaca` e legenda `meta` embaixo; tamanhos 28/40/56/88; variação em iron com ↑↓, nunca verde ou vermelho; anima do anterior em 460 ms | `numero.tsx` (+ `useValorAnterior`; move o `AnimatedNumber` de `sessao/page.tsx:1728`) |
| `Linha` — **"linha de ficha"** (DF 5) | 56 px com uma linha, 64 px com duas; início de 40 px (plaquinha, círculo do aluno ou ícone iron), título `linha`, metadado `meta`; **o valor fica à direita em Archivo tabular, alinhado** (na vírgula, quando é número); **o chevron só aparece em linha que navega para outra tela, nunca em linha que abre folha de baixo**; pauta de 1 px `rule`; a linha inteira é o alvo | `src/components/ui.tsx` |
| Plaquinha (`LetraDoTreino`) | quadrado na cor do treino com a letra; ganha o **furo central de anilha**: um círculo de ~6 px no centro de cima, na tinta do fundo a 35% (DF 5). É o que a tira do "avatar de letra" | `treino-visual.tsx` |
| `TrilhoDoTreino` (novo) | trilho giz acima do campo do Hoje: rótulo `coluna` "TREINO DE HOJE" e plaquinhas de 44 com furo, vão de 8; a ativa leva **anel iron de 2 px** (16,27:1 no giz, MEDIDO agora); `role="radiogroup"` (DF 6) | `treino-visual.tsx` |
| `Folha` | papel, raio 10, `--shadow-lift`. **Uma por assunto.** Variante "folha do treino" com **lombada** de 6 px na cor do treino, só em folha com 160 px ou mais | `.folha` (existe), `Panel` ganha `lombada` |
| `Placar` | borracha de ponta a ponta, 2 a 4 números `placa-l`, divisórias brancas a 20%. Um por tela. **Não se usa na fila do personal** (DF 3) | existe (Dieta, Alunos) |
| `SecaoCabecalho` | régua iron de 2 px, título `placa-secao` num `h2`, contagem `meta`; à direita, uma figura ou uma ação. É também o "PARA HOJE" do painel (DF 3) | `ui.tsx` (troca os `h2/h3.col-head`) |
| Abas | trilho giz 2 `#e7e9e3`; ativa iron com texto giz (14,95:1 contra o trilho); Archivo 700 15 px sem caixa alta; troca de conteúdo só com opacidade em 160 ms | `ui.tsx`, ramo `abas` do `Segmented` |
| Menu de baixo | borracha, 72 px + área segura; pílula ativa 52×30 em **giz** com ícone iron; rótulo 12 px; contador de novidade em círculo giz, nunca vermelho | `src/app/(painel)/layout.tsx` |
| `BotaoDaVez` | primário de 56 px no rodapé da Sessão. No botão, "Feita · 52,5 × 6"; na linha de cima, em `meta`, "Série 2 de 3 · Puxada frontal". O texto vem de `botaoDaVez()` | `src/components/sessao/botao-da-vez.tsx` (novo) + `session-flow.ts` |
| `FaixaDeAjuste` | **abre sem teclado** quando a pessoa toca na célula de carga ou reps, logo abaixo da linha: carga "−5 · −2,5 · +2,5 · +5 · Digitar"; halter "−2 · −1 · +1 · +2 · Digitar"; reps "−1 · +1 · Digitar". Colunas iguais, alvos de 56 (a 360 px, ~65×56). "Digitar" troca a faixa pelo teclado numérico: a faixa some, o campo ganha foco e o rolar nativo do navegador resolve. Só aparece com `pointer: coarse` (toque). Entra em 160 ms (DF 7) | `src/components/sessao/faixa-de-ajuste.tsx` (novo) |
| `FaixaDoDescanso` | 96 px na cor do treino, fixa acima do rodapé (4.2). **Recolhe em 160 ms quando um campo ganha foco**, e o relógio do descanso passa para o cabeçalho (DF 7) | `src/components/sessao/faixa-do-descanso.tsx` (novo) |
| `Carimbo` | borda dupla na tinta do campo (3 + 1 px: branca em A, B e D; iron em C, E e F; iron no claro), rotação de −6°, `carimbo-capa` (escala 1,6 → 1 e −12° → −6°, 520 ms). Linha de cima "TREINO B" ou "TREINO LIVRE" (`placa-campo` 36); palavra grande **sempre "PAGO"** (`placa-xl` 88). As séries ficam fora (DF 26) | `src/components/treino-visual.tsx` |
| `FichaCarregada` | barra com uma anilha por treino da ficha, 40×96 px, letra BS 28 em tom molde, `anilha-entra` com passo de 90 ms | `treino-visual.tsx` |
| `PlacaDoPersonal` | borracha, nome em `placa-folha` giz e CREF em `coluna` giz 70% (8,30:1); sem CREF, só o nome; o personal não escolhe cor nem logo. O app não confere o CREF: a leitura de tela diz "CREF informado por {nome}" e há uma dica com o mesmo texto. A demonstração usa "CREF 000000-G/SP" (DF 23) | `src/components/assinatura.tsx` (novo) |
| `SinalOffline` | no cabeçalho, fixo: linha de 20 px iron com texto giz "Sem internet · tudo salvo neste celular"; na volta, "De volta à internet" por 2 s | `src/components/pwa.tsx` (substitui o aviso que rola) |
| Folha de baixo | `Dialog variant="folha"`: presa embaixo no celular, alça 36×4, raio 12 em cima, sobe em 300 ms, foco preso, Esc fecha | `ui.tsx:388` |
| Toast com Desfazer | iron, 56 px, `role="status"`, 6 s, não some com foco ou ponteiro em cima | `ui.tsx` |
| `Vazio` | folha normal **sem tracejado**; barra da semana vazia (vagas em `--color-vaga` no papel, `--color-text-apagado` no giz) só quando o vazio é de treino; título, texto e uma ação | `ui.tsx` (`Empty`) + `BarraVazia` em `treino-visual.tsx` |
| Esqueleto | forma final (linha de 64 px, folha com a altura pronta); pulso de opacidade 1 → 0,55 em 1,4 s; parado com reduced-motion; aparece só depois de 150 ms (HIPÓTESE de boa prática) | `ui.tsx` (`Skeleton`, `SkeletonLinha`, `SkeletonFolha`) |

**Alvos por categoria (DF 14):**

| Categoria | Exemplos | Mínimo |
|---|---|---|
| ação de série | ✓, faixa de ajuste, botão da vez, botões do descanso | **56 px** |
| navegação e secundárias | ladrilhos de exercício, plaquinhas do trilho, "+ Série", "Trocar só hoje", "Desfazer", "Já respondi", links | **44 px, com 8 px de folga** para o vizinho |
| linha da série | a linha inteira | **64 px**, com ✓ de 56 (sobram 8 px entre os ✓; hoje há ~8 px, MEDIDO em `cel-36-sessao.png`). Custa +24 px por exercício de 3 séries |

### 3.4 O motivo de anilha: peças e exclusividade

| Peça | Significa | Regra |
|---|---|---|
| Plaquinha (`LetraDoTreino`) | qual treino; na Sessão, qual exercício (número) | **A letra é obrigatória.** Em deuteranopia, A e D ficam com 1,17:1 entre si (MEDIDO). Leva o furo central de anilha (DF 5). Nunca serve para estado, pessoa ou categoria |
| Lombada | "esta folha inteira é do treino X" | exceção única ao "sem filete decorativo"; só em folha de um treino com 160 px ou mais, com a letra na mesma folha |
| Numeral moldado | **a letra do treino**, gravada | **Molde = letra** (DF 2): no app é sempre "B", "C"…, nunca "20". Só dentro de campo de cor inteira; um por tela. O peso aparece só onde é carga de verdade (`BarbellView`, "15 + 2,5 por lado") |
| Barra da semana | treinos feitos e vagas da semana | **nunca sem o texto "2 de 3"** ou as letras ao lado; uma barra por seção; nunca como enfeite de carregamento |
| Barra de carga (`BarbellView`) | anilhas por lado desta carga | **só aparece quando a conta é confiável:** barra olímpica, carga total anotada. Some na barra W (MEDIDO: desconta 20 kg). A convenção "anota só as anilhas" é HIPÓTESE forte (ver 8). **Usa as cores das anilhas de competição e leva o número em cada anilha** (DF 27), na Sessão, na Evolução e na calculadora |
| Carimbo | um fato que aconteceu: PAGO, ENVIO INICIADO | só fato consumado, nunca promessa ("Entregue" não existe). "PAGO" vale para todo treino finalizado (DF 26) |

### 3.5 Cor e contraste

1. **Tinta por campo** (valores corrigidos pela crítica, DF 16):
   - texto sobre campo vermelho ou verde, inclusive o secundário: **branco 100%**. O branco a 80% dá 3,76:1 no vermelho e 3,64:1 no verde; a 75%, 3,45:1 e 3,39:1 (MEDIDO);
   - sobre o azul, 80% ou mais (4,96:1, MEDIDO; o branco 100% dá 6,81:1);
   - sobre o amarelo, iron 75% ou mais (iron 70% dá 5,15:1);
   - sobre branco, cromo e giz, iron 100%.
2. **Lápis nunca é texto sobre fundo claro** (3,39:1 no papel, 3,02:1 no giz). No claro, o texto apagado é `#676e78`. **Vagas e chips sobre giz usam contorno `#676e78` (4,58:1), ou ficam sobre fundo papel** (DF 16). Sobre borracha, o lápis passa (5,33:1) e pode ficar, por exemplo na marca antiga riscada do recorde.
3. **Amarelo nunca é texto no claro.** Peça amarela sem letra leva contorno `--color-contorno-clara`. Branco sobre amarelo é proibido (1,79:1).
4. **Azul 20 sobre borracha ou iron reprova até como gráfico** (2,66:1). No escuro, o azul só aparece como plaquinha com a letra branca.
5. **Campo amarelo não contém peça borracha** (DF 1; regra completa em 3.6). No treino C, o que nos outros treinos é borracha dentro do campo (piso da semana, faixa de recorde) vira **giz `#f1f2ee` com tinta iron** (16,27:1), com contorno de 1 px `--color-contorno-clara` (o giz contra o amarelo dá só 1,59:1, MEDIDO agora).
6. **Cor que Não Julga** (existe), estendida:
   - feito = iron;
   - recorde = borracha + troféu + palavra (giz + troféu + palavra dentro do campo amarelo);
   - atenção = selo sem fundo com ícone `warn-ink`;
   - fim de descanso = **iron**, não amarelo;
   - treino finalizado = "PAGO" para todos, parcial ou inteiro; a quantidade de séries vai escrita fora do carimbo (DF 26);
   - dieta não tem cor de "passou ou faltou".
7. **Um significado por cor:**
   - verde de treino D ≠ botão do WhatsApp (`--color-whatsapp`);
   - azul de treino B ≠ link (iron sublinhado) ≠ peso corporal (iron);
   - macro da dieta sem cor de anilha.
8. **Dois códigos na Sessão, separados pelo lugar** (DF 27): a cor do treino fica no cabeçalho, na faixa de exercícios e na faixa do descanso; a cor de carga fica só dentro da `BarbellView`, que mora dentro da folha do exercício, longe do cabeçalho, e sempre com o número em cada anilha. Na academia, a cor da anilha é o peso (padrão de competição), e essa é a peça mais reconhecível do sistema. A leitura cruzada ("anilha vermelha de 25 kg num treino B diz treino A", ESTIMADO pela crítica) fica como observação no piloto (hipótese 26).

### 3.6 Regra anti-Smart Fit: "A Regra do Amarelo por Vizinhança"

Base:
- a memória do público para a Smart Fit é amarelo e preto com letra condensada pesada (DE MEMÓRIA, não conferido; o rebrand de 09/2026 foi VERIFICADO PARCIAL pelo buscador);
- o app junta os três na moldura (MEDIDO: 22% a 44% de amarelo + preto na primeira tela; 87% na página inicial);
- a versão anterior media **área** (amarelo abaixo de 10% e amarelo + preto abaixo de 25% da primeira tela). A crítica mostrou que o próprio plano a quebrava: o Hoje do treino C dava ~48% de amarelo + preto, e o cartão do C era campo amarelo com faixa preta (ESTIMADO e visto na maquete `cartao-stories-semana-C.png`). Os tetos de 10% e 25% também eram arbitrários (crítica f10). O que faz lembrar a Smart Fit é o **preto encostado no amarelo**, não a quantidade de amarelo.

Por isso a regra passa a ser por **vizinhança** (DF 1):

| # | Regra | Como se mede |
|---|---|---|
| 1 | Amarelo fora de moldura e ferramenta (menu, abas, selo, faixa da demo, seleção, atenção) | regra (g) do `color-usage.test.ts`, em todo `src/app` e `src/components` menos `landing/` e `(site)/`, com lista de exceções nomeadas (DF 4) |
| 2 | **Campo amarelo nunca contém peça borracha.** Na capa e no cartão do C, o piso da semana e a faixa de recorde são giz `#f1f2ee` com tinta iron e contorno `--color-contorno-clara` | teste `cobertura` (Node, no repositório; DF 12): nenhum pixel borracha dentro da caixa do campo amarelo, nas capturas do C |
| 3 | **16 px de giz ou papel entre o campo amarelo e a moldura borracha**, ou o campo ocupa a tela inteira (a capa) | mesmo teste: faixa clara de 16 px ou mais entre os dois |
| 4 | Onde houver amarelo de conteúdo acima de 2% da tela, há outra anilha visível (A vermelha, B azul) ou a letra "C" escrita. No Hoje, o trilho com A, B e C cumpre isso | revisão de captura |
| 5 | No app, **nunca título em Big Shoulders amarelo sobre preto e nunca botão amarelo sobre preto** | busca no código por `text-plate-yellow` em superfície escura |
| 6 | **Toda rodada que toca tela com cor de treino captura o treino C de propósito** | lista de capturas do "Feito" (seção 6) |
| 7 | Página inicial (fora do app, recado para quem cuida dela): última linha do título em giz e barra de exemplo com vermelha, azul e amarela ("140 → 142,5 kg: 25 + 20 + 15 + 1,25 por lado") | captura antes e depois |

O teste `cobertura` também **informa** a parcela de amarelo e de amarelo + preto de cada captura, para acompanhar, mas sem teto (os números não eram medida de nada).

### 3.7 Emendas de texto ao `DESIGN.md`

1. Errata do Numeral (sem `tnum`; ~8 px por segundo a 40 px) e regra do `NumeroPlaca`.
2. Escala de 3.2 no front matter; tirar `fontFeature "tnum"` das entradas em Big Shoulders.
3. Regras nomeadas novas:
   - "Ferramenta Neutra";
   - "Amarelo por Vizinhança" (substitui a ideia de teto por área);
   - "Molde é Letra" (o numeral moldado no app é sempre a letra do treino);
   - "Folha por Assunto" (no máximo 3 folhas seguidas sem cabeçalho de seção);
   - "Linha de Ficha" (valor à direita, chevron só em navegação);
   - "Contorno de Anilha Clara";
   - "Barra que Não Mente" (barra de carga só com conta confiável, nas cores das anilhas e com o número em cada uma);
   - "Aviso que se Vê" (todo aviso que vibra ou toca também aparece na tela).
4. Componentes reescritos:
   - Moldura (pílula giz);
   - Abas (trilho giz 2, ativa iron, Archivo);
   - Selo beta (cromo);
   - Plaquinha com furo central;
   - Placar da Dieta: sem barra de cor; corrige a l. 508, que contradiz o Código dos Treinos.
5. Componentes novos: os de 3.3.
6. "Incumbentes de propósito": sai "os gráficos da Evolução" (a linha do peso é azul = treino B, e o degradê é padrão de biblioteca).
7. Do's: "Capture o treino C em toda entrega com cor de treino".
   Don'ts:
   - "Não pinte ferramenta de anilha";
   - "Não ponha peça borracha dentro de campo amarelo";
   - "Não molde número que não é carga";
   - "Não ponha uma folha por item";
   - "Não use lápis como texto no claro";
   - "Não use Big Shoulders em aba";
   - "Não prometa vibração em texto".
8. `PRODUCT.md:11`: o personal "monta a ficha e repassa o plano do nutricionista, quando há". Não "monta a dieta" (ver 4.8 e 5). **[SIM DO DONO]**

---

## 4. Tela por tela

Os esboços são a 390 px (cada caractere ≈ 8 px; gutter de 16 px). Quando a medida a 360 px difere, ela vem anotada. Entre parênteses, a altura do alvo. Em cada tela, a rodada em que ela muda (seção 6).

### 4.1 Hoje (aluno e quem treina sozinho) — R4

**Decisão:**
- o seletor de treino **sai do campo** e vira um trilho giz acima dele (DF 6). Dentro do campo, as plaquinhas de outra cor quase sumiam: vermelho sobre azul 1,31:1, verde sobre vermelho 1,09:1 (MEDIDO pela crítica);
- um campo do treino com **um botão só**;
- abaixo, linhas de 56 px (comida, recado do personal);
- depois, a semana.

A página cai de ~1.730 px em 10 blocos (MEDIDO) para ~1.300 px (ESTIMADO: os ~1.250 de `sessao-hoje.md` mais o trilho). É o que o PDF pede ("uma ação grande, sem seis cards iguais"), e foi medido que hoje "Continuar" (322×44, y 352) e "Começar B" (358×56, y 639) aparecem juntos.

```
┌──────────────────────────────────────────────┐
│ ▣ Shape Real                          [beta] │ moldura borracha 56; selo cromo (R1b)
├──────────────────────────────────────────────┤
│ BOA TARDE, BEATRIZ.                          │ placa-secao 24, iron sobre giz
│ Sex, 11/12 · semana: 1 de 3                  │ meta 13, aço
│ TREINO DE HOJE   [A°]  [B°]  [C°]            │ TrilhoDoTreino: coluna 12 + plaquinhas 44
│                        ╰══╯                  │ com furo, vão 8; ativa com anel iron 2 px
│╔════════════════════════════════════════════╗│
│║ TREINO B                            ┌────┐ ║│ placa-campo 36, branco 100% (6,81:1)
│║ COSTAS E BÍCEPS                     │ B  │ ║│ molde = letra, em tom molde-20
│║ 8 exercícios · cerca de 55 min      └────┘ ║│ corpo 15, branco 100%
│║ ┌────────────────────────────────────────┐ ║│
│║ │          Começar treino B         (56) │ ║│ papel, tinta iron; único primário
│║ └────────────────────────────────────────┘ ║│
│╚════════════════════════════════════════════╝│ campo azul ~260 px
│ ┌12:30┐ Almoço · ver o plano              ›  │ LinhaDaComida (56): navega para a Dieta
│ ┌ CD ┐ Recado de Camila (10/12)              │ Linha (56): abre folha de baixo, sem chevron
│ ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ │ régua iron 2
│ SUA SEMANA                    ║▌▯▯ ═══════   │ placa-secao 24 + barra 44×132
│ 1 de 3 treinos                               │ meta 13 (a barra nunca sem o texto)
│ Recordes recentes                            │ vagas da barra em #676e78 (fundo giz)
│ [troféu] Supino reto       50 kg × 6 · 04/12 │ linha de ficha: valor à direita, tabular
├──────────────────────────────────────────────┤
│  (Hoje)  Treinos  Evolução  Dieta   Conta    │ menu 72; pílula giz, ícone iron (R1b)
└──────────────────────────────────────────────┘
```

Tamanhos de Big Shoulders na tela: 24 (saudação, seção e letras do trilho), 36 e a letra moldada (3).

**Treino C:** o campo é amarelo com tinta iron e a letra "C" moldada em tom molde-15. Nada borracha dentro do campo. Entre a moldura borracha e o campo ficam a saudação e o trilho, em giz, bem mais que os 16 px da regra (3.6 n.º 3).

**Estados do campo** (`CampoDoTreino` ganha `estado`):

| Estado | Campo | Texto exato | Ação |
|---|---|---|---|
| `comecar` | cor do treino do dia | "TREINO B" / "COSTAS E BÍCEPS" / "8 exercícios · cerca de 55 min" | "Começar treino B" (56) |
| `continuar` | cor do treino | sobrelinha `coluna` 12 "EM ANDAMENTO", título "TREINO B" (DF 13) / "1 de 25 séries · começou às 10:42 · ainda não está no histórico" | "Continuar treino B" (56). Abaixo, links de 44 com 8 px de folga: "Salvar no histórico" (só com série feita; R0) e "Descartar e escolher outro treino" (abre confirmação) |
| `feito` | **iron** (Cor que Não Julga) | sobrelinha "PAGO HOJE", título "TREINO B" / "13 de 25 séries · 52 min · 1 recorde" (a palavra da capa; DF 26) | "Enviar para a Camila" (WhatsApp, 56) se não enviou; "Ver no histórico" (link) se já enviou |
| `semana-batida` | iron | sobrelinha "META DA SEMANA BATIDA", título "3 DE 3 TREINOS" / "Hoje pode ser descanso." (mesmo padrão da DF 13; a conferir na maquete) | "Treinar mesmo assim" (secundário, 56) |
| `sem-ficha` | cromo (treino livre) | "SEM FICHA AINDA" / "Peça o link à sua personal ou monte um treino livre." | "Montar treino livre" (56) |
| primeira abertura | qualquer | faixa iron de 40 px acima do trilho: "Preparando para funcionar sem internet…" e depois "Pronto para treinar sem internet" (2 s) | — |
| carregando | esqueleto com a altura do trilho e do campo | — | — |
| erro de leitura | folha de erro | "Não consegui abrir seus treinos. Eles continuam salvos neste celular." | "Tentar de novo" (44) |
| offline | igual | `SinalOffline` no cabeçalho | — |
| domingo 12:00 a terça | — | linha a mais: "Fechar a semana com a Camila · 2 de 3 treinos" (R10, **[DIA 14]**) | abre folha de baixo |

**Código:**
- `src/app/(painel)/hoje/page.tsx`:
  - l. 255: aviso de treino em andamento vira o estado `continuar`;
  - l. 621–646: números passam a `NumeroGrande`;
  - l. 683–704: o Panel "Dieta" vira `LinhaDaComida` (o link "Abrir dieta" em `text-plate-blue-ink`, l. 684, sai; MEDIDO pela crítica).
- `CampoDoTreino` e `TrilhoDoTreino` em `src/components/treino-visual.tsx`.
- `LinhaDaComida` em `src/components/views/diet-hoje.tsx` (novo; lê só o plano e o dia, sem importar `foods.ts`).
- Testes a atualizar: `hoje-tela.r3` (o card feito sem `h-14`), `hoje-ordem.b3` e `hoje.r4`.

### 4.2 Sessão — R4 (congelada durante os 14 dias do piloto)

**Decisão:**
- cabeçalho claro com a faixa de exercícios;
- exercício aberto de ponta a ponta;
- **linha de 64 px** com a coluna "Última" em duas linhas;
- valores em Archivo tabular de 20 px;
- ✓ de 56×56;
- **faixa de ajuste sem teclado**: o toque na célula abre a faixa, e o teclado só aparece em "Digitar" (DF 7);
- barra de carga compacta acima da tabela, **nas cores das anilhas e com o número em cada uma** (só barra olímpica; DF 27);
- **descanso em faixa de 96 px na cor do treino**;
- rodapé com "Finalizar" secundário e o botão da vez, com a série escrita na linha de cima.

```
┌──────────────────────────────────────────────┐
│ ‹  [B] TREINO B · COSTAS          0:42   ⋯   │ cabeçalho papel 56: ‹ 44, plaquinha 44, placa-folha 22,
│ [1✓][2✓][3●][4 ][5 ][6 ][7 ][8 ]             │ relógio NumeroPlaca 22 · faixa de exercícios 52:
│ Sem internet · tudo salvo neste celular      │ ladrilhos 44, vão 8 · SinalOffline 20
├──────────────────────────────────────────────┤
│ [3] PUXADA FRONTAL                           │ placa-folha 22
│ Polia · carga total                          │ meta 13 (halter: "Halteres · carga por halter")
│ Última vez (04/12): 50 kg × 6, 6, 5          │ meta 13, aço
│ Subir para 52,5 kg: fechou 3×6 na última.    │ corpo 15, iron (sugestão que já existe)
│  ══╣15╟2,5╢════╟2,5╢15╠══  15 + 2,5 por lado │ BarbellView 160×40: cores de competição,
│                                              │ número em cada anilha (só olímpica; some na W)
│  #  ÚLTIMA  CARGA (KG)   REPS       FEITO    │ coluna 12, aço
│ ┌──┬──────┬──────────┬─────────┬────────┐    │ grade a 360: 20|52|96|80|56, vão 6
│ │1 │  50  │   52,5   │    6    │ [ ✓ ]  │ 64 │ feito: Archivo 800 20 iron; ✓ 56 iron cheio
│ │  │  × 6 │          │         │        │    │ "Última" em duas linhas (13 px)
│ │2 │  50  │  (52,5)  │   (6)   │ [   ]  │ 64 │ meta: Archivo 600 20 em #676e78 (5,15:1)
│ │  │  × 6 │          │         │        │    │
│ │ −5  │ −2,5 │ +2,5 │ +5  │  Digitar    │ 56 │ FaixaDeAjuste: tocou na carga da série 2;
│ │3 │  50  │  (52,5)  │   (6)   │ [   ]  │ 64 │ sem teclado
│ │  │  × 5 │          │         │        │    │
│ └──┴──────┴──────────┴─────────┴────────┘    │
│ + Série (44)        Trocar só hoje (44)      │ secundárias 44, vão de 8 ou mais
├──────────────────────────────────────────────┤
│ DESCANSO · PRÓXIMA: SÉRIE 2 DE 3             │ FaixaDoDescanso 96, campo azul, branco 100%
│ 1:24          [ −15 ] [ +15 ] [ Pular ]      │ NumeroPlaca 56 (placa-l); botões 56, 56, 72
├──────────────────────────────────────────────┤
│ Série 2 de 3 · Puxada frontal                │ rodapé ~92: meta 13 na linha de cima
│ [Finalizar]  [      Feita · 52,5 × 6      ]  │ secundário 104×56 + BotaoDaVez 56
└──────────────────────────────────────────────┘
```

**Regras da linha:**
- **toque na célula de carga ou reps:** abre a `FaixaDeAjuste` logo abaixo da linha, **sem teclado**. Carga: "−5 · −2,5 · +2,5 · +5 · Digitar"; halter: "−2 · −1 · +1 · +2 · Digitar"; reps: "−1 · +1 · Digitar". Cada toque muda o valor na hora; tocar fora fecha a faixa;
- **"Digitar":** a faixa some, o campo ganha foco e o teclado numérico abre (`inputMode="decimal"` na carga, `"numeric"` nas reps). O rolar nativo põe o campo acima do teclado; como não há nada abaixo dele para mostrar, não depende de `visualViewport` nem de `innerHeight` (o motivo da DF 7: uma faixa abaixo de um campo em foco tende a cair atrás do teclado, DE MEMÓRIA e HIPÓTESE da frente sessao-hoje);
- **com foco num campo:** o rodapé e a faixa do descanso recolhem em 160 ms, e o relógio do descanso vai para o cabeçalho (no lugar do relógio do treino, com a palavra "Descanso" em `meta`). Ao sair do campo, voltam;
- **teclado físico:** setas ↑/↓ no campo (±2,5 na carga, ±1 nas reps), anunciadas em `aria-describedby`. A faixa só aparece com `pointer: coarse`; sem ela, o Tab não ganha 5 paradas por célula (DF 17);
- os −/+ de hoje ficam só com `pointer: fine` (mouse; hoje são 32×46 no celular, MEDIDO);
- a carga editada propaga só para as séries seguintes que tinham a mesma carga (`propagarCarga`, R0);
- o ✓ assume a meta;
- o botão da vez marca a próxima série com os valores escritos nele;
- o `useKeepFocusedRowVisible` (`lib/hooks.ts:99–146`, MEDIDO pela crítica) continua como rede de segurança no Android; no iPhone, o caminho que vale é o do "Digitar".

**Faixa do descanso:**

| Fase | Fundo e tinta | Linha 1 (`coluna` 12) | Linha 2 |
|---|---|---|---|
| correndo | cor do treino; branco 100% em A, B e D; iron em C, E e F; E e F com filete iron de 2 px em cima | "DESCANSO · PRÓXIMA: SÉRIE 2 DE 3" | relógio `NumeroPlaca` 56 px · "−15" · "+15" · "Pular" (56) |
| ajuste de ±15 s | idem | idem | o relógio anda do valor anterior em 240 ms; com reduced-motion, salta |
| recolhida (campo em foco) | some em 160 ms | — | o cabeçalho mostra "Descanso 1:24" no lugar do relógio do treino |
| fim | **iron, tinta giz** (16,27:1) | "DESCANSO ACABOU" | "BORA: SÉRIE 2." em `placa-secao` 24 + "+0:12" (`NumeroPlaca` 24) + "Fechar" (56). Vibra `[180,80,180]` onde há vibração (existe); o bipe segue a regra dos 5 s (existe), com `audioSession` em "playback" onde existir. O botão da vez pulsa uma vez (escala 1,04, 300 ms; sem pulso com reduced-motion) |
| fim com a faixa recolhida | o cabeçalho vira iron com tinta giz | — | "BORA: SÉRIE 2." no cabeçalho até um toque |
| última série feita | iron | "ÚLTIMA SÉRIE FEITA" | o botão da vez vira "Finalizar treino B" |
| recorde | borracha (4.3) | — | — |

**Caminho do iPhone (DF 15):** o aviso confiável é o que se vê: a faixa iron com "BORA: SÉRIE 2." e, com a faixa recolhida, o relógio e o "BORA" no cabeçalho. Vibração e bipe ajudam onde funcionam, e nenhum texto do app promete vibração.

Ao abrir a faixa do descanso, a linha recém-marcada rola para ficar visível acima dela (`scroll-padding-bottom` de ~204 px: faixa de 96 + rodapé de ~92 + 16, ESTIMADO). Acessibilidade:
- o relógio leva `role="timer"` com `aria-live="off"`;
- no fim, `aria-live="polite"` anuncia "Descanso acabou. Série 2 de 3.".

O campo do descanso de tela inteira **não entra**. Fica como ideia para testar depois de centenas de sessões (sem A/B no piloto; DF 25 e hipótese 2).

**Estados:**
- carregando: esqueleto do exercício;
- retomado: toast "Treino retomado. Nada se perdeu.";
- conflito de rascunho: tela da R0;
- offline: `SinalOffline` fixo;
- rascunho não coube: o aviso `textoRascunhoNaoCoube` acima da faixa;
- exercício trocado: rastro na linha do título, "Remada baixa · no lugar de Remada curvada · **Desfazer**" (44);
- troca depois da 1ª série: "Trocar as séries que faltam" (hoje bloqueado, MEDIDO);
- peso corporal: coluna Carga com "—" em texto apagado, sem faixa de ajuste;
- halter: "carga por halter" na linha de meta do exercício (DF 13); o cabeçalho da coluna fica "CARGA (KG)";
- sem descanso na ficha: a faixa não aparece;
- dor: a folha "Senti dor" que já existe. Com dor marcada, não há comemoração de recorde.

**Código:**
- `src/app/(painel)/sessao/page.tsx`:
  - `ExerciseBlock` ~l. 1412;
  - `NumberCell` l. 1685–1686, de `h-12` para `h-14`, dentro da linha de 64;
  - barra l. 1372;
  - relógio l. 955;
  - descanso l. 1061;
  - bipe e vibração l. 363–411 (MEDIDO pela crítica), com a vibração do recorde (l. 561) saindo.
- Novos em `src/components/sessao/`: `faixa-de-exercicios.tsx`, `faixa-de-ajuste.tsx`, `botao-da-vez.tsx`, `faixa-do-descanso.tsx`.
- `src/lib/domain/session-flow.ts`: `botaoDaVez()`, `deveComemorar()`, `seloDoTreino()`.
- `src/lib/domain/rest.ts`: `proximaSerie()`.
- `numero.tsx`, `pwa.tsx`, `lib/hooks.ts`.
- Testes a atualizar (mapa de `sessao-hoje.md`): `sessao-academia.b3`, `sessao.r4`, `correcao-revisao.r3`, `color-usage`, `grafo.b1`, `brand.u7b`.

### 4.3 Momentos de pico (dentro do treino) — R5

| Momento | Desenho | Coreografia | Frequência e teto |
|---|---|---|---|
| Série feita | ✓ vira quadrado iron com `animate-stamp`; o ladrilho do exercício conta; vibração de 30 ms (existe) | 260 ms, `--ease-assenta` | ~25 por treino; 260 ms |
| Descanso | faixa de 4.2 | entra em 300 ms (`translateY(100%)` → 0); com reduced-motion, só opacidade em 120 ms | ~20 por treino |
| Recorde ao vivo | a faixa vira **borracha**, abaixo; **sem vibração** (DF 15) | ≤1.200 ms | raro |
| Semana fechada | na capa (4.4), presilha trava | +400 ms além da capa | 1 por semana |

**Recorde ao vivo** (`momentos.md` b, ajustado):

```
┌──────────────────────────────────────────────┐ faixa 96, borracha
│ [troféu] RECORDE · PUXADA FRONTAL      1:24  │ coluna 12 giz; relógio NumeroPlaca 22 giz 70%
│ 50 × 6   52,5 KG × 6                         │ 50 × 6 em lápis riscado (5,33:1 na borracha);
└──────────────────────────────────────────────┘ 52,5 em NumeroPlaca 40, anda de 50 a 52,5
```

A faixa de recorde **troca** a faixa do descanso (não fica dentro de campo amarelo), então vale borracha também no treino C.

- **Coreografia:**
  - 0 ms: o conteúdo da faixa troca em 200 ms;
  - 120 ms: risco sobre a marca antiga (180 ms, `--ease-trava`);
  - 300 ms: o número anda de 50 para 52,5 (460 ms);
  - 760 ms: o troféu carimba (260 ms);
  - fim em 1.020 ms.
- **Depois:** a faixa fica 3 s (ou até um toque) e volta ao descanso em 200 ms. No bloco do exercício fica o chip de 44 px "Recorde · 52,5 kg × 6" (`RecordMark`). Hoje a linha de recorde dura 2,5 s e some (MEDIDO, `RECORD_LINE_MS`).
- **Guarda:** `deveComemorar(log)` devolve falso com dor marcada. Hoje `celebrateRecord` (~l. 544) não confere `log.pain` (MEDIDO). Com dor, o recorde fica salvo e aparece no histórico, sem comemoração.
- **Evento:** `pr_achieved` já existe com `count` e `live` (MEDIDO, `analytics-props.ts`); ganha a chave `tipo` ("carga" ou "reps"; sem valor), que entra na allowlist.

### 4.4 Fim do treino e cartão — R5 (capa) e R6 (cartão)

**Antes da capa, como hoje:** a folha de finalizar continua com o seletor "Como foi o treino?" (escala de 1 a 5 que já existe, `sessao/page.tsx` ~l. 2034). Assim ele vai junto no envio ao personal (DF 6).

**Capa** (`capa-do-treino.tsx`, novo): **quatro superfícies** (DF 6): o campo inteiro na cor do treino, o carimbo, o piso da semana e a barra fixa de envio. A faixa de recorde aparece **só quando houve recorde**.

```
╔══════════════════════════════════════════════╗ campo azul, tela inteira
║  ┌═════════════════════╗           ┌────┐    ║
║  ║ TREINO B            ║  −6°      │ B  │    ║ Carimbo: placa-campo 36 / placa-xl 88,
║  ║ PAGO                ║           └────┘    ║ borda dupla branca (azul); molde = letra
║  ╚═════════════════════╝                     ║
║  52          13 de 25        6.330           ║ NumeroGrande M (36), branco 100%;
║  min         séries          kg              ║ legenda meta 13
║  +410 kg desde o último treino B (04/12)     ║ corpo 15, branco 100%
║ ┌ piso da semana, borracha ──────────────────┐║ (no C: giz com tinta iron e contorno)
║ │ ║▌▌▯ ═══════  SEMANA: 2 DE 3             │║ barra 64 + placa-secao 24 giz
║ └────────────────────────────────────────────┘║
║ ┌ faixa de recorde, borracha (só com recorde)┐║ (no C: giz com tinta iron)
║ │ [troféu] Puxada frontal     52,5 kg × 6    │║ Archivo 700 15, valor à direita
║ └────────────────────────────────────────────┘║
╚══════════════════════════════════════════════╝
┌ barra fixa papel, 136 ───────────────────────┐
│ [ (msg) Enviar para a Camila no WhatsApp (56)]│ --color-whatsapp, a palavra escrita
│ [ Compartilhar imagem (56) ]  Concluir sem enviar (44) │ "Compartilhar" só depois da R6
└──────────────────────────────────────────────┘
```

- **Tinta e tamanhos:** no campo, a tinta segue 3.5 (borda do carimbo branca em A, B e D; iron em C, E e F). Tamanhos de Big Shoulders: 88, 36 e 24.
- **Treino C:** campo amarelo, tinta iron, carimbo com borda iron, letra "C" moldada em molde-15; piso da semana e faixa de recorde em giz com tinta iron e contorno de 1 px `--color-contorno-clara` (DF 1). Nenhum preto encostado no amarelo.
- **Carimbo** (`seloDoTreino()`, DF 26):
  - linha de cima: "TREINO B" (ou a letra do dia) ou "TREINO LIVRE" no treino sem ficha (campo cromo);
  - palavra grande: **sempre "PAGO"**, para todo treino finalizado, inteiro ou parcial;
  - as séries ficam **fora** do carimbo, no mesmo formato para todos: "13 de 25" séries ou "25 de 25" séries;
  - sai o "REGISTRADO" (não cabia e julgava). Se a hipótese 1 falhar (ler "PAGO" como pagamento), o substituto é "FEITO";
  - sem variante por personal.
- **Volume:** é secundário e anda do último treino da mesma letra (nunca do zero; sem anterior, nasce pronto). **Sem "= 253 anilhas".**
- **Coreografia** (`momentos.md` c):
  - `campo-sobe` 0–420 ms (clip-path);
  - molde (a letra) 420–720 ms;
  - carimbo 260–780 ms com vibração `[120]` onde há vibração;
  - anilha nova na semana 780 ms;
  - números 900 ms;
  - recorde 1.100 ms (só se houver);
  - fim em 1.400 ms.
  - Semana fechada: presilha trava em +1.300 ms (360 ms, `--ease-trava`, vibração `[15,30,15]`) e "SEMANA FECHADA · 3 DE 3".
  - Com reduced-motion: tudo no estado final.
- **Primeira semana fechada:** **uma linha na própria capa**, abaixo do piso: "Primeira semana fechada. Próximo treino: segunda, treino A." Sem folha por cima (DF 6).
- **Marcos de 4, 8 e 12 semanas:** a linha "4 semanas seguidas" no mesmo lugar. Sem medalha.
- **Estados:**
  - enviando: "Abrindo o WhatsApp…";
  - depois do toque, o carimbo "ENVIO INICIADO · 09:14" (nunca "Entregue");
  - sem personal: o botão do WhatsApp sai e "Compartilhar imagem" vira o primário (ou "Concluir", antes da R6);
  - offline: o envio monta o link e o WhatsApp abre quando houver rede; o texto diz "Sem internet: o treino está salvo neste celular.";
  - erro de cota: `TEXTO_COTA_LOCAL`, nada apagado.

**Cartão** (`src/lib/cartao-treino.ts`, novo, puro + canvas; `src/app/(painel)/sessao/compartilhar-treino.tsx`, novo):
- **Formatos:** 1080×1920 (9:16) e **1080×1350 (4:5)**. O 1:1 e a versão transparente ficam para depois.
- **Composição:**
  - campo na cor do treino;
  - **letra de 280 px em `tinta`, sem número moldado** (DF 2);
  - carimbo "TREINO B / PAGO";
  - "TREINO B · COSTAS E BÍCEPS" (88) e "11 DEZ 2026" (40);
  - três números (160): "52 MIN", "13 DE 25 SÉRIES" e, só com cargas ligadas, "6,3 T" (os mesmos números da capa);
  - recorde numa faixa borracha (giz com tinta iron no treino C; sem carga se as cargas estiverem desligadas: "Recorde na puxada frontal");
  - linha "Ficha de Camila Duarte", **só se a personal ligou "Meu nome no cartão dos alunos"** (DF 22);
  - "Shape Real" (40).
- **Áreas seguras:**
  - 9:16: margem de ~250 px em cima e embaixo para a interface dos stories (DE MEMÓRIA, conferir);
  - 4:5: tudo o que importa dentro da **área central 3:4** (~1012×1350), porque desde 2025 a grade do perfil corta em 3:4 (fontes divergem, crítica f7).
- **Opções** (folha de baixo):
  - "Mostrar cargas", **desligado** por padrão;
  - "Mostrar o nome da personal": **só existe se a personal ligou a chave na assinatura dela**. Aí aparece para o aluno ligada, e ele desliga em 1 toque;
  - formato "Stories | Feed".
- **Nunca vai para o cartão:** nome do aluno, peso, medidas, fotos, dieta, dor, anotações, URL. `conteudoDoCartao` tem teste de privacidade.
- **Fluxo:** `canShare({files})` → `share`; senão, baixar `treino-b-2026-12-11.png`; senão, copiar; senão, abrir em aba nova. `share-file.ts` é extraído de `transfer-client.ts` ~127–150.
- **Tempo:** o desenho leva 5–21 ms, mas o PNG leva **84–88 ms com CPU 4×** no Chromium (MEDIDO, `momentos.md:51` e 833). A imagem é gerada quando a capa abre, em `requestIdleCallback`, com a reserva que o código já usa em `pwa.tsx:133–134` (o Safari não tem `requestIdleCallback`, MEDIDO). Meta: PNG pronto em até 150 ms com CPU 4×; num Android de entrada de verdade é HIPÓTESE até o teste em aparelho.
- **Estados:** "Preparando imagem…", "Não deu para criar a imagem agora. Tente de novo." e silêncio no `AbortError`.
- **Eventos (novos, entram na allowlist):** `treino_card_opened`, `treino_card_shared {formato}`.

### 4.5 /abrir (a ficha chegando) — R2a no pré-piloto, R2b depois

**Decisão:**
- faixa de assinatura do personal em borracha (68 px);
- h1 em iron sobre giz (40 px; **32 px nos estados longos**, DF 13);
- a **barra carregada com uma anilha por treino** como herói;
- **a linha de autorização, em `rotulo` 14 iron, logo acima do botão, em todo estado que grava** (DF 18);
- botão iron de 56 px.

Rejeito o campo vermelho (ele diz "treino A" para a ficha inteira, e vermelho lê alerta) e o h1 amarelo sobre borracha (regra 3.6 n.º 5).

**A linha de autorização já existe hoje** (`abrir/page.tsx:198–202`, mostrada nas l. 365 e 407; MEDIDO). O comentário da l. 170 explica: o toque no botão, com o texto logo acima, registra a autorização de dados de saúde (LGPD art. 11; HIPÓTESE jurídica, mas é a linha que o app escolheu). O redesenho **não pode perdê-la**. Os textos continuam os de hoje:
- "Ao salvar, você autoriza guardar neste celular seus dados de treino e saúde enviados por {personal}.";
- "Ao atualizar, …" quando a ficha substitui outra;
- "Ao atualizar ou criar o perfil, você autoriza guardar neste celular os dados de treino e saúde deste link, enviados por {personal}." nas telas de escolha.

```
┌──────────────────────────────────────────────┐
│ CAMILA DUARTE                                │ PlacaDoPersonal, borracha 68:
│ CREF 000000-G/SP                             │ placa-folha 22 giz / coluna 12 giz 70% (8,30:1)
├──────────────────────────────────────────────┤ leitura de tela: "CREF informado por Camila Duarte"
│ BEATRIZ,                                     │ placa-titulo 40, iron. É o LCP: não anima
│ SUA FICHA CHEGOU.                            │
│ ┌ folha 128 ─────────────────────────────────┐│
│ │ ════╣ A ║ B ║ C ╠══════════════            ││ FichaCarregada: anilhas 40×96, letra 28 molde;
│ └────────────────────────────────────────────┘│ C com contorno-clara
│ Full Body · Hipertrofia · 3 treinos: A, B e C│ corpo 15 aço, final em 700 iron
│ Ao salvar, você autoriza guardar neste       │ rotulo 14 iron, logo acima do botão
│ celular seus dados de treino e saúde         │ (3 linhas a 360)
│ enviados por Camila Duarte.                  │
│ ┌────────────────────────────────────────────┐│
│ │          Salvar no meu celular        (56) ││ iron cheio
│ └────────────────────────────────────────────┘│ borda inferior ≈ y 476 a 360 (ESTIMADO)
│ Sem cadastro. Fica tudo neste celular.       │ meta 13 aço
│ ┌ Recado de Camila (10/12) ──────────────────┐│ folha
│ │ "Começa leve na segunda, depois a gente    ││
│ │  sobe."                                    ││
└──────────────────────────────────────────────┘
```

**Altura do botão (ESTIMADO pela soma):** placa 68 + 16 + h1 em 2 linhas (~78) + 16 + barra 128 + 12 + linha do programa 22 + 12 + autorização em 3 linhas (~60) + 8 + botão 56 ≈ **y 476** a 360 px. Nos estados longos, o h1 de 32 px cabe em 2 linhas (o texto mede 287 px a 32, contra 359 a 40; ESTIMADO pela proporção da medida da crítica). No iPhone com o cartão em linha (estado 9), a soma passa de y ~590 (ESTIMADO): tem de ser medido.

**Coreografia:**
- esqueleto que reserva os 128 px da barra (sem CLS);
- anilhas entram aos 120, 210 e 300 ms (520 ms cada);
- nenhuma vibração;
- com reduced-motion, as anilhas já estão na barra;
- ao salvar, o botão vira "Começar treino A" (56).

**Os 9 estados** (assinatura da ficha por `program-signature.ts`):

| # | Estado | h1 | Linha | Autorização acima do botão? | Ação |
|---|---|---|---|---|---|
| 1 | primeira chegada | "BEATRIZ, / SUA FICHA CHEGOU." (40) | programa | sim ("Ao salvar…") | "Salvar no meu celular" |
| 2 | reaberta, igual | "BEATRIZ, / SUA FICHA JÁ ESTÁ AQUI." (32) | "Nada mudou desde 11/12." | não (não grava nada) | "Começar treino B" (o próximo). Hoje mostra "SUA FICHA CHEGOU" falso (MEDIDO) |
| 3 | ficha nova | "BEATRIZ, / SUA FICHA NOVA CHEGOU." (32) | "Substitui a ficha de 02/11. Seu histórico fica." | sim ("Ao atualizar…") | "Atualizar minha ficha" |
| 4 | link sem nome | "SUA FICHA / CHEGOU." (40) | programa | sim | "Salvar no meu celular" |
| 5 | com plano da nutricionista **[SIM DO DONO]** | igual ao 1 ou 3 | + "Vai junto: plano alimentar de Ana Souza (nutricionista), registrado por Camila." | sim | igual |
| 6 | link cortado | "ESTE LINK CHEGOU INCOMPLETO." (32) | "Peça à Camila para mandar de novo, ou cole o link inteiro." | não | "Colar link" (44) |
| 7 | sem espaço | igual | `TEXTO_COTA_LOCAL` | sim | "Tentar de novo" (56) |
| 8 | offline | igual (o hash basta) | — | sim | igual |
| 9 | **iPhone no Safari** (DF 10) | igual | o `ColarNoAppCard` ("Usa o Shape Real pela tela de início?") **em linha, sem fundo azul**, entre o h1 e a barra. Hoje ele existe (`abrir/page.tsx:264`, `colar-link.tsx:176–200`, MEDIDO), porque o app instalado não enxerga os dados do Safari | sim | igual |

**Prévia no WhatsApp (DF 9):** é por rota e sem nome, porque o hash não chega ao servidor (MEDIDO, `personal.md`). Hoje `/abrir` e `/receber` não têm prévia própria (MEDIDO). O `ImageResponse` do Next 16 só lê `ttf`, `otf` e `woff` (MEDIDO pela crítica na documentação do repositório), e o app só tem `.woff2`. Por isso as prévias são **arquivos estáticos**, como a raiz já faz (`src/app/opengraph-image.png`):
- `src/app/abrir/opengraph-image.png` + `opengraph-image.alt.txt` (1200×630): fundo giz com a barra carregada A, B e C; "SUA FICHA DE TREINO CHEGOU"; "Abra no celular. Sem cadastro.";
- `src/app/receber/opengraph-image.png` + `.alt.txt`: "TREINO REGISTRADO PELO ALUNO" e "Abra para registrar no seu painel.".
São desenhados uma vez a partir da maquete, com as fontes, e entram no repositório. Não dependem de servidor nem de fonte.

**O que vai no pré-piloto (R2a, "/abrir mínimo") e o que vem depois (R2b):**
- **R2a, no layout de hoje:** o teste de render que garante a autorização logo acima do botão em todo estado que grava; o estado "JÁ ESTÁ AQUI" pela assinatura da ficha; as duas prévias PNG.
- **R2b, depois do dia 14 (seção 6):** a `PlacaDoPersonal`, a `FichaCarregada`, os 9 estados no desenho novo e o h1 de 32.

**Código:** `src/app/abrir/page.tsx`, `FichaCarregada` (`treino-visual.tsx`), `PlacaDoPersonal` (`assinatura.tsx`). O evento novo `ficha_link_shown` vai ao mostrar; hoje `ficha_link_opened` só dispara ao salvar (MEDIDO). O evento `link_dead_end_shown` (existe) já cobre o link cortado.

### 4.6 Painel do personal, `/receber` e página do aluno — R3a no pré-piloto, R3b depois

**Decisão:**
- **`/receber` é onde o personal responde** (DF 8). No modo local, o treino só entra no painel depois que o personal toca no link no WhatsApp (ou cola) e registra em `/receber`; o próprio `attention.ts:7–9` diz isso (MEDIDO). É ali que ele está quando o treino chega;
- `/alunos` abre em **"PARA HOJE"**, um `SecaoCabecalho` (régua iron 2 px + Big Shoulders 24) com uma folha papel. **Sem campo azul**: o azul fica para o treino B (DF 3);
- **só a 1ª pendência tem o botão cheio** do WhatsApp (56). As outras são `Linha` de 64 px com uma ação de 44;
- logo abaixo, a turma em linhas de 72 px com a semana em letras;
- no `/testar`, o painel vem primeiro. Hoje o primeiro aluno está a 1.544 px no `/testar` e a ~15 px visíveis em `/alunos` a 360 (MEDIDO).

**`/receber`** (`src/app/receber/page.tsx`):
- o conteúdo vem no topo: treino inteiro, cargas, "Como foi", trocas, dor e "+410 kg desde o último B";
- o treino aparece com o mesmo carimbo da capa, "TREINO B · PAGO", e as séries ao lado: "12 de 25 séries (parcial)", pelo texto que já existe em `completudeLinha` (`completude.ts`, MEDIDO). Sem meia anilha: o texto diz a verdade ao personal sem desenho de julgamento;
- antes de registrar, o passo de registrar continua como hoje;
- **depois de registrar (ou se "Já está no seu painel"), o primário é "Responder Beatriz"** (WhatsApp, 56), com o rascunho de fatos (abaixo);
- vários links colados de uma vez (`packedAllFromText`, novo; HIPÓTESE no iPhone).

```
┌──────────────────────────────────────────────┐
│ ▣ Shape Real · Personal              [beta]  │ moldura
├──────────────────────────────────────────────┤
│ ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ │ régua iron 2
│ PARA HOJE · 3                [ Colar link ]  │ SecaoCabecalho: placa-secao 24 + meta; secundário 44
│ ┌ folha papel ───────────────────────────────┐│
│ │ (MA) Marcos Antunes                         ││ 1ª pendência (dor vem primeiro): linha 16
│ │ Marcou dor no treino A de 09/12             ││ meta 13
│ │ [ (msg) Responder Marcos            (56) ]  ││ único botão cheio (--color-whatsapp)
│ │ Já respondi (44) · Dispensar hoje (44)      ││ vão 8
│ │─────────────────────────────────────────────││ pauta
│ │ (BL) Beatriz Lima           [ Responder ]   ││ Linha 64: círculo 40, título, meta;
│ │ Mandou o treino B (feito hoje 08:12)  (44)  ││ ação de 44 à direita
│ │─────────────────────────────────────────────││
│ │ (JP) Juliana Prado          [  Chamar   ]   ││ Linha 64
│ │ Sem notícias há 6 dias                (44)  ││
│ └─────────────────────────────────────────────┘│
│ Treinos que você registrou e ainda não       │ meta 13: o texto honesto da fila (DF 8)
│ respondeu entram aqui.                       │
│ ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ │
│ TURMA · 8 ALUNOS                             │ SecaoCabecalho
│ (BL) Beatriz Lima    [A][B][C]  2 de 3     › │ Linha 72; letras 28; navega para o aluno
│ (MA) Marcos Antunes  [A][B]     1 de 2     › │ vaga em --color-vaga (fundo papel)
│ (JP) Juliana Prado   [A][ ][ ]  sem notícias›│ selo de estado sem fundo
└──────────────────────────────────────────────┘
```

**Fila** (`src/lib/domain/fila.ts`, novo, consome `attention.ts` sem reescrever) — R3b:
- **5 tipos no piloto** (DF 8), nesta ordem: dor, treino registrado sem resposta, sem ficha, sem notícias, ficha vencendo. Quatro deles já existem em `attention.ts:188–190` (`sem_ficha`, `dor_marcada`, `sem_noticias`, `ficha_vencida`, `ficha_vencendo`; MEDIDO); o novo é "treino registrado sem resposta". A ordem de hoje põe "sem ficha" antes de "dor" (R4-12 b); a fila põe dor primeiro, com teste;
- **texto da fila:** "Treinos que você registrou e ainda não respondeu" (não "mandou hoje"), e a hora é a do fim do treino, não a da chegada (crítica b2);
- os outros tipos da versão anterior (treino_ruim, fechamento, questionário, liberação, envio pendente, ficha antiga, troca repetida, backup) ficam para depois do dia 14. Na nuvem, o treino chega sozinho e a fila muda de natureza (`attention.ts` já separa os dois modos; **[DIA 14]**);
- **estado local:** `sr:v1:resposta:{id}` ("Resposta iniciada às 9:12"), validade de 7 dias. O prefixo `sr:v1:` faz a chave sair em "Apagar dados deste aparelho" (`local.ts:557–560` só apaga `sr:v1:*`, `sr:sent:*` e `sr:draft:*`; MEDIDO pela crítica; DF 11);
- **ações:** "Já respondi" e "Dispensar por hoje", com Desfazer por 5 s;
- **vazio:** uma linha na folha: "Tudo em dia. Ninguém precisa de resposta agora.".

**Responder** (`src/lib/domain/resposta.ts`, novo) — R3a:
- abre o WhatsApp com um rascunho por regra fixa: 3 variações por hash, sem emoji, **só fatos e só números que vieram no pacote** (guarda de números no teste);
- exemplo: "Oi, Beatriz! Vi seu treino B de hoje: 25 séries e recorde na puxada frontal, 52,5 kg × 6. Boa!";
- dos textos de `personal.md` §7.5, **saem os que inventam uma ação**: o n.º 5 ("Na próxima, comece pelo {letra}") e o n.º 2 ("Vou ajustar a ficha e te mando"). A próxima ação quem escreve é o personal (DF 25; crítica f9);
- evento novo `coach_reply_opened {tipo, where}`. O `tipo` é uma **enumeração fechada sem categoria de saúde** (DF 21): `treino`, `ausencia`, `ficha`, `fechamento`, `outro`. O `where`: `receber`, `fila` ou `pagina_aluno`. **Responder a uma dor não gera evento**, como o `student_contacted` já faz hoje (a falta do motivo revelaria a dor; `attention.ts:88–103` e `alunos/page.tsx:530–545`, MEDIDO).

**Página do aluno** (`src/components/aluno/aluno-pagina.tsx`) — R7: de 1.931 px com 6 abas em grade 3×2 (MEDIDO) para quatro blocos. **Sem cabeçalho borracha**, para não somar preto.

```
│ ‹ Turma                                       │
│ BEATRIZ LIMA                                  │ placa-numero 32
│ Full Body ABC · 3×/semana · ficha até 15/01   │ meta 13
│ ━━ PRECISA DE VOCÊ · 1 ━━━━━━━━━━━━━━━━━━━━━━ │ some quando zero
│ Mandou o treino B (feito hoje 08:12) [Responder]│ Linha + WhatsApp (44)
│ ━━ SEMANA ━━━━━━━━━━━━━━━━━━━  ║▌▌▯ ═══════   │
│ 2 de 3       4            1                   │ NumeroGrande M 40
│ treinos      semanas      recordes (30 dias)  │
│ ┌ Treinos ┬ Ficha ┬ Dieta ┬ Evolução ┐        │ abas trilho giz 2, ativa iron
│ ┃ [B] Treino B · sex 11/12 · 52 min       ›  │ folha do treino com lombada azul
```

**Relatório do aluno (PDF e WhatsApp)** — R0: as fotos de antes e depois passam a sair **desligadas por padrão**: `report-view.tsx:53` vai de `useState(true)` para `useState(false)` (MEDIDO hoje ligado; DF 24). Quem quer as fotos liga em 1 toque.

**Envio da ficha** (`transfer-share.tsx`) — R2b:
- prévia com a `PlacaDoPersonal` e o "Vai junto";
- "Enviar no WhatsApp" sobe de 44 para 56;
- depois do toque, o carimbo "ENVIO INICIADO · 09:14";
- o texto de estado continua "Confira na conversa com Beatriz se a mensagem saiu.".

### 4.7 Fechamento da semana e boletim de segunda — R10, **[DIA 14]**

**Decisão:** o fechamento é um resumo da semana que o aluno manda por link, como o treino. Aparece no Hoje de domingo 12:00 a terça 23:59. O app junta os fatos; **a próxima ação quem escreve é o personal**. Fotos ficam fora (privadas, no celular do aluno).

**Nenhuma pergunta de saúde nova (DF 19).** A versão anterior perguntava "Sentiu dor ou incômodo? → Onde?". Isso é dado de saúde novo, em texto livre, viajando no link, contra a regra do `personal.md` (§14, risco 6) e as decisões 4 e 5 do `DECISIONS.md` (MEDIDO pela crítica). O fechamento leva **só o que já existe**, calculado; nada para preencher.

```
┌ folha de baixo · FECHAR A SEMANA ─────────────┐ placa-secao 24
│ Vai junto, tirado dos seus treinos:           │ rotulo 14
│ · 2 de 3 treinos · 1 recorde                  │ corpo 15, calculado
│ · Como foi cada treino (o que você marcou)    │ do seletor "Como foi" que já existe
│ · 1 troca: Remada baixa no lugar de Remada …  │
│ · Dor marcada no treino A de 09/12            │ do `pain` das sessões; sem texto novo
│ [ (msg) Enviar no WhatsApp             (56) ] │
│ Você pode escrever o que quiser na própria    │ meta 13: a mensagem do WhatsApp já
│ mensagem antes de mandar.                     │ abre editável
└───────────────────────────────────────────────┘
```

- **Personal:** entra na fila como `fechamento`. O rascunho é factual ("Oi, Beatriz! Recebi seu fechamento: 2 de 3 treinos e 1 recorde.") e termina com o cursor para ele escrever o próximo passo.
- **O app não sugere "mover o de pernas pra sábado"** (o PDF sugere; ver 5).
- **Boletim de segunda** (`src/lib/domain/boletim.ts`, novo; `BoletimDaSemana` em `alunos/page.tsx`): de segunda a quarta, acima da turma, `SecaoCabecalho` "SEMANA DE 07/12" com três `NumeroGrande` M ("5 de 8 fecharam", "2 sem notícias", "3 recordes"). Tocar num número filtra a turma.
- **Pacote:** campo opcional `fechamento` por `extra()` em `transfer.ts`. Links antigos continuam valendo.
- **Por que espera o dia 14:** se a decisão for nuvem, o treino chega sozinho e o fechamento por link pode virar trabalho jogado fora (crítica e1). Também espera a taxa de resposta do piloto (hipótese 11).

### 4.8 Dieta — R0-D **[SIM DO DONO]** e R9 **[DIA 14]**

**Decisão em duas partes.**
1. **No pré-piloto (R0-D), se o dono disser sim:** tirar do personal o editor de cardápio e as metas, e tirar os conselhos com quantidade. O conferidor hoje diz "faltam 115 g de proteína… 18 ovos" comparando uma refeição com o dia (MEDIDO), e a demonstração ensina o personal a montar dieta em gramas, a primeira coisa que ele vê no `/testar` (MEDIDO). **Base legal: HIPÓTESE.** O texto oficial da Lei 8.234/1991 não foi aberto nesta rodada (Planalto e Câmara recusados pela rede); pelo resumo do buscador, o inciso sobre prescrever dietas fala em "dietas para enfermos", e o STF manteve o "privativas" com ressalva das outras profissões (ADI 803; crítica d3). É a linha mais conservadora sem revisor jurídico, e por isso **a interface não cita lei nenhuma** (DF 20).
2. **Depois do dia 14 (R9):** o registro "Comida de hoje".

**Aba Dieta do personal** (`diet-view.tsx`, modo coach), de ~3.500 px para ~1.200 px (ESTIMADO):
- aviso fixo **sem X**, com filete borracha de 3 px: **"Plano alimentar e metas são com o nutricionista. Aqui você registra o plano que ele passou."** (DF 20);
- cartão "Plano do nutricionista":
  - vazio: "Registrar plano do nutricionista" (56) e "Juliana não tem: mandar indicação no WhatsApp" (48);
  - registro com nome obrigatório, CRN opcional sem selo, e a caixa "Este plano foi passado por um nutricionista. Estou só registrando.";
- **um campo livre do personal** (até 800 caracteres), escrito por ele e sob a responsabilidade dele. **As fichas de "Orientações gerais"** (frases de saúde pública do Guia Alimentar, ainda "A CONFERIR") **não entram: [BLOQUEADO 4 E 5]** (DF 19);
- cartão opcional "Antes do treino";
- saem:
  - "Montar cardápio automático", "Gerar com IA" e "Montar outro automático";
  - "Editar metas" e "Gasto diário estimado";
  - o nome "Plano alimentar de {aluno}".
- O que já foi salvo fica só para leitura, com a linha "Montado no app antes de 12/2026. Plano alimentar é do nutricionista.".
- **Quem treina sozinho (sem personal):** o cardápio automático (item P1-6 do `dieta.md`) fica **escondido até revisão**, e isso entra na própria R0-D (DF 20).
- A R0-D reabre a "Decisão 2" da Rodada 4 do `DECISIONS.md` ("cardápio automático fica, como exemplo"; MEDIDO): precisa de entrada nova lá.

**Procedência no aluno (DF 20):** o que o aluno vê diz quem registrou e de onde veio:
- "Registrado por Camila (personal) a partir do plano de Ana Souza (nutricionista), 02/12.";
- número editado depois do registro marca "editado em {data}" ao lado.
Isso troca a linha "Metas da nutricionista Ana Souza…" da versão anterior, que punha o nome dela num número que o personal digitou.

**Tela do aluno, depois da R9** (`out/dieta-mock/png/01-dieta-aluno-390.png`, a atualizar com a procedência):

```
│ DIETA                                     ⋯   │
│┌ placar borracha ────────────────────────────┐│
││ HOJE                         ‹ Sex, 11/12 › ││ placa-secao 24; setas 44
││ 570  de 1.650 kcal                          ││ NumeroPlaca 56 + Archivo, giz 75% (9,38:1)
││ [07:00][10:00][12:30][16:00][20:00]         ││ régua: registrada giz cheio; próxima contorno
││ Proteína 34 de 126 g │ Carbo 68 │ Gord. 18  ││ giz 2 px; por vir giz 45% (4,15:1). SEM
││ Registrado por Camila (personal) a partir   ││ amarelo, SEM barra colorida · meta 13
││ do plano de Ana Souza (nutricionista), 02/12││
│└─────────────────────────────────────────────┘│
│ REFEIÇÕES                                     │ placa-secao 24
│ ┌12:30┐ Almoço · próxima refeição           ⌄ │ cabeçalho 64, borda iron 1,5
│ │ No plano: arroz, feijão, 1 filé …          │ (texto do plano registrado)
│ │ [          Comi o do plano          (56) ] │ iron cheio
│ │ [ Repetir ontem (56) ] [ Favoritas (56) ]  │ contorno iron
│ │ + Alimento (48)      Escrever (48)          │
│ ┌07:00┐ Café da manhã              400 kcal ✓ │ linha de ficha: valor à direita
│ [ + Outra refeição ou lanche           (56) ] │
```

- **Registrar** dá toast iron por 6 s: "Almoço registrado: 500 kcal. Hoje: 1.070 de 1.650 kcal." e "Desfazer" (44).
- **Folha "Adicionar ao almoço":**
  - busca de 48 px em 16 px de fonte;
  - recentes com a última porção e "+" de 44;
  - **porção caseira** em botões de 52 px ("½ 1 1½ 2 3 4") e a conta com vírgula ("1½ concha ≈ 129 g · 98 kcal"): **[BLOQUEADO 4 E 5]**, porque as medidas caseiras (`units[]` em `foods.ts`) são conteúdo de saúde novo que precisa de nutricionista (DF 19). Até lá, só gramas.
- **Hoje:** `LinhaDaComida` de 56 px, "Almoço · registrar" / "Hoje: 570 de 1.650 kcal". Antes da R9: "Almoço às 12:30" / "No plano da nutricionista · ver".
- **Estados** (textos exatos em `dieta.md` §6.4): carregando, vazio ("Nada registrado"), sem plano, erro de leitura, sem espaço, dia anterior (até 7 dias), "Mostrar sem números". Nenhum vermelho nem verde para meta.
- **Correções já, na R0:** vírgula decimal (`diet-view.tsx:1356, 1377, 1406`), "marmita" em dobro, alvos de 36 px para 44.
- **Código:** `diet-view.tsx`, `diet-read.tsx` (sai `COR_MACRO` e a barra), `nutrition.ts:569–615`, `work-style.ts:154`, `demo.ts:216`, `comida.ts` (novo), `diet-hoje.tsx` (novo), `adicionar-alimento.tsx` (novo), `foods.ts` (`units[]`, bloqueado).
- **Evento (R9):** `food_logged` vira um **contador diário** (DF 21): sai uma vez por dia, com a faixa de refeições registradas ("1", "2–3", "4+") e a origem, sem kcal, sem nome de alimento e **sem horário**, para não mapear a hora das refeições.

### 4.9 Histórico e Evolução — R7 e R8

**Histórico** (`history-view.tsx`): cada semana é um `SecaoCabecalho` com a barra da semana de 44×132 à direita e "2 de 3 treinos". Os treinos da semana ficam numa folha só, em `Linha` de 64 px.

```
│ HISTÓRICO                        Exportar     │ placa-titulo 40 · link iron
│ ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ │
│ SEMANA DE 07/12             ║▌▌▯ ════════     │ placa-secao 24; vagas #676e78 no giz
│ 2 de 3 treinos                                │ meta 13
│┌ folha ──────────────────────────────────────┐│
││ [B°] Costas e bíceps       6.330 kg  [troféu] ⌄│ Linha 64; plaquinha 40 com furo;
││      sex, 11/12 · 52 min                    ││ valor à direita, tabular
││─────────────────────────────────────────────││ pauta
││ [A°] Peito, ombros e tríceps  5.910 kg      ⌄ ││ abre no lugar (⌄), sem chevron
│└─────────────────────────────────────────────┘│
```

- O detalhe abre no lugar, como folha do treino com lombada e a tabela de leitura:
  - exercício em Archivo 600 15;
  - séries "55 × 9 · 55 × 9 · 55 × 9" em Archivo 500 tabular, em aço;
  - melhor série em 700 iron com troféu.
- Treino parcial: "13 de 25 séries (parcial)" na linha de meta, o texto que já existe (`completudeLinha`).
- O título da semana deixa de ser `h2.col-head` (MEDIDO, l. 121).
- Vazio: barra vazia, "NENHUM TREINO AINDA", "Quando você finalizar um treino, ele aparece aqui com cada série, carga e repetição." e "Ir para o treino de hoje" (48).

**Evolução** (`evolution-view.tsx`, `charts.tsx`):
- abas em trilho giz 2 e o campo "Exercício";
- uma folha com a **leitura acima do gráfico**:
  - data e "melhor série" em `meta`;
  - "55 KG × 6" em `NumeroGrande` G 56;
  - a barra carregada "15 + 2,5 por lado", nas cores das anilhas e com o número em cada uma (único ponto de cor; cor de carga);
  - "↑ +5 kg desde 19/10, com as mesmas repetições" (Archivo 600 14 iron);
- gráfico em **escada** (`modo: "degrau"`):
  - **sem degradê**;
  - pontos vazios de 8 px e recorde em borracha de 9 px;
  - ponto escolhido sólido;
  - 200 px de altura;
  - Y com até 4 marcas em passos de 2,5;
- peso corporal em iron (hoje é azul, l. 436, MEDIDO);
- a 1RM estimada vira série tracejada, desligada por padrão;
- com um treino só: um degrau e "Com mais um treino deste exercício, a escada aparece aqui.";
- volume semanal em anilhas empilhadas por treino vem depois (P2).

### 4.10 Conta — R7

**Decisão:** é ferramenta, então **zero cor de anilha**. Seções com régua e linhas de ficha de 56 px; as que abrem folha de baixo mostram o valor à direita e não têm chevron. De 4.052 px (MEDIDO) para ~1.600 px (ESTIMADO).

```
│ CONTA                                         │ placa-titulo 40
│ ━━ PERFIL ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ │
│ Nome                                 Beatriz  │ linha de ficha 56: abre folha, sem chevron
│ Dias por semana  [2] [3] [4] [5]              │ chips 44: contorno #676e78 no giz (4,58:1),
│                                               │ ativa iron
│ ━━ SUA ASSINATURA (só personal) ━━━━━━━━━━━━━ │
│ ┌ CAMILA DUARTE · CREF 000000-G/SP ┐ prévia  │ "Assim sua assinatura aparece para os alunos."
│ Meu nome no cartão dos alunos        [ ○  ]  │ chave, DESLIGADA por padrão (DF 22)
│ ━━ APP NO CELULAR ━━━━━━━━━━━━━━━━━━━━━━━━━━━ │
│ Funciona sem internet       protegido         │ status de persist() e da instalação
│ ━━ CÓPIA DE SEGURANÇA ━━━━━━━━━━━━━━━━━━━━━━━ │
│ Última cópia                         02/12 ›  │ navega para a tela de cópia
│ ━━ SEUS DADOS ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ │
│ [ (lixeira) Apagar dados deste aparelho ]     │ danger, com confirmação
```

- **"Meu nome no cartão dos alunos"** (DF 22): desligada até a personal ligar. Ligada, o aluno passa a ver a opção "Mostrar o nome da personal" no cartão (4.4). A chave vai na assinatura, que já viaja na ficha.
- **"Apagar dados deste aparelho"** apaga também as chaves novas, porque todas usam o prefixo `sr:v1:` (`sr:v1:anterior:*`, `sr:v1:resposta:*`), com teste em `conta-apagar` (DF 11).
- **Estados:**
  - armazenamento persistente negado: "O navegador pode apagar os dados se faltar espaço. Faça uma cópia de segurança." e "Fazer cópia agora" (44);
  - cota perto do fim: aviso `warn` com "Abrir cópia de segurança" (o app já avisa a 70% e 90%, MEDIDO).
- **Depois (P2):** "Barra da sua academia" (olímpica 20/15/10 kg; W 10/8/7 kg), que liga a barra W de volta.
- **Código:** `src/app/(painel)/conta/page.tsx`, `preferences.tsx`, `assinatura.tsx`.

---

## 5. Conflitos e decisões

As linhas 1 a 32 são as da versão anterior, atualizadas no lugar onde as decisões finais mudaram algo. As linhas 33 em diante são as decisões novas, tomadas sobre a crítica.

| # | Tema | Posições | Decisão | Por quê |
|---|---|---|---|---|
| 1 | **Formato do descanso** | tela cheia (estudo anterior); campo inteiro recolhível (`momentos`); meio painel `min(56dvh,460px)` (`codigo-aberto`); faixa de 80 px (`sessao-hoje`); faixa de 96 px (`tarefas`) | **Faixa de 96 px na cor do treino**, fixa acima do rodapé, com a próxima série, o relógio de 56 px e 3 botões de 56. **Recolhe quando um campo ganha foco**, e o relógio vai para o cabeçalho (DF 7). O campo inteiro fica como ideia para depois de centenas de sessões, sem A/B no piloto (DF 25) | O descanso acontece ~20 vezes por treino: intensidade pela raridade. Tela cheia custa ~22 toques a mais por treino (ESTIMADO, `tarefas`). Painel e tela cheia cobrem a série recém-feita, a mais corrigida no descanso (HIPÓTESE, `codigo-aberto`). 96 px cabem 2 linhas e alvos de 56 |
| 2 | **Como ajustar carga e reps** | régua presa ao teclado por `visualViewport` (`tarefas` C1); faixa sob a linha com o teclado aberto (versão anterior); faixa acima da linha, ou −/+ até o teste em aparelho (crítica b1) | **Faixa de ajuste sem teclado** (DF 7): o toque abre "−5 · −2,5 · +2,5 · +5 · Digitar" logo abaixo da linha; "Digitar" troca a faixa pelo teclado numérico e o rolar nativo resolve; com foco, rodapé e descanso recolhem; setas ↑/↓ no teclado físico; faixa só com toque | Uma faixa abaixo de um campo em foco tende a cair atrás do teclado (DE MEMÓRIA; HIPÓTESE da frente sessao-hoje). Sem teclado aberto, não há o que esconder; com "Digitar", só o campo precisa aparecer, e é isso que o navegador já faz. Feito só depois de testar em 1 iPhone (Safari e app instalado) e 1 Android com Chrome |
| 3 | **Anterior · Meta · Feito** (PDF) | 3 colunas (PDF); coluna "Última" de 52 px (`sessao-hoje`, `sistema-visual`); sem coluna, com linha acima (`tarefas`, `codigo-aberto`) | **Coluna "Última" de 52 px, em duas linhas** ("102,5" sobre "× 10"), + meta como valor claro dentro da célula + feito em 800 | Sem −/+ no toque, a coluna cabe a 360 (20 · 52 · 96 · 80 · 56, ESTIMADO). Numa linha só, "102,5×10" mede 56,6 px e estoura a partir de 100 kg com decimal (MEDIDO pela crítica); em duas linhas, cabe na linha de 64 |
| 4 | **Fonte do valor** | Big Shoulders 24 (`tarefas`); Archivo 20 tabular (`sessao-hoje`, `sistema-visual`) | **Archivo 700/800, 20 px, tabular** | A Big Shoulders não tem `tnum` (MEDIDO): números em coluna dançam |
| 5 | **Cor do fim do descanso** | `warn-fill` amarelo (hoje); fica na cor do treino; iron | **Iron com tinta giz** | O amarelo colide com o treino C e quebra a Cor que Não Julga (MEDIDO) |
| 6 | **Chegada no /abrir** | campo vermelho A (estudo anterior); campo da cor do 1º treino + placa (`personal`); topo borracha + h1 com 2ª linha amarela + barra carregada (`momentos`) | **Placa do personal em borracha (68 px) + h1 iron sobre giz (32 px nos estados longos) + barra carregada com uma anilha por treino + linha de autorização logo acima do botão. 9 estados** | A ficha é A, B e C, e o campo vermelho diria "A". Título amarelo sobre preto é a assinatura da Smart Fit (regra 3.6). A barra carregada é a imagem própria; o topo inteiro em borracha somaria preto demais. A autorização é a base do consentimento de dados de saúde que o app escolheu (DF 18) |
| 7 | **"Colar link"** | rodapé (`tarefas` C12); botão de 44 no topo (`personal`) | **Topo, secundário, 44 px**, ao lado do título | É o recurso de quando o link não abre. Quando faz falta, faz falta já. Custa só uma linha que já existe |
| 8 | **Amarelo na moldura** | tirar só se o piloto confirmar a Smart Fit (estudo anterior); tirar já (versão anterior); tirar só junto com a primeira superfície que soma (crítica a4) | **Tirar na R1b, no mesmo deploy da primeira superfície que soma cor com significado** (DF 4). A R1a (contraste, `NumeroPlaca`, vagas) sai já | O amarelo na ferramenta quebra o próprio Código dos Treinos (é treino C e também "aba ativa", "beta", "atenção" e "seleção"). Mas tirar a cor antes de pôr qualquer coisa deixaria o app mais apagado por semanas, perto da "página creme" que o dono recusou (ESTIMADO pela crítica) |
| 9 | **Verde do WhatsApp** | manter (`DESIGN.md`); separar (`sistema-visual`) | **Token `--color-whatsapp` agora, mesmo valor**; botão iron com a palavra "WhatsApp" vira HIPÓTESE | Separa o significado sem mudar nada que se vê; o reconhecimento do iron só o piloto responde |
| 10 | **Dieta do personal** **[SIM DO DONO]** | editor de cardápio e metas para o personal (app hoje; `PRODUCT.md:11`; Decisão 2 da Rodada 4); plano do nutricionista + orientações (`dieta`); aviso citando lei (versão anterior) | **Plano do nutricionista registrado + campo livre do personal; aviso fixo sem X e sem citar lei; procedência no aluno ("Registrado por Camila (personal) a partir do plano de Ana Souza (nutricionista), 02/12"); "editado em {data}"; cardápio automático de quem treina sozinho escondido até revisão.** As fichas de orientação ficam **[BLOQUEADO 4 E 5]** (DF 19 e 20). Precisa de entrada no DECISIONS | A demonstração ensina o personal a montar dieta em gramas, a primeira coisa que ele vê no `/testar` (MEDIDO). É a linha mais conservadora sem revisor jurídico (HIPÓTESE jurídica). Citar lei numa tela do comprador afirmaria mais do que o plano sustenta (o texto oficial não foi aberto) |
| 11 | **Diário de comida** | rejeitado em 23/11 ("a 2ª aba ficaria vazia"); reabrir (`dieta`, PDF) | **Reabrir, na R9, depois do dia 14** **[DIA 14]**. Medidas caseiras **[BLOQUEADO 4 E 5]**; só gramas até a revisão | Sem registro não há repetir, favoritos nem linha útil no Hoje. O motivo da rejeição era a falta de registro |
| 12 | **Volume como herói da capa** | "6.330 kg = 253 anilhas" em destaque (estudo anterior); secundário (`momentos`) | **Secundário, andando do último treino da mesma letra; sem a equivalência em anilhas** | Volume grande premia volume vazio. A equivalência é um truque, não uma informação que a pessoa usa |
| 13 | **Formatos do cartão** | 9:16 + 1:1 + transparente (estudo anterior, `momentos`); 9:16 + 4:5 (`codigo-aberto`) | **9:16 e 4:5, com o conteúdo do 4:5 dentro da área segura 3:4**; transparente depois | O 4:5 segue como a recomendação de envio e é a escolha do GymCoach (MEDIDO). Desde 2025 a grade do perfil corta em 3:4 (fontes divergem; crítica f7). A transparente custa uma segunda composição |
| 14 | **Cargas no cartão** | ligadas (`codigo-aberto`); opcionais (`momentos`) | **Desligadas por padrão** | Princípio 5. Quem quer mostrar liga em 1 toque |
| 15 | **Nome da personal no cartão** | nunca (`codigo-aberto`); ligado (`momentos`, versão anterior) | **Desligado até a personal ligar "Meu nome no cartão dos alunos" na assinatura dela** (DF 22). Ligado por ela, o aluno vê a opção e pode desligar | O consentimento passa a ser dela, por desenho, em vez de HIPÓTESE. Continua sendo o canal do produto para quem quiser |
| 16 | **PAGO, REGISTRADO ou FEITO** | variante por personal (`momentos`); "PAGO" a partir de 50% e "REGISTRADO" abaixo (versão anterior); "TREINO B / FEITO" para todos (crítica c1) | **"PAGO" para todo treino finalizado** (DF 26). Linha de cima "TREINO B" ou "TREINO LIVRE"; séries fora do carimbo ("13 de 25 séries"); sai o "REGISTRADO". "FEITO" é o substituto se a hipótese 1 falhar | "Tá pago" é a cultura da academia, cabe no carimbo e não julga treino parcial (Cor que Não Julga). "REGISTRADO" mede 391 px a 88 e não cabe (MEDIDO pela crítica), e diminuir só ele seria julgar |
| 17 | **Barra da semana por aluno na lista** | sim (estudo anterior); semana em letras (`personal`) | **Semana em letras (28 px)** | 20 barras numa lista viram confete e quebram "uma barra por seção". As letras dizem qual treino |
| 18 | **"Treinou" ou "mandou"** | "treinou" (estudo anterior); "mandou" (`personal`) | **"Mandou"**, com a hora do fim do treino escrita como tal ("feito hoje 08:12") | O personal vê o que chegou, não o que aconteceu. A hora é a do fim do treino, não a da chegada (crítica b2). Prometer menos é honesto |
| 19 | **Painel no `/testar` e prévia por rota** | itens 1 e 2 do estudo anterior, sem frente dona; R2 e R3 (versão anterior) | **Os dois entram no pré-piloto:** painel primeiro no `/testar` (R3a) e prévia PNG estática (R2a) | "Testou" é a primeira etapa do funil do piloto (`tester_started`, meta de 6 de 10 no kit, HIPÓTESE). Era o item mais barato e de maior efeito, e estava no fim da R3 (crítica e1) |
| 20 | **Cronômetro fixo** (PDF) | — | **A faixa do descanso é fixa enquanto corre**; o relógio do treino fica no cabeçalho com `NumeroPlaca`. Com um campo em foco, o relógio do descanso toma o lugar dele no cabeçalho | Atende o PDF sem tela nova, e o descanso continua à vista com o teclado aberto |
| 21 | **Dexie e a cota do celular** (PDF) | Dexie (PDF); wrapper próprio de ~100 linhas (`codigo-aberto`) | **Wrapper próprio, na R11** **[DIA 14]**. O portão é o `storage_band` do piloto | O app já salva offline e sem duplicar (MEDIDO). A cota agora é medida: uma sessão guardada tem 1.736 a 3.150 caracteres (mediana ~2.700, MEDIDO pela crítica). Com 20 alunos × 3 treinos por semana, o iPhone chega ao aviso de 70% em ~10 semanas e enche em ~15 (ESTIMADO sobre o teto de 2,5 M, que é HIPÓTESE do próprio código em `espaco.ts:17`). No piloto de 14 dias, usa ~13% (ESTIMADO). Na nuvem, o problema muda de natureza |
| 22 | **Prioridade "três séries offline"** (PDF) | — | **Já passa** (MEDIDO, `tarefas`: 3 séries + offline + recarregar sem perda). A prioridade equivalente é o treino chegar ao histórico (R0: "Salvar aquele treino") | Não refazer o que funciona |
| 23 | **Onças e cesta dos EUA** (PDF) | g, oz e caseiras; cesta EUA + BR | **Só g; medidas caseiras depois da revisão; cesta só do Brasil** | O público é brasileiro. Medida caseira é conteúdo de saúde novo (DF 19) |
| 24 | **Check-in com rascunho do app** (PDF: "Quer mover o de pernas pra sábado?") | rascunho sugerido pelo app (PDF); só fatos (`personal`) | **O rascunho traz só fatos; a ação quem escreve é o personal.** Saem os rascunhos n.º 2 ("Vou ajustar a ficha…") e n.º 5 ("Na próxima, comece pelo…") de `personal.md` §7.5 | O app não sabe a agenda do aluno. Sugestão inventada é fato fora do pacote (crítica f9) |
| 25 | **Fotos de evolução** (PDF) | privadas por padrão (PDF) | **Fora do fechamento na v1. No relatório, desligadas por padrão** (`report-view.tsx:53`, `useState(false)`, na R0; DF 24) | Dado de saúde sensível; o link já tem 4.490 caracteres (MEDIDO). O relatório hoje sai com as fotos ligadas (MEDIDO) |
| 26 | **Séries de aproximação** | a ficha gerada manda fazer e a Sessão não mostra (MEDIDO) | **[BLOQUEADO 4 E 5]**. Quando liberado, só exibição, na R11 **[DIA 14]** (50% × 8 e 75% × 4, reps em HIPÓTESE) | É conteúdo de saúde novo que precisa de revisor (DF 19). Até lá, nada muda |
| 27 | **Evolução** | escada de anilhas em cada ponto (estudo anterior); escada iron com cor só na leitura (`sistema-visual`) | **Escada iron; a cor entra uma vez, na barra carregada da leitura, com o número em cada anilha** | Com mais de 20 treinos a 360 px, anilhas por ponto viram confete |
| 28 | **Sessão escura** | opcional depois (`sistema-visual`) | **Não agora** | O dono recusou herói escuro. Com o treino C, seria amarelo sobre preto na tela mais usada. Perguntar no piloto |
| 29 | **Linha do recorde** | 20 px + 43 px por 2,5 s (hoje, MEDIDO) | **Faixa borracha de 96 px**, coreografia ≤1.200 ms, fica 3 s ou até um toque, e deixa o chip de 44. **Sem vibração** (DF 15) | 2,5 s some antes de a pessoa olhar (`momentos`); a faixa usa o lugar que já existe. O carimbo da capa já celebra com vibração |
| 30 | **Cabeçalho da página do aluno** | borracha de 216 px (`personal`); claro (`sistema-visual`) | **Claro**, nome em `placa-numero` | A página do aluno já tem 40% de amarelo + preto (MEDIDO) |
| 31 | **Macros no placar da Dieta** | amarelo, branco e cromo (hoje); giz, cromo e sombra (`sistema-visual`); sem barra (`dieta`) | **Sem barra de cor**; régua das refeições em giz (próxima com contorno giz de 2 px, **não amarelo**; por vir em giz a 45%, 4,15:1) | O amarelo como "ação sobre borracha" na régua (`dieta`) seria ferramenta pintada de anilha. Giz a 35% dava 3,01:1 (MEDIDO pela crítica) |
| 32 | **"Treino pago" com botão amarelo sobre borracha** (`momentos`) | — | **Barra fixa clara com o botão do WhatsApp** | Regra 3.6 n.º 5 |
| 33 | **Regra anti-Smart Fit** | teto por área: amarelo < 10% e amarelo + preto < 25% da primeira tela (versão anterior); vizinhança (crítica a1) | **Por vizinhança** (DF 1): campo amarelo nunca contém peça borracha; no C, piso e faixa de recorde em giz com tinta iron; 16 px de giz entre campo e moldura; toda rodada captura o treino C | O plano quebrava o próprio teto: o Hoje do C dava ~48% e o cartão do C era amarelo com faixa preta (ESTIMADO e visto). O que lembra a marca é o preto encostado no amarelo. Os tetos eram arbitrários (crítica f10) |
| 34 | **Numeral moldado** | "20" no Hoje, na capa e no cartão (versão anterior); letra (crítica a2, `DESIGN.md` l. 266 e 496) | **Molde = letra do treino** (DF 2). O peso só aparece onde é carga de verdade | "20" ao lado de "52 MIN · 25 SÉRIES" se lê como dado (20 kg? 20º treino?). Fere o "todo número é calculado" |
| 35 | **"PARA HOJE" do personal** | campo azul com 3 folhas e 3 botões verdes (versão anterior); cabeçalho de seção (crítica a3) | **`SecaoCabecalho` + folha papel; só a 1ª pendência com botão cheio; as outras em `Linha` de 64 com ação de 44** (DF 3) | Fila é ferramenta, campo é só para treino, e 3 primários numa região quebram o princípio 4. Azul cheio com folhas brancas é o template de CRM mais comum |
| 36 | **Alcance da regra (g)** | 3 arquivos (`layout.tsx`, `ui.tsx`, `brand.tsx`) (versão anterior) | **Todo `src/app` e `src/components`, menos `landing/` e `(site)/`, com lista de exceções nomeadas** (DF 4) | 18 arquivos `.tsx` usam cor de anilha como ferramenta fora da página inicial (MEDIDO pela crítica), como "Abrir dieta" em `hoje/page.tsx:684` |
| 37 | **Linha de lista** | `Linha` de 56 px com ícone, título, meta e chevron (versão anterior) | **Linha de ficha** (DF 5): valor à direita em Archivo tabular alinhado; chevron só em navegação; plaquinha com furo central de anilha | A versão anterior era a lista do iOS e do Material, padrão de ~70% das telas. A plaquinha lisa com letra lia como "avatar de letra" (ESTIMADO pela crítica) |
| 38 | **Superfícies da capa** | seis (campo, carimbo, piso, faixa, folha "Como foi" e barra), mais uma folha por cima na 1ª semana (versão anterior) | **Quatro:** campo, carimbo, piso da semana e barra de envio; faixa de recorde só com recorde. "Como foi" fica na folha de finalizar, antes da capa. "Primeira semana fechada" é uma linha na capa (DF 6) | Seis superfícies, coreografia e folha por cima davam um "achievement unlocked" sem o nome. O "Como foi" antes da capa vai junto no envio |
| 39 | **Seletor de treino do Hoje** | plaquinhas dentro do campo (versão anterior) | **Trilho giz acima do campo**, plaquinhas de 44, a ativa com anel iron de 2 px (DF 6) | Dentro do campo, as plaquinhas de outra cor quase sumiam (1,09:1 a 1,31:1, MEDIDO), e o estado "escolhido" não estava desenhado |
| 40 | **Fila do personal** | 14 tipos em `/alunos` (versão anterior); 5 tipos e "Responder" em `/receber` (crítica b2) | **"Responder {aluno}" é o primário de `/receber`. A fila do piloto tem 5 tipos:** dor, treino registrado sem resposta, sem ficha, sem notícias e ficha vencendo. Texto: "Treinos que você registrou e ainda não respondeu" (DF 8) | No modo local, o personal só conhece o treino depois de abrir o link (MEDIDO, `attention.ts:7–9`). Fora da demonstração, a fila mostraria sobretudo ausências. Quatro dos cinco tipos já existem no código |
| 41 | **Prévia no WhatsApp** | `opengraph-image.tsx` gerado (versão anterior) | **`opengraph-image.png` + `.alt.txt` estáticos** em `/abrir` e `/receber` (DF 9) | O `ImageResponse` não lê woff2 (MEDIDO pela crítica na documentação do Next 16), e o app só tem woff2 |
| 42 | **iPhone no Safari no `/abrir`** | sem lugar no desenho (versão anterior) | **9º estado**, com o `ColarNoAppCard` em linha, sem fundo azul, entre o h1 e a barra (DF 10) | O cartão existe hoje porque o app instalado não enxerga os dados do Safari (MEDIDO) |
| 43 | **Chaves locais novas** | `sr:resposta:{id}`, "valor anterior" e `sr:exp-descanso` (versão anterior) | **Prefixo `sr:v1:`** (`sr:v1:anterior:*`, `sr:v1:resposta:*`), com teste em `conta-apagar` (DF 11) | "Apagar dados deste aparelho" só apaga `sr:v1:*`, `sr:sent:*` e `sr:draft:*` (MEDIDO). O "valor anterior" pode ser peso corporal |
| 44 | **Alvos de toque** | 56 px para tudo na Sessão, com ✓ de 56 em linha de 56 (versão anterior) | **Por categoria** (DF 14): ação de série ≥ 56; navegação e secundárias ≥ 44 com 8 px de folga; linha da série de 64 com ✓ de 56 | Com ✓ de 56 em linha de 56, um ✓ encosta no outro (0 px; hoje há ~8, MEDIDO). O próprio esboço tinha ladrilhos e secundárias de 44 |
| 45 | **Avisos no iPhone** | vibração em três lugares e bipe (versão anterior) | **Aviso visual é o confiável** (faixa iron "BORA: SÉRIE 2." e relógio no cabeçalho); `audioSession` "playback" onde existir; nunca prometer vibração; lista fechada de vibrações (DF 15) | No Safari do iPhone não há `navigator.vibrate`, e o silencioso cala o Web Audio (DE MEMÓRIA) |
| 46 | **Autorização no `/abrir`** | o esboço ia do botão direto para "Sem cadastro" (versão anterior) | **A linha de autorização em `rotulo` 14 iron logo acima do botão, em todo estado que grava, com teste de render** (DF 18) | Ela existe hoje e é a base do consentimento de dados de saúde (MEDIDO, `abrir/page.tsx:170` e 198–202) |
| 47 | **Pergunta de dor no fechamento** | "Sentiu dor? → Onde?" (versão anterior) | **Nenhuma pergunta de saúde nova.** O fechamento leva só o que já existe, calculado ("Vai junto: dor marcada no treino A de 09/12"). Conteúdo de saúde novo fica **[BLOQUEADO 4 E 5]** (DF 19) | É dado de saúde novo, em texto livre, no link, contra `personal.md` §14 e as decisões 4 e 5 do `DECISIONS.md` (MEDIDO) |
| 48 | **Tipo da fila no analytics** | `coach_reply_opened` com tipo aberto (versão anterior) | **Enumeração fechada sem saúde**: `treino`, `ausencia`, `ficha`, `fechamento`, `outro`. Dor não gera evento. `food_logged` vira contador diário (DF 21) | "Health data (pain …) never goes to analytics" (`PRODUCT.md`). O `student_contacted` já faz assim com a dor (MEDIDO) |
| 49 | **CREF na demonstração** | "CREF 012345-G/SP" (versão anterior) | **"CREF 000000-G/SP"**, impossível; leitura de tela "CREF informado por {nome}" (DF 23) | O formato anterior é plausível e pode ser de alguém. O app não confere o registro |
| 50 | **`BarbellView` na Sessão** | cores das anilhas (versão anterior); cromo e iron com número (crítica a6.3) | **Continua com as cores das anilhas e ganha o número em cada anilha** (DF 27) | Na academia, a cor da anilha é o peso (padrão de competição), e essa é a peça mais reconhecível do sistema. Ela fica dentro da folha do exercício, longe do cabeçalho na cor do treino |
| 51 | **Ordem das rodadas** | R0 a R3 antes do 1º personal e R4 + R5 na 1ª semana (versão anterior); pré-piloto de ~5 dias e Sessão congelada (crítica e1) | **Pré-piloto obrigatório → recomendação de R4 + R5 antes do 1º personal → Sessão congelada nos 14 dias → R9 a R11 pela decisão do dia 14** (DF 28). O dono escolhe se o piloto começa logo depois do pré-piloto ou depois de R4 + R5 | A versão anterior custava 9 a 13 dias antes do 1º personal e trocava a Sessão no meio do piloto, misturando antes e depois numa amostra pequena (crítica e1) |
| 52 | **A/B e metas no piloto** | A/B da faixa do descanso; meta de 80% para salvar a ficha (versão anterior) | **Sem A/B nem meta percentual no piloto** (DF 25). Só contagem do funil e as 5 conversas | Com ~25 sessões por braço, um A/B não vê diferença menor que dezenas de pontos (ESTIMADO pela crítica). O kit avisa: com 10 pessoas, uma a mais muda a taxa em 10 pontos |
| 53 | **Textos a 360 px** | textos do esboço sem medir (versão anterior) | **Os cinco textos que não cabiam foram trocados** (tabela em 3.2; DF 13) | Medidos com as fontes do repositório (crítica c1) |
| 54 | **Pequenas** | `cobertura.py` fora do repositório; `packedAllFromText` sem marca; `requestIdleCallback` sem reserva (versão anterior) | **`cobertura` vira teste em Node no repositório; `packedAllFromText` é HIPÓTESE no iPhone; `requestIdleCallback` com a reserva de `pwa.tsx`** (DF 12) | O script estava em `out/scripts/`; a função não existe no código; o Safari não tem `requestIdleCallback` (MEDIDO pela crítica) |

---

## 6. Plano de execução

### A ordem (DF 28)

```
ETAPA 1 · PRÉ-PILOTO OBRIGATÓRIO (~5 dias de trabalho)
  R0 (com as fotos do relatório desligadas) · R1a · R0-D [SIM DO DONO] · R2a (/abrir mínimo) · R3a (Responder em /receber + painel primeiro no /testar)
        │
        ├─ caminho A: o piloto começa logo depois da etapa 1
        │
        └─ caminho B (RECOMENDADO): ETAPA 2 antes do 1º personal
              R4 + R5, com R1b no mesmo deploy, e teste em 1 iPhone e 1 Android
              (R3b, a fila de 5 tipos, se couber; senão, depois do dia 14)
        │
ETAPA 3 · PILOTO DE 14 DIAS
  Sessão congelada. Sem A/B, sem meta percentual: contagem do funil e 5 conversas.
        │
ETAPA 4 · DIA 14: contas na nuvem ou continuar só no celular (piloto.md §1)
        │
ETAPA 5 · DEPOIS
  Valem nos dois casos: R2b, R3b, R6, R7, R8 (e, no caminho A, R4 + R5 + R1b primeiro)
  [DIA 14]: R9, R10, R11
```

**Por que esta ordem:**
- o kit do piloto (`docs/piloto.md`) já está pronto, e a pergunta do piloto é se o personal usa. A versão anterior custava 9 a 13 dias antes do primeiro personal (ESTIMADO pela crítica);
- a etapa 1 é o que o personal e o aluno veem nos dias 1 e 2 e o que tem risco legal ou de número errado: a demonstração (painel primeiro, dieta sem gramas), a chegada da ficha (autorização, "JÁ ESTÁ AQUI", prévia), o primeiro treino que volta (Responder) e o que já sai do aparelho (fotos do relatório);
- **a recomendação é fazer R4 + R5 antes do primeiro personal**, porque o piloto ainda não começou: assim a Sessão nova é a que o aluno aprende, e ela não muda no meio dos 14 dias. Trocar a Sessão (a tela que decide "Pegou: aluno registrou 2 treinos") no meio do piloto mudaria a interface de quem acabou de aprender e misturaria antes e depois numa amostra de poucos alunos (crítica e1);
- **o dono decide** se começa o piloto logo depois da etapa 1 (caminho A, mais cedo) ou depois de R4 + R5 (caminho B, ~2 semanas a mais de trabalho, ESTIMADO);
- **R9 a R11 dependem do dia 14:** na nuvem, o treino chega sozinho, a fila muda de natureza e o fechamento por link (R10) e o histórico em IndexedDB local (R11) podem virar trabalho jogado fora.

**O tamanho da etapa 1 (ESTIMADO):** R0 1–2 dias; R1a ½ dia; R0-D 1,5–2,5 dias (menor que antes, sem as fichas de orientação); R2a ~1 dia; R3a 1–1,5 dia. A soma dá 5 a 7,5 dias com a R0-D e 3,5 a 5 sem ela. A DF 28 fala em ~5: se a R0-D entrar, a etapa 1 tende a passar um pouco disso.

**Durante os 14 dias:** a Sessão não muda (DF 28). Recomendação da direção: também não trocar as outras telas do funil (Hoje, `/abrir`, `/receber`, `/alunos`) no meio, só corrigir erro. R6 a R8 podem ser preparadas e publicadas depois do dia 14.

**Feito, em toda rodada:**
- `npm run typecheck` e `npm run test` passando;
- capturas a **360, 390 e 1280 px** das telas tocadas, **com o treino C de propósito** em toda tela que tem cor de treino (regra 3.6 n.º 6);
- teste `cobertura` (Node, no repositório) nas capturas com campo amarelo: nenhuma peça borracha dentro do campo e 16 px de giz até a moldura;
- contraste dos pares novos em `tokens.test.ts`;
- roteiro com `emulateMedia({ reducedMotion: "reduce" })` mostrando o estado final sem animação;
- alvos medidos por `boundingBox`, **por categoria**: ação de série ≥ 56 px; navegação e secundárias ≥ 44 px com 8 px de folga; linha da série de 64;
- textos novos medidos a 360 px com as fontes do repositório;
- LCP de `/abrir`, `/hoje` e `/sessao` no máximo 10% acima da linha de base (`PRODUCT.md`);
- roteiros contra o site no ar só com `guarda.js`, `BLOCK_INGEST=1` e a rota `/ingest/` interceptada;
- **eventos novos entram em `analytics-props.ts` e em `analytics.allowlist.test.ts`, só com faixas e enumerações fechadas:** nada de nome, telefone, e-mail, carga, texto digitado, horário de refeição, dado de saúde (dor incluída) ou id;
- **chave local nova só com o prefixo `sr:v1:`**, com teste em `conta-apagar`;
- **nenhum conteúdo de saúde novo** sem revisor (decisões 4 e 5 do `DECISIONS.md`);
- **métricas só com eventos que existem** em `analytics-props.ts` ou com evento novo declarado na rodada; sem A/B nem meta percentual no piloto.

**Eventos que existem hoje e que este plano usa** (MEDIDO, `analytics-props.ts`): `workout_started`, `workout_completed`, `pr_achieved {count, live}`, `tester_started`, `ficha_link_sent`, `ficha_link_opened`, `treinos_link_sent`, `treinos_link_received`, `link_dead_end_shown`, `session_feature_used {feature, estado, …}`, `section_viewed {area, …}`, `evolution_compare_shown`, `student_contacted {reason, where}`, `report_shared {with_photos, …}`, `diet_generated {source, where}`, `diet_targets_edited {where, …}` e `storage_band {faixa}`.
**Não existem** (a versão anterior usava): `session_started`, `session_finished` e `app_feature_used`. Foram trocados pelos reais.
**Funil do piloto** (`piloto.md`): Testou = `tester_started` (meta do kit: 6 de 10); Entregou = `ficha_link_sent` (3 de 10); Pegou = 2 ou mais `workout_completed` e `treinos_link_received` (2 de 10). As metas do kit são hipótese, não medida.

---

### Etapa 1 — Pré-piloto obrigatório

#### R0 — Nada mente, nada se perde (1–2 dias; sem mudança de layout)

- **Escopo:**
  1. Barra W: `barra?: "olimpica" | "w"` no exercício e `BarbellView` escondida na W.
  2. `deveComemorar` (sem comemoração com dor).
  3. `propagarCarga` (o drop não some).
  4. `pedirPersistencia()` depois do 1º treino salvo e do 1º recebimento.
  5. "Salvar aquele e começar este" na tela de conflito (primário, 56) e "Salvar no histórico" no Hoje. "Descartar aquele treino" deixa de ser vermelho e pede confirmação: "Descartar o Treino B de 09/12?" / "As 7 séries feitas somem e não voltam."
  6. Conferidor da dieta sem frases de quantidade e sem comparar refeição com o dia; vírgula decimal; "marmita" sem dobro; alvos da dieta de 36 para 44.
  7. **Fotos do relatório desligadas por padrão:** `report-view.tsx:53` de `useState(true)` para `useState(false)` (DF 24).
- **Arquivos:**
  - `src/lib/domain/exercises.ts`, `types.ts`;
  - `sessao/page.tsx` (l. 507, 544, 789, ~888, 1372);
  - `src/lib/workout-draft.ts` (`fecharRascunhoAntigo`, `propagarCarga`);
  - `src/lib/persistir.ts` (novo), `link-client.ts`;
  - `hoje/page.tsx:255`;
  - `session-flow.ts`;
  - `nutrition.ts:569–615`, `foods.ts:210`, `diet-view.tsx:1356, 1377, 1406`;
  - `src/components/views/report-view.tsx:53`.
- **Feito quando:**
  - `exercises.test` (todo "barra W" tem `barra: "w"`);
  - `session-flow.test` (`deveComemorar` com dor é falso);
  - `workout-draft.test`:
    - drop preservado: 55/55/50 → 57,5/57,5/50;
    - `fecharRascunhoAntigo` usa `lastActivityAt`;
    - séries não feitas não entram;
    - salvar duas vezes gera um registro;
    - a carga da ficha não regride com sessão mais nova;
  - `nutrition.test`: nenhuma saída casa com `/\d+\s?g de|ovos|scoops|reduza|troque|inclua|distribua|abaixo da meta/i`;
  - teste de render do relatório: fotos desligadas na primeira abertura;
  - captura da tela de conflito a 360/390/1280.
- **Métricas (eventos que existem):**
  - `session_feature_used {feature: "persistencia", estado: "concedido" | "negado"}`: parcela de "concedido" (evento e chaves existem; os valores são novos);
  - `session_feature_used {feature: "salvar_rascunho_antigo"}`: contagem por semana;
  - `report_shared {with_photos}`: conferência de que a parcela com fotos cai depois da mudança.

#### R1a — Contraste e números que não andam (½ dia; DF 4, "já")

- **Escopo:** tokens de cor de 3.1 que não mudam a moldura (`--color-text-apagado`, `--color-vaga`, `--color-contorno-clara`, `--color-giz-por-vir`, `--color-whatsapp`, `--color-link`); `NumeroPlaca` no relógio e no descanso; texto apagado no lugar do lápis no claro; vagas em `#858c96` no papel e `#676e78` no giz; branco 100% em campo vermelho e verde.
- **Arquivos:** `globals.css`; `numero.tsx` (novo); `sessao/page.tsx:955, 1061, 1115, 1563, 1728`; `treino-visual.tsx`; `evolution-view.tsx:504`; `aluno-pagina.tsx:703`.
- **Feito quando:**
  - nenhum `text-pencil` em `.tsx` do app sobre fundo claro;
  - teste de estrutura do `NumeroPlaca` (um span por algarismo);
  - roteiro: o título da Sessão não anda em 10 s de relógio;
  - pares novos em `tokens.test.ts`;
  - capturas a 360/390/1280, com treino C.
- **Métrica:** guarda `workout_completed / workout_started` sem queda contra a semana anterior (leitura, não meta).
- **Nota:** mexe no relógio da Sessão; por isso vai antes do piloto (a Sessão congela nos 14 dias).

#### R0-D — A dieta do personal (1,5–2,5 dias) **[SIM DO DONO]**

- **Escopo:**
  - modo coach de `diet-view.tsx` como em 4.8: plano do nutricionista registrado e **campo livre do personal**; **sem as fichas de orientação** (**[BLOQUEADO 4 E 5]**, DF 19);
  - aviso fixo sem X e sem citar lei: "Plano alimentar e metas são com o nutricionista. Aqui você registra o plano que ele passou." (DF 20);
  - procedência no aluno ("Registrado por Camila (personal) a partir do plano de Ana Souza (nutricionista), 02/12") e "editado em {data}" em número mudado depois;
  - cardápio automático de quem treina sozinho (P1-6) escondido até revisão;
  - demonstração sem cardápio de personal (`demo.ts:216`): um aluno com plano de nutricionista fictício (Ana Souza, sem número de CRN) e outro sem plano (Juliana Prado);
  - `DICA_ALIMENTACAO` (`work-style.ts:154`);
  - texto da página inicial (`(site)/page.tsx` ~177–188);
  - `PRODUCT.md:11`;
  - entrada no DECISIONS que reabre a Decisão 2 da Rodada 4.
- **Feito quando:**
  - teste de render: o modo coach não tem "Montar cardápio automático", "Gerar cardápio com IA", "Editar metas", "Gasto diário estimado" nem fichas de orientação;
  - teste de render: o aviso não contém "Lei" nem número de lei;
  - teste: a procedência aparece no aluno; número editado mostra "editado em";
  - teste: quem treina sozinho não vê o cardápio automático;
  - teste da demonstração: nenhuma dieta com `createdBy` de personal;
  - captura da aba a 360/390/1280, com a página abaixo de 1.400 px.
- **Métrica:** `diet_generated` e `diet_targets_edited` com `where: "coach"` = 0 depois do deploy (eventos existem; conferência, não meta).

#### R2a — `/abrir` mínimo (~1 dia)

- **Escopo, no layout de hoje:**
  - a linha de autorização garantida logo acima do botão em todo estado que grava (o texto já existe; entra o teste);
  - o estado "JÁ ESTÁ AQUI" pela assinatura da ficha (`program-signature.ts`), com "Nada mudou desde 11/12." e "Começar treino B";
  - prévias estáticas `opengraph-image.png` + `.alt.txt` em `/abrir` e `/receber` (DF 9);
  - evento `ficha_link_shown`.
- **Arquivos:** `src/app/abrir/page.tsx`, `src/app/abrir/opengraph-image.png` e `.alt.txt` (novos), `src/app/receber/opengraph-image.png` e `.alt.txt` (novos), `program-signature.ts`, `analytics-props.ts`.
- **Feito quando:**
  - teste de render: **"o texto de autorização precede o botão primário"** em todos os estados que gravam (DF 18);
  - teste de `program-signature`: igual → "JÁ ESTÁ AQUI"; diferente → "FICHA NOVA";
  - roteiro: abrir o link da demonstração duas vezes não mostra "CHEGOU" na segunda;
  - prévia conferida com um validador de Open Graph;
  - allowlist com `ficha_link_shown` sem id.
- **Métricas:** contagem semanal de `ficha_link_shown` (novo) e `ficha_link_opened` (existe, dispara ao salvar), e de `link_dead_end_shown` (existe). Sem meta percentual no piloto (DF 25).

#### R3a — O personal responde em `/receber` e o `/testar` mostra o painel primeiro (1–1,5 dia)

- **Escopo:**
  - em `/receber`, depois de registrar (ou "Já está no seu painel"), o primário é "Responder {aluno}" (WhatsApp, 56) com o rascunho de fatos (`resposta.ts`);
  - o treino com o carimbo "TREINO B · PAGO" e "12 de 25 séries (parcial)" (texto de `completudeLinha`), sem o falso "SUA FICHA CHEGOU";
  - estado local `sr:v1:resposta:{id}`;
  - no `/testar`, o painel vem primeiro.
- **Arquivos:** `src/lib/domain/resposta.ts` (novo); `src/app/receber/page.tsx`; `format.ts` (`waLink`); rota `/testar`; `analytics-props.ts`.
- **Feito quando:**
  - `resposta.test`: sem emoji; todo número do rascunho existe no pacote; nenhum rascunho contém "Na próxima, comece pelo" nem "Vou ajustar a ficha";
  - teste: "Responder" é o único primário de `/receber` depois do registro;
  - teste em `conta-apagar`: `sr:v1:resposta:*` sai no "Apagar tudo";
  - allowlist: `coach_reply_opened` com `tipo` em `treino | ausencia | ficha | fechamento | outro` e `where`; responder a uma dor não gera evento;
  - roteiro: a 360 px, no `/testar`, o nome do 1º aluno aparece na primeira tela (y < 600);
  - capturas a 360/390/1280.
- **Métricas:**
  - `coach_reply_opened {where: "receber"}` (novo) contado junto com `treinos_link_received` (existe): quantos treinos registrados tiveram resposta aberta. Leitura de contagem, sem meta;
  - faixa de tempo entre registrar e abrir a resposta (`faixa`: "<1 h", "<24 h", ">24 h"; chave nova, só a faixa);
  - funil "Testou": `landing_cta_clicked` → `tester_started` (existem).
- **Portão da R10:** estas contagens no piloto (hipótese 11).

---

### Etapa 2 — Recomendada antes do primeiro personal (caminho B)

#### R1b — Ferramenta neutra (½–1 dia; **sai no mesmo deploy da R4**, ou da R2b se ela vier antes)

- **Escopo:**
  - pílula do menu de baixo e lateral em giz com ícone iron;
  - abas em trilho giz 2 com ativa iron e Archivo 700 15;
  - selo beta e faixa da demonstração em cromo (`--color-selo-sistema`);
  - `::selection` claro;
  - as ferramentas pintadas de anilha nos 18 arquivos (como "Abrir dieta" em `hoje/page.tsx:684` e o fundo `plate-blue/5` de `colar-link.tsx`).
- **Arquivos:** `src/app/(painel)/layout.tsx`, `ui.tsx` (`Segmented abas`), `brand.tsx` (`Logo`), `globals.css` e os arquivos da lista da regra (g).
- **Feito quando:**
  - regra (g) do `color-usage.test.ts` em todo `src/app` e `src/components` menos `landing/` e `(site)/`, com a lista de exceções nomeadas no próprio teste;
  - teste `cobertura` nas capturas de Hoje (treinos A, B **e C**), Histórico, Evolução, Dieta, Conta, Alunos e página do aluno;
  - capturas a 360/390/1280.
- **Métricas:** guarda `workout_completed / workout_started` e `ficha_link_opened` sem queda (leitura); qualitativa: "isso lembra alguma marca?" no piloto (hipótese 4).

#### R4 — O treino do aluno (4–5 dias)

- **Escopo:**
  - Hoje com o trilho do treino, o campo de um botão e os estados de 4.1 (molde = letra);
  - `LinhaDaComida` na versão sem registro;
  - Sessão:
    - cabeçalho com a faixa de exercícios;
    - linha de 64 com a coluna "Última" em duas linhas;
    - ✓ de 56;
    - faixa de ajuste sem teclado, com "Digitar"; rodapé e descanso que recolhem com foco; relógio do descanso no cabeçalho; setas ↑/↓;
    - `BarbellView` compacta acima da tabela, nas cores das anilhas e com o número em cada uma;
    - rodapé com "Série 2 de 3" em cima e o botão da vez "Feita · 52,5 × 6";
    - `SinalOffline` fixo;
    - rastro da troca com Desfazer;
    - "Trocar as séries que faltam".
- **Arquivos:**
  - `hoje/page.tsx`, `treino-visual.tsx` (`CampoDoTreino`, `TrilhoDoTreino`, plaquinha com furo), `diet-hoje.tsx` (novo);
  - `sessao/page.tsx`;
  - `src/components/sessao/*` (novos);
  - `session-flow.ts`, `workout-draft.ts` (troca), `exercise-picker.tsx`, `pwa.tsx`, `lib/hooks.ts`.
- **Feito quando:**
  - testes do mapa de regressão atualizados;
  - `botaoDaVez` com testes (série seguinte, último exercício, tudo feito);
  - roteiro: do Hoje à 1ª série em 2 toques;
  - **testado em 1 iPhone (Safari e app instalado) e em 1 Android com Chrome** (DF 7): a faixa e a linha visíveis; com "Digitar", o campo acima do teclado; rodapé e descanso recolhidos; o relógio no cabeçalho; o aviso de fim visível com o iPhone no silencioso;
  - alvos por categoria (✓, faixa, botão da vez e descanso ≥ 56; ladrilhos, "+ Série", "Trocar só hoje" e "Desfazer" ≥ 44 com 8 px de folga; linha de 64);
  - textos medidos a 360: "Feita · 52,5 × 6", "Feita · 142,5 × 12", "Última" com 102,5 e 142,5, "carga por halter" na linha de meta;
  - teclado físico: setas mudam o valor e a faixa não aparece sem toque;
  - 3 séries offline + recarregar sem perda;
  - "Continuar" e "Começar" nunca juntos;
  - capturas a 360/390/1280 para os treinos A, **C** e E (tintas diferentes);
  - contraste dos valores da linha.
- **Métricas:**
  - `workout_completed / workout_started` (existem);
  - `session_feature_used {feature: "botao_da_vez" | "check" | "faixa_ajuste" | "digitar"}` em contagem, sem valores.

#### R5 — Momentos do treino (4–5 dias)

- **Escopo:**
  - `FaixaDoDescanso` (correndo, ±15, recolhida, fim iron, fim no cabeçalho, última série);
  - recorde ao vivo, **sem vibração**;
  - capa do fim com as quatro superfícies, `seloDoTreino` ("PAGO" para todos), carimbo, semana e presilha; treino C com piso e faixa de recorde em giz;
  - linha "Primeira semana fechada" na capa;
  - barra fixa de envio (sem "Compartilhar imagem" até a R6);
  - carimbo "ENVIO INICIADO";
  - vibrações da lista fechada (3.1) e `audioSession` "playback" onde existir.
- **Arquivos:**
  - `faixa-do-descanso.tsx`, `capa-do-treino.tsx` (novos);
  - `treino-visual.tsx` (`Carimbo`, `BarraDaSemana{fechada, travaNova}`);
  - `rest.ts`, `session-flow.ts`;
  - `record-mark.tsx`, `send-to-coach.tsx`;
  - keyframes em `globals.css` (`carimbo-capa`, `presilha-trava`, `campo-sobe`, `faixa-entra`, `risca`, `molde-sobe`, `pulso-fim`).
- **Feito quando:**
  - `rest.test`: o fim não usa `warn-fill`;
  - `seloDoTreino.test`: "PAGO" para todo treino finalizado, de 1 série a todas; linha de cima "TREINO B" ou "TREINO LIVRE"; nunca "REGISTRADO"; as séries fora do carimbo;
  - teste: o recorde ao vivo não chama `navigator.vibrate`;
  - teste de render: nenhum texto promete vibração;
  - teste de CSS: cada keyframe tem o estado final no estilo base;
  - capturas do descanso (correndo, recolhido e fim), do recorde e da capa para A a F, a 360/390/1280, com contraste de cada tinta; o C passa no teste `cobertura`;
  - reduced-motion: capa pronta no primeiro quadro;
  - no iPhone do teste da R4: o fim do descanso se vê com o aparelho no silencioso.
- **Métricas:**
  - envio ao personal: `treinos_link_sent / workout_completed` (existem);
  - `pr_achieved {count, live, tipo}` (`tipo` é chave nova);
  - `session_feature_used {feature: "semana_fechada"}` por aluno ativo.

#### R3b — A fila "PARA HOJE" com 5 tipos (1,5–2 dias; na etapa 2 se couber, senão depois do dia 14)

- **Escopo:** "PARA HOJE" como `SecaoCabecalho` com folha papel; os 5 tipos em ordem; só a 1ª pendência com botão cheio; as outras em `Linha` de 64 com ação de 44; "Já respondi" e "Dispensar por hoje" com Desfazer; texto "Treinos que você registrou e ainda não respondeu"; turma em linhas de 72 px com semana em letras; "Colar link" no topo; colar vários links (`packedAllFromText`, HIPÓTESE no iPhone).
- **Sem a R3b no piloto:** o piloto usa o alerta de hoje em `/alunos`, que já cobre dor, sem notícias, ficha vencida ou vencendo e sem ficha (MEDIDO, `attention.ts:188–190`). O 5º tipo, "treino registrado sem resposta", vive como o "Responder" de `/receber` (R3a).
- **Arquivos:** `src/lib/domain/fila.ts` (novo); `attention.ts` (só consumido); `src/app/(painel)/alunos/page.tsx`; `colar-link.tsx`, `share-link.ts`.
- **Feito quando:**
  - `fila.test`: os 5 tipos e a ordem (dor primeiro), validade de 7 dias, Desfazer de 5 s;
  - roteiro: no máximo 1 primário na região "PARA HOJE"; nenhum campo de cor em `/alunos`;
  - roteiro: a 360 px, a 1ª pendência e o nome do 1º aluno da turma aparecem na primeira tela (y < 600);
  - capturas a 360/390/1280 (tabela da turma a 1280).
- **Métricas:** `coach_reply_opened {where: "fila", tipo}` (novo); `student_contacted {reason}` (existe) continua contando o "Chamar".

---

### Etapas 3 e 4 — Piloto de 14 dias e decisão do dia 14

- **Durante os 14 dias:** a Sessão não muda (DF 28); nenhuma outra tela do funil muda, só correção de erro. Nada de A/B nem meta percentual (DF 25).
- **O que olhar:** o funil do kit (`tester_started`, `ficha_link_sent`, `workout_completed` e `treinos_link_received`); as contagens de `coach_reply_opened` e `ficha_link_shown`; `storage_band`; e as hipóteses que dependem de conversa (1, 4, 5, 6, 8, 9, 21 e 26 da seção 8), com as 5 conversas do kit.
- **No caminho A** (piloto logo depois da etapa 1), a capa nova ainda não está no ar: a hipótese 1 ("PAGO" lido como pagamento) se testa mostrando a maquete.
- **Dia 14:** "Seguir" no kit é 3 personais ou mais em "Entregou" e pelo menos 1 aluno em "Pegou", e o passo seguinte é contas na nuvem e preço (`piloto.md` §1). Essa resposta decide a forma da R9, da R10 e da R11 **[DIA 14]**.

### Etapa 5 — Depois do dia 14

#### R2b — A chegada da ficha completa (2 dias)

- **Escopo:** `/abrir` como em 4.5, com os 9 estados, a `PlacaDoPersonal` ("CREF 000000-G/SP" na demonstração, "CREF informado por {nome}" na leitura de tela), a `FichaCarregada`, o h1 de 32 nos estados longos e o `ColarNoAppCard` em linha; primeira abertura protegida (`tarefas` C9): faixa "Preparando para funcionar sem internet…" e página de reserva do service worker "Seu treino está guardado neste celular (3 séries feitas)…"; envio da ficha com a placa e o botão de 56.
- **Arquivos:** `src/app/abrir/page.tsx`, `treino-visual.tsx`, `assinatura.tsx` (novo), `colar-link.tsx`, `pwa.tsx`, `public/sw.js`, `transfer-share.tsx`.
- **Feito quando:**
  - o teste de autorização da R2a passando nos 9 estados;
  - **y do botão medido nos 9 estados a 360 px**, com a linha de autorização e o h1 nos estados longos; meta: borda inferior até y 560 (ESTIMADO ~476 sem o cartão do iPhone); no estado 9, medir e registrar;
  - CLS de 0 com o esqueleto;
  - LCP do `/abrir` no máximo +10%;
  - reduced-motion com anilhas paradas;
  - capturas a 360/390/1280, com a ficha A, B e C.
- **Métricas:** as contagens da R2a.

#### R6 — Cartão (2–3 dias; depois da R5)

- **Escopo:** `cartao-treino.ts` (`conteudoDoCartao` puro + `desenharCartao`), `share-file.ts`, `compartilhar-treino.tsx`; 9:16 e 4:5 com área segura 3:4; opções; fluxo de quatro saídas; "Compartilhar imagem" entra na barra da capa; chave "Meu nome no cartão dos alunos" na assinatura da personal.
- **Feito quando:**
  - teste de privacidade: nenhum campo de saúde, nome do aluno nem URL; sem cargas por padrão; números iguais aos da capa; "+N exercícios";
  - teste: sem a chave da personal, a opção "Mostrar o nome da personal" não existe e o nome não sai;
  - teste: sem número moldado no cartão; no C, faixa de recorde em giz (teste `cobertura`);
  - conteúdo do 4:5 dentro da área central 3:4;
  - **PNG pronto em até 150 ms com CPU 4×** (MEDIDO hoje: 84–88 ms), gerado em ocioso com a reserva de `pwa.tsx:133–134`; Android de entrada real é HIPÓTESE;
  - fontes carregadas antes de desenhar.
- **Métrica:** contagem de `treino_card_opened` e `treino_card_shared {formato}` (novos).

#### R7 — Miolo de papel (4–5 dias)

- **Escopo:**
  - tokens de escala tipográfica;
  - `Linha` como linha de ficha, `SecaoCabecalho`, `Folha` com lombada, `Vazio`, esqueletos, plaquinha com furo em todo lugar;
  - Histórico com uma folha por semana;
  - página do aluno em quatro blocos;
  - Conta enxuta, com a chave "Meu nome no cartão dos alunos" (se a R6 já tiver saído).
- **Arquivos:** `globals.css`, `ui.tsx`, `history-view.tsx` (l. 121–235), `aluno-pagina.tsx`, `report-view.tsx`, `conta/page.tsx`.
- **Feito quando:**
  - nenhum `text-[` arbitrário junto de `plate-type` fora da escala;
  - no máximo 3 tamanhos de Big Shoulders por tela (revisão de captura);
  - teste: nenhuma `Linha` com chevron abre folha de baixo;
  - título de seção nunca cortado a 360;
  - Conta abaixo de 1.800 px a 390;
  - capturas a 360/390/1280.
- **Métrica:** guarda de uso com `section_viewed {area}` (existe): Histórico e página do aluno abertos por semana; sem meta nova.

#### R8 — Evolução em escada (2–3 dias)

- **Escopo:** `charts.tsx` (`modo: "degrau"`, sem `linearGradient`); leitura acima com `NumeroGrande` e `BarbellView` (cores e número em cada anilha); peso corporal em iron; 1RM tracejada desligada.
- **Feito quando:**
  - teste do caminho em degraus;
  - `chart-scale` existente passando;
  - resumo para leitor de tela;
  - captura com 1, 2 e 20 treinos.
- **Métrica:** `section_viewed {area: "evolucao"}` e `evolution_compare_shown` (existem) por aluno ativo.

#### R9 — Comida de hoje (1,5–2 semanas) **[DIA 14]**, com partes **[BLOQUEADO 4 E 5]**; depende do DECISIONS reaberto e da R0-D **[SIM DO DONO]**

- **Escopo:** `comida.ts`, registro, folha de adicionar (só gramas), linha do Hoje com registro, "Mostrar sem números". As medidas caseiras (`units[]`) ficam **[BLOQUEADO 4 E 5]**.
- **Feito quando:** os testes de `dieta.md` §12.3 (meia-noite e fuso, tolerância de 30 min nas bordas, ontem vazio, desfazer, vírgula) passam; o registro entra no backup e no "Apagar tudo"; nada de comida no analytics além do contador diário `food_logged`.
- **Métrica:** parcela de alunos ativos com `food_logged` (novo, um por dia, com a faixa de refeições e sem horário) em 3 ou mais dias por semana.

#### R10 — Fechamento da semana e boletim (1 semana) **[DIA 14]**; só se o piloto mostrar que o personal responde

- **Escopo:** 4.7, sem nenhuma pergunta nova.
- **Feito quando:** teste de virada de semana e de fuso em `boletim.ts`; teste de render: o fechamento não tem campo de texto nem pergunta (só o que já existe, calculado); links antigos sem `fechamento` continuam abrindo; capturas.
- **Métricas:** fechamentos enviados, por `treinos_link_sent {where: "fechamento"}` (evento e chave existem; valor novo); `coach_reply_opened {tipo: "fechamento"}`.

#### R11 — Dados que duram e Sessão 2 **[DIA 14]**

- **Escopo:**
  - histórico em IndexedDB com migração em 3 passos, atrás de uma condição. O tamanho de uma sessão já foi medido (1.736 a 3.150 caracteres, MEDIDO pela crítica); a projeção está na linha 21 da seção 5;
  - séries de aproximação **[BLOQUEADO 4 E 5]**;
  - pausa no descanso (adaptado do GymCoach, MIT, com aviso de licença);
  - sugestões de troca e alternativas do personal;
  - "o que mudou em relação à ficha" no resumo;
  - aviso de outra aba.
- **Portão:** `storage_band {faixa}` do piloto (existe; o app já avisa a 70% e 90%). Decidida junto com nuvem ou local.
- **Métrica:** `storage_band` na faixa de 90% ou mais por semana = 0.

---

## 7. O que NÃO fazer

1. Herói escuro com neon e foto de atleta; página creme com detalhes vermelhos; grade de cartões com ícones. São as três direções recusadas pelo dono.
2. Cor de anilha em ferramenta: menu, aba, botão, aviso, selo, link, seleção, "atenção" ou fila do personal.
3. Título em Big Shoulders amarelo sobre preto, botão amarelo sobre preto, ou **peça borracha dentro de campo amarelo**.
4. **Numeral moldado que não é carga** ("20" no Hoje, na capa ou no cartão).
5. Uma folha por item de lista; folha dentro de folha; mais de 3 folhas seguidas sem cabeçalho de seção; **chevron em linha que abre folha de baixo**.
6. Big Shoulders em aba, em botão, em texto corrido ou em número que muda no lugar sem `NumeroPlaca`. Mais de 3 tamanhos por tela.
7. Lápis como texto no claro; lápis como contorno no giz; branco translúcido em campo vermelho ou verde.
8. Descanso em tela cheia por padrão; modal no meio do treino; confete, XP, fogo, mascote, emoji, troféu dourado, sequência diária com culpa; número contando do zero.
9. Barra de carga com conta duvidosa (barra W, carga anotada sem a barra). Esconder vale mais que chutar.
10. "Entregue" ou "Recebido" sem eco; carimbo de algo que não aconteceu; selo que julga o treino parcial ("REGISTRADO").
11. **Prometer vibração em texto**, ou deixar um aviso só na vibração ou só no som.
12. Personal montando cardápio em gramas, metas de kcal ou cardápio automático para aluno; conselho com quantidade; comparação de uma refeição com o dia; vermelho ou verde para meta de dieta; CRN fictício ou selo "aprovado por nutricionista"; **lei citada na interface**; número do nutricionista sem procedência; onças.
13. **Pergunta de saúde nova** (dor, "onde dói", sono, estresse) **ou conteúdo de saúde novo** (fichas de orientação, medidas caseiras, séries de aproximação) **sem revisor** (decisões 4 e 5 do `DECISIONS.md`).
14. Rascunho de resposta com número que não veio no pacote, ação inventada pelo app ("Na próxima, comece pelo…", "Vou ajustar a ficha…") ou sugestão de agenda.
15. Dado de saúde (dor incluída), nome, telefone, e-mail, carga, texto digitado, horário de refeição ou id no analytics; cargas, peso, medidas, fotos, dieta ou dor no cartão; **nome da personal no cartão sem a chave dela**; fotos no relatório sem a pessoa ligar.
16. **Chave local fora do prefixo `sr:v1:`** (escapa do "Apagar dados deste aparelho").
17. **CREF de aparência real** na demonstração; placa que dá a entender que o app conferiu o registro.
18. Troca de cor como "marca do personal": ele assina com nome e CREF, não escolhe cor nem logo.
19. Painel de KPIs em cartões; vender a biblioteca de exercícios como recurso.
20. Mexer no rodapé da Sessão, nos formulários ou nos gráficos "para combinar" sem medir de novo (regra do `DESIGN.md`). Cada mudança aqui vem com captura e roteiro. **Trocar a Sessão durante os 14 dias do piloto.**
21. **A/B ou meta percentual com a amostra do piloto.**
22. Copiar trecho de LiftLog ou Liftosaur (AGPL). Só ideias, escritas do zero.
23. Página nova para o que cabe numa folha de baixo ou numa linha.
24. Sessão escura, dark mode geral ou tema por personal antes do piloto perguntar.

---

## 8. O que continua HIPÓTESE e como testar

Nenhum teste abaixo é A/B nem tem meta percentual no piloto (DF 25): são contagens e conversas com 5 pessoas.

| # | Hipótese | Por que importa | Como testar | Decide |
|---|---|---|---|---|
| 1 | "PAGO" é lido como "treino feito", não como pagamento | o aluno paga o personal; a confusão estraga o momento | mostrar a capa a 5 alunos do piloto e perguntar "o que quer dizer?" antes de explicar. No caminho A (capa ainda não no ar), mostrar a maquete | 2 ou mais de 5 leem pagamento → **"FEITO"** (DF 26) |
| 2 | A faixa de 96 px basta; o campo inteiro do descanso não aumenta o uso | escolha 1 da seção 5 | **no piloto, só observação** (5 conversas e "Pular" por treino em `session_feature_used`). Comparação de verdade só depois de centenas de sessões; se um dia houver sorteio, a chave é `sr:v1:exp-descanso` | o campo só entra se não piorar o fim do treino e as pessoas preferirem |
| 3 | No descanso, o mais comum é corrigir as reps da série recém-feita | justifica não cobrir a lista | contar `session_feature_used {feature: "editou_serie_feita"}` com descanso correndo | se for raro, o campo do descanso ganha força |
| 4 | O amarelo e preto lembra a Smart Fit | regra 3.6 | antes de mostrar o nome, "isso lembra alguma marca?" a 8 pessoas, na página inicial e no Hoje com treino C | 3 ou mais citam Smart Fit → mudar a primeira dobra da página inicial (a regra do app já vale) |
| 5 | A carga anotada é a total, com a barra | se for só a das anilhas, a `BarbellView` mente | perguntar a cada personal do piloto e olhar 3 fichas reais de cada | maioria "só anilhas" → regra nova: "carga anotada: total ou só anilhas" por ficha |
| 6 | A barra W pesa entre 7 e 10 kg e varia por academia | religar a barra W | perguntar aos personais | se convergir, "Barra da sua academia" na Conta |
| 7 | Um botão iron com a palavra "WhatsApp" é achado tão rápido quanto o verde | limpar o verde do código | teste de corredor com 5 pessoas: tempo até tocar em "enviar para a personal" | mesma velocidade → verde sai das ações |
| 8 | Os personais ligam "Meu nome no cartão dos alunos" | canal do produto (o consentimento já está resolvido por desenho, DF 22) | perguntar a cada personal e anotar na planilha quem liga | se ninguém ligar, a linha sai do cartão |
| 9 | A faixa sem teclado é mais rápida que digitar e ninguém sente falta dos −/+ | DF 7 | contar `session_feature_used {feature: "faixa_ajuste"}` contra `"digitar"` + observar 5 alunos | se "Digitar" dominar, os passos da faixa não servem à academia: rever com os personais (por exemplo, ±1 e ±2,5); se pedirem os −/+, voltam só na carga, com 44 px |
| 10 | O botão da vez duplicando o ✓ não confunde | risco anotado em `sessao-hoje.md` | contar ✓ desmarcado logo depois do botão da vez; observar 5 alunos | muito frequente → o botão da vez mostra só "Próxima: série 2" |
| 11 | O personal responde quando a tela pede | portão da R10 | contar `coach_reply_opened {where: "receber"}` junto de `treinos_link_received` no piloto (R3a) | sem resposta, o fechamento semanal não entra |
| 12 | A dieta registrada é usada 3 ou mais dias por semana por parte dos alunos | R9 e o diário reaberto **[DIA 14]** | `food_logged` (contador diário) por aluno ativo | uso baixo → o registro fica, mas a linha do Hoje volta ao plano |
| 13 | A linha legal da dieta é suficiente | sem revisor jurídico (decisão 5 do `DECISIONS.md`) | parecer de um nutricionista com CRN sobre 4.8, quando houver; ler a NT 82/2023, a seção de aplicativos do guia do CFN e o texto oficial da Lei 8.234 (bloqueado pela rede nesta rodada) | qualquer ponto contra → corta mais |
| 14 | A projeção de cota vale no uso real (~10 semanas até o aviso de 70% e ~15 até encher no iPhone, com 20 alunos × 3 treinos) | prioridade da R11 | `storage_band` do piloto; o teto de 2,5 M do WebKit também é HIPÓTESE (`espaco.ts:17`) | faixas altas cedo → a R11 sobe, junto com a decisão do dia 14 |
| 15 | 50% × 8 e 75% × 4 são as aproximações certas | R11 **[BLOQUEADO 4 E 5]** | perguntar aos personais e ao revisor, quando houver | ajustar a regra |
| 16 | Texto de 12 px se lê no banco da academia | escala de 3.2 | 5 alunos lendo a tela com o celular apoiado a ~50 cm | ilegível → `menu` e `coluna` vão a 13 px |
| 17 | Esqueleto com 150 ms de atraso não pisca | conforto | gravar a tela em Android de entrada com CPU 4× | pisca → 250 ms |
| 18 | Há demanda por Sessão escura | 7, item 24 | perguntar no piloto "treina em lugar escuro?" | só com pedido repetido, como opcional |
| 19 | Os horários padrão das refeições (07:00, 12:30, 16:00, 20:00) servem | R9 | uso real: dia em que a refeição aparece, sem mandar horário ao analytics; perguntar nas conversas | ajustar o padrão |
| 20 | A faixa de ajuste e o "Digitar" funcionam com o teclado de verdade no iPhone e no Android | DF 7; o Playwright não abre teclado virtual | 1 iPhone (Safari e app instalado) e 1 Android com Chrome, antes de a R4 sair | se a linha ou o campo somem, a faixa vai para cima da linha (correção da crítica b1) |
| 21 | O aviso visual basta no iPhone em modo silencioso | DF 15 | observar 5 alunos com iPhone, ao menos 1 no silencioso | se perderem o fim do descanso, o cabeçalho pisca uma vez no fim (sem som novo) |
| 22 | `navigator.audioSession` existe no Safari recente e faz o bipe tocar | DF 15 (DE MEMÓRIA) | conferir no iPhone do teste da R4 | se não existir, fica só o aviso visual |
| 23 | `packedAllFromText` lê vários links colados no iPhone | R3b (função nova) | colar 3 links no iPhone do teste | se falhar, colar um por vez |
| 24 | ✓ de 56 com 8 px de folga evita tocar na série vizinha com a mão suada | DF 14 | contar ✓ desfeito em menos de 3 s; observar 5 alunos | muito frequente → linha de 72 |
| 25 | A área segura 3:4 do Instagram é a que vale para o 4:5 | R6 (fontes divergem) | postar um cartão de teste e ver a grade do perfil | ajustar a margem |
| 26 | A `BarbellView` colorida dentro de um treino de outra cor não confunde ("vermelha de 25 kg num treino B") | DF 27 recusou o cromo da crítica | observar 5 alunos e perguntar "o que quer dizer esta cor?" | se confundir, o número de cada anilha ganha destaque; a cor fica |

---

## Mudanças depois da crítica

Uma linha por decisão final (`decisoes-finais.md`), com onde ela entrou neste plano.

1. **DF 1, Treino C sem preto encostado:** a regra do amarelo passa a ser por vizinhança; no C, piso e faixa de recorde em giz com tinta iron; toda rodada captura o C (2, 3.5, 3.6, 4.1, 4.4, 5 n.º 33, 6).
2. **DF 2, Molde = letra:** o numeral moldado é sempre a letra do treino; "20" sai do Hoje, da capa e do cartão (2, 3.4, 4.1, 4.4, 5 n.º 34).
3. **DF 3, "PARA HOJE" sem campo azul:** vira `SecaoCabecalho` com folha papel, um botão cheio só na 1ª pendência e `Linha` de 64 nas outras (2, 3.3, 4.6, 5 n.º 35).
4. **DF 4, R1 dividida:** R1a (contraste, `NumeroPlaca`, vagas) no pré-piloto; R1b (moldura neutra) no mesmo deploy da primeira superfície que soma; regra (g) em todo o app com exceções nomeadas (1, 2, 5 n.º 8 e 36, 6).
5. **DF 5, Linha de ficha:** valor à direita em Archivo tabular, chevron só em navegação, plaquinha com furo central de anilha (3.3, 3.4, 4.1, 4.9, 4.10, 5 n.º 37).
6. **DF 6, Capa mais calma:** "Como foi" volta para a folha de finalizar; quatro superfícies; "Primeira semana fechada" em linha; seletor do Hoje num trilho giz acima do campo (3.3, 4.1, 4.4, 5 n.º 38 e 39).
7. **DF 7, Teclado:** faixa de ajuste sem teclado com "Digitar"; rodapé e descanso recolhem com foco; relógio no cabeçalho; setas no teclado físico; teste em 1 iPhone e 1 Android (3.3, 4.2, 5 n.º 2, 6 R4, 8 n.º 20).
8. **DF 8, Fila honesta:** "Responder" é o primário de `/receber`; a fila do piloto tem 5 tipos; texto "Treinos que você registrou e ainda não respondeu" (4.6, 5 n.º 40, 6 R3a e R3b).
9. **DF 9, Prévias estáticas:** `opengraph-image.png` + `.alt.txt` em `/abrir` e `/receber` (4.5, 5 n.º 41, 6 R2a).
10. **DF 10, iPhone no Safari no `/abrir`:** 9º estado com o `ColarNoAppCard` em linha, sem fundo azul (4.5, 5 n.º 42, 6 R2b).
11. **DF 11, Prefixos:** chaves novas em `sr:v1:anterior:*` e `sr:v1:resposta:*`, com teste em `conta-apagar` (3.1, 4.6, 4.10, 5 n.º 43, 6).
12. **DF 12, Pequenas:** `cobertura` vira teste em Node no repositório; `packedAllFromText` é HIPÓTESE no iPhone; `requestIdleCallback` com a reserva de `pwa.tsx` (2, 3.6, 4.4, 5 n.º 54, 8 n.º 23).
13. **DF 13, Textos que cabem a 360:** botão da vez "Feita · 52,5 × 6" com "Série 2 de 3" em cima; "Última" em duas linhas; "carga por halter" na meta; h1 de 32 no `/abrir`; "EM ANDAMENTO" como sobrelinha (3.2, 4.1, 4.2, 4.5, 5 n.º 53).
14. **DF 14, Alvos por categoria:** ação de série ≥ 56; navegação e secundárias ≥ 44 com 8 px de folga; linha da série de 64 com ✓ de 56 (2, 3.3, 5 n.º 44, 6).
15. **DF 15, iPhone:** aviso visual como o confiável; `audioSession` "playback"; nunca prometer vibração; lista fechada de vibrações, sem a do recorde ao vivo (3.1, 4.2, 4.3, 5 n.º 29 e 45, 8 n.º 21 e 22).
16. **DF 16, Contraste:** vagas e chips com contorno `#676e78` no giz ou fundo papel; régua "por vir" em giz a 45% (4,15:1, medido agora); branco 80% corrigido para 3,76 no vermelho e 3,64 no verde (2, 3.1, 3.5, 5 n.º 31).
17. **DF 17, Teclado físico:** setas ↑/↓ no campo; faixa só com toque (4.2, 6 R4).
18. **DF 18, Autorização no `/abrir`:** a linha em `rotulo` 14 iron logo acima do botão, em todo estado que grava, com teste de render (4.5, 5 n.º 46, 6 R2a).
19. **DF 19, Nenhuma pergunta de saúde nova:** o fechamento leva só o que já existe; fichas de orientação, medidas caseiras e séries de aproximação marcadas [BLOQUEADO 4 E 5]; R0-D só com campo livre do personal (4.7, 4.8, 5 n.º 10, 26 e 47, 6, 7).
20. **DF 20, Dieta:** aviso sem citar lei; procedência no aluno; "editado em {data}"; cardápio automático de quem treina sozinho escondido, dentro da R0-D (4.8, 5 n.º 10, 6 R0-D).
21. **DF 21, Analytics:** tipo da fila em enumeração fechada sem saúde (`treino`, `ausencia`, `ficha`, `fechamento`, `outro`); dor sem evento; `food_logged` como contador diário (4.6, 4.8, 5 n.º 48, 6).
22. **DF 22, Nome da personal no cartão:** desligado até ela ligar "Meu nome no cartão dos alunos" na assinatura (4.4, 4.10, 5 n.º 15, 6 R6, 8 n.º 8).
23. **DF 23, CREF:** demonstração com "CREF 000000-G/SP"; leitura de tela "CREF informado por {nome}" (3.3, 4.5, 4.10, 5 n.º 49).
24. **DF 24, Fotos do relatório:** `report-view.tsx:53` passa a `useState(false)`, dentro da R0 (4.6, 5 n.º 25, 6 R0).
25. **DF 25, Medidas:** projeção de cota medida com `storage_band` como portão; eventos reais `workout_started` e `workout_completed` (fora `session_started`, `session_finished` e `app_feature_used`); meta do cartão pelo PNG de 84–88 ms; área segura 3:4 no 4:5; rascunhos só com fatos; sem A/B nem meta percentual no piloto (4.4, 4.6, 5 n.º 13, 21, 24 e 52, 6, 8).
26. **DF 26, Carimbo "PAGO" para todos:** linha de cima "TREINO B" ou "TREINO LIVRE"; séries fora do carimbo; sai "REGISTRADO"; "FEITO" como reserva (3.3, 3.5, 4.1, 4.4, 4.6, 5 n.º 16, 8 n.º 1).
27. **DF 27, `BarbellView` com as cores das anilhas e o número em cada uma:** recusado o cromo da crítica; a barra mora dentro da folha do exercício (3.4, 3.5, 4.2, 4.9, 5 n.º 50, 8 n.º 26).
28. **DF 28, Ordem:** pré-piloto obrigatório (R0, R1a, R0-D se sim, R2a, R3a) → recomendação de R4 + R5 antes do primeiro personal → Sessão congelada nos 14 dias → R9 a R11 pela decisão do dia 14; o dono escolhe o caminho (1, 5 n.º 51, 6).

---

## Fontes

- **Relatórios desta rodada:** `out/tarefas.md`, `out/momentos.md`, `out/sessao-hoje.md`, `out/personal.md`, `out/dieta.md`, `out/codigo-aberto.md` e `out/sistema-visual.md`.
- **Revisão e decisões:** `out/plano-de-design.md` (a versão anterior), `out/critica.md` (com `out/critica/contraste.py`, `medir-texto.js` e `medir-espaco.js`) e `out/decisoes-finais.md`.
- **Maquetes e capturas:**
  - `out/mock/` (kit);
  - `out/momentos-mock/png/`;
  - `out/dieta-mock/png/`;
  - `out/sessao-hoje/`;
  - `out/personal/`;
  - `out/tarefas/`.
- **Documentos do app:** `app/docs/estudo-visual.md`, `app/docs/piloto.md`, `app/DESIGN.md`, `app/PRODUCT.md`, `app/DECISIONS.md`.
- **Código conferido nesta versão (só leitura):** `src/lib/analytics-props.ts`, `src/lib/domain/attention.ts`, `src/lib/domain/completude.ts`, `src/app/abrir/page.tsx`, `src/app/receber/page.tsx`, `src/app/(painel)/alunos/page.tsx`, `src/components/views/report-view.tsx`, `src/components/views/diet-view.tsx`.
- **PDF do dono:** `estudo2/estudo-basico.pdf`. É referência; os comandos e prompts dele não foram executados.
