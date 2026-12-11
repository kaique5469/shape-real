# O lado do personal: a segunda de manhã no Shape Real

Estudo para o dono, em 11/12/2026. É só estudo: nada foi alterado no repositório.
Frente: telas do personal (`/alunos`, página do aluno, envio da ficha, modelos, conta) e o acompanhamento (check-in, retorno dos treinos).

**Legenda das marcas**

| Marca | Significado |
|---|---|
| **MEDIDO** | Vi ou medi agora: no código, no site no ar (só na demonstração e com a guarda) ou nas capturas. |
| **ESTIMADO** | Conta feita a partir de medidas ou de suposições declaradas. |
| **HIPÓTESE** | Aposta que precisa ser testada no piloto. |
| **FONTE** | Fato público de concorrente, lido em trechos de resultados de busca. A rede recusou abrir as páginas oficiais (veja §15). |

---

## 0. Resumo

1. **Hoje o painel do personal é um cadastro com alertas. Não é uma caixa de entrada.** (MEDIDO)
   - Na demonstração, a 390 px, o primeiro aluno começa em y 658 e a fila de atenção em y 502.
   - Um treino recebido por link some no histórico sem pedir resposta. O `/receber` mostra menos do que a própria mensagem do WhatsApp: não traz cargas nem "Como foi".
   - Depois de registrar, a ação principal é "Ver o histórico", não "Responder".
2. **A proposta cabe na arquitetura de hoje, que é de links, sem servidor.**
   - O topo de `/alunos` vira a fila **"Para hoje"**, com um item por aluno. Os sinais vêm de dados que já chegam pelo link: dor marcada, treino novo ainda sem resposta, treino "Ruim", parcial, recorde, troca repetida, questionário, ficha vencendo, versão antiga no celular do aluno e sem notícias.
   - Cada item tem uma ação. "Responder" abre o WhatsApp com um rascunho montado por regra fixa, só com fatos do pacote. Não há modelo de IA.
3. **O check-in vira o "Fechamento da semana".**
   - O aluno manda um link por semana, com os treinos, duas perguntas sem conteúdo de saúde e um recado.
   - No `/receber`, o personal vê três blocos: o que mudou, o que faltou e a próxima ação.
   - Com o retorno "uma vez por semana", um personal com 40 alunos passa de cerca de 140 para cerca de 40 links por semana (ESTIMADO).
4. **A página do aluno passa de 6 abas para 4.** Ganha um cabeçalho de borracha com a `BarraDaSemana` e um bloco "Agora". O último treino sobe de y 1.036 para cerca de y 556 (ESTIMADO pelo esquema).
5. **O envio da ficha vira o momento de marca (direção C).** O personal vê a prévia do que o aluno vai abrir, com a placa de assinatura (nome e CREF), e um carimbo "ENVIO INICIADO".
6. **O que não dá para saber por link, e não vamos fingir que dá:**
   - se o aluno abriu a ficha;
   - se treinou sem mandar;
   - se leu a mensagem;
   - se seguiu a dieta;
   - as fotos.
7. **Ordem sugerida:**
   - **P0:** a fila com "treino sem resposta" e "Responder"; o `/receber` completo; a turma compacta.
   - **P1:** o fechamento semanal, a página do aluno e o envio com assinatura.
   - **P2:** os rascunhos de ficha e o boletim da turma.

---

## 1. O que fiz e onde conferir

- **Código lido (MEDIDO):**
  - `src/app/(painel)/alunos/page.tsx` (716 linhas)
  - `src/components/aluno/aluno-pagina.tsx` (734)
  - `src/components/transfer-share.tsx`, `send-to-coach.tsx`, `colar-link.tsx`, `delivery-status.tsx`, `invite-dialog.tsx`, `student-form.tsx`
  - `src/lib/domain/attention.ts`, `next-steps.ts`, `work-style.ts`, `transfer.ts`, `types.ts`, `progression.ts` (`compareWithLastSameDay`), `cref.ts`, `plans.ts`
  - `src/lib/share-link.ts` (`packedFromText`), `src/app/receber/page.tsx`, `src/app/(painel)/layout.tsx`, `src/lib/analytics.ts`, `src/app/globals.css`
  - `app/DESIGN.md`, `app/PRODUCT.md`, `app/docs/piloto.md`, `app/docs/estudo-visual.md`, `DECISIONS.md`
- **Site no ar (MEDIDO, só demonstração):**
  - Roteiro Playwright com a guarda e o `context.route(/\/ingest\//)` atendido localmente.
  - Medi `/alunos`, a página do aluno, o diálogo de envio, `/treinos` e `/conta` a 360, 390 e 1280.
  - Fiz o caminho de ponta a ponta: aluno abre `/abrir` num aparelho novo, salva, faz 3 séries, finaliza, escolhe "Bom" e envia; o personal abre `/receber`, registra e volta a `/alunos`.
  - Roteiro: `<rascunho>/out/personal/medir.js`
  - Números: `<rascunho>/out/personal/medidas.json`
  - Contrastes: `<rascunho>/out/personal/contraste.js`
- **Capturas novas:**
  - `<rascunho>/out/personal/shots/p-390-receber-previa.png`
  - `<rascunho>/out/personal/shots/p-390-receber-feito.png`
  - `<rascunho>/out/personal/shots/p-390-alunos-depois.png`
- **Capturas do estudo anterior que revi** (em `<rascunho>/estudo-visual/shots/`):
  - cel-10 a cel-12, cel-14 e cel-15;
  - pc-10 a pc-12, pc-14 e pc-15;
  - folha 4 (`/testar`) e cel-20 (`/abrir`).
  - Não existem cel-13 nem pc-13 nessa pasta.
- **Concorrentes:** só trechos do WebSearch. O WebFetch foi recusado em help.everfit.io, www.trainerize.com e intercom.help (o host não está na lista permitida). Não insisti em outros hosts.
- **O que não foi feito:** não criei contas, não instalei navegador e não mandei dado pessoal a lugar nenhum. Nomes neste relatório: só os da demonstração (Camila Duarte, Beatriz Lima, Marcos).

---

## 2. Diagnóstico: como está hoje

### 2.1 Medidas

| Tela | 360×740 | 390×844 | 1280×800 | Observação |
|---|---|---|---|---|
| `/alunos`: placar azul | y 374 (108 de altura) | y 374 | y 262 | Antes dele: título, um parágrafo, "Adicionar aluno" e "Colar aqui". (MEDIDO) |
| `/alunos`: fila âmbar | y 502 (136) | y 502 (136) | y 374 | "Beatriz precisa de uma mensagem. Questionário pedido há 3 dias", com o botão "Chamar Beatriz" de 44 px. (MEDIDO) |
| `/alunos`: 1º aluno | y 658 (203) | y 658 (184) | y 502 | A 360, a área útil acaba em cerca de 673 (740 menos a navegação de baixo, de ~67). Só ~15 px do 1º cartão aparecem. (MEDIDO + ESTIMADO) |
| `/alunos`: altura total | 1.268 | 1.249 | 1.010 | Com 3 alunos. Cartões de 184, 149 e 130 px a 390. (MEDIDO) |
| `/alunos` com 30 alunos | — | ~5.000 | — | 30 × (~154 + 12 de espaço). (ESTIMADO) |
| Página do aluno (Beatriz) | 1.929 | 1.931 | 1.108 | Enviar em y 283; Próximos passos em y 536; Treinos recebidos em y 772; Último treino em y 1.036; Ficha ativa em y 1.312; Medidas em y 1.504; Relatório em y 1.662. (MEDIDO) |
| Abas da página do aluno | grade 3×2 | grade 3×2 | uma linha | Resumo, Ficha, Dieta, Evolução, Histórico, Relatório. O `Segmented` usa `columns={3}`. (MEDIDO no código) |
| `/treinos` (Modelos, vazio) | — | 844 | 800 | "Nenhum modelo ainda", com o botão "Criar modelo". (MEDIDO) |
| `/conta` | — | 4.052 | 3.108 | Perfil, Jeito de trabalhar, Versão beta, App no celular, Cópia de segurança, Seus dados. (MEDIDO) |

### 2.2 O que o caminho de ponta a ponta mostrou (MEDIDO)

**A mensagem que o aluno mandou no WhatsApp**

```
Camila, treino feito:

*Treino A — Corpo inteiro — agachar e empurrar · 11/12 · 3 de 21 séries (parcial)*
• Agachamento no Smith: 22,5×10 · 22,5×10 · 22,5×10
Como foi: Bom

Para registrar no seu painel do Shape Real, abra: https://shape-real-app.vercel.app/receber#d=…
```

**`/receber`, antes de registrar** (captura `p-390-receber-previa.png`)
- Mostra "Enviado por Beatriz Lima", "1 TREINO PARA REGISTRAR" e uma única linha: "A Corpo inteiro — agachar e empurrar · sex., 11/12 · 3 séries".
- Não mostra cargas, "Como foi" nem comparação. **O app mostra menos que o WhatsApp.**
- O conteúdo fica centrado na altura, com cerca de 240 px vazios em cima.

**`/receber`, depois de registrar** (`p-390-receber-feito.png`)
- Mostra "TREINO DE BEATRIZ REGISTRADO." e "1 treino novo. Frequência, cargas e o relatório de evolução já contam com ele."
- A ação principal é "Ver o histórico de Beatriz". **Não há "Responder".**

**`/alunos`, depois do registro** (`p-390-alunos-depois.png`)
- O placar foi para 3 / 3 / 0 e a linha "Sem notícias há 11 dias" de Beatriz sumiu.
- O treino parcial (3 de 21 séries, ~14%) aparece como a plaquinha **A cheia, igual a um treino completo**. O único sinal é o texto "1 de 3 na semana · 1 parcial · hoje".
- Beatriz continua na fila, mas pelo questionário, e não pelo treino que acabou de chegar.

**Outros pontos**
- "Respostas novas" do questionário (Marcos) aparece como selo no cartão e **não entra na fila**. (MEDIDO)
- **No iPhone com o app instalado na tela de início, o link abre no Safari, não no app.** É preciso copiar e colar: o código tem `ColarNoAppCard` e a propriedade `ios_browser` em `treinos_link_received`. (MEDIDO no código)
- **Pelo campo de colar, são 4 toques por link.** (MEDIDO pela frente de tarefas: "Colar aqui" → colar → "Abrir link" → "Registrar")

### 2.3 Diagnóstico em uma frase

O personal tem os dados para responder, mas a tela não pergunta "a quem você deve resposta?". Ela pergunta "quem está cadastrado?".

**Peso de cada bloco na primeira tela a 390 (até y 777):**

| Bloco | Faixa em y | Peso |
|---|---|---|
| Cabeçalho, parágrafo e botões | ~80 a 374 | ~40% |
| Placar | 374 a 482 | ~15% |
| Fila | 502 a 638 | ~19% |
| Alunos | — | quase nada |

As porcentagens são ESTIMADAS a partir das medidas.

---

## 3. O que um personal autônomo com 10 a 40 alunos precisa na segunda de manhã

### 3.1 O que os concorrentes fazem (FONTE: trechos de busca; páginas oficiais não abertas)

| Produto | Painel e sinais | Check-in e resposta | Rascunho ou IA | O que pegar | O que não pegar |
|---|---|---|---|---|---|
| **Everfit** | Check-in Dashboard (beta) com "At Risk" (consistência de treino abaixo de 60% ou registro de nutrição muito baixo) e "Need Attention". Limites ajustáveis. Alerta quando um cliente em risco não respondeu em 24 h, ou respondeu e está esperando. Pausar acompanhamento; notas privadas. | Formulários de check-in | IA "Olly" resume janelas de 2, 4 ou 8 semanas e rascunha mensagens | Duas faixas simples; **"respondeu e está esperando" é um sinal de primeira classe**; pausar aluno | % de nutrição registrada (não temos registro diário que chegue ao personal); IA |
| **Trainerize** | Respostas no calendário, na aba Check-In e em Recent Activities. Não achei recurso de sinalizar clientes. | Formulários semanais ou mensais nas Master Libraries | Add-on FitMetrics, vendido à parte: resumo por envio numa tela e rascunho com os dados do cliente; o coach revisa antes de enviar ("coach-in-the-loop") | **Uma tela por envio com resumo e rascunho; o profissional sempre revisa** | IA gerando texto e número |
| **TrueCoach** | Compliance por cliente e geral (semanal, mensal, 90 dias); o cliente não vê a dele | Comentários no treino; push quando o cliente termina ou comenta (TrueCoach Connect) | — | **Comentar o treino = "Responder"**; métrica que o aluno não vê | Push (não temos servidor) |
| **CoachRx** (extra) | "Needs Attention": 2 treinos perdidos seguidos, hábitos falhando, compliance abaixo de 50% | — | — | **Regras explícitas e poucas** | — |
| **Kahunas** | — | O cliente entra pelo link do coach; check-in com fotos e vídeo de execução. Avaliações relatam vídeo único e travamentos. | — | Entrada por link (já temos) | Fotos e vídeo no check-in (sem servidor; privacidade) |
| **Hevy Coach** | Feed de atividade dos clientes; ativos e inativos em 7 dias | Chat; Pro grátis para os clientes. Um avaliador não conseguia comentar um treino em particular. | — | **Feed por aluno** (vira a aba "Treinos") | Chat próprio (o chat é o WhatsApp). A partir de US$ 25/mês para 1 a 10 clientes (Software Advice). |
| **MFIT Personal** | Anamnese, avaliação, prescrição, feedback dos alunos | Feedback | MFIT IA | Vocabulário brasileiro (ficha, anamnese, avaliação) | **Cobrança** (Pix, boleto, cartão, bloquear inadimplente) fica fora do escopo, mas é risco competitivo. Preço desde R$ 10,90/mês e nota 4,9 em ~146 mil avaliações, segundo terceiros: **não verificado**. |
| **Tecnofit Personal** | Anamnese, antropometria, evolução, relatórios | Feedback | — | Aviso de vencimento (o nosso "ficha vencendo") | Financeiro e perfil público de captação: fora do escopo |

**Leitura (ESTIMADO, a partir das fontes):**
- Os produtos que levam o acompanhamento a sério fazem três coisas:
  1. separam "em risco" de "precisa de atenção";
  2. tratam "quem está esperando resposta" como sinal;
  3. põem o rascunho de resposta ao lado dos dados, com o profissional revisando.
- Nenhum desses três exige servidor *em si*. O servidor deles serve para *receber os dados*. Nós recebemos por link. A diferença está em **quando** o dado chega (quando o aluno manda), não em **se** chega.

### 3.2 A segunda de manhã em números (ESTIMADO)

| Personal | Treinos por semana por aluno | Links de treino por semana | Tempo só para registrar | Renovações de ficha por semana |
|---|---|---|---|---|
| 10 alunos | 3 | ~30 | ~10–20 min (20–40 s por link no Android) | ~2 (ciclos de 6 semanas) |
| 25 alunos | 3,5 | ~88 | ~30–60 min | ~4 |
| 40 alunos | 3,5 | ~140 | ~45–90 min; no iPhone com colar, mais | ~7 |

**Premissas**
- Ciclo de 6 semanas: o padrão "6 semanas" da demonstração na Conta (MEDIDO em pc-15).
- 20 a 40 s por link: abrir no WhatsApp, carregar, tocar "Registrar" e voltar. A carga da tela é medida pela frente de tarefas: link → tela pronta em ~0,5 s. O resto é ESTIMADO.
- No iPhone com o app instalado, são 4 toques e uma troca de app por link.

### 3.3 O que ele precisa, em ordem (HIPÓTESE a validar no piloto)

1. **Problema primeiro:** quem marcou dor, quem teve um treino ruim, quem está trocando exercício.
2. **Quem mandou e espera resposta:** responder fecha o ciclo e, aposto, mantém o aluno mandando (HIPÓTESE). Everfit e TrueCoach tratam o tempo de resposta como produto (FONTE).
3. **Quem sumiu:** sem notícias acima do limite, ou ficha enviada sem nenhum treino de volta.
4. **Administração da semana:** fichas que vencem, questionário parado, ficha mudada e não reenviada.
5. **Visão da turma:** um boletim de 10 segundos para se orientar, não para agir.

**O que não entra:**
- cobrança, agenda e chat próprio (fora do escopo; levar cobrança como pergunta ao piloto);
- IA (regra do produto: nenhum número inventado);
- fotos.

---

## 4. O limite técnico: o que dá para saber com links

**Como os dados circulam (MEDIDO no código):**
- O aluno → personal viaja num `TreinosPacket` (`transfer.ts`), com:
  - `studentRef`, `studentName`, `coachId`;
  - até 20 sessões (`MAX_SESSIONS_PER_LINK`);
  - as últimas 12 medidas;
  - o eco `ficha` (`FichaEcho`, opcional).
- Cada `Session` traz:
  - exercícios com séries e `plannedSets`;
  - `pain?: boolean` ("Senti dor"), `trocadoDe`, `feeling` de 1 a 5, `note`, `prs[]`, `activeMin`.
- **Fotos nunca viajam.**

| Sinal | Dá para saber? | De onde | Situação no código |
|---|---|---|---|
| Treino feito e enviado | Sim, quando o link chega | `Session` | existe |
| Treino recebido e ainda não respondido | **Sim, com um registro local novo** ("resposta iniciada") | log local `sr:resposta:{aluno}` | **novo** |
| Dor marcada | Sim | `pain` → `dorRecente` | existe (entra na fila hoje) |
| Treino "Ruim" ou "Péssimo" | Sim | `feeling` 1–2 | dado existe, não é usado |
| Parcial | Sim | `plannedSets`, `ultimoParcial` | existe (só texto) |
| Recorde | Sim | `prs[]` | existe |
| Troca repetida de exercício | Sim | `trocadoDe` em 2 ou mais sessões do mesmo dia | regra **nova** |
| Carga parada | Sim (no que chegou) | 3 retornos seguidos do mesmo exercício, sem recorde | regra **nova**; vai para o boletim, não para a fila |
| Aluno com ficha antiga no celular | Sim, com o primeiro treino depois do envio | `FichaEcho` | existe ("Confirmado pelo treino recebido em 11/12") |
| Ficha enviada e nada recebido desde então | Sim | `sr:sent:{aluno}:ficha` + última sessão | dados existem; texto **novo** |
| Sem notícias acima do limite | Sim | `inactiveThreshold` = max(5, round(14/meta)) | existe |
| Ficha vencendo ou vencida | Sim | validade | existe |
| Questionário pedido ou respondido | Sim | anamnese | existe (respondido fica fora da fila) |
| **Aluno abriu a ficha** | **Não** (o `ficha_link_opened` não tem id, de propósito) | — | impossível sem servidor |
| **Treinou sem mandar** | **Não** | — | impossível |
| **Leu a mensagem do personal** | **Não** | — | impossível |
| **Seguiu a dieta, dormiu, se estressou** | **Não**, e perguntar seria conteúdo de saúde (decisões 4 e 5) | — | fora |
| **Fotos de evolução** | **Não** (privadas por arquitetura) | — | exigiria servidor ou armazenamento cifrado: mudança de arquitetura |

**Consequência de desenho:** a fila nunca diz "não treinou" nem "não registrou". Diz o que o aparelho do personal viu: "Sem notícias há 11 dias" ou "Nada recebido desde o envio da ficha (há 5 dias)". Isso mantém a regra já registrada: estados de envio são o que o aparelho viu.

**Limite de aparelho (risco real):**
- Cada aparelho guarda o seu painel. Se o personal registra no celular e abre no computador, o computador não tem as respostas nem os registros (MEDIDO no desenho: os dados ficam no IndexedDB/localStorage de cada aparelho).
- A fila vale **por aparelho**. A tela deve dizer isso no primeiro uso do computador (§11.3).

---

## 5. A nova primeira tela do personal (dentro de `/alunos`, sem rota nova)

### 5.1 Princípio

- **A primeira tela é a fila. A turma vem embaixo.** O título da página deixa de ser fixo ("Alunos") e passa a dizer a carga do dia.
- A rota e a navegação não mudam: o item continua "Alunos". Não há página nova.
- **Saem do topo:**
  - o parágrafo explicativo;
  - a caixa de boas-vindas (fica só no primeiro dia, §11);
  - o cartão do jeito de trabalhar (vai para a Conta depois de preenchido);
  - o `InstallCard` (vai para a Conta);
  - o banner de colar link (vira um botão de 44 px);
  - o `BackupReminder` (vira item da fila quando a cópia tiver mais de 7 dias).

### 5.2 Esquema a 390×844 (segunda, 23 alunos, 7 itens)

Fora da demonstração. Na demonstração, some +36 px da faixa amarela.

```
y=0    ┌──────────────────────────────────────────────┐
       │ SHAPE REAL                         Camila    │ barra borracha h-14 (56) — já existe
y=56   ├──────────────────────────────────────────────┤
y=80   │ SEG., 14/12 · 23 ALUNOS          [⧉] [＋]    │ .col-head 0,6875rem aço · 2 botões-ícone 44×44
y=128  │ 7 PARA HOJE                                  │ h1 .plate-type 2,5rem (40px) iron
y=172  │ 4 respostas · 2 fichas · 1 questionário      │ Archivo 0,9375rem aço (6,86:1)
y=210  │╔══════════ CAMPO AZUL 20 #1e4fd0 ═══════════╗│ raio 10 · padding 12 · largura 358
y=222  │║┌ folha papel 334×140, raio 6 ────────────┐║│
       │║│(B) Beatriz Lima           HOJE 07:12    │║│ inicial 32 · nome 1,0625rem 700 · col-head aço
       │║│⚠ Marcou dor no Treino A                 │║│ ícone 16 warn-ink #8a5a00 (5,93:1) · ph-no-capture
       │║│[ Perguntar como está          ] [ ⋯ ]   │║│ principal 48 (verde WhatsApp) · ⋯ 48×48
y=362  │║└─────────────────────────────────────────┘║│
y=370  │║┌─────────────────────────────────────────┐║│
       │║│(M) Marcos                 ONTEM 21:40   │║│
       │║│[A][B] 2 treinos novos · 1 recorde 🏆    │║│ LetraDoTreino 28 · selo de recorde (borracha+troféu+palavra)
       │║│[ Responder                    ] [ ⋯ ]   │║│
y=510  │║└─────────────────────────────────────────┘║│
y=518  │║┌─────────────────────────────────────────┐║│
       │║│(A) Ana                    3 DIAS        │║│
       │║│◷ Ficha vence em 3 dias                  │║│ ícone aço
       │║│[ Montar a próxima             ] [ ⋯ ]   │║│ principal iron (não abre WhatsApp)
y=658  │║└─────────────────────────────────────────┘║│
y=666  │║ Mais 4 para hoje: Léo, Rui, Tati e 1  ›     ║│ linha 44 · branco 600 sobre azul (6,81:1)
y=722  │╚═════════════════════════════════════════════╝│
y=746  │ SEMANA PASSADA · 07 A 13/12                  │ (só seg. e ter., §7.6)
       ├──────────────────────────────────────────────┤ y=777: fim da área útil (navegação de ~67)
       │ [ Alunos ]   [ Modelos ]   [ Conta ]         │ navegação de baixo — já existe
       └──────────────────────────────────────────────┘
```

**Abaixo da dobra (rolando):**

```
       SEMANA PASSADA · 07 A 13/12            (borracha, 358×88, raio 10)
       18/23          52          9          4
       mandaram     treinos    recordes   sem notícias       numeral .plate-type 1,6rem giz · rótulo col-head giz 70% (8,30:1)

       TODA A TURMA · 23                [ Buscar ]  (busca a partir de 7, como hoje)
       ─────────────────────────────────────────────────
       (A) Ana Souza                     Ficha vence em 3 dias      linha 72 · nome 1,0625rem 700
           A B C ·  2 de 3 · último retorno ontem                   SemanaEmLetras 24 · 0,9375rem aço
       ─────────────────────────────────────────────────  pauta #d9dcd5
       (B) Beatriz Lima                  ⚠ Dor marcada
           A◐ · ·   1 de 3 (1 parcial) · hoje                       ◐ = plaquinha parcial (§6.7)
       ...
```

**Contas da tela (ESTIMADO pelo esquema):**
- **A 390:** a fila completa (3 folhas e a linha de agrupamento) cabe acima da dobra (y 722 < 777).
- **A 360×740:** a área útil acaba em ~673; as 3 folhas cabem (a terceira termina em y 658) e a linha "Mais 4" fica cortada.
- **Turma de 30 alunos:** em linhas de 72 px, ~2.160 px de lista, contra ~5.000 hoje.

### 5.3 Esquema a 1280×800

A navegação lateral de 240 px já existe. O conteúdo vai em `max-w-5xl` com `px-8`, o que dá 960 px úteis (MEDIDO no layout).

```
┌ nav 240 ┐┌─────────────────────────── conteúdo 960 ─────────────────────────────────┐
│ SHAPE   ││ SEG., 14/12 · 23 ALUNOS                     [⧉ Colar links] [＋ Adicionar aluno] │ 44
│ REAL    ││ 7 PARA HOJE                                                                   │ 2,5rem
│         ││ 4 respostas · 2 fichas · 1 questionário                                       │
│ Alunos  ││╔═══════════════════ campo azul 960, padding 12 ══════════════════════════════╗│
│ Modelos ││║┌ folha 304×140 ┐ ┌ folha 304×140 ┐ ┌ folha 304×140 ┐  (gap 12)             ║│
│ Conta   ││║│ Beatriz · dor │ │ Marcos · 2 A B│ │ Ana · vence 3d│                         ║│
│         ││║└───────────────┘ └───────────────┘ └───────────────┘                         ║│
│         ││║┌───────────────┐ ┌───────────────┐ ┌ Mais 1 para hoje › ┐                   ║│
│         ││║│ Léo · fechou  │ │ Rui · 11 dias │ │                     │                   ║│
│         ││║└───────────────┘ └───────────────┘ └─────────────────────┘                   ║│
│         ││╚═══════════════════════════════════════════════════════════════════════════════╝│ y≈476
│         ││ SEMANA PASSADA  18/23 mandaram · 52 treinos · 9 recordes · 4 sem notícias     │ faixa 64
│         ││ TODA A TURMA · 23      [ Buscar______ ]     Ordem: [A–Z | Último retorno]     │
│         ││ Aluno 300        │ Semana 180   │ Último retorno 180 │ Ficha 220      │ 80   │ cabeçalho .col-head
│         ││ (A) Ana Souza    │ A B C        │ ontem              │ vence em 3 dias│  ›   │ linha 56
│         ││ (B) Beatriz Lima │ A◐           │ hoje               │ em dia         │  ›   │
└─────────┘└──────────────────────────────────────────────────────────────────────────┘
```

- Três folhas de 304: 3 × 304 + 2 × 12 de espaço + 2 × 12 de padding = 960.
- A 1280, cabem 5 itens e a linha "Mais N".
- A tabela usa as mesmas fontes de dado da linha de 72 px.

### 5.4 Tokens, tipos e cores (sem token novo de cor)

| Elemento | Token ou tipo | Medida | Contraste (calculado agora) |
|---|---|---|---|
| Linha de data | `.col-head` 0,6875rem, aço `#535b67` sobre giz | 16 de altura | 6,10:1 sobre giz |
| h1 "7 PARA HOJE" | `.plate-type` 2,5rem, iron `#12151a` | 40 | 18,29:1 |
| Campo | `bg-plate-blue` `#1e4fd0`, raio 10 (folha) | padding 12 | papel sobre azul: 6,81:1 |
| Folha da fila | papel `#fff`, `--radius-ficha` 6px, `--shadow-lift` | 334×140 (390) / 304×140 (1280) | — |
| Nome | Archivo 700 1,0625rem, iron | — | 18,29:1 |
| Linha do sinal | Archivo 0,9375rem; ícone lucide 16 | 28 de altura (cabe a LetraDoTreino 28) | warn-ink 5,93:1; aço 6,86:1; info-ink 9,23:1 |
| "Responder" e "Perguntar como está" (abrem o WhatsApp) | `bg-plate-green` `#12843f`, texto branco 700 1,0625rem | 48 de altura | **4,77:1** (passa AA; se quiser folga, use o molde `#0e7136`: 6,12:1) |
| Ações que não abrem o WhatsApp | botão padrão iron, texto branco | 48 | 18+:1 |
| ⋯ | `IconButton` | 48×48 | — |
| "Mais 4 para hoje" | branco 600 0,9375rem sobre azul | 44 | 6,81:1 (não usar branco 75%, que dá 4,55:1 e fica no limite) |
| Linha da turma | inicial 40 (borracha), nome 1,0625rem 700, `SemanaEmLetras` 24 | 72 | — |

**Cor que Não Julga:** problema nunca é vermelho. Vermelho é o Treino A. Dor usa ícone e warn-ink; o resto usa aço. O recorde usa borracha, troféu e a palavra "RECORDE".

### 5.5 Movimento

Todas as transições usam a curva da casa, `cubic-bezier(0.16,1,0.3,1)`.

| Momento | Animação | Duração | Movimento reduzido |
|---|---|---|---|
| Item sai da fila depois de "Responder" ou "Dispensar" | folha `translateX(16px)` + `opacity 0`; depois a altura recolhe | 200 ms + 180 ms | some sem animação; o aviso aparece igual |
| h1 muda (7 → 6) | número antigo sobe 8 px e some, novo entra de baixo; **parte do valor anterior** | 180 ms | troca seca |
| Primeira carga da tela | **sem contagem a partir de zero**: o número aparece pronto | — | — |
| "Mais 4" abre | `grid-template-rows 0fr → 1fr` | 220 ms | abre seco |
| Aviso "Beatriz saiu da fila. Desfazer" | sobe 8 px | 200 ms; fica 5.000 ms | aparece seco |
| Números do boletim | só animam se mudarem com a tela aberta (link registrado), do valor anterior | 260 ms | troca seca |

### 5.6 Estados

| Estado | O que aparece |
|---|---|
| **Fila vazia** | Campo azul baixo (~120 px), h1 **"TUDO EM DIA"**, linha "Ninguém esperando resposta." Se houver: "Próxima ficha vence em 6 dias (Ana)." Sem confete. |
| **Carregando** | `Skeleton` de 40 px (h1), campo azul com 2 esqueletos de folha de 140 px, 4 linhas de 72 px. Hoje o layout usa `Skeleton h-10 w-56` (MEDIDO). |
| **Erro de leitura local** | O `Alert` que já existe, com "Tentar de novo". A fila não é montada pela metade: ou tudo, ou o erro. |
| **Offline** | Nada muda: o painel é local. "Responder" abre o WhatsApp, que guarda a mensagem na fila dele. A `OfflineBar` existente continua. |
| **0 alunos** | §11 (primeiro dia). |
| **1 a 6 alunos** | Igual, sem busca (`LIST_TOOLS_MIN = 7`, como hoje). |

### 5.7 Acessibilidade

- A fila é uma `<section aria-labelledby="h1">`. Cada folha é um `<article>` com o nome em `h3`.
- O nome acessível do botão contém o rótulo visível: `aria-label="Responder Beatriz"`.
- Quando um item sai:
  - o foco vai para o botão principal da próxima folha; se não houver, para o h1;
  - uma região `aria-live="polite"` anuncia "Beatriz saiu da fila. Desfazer disponível por 5 segundos."
- Os alvos ficam em 44 px ou mais: os principais têm 48 e o ⋯ tem 48×48.

### 5.8 Onde no código

- `src/app/(painel)/alunos/page.tsx`: reordenar a página.
  - Novo `FilaDoDia` no lugar do placar e da fila âmbar.
  - Novo `BoletimDaSemana`.
  - `StudentRow` vira uma linha de 72 px e `TurmaTabela` cobre o modo 1280.
  - Remover do topo o `PageHeader` com sub, o `ColarLink` em banner e o `InstallCard`.
- Novo `src/lib/domain/fila.ts`: puro e com testes (§6.6).
- `src/lib/domain/attention.ts`: continua sendo a fonte de `contactReason`, `contactMessage` e `inactiveThreshold`. A `fila.ts` usa essas funções; não duplica.

---

## 6. A fila "precisa de resposta hoje"

### 6.1 Sinais, ordem e ação

Há um item por aluno: o de maior prioridade. Os outros viram "+2" na folha. A ordem dentro do mesmo tipo é **quem espera há mais tempo primeiro**; a exceção é a dor, em que vem o mais recente.

| # | Tipo | Regra | Linha do sinal (texto exato) | Ação principal | Rascunho |
|---|---|---|---|---|---|
| 1 | `dor` | `dorRecente` | "Marcou dor no Treino A · hoje" | **Perguntar como está** (WhatsApp) | o texto que **já existe** em `contactMessage("dor_marcada")`. Nada de texto novo de saúde. |
| 2 | `treino_ruim` | último recebido com `feeling` 1–2 | "Treino A: “Ruim” · ontem" | Responder | "Oi, {first}! Vi que o Treino A de ontem não foi dos melhores. Quer me contar o que pegou?" |
| 3 | `fechamento` | fechamento recebido sem resposta | "Fechou a semana: 2 de 3 · dom., 18:40" | Responder | §7.5 |
| 4 | `treino_novo` | sessão recebida depois da última resposta, há 7 dias ou menos | "[A][B] 2 treinos novos · 1 recorde" | Responder | §7.5 |
| 5 | `sem_ficha` | cadastrado há 1 dia ou mais, sem ficha | "Cadastrada há 2 dias, ainda sem ficha" | Montar a ficha | — |
| 6 | `questionario_novo` | respostas novas (hoje é só selo) | "Respondeu o questionário · ontem" | Ler respostas | — |
| 7 | `liberacao` | passo `liberacao` ou `termo` pendente (`next-steps.ts`) | o rótulo que já existe no passo | a ação do passo | — |
| 8 | `questionario_pedido` | pedido há 2 dias ou mais (já existe) | "Questionário pedido há 3 dias" | Lembrar | `contactMessage` existente |
| 9 | `sem_noticias` | acima de `inactiveThreshold` (já existe); variante nova quando nada chegou desde o envio | "Sem notícias há 11 dias" / "Nada recebido desde o envio da ficha (há 5 dias)" | Chamar | `contactMessage` existente |
| 10 | `ficha_vencendo` | vence em 7 dias ou menos, ou já venceu | "Ficha vence em 3 dias" / "Ficha venceu há 2 dias" | **Montar a próxima** (abre o rascunho R2, §8) | "Avisar {first}" fica no ⋯ (texto existente) |
| 11 | `envio_pendente` | ficha mudou depois do último envio (`enviar_ficha`, kind `mudou`) | "Ficha mudou e não foi enviada" | Enviar | — |
| 12 | `ficha_antiga` | o eco mostra versão anterior há 3 dias ou mais | "Está treinando com a ficha de 20/11" | Enviar de novo | — |
| 13 | `troca_repetida` | mesmo `trocadoDe` em 2 das 3 últimas sessões do mesmo dia | "Trocou o Supino com halteres em 2 dos 3 últimos Treinos A" | Ver sugestão (§8) | — |
| 14 | `backup` | cópia de segurança com mais de 7 dias (não é de aluno) | "Sua cópia de segurança tem 12 dias" | Fazer cópia | — |

**Ficam no boletim (§7.6), não na fila:** carga parada, medida nova e recorde sozinho. O recorde só entra na fila junto de um treino novo, porque não é urgente.

**Mudança de ordem em relação a hoje (MEDIDO em `attention.ts`):**
- Hoje, `contactReason` vai de dor para questionário, depois sem notícias, depois ficha vencendo.
- A proposta põe **antes** os tipos que dependem de resposta e que hoje não existem (treino ruim, fechamento, treino novo, sem ficha, questionário novo).
- Mantém a ordem relativa dos quatro tipos atuais.
- A ficha vencida continua sem "Chamar": vira "Montar a próxima", coerente com a decisão já registrada.

**Personal presencial:**
- Quando o jeito de trabalhar diz `conferir: "aula"` (academia ou casa; MEDIDO em `work-style.ts`), "sem notícias" vira falso alarme, porque o aluno treina com ele.
- Nesse caso, a proposta é esconder o tipo 9 por padrão e mostrar só a quem tem `diasComPersonal` com dias sozinho. É HIPÓTESE: perguntar no piloto.

### 6.2 Responder, "Já respondi", "Dispensar"

**"Responder"**
- Abre `wa.me` com o rascunho (o `waLink` existente) e grava localmente:

  ```ts
  // chave: sr:resposta:{studentId}
  { at: "2026-12-14T09:12:00-03:00", ate: "<data da sessão ou do fechamento mais novo coberto>", via: "fila" | "receber" | "aluno" }
  ```

- O item sai da fila. Na página do aluno fica a linha **"Resposta iniciada às 9:12"**: o que o aparelho viu, nunca "respondido" ou "lido", pela mesma regra dos estados de envio.

**Menu ⋯ da folha (ActionSheet que já existe)**

| Opção | O que faz |
|---|---|
| "Já respondi" | marca igual, sem abrir o WhatsApp (para quem respondeu direto na conversa) |
| "Dispensar por hoje" | some até amanhã 00:00 |
| "Ver Beatriz" | abre a página do aluno |
| "Avisar Beatriz" | só no tipo 10 |

**Regras de prazo e de desfazer**
- **Prazo de 7 dias:** treino novo sem resposta há mais de 7 dias sai da fila e fica só na página do aluno. A fila não vira pilha de culpa.
- **"Desfazer":** fica 5 s no aviso e devolve o item à posição dele.

### 6.3 "Rodada de respostas"

Quando há 2 ou mais itens com "Responder", o campo ganha uma linha de 44 px no topo: **"Responder em sequência (4)"**.

**Fluxo**
1. O toque abre o WhatsApp do primeiro.
2. Na volta ao app (`visibilitychange`), aparece uma folha de baixo: "Beatriz: resposta iniciada às 9:12. Próximo: Marcos", com **[Responder Marcos]** (56) e **[Parar]** (44).
3. Cada passo exige um toque. O navegador bloqueia `window.open` sem gesto e abrir sozinho seria invasivo.

**Tempo:** 4 respostas em ~2–3 min (ESTIMADO).

**Estados**
- A sequência acabou: "Respostas da fila em dia."
- O personal saiu no meio: a fila mostra o que restou.

### 6.4 Colar vários links de uma vez

**Problema (MEDIDO):** `packedFromText` usa uma regex sem `/g` e devolve **um** pacote por colagem.

**Proposta**
- Criar `packedAllFromText(text): string[]` (regex global, sem repetidos, mantendo a ordem).
- No `ColarLink`, quando houver mais de um pacote:

  ```
  7 LINKS DE 4 ALUNOS                       (.plate-type 1,6rem)
  Beatriz Lima · 2 treinos
  Marcos · 3 treinos · 1 já estava no painel
  Léo · fechamento da semana
  Ana · 1 treino
  1 link de ficha ignorado (abra-o sozinho).
  [ Registrar todos (56) ]   [ Agora não (44) ]
  ```

- O registro usa a mesma lógica de `/receber`, que já é idempotente: o mesmo link de novo dá "ESTE TREINO JÁ ESTÁ NO PAINEL DE BEATRIZ" (MEDIDO pela frente de tarefas). Para isso, é preciso extrair a lógica da página para uma função `registrarPacote()`.

**Hipóteses**
- **HIPÓTESE (não verificada):** no WhatsApp do Android, dá para selecionar várias mensagens e copiar de uma vez. No iOS, talvez não. Testar com 2 personais do piloto antes de construir.

**Onde:** `src/lib/share-link.ts`, `src/components/colar-link.tsx` e a extração de `src/app/receber/page.tsx`.

### 6.5 O que conta no h1 e nos números

- **h1:** número de **alunos** na fila, não de sinais.
- **Linha de baixo:** soma por família, nesta ordem:
  - "respostas" = tipos 1–4;
  - "fichas" = 5, 10, 11 e 12;
  - "questionário" = 6–8;
  - "sem notícias" = 9.
- **Singular e plural exatos:** "1 resposta", "2 respostas"; "1 ficha"; "1 aluno sem notícias".

### 6.6 Tipos em `src/lib/domain/fila.ts`

```ts
export type TipoDaFila =
  | "dor" | "treino_ruim" | "fechamento" | "treino_novo" | "sem_ficha"
  | "questionario_novo" | "liberacao" | "questionario_pedido" | "sem_noticias"
  | "ficha_vencendo" | "envio_pendente" | "ficha_antiga" | "troca_repetida" | "backup";

export type AcaoDaFila = "responder" | "perguntar" | "chamar" | "lembrar" | "montar_ficha"
  | "montar_proxima" | "ler_respostas" | "enviar" | "ver_sugestao" | "passo" | "fazer_copia";

export interface ItemDaFila {
  studentId: string | null;   // null só em "backup"
  tipo: TipoDaFila;
  desde: string;              // ISO: quando o sinal começou (ordena a espera)
  extras: TipoDaFila[];       // outros sinais do mesmo aluno ("+2")
  acao: AcaoDaFila;
  abreWhatsApp: boolean;      // decide a cor do botão
}

/** Um item por aluno, ordenado por prioridade e espera. Puro: recebe tudo e o relógio. */
export function montarFila(input: {
  students: StudentSummary[];
  respostas: Record<string, { at: string; ate: string }>;
  dispensados: Record<string, string>;   // studentId → até quando
  envios: Record<string, { at: string; programAt?: string }>;
  backupAt: string | null;
  conferir: "aula" | "conversa" | "ambos";
}, agora: Date): ItemDaFila[];
```

**Testes obrigatórios**
- Dor sempre em primeiro.
- Um item por aluno, com os extras.
- Os 7 dias do treino novo.
- "Dispensar" até a meia-noite.
- Ficha vencida nunca vira "chamar".
- Modo presencial sem `sem_noticias`.
- Relógio fixo, sem rede.

### 6.7 O parcial precisa aparecer como parcial

**Hoje (MEDIDO):** 3 de 21 séries desenham a mesma plaquinha cheia de um treino completo.

**Proposta em `SemanaEmLetras` e `BarraDaSemana` (`src/components/treino-visual.tsx`)**
- A plaquinha parcial fica **cheia até a metade de baixo**, com contorno na metade de cima (uma "meia anilha").
- `aria-label="Treino A, parcial"`.
- O texto "1 parcial" continua.

O parcial continua limpando "sem notícias". É notícia: o aluno apareceu. Concordo com o comportamento atual nesse ponto.

---

## 7. O boletim ou check-in: o "Fechamento da semana", dos dois lados

### 7.1 Por que "fechamento" e não "check-in com perguntas"

**O PDF pede** um check-in com "o que mudou, o que ainda falta registrar e uma próxima ação".

**Ajustes ao nosso limite:**
- **Sem perguntas de saúde.** Sono, estresse, dor geral e fome seriam conteúdo novo de saúde, e as decisões 4 e 5 exigem revisão profissional antes. A dor já tem caminho próprio, o "Senti dor" por treino.
- **Sem foto.** Fotos não viajam (arquitetura).
- **Um link por semana**, que leva também os treinos ainda não enviados. Isso reduz o volume de links do §3.2.

**Ligar e desligar:**
- O personal escolhe no Jeito de trabalhar: **"Como você quer receber os treinos?"**
  - "A cada treino" (o padrão de hoje);
  - "Uma vez por semana, no fechamento";
  - "Os dois".
- `work-style.ts` já tem `checkin: boolean`, ligado para online e misto, e sem uso hoje (MEDIDO). Ele passa a ser o padrão pré-marcado: online e misto ficam com "Os dois".
- A escolha vai para o aluno num campo novo e opcional da ficha:

  ```ts
  // FichaPacket (transfer.ts) — campo novo, padrão extra(): links antigos não têm, apps antigos ignoram
  retorno?: "cada_treino" | "semanal" | "ambos";
  ```

### 7.2 Lado do aluno: o cartão "Fechar a semana" no Hoje

**Quando aparece:**
- de domingo 12:00 a terça 23:59 (relógio do aparelho);
- só se a ficha tiver `retorno` "semanal" ou "ambos";
- só uma vez por semana. Depois de enviado, vira a linha "Fechamento enviado dom., 18:40".

**Esquema a 390:**

```
┌ folha papel 358, raio 10 ──────────────────────────┐
│╔ faixa borracha 358×156 ══════════════════════════╗│
│║ FECHAR A SEMANA          (.plate-type 1,6rem giz)║│ 16,09:1
│║ 07 A 13/12               (.col-head giz 70%)     ║│ 8,30:1
│║ [BarraDaSemana 326×48:  A●  B●  C○ ]             ║│ componente existente
│║ 2 de 3 treinos · 1 recorde  (0,9375rem giz)      ║│
│╚══════════════════════════════════════════════════╝│
│ Como foi a semana?               (Label 600 0,8125rem)
│ [Péssima][ Ruim ][  Ok  ][ Boa  ][Ótima]  5 chips 62×44, gap 6
│ Quantos dias você consegue treinar na próxima semana?
│ [1][2][3][4][5][6]                        6 chips 44×44, gap 8
│ Quer dizer algo para Camila? (opcional)
│ ┌──────────────────────────────────────────────┐ │ textarea 88, contador "0/280"
│ └──────────────────────────────────────────────┘ │
│ Vai junto: 1 treino que ainda não foi enviado.   │ aço 0,9375rem
│ [ Mandar o fechamento para Camila        (56) ]  │ mesmo estilo do "Enviar para Camila" de hoje
│ [ Agora não (44) ]                               │
└──────────────────────────────────────────────────┘
```

**Detalhes:**
- **Semana sem treino:** a barra fica com as anilhas em contorno e o texto diz "Semana sem treino registrado." Sem julgamento, sem vermelho.
- **Perguntas opcionais:** dá para mandar sem responder.
- **"Como foi a semana?"** tem a mesma natureza do `feeling` por treino, que já existe. Não é conteúdo novo de saúde.

**Mensagem no WhatsApp (texto exato, formato de `treinosMessage`):**

```
Camila, fechamento da semana (07 a 13/12):
2 de 3 treinos · 1 recorde
Semana: Boa
Próxima semana: 3 dias
Recado: Viajo na quinta, treino no hotel.

Para registrar no seu painel do Shape Real, abra: https://shape-real-app.vercel.app/receber#d=…
```

O recado entra na mensagem como a `note` do treino já entra ("Anotação: …", MEDIDO em `transfer.ts`). Não é a regra do recado do personal, que nunca vai na mensagem.

**Estados**

| Estado | O que aparece |
|---|---|
| Enviado | "Envio iniciado às 18:40. Se a mensagem não saiu no WhatsApp, envie de novo." (o padrão atual de `SendToCoach`) |
| Offline | Funciona: o link é montado no aparelho e o WhatsApp guarda a mensagem. |
| "Agora não" | Esconde até o dia seguinte. |

### 7.3 O pacote

```ts
// TreinosPacket (transfer.ts) — campo novo, padrão extra()
fechamento?: {
  semana: string;              // segunda-feira ISO da semana, "2026-12-07"
  semanaFoi?: 1 | 2 | 3 | 4 | 5;
  diasProxima?: 1 | 2 | 3 | 4 | 5 | 6;
  recado?: string;             // até 280 (RECADO_MAX)
};
```

- **Tamanho:** o link `/receber` de 1 treino tem 886–925 caracteres (MEDIDO pela frente de tarefas). O fechamento soma ~80 caracteres (ESTIMADO). O teto de 20 sessões continua.
- **Idempotência:** a chave é `studentRef` + `semana`. O mesmo link de novo atualiza, sem duplicar.

### 7.4 Lado do personal: `/receber` reconhece o fechamento

**Esquema a 390** (prévia e registrado usam o mesmo conteúdo; só muda a barra de ação):

```
y=56  ┌ faixa borracha 390 (sangrada) × 168 ─────────────┐
      │ SEMANA DE BEATRIZ        (.plate-type 1,6rem giz)  │
      │ 07 A 13/12 · ENVIADO DOM., 18:40  (.col-head)      │
      │ [BarraDaSemana grande 358×64: A● B● C○]            │
      │ 2 de 3 treinos · 1 recorde                         │
y=224 └────────────────────────────────────────────────────┘
      O QUE MUDOU                         (.plate-type 1,375rem)
      ┌ folha ───────────────────────────────────────────┐
      │ [A] Agachamento no Smith   20 → 22,5 kg           │ compareWithLastSameDay (existe)
      │ [B] Remada curvada   +2 reps com 30 kg  🏆 RECORDE │
      └──────────────────────────────────────────────────┘
      O QUE FALTOU
      ┌ folha ───────────────────────────────────────────┐
      │ [C] Treino C não veio                             │
      │ [A] 3 de 21 séries (parcial)                      │
      │ ⚠ Marcou dor no Treino A                          │ ph-no-capture
      └──────────────────────────────────────────────────┘
      DA BEATRIZ
      ┌ folha ───────────────────────────────────────────┐
      │ Semana: Boa · Próxima semana: 3 dias              │
      │ “Viajo na quinta, treino no hotel.”               │
      └──────────────────────────────────────────────────┘
      PRÓXIMA AÇÃO
      ┌ folha com borda esquerda 4px iron ───────────────┐
      │ Perguntar como está a dor antes do próximo treino.│
      └──────────────────────────────────────────────────┘
┌ barra fixa embaixo, papel, borda de cima pauta ────────┐
│ ANTES:  [ Registrar no painel de Beatriz      (56) ]   │
│ DEPOIS: [ Responder Beatriz  (verde, 56)          ]    │
│         [ Ver Beatriz (44) ]                           │
└────────────────────────────────────────────────────────┘
```

**Detalhes**
- **Topo:** o vazio de ~240 px em cima (MEDIDO) some. O conteúdo encosta no topo.
- **Link de 1 treino (não fechamento):** usa o mesmo molde, sem a faixa da semana. É o que a frente de tarefas propôs em C5 (revisão com "Responder"). Concordo e somo:
  - a comparação "última vez", via `compareWithLastSameDay`, que já existe e diz só o que melhorou;
  - o selo de recorde.

**Estados**

| Estado | O que aparece |
|---|---|
| Fechamento já registrado | "ESTE FECHAMENTO JÁ ESTÁ NO PAINEL DE BEATRIZ" (igual ao treino repetido) |
| Aluno não reconhecido | o caminho de associação que já existe (`matched`) |
| Link estragado | a tela "Este link não abriu", que já existe |
| Offline | registra (é local); "Responder" abre o WhatsApp |

### 7.5 "Próxima ação" e o rascunho da resposta, por regra fixa

**Novo `src/lib/domain/resposta.ts`** (puro, testado, sem rede, sem modelo):
- `proximaAcao(...)`: uma ação só, na primeira regra que bater.
- `rascunhoDeResposta(...)`: o texto, montado só com fatos do pacote.

| Ordem | Condição | "Próxima ação" (texto exato) | Rascunho (texto exato; `{…}` vem do pacote) |
|---|---|---|---|
| 1 | dor marcada | "Perguntar como está a dor antes do próximo treino." | texto existente de `contactMessage("dor_marcada")` |
| 2 | `diasProxima` < dias da ficha | "Beatriz disse que consegue 2 dias. A ficha tem 3." → botão "Ajustar a ficha" | "Oi, {first}! Vi que esta semana dá para 2 dias. Vou ajustar a ficha e te mando." |
| 3 | ficha vence em 7 dias ou menos | "A ficha vence em 3 dias. Montar a próxima." | — (ação, não mensagem) |
| 4 | troca repetida | "Rever o Supino com halteres: trocado em 2 dos 3 últimos Treinos A." | — (rascunho de ficha, §8) |
| 5 | faltou treino | "Responder: o Treino C ficou faltando." | "Oi, {first}! Vi sua semana: {feitos} de {meta} treinos. Na próxima, comece pelo {letra}, que ficou faltando." |
| 6 | recorde | "Parabenizar pelo recorde." | "Oi, {first}! Recorde no {exercício}: {valor}. Parabéns!" |
| 7 | melhora sem recorde | "Responder com o que melhorou." | "Oi, {first}! Recebi seu Treino {letra} de {quando}. {exercício} subiu de {antes} para {depois}. Boa!" |
| 8 | nada disso | "Responder com um ok." | "Oi, {first}! Recebi seu Treino {letra} de {quando}. Tudo certo por aqui." |

**Regras do rascunho**
- **Nenhum número fora do pacote.** Todo `{valor}` vem de `Session` ou de `compareWithLastSameDay`. Teste: o texto gerado só contém números presentes na entrada.
- **Três variações por tipo**, escolhidas por `hash(studentId + semana)`. É determinístico e testável, e evita a mesma frase toda semana.
- **A revisão é o próprio WhatsApp:** o rascunho abre na conversa e só sai quando o personal toca em enviar. Não há caixa de texto no app (seria um passo a mais). No ⋯ há **"Outra mensagem"** para trocar de variação.
- **Sem emoji no texto gerado.** O personal põe se quiser.

### 7.6 O boletim de segunda (visão da turma)

**Quando:** segunda e terça, entre a fila e a turma. Esquemas no §5.2 e no §5.3.

**Conteúdo (semana ISO anterior, só do que chegou):**

| Número | Texto |
|---|---|
| **18/23** | "mandaram treino" (nunca "treinaram") |
| **52** | "treinos recebidos" |
| **9** | "recordes" |
| **4** | "sem notícias" |

- A dor **não entra** como número no boletim; está na fila.
- **Cada número é um filtro da turma.** Tocar em "4 sem notícias" filtra a lista e mostra "Mostrando 4 sem notícias · Limpar". Alvo de 44 px ou mais.
- **"Travou":** é a carga parada. Fica como linha opcional dentro do boletim, se houver: "Carga igual há 3 treinos: Ana (Supino), Rui (Leg press)". A regra está no §4.

**Onde:** novo `src/lib/domain/boletim.ts` (puro, com testes de virada de semana e de fuso) e `BoletimDaSemana` em `alunos/page.tsx`.

---

## 8. Sugestão que vira rascunho para o personal aprovar

**Concordo com o PDF só em parte:** rascunho para mudança **estrutural**, nunca para cada carga.

- O app do aluno já sugere a próxima carga (`suggestNext` em `progression.ts`, MEDIDO).
- Pedir aprovação de cada aumento afogaria o personal: 30 alunos × 3 treinos × ~6 exercícios ≈ 540 decisões por semana (ESTIMADO).

**Os três rascunhos (novo `src/lib/domain/rascunho-ficha.ts`, puro e testado)**

| Id | Gatilho | O que o rascunho faz | Botões |
|---|---|---|---|
| **R1 Troca repetida** | mesmo `trocadoDe` em 2 das 3 últimas sessões do mesmo dia | troca o exercício X pelo Y na ficha, mantendo séries e repetições | **"Usar o Supino com barra na ficha"** / "Manter como está" (não pergunta de novo para esse par) |
| **R2 Próxima ficha** | ficha vence em 7 dias ou menos, ou já venceu | copia a ficha atual com as cargas espelhadas (`mirrorLoads`, que já existe), o mesmo sistema e `semanas` do jeito de trabalhar; abre no editor como **rascunho**, sem ativar | "Abrir rascunho" → editor → "Salvar ficha" |
| **R3 Menos dias** | fechamento com `diasProxima` menor que os dias da ficha | abre o gerador (`gerar_ficha`) com `dias` pré-preenchido | "Abrir o gerador com 2 dias" / "Manter" |

**Regras**
- **Aprovar salva a ficha. Não envia.** Depois aparece o passo existente "Enviar a ficha atualizada" (`enviar_ficha`, kind `mudou`). Isso respeita a decisão "um controle de envio por vez" e a recusa do "Salvar e enviar".
- **Histórico local na ficha:** `program.alteracoes?: { at, tipo: "troca" | "renovacao" | "dias", de?, para? }[]`, mostrado na aba Ficha como "12/12 · Supino com halteres → Supino com barra (a partir das trocas de Beatriz)".
- **Texto para o aluno:** nada diz "aprovado pelo personal". O recado e a ficha nunca falam em revisão ou aprovação (decisão registrada). A placa de assinatura só sai em ficha que veio do personal sem alteração no aparelho do aluno (decisão registrada).

**Onde aparece**
- na fila (tipo 13, "Ver sugestão");
- no bloco "Agora" da página do aluno;
- como "Próxima ação" no `/receber`.

**O que fica fora:** ajuste de carga, de volume ou de repetições por regra. Seria conteúdo de prescrição gerado pelo app, o que pede revisão profissional, e o aluno já tem a progressão dele.

---

## 9. A página do aluno reorganizada

### 9.1 Esquema a 390×844 (Beatriz, depois de um treino recebido)

```
y=0    barra borracha 56 (existe)
y=56   ╔ cabeçalho borracha, sangrado, 390×216 (data-surface="dark") ═══╗
       ║ [← Alunos 44]                                     [⋯ 44]      ║
y=104  ║ (B) BEATRIZ LIMA          inicial 44 · .plate-type 2,5rem giz  ║ 1 linha, trunca
y=152  ║ 34 anos · Hipertrofia · 3x por semana   giz 70% 0,9375rem      ║ 8,30:1
       ║ [Limitação: joelho direito]   pílula warn-surface, 28 (se houver)║
y=184  ║ [BarraDaSemana 358×48:  A◐   B○   C○ ]                         ║ só a anilha nova anima
y=240  ║ 1 de 3 na semana (1 parcial) · último retorno hoje, 07:12      ║
y=272  ╚════════════════════════════════════════════════════════════════╝
y=288  AGORA                                     (.col-head aço)
       ┌ folha papel 358 ─────────────────────────────────────────────┐
       │ Beatriz mandou o Treino A · hoje, 07:12   (1,0625rem 600)     │
       │ [ Responder Beatriz            (verde 56, largura toda) ]     │
       │ Mais 2: questionário pedido há 3 dias, termo do PAR-Q    ›    │ linha 44
y=472  └──────────────────────────────────────────────────────────────┘
y=488  [ TREINOS ][ FICHA ][ DIETA ][ EVOLUÇÃO ]  trilho borracha 52 · 4×89,5 · ativa amarela
y=556  ┌ linha do feed 96 ────────────────────────────────────────────┐
       │ [A 44] Treino A · hoje                                     ⌄ │ 1,0625rem 700
       │        3 de 21 séries (parcial) · Como foi: Bom              │ 0,9375rem aço
       │        Agachamento no Smith 20 → 22,5 kg · ⚠ Senti dor       │
       ├──────────────────────────────────────────────────────────────┤
       │ [C 44] Treino C · 30/11                                    ⌄ │
       │        21 de 21 séries · Como foi: Ótimo · 🏆 RECORDE         │
y=748  └──────────────────────────────────────────────────────────────┘
y=777  fim da área útil
```

**Comparação com hoje (MEDIDO hoje, ESTIMADO na proposta):**

| Bloco | Hoje | Proposta |
|---|---|---|
| Ação de resposta | não existe | y ~360 |
| Último treino | y 1.036 | y ~556 |
| Abas | grade 3×2 | uma linha |

**Detalhes**
- **Cabeçalho escuro de borracha:** dá identidade (a "moldura em borracha" do DESIGN.md) e põe a semana do aluno no lugar mais visível. Hoje a primeira tela da página do aluno tem 2% de cor de anilha e 77% de papel e giz (estudo anterior).
- **Menu ⋯ do cabeçalho:**
  - "Ver como aluno";
  - "Abrir conversa no WhatsApp";
  - "Relatório de evolução";
  - "Dados do aluno";
  - "Suas anotações";
  - "Desvincular".

  Hoje vários desses são botões soltos no topo (MEDIDO).
- **"Agora":** é o item da fila desse aluno, com os mesmos tipos e textos do §6.1. Usa `ProximosPassos` (`next-steps.ts`) para os passos de cadastro.
  - Sem nada pendente: "Nada pendente com Beatriz." e o botão secundário "Escrever para Beatriz".
- **Um controle de envio por vez:**
  - quando a ficha mudou ou nunca foi enviada, o "Enviar para o celular de Beatriz" aparece **no Agora**;
  - nos outros casos, aparece **só na faixa da aba Ficha** e no ⋯;
  - nunca nos dois lugares ao mesmo tempo.

### 9.2 As 4 abas

| Aba | Conteúdo | Vem de |
|---|---|---|
| **Treinos** (padrão) | Feed dos retornos e dos fechamentos, do mais novo para o mais antigo. Cada linha de 96 px abre no lugar e mostra as séries. O fechamento é uma linha "Semana 07–13/12 · 2 de 3 · Boa". | junta "Resumo" (Treinos recebidos, Último treino) e "Histórico" (`HistoryView`) |
| **Ficha** | Faixa: "FULL BODY ABC · vence em 12 dias" + "No celular de Beatriz: versão atual. Confirmado pelo treino recebido em 11/12." (texto que já existe) + [Editar 44] [Enviar 44] + histórico de mudanças (§8) + a ficha | "Ficha" e "Ficha ativa" |
| **Dieta** | como hoje | "Dieta" |
| **Evolução** | medidas compactas, gráficos e "Gerar relatório de evolução" | "Evolução", "Medidas" e "Relatório" |

O endereço continua `/alunos/ver?id=`. A aba pode ir em `&aba=`; a medição já descarta a query (R4-17).

### 9.3 Esquema a 1280

```
┌ nav ┐┌────────────────────────────── 960 ───────────────────────────────────┐
│     ││╔ cabeçalho borracha 960×176 ════════════════════════════════════════╗│
│     ││║ ← Alunos   (B) BEATRIZ LIMA   34 anos · Hipertrofia · 3x     [⋯]    ║│
│     ││║ [BarraDaSemana 480×56]   1 de 3 na semana · último retorno hoje     ║│
│     ││╚═════════════════════════════════════════════════════════════════════╝│
│     ││┌ coluna 608 ──────────────────────┐ ┌ coluna 328 ─────────────────┐ │
│     │││ AGORA (folha)                     │ │ FICHA ATIVA                  │ │
│     │││ [Responder Beatriz]               │ │ Full Body ABC · vence 12 dias│ │
│     │││ [TREINOS][FICHA][DIETA][EVOLUÇÃO] │ │ No celular dela: atual ✓     │ │
│     │││ feed de treinos (linhas 88)       │ │ [Editar] [Enviar]            │ │
│     │││                                   │ │ MEDIDAS (3 números)          │ │
│     │││                                   │ │ SUAS ANOTAÇÕES               │ │
│     ││└───────────────────────────────────┘ └──────────────────────────────┘ │
└─────┘└──────────────────────────────────────────────────────────────────────┘
```

608 + 24 de espaço + 328 = 960.

### 9.4 Estados da página do aluno

| Estado | Texto e ação |
|---|---|
| **Ficha nunca enviada** | Agora: "A ficha de Beatriz está pronta e ainda não foi enviada." [Enviar para o celular de Beatriz] (56) |
| **Enviada, nada recebido** | Feed vazio: **"Nada recebido de Beatriz ainda."** "Quando ela terminar um treino, ela toca em “Enviar para Camila” e o link chega no seu WhatsApp." [Lembrar Beatriz] (44; abre o texto existente de "sem notícias" quando passar do limite) |
| **Sem ficha** | Agora: "Beatriz ainda não tem ficha." [Montar a ficha] (56) |
| **Carregando** | Esqueleto do cabeçalho (216) + 3 linhas de 96 |
| **Aluno não encontrado** | a tela de erro que já existe |
| **Offline** | tudo funciona (local); WhatsApp e envio abrem o app do WhatsApp |

### 9.5 Movimento

- **Anilha nova na `BarraDaSemana`:** só a nova entra (520 ms, curva da casa, 90 ms entre anilhas, como já está no DESIGN.md).
  - A barra parte do **estado anterior**: guardar `sr:visto:{aluno}:semana` = contagem já vista.
  - Com movimento reduzido, aparece sem animação.
- **Linha do feed abrindo:** `grid-template-rows` em 220 ms; seca no modo reduzido.

### 9.6 Onde no código

- `src/components/aluno/aluno-pagina.tsx`:
  - cabeçalho novo;
  - `AgoraDoAluno`;
  - `TABS` de 6 para 4 e `Segmented columns={4}`;
  - o Resumo sai.
- `src/components/views/history-view.tsx`: linha rica e acordeão, reaproveitados no feed.
- `src/components/treino-visual.tsx`: `BarraDaSemana` com a prop `anterior`.

---

## 10. O envio da ficha como momento de marca (direção C: assinatura do personal)

### 10.1 Hoje (MEDIDO)

**Do lado do personal (cel-12, pc-12 e código)**
- O diálogo "Enviar para o celular de Beatriz" tem uma tabela Ficha/Dieta, "Escrever um recado (opcional)" e "Enviar no WhatsApp" (`bg-plate-green`, **h-11 = 44 px**).
- Depois: "Copiar mensagem", a região de estado e um aviso.
- A mensagem termina com "— Camila Duarte (demonstração)" (`coachSignature`).

**Do lado do aluno (cel-20)**
- O `/abrir` mostra "BEATRIZ, SUA FICHA CHEGOU." num cartão branco, com o botão preto "Salvar no meu celular".
- Tem **0% de cor de anilha**.

O momento em que o personal entrega o trabalho dele parece um formulário.

### 10.2 Proposta: o diálogo vira a prévia do que o aluno vai abrir

A 390 é uma folha de baixo com até 92vh. A 1280 é um `Dialog` de 480.

```
┌ folha de baixo, raio de cima 10 ─────────────────────────┐
│ ENVIAR PARA BEATRIZ          (.plate-type 1,6rem) [× 44]  │
│ ASSIM ELA VAI ABRIR          (.col-head aço)              │
│ ┌ prévia 326 × ~300 (escala 0,85 do /abrir) ───────────┐ │
│ │╔ CampoDoTreino vermelho 25 #d3241c, 326×132 ═══════╗ │ │ componente existente
│ │║ [A][B][C]   LetraDoTreino 32                       ║ │ │
│ │║ BEATRIZ, SUA FICHA CHEGOU.  .plate-type 1,6rem     ║ │ │ BRANCO 100% (5,20:1)
│ │╚════════════════════════════════════════════════════╝ │ │ (branco 85% dá 4,08:1: reprova)
│ │┌ PLACA DE ASSINATURA, borracha #161616, 326×68 ─────┐ │ │
│ ││ CAMILA DUARTE      Big Shoulders 900 1,375rem giz   │ │ │ 16,09:1
│ ││ CREF 000000-G/SP   .col-head giz 70%                │ │ │ 8,30:1
│ │└─────────────────────────────────────────────────────┘ │ │
│ │ “Começa leve na segunda, depois a gente sobe.”         │ │ recado em papel, se houver
│ └────────────────────────────────────────────────────────┘ │
│ Vai junto: Ficha Full Body ABC (3 treinos · 6 semanas)     │ 0,9375rem
│            Dieta (5 refeições)                              │
│ [ Escrever um recado (opcional)                 (44) ]     │ RecadoDoEnvio existente
│ [ Enviar no WhatsApp     (verde, 56, largura toda) ]       │ sobe de 44 para 56
│ [ Copiar mensagem (44) ]                                   │
│ (região de estado)                                         │
└────────────────────────────────────────────────────────────┘
```

**Regras da prévia e da placa**
- **Cor do campo:** é a cor do primeiro treino da ficha (`cor-do-treino.ts`: A vermelho, B azul…). **O personal assina; a cor de anilha não muda.** Ele não escolhe cor nem põe logo.
  - Um logo no pacote incharia um link que já tem 4.490 caracteres (MEDIDO pela frente de tarefas).
  - Um logo vindo de servidor quebraria o "nada sai do aparelho".
- **Placa de assinatura:** novo componente `PlacaDoPersonal` em `src/components/brand.tsx` ou num arquivo novo, `assinatura.tsx`.
  - Sem CREF, a placa mostra só o nome.
  - **Não aparece** em ficha alterada no aparelho do aluno (decisão registrada).

**Depois do toque em "Enviar no WhatsApp"**
- Um carimbo **"ENVIO INICIADO · 09:14"** cai sobre a prévia:
  - borda iron de 2 px, `.plate-type` 1,375rem e rotação de −4°;
  - `--animate-stamp` de 260 ms com `cubic-bezier(0.16,1,0.3,1)`, escala de 1,15 para 1 e opacidade de 0 para 1;
  - com movimento reduzido, aparece sem escala nem rotação.
- A região de estado mantém o texto atual: "Envio iniciado às 09:14. Confira na conversa com Beatriz se a mensagem saiu." (MEDIDO pela frente de tarefas).
- **Nunca** "Entregue" ou "Recebido". "Recebido" só aparece quando o eco voltar com um treino, como já é hoje.

### 10.3 A assinatura em todo lugar onde o aluno vê o personal

| Lugar | Forma | Onde no código |
|---|---|---|
| `/abrir` | a mesma placa, sob o campo da cor do treino (troca o cartão branco) | `src/app/abrir/page.tsx` (ligação com a frente de momentos) |
| Hoje do aluno | placa pequena (48 de altura): "FICHA DE CAMILA DUARTE · CREF …" | tela Hoje |
| Relatório em PDF | placa no rodapé | relatório |
| Mensagem do WhatsApp | "— Camila Duarte · CREF …" (já existe: `coachSignature`) | `transfer.ts` |
| Conta do personal | prévia ao vivo da placa enquanto ele digita nome e CREF: "Assim sua assinatura aparece para os alunos." | `src/app/(painel)/conta/` |

A prévia do link no WhatsApp é por rota e **não pode levar nome**: o hash não chega ao servidor. Isso é de outra frente; cito só a ligação.

### 10.4 Medição

O `ficha_link_sent` já existe. Somar `{ com_recado: bool, com_cref: bool }`, sem texto.

---

## 11. Estados vazios do primeiro dia (personal com 0 alunos)

### 11.1 Hoje (MEDIDO no código)

- Caixa "Seu painel está pronto", com 3 passos:
  1. "Cadastre um aluno"
  2. "Monte a ficha e a dieta"
  3. "Envie para o celular do aluno"
- `Empty` "Nenhum aluno ainda" / "Cadastre seu primeiro aluno. Depois é só montar a ficha e a dieta e enviar pelo WhatsApp."
- No `/testar`, o primeiro aluno fica a 1.544 px (estudo anterior).

### 11.2 Proposta: "A barra do primeiro dia"

Aplica a Regra da Carga Crescente do DESIGN.md: 10 → 15 → 20 → 25.

```
y=80   SEU PRIMEIRO ALUNO                    (.plate-type 2,5rem iron)
y=128  Cadastre, monte a ficha e envie pelo WhatsApp.
       O aluno abre sem cadastro.            (1,0625rem aço)
y=184  ╔ campo azul 358 × ~330 ════════════════════════════╗
       ║ A BARRA DO PRIMEIRO DIA    (.col-head branco)     ║
       ║ [barra cromada: ○10  ○15  ○20  ○25]  326×56       ║ anilhas vazias em contorno
       ║ ① Cadastrar o aluno            anilha verde 10    ║ 0,9375rem branco
       ║ ② Montar a ficha               anilha amarela 15  ║
       ║ ③ Enviar pelo WhatsApp         anilha azul 20     ║
       ║ ④ Receber o primeiro treino    anilha vermelha 25 ║
       ║ [ Cadastrar aluno  (56, papel sobre azul, iron) ] ║ 18:1 o texto; papel/azul 6,81:1
       ║   Ver um aluno de exemplo  (44, link branco)      ║ usa os exemplos que já existem
       ╚═══════════════════════════════════════════════════╝
       Já tem alunos em outro app? Comece pelos 3 que treinam esta semana.
```

**Como a barra avança**
- Cada etapa feita **encaixa a anilha cheia**: 520 ms, curva da casa, como a `BarraDaSemana`. Com movimento reduzido, aparece sem animação.
- O botão principal muda para o próximo passo:
  - "Montar a ficha de Beatriz";
  - "Enviar para o celular de Beatriz";
  - "Mostrar como chega o treino". Esse último explica: "Quando Beatriz terminar um treino, o link chega no seu WhatsApp. No iPhone com o app instalado, toque em Colar."
- As etapas casam com o funil do piloto: Ativou (`student_created`), Entregou (`ficha_link_sent`) e Pegou (`treinos_link_received`). **Não precisa de evento novo.**
- Depois da etapa 4 (uma vez só), a barra some e entra a fila. Primeiro aparece o carimbo **"PRIMEIRO TREINO RECEBIDO"**: `--animate-stamp` de 260 ms, sem animação no modo reduzido.

### 11.3 Outros vazios e primeiras vezes

| Situação | Texto exato |
|---|---|
| Fila vazia | "TUDO EM DIA" · "Ninguém esperando resposta." |
| Turma filtrada sem resultado | "Ninguém com esse nome." [Limpar busca] |
| Modelos vazio (`program-list.tsx`) | Manter "Nenhum modelo ainda" e o texto atual. Somar: "Ou transforme uma ficha que você já montou: na página do aluno, Ficha › ⋯ › Salvar como modelo." (a ação existe, MEDIDO) |
| Primeira vez no computador com dados só no celular | "Este computador ainda não tem seus alunos. Os dados ficam em cada aparelho. Para trazer, faça a cópia de segurança no celular e toque em Restaurar aqui." |
| Conta (4.052 px) | Perfil com a placa ao vivo em primeiro; índice de 5 âncoras no topo; "Cópia de segurança" sobe para segundo no modo local, porque os dados moram no aparelho. |

---

## 12. O que medir no PostHog

**Regras de privacidade:**
- Nada de nome, telefone, e-mail, carga, texto digitado, id ou dado de saúde.
- Os tipos `dor` e `treino_ruim` **nunca** viram evento nem propriedade (mesmo padrão de `contatoParaMedicao`, que já não envia quando o motivo é dor).
- Só faixas.

### 12.1 Eventos novos ou alterados

| Evento | Propriedades (faixas) | Por quê |
|---|---|---|
| `coach_list_viewed` (existe) | + `dia_semana`: "seg"…"dom" | Testa a hipótese de que a segunda é o ritual. |
| `coach_queue_viewed` | `itens`: "0", "1-3", "4-9", "10+" (sem contar dor e treino ruim); 1 vez por dia | Mede o tamanho da fila e quantas vezes ela está zerada. |
| `coach_queue_action` | `tipo` (os do §6.1 menos `dor` e `treino_ruim`), `acao`: "principal", "ja_respondi", "dispensar", "desfazer", "sequencia" | Mostra que sinal leva a ação e o que é ignorado. |
| `coach_reply_opened` | `origem`: "fila", "receber", "aluno", "boletim"; `rascunho`: bool; `horas_desde`: "<1", "1-6", "6-24", "24+" | Taxa e tempo de resposta. O nome foi alinhado à frente de tarefas (C5). |
| `fechamento_sent` (aluno) | `treinos`: "0", "1-2", "3-4", "5+"; `perguntas`: bool; `com_recado`: bool | Adoção do fechamento. |
| `fechamento_received` (personal) | `treinos` (faixa), `dias_desde`: "0", "1", "2-3", "4+"; `via_paste`: bool | Atraso entre fechar e registrar. |
| `ficha_draft_shown`, `ficha_draft_applied`, `ficha_draft_dismissed` | `tipo`: "troca", "renovacao", "dias" | Diz se os rascunhos servem ou irritam. |
| `links_pasted_batch` | `links`: "2-3", "4-9", "10+"; `alunos` (faixa); `novos` (faixa) | Uso real da colagem em lote. |
| `boletim_viewed` | `alunos` (faixa) | Diz se alguém olha o boletim. |
| `ficha_link_sent` (existe) | + `com_recado`, `com_cref`: bool | Adoção da assinatura. |

**O que não criar:** um evento de "primeiro dia". O funil existente já mede as 4 etapas.

### 12.2 Indicadores para o painel do piloto

Todos são agregados, sem ids. As metas são HIPÓTESES, como em `piloto.md`.

1. **Taxa de resposta** = `coach_reply_opened` ÷ (`treinos_link_received` + `fechamento_received`), por semana. Meta de partida: 50% ou mais.
2. **Tempo até responder:** distribuição de `horas_desde`. Meta: maioria abaixo de 24 h.
3. **Fila zerada:** % de `coach_queue_viewed` com `itens = 0`.
4. **Retorno fresco:** % de `treinos_link_received` com `dias_desde_treino` ≤ 1 (a propriedade já existe).
5. **Adoção do fechamento:** `fechamento_sent` por semana ÷ personais com `retorno` semanal ou ambos.
6. **Volume de links por personal ativo:** `treinos_link_received` por semana. Deve cair com o fechamento semanal.

**O que não dá para medir sem ids:** se o aluno que recebe resposta manda mais. Isso fica para a entrevista do piloto ("Quem você responde costuma continuar mandando?").

---

## 13. Onde discordo, e por quê

### 13.1 Do PDF do dono

1. **"Check-in pendente" como sinal.** Pressupõe servidor. Aqui o check-in só existe se o aluno manda. O máximo honesto é "Fechamento não veio" na página do aluno, nunca como cobrança na fila.
2. **"Aluno sem registrar".** Não dá para saber se o aluno treinou sem mandar. O termo certo é o que o código já usa: "Sem notícias há N dias". Somo a variante "Nada recebido desde o envio da ficha".
3. **"Quer mover o de pernas pra sábado?"** Pressupõe agenda por dia da semana. As fichas daqui são por letra (ABC…), em sequência. Para o personal, o útil é "o Treino C ficou faltando; comece por ele". A pergunta do PDF também é dirigida ao aluno, não ao personal.
4. **Rascunho para toda sugestão.** Só para mudança estrutural (troca repetida, renovação, dias). Para carga, o app do aluno já progride (`suggestNext`) e a aprovação de cada kg seria ~540 decisões por semana com 30 alunos (ESTIMADO).
5. **"Fotos privadas por padrão".** Já é assim, por arquitetura: fotos nunca viajam. Não construir um "interruptor de privacidade", que sugeriria que elas podem ser compartilhadas. Compartilhar foto seria mudança de arquitetura.
6. **O PDF diz que o repositório é o blog estático.** Errado (MEDIDO): o app Next.js 16 está em `/home/user/shape-real/app`.
7. **"Hoje com uma ação grande".** Concordo para o personal, mas a ação grande é **o primeiro item da fila**, que muda. Não é um botão fixo.

### 13.2 Do estudo anterior (`docs/estudo-visual.md`)

1. **Item 8: "Barra da semana, uma por aluno na lista".**
   - Com 30 linhas a 360, a barra cromada de ~48 px por linha deixa a lista pesada e lenta de varrer.
   - Proposta: manter `SemanaEmLetras` (24 px) na lista e pôr a `BarraDaSemana` no cabeçalho do aluno, no fechamento e no boletim.
2. **Item 9: "quem treinou, quem travou, quem bateu recorde".**
   - "Treinou" vira **"mandou"**: só sabemos o que chegou.
   - "Travou" precisa de regra: carga igual em 3 retornos seguidos do mesmo exercício, sem recorde. É boletim, não fila, porque não é urgente.
3. **O painel enterrado não é só no `/testar`.** Na demonstração, a 360, o primeiro aluno começa em y 658 numa área útil que acaba em ~673 (MEDIDO + ESTIMADO).

### 13.3 Da frente de tarefas (`tarefas.md`)

1. Concordo com **C5** (revisão com "Responder") e **C12** (painel abre em "precisa de você"). Esta proposta é a versão completa das duas, e alinhei o nome do evento (`coach_reply_opened`).
2. **Discordo de mandar "Colar aqui" para o rodapé** (C12).
   - Para o personal de iPhone com o app instalado, colar é **a única porta de entrada** dos treinos (MEDIDO no código: `ColarNoAppCard`).
   - Proposta: tirar o banner, mas manter um botão de 44 px no topo, ao lado de "Adicionar aluno".

---

## 14. Riscos

1. **O fechamento depende do aluno mandar.** Pode ter adoção baixa. Por isso o padrão de hoje continua ("a cada treino") e o fechamento é escolha do personal.
2. **A fila pode virar culpa.** São 14 tipos. Mitigações:
   - um item por aluno;
   - prazo de 7 dias;
   - "Dispensar por hoje";
   - palavras neutras ("Sem notícias", nunca "sumiu");
   - nada de vermelho para problema.
3. **"Resposta iniciada" não é resposta.** O personal pode abrir o WhatsApp e não mandar. Fica explícito no texto, e há "Já respondi" para o caminho inverso.
4. **Dois aparelhos, duas filas.** Os dados são por aparelho. A tela precisa dizer isso (§11.3), senão o personal acha que perdeu respostas.
5. **Rascunhos robóticos.** Mitigações: 3 variações, a revisão sempre no WhatsApp, nunca envio sozinho e sem emoji. Testar o texto com personais antes.
6. **Conteúdo de saúde.**
   - O fechamento não pergunta sono, estresse nem dor.
   - O texto de dor reaproveita o que já existe.
   - Qualquer pergunta de saúde nova exige revisão (decisões 4 e 5).
7. **Tamanho do link.** O fechamento soma pouco (~80 caracteres, ESTIMADO), mas o teto de 20 sessões precisa continuar, sem fotos.
8. **Colar vários links no iOS pode não funcionar** (HIPÓTESE). Testar antes de construir.
9. **Mexer na ordem de `attention.ts`** quebra testes e textos atuais. A `fila.ts` deve **consumir** `attention.ts`, sem reescrever.
10. **Personal presencial.** "Sem notícias" é falso alarme para quem vê o aluno na academia. Esconder por padrão quando `conferir = "aula"` e validar no piloto.
11. **Concorrência em cobrança** (MFIT, Tecnofit; FONTE). Fica fora do escopo, mas pode pesar na escolha do personal. Levar como pergunta ao piloto.

---

## 15. O que não deu para ver ou conferir

- **Páginas oficiais** de Everfit, Trainerize e da central de ajuda Intercom: o WebFetch foi recusado (host fora da lista). Tudo de concorrente vem de trechos de busca.
- **Os apps nativos dos concorrentes:** não instalei nem testei nenhum.
- **Números de terceiros** (preço e nota do MFIT, US$ 25 do Hevy Coach) não conferidos na fonte primária.
- **Copiar várias mensagens no WhatsApp** (Android e iOS): não testado.
- **Personais reais:** nenhuma entrevista. As prioridades do §3.3 são hipótese.
- **Modo nuvem** (contas e convite com código): não exercitei. O estudo é do modo local, sem login.
- **A prévia de link por rota** (`/abrir`, `/receber` sem `opengraph-image`, MEDIDO no código): é de outra frente.
- **As abas pelo papel `tab`:** o `Segmented` não usa `role="tab"`. O seletor do roteiro voltou vazio e medi por título e posição.
- **Se o texto de dor de `contactMessage` passou por revisão profissional:** não achei registro. Se não passou, entra na mesma regra das decisões 4 e 5.
- **cel-13 e pc-13** não existem na pasta das capturas.

---

## 16. Recomendações em ordem

| # | Título | Prioridade | Esforço | Onde |
|---|---|---|---|---|
| 1 | Fila "Para hoje" no topo de `/alunos`, com "treino novo sem resposta" e estado local "resposta iniciada" | P0 | M | `alunos/page.tsx`, novo `lib/domain/fila.ts` (+teste), `attention.ts` |
| 2 | "Responder" com rascunho por regra fixa (fila, `/receber`, página do aluno) | P0 | M | novo `lib/domain/resposta.ts` (+teste), `receber/page.tsx`, `format.ts` (`waLink`) |
| 3 | `/receber` mostra o treino inteiro (cargas, Como foi, troca, dor, comparação) antes e depois de registrar; conteúdo no topo | P0 | P–M | `receber/page.tsx`, `progression.ts` (`compareWithLastSameDay`) |
| 4 | Turma compacta (72 px) e topo enxuto (sai parágrafo, boas-vindas, jeito, instalar; colar vira botão) | P0 | M | `alunos/page.tsx` (`StudentRow`, `PageHeader`, `ColarLink`) |
| 5 | Parcial visível como meia anilha | P1 | P | `treino-visual.tsx` (`SemanaEmLetras`, `BarraDaSemana`) |
| 6 | Fechamento da semana (aluno → personal) com `fechamento` e `retorno` como `extra()` | P1 | G | `transfer.ts`, `send-to-coach.tsx`, Hoje do aluno, `receber/page.tsx`, `work-style.ts`, `work-style-form.tsx` |
| 7 | Página do aluno: cabeçalho de borracha, "Agora", 4 abas, feed de treinos | P1 | G | `aluno-pagina.tsx`, `views/history-view.tsx` |
| 8 | Envio com prévia, placa de assinatura, carimbo e botão de 56 | P1 | M | `transfer-share.tsx`, novo `PlacaDoPersonal`, `treino-visual.tsx` (`CampoDoTreino`) |
| 9 | Colar vários links de uma vez | P1 | M | `lib/share-link.ts`, `colar-link.tsx`, extrair `registrarPacote()` de `receber/page.tsx` |
| 10 | A barra do primeiro dia | P1 | M | `alunos/page.tsx` (substitui a caixa de boas-vindas e o `Empty`) |
| 11 | Rascunhos de ficha (troca repetida, próxima ficha, menos dias) com histórico local | P2 | M–G | novo `lib/domain/rascunho-ficha.ts`, editor de ficha, `next-steps.ts` |
| 12 | Boletim de segunda (turma) com filtros | P2 | P–M | novo `lib/domain/boletim.ts`, `alunos/page.tsx` |
| 13 | Eventos novos no PostHog e 6 indicadores no painel do piloto | P2 | P | `lib/analytics.ts`, painel do piloto |
| 14 | Conta: placa ao vivo no Perfil, índice e cópia de segurança em segundo | P2 | P | `src/app/(painel)/conta/` |
| 15 | Personal presencial: esconder "sem notícias" quando `conferir = "aula"` (validar antes) | P2 | P | `fila.ts`, `work-style.ts` |

**Por que essa ordem:**
- Os P0 usam só dados que já chegam, sem formato de pacote novo, e fecham o ciclo que hoje fica aberto: o treino chega e ninguém responde.
- O P1 de maior esforço (fechamento) muda o pacote. Vale testar primeiro se o personal responde quando a tela pede (indicador 1), e só depois pedir ao aluno um link semanal.
