# Hoje e Sessão: as duas telas de operação

Estudo de 11/12/2026, em pt-BR. Só estudo: nada foi alterado em `/home/user/shape-real`.

**Marcas usadas:**
- **[MEDIDO]**: vi ou medi agora, no código ou no app no ar (demonstração do aluno, com a guarda).
- **[ESTIMADO]**: conta feita a partir de medidas, ou ordem de grandeza.
- **[HIPÓTESE]**: precisa de teste com gente ou de conferência.

O que vem de memória e não foi conferido aparece como "de memória".

**Fontes:**
- **Código lido inteiro:**
  - `src/app/(painel)/hoje/page.tsx` (734 linhas);
  - `src/app/(painel)/sessao/page.tsx` (2192 linhas);
  - `src/components/ui.tsx`, `treino-visual.tsx`, `exercise-picker.tsx` e `brand.tsx`;
  - `src/lib/domain/session-flow.ts`, `session-checks.ts`, `rest.ts`, `progression.ts`;
  - `src/lib/workout-draft.ts`, `src/lib/hooks.ts`, `src/lib/ui/cor-do-treino.ts`;
  - `globals.css`, `DESIGN.md`, `PRODUCT.md`, `docs/estudo-visual.md`.
- **Testes que leem esses arquivos:**
  - `sessao-academia.b3`, `sessao.r4`, `session-telas.r3`, `correcao-revisao.r3` e `.mb`;
  - `color-usage`, `hoje-tela.r3`, `hoje-ordem.b3`, `hoje.r4`;
  - `grafo.b1`, `brand.u7b`, `session-flow.test`.
- **Capturas do dono:** cel-30, 30b, 36, 36b, 40 e 41.
- **Medição nova:** roteiro `out/sessao-hoje/medir.js`, resultados em `out/sessao-hoje/medidas.json` e 14 capturas `h-360-*` e `h-390-*`.
- **Relatórios irmãos:** `out/tarefas.md` e `out/momentos.md`, lidos para não contradizer sem dizer.

Nomes que aparecem aqui (Rafael, Camila) são os fictícios da demonstração.

---

## 1. Resumo

1. **O topo do Hoje já está certo no caso comum** [MEDIDO]. "Começar treino B" tem 358×56 px e fica em y438 a 390×844 e a 360×780, dentro da dobra, num campo inteiro na cor do dia. O problema está em dois lugares:
   - **Com treino em andamento aparecem dois botões.** "Continuar treino" tem 322×44 e fica em y352; "Começar treino B" tem 358×56 e fica em y639. O maior é o errado.
   - **Abaixo do campo há uma pilha de painéis do mesmo peso:** semana, personal, recordes, dieta, último treino e instalar. São 10 blocos e 1730 px de página. O pedido do PDF ("uma ação grande, alimentação e check-in embaixo") resolve-se assim: o campo vira o único lugar de ação nos cinco estados, e o resto vira uma lista curta.
2. **A Sessão tem as partes certas no tamanho errado** [MEDIDO]:

   | Medida | Valor | Por que importa |
   |---|---|---|
   | ✓ da série | 44×48 | abaixo dos 56 pedidos no treino |
   | −/+ | 32×46 | estreitos para o dedo |
   | campo de carga a 360 | 50 px | apertado para o valor |
   | barra de progresso | contraste 1,3:1 | quase invisível |
   | BarbellView do exercício com barra | coberta pelo rodapé a 360 | a ferramenta mais visual some |
   | "Finalizar treino" | preto, cheio, 56 px, sempre na tela | a ação mais forte é a que se usa uma vez por treino |

3. **A linha de série definitiva** é `# | Última | Carga | Reps | ✓`:
   - Meta e Feito são o mesmo campo em dois estados, não duas colunas.
   - Linha de 56 px e ✓ de 56×56.
   - Sem −/+ no toque. No lugar deles, uma faixa de ajuste que aparece embaixo da linha em edição, no fluxo da página.
4. **O rodapé passa a carregar o botão da vez** ("Série 2 feita · 55 kg × 9") e um "Finalizar" secundário. O descanso vira uma faixa de 80 px na cor do treino, logo acima do rodapé. Não sou a favor da tela cheia.
5. **O maior risco é de regressão.** Seis arquivos de teste leem o fonte de `sessao/page.tsx` com regex, e três renderizam o Hoje e cravam texto e ordem. A seção 8 diz o que muda em cada um.

---

## 2. O que medi

Demonstração do aluno no ar. A faixa amarela "Demonstração com dados fictícios" (68 px) só existe na demonstração; no app instalado tudo sobe 68 px.

### 2.1 Hoje

| Medida | 390×844 | 360×780 |
|---|---|---|
| Altura da página (dia de treino) | 1730 | 1787 [MEDIDO] |
| h1 "BOA TARDE, RAFAEL." | y148, 39 de altura | igual [MEDIDO] |
| Campo do treino | y237–687 (450 px) | igual [MEDIDO] |
| "Começar treino B" | y438, 358×56 | y438, 328×56 [MEDIDO] |
| "Sua semana" | y711 | y711 [MEDIDO] |
| Menu de baixo | y777, 68 px | y713, 68 px [MEDIDO] |
| Blocos na página | 10 | 10 [MEDIDO] |
| **Em andamento:** cartão "Treino em andamento" | y237, 177 px | igual [MEDIDO] |
| **Em andamento:** "Continuar treino" | y352, **322×44** | y352, 292×44 [MEDIDO] |
| **Em andamento:** "Começar treino B" | y639, **358×56** | y639, 328×56 [MEDIDO] |
| **Em andamento:** página / blocos | 1930 / 11 | 1987 / 11 [MEDIDO] |
| **Feito hoje:** cartão "registrado" | y237, 187 px | igual [MEDIDO] |
| **Feito hoje:** "Ver o próximo treino" | y362, 44 px | igual [MEDIDO] |
| **Feito hoje:** página / blocos | 1482 / 7 | 1540 / 7 [MEDIDO] |

### 2.2 Sessão

| Medida | 390×844 | 360×780 |
|---|---|---|
| Cabeçalho fixo | 76 px (88 quando a linha "séries · kg" quebra) | **88 px já parado** [MEDIDO] |
| Exercício aberto (3 séries) | 486 px | 486 px [MEDIDO] |
| Linha da série | 340×48 | 310×48 [MEDIDO] |
| Célula de carga / input | 131 / **65** px | 116 / **50** px [MEDIDO] |
| − e + | 32×46, visíveis | 32×46, visíveis [MEDIDO] |
| ✓ | **44×48** (x321) | 44×48 (x291) [MEDIDO] |
| Fonte do input | 16 px, Archivo 600; 700 depois de confirmar | igual [MEDIDO] |
| Rodapé parado | 81 px | 81 px [MEDIDO] |
| Rodapé com descanso | **142 px** (faixa 61 + Finalizar 81) | 142 px [MEDIDO] |
| BarbellView (Remada curvada, exercício 2) | y691, 80 px; rodapé em y702 (69 dos 80 px escondidos) | y691; rodapé em y638 (**inteira escondida**) [MEDIDO] |
| Barra de progresso do cabeçalho | #12151a sobre #2d2d2d (pixels lidos na captura) | — [MEDIDO] |

O contraste da barra de progresso dá **1,33:1** [ESTIMADO, conta WCAG sobre as cores medidas], abaixo dos 3:1 exigidos para elemento gráfico. Com 1 de 25 séries, a parte cheia ocupa poucos pixels à esquerda.

Linha "Última vez", lida na tela: "Última vez (04/12): 55 kg × 9, 9, 9" [MEDIDO].

### 2.3 O que as capturas do dono mostram

- **cel-30 e 30b:** o botão de começar está na dobra; a barra da semana fica cortada pelo menu.
- **cel-36 e 36b:** "Finalizar treino" preto de 56 px é o elemento mais pesado da tela e compete com o ✓.
- **cel-40:** o descanso é uma faixa branca fina com "1:30 −15s +15s Pular".
- **cel-41:** o próximo exercício abre sozinho, e a BarbellView fica sob o rodapé.

Tudo isso [MEDIDO], e confere com a medição nova.

### 2.4 Coisas do código que pesam no desenho

Todas [MEDIDO].

- **Não existe estado "pulada".** `SetLog` é `{reps, loadKg, rpe?, done}`. Os estados de linha são derivados por `setRowState`: pendente, preenchida e concluída.
- **Não existe dia de descanso.** A ficha é sequencial (`nextDayKey` faz a rotação ABC), e o que se sabe da semana vem de `weekGoal` (`done/goal/met`).
- **Não existe "check-in" do aluno.** `work-style.ts` tem a flag `checkin`, marcada como Entrega 2. O que mais se aproxima hoje é o cartão do personal: recado e WhatsApp.
- **A carga vem preenchida e as reps vêm de placeholder.** A carga vem por `initialLoad`. As reps vêm de `defaultReps`: as reps da mesma série da última vez, ou o mínimo da faixa. Marcar ✓ sem digitar grava as reps assumidas. Ou seja, a ideia de Meta→Feito já existe, mas fraca: o peso da fonte vai de 600 para 700 e só isso muda.
- **O rodapé já é medido.** Um ResizeObserver mede o rodapé e põe `scroll-padding-bottom` (linhas 447–477), e `useKeepFocusedRowVisible` segura a linha em foco quando o teclado encolhe a página. Os dois servem para o desenho novo sem mudança.
- **Um comentário está velho.** Perto da linha 1481 ele diz "concluída = verde com ✓", mas a classe é `bg-done`, que é iron (#12151a).
- **A troca tem um botão no bloco e trava depois da primeira série.** "Trocar só neste treino" (`swapCopy`) fica travado com `aria-disabled`. Não existe "Mudar na ficha" dentro do treino.
- **Em `/sessao` vale o modo foco** (`(painel)/layout.tsx`). A `OfflineBar` é uma faixa no topo do layout, e o relatório irmão mediu que ela sai da tela ao rolar.

---

## 3. Hoje

### 3.1 Contra o PDF

O PDF pede "uma ação grande, Começar/Continuar treino, com alimentação e check-in embaixo, sem seis cartões iguais".

- **Ação grande: já existe no dia comum** [MEDIDO]. O campo do treino (regra "Campo do treino" do DESIGN.md) é a melhor parte da tela e deve ficar. Falha em dois estados:
  - **em andamento:** dois botões, o menor é o certo;
  - **feito hoje:** a tela vira um cartão branco genérico com um `<details>`.
- **Alimentação embaixo: não existe** [MEDIDO]. A dieta aparece num `Panel` na coluna da direita, que no celular cai lá embaixo. Antes dela vêm semana, personal e recordes.
- **Check-in embaixo: ainda não existe** [MEDIDO]. O lugar dele, desenhado abaixo, é a seção "Com a Camila", que hoje leva o recado e o WhatsApp e amanhã leva o check-in.
- **Seis cartões iguais: sim** [MEDIDO]. Depois do campo vêm "Sua semana", o cartão do personal ou o lembrete de cópia, "Recordes recentes", "Dieta", "Último treino" e "Instalar". Todos são `folha` com o mesmo peso, e a `.folha` (papel com `shadow-lift`) repetida é a "grade de cartões" que o dono recusou, só que em coluna.

### 3.2 Hierarquia final a 390×844

Medidas sem a faixa da demonstração. Os y do quadro são [ESTIMADO], somados dos tamanhos propostos.

```
y0    ┌ barra do app ─ logo · nome ───────────────── 56 ┐
y56   │ Boa tarde, Rafael.            (Big Shoulders 28)│
      │ Sexta-feira, 11 de dezembro   (Archivo 14 steel)│ 84
y140  ├ CAMPO NA COR DO DIA (largura total) ────────────┤
      │ [A] [B] [C]          seletor 44, vão 8          │
      │ TREINO B — COSTAS,                              │
      │ BÍCEPS E ABDÔMEN     (Big Shoulders 36, até 3 l)│
      │ ABC · Hipertrofia · 8 exercícios · cerca de 58 min
y336  │ [ ▶  Começar treino B                    ] 56   │  ← a única ação cheia
      │ Ver os 8 exercícios                     ˅ 48    │
      │ Prefiro um treino livre                   44    │
y516  ├ LISTA (um papel só, linhas com border-rule) ────┤
      │ ALIMENTAÇÃO                                     │
      │ {kcal} kcal · P {g} g · C {g} g · G {g} g    ›  │ 64
      │ COM A CAMILA                                    │
      │ "Recado de 08/12: …"  (3 linhas no máximo)      │
      │ Falar com Camila ›                        44    │ ~124
y704  │ SUA SEMANA  (começo da barra de anilhas)        │
y776  ├ menu de baixo ─────────────────────────────── 68┤
```

**O que fica acima da dobra:**
- saudação compacta;
- campo inteiro com uma ação só;
- alimentação em uma linha;
- o recado do personal (ou, para quem treina sozinho, o lembrete de cópia).

**O que desce:**
- "Sua semana": `BarraDaSemana` + dias + números, que começa a aparecer em y704;
- envio pendente ao personal, quando não é o estado "feito";
- o convite de instalar, por último.

**O que some do Hoje:**

| Some | Para onde vai | Por quê |
|---|---|---|
| Seção separada "Treino em andamento" | funde-se no campo (3.3-B) | era a causa dos dois botões |
| Painel "Recordes recentes" | Evolução; o recorde novo aparece no estado "feito" | não é ação do dia |
| Link "Último treino: Treino A · há 2 dias" | sai | a semana e o seletor já dizem |
| `<details>` "Orientações da ficha" separado | vai para dentro de "Ver os 8 exercícios" | dois acordeões seguidos para ler a mesma ficha |
| Painel "Dieta" em `folha` | linha "Alimentação" | mesmo dado (`TargetsList`), um sexto da altura |

**Contas da mudança** [ESTIMADO]:
- **Saudação:** cai de 113 px (y124–237 medido) para 84. O h1 passa de cerca de 2,5rem (39 px de altura medida) para `text-[1.75rem]`.
- **Campo:** cai de 450 para cerca de 376 px. O título vai a 36 px, e os dois acordeões viram um.
- **Página:** cerca de 1250 px a 390, contra 1730 [ESTIMADO].

**Mesmos números a 360×780:**
- O título quebra em 3 linhas (+36 px), e o botão fica em cerca de y372 [ESTIMADO].
- O menu começa em y713, então entram na dobra o campo e a linha "Alimentação"; o recado começa a aparecer.

### 3.3 Os estados

Em todos os estados há **uma ação cheia só, dentro do campo**. Os textos abaixo são os exatos propostos.

#### A. Dia de treino, nada começado (o caso de hoje)

Fica como está, com estes ajustes:
- título a 36 px;
- um acordeão só, "Ver os 8 exercícios", com as orientações da ficha dentro;
- "Prefiro um treino livre" como link de 44 px.

O botão é "Começar treino B": `Button size="lg"` (h-14), variante `inverse` sobre cor escura e `primary` sobre amarelo, branco e cromo (a regra atual).

#### B. Treino em andamento

O campo muda de modo. A seção de cima deixa de existir.

- **Seletor de dia:** some. Trocar de dia com um treino aberto é a pergunta errada.
- **Título:** "Treino B em andamento".
- **Linha:** "1 de 25 séries · começou às {hh:mm} · ainda não está no histórico". A hora vem de `readDraftInfo`/`startedAt`.
- **Ação:** "Continuar treino B", 56 px, mesma variante do "Começar".
- **Link de 44 px:** "Descartar e escolher outro treino". Abre um `Dialog` com:
  - título "Descartar o Treino B?";
  - texto "As 1 de 25 séries marcadas não vão para o histórico.";
  - botões "Continuar o Treino B" (primary) e "Descartar" (danger).

Resultado: **um botão de 56 px** no lugar de um de 44 e outro de 56 que competiam [MEDIDO o antes; o depois é desenho].

#### C. Treino já feito hoje

O campo fica em **iron (#12151a)**, de acordo com a regra "Cor que Não Julga" (feito = iron). A cor do treino aparece só na anilha nova e na letra moldada.

- **Título:** "Treino B registrado".
- **Linha:**
  - "Hoje · 25 de 25 séries · 52 min" (duração por `duracaoTexto`);
  - parcial: "Hoje · 1 de 25 séries", sem juízo.
- **Barra da semana dentro do campo,** com a anilha B entrando (`anilha-nova`, 520 ms). Isso pede uma variante da `BarraDaSemana` para fundo escuro.
- **Recorde novo do treino (quando houver):** "Recorde: Remada curvada · 57,5 kg × 8". É exemplo de formato, não número da demonstração.
- **Para quem é acompanhado e tem envio pendente:** "Enviar para a Camila", com **48 px** (h-12, para não ferir a regra "nenhum h-14 no cartão" de `hoje-tela.r3`). Usa `SendToCoach`.
- **Próximo treino, recolhido:** "Próximo: Treino C — {título}". O `<details>` "Ver o próximo treino" tem dentro "Começar o treino C agora", texto que o teste exige.
- **Atributos mantidos:** `data-hoje="registrado"` e `aria-labelledby="proximo"`.

#### D. Dia de descanso

O app **não sabe** o que é dia de descanso [MEDIDO]: a ficha é sequencial, não há dias da semana. Não vou inventar.

O que dá para dizer com verdade vem de `week.met`. Quando a meta da semana já foi batida:
- uma etiqueta acima do título: "Meta da semana batida · 3 de 3. Hoje pode ser descanso.";
- o botão continua "Começar treino C". Quem treina quatro vezes não é impedido, e o app não decide pelo personal.

Um dia de descanso de verdade ("Hoje é descanso na ficha da Camila. Próximo: segunda, Treino A") depende de a ficha ter dias da semana. É mudança de modelo (P2), junto com o check-in da Entrega 2.

#### E. Sem ficha

O campo fica em chalk-2 (#e7e9e3), sem cor de treino, porque não há treino. Nenhuma cor inventada.

**Quem treina sozinho:**
- título "Monte sua primeira ficha";
- texto "Escolha quantos dias você treina e o objetivo. Dá para mudar depois.";
- ação "Montar minha ficha" (56, primary);
- secundário "Fazer um treino livre" (48, secondary);
- link "Tenho o link do meu personal", que abre o `ColarLink`.

**Quem tem personal mas a ficha não chegou:**
- título "Sua ficha ainda não chegou";
- texto "Quando a Camila mandar o link, toque nele ou cole aqui.";
- ação "Colar o link da ficha" (56);
- secundário "Fazer um treino livre".

Talvez o app não saiba que existe personal antes da primeira ficha [HIPÓTESE: os dados do personal parecem chegar com o link]. Nesse caso, o estado mostra o caminho do sozinho com o link em primeiro lugar: "Tenho o link do meu personal" vira o botão de 56, e "Montar minha ficha" vira o secundário. O personal é quem compra (PRODUCT.md).

#### F. Acompanhado × sozinho (vale para A–E)

| | Acompanhado | Sozinho |
|---|---|---|
| Linha da ficha | "Ficha da Camila · ABC · Hipertrofia" | "ABC · Hipertrofia" |
| Seção da lista | "Com a Camila": recado (`ph-no-capture`), "Falar com Camila", envio pendente; amanhã, o check-in | lembrete de cópia (`BackupReminder`) no mesmo lugar |
| Estado "feito" | "Enviar para a Camila" (48) | nenhuma ação; só o próximo treino recolhido |
| Sem ficha | "Colar o link da ficha" | "Montar minha ficha" |

**Carregando:** o campo vira um `Skeleton` de 376 px em chalk-2, sem cor, para não piscar a cor do dia errado. Os dados vêm do aparelho, então isso dura pouco [HIPÓTESE].

**Erro:** fica o `error.tsx` do painel.

**Offline:** nada muda no Hoje. O Hoje funciona sem rede [MEDIDO pelo relatório irmão], e a `OfflineBar` segue no topo.

### 3.4 Tokens e tipos no Hoje

- **Saudação:** h1 `display-type text-[1.75rem] leading-none` e data `text-sm text-steel`.
- **Título do campo:** `plate-type text-[2.25rem] leading-[0.95]`, até 3 linhas.
- **Linha da ficha:** Archivo 15 px, tinta do campo com 85% de opacidade. Precisa conferir o AA em cada cor de treino [HIPÓTESE: o `color-usage.test` já guarda a tinta por cor].
- **Lista:** um papel (`bg-paper`, `rounded-[6px]`, uma `shadow-lift` só).
  - Cada linha: `min-h-16`, `px-4 py-3`.
  - Rótulo `text-xs font-bold uppercase tracking-wide text-steel`.
  - Conteúdo 15 px iron; separador `border-t border-rule`.
  - A linha "Alimentação" inteira é um link para `/dieta`, com `›` de 20 px.
- **Números da semana:** estáticos, sem animação de entrada. A regra "nunca a partir de zero" está cumprida porque não há animação. A anilha nova usa `anilha-nova` (520 ms, `cubic-bezier(0.16,1,0.3,1)`) só quando a sessão é nova desde a última visita.

---

## 4. Sessão

### 4.1 Diagnóstico

Todos [MEDIDO], com exceção da última linha.

- **A linha de série está abaixo do alvo de treino.** O ✓ tem 44×48. Os −/+ têm 32 de largura e roubam espaço do valor: a 360 o input fica com 50 px. A fonte é de formulário (16 px, 600).
- **Meta e Feito quase não se distinguem:** a diferença é 600 contra 700 no peso da fonte.
- **"Última vez" é uma linha de texto acima da grade.** Para saber quanto fez na série 3 da última vez, a pessoa conta o terceiro número da frase, entre séries, cansada [HIPÓTESE sobre o custo; o fato do layout é MEDIDO].
- **A BarbellView fica no fim do bloco,** depois das ações. A 360 com descanso ela fica inteira atrás do rodapé.
- **O rodapé é dominado por "Finalizar treino"** (primary, largura total, 56 px), a ação mais rara.
- **A faixa de descanso tem 61 px e é branca,** a mesma cor do resto: o momento mais longo do treino não tem desenho.
- **A barra de progresso não aparece** (1,33:1).
- **A cobertura de cor na Sessão é de 1%:** número do estudo anterior, não medido de novo.

### 4.2 A tela inteira a 390×844 (exercício aberto, sem descanso)

```
y0    ┌ CABEÇALHO (borracha #161616, sticky) ─────────────────── 108 ┐
      │ X44 │ [B]32 │ TREINO B            │  12:41  │ 🔊44           │ 52
      │     │       │ 1 de 25 séries      │         │                │
      │ [1✓][2●][3 ][4 ][5 ][6 ][7 ][8 ]›   faixa de exercícios       │ 52
      ├══════════════ 4 px na cor do treino ═════════════════════════┤
y108  │ 1  Puxada frontal aberta (pulley)     3 × 8–12 · 3/3       ˅  │ 56 (fechado, cartão)
y172  ├ EXERCÍCIO ABERTO (papel, largura total, 12 px de lado) ──────┤
      │ [2]  Remada curvada com barra                            ˄    │
      │      4 × 6–8 · descanso 1:30 · 0 de 4 feitas                  │ 64
      │ ↗ Manter 50 kg: faltaram 8 reps para fechar 4×8.              │ 40
      │ [≡|██|█|——————|█|██|≡]  Por lado: 15  ·  20 kg de barra       │ 48
      │  #  ÚLTIMA   KG            REPS          FEITO                │ 28
      │     04/12                                                     │
      │  1  50 ×6    [   50   ]    [   6   ]     [    ]               │ 56
      │  2  50 ×6    [   50   ]    [   6   ]     [    ]               │ 56
      │  3  50 ×6    [   50   ]    [   6   ]     [    ]               │ 56
      │  4  50 ×6    [   50   ]    [   6   ]     [    ]               │ 56
      │ [+ Série] [Trocar só neste treino] [⋯]                        │ 48
      │ Dica · Anotação · ☐ Senti dor                                 │ 44
y772  ├ RODAPÉ (papel/95, borda de cima rule) ───────────────── 72 ──┤
      │ [ Finalizar ] [ Série 1 feita              50 kg × 6  ]       │
y844  └───────────────────────────────────────────────────────────────┘
```

Os y são [ESTIMADO] e somam os tamanhos propostos. O exercício aberto mede cerca de 600 px com a barra e 4 séries. Com o cabeçalho de 108 e o rodapé de 72, sobram 664 px a 390 e 600 a 360: **cabe sem rolar nos dois** [ESTIMADO]. Hoje o mesmo exercício mede 610 px [MEDIDO] e a barra fica escondida.

### 4.3 Cabeçalho do treino

O fundo continua borracha (`data-surface="dark"`, anel de foco chalk). A altura vai de 76/88 para **108 px + safe-area-top** [ESTIMADO]. Os +20 a 32 px voltam com sobra: a linha "Última vez" sai (−20) e o "Descanso: 1:30" sobe para a linha do esquema (−44 no fim do bloco).

**Linha 1 (52 px):**
- `IconButton` X de 44 (sair, com o diálogo atual `textoSairDoTreino`);
- `LetraDoTreino size="sm"` (32);
- título "Treino B", `plate-type text-[1.375rem]`. O resto do nome sai daqui: hoje ele aparece truncado ("Treino B — Cos…") e não informa nada;
- embaixo do título, `text-xs`, chalk a 75%: "1 de 25 séries". O "· 495 kg" de volume sai do cabeçalho e fica no resumo, onde já existe. Quando não há rede, essa linha vira "Sem internet · tudo salvo neste celular" (4.11);
- à direita, o relógio de tempo ativo, Archivo `text-xl font-bold tabular-nums`;
- som, `IconButton` 44.

Conta a 360: 12 + 44 + 8 + 32 + 8 + título + 8 + relógio 60 + 8 + 44 + 12 = 236 px fixos, e o título fica com 124 px. "TREINO B" a 22 px ocupa cerca de 80 [ESTIMADO].

**Linha 2 (52 px): faixa de exercícios.** Substitui a barra de progresso de 1,33:1 e a contagem "0/8 exercícios" (4.4).

**Faixa de 4 px na cor do treino:** fica como está.

### 4.4 Navegação entre exercícios

- **A faixa de exercícios** é `nav aria-label="Exercícios do treino"`, com uma placa por exercício.
  - **Placa:** 44×44, `rounded-[4px]`, número em Big Shoulders 20 px. Vão de 6 px, `overflow-x-auto snap-x`, `scroll-padding-inline: 12px` e máscara de 16 px na borda direita quando há mais placas.
  - **Quantas cabem:** a 360 aparecem cerca de 6,8 placas (7×44 + 6×6 = 344 > 336 úteis). Com 8 ou mais, a faixa rola [ESTIMADO].
  - **Pendente:** borda 2 px chalk a 45% (#767676 sobre borracha, ≈4:1 [ESTIMADO]) e número chalk.
  - **Aberto:** fundo na cor do treino, número na tinta da cor, mais anel de 2 px chalk com 2 px de afastamento. O anel é obrigatório: o azul B (#1e4fd0, medido na captura) sobre borracha dá ≈2,7:1 [ESTIMADO], abaixo de 3:1. Leva `aria-current="step"`.
  - **Feito:** fundo iron-2 (#232830) com ✓ chalk de 16 px. O feito se lê pelo ícone, não pela cor.
  - **Nome para leitor de tela:** "2. Remada curvada com barra: 0 de 4 séries".
  - **Ao tocar:** abre aquele exercício pelo mesmo caminho do toque no cabeçalho do bloco (`onToggle`/`open`) e rola até ele com `scrollDeltaToReveal`. A placa aberta entra na faixa com `scrollIntoView({inline:"center"})`; com movimento reduzido, `behavior:"auto"`.
- **A lista de blocos (acordeão) continua sendo o documento.** Os fechados ficam com 56 px: placa 32×36, nome em uma linha, "4 × 6–8 · 0/4". O avanço automático para o próximo exercício (`afterDone`, 250/350 ms) fica como está.
- **Não proponho deslizar para os lados:** brigaria com a rolagem e com o leitor de tela.

### 4.5 Cabeçalho do exercício aberto

- **Bloco aberto de ponta a ponta.** O bloco aberto deixa de ser cartão com 12 px de margem: vira papel de largura total, com 12 px de respiro interno e borda de 1 px `border-rule` em cima e embaixo. Os fechados continuam cartões.
  - **Por quê:** é o que dá à linha 336 px úteis a 360 (hoje são 310) e 366 a 390 (hoje 340) [ESTIMADO, a partir dos 310/340 medidos + 2×12 + 2×1].
- **Linha do título (mín. 56 px):**
  - placa do número 40×44 (`bg-borracha`, Big Shoulders 24 px, branco);
  - nome Archivo `text-lg font-bold`, quebrando em até 2 linhas;
  - chevron num alvo de 44.
- **Linha do esquema** (`num text-[13px] text-steel`): "4 × 6–8 · descanso 1:30 · 0 de 4 feitas". O "Descanso: 1:30" que hoje fica no pé do bloco sobe para cá.
- **Sugestão:** fica como está (`linhaDaSugestao`, 14 px, 600, com o ícone). É a frase que decide a carga.
- **Caixa de técnica e notas (`warn-surface`):** fica como está.
- **BarbellView compacta:** vem aqui, antes da grade (4.8).

### 4.6 A linha de série definitiva

**Anterior | Meta→Feito | ✓.** "Última" é a série de mesmo número da última vez (`completedSets(last)[i]`). Meta e Feito são **o mesmo campo** em dois estados.

```
360 px · bloco aberto de ponta a ponta · 12 + 336 + 12
   ┌────┬──────┬────────────────┬─────────────┬────────┐
   │ 20 │  52  │      100       │     84      │   56   │  + 4 vãos de 6 = 336
   ├────┼──────┼────────────────┼─────────────┼────────┤
   │ 2  │  50  │       50       │      6      │ ┌────┐ │  56 de altura
   │    │  ×6  │   (meta, cinza)│ (meta, cinza)│ │    │ │
   └────┴──────┴────────────────┴─────────────┴─┴────┴─┘

390 px · 12 + 366 + 12
   ┌────┬──────┬───────────────────┬───────────────┬────────┐
   │ 20 │  52  │        117        │      97       │   56   │  + 24 = 366
   └────┴──────┴───────────────────┴───────────────┴────────┘
```

**A grade (Tailwind):**
- com carga: `grid-cols-[1.25rem_3.25rem_minmax(0,1.2fr)_minmax(0,1fr)_3.5rem] gap-1.5`;
- sem carga (peso do corpo): `grid-cols-[1.25rem_3.25rem_minmax(0,1fr)_3.5rem]`;
- sem histórico (primeira vez): a coluna "Última" sai, e os campos ficam com o espaço.

Conferência a 320 px: carga 78 e reps 66 [ESTIMADO]. "102,5" em Archivo 20 px ocupa cerca de 50 px; cabe.

**Cabeçalhos das colunas** (`col-head`, 11 px, caixa alta, steel):
- "#";
- "Última" sobre "04/12", em duas linhas (a data sai do `lastDated`);
- "kg" (ou "Extra (kg)");
- `{colunaDasReps(...)}`, que o teste exige: "Reps" ou "Reps (cada lado)";
- "Feito".

**Tipos:**
- **# (número da série):** `num text-sm font-bold text-steel`.
- **Última:** Archivo 13 px `tabular-nums`, steel, em duas linhas: carga em cima, "×reps" embaixo. Por exemplo "50" e "×6"; peso do corpo só "×12"; tempo "45 s". Série que não existia da última vez: "—" com leitura "sem registro".
- **Campos:** Archivo **20 px** `tabular-nums`.
  - Meta: `font-semibold text-suggest`, #676e78, ≈5,1:1 sobre papel.
  - Feito: `font-extrabold text-iron`.
  - A troca de peso anima em 160 ms (fonte variável).
  - Avaliei Big Shoulders para o valor, mas não conferi se ela tem algarismos tabulares [HIPÓTESE]. A Archivo é a aposta segura, e 20 px evita o zoom do iOS, que acontece abaixo de 16 [de memória].
- **Altura e borda:** linha e campos `h-14` (56 px), borda 2 px `border-field` (#858c96, 3,39:1), `rounded-[6px]`.
- **✓:** 56×56, borda 2 px, ícone de 24 px.

**Estados:**

| Estado | Campos | ✓ | O que lê o leitor de tela | Movimento |
|---|---|---|---|---|
| **Pendente** | valores da meta em `text-suggest` 600 (carga de `initialLoad`, reps do placeholder `defaultReps`) | vazio, `border-field`, fundo papel | "Série 2 feita, caixa de seleção, não marcada" | — |
| **Preenchida** (mexeu, não marcou) | valor digitado em iron 800 | vazio, borda **iron** 2 px (a regra atual "falta marcar") | + descrição atual de `setRowDescription` | cor da borda 120 ms |
| **Feita** | iron 800 | cheio iron (#12151a), ✓ branco | "marcada" | `animate-stamp` 260 ms `cubic-bezier(0.16,1,0.3,1)`; vibração de 30 ms (atual) |
| **Recorde** | iron 800 | como a feita, mais o selo de 20 px atual no canto | + "Recorde de carga" (`textoTipoRecorde`) | selo e etiqueta com stamp 260 ms; vibração [40,60,120] (atual) |
| **Sem marcar entre feitas** (o que existe de "pulada") | meta em `suggest` | borda **tracejada** `border-dashed border-field` | "Série 2 ainda sem marcar" | — |
| **Editando** | anel de foco 2 px iron por fora, campo papel, cursor | — | nome atual `Carga da série 2` | faixa de ajuste entra em 160 ms (4.7) |

**Recorde na própria linha:** embaixo da linha, no fluxo (24 px), uma etiqueta `bg-borracha text-white`, `rounded-full px-2`, com troféu de 14 px e `text-xs font-bold uppercase` com o texto de `textoTipoRecorde`, por exemplo "Recorde de carga". Hoje o recorde na linha é só um círculo de 20 px. Com a etiqueta, o recorde passa a ser **palavra e ícone, não só cor**. O "recorde ao vivo" do rodapé (desenhado em `momentos.md`) segue igual.

**"Pulada" como estado de verdade:** o modelo não tem. Proponho não criar agora. A linha tracejada cobre o caso "marquei a 3 e esqueci a 2". No fim, o portão `finishGate = "pending"` já pergunta. No resumo, "2 séries não feitas" vem de `completudeLinha`. Um "Pular série" gravado só vale se o piloto mostrar que a pessoa quer registrar que pulou (P2, mexe no modelo e na medição).

### 4.7 Teclado e faixa de ajuste (sai o −/+)

**No toque (`pointer-coarse`), os −/+ saem da linha.** Com o foco num campo, aparece **embaixo da linha, dentro da página**, uma faixa de ajuste de 56 px:

```
360: │ [ −5 ][ −2,5 ][ +2,5 ][ +5 ]   [ Pronto ] │   chips 62×48, vão 6; Pronto 64×48
reps:│ [ −2 ][ −1 ][ +1 ][ +2 ]       [ Pronto ] │
```

- **Passos da carga:** saem do `step` que o exercício já tem (2×passo, passo); os rótulos acompanham ("−1", "+1" para halteres de 1 kg).
- **Nome para leitor de tela:** "Diminuir 2,5 kg", "Aumentar 1 repetição".
- **"Pronto"** tira o foco e fecha o teclado. É necessário porque o teclado decimal do iPhone não tem tecla de confirmar [de memória, não conferido].
- **Chips:** `secondary`, `h-12`, Archivo 16 600 `tabular-nums`. "Pronto" é `primary`.
- **Entrada:** `grid-template-rows: 0fr → 1fr` mais opacidade, 160 ms `cubic-bezier(0.16,1,0.3,1)`.
- **Saída:** 120 ms `cubic-bezier(0.4,0,1,1)`.
- **Movimento reduzido:** instantâneo (a regra global de 1 ms).
- **Linha visível:** a faixa fica no `li` da série, então o `useKeepFocusedRowVisible` atual mantém linha e faixa acima do teclado sem código novo [HIPÓTESE: o hook mede o elemento em foco; talvez precise mirar o `li`].
- **No mouse (`pointer-fine`), os −/+ continuam** como estão.

**Teclados:** carga `inputMode="decimal"` (como hoje). Reps `inputMode="numeric"`, que no iPhone abre o teclado só de números, sem vírgula [de memória]. Hoje as duas colunas usam `decimal` [MEDIDO].

**Por que embaixo da linha, e não grudada no teclado** (a régua C1 de `tarefas.md`): elemento fixo sobre o teclado depende de `visualViewport` e se comporta de jeito diferente no iPhone e no Android, e o `layout.tsx` não define `interactive-widget` [MEDIDO]. Dentro da página, a faixa vai junto com a linha que o hook já protege.

**Com teclado aberto, o rodapé recolhe.** Com o foco num campo do `main`, o rodapé ganha `data-editando` e desce (`translateY(100%)`, 160 ms). Volta ao perder o foco, em 200 ms. O descanso continua contando e apita no fim (o bipe atual). Assim sobra espaço para a linha e a faixa em qualquer aparelho.

### 4.8 O lugar da BarbellView

- **Onde:** sai do fim do bloco (linha 1599) e vai para **logo antes do cabeçalho das colunas**, depois da sugestão.
- **Formato compacto, uma linha de 48 px:** SVG de 160×40 à esquerda e, à direita, "Por lado: 15 + 2,5" (13 px, iron, `tabular-nums`) com "20 kg de barra" embaixo (12 px, steel). O texto vem de `platesFor`, que já existe.
- **Peso mostrado:** o da próxima série por marcar (`currentLoad`, como hoje).
- **Quando a carga muda** (faixa de ajuste ou digitação), a anilha nova entra com `anilha-nova` (520 ms); com movimento reduzido, sem animação.
- **Resultado:** com o bloco aberto e rolado para o topo pelo avanço automático, a barra fica na dobra nos dois tamanhos [ESTIMADO pelo quadro de 4.2]. Hoje fica atrás do rodapé [MEDIDO].
- **Durante o descanso** a barra não repete na faixa (não cabe a 360); a faixa diz a carga da próxima série em texto (4.9).

### 4.9 O timer de descanso

**Onde fica.** Numa faixa **fixa logo acima do rodapé**, dentro do mesmo contêiner fixo. O ResizeObserver atual mede os dois juntos, e o `main` recebe o `padding-bottom` e o `scroll-padding-bottom` da soma.

**Como não cobre conteúdo.** O conteúdo nunca fica preso atrás da faixa: o `padding-bottom` cresce junto (a lógica de `footH` atual). Quando a faixa aparece, o que está no topo da tela não se mexe, porque ela entra por baixo.

```
360 · 80 px de altura · fundo = corDaSessao(...).fundo · tinta = .tinta
│12│ 1:28                     │ [−15s] [+15s] [ Pular ] │12│
│  │ Depois: série 2 · 50 kg  │   56     56      72     │  │
```

- **Relógio:** `role="timer"`, `plate-type text-[2.5rem] tabular-nums`. Fica em 2,5rem porque o teste cobra essa classe, e é legível a um braço de distância [HIPÓTESE].
- **Leitor de tela:** o markup `sr-only` atual "Descanso" e "Depois: Série…" fica.
- **Linha visível embaixo do relógio:** "Depois: série 2 · 50 kg", 13 px, tinta a 85%, com `aria-hidden` para não repetir o `sr-only`.
- **Botões:** −15s, +15s e Pular passam de 52–53×44 [MEDIDO, relatório irmão] para **56×56** e 72×56, todos na tinta da cor. Sobre a cor, o fundo deles é a tinta a 12%.
- **Conta a 360:** 12 + bloco do relógio 140 + 56 + 6 + 56 + 6 + 72 + 12 = 360 [ESTIMADO].
- **Cor.** A faixa é o lugar onde a cor do treino vive na Sessão. É a resposta ao "1% de cor" do estudo anterior sem ocupar a tela inteira. Para E (branco) e F (cromo), a faixa ganha borda de cima de 2 px iron, para não sumir contra o papel do rodapé.

**Como some:**
1. **Tocar "Pular":** a faixa desce em 160 ms (`translateY(100%)`, `cubic-bezier(0.4,0,1,1)`). O foco vai para a próxima série por marcar (`focarProximaSerie`, regra de `correcao-revisao.r3`).
2. **O tempo acaba:** a faixa vira **iron** (fundo #12151a, texto chalk) com "Descanso acabou" e "OK", em 200 ms de `background-color`. Não usa o `warn-fill` amarelo de hoje, porque no Treino C (amarelo) a mudança não se veria. O bipe e a vibração seguem as regras atuais de `restPhase` (só se o fim for percebido em até 5 s).
3. **Marcar a próxima série:** o descanso daquela série termina, e um novo começa pelo `afterDonePlan` atual.
4. **Expirou** (10 min, regra atual): a faixa some sem aviso.

**Entrada:** 200 ms `translateY(100%) → 0`, `cubic-bezier(0.16,1,0.3,1)`. Movimento reduzido: sem deslize, aparece pronta.

**O relógio não anima entre segundos.** É um relógio, não um número que "sobe".

### 4.10 O rodapé

Rodapé fixo, `bg-paper/95 backdrop-blur`, borda de cima `border-rule`, padding `8px 12px` mais safe-area.

| Estado | O que tem | Altura |
|---|---|---|
| **Há série por marcar no exercício aberto** | `[Finalizar]` secondary 104×56 + `[Série 2 feita · 50 kg × 6]` primary 56, que ocupa o resto (224 a 360, 254 a 390) | 72 |
| **Exercício aberto completo, outro com série pendente** | `[Finalizar]` + `[Ir para 3 · Rosca direta]` secondary | 72 |
| **Nenhuma série por marcar** | `[✓ Finalizar treino]` primary, largura total | 72 |
| **Descanso correndo** | faixa de descanso (80) por cima de uma das linhas acima | 152 |
| **Editando (teclado aberto)** | recolhido | 0 |
| **Rascunho não coube / erro** | a linha `role="status"` atual (`textoRascunhoNaoCoube`) acima dos botões | +24 a 48 |
| **Treino livre vazio** | `[+ Adicionar exercício]` primary, largura total | 72 |

**O botão da vez** ("botão grande para concluir a série", do PDF):
- **Texto:** "Série 2 feita" em 16 px 700, e "50 kg × 6" em 13 px, chalk a 80%, à direita.
- **Nome para leitor de tela:** "Marcar a série 2 de Remada curvada com barra como feita: 50 kg, 6 repetições".
- **Ação:** chama o mesmo `onDone(i)` do ✓ da linha. Vale tudo o que já existe: reps assumidas, recorde, descanso, avanço.
- **Depois de marcar:** o texto troca para a próxima série com um esmaecimento de 120 ms.
- **A série-alvo:** sai de uma função pura nova, `botaoDaVez(session, openUid)`, ao lado de `nextPendingIndex`. Ela devolve `{tipo:"serie", ex, i, rotulo, detalhe} | {tipo:"ir", ex} | {tipo:"finalizar"} | {tipo:"adicionar"}` e é testada.
- **Risco:** marcar a série com os valores da meta quando foi feita outra coisa. É o mesmo risco do ✓ de hoje. Os valores estão escritos no botão, e desfazer é tocar o ✓ da linha [HIPÓTESE: testar no piloto se a duplicação com o ✓ confunde].

**"Finalizar" secundário enquanto há séries por fazer:** abre o portão atual (`finishGate`). Deixa de ser o maior bloco preto da tela (cel-36). Quando tudo está feito, vira o primary de largura total, no mesmo lugar.

### 4.11 Offline e "salvar"

- **Hoje:** o rascunho já é gravado no aparelho a cada mudança, e o treino funciona sem rede depois da primeira visita [MEDIDO pelo relatório irmão]. O que falta é **dizer**.
- **Proposta:** em `/sessao`, a `OfflineBar` não aparece. No lugar dela, a linha embaixo do título do cabeçalho troca "1 de 25 séries" por "Sem internet · tudo salvo neste celular", com ícone `WifiOff` de 12 px. Com isso o aviso fica no cabeçalho fixo e não sai da tela.
- **Com conta na nuvem:** "Sem internet · salvo neste celular, enviado quando voltar". É o mesmo sentido do texto atual da `OfflineBar`.
- **Sem confirmação de "Salvo" a cada série:** silêncio quer dizer que está tudo certo. O erro já tem frase própria (`textoRascunhoNaoCoube`).
- **A janela sem proteção na primeira abertura** (relatório irmão) não é desta frente.

### 4.12 "Trocar só hoje" separado de "Mudar a ficha"

- **"Trocar só neste treino":** continua botão no bloco, como hoje. Mantenho este texto, não o "Trocar só hoje" do PDF: um treino pode passar da meia-noite, e o texto está testado em `session-flow.test.ts`.
- **Folha de ações (`ActionSheet`) do ⋯ do exercício, em três linhas de 48 px:**
  1. "Trocar só neste treino" (o mesmo da linha; útil quando o botão está travado, com a nota `SWAP_BLOCKED_NOTE`).
  2. "Mudar na ficha":
     - **sozinho:** `Dialog` "Mudar a ficha agora? O treino de agora fica guardado neste celular." com os botões "Abrir a ficha" e "Voltar ao treino". Abre `/treinos/[id]`;
     - **acompanhado:** "A ficha é da Camila. Peça a mudança a ela." com "Falar com Camila", que abre o WhatsApp com o texto "Oi, Camila. Queria trocar {exercício} na minha ficha." O texto tem só o nome do exercício e não passa pela medição.
  3. "Tirar deste treino" (o atual).
- **Alternativa mais elegante (P2):** no resumo, depois de uma troca feita só neste treino, oferecer "Manter a troca na ficha? Remada curvada → Remada baixa". O `swapInDraft(..., { registrar })` já registra a troca.

### 4.13 Uso com uma mão

Mapa a 390×844, mão direita [ESTIMADO, pela regra de bolso das zonas do polegar; de memória, não conferido]:

| Zona | O que fica nela |
|---|---|
| **Fácil (último terço, y > 560)** | botão da vez, Finalizar, −15s/+15s/Pular, faixa de ajuste quando a linha em edição está embaixo |
| **Alcance (meio, y 300–560)** | linhas de série, ✓ na borda direita (x 310–378), "+ Série", troca, ⋯ |
| **Difícil (topo, y < 200)** | faixa de exercícios (navegação ocasional), X de sair (raro e destrutivo: longe é bom), som |

Para canhotos, o ✓ à direita é um alongamento. O botão da vez de largura total resolve para os dois lados. Uma preferência de lado não entra agora.

### 4.14 Carregando, vazio, erro

- **Carregando:** cabeçalho borracha completo (sem números), mais três linhas `Skeleton` de 56 px. Dura pouco: o rascunho é lido do aparelho [HIPÓTESE].
- **Vazio** (treino livre sem exercício): "Nenhum exercício ainda." e o rodapé com "+ Adicionar exercício", que abre o `ExercisePicker` atual com `focarBusca={false}`.
- **Erro ao gravar:** a frase atual (`textoRascunhoNaoCoube`) na região viva do rodapé, que fica sempre montada (o teste cobra).
- **Erro de página:** o `error.tsx` do painel.

---

## 5. Movimento

| O quê | Duração | Curva | Com `prefers-reduced-motion` |
|---|---|---|---|
| ✓ marcar (stamp) | 260 ms | `cubic-bezier(0.16,1,0.3,1)` (token atual) | 1 ms (regra global) |
| Etiqueta de recorde | 260 ms (stamp) | idem | 1 ms |
| Peso da fonte Meta→Feito | 160 ms | `ease-out` | 1 ms |
| Faixa de ajuste: entra / sai | 160 / 120 ms | `cubic-bezier(0.16,1,0.3,1)` / `cubic-bezier(0.4,0,1,1)` | 1 ms |
| Faixa de descanso: entra / sai | 200 / 160 ms | idem | 1 ms |
| Descanso acabou (cor → iron) | 200 ms | `ease-out` | 1 ms |
| Rodapé recolhe / volta (teclado) | 160 / 200 ms | idem | 1 ms |
| Texto do botão da vez | 120 ms (esmaecimento) | `linear` | 1 ms |
| Anilha nova (barra, semana) | 520 ms (token `anilha-nova`) | `cubic-bezier(0.16,1,0.3,1)` | 1 ms |
| Faixa de exercícios, rolar até a placa | `smooth` | do navegador | `behavior:"auto"` |
| Números (volume no resumo) | 700 ms a partir do valor anterior (`AnimatedNumber` atual) | atual | atual |

**Regras gerais:**
- Nenhum número sai de zero.
- Os números do Hoje não animam na entrada.
- O relógio não anima.
- A regra global de `globals.css` já leva tudo a 1 ms; a única coisa a acrescentar no JS é o `behavior` do `scrollIntoView`.

---

## 6. Contraste (AA)

| Par | Contraste | Mínimo | Fonte |
|---|---|---|---|
| Barra de progresso atual #12151a sobre #2d2d2d | **1,33:1** | 3:1 | [MEDIDO cor, ESTIMADO conta] |
| Meta `suggest` #676e78 sobre papel | ≈5,1:1 | 4,5:1 | [DESIGN.md] |
| Borda `field` #858c96 sobre papel | 3,39:1 | 3:1 | [DESIGN.md] |
| Placa aberta azul B #1e4fd0 sobre borracha | ≈2,7:1, por isso o anel chalk | 3:1 | [MEDIDO cor, ESTIMADO conta] |
| Borda da placa pendente, chalk 45% sobre borracha | ≈4:1 | 3:1 | [ESTIMADO] |
| Chalk sobre azul B (faixa de descanso) | ≈6:1 | 4,5:1 | [ESTIMADO] |
| Tinta sobre A, C, D, E e F na faixa | não conferido; vem de `CorDoTreino.tinta`, guardada por `color-usage.test` | 4,5:1 | [HIPÓTESE] |

---

## 7. O que muda no código

### 7.1 Por arquivo e região

| Arquivo · região | Muda | Reaproveita |
|---|---|---|
| `hoje/page.tsx` · h1 e data (topo) | tamanho do h1 para `text-[1.75rem]` | — |
| `hoje/page.tsx` · seção "Treino em andamento" | **sai**; os dados do rascunho passam ao campo como prop | `readDraftInfo`, `decidirRascunho` |
| `hoje/page.tsx` · cartão `data-hoje="registrado"` | vira o modo `feito` do campo, mantendo `data-hoje`, o `<details>` e o texto "Começar o treino C agora" | `SendToCoach`, `duracaoTexto` |
| `hoje/page.tsx` · Panels "Recordes recentes" (≈l.659) e "Dieta" (≈l.684), link "Último treino" (≈l.711) | os dois Panels viram uma lista; o link sai | dados de `TargetsList` (o import de `diet-read` já existe) |
| `components/treino-visual.tsx` · `CampoDoTreino` | prop `modo: "comecar" \| "continuar" \| "feito" \| "semana-batida" \| "sem-ficha"`; título a 2,25rem; um acordeão só | `SeletorDeDia`, `LetraDoTreino`, `corDoDia` |
| `components/treino-visual.tsx` · `BarraDaSemana` | variante `superficie="escura"` para o campo "feito" | SVG, `anilha-nova` |
| `sessao/page.tsx` · cabeçalho (≈l.932–980) | sai a barra de progresso e a linha de volume; entram a faixa de exercícios e a linha offline | `LetraDoTreino`, relógio, som |
| `sessao/page.tsx` · rodapé (≈l.1023–1168) | botão da vez; Finalizar secundário até o fim; faixa de descanso na cor (80 px, botões 56); estado final em iron; recolhe com o teclado | `restPhase`, `RestTimer`, ResizeObserver, `focarProximaSerie`, `finishGate` |
| `sessao/page.tsx` · `ExerciseBlock` (≈l.1365–1636) | aberto de ponta a ponta; "Descanso" na linha do esquema; a linha "Última vez" sai para a coluna; `cols` (l.1377) novo; linhas (≈l.1478–1545) a 56 px; ✓ 56; etiqueta de recorde; BarbellView de l.1599 para depois da sugestão (≈l.1462) | `setRowState`, `setRowDescription`, `defaultReps`, `linhaDaSugestao`, `swapCopy`, `canSwap` |
| `sessao/page.tsx` · `NumberCell` (≈l.1646–1722) | `h-14`, valor 20 px; −/+ só em `pointer-fine`; faixa de ajuste no foco; reps `inputMode="numeric"` | lógica de texto em digitação, limites, sugestão × confirmado |
| `components/brand.tsx` · `BarbellView` | prop `compacta` (SVG 160×40, legenda ao lado) | `platesFor` |
| `components/pwa.tsx` · `OfflineBar` | não aparece em `/sessao` (modo foco) | `useOnline` |
| `lib/domain/session-flow.ts` | funções puras novas: `botaoDaVez()`, `anteriorDaSerie(last, i, unit)` (texto "50" / "×6" / "—") | `nextPendingIndex`, `completedSets` |
| novos: `components/sessao/faixa-de-exercicios.tsx`, `botao-da-vez.tsx`, `faixa-de-ajuste.tsx` | peças sem cor de recorde | `Button`, `IconButton`, `cx` |

**O que não muda:** `ui.tsx` (o `Button` lg já tem h-14; `IconButton` é size-11), `exercise-picker.tsx`, `Summary`, `AnimatedNumber`, o wake lock, o áudio, o rascunho e a medição.

### 7.2 Riscos de regressão por teste

| Teste | O que ele crava | O que acontece com o desenho | O que fazer |
|---|---|---|---|
| `sessao-academia.b3.test.ts` | recorte da faixa de descanso com as classes `flex-wrap sm:flex-nowrap`, `grow min-w-0 sm:flex-1`, `ml-auto flex shrink-0 gap-1.5 sm:gap-2`, `max-sm:min-w-11 max-sm:px-2`; `role="timer"` com `text-[2.5rem]`; `NumberCell` com `@container` → `flex h-12`, −/+ com `@max-[7rem]:hidden`, input `w-full min-w-0` | **quebra:** botões de 56, `h-14`, −/+ só no mouse | atualizar no mesmo commit, mantendo a intenção ("nada vaza a 360"; "o input nunca é espremido pelos botões") e cravando as classes novas. Manter `text-[2.5rem]` e o `sr-only` evita parte da mudança |
| `sessao.r4.test.ts` | `{textoUltimaVez(lastDated, { exerciseId: log.exerciseId, unit })}` presente na tela; `colunaDasReps` no `col-head` com `id={colRepsId}`; `label={\`${UNIT_LABEL[unit].column} da série ${i + 1}\`}`; subtítulo do bloco fechado sem `truncate` | **quebra** a primeira, se a linha "Última vez" sair da tela | trocar por `anteriorDaSerie(` mais o cabeçalho com a data. O resto continua valendo (manter `id`, `label` e o subtítulo `num block text-xs text-steel`) |
| `correcao-revisao.r3.test.ts` | Pular/OK levam o foco por `focarProximaSerie` | continua, se o botão da vez não virar o alvo do foco | não mudar o alvo |
| `correcao-revisao.mb.test.ts` / `sessao.r4` | `<ExercisePicker … focarBusca={false} grupoInicial={swapUid ?` | não muda | — |
| `session-telas.r3.test.ts` | `segundosNaTela(...)`, `resumoParaGuardar`, placeholder da anotação, "Senti dor em algum exercício", nada de `track(` com dor | não muda, se o relógio continuar pela mesma função | — |
| `color-usage.test.ts` | lista de arquivos que podem usar as cores de recorde | quebra, se a etiqueta de recorde for para um arquivo novo | deixar a etiqueta em `sessao/page.tsx` ou incluir o arquivo na lista |
| `grafo.b1.test.ts` | `hoje/page.tsx` e `sessao/page.tsx` sem `generator.ts` no caminho; o Hoje sem `nutrition-base` | componentes novos não podem importar daí | conferir os imports novos |
| `brand.u7b.test.ts` | `BarbellView` | prop nova `compacta` | acrescentar caso, sem mudar o padrão |
| `session-flow.test.ts` | texto de `swapCopy` ("Trocar só neste treino") | não muda (mantenho o texto) | — |
| `hoje-tela.r3.test.ts` | `data-hoje="registrado"`, `<details>` com "Começar o treino C agora", **nenhum h-14 no cartão registrado**, `aria-labelledby="proximo"`, `aria-label="Escolher dia"`, `aria-label="Sua semana"`, textos de pausa | o modo "feito" precisa manter tudo; "Enviar para a Camila" fica com **h-12** | renderizar o modo "feito" com os mesmos atributos |
| `hoje-ordem.b3.test.ts` | `?dieta`/`?personal` antes do campo; `?ficha`/`?nova` depois | não muda | — |
| `hoje.r4.test.ts` | recado com `ph-no-capture` depois de "Começar treino"; convite de retomar; "Semanas seguidas" só com 2 ou mais | a lista mantém a ordem (campo → Camila) | — |

**Conferir antes de começar:** rodar `grep -rn "Treino em andamento\|Continuar treino" src --include=*.test.ts` deu zero ocorrência [MEDIDO]. Fundir a seção de andamento não quebra teste de texto; quebra só o que for de renderização (`hoje-tela.r3`), e esse precisa ser lido de novo antes do commit.

### 7.3 Ordem sugerida

Os prazos são [ESTIMADO], para uma pessoa que conhece o código.

1. **Lote 1 (P0, cerca de 1 dia):**
   - Hoje com um botão só no andamento;
   - ✓ 56×56 e campos `h-14`;
   - BarbellView compacta e no alto;
   - aviso offline no cabeçalho.
2. **Lote 2 (P0/P1, cerca de 2 dias):** rodapé com o botão da vez e o Finalizar secundário; faixa de descanso na cor, com estado final em iron. Inclui `botaoDaVez()` e os testes.
3. **Lote 3 (P1, cerca de 2 dias):** faixa de exercícios; coluna "Última" (`anteriorDaSerie()` e o teste r4 atualizado); faixa de ajuste e saída dos −/+ no toque (teste b3 atualizado).
4. **Lote 4 (P1, cerca de 1,5 dia):** lista do Hoje; estado "feito" no campo; estados "sem ficha" e "semana batida".

**Depois de cada lote,** rodar de novo `out/sessao-hoje/medir.js`. Critérios de aceite:
- a 360×780, ✓ ≥ 56×56;
- primeira série e botão da vez visíveis sem rolar, com o exercício aberto;
- BarbellView inteira acima do rodapé (`barraCoberta: false` com 0 px escondidos);
- no Hoje em andamento, exatamente um botão ≥ 56 na dobra;
- rodapé parado ≤ 72 px;
- do Hoje à primeira série, os mesmos 2 toques de hoje [MEDIDO pelo relatório irmão].

---

## 8. Discordâncias

1. **PDF, "Anterior | Meta | Feito na mesma linha":** concordo em parte.
   - **Anterior por série:** sim. Vale os 52 px quando os −/+ saem.
   - **Meta e Feito em colunas separadas:** não. A 360 seriam três colunas numéricas mais o ✓, cerca de 60 px por campo [ESTIMADO], pouco para "102,5" num alvo de 56. Meta e Feito são o mesmo campo em dois estados (cinza 600 → iron 800).
   - **O relatório irmão `tarefas.md`** recusa a ideia inteira. Discordo dele na coluna "Última".
2. **Estudo anterior (item 4) e `momentos.md`, "descanso em tela cheia":** discordo.
   - O descanso é quando a pessoa ajusta a carga da próxima série e confere a anterior. A tela cheia esconde isso e cobra um toque para voltar.
   - Com o celular no bolso ninguém vê a tela cheia; o bipe e a vibração é que avisam.
   - A faixa de 80 px na cor do treino é o "momento" com cor, sem tirar o contexto.
   - Fico perto da C13 de `tarefas.md` (faixa de 96). Escolho 80 porque o relógio segue em 2,5rem e os botões em 56 (12 + 56 + 12).
3. **`tarefas.md` C1, régua grudada no teclado:** concordo com tirar os −/+ do toque, mas a régua deve ficar embaixo da linha, dentro da página, e não fixa sobre o teclado. Motivos em 4.7: `visualViewport` diferente entre iPhone e Android, e falta de `interactive-widget`.
4. **PDF, "Trocar só hoje":** mantenho "Trocar só neste treino". É mais exato (um treino pode virar a meia-noite) e já está testado. "Mudar a ficha" vai para o ⋯ (4.12). Na substância, concordo.
5. **PDF sobre o Hoje:** o "uma ação grande" já existe no dia comum [MEDIDO, CTA de 56 em y438]. A crítica vale para o andamento, o "feito" e a metade de baixo, não para o topo. O campo do treino deve ficar.
6. **PDF, "check-in embaixo":** não existe check-in do aluno [MEDIDO, marcado como Entrega 2]. Desenho o lugar dele ("Com a Camila") em vez de fingir uma tela.
7. **Estado "dia de descanso" (pedido da frente):** o app não tem esse conceito [MEDIDO]. Só proponho o que `week.met` permite dizer, e deixo o descanso de verdade para quando a ficha tiver dias da semana.
8. **DESIGN.md, "não trocar o rodapé da Sessão para combinar sem medir de novo a leitura entre séries":** a mudança aqui não é para combinar; é porque a ação mais forte do rodapé está errada [MEDIDO, cel-36]. A regra pede medir de novo, e 7.3 traz os critérios. Ainda assim, isso deve ir para teste no piloto.
9. **Estudo anterior, "BarbellView pequena abaixo da dobra":** concordo com o diagnóstico, agora medido (inteira coberta a 360). Discordo de aumentar: a solução é subir e compactar.
10. **PDF diz que o repositório é só o blog:** errado [MEDIDO]. O app inteiro está em `app/`.

---

## 9. O que não foi verificado

- **Aparelho real** (iPhone e Android): teclado de verdade, `visualViewport`, o teclado decimal do iPhone sem tecla de confirmar [de memória], zoom em campo de 16 px [de memória], `backdrop-blur` em Android fraco.
- **Leitor de tela** (VoiceOver e TalkBack) na linha nova, na faixa de exercícios e no botão da vez.
- **Algarismos tabulares** da Big Shoulders e da Archivo.
- **Contraste da tinta** sobre as cores A, C, D, E e F na faixa de descanso. Só calculei B.
- **Zonas do polegar:** regra de bolso de memória, sem medição com pessoas.
- **Concorrentes** (Strong, Hevy etc.) com coluna "Anterior" e botão de série: de memória, não conferido nesta frente. Não uso como argumento.
- **Estados sem ficha e treino livre:** não medidos ao vivo, só lidos no código.
- **Modo com conta na nuvem e o personal "Ver como aluno":** só a demonstração do aluno foi usada.
- **320 px:** só por conta, sem captura.
- **Um aluno acompanhado sem ficha:** não conferi se o app sabe que existe personal nesse caso.
- **A duplicação botão da vez × ✓ da linha:** se confunde ou ajuda é pergunta para o piloto.

---

## 10. Riscos

- **Testes que leem o fonte com regex** (seção 7.2) quebram se a refatoração mexer nos trechos cravados. A mudança tem de vir com o teste atualizado no mesmo commit, mantendo a intenção, e não apagando a regra.
- **Botão da vez marca com a meta:** pode registrar reps que não foram feitas, se a pessoa não olhar. É mitigado por mostrar "50 kg × 6" no botão e pelo desfazer no ✓. Medir no piloto quantas séries são desmarcadas logo depois de marcadas.
- **Sem −/+ no toque:** quem usava o "+" para subir 2,5 kg passa a precisar de dois toques (campo e chip). É mitigado pela faixa de ajuste. Vale observar no piloto.
- **Cabeçalho mais alto** (+20 a 32 px): é compensado pela saída da linha "Última vez" e do "Descanso" do pé do bloco. Se a conta não fechar a 360, a faixa de exercícios pode recolher ao rolar para baixo (P2).
- **Rodapé que recolhe com o teclado esconde o relógio do descanso:** o bipe continua, mas quem não usa som perde o aviso visual enquanto digita.
- **Fundir "em andamento" no campo** tira o atalho para começar outro treino com rascunho aberto. Por isso existe o "Descartar e escolher outro treino" com diálogo: ação destrutiva, texto exato em 3.3-B.
- **Faixa branca (E) e cromo (F)** sobre o rodapé de papel: sem a borda iron, somem.
- **Página de 2192 linhas:** extrair peças para arquivos novos reduz o risco a médio prazo, mas mexe na lista de `color-usage` e no `grafo`. Fazer só o necessário em cada lote.
