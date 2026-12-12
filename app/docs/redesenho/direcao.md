# Redesenho com impacto: direção "Chão de academia"

Dezembro de 2026. Responde ao pedido do dono: o app está genérico e sem impacto
comparado aos concorrentes, e precisa ser bom para o aluno e para o personal.

Este documento traz só a proposta de direção e as maquetes. **Nada do código do
app foi alterado.** A implementação está planejada em fases no fim do documento.

Etiquetas usadas no texto:
- **MEDIDO**: veio de captura, contagem ou conta feita nesta rodada.
- **ESTIMADO**: conta aproximada.
- **HIPÓTESE**: precisa de teste com personais e alunos.

---

## 1. Diagnóstico

### O que os outros fazem (MEDIDO: 31 apps, capturas públicas da App Store BR)

Capturas de 17 apps de personal (MFIT, Trainerize, Hevy Coach, Kroppo, EVUX,
Tecnofit e outros), 10 de aluno (Hevy, Strong, Fitbod, Smart Fit, Gravl e outros)
e 4 de marca (Nike Training Club, Strava, WHOOP, Gentler Streak).

Padrões que se repetem:

1. **Fundo escuro é o mínimo da categoria.** Predomina sobretudo nas plataformas
   brasileiras de personal (Kroppo, EVUX, Dufit, AURA, PumpFit, TrainEx, Pacto) e
   aparece em Fitbod, Gravl, Boostcamp, Lyfta, MacroFactor, Ladder e WHOOP.
2. **Corpo e mídia de exercício.** Fitbod, Hevy, Lyfta, MacroFactor e PumpFit usam
   mapa muscular. MFIT ("+1800 exercícios em vídeo"), Lyfta e JEFIT usam vídeo e foto.
3. **Um número enorme por tela:** WHOOP 75%, Fitbod 43%, Boostcamp 93.0,
   Gravl "Pontuação de Força 240".
4. **Na loja, cada quadro vende um benefício:** título grande, celular inclinado,
   fundo de cor.
5. **O personal brasileiro compra:**
   - todos os alunos num só lugar;
   - acompanhar quem treinou;
   - cobrança e Pix;
   - vídeo de exercício;
   - IA que monta treino;
   - app com a sua marca.

### Onde o nosso app está genérico

- **A página inicial já tem identidade** (no ar desde 0bb551e). O problema está
  nas telas do app.
- **A tela Hoje já tinha a cor do treino.** O resto é formulário claro: cartões
  brancos, texto, nenhum corpo e números pequenos.
- **A Sessão parece planilha.** O peso não se destaca e a barra não aparece.
- **O painel do personal parece cadastro:** um cartão por aluno, sem leitura da
  semana. É o personal quem decide se o produto fica, e é a tela mais fraca.

A folha `folhas/1-antes-depois-aluno.jpg` mostra o antes ao lado do depois, para o
aluno. A `folhas/2-antes-depois-personal.jpg` faz o mesmo para o personal.

### Onde discordo (e por quê)

- **Ficar só escuro não resolve.** Escuro é o mínimo da categoria. O que
  diferencia é o mundo: anilha de verdade, barra montada, corpo, relógio de box e
  quadro da turma. Escuro sem isso vira "mais um Kroppo".
- **Não copiar a estética de "bro" da EVUX** (foto de musculoso, vermelho
  agressivo).
  - Afasta o público feminino, que é grande na base de personal.
  - Envelhece rápido.
- **Sem ranking público entre alunos.** Comparar alunos expõe dado de saúde (LGPD)
  e desmotiva quem está começando. O "placar" proposto é só do personal, não é
  vitrine entre alunos.
- **IA, financeiro e vídeo são decisões de produto, não de visual.** O redesenho
  não depende deles. A mídia de exercício fica para decisão própria (ver §6).

---

## 2. A direção: "Chão de academia"

**A cena de uso:**
- **O aluno** está na academia com luz baixa e o celular no banco entre uma série e
  outra.
- **O personal** abre entre uma aula e outra, no celular. À noite, monta fichas no
  computador.

Daí o fundo escuro, os números grandes e um toque por ação.

Peças do mundo (todas desenhadas por nós, sem foto):

| Peça | O que é | Onde aparece |
|---|---|---|
| Borracha | Piso preto granulado (#0c0d0e com ruído de 5%) | Fundo de tudo |
| Anilha (bumper) | Anilha de frente: aro, sulco, cubo de aço, letra e kg em relevo | A=25 vermelha, B=20 azul, C=15 amarela, D=10 verde |
| Cor do dia | A cor do treino ocupa o topo do Hoje, o descanso e o fim | Hoje, Descanso, Fim |
| Barra montada | Barra vista de lado com as anilhas de cada lado | Sessão: "barra de 20 + 15 + 1,25 de cada lado" |
| Placa de máquina | Corpo com os músculos do treino acesos | Hoje, Sessão, Evolução, Ficha, editor |
| LED de box | Relógio de 7 segmentos, com os segmentos apagados ao fundo | Só tempo: relógio da sessão e descanso |
| Carimbo "Pago" | "Pagar o treino", gíria de academia | Fim do treino |
| Placar | Grade alunos × 7 dias com a anilha de cada treino feito | Painel do personal |

### Para o aluno (folha 3)

| Tela | O que muda |
|---|---|
| Chegada da ficha (/abrir) | A, B e C viram anilhas, cada uma com o corpo do treino. "Sem cadastro, fica tudo neste celular" continua em destaque. |
| Hoje | Campo inteiro na cor do treino, anilha grande, corpo de costas aceso e um botão branco. |
| Sessão | Peso em 46 px, barra montada, "subiu 2,5 kg" com a última vez, ✓ de 56 px e botão "Feita · 52,5 × 6". Trocar, Senti dor e Anotar continuam na tela. |
| Descanso | LED de 104 px no campo azul (ESTIMADO: legível a uns 2 m), com −15, +15 e Pular. |
| Recorde | Placa amarela no topo, sem confete: "+2,5 kg · 3º recorde do mês". |
| Fim | Carimbo "PAGO", 52 min, 25 séries e 6.330 kg em números grandes, a semana em 2 de 3 e "Enviar para a Camila" em verde WhatsApp. |
| Evolução / Semana | Corpo de frente e de costas, cada músculo na cor do treino que o trabalhou. |

### Para o personal (folha 2)

- **Alunos (celular):**
  - fila "Precisa de você" (dor relatada, ficha vencendo, sumiu, anamnese
    respondida), com o botão certo em cada linha: Ver, Renovar, Chamar no WhatsApp
    ou Montar;
  - "Placar da semana" logo abaixo.
- **Página do aluno:**
  - semana em 2/3 com o corpo aceso;
  - cargas com minigráfico ("Remada curvada 52,5 · +7,5 kg");
  - o que o aluno mandou, incluindo comentário e dor.
- **Editor de ficha (computador):**
  - abas A/B/C com a anilha;
  - lista com séries, reps, carga e descanso;
  - **corpo que acende sozinho** conforme os exercícios;
  - ao lado, a tela exata que o aluno vai ver, e o botão "Enviar para a Beatriz".

### Vitrine (folha 4)

Cinco quadros 4:5 (1080×1350) para o carrossel do Instagram e para a página
inicial. Um benefício por quadro, como fazem os concorrentes na loja:

1. "Seu treino. Na cor do dia."
2. "A carga certa, anilha por anilha."
3. "Treino pago. No seu WhatsApp."
4. "Seus alunos num quadro só."
5. "Monta a ficha. Manda no WhatsApp."

Todos os textos descrevem o que o produto faz, ou fará quando estas fases forem
implementadas.

---

## 3. Viabilidade (MEDIDO no código e nos arquivos)

**Corpo que acende sozinho: dá para fazer sem dado novo.**
- Os 202 exercícios de `src/lib/domain/exercises.ts` já têm `group` e `secondary`.
- Basta uma tabela de 13 entradas, de `MuscleGroup` para as partes do desenho:
  - peito → chest; costas → upper-back + trapezius; ombros → deltoids;
  - posteriores → hamstring; glúteos → gluteal; e assim por diante.

**Desenho do corpo**
- Origem: `react-muscle-highlighter` 1.2.0, licença MIT. A licença está em
  `maquetes/LICENSE-corpo-MIT.txt`.
- Usamos só os traçados, convertidos em dado; o pacote não entra.
- Peso de cada vista (gzip):

| Vista | Tamanho |
|---|---|
| Feminino, frente | 12,7 KB |
| Feminino, costas | 9,0 KB |
| Masculino, frente | 10,4 KB |
| Masculino, costas | 9,0 KB |

- Carregar só a vista usada, fora do caminho do LCP.

**Fonte LED**
- DSEG7 Classic Bold, licença OFL-1.1, 5,1 KB.
- Só para tempo. O leitor de tela recebe o tempo por extenso (`aria-label`).

**Contraste** (texto principal e secundário sobre a borracha; cor da anilha contra
a tinta usada nela)

| Par | Contraste |
|---|---|
| Texto principal | 17,5:1 |
| Texto 2 | 8,7:1 |
| Texto 3 | 6,1:1 (5,1:1 sobre piso 2) |
| A com branco | 4,86:1 |
| B com branco | 5,72:1 |
| C com tinta escura | 11,6:1 |
| D com branco | 4,77:1 |

Todos passam AA para texto normal.

**Celular**
- Maquetes conferidas a 390 e a 360 px, sem estouro horizontal.
- Alvos de toque: mínimo de 44 px; botão principal de 56 px.

---

## 4. O que não muda

O redesenho é de visual e de hierarquia. As funções do app ficam onde estão:

**Na sessão**
- ajuste ± de carga e reps;
- Trocar só neste treino;
- Senti dor;
- Anotação;
- biset;
- cardio;
- cronômetro com som.

**No app como um todo**
- funciona offline;
- os dados do aluno vão no link (`#d=`) e nunca passam pelo servidor;
- os textos já aprovados (CREF, autorização LGPD no /abrir) continuam;
- os eventos do PostHog continuam com os mesmos nomes, para o painel do piloto
  não quebrar.

**O placar do personal usa dado que já existe:** os treinos que o aluno manda pelo
link, os mesmos de "Mandaram treino na semana". Se o aluno não manda, a célula
fica vazia. Isso deve aparecer na tela ("0/3 · nada recebido"), nunca como "não
treinou".

---

## 5. Hipóteses de impacto (para medir no piloto)

| Hipótese | Métrica (painel do piloto) | Por quê |
|---|---|---|
| A tela de fim com "Pago" e o botão verde aumenta os envios ao personal | % de sessões finalizadas que geram envio | Hoje o envio compete com o resto da tela |
| A barra montada reduz erro e tempo entre séries | Tempo médio entre séries; correções de carga | Tira a conta de cabeça |
| A fila "Precisa de você" faz o personal voltar ao painel | Personais ativos por semana; cliques em Chamar/Renovar | Dá motivo para abrir o painel todo dia |
| Os quadros da vitrine convertem melhor que a página atual | Clique em "Começar" vindo do Instagram (utm) | Mesmo formato da categoria, com benefício concreto |

---

## 6. Decisões para o dono

1. **Aprovar a direção "Chão de academia"**, ou pedir ajustes nas maquetes.
2. **A página inicial deve ficar escura também?**
   - Recomendo **sim, só a primeira dobra**: os quadros da vitrine no lugar do
     título atual. O miolo continua no "papel" claro.
   - Custo: mexe no que foi publicado em ac07b38 e 0bb551e. Precisa de novo A/B
     do LCP.
3. **Mídia de exercício** (vídeo ou foto do movimento). Opções:
   - (a) o personal grava o próprio vídeo, que é o mais forte para a marca dele;
   - (b) encomendar um pacote;
   - (c) gerar, o que é pago e precisa de aprovação.

   O banco gratuito mais citado (free-exercise-db) tem origem duvidosa das
   imagens: **não recomendo usar.**
4. **Pendentes do estudo anterior:**
   - R0-D: tirar o editor de cardápio do personal;
   - quando começa o piloto. Recomendação: depois de R4 + R5 ou, se aprovado,
     depois das fases R1 e R2 abaixo.

---

## 7. Plano de implementação (proposta)

Cada fase passa pelos mesmos portões das rodadas anteriores antes de publicar:
- tsc e vitest;
- QA no navegador a 360 e 390 px;
- roteiros antigos sem falha;
- A/B de LCP sem piora;
- conferência ao vivo.

| Fase | Escopo | Tamanho (ESTIMADO) |
|---|---|---|
| R1 | Tokens escuros e componentes `Anilha`, `Corpo`, `Barra`, `Led`; mapa músculo → desenho com teste | Médio |
| R2 | Sessão, Descanso, Recorde e Fim (o laço do aluno) | Grande |
| R3 | Hoje, /abrir e Evolução (corpo da semana) | Médio |
| R4 | Personal: Alunos (fila + placar) e página do aluno | Grande |
| R5 | Editor de ficha no computador com a prévia do aluno | Grande |
| R6 | Primeira dobra escura na página inicial e quadros da vitrine | Pequeno |

Recomendo R1 → R2 → R4 primeiro: são o laço do aluno e o que o personal vê.

---

## Arquivos

**`folhas/`**
- 1 e 2: antes × depois, do aluno e do personal;
- 3: a jornada do aluno;
- 4: a vitrine;
- 5: o kit.

**`telas/`**: cada tela a 390 px, em 2x. As versões de 360 px estão em
`telas/360/`.

**`vitrine/`**: os 5 quadros em 1080×1350.

**`maquetes/`**
- HTML das telas: `aluno.html`, `personal.html` e `vitrine.html`. Abrem direto no
  navegador.
- `kit.css`: tokens. `kit.js`: as peças desenhadas.
- `corpo.js`: o desenho do corpo.
- `render.js`: o script do Playwright que gera as imagens.

As capturas dos concorrentes **não** estão no repositório: são imagens de
terceiros, usadas só para estudo.
