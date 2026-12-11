# Benchmark de UX das tarefas centrais — Shape Real (11/12/2026)

Estudo, não implementação: nada foi alterado em `/home/user/shape-real`. Tudo foi medido no app no ar (https://shape-real-app.vercel.app), nos modos de demonstração do aluno e do personal, com a guarda de medição ligada e sem criar contas. Nos exemplos, só aparecem os nomes fictícios da demonstração (Rafael, Beatriz, Marcos, Camila Duarte).

**Legenda.**
- **MEDIDO**: visto ou medido agora com Playwright.
- **VERIFICADO (trecho)**: lido num trecho de busca de uma página oficial ou de terceiros. A leitura direta das páginas foi recusada pela rede (ver seção 7).
- **ESTIMADO**: conta ou inferência minha, com o motivo.
- **HIPÓTESE**: julgamento, com o nível de confiança.

---

## Resumo

1. **Início em dois toques: já existe** (MEDIDO). Do Hoje até a primeira série marcada são 2 toques e 2 telas. O feedback aparece em 34–53 ms sem limitar a CPU e em 105–287 ms com a CPU 4× mais lenta. O aluno de personal que volta pelo link do WhatsApp, porém, leva 4 toques e vê "SUA FICHA CHEGOU" de novo, mesmo sem nada novo (MEDIDO).
2. **Registro sem internet: funciona depois do aquecimento** (MEDIDO). Fiz 3 séries, cortei a rede, recarreguei: as 3 séries e o descanso sobreviveram, e finalizar sem rede também salvou. Dois buracos:
   - o aviso "Sem internet…" é estático e sai da tela quando a sessão abre rolada no exercício aberto;
   - na primeira abertura, antes do aquecimento (5–7 s na rede do teste), recarregar sem rede cai em "Esta tela ainda não foi aberta neste aparelho".
3. **Alvos do treino abaixo da regra** (MEDIDO). Os −/+ de carga e reps têm **32×46 px** a 390 px e a 360 px. O ✓ da série tem 44×48 px, e os botões do descanso, 52–53×44 px. O próprio PRODUCT.md exige 44 px; a meta desta rodada para o treino é 56 px.
4. **Trocar só hoje: funciona, e a ficha não muda** (MEDIDO). São 2 toques com o exercício aberto, e o personal vê "no lugar de". Mas a troca é **bloqueada depois de uma série feita**, a sessão não mostra o rastro da troca e não há "desfazer".
5. **Dieta: não existe lançar refeição** (MEDIDO). O que há:
   - "Conferir o que comi", a 1.900 px de rolagem, abaixo do cardápio: 4 toques e 75 caracteres digitados. O total é refeito em 23 ms ao corrigir a porção.
   - Nada fica salvo: recarregar apaga a leitura. Não há repetir refeição, favoritos nem recentes.
6. **Ida e volta personal ↔ aluno: completa e honesta** (MEDIDO).
   - O personal envia a ficha em 3 toques. O aluno devolve o treino em 3 toques no app, mais o envio no WhatsApp.
   - O personal registra em 2 toques pelo link, e o mesmo link de novo não duplica.
   - O status diz "Envio iniciado", nunca "entregue".
   - Falta o fecho: o treino recebido não vira "precisa de resposta" e não há botão para responder ao aluno.
7. A ordem de correção que proponho (seção 5):
   - **P0**: linha da série com alvos de 56 px; aviso offline no cabeçalho do treino; "/abrir: sua ficha já está aqui"; revisão do personal com "Responder".
   - **P1**: trocar as séries que faltam, Hoje sem botão duplicado, rastro da troca, primeira abertura sem rede, painel abrindo em "precisa de você".
   - **P2**: "Comi" na dieta (capacidade nova), descanso maior sem tapar e acabamentos.

---

## 0. Método

| Item | Como foi feito |
|---|---|
| Aparelho simulado | Chromium do Playwright 1.63, 390×844, `isMobile`, `hasTouch`, UA de Pixel 7/Android 14, pt-BR, fuso America/Sao_Paulo. Extras a 360×780. |
| Gesto | `locator.tap()` (eventos de toque). Cada toque na tela conta 1. Digitação contada em caracteres. "Colar" conta 1 gesto (na vida real são 2: tocar e segurar, depois Colar). |
| Tempo até o 1º feedback | Medido **na página**: `performance.now()` no `pointerdown`, até o primeiro quadro (`requestAnimationFrame`) em que a condição visível vale (ex.: `aria-checked="true"`, diálogo aberto, URL nova). Também anotei o tempo "de parede", que inclui o custo do Playwright (+40 a +90 ms). |
| CPU de Android médio | Segunda rodada das tarefas 0–2 com `Emulation.setCPUThrottlingRate = 4` (**ESTIMADO** como aproximação de um Android médio; não é um aparelho real). |
| Rede | A do ambiente de teste (datacenter, rápida). Sem simulação de 3G. Os tempos de rede são **otimistas**. |
| Medição de uso | Guarda `live-mb/guarda.js` + `BLOCK_INGEST=1` + `context.route(/\/ingest\//)` respondendo `{}`. A aba do WhatsApp recebeu uma página local, então nada saiu para o WhatsApp. |
| Roteiros e dados | `out/roteiros/{lib,t012,t2b,t3,t4,t5,extras}.js`; resultados em `out/tarefas/*.json`; 52 capturas em `out/tarefas/*.png`; folha-resumo `out/tarefas/folha-tarefas.png`. |

---

## 1. Resultado por tarefa (MEDIDO, salvo marcação)

### Tarefa 0 — Do Hoje até a primeira série marcada

| Medida | Valor |
|---|---|
| Toques | **2**: "Começar treino B" → ✓ "Série 1 feita" |
| Telas | 2: `/hoje` → `/sessao?p=…&d=B` |
| Feedback: Começar treino | 53 ms em página (124 ms de parede); **287 ms com CPU 4×** |
| Feedback: série marcada | 34 ms (99 ms de parede); **105 ms com CPU 4×**. O ✓ entra com `animate-stamp` (260 ms, `cubic-bezier(0.16,1,0.3,1)`), `navigator.vibrate(30)` é chamado e a faixa de descanso "1:30" aparece |
| Alvos | Começar treino 358×56 ✓; ✓ da série **44×48** (passa 44, abaixo de 56); −/+ **32×46** (falha 44); campo de carga 65×46 (50×46 a 360 px); −15s 53×44, +15s 53×44, Pular 52×44; Finalizar treino 358×56; seletor A/B/C 44×44 |
| O que ajuda | A ficha sugere o treino do dia (B, o próximo da rotação). A carga já vem preenchida (55) e as reps vêm como placeholder (9): marcar sem digitar grava "55 × 9". A linha "Última vez (04/12): 55 kg × 9, 9, 9" e a proposta "Manter 55 kg: faltaram 9 reps para fechar 3×12" ficam acima das séries. |
| O que confundiu | Depois da 1ª série, "Trocar só neste treino" fica cinza (opacidade 0,5), sem explicar até o toque. A faixa de descanso (y=711) e o rodapé "Finalizar treino" (y=776) ocupam os 133 px de baixo da tela e escondem a linha "+ Série / Trocar" do exercício aberto. |

**Caminho real do aluno de personal** (MEDIDO na tarefa 5):
- 1º dia: link no WhatsApp → "Salvar no meu celular" → "Começar treino A" → ✓, **4 toques**.
- Dia 2, se ele reabre o mesmo link (caminho provável de quem não instala o app; HIPÓTESE, confiança média): a tela diz "MARCOS, SUA FICHA CHEGOU." com o botão "Atualizar minha ficha". O texto diz "A ficha e a dieta passam a ser as novas de Camila", mesmo sendo a mesma ficha. Até a 1ª série ficam também **4 toques** (MEDIDO até a tela de atualizar; o resto ESTIMADO pelo fluxo do 1º dia).

### Tarefa 1 — Iniciar o treino do dia

| Medida | Valor |
|---|---|
| Toques | **1** ("Começar treino B", em y=438 a 844 px, na 1ª dobra; sem a faixa da demonstração, cerca de y=378, ESTIMADO) |
| Telas | 2 |
| Trocar o treino do dia | +1 toque no seletor A/B/C (44×44) |
| Retomar | Com treino em andamento, o Hoje mostra o cartão "TREINO EM ANDAMENTO · 3 de 25 séries feitas · iniciado hoje. Ainda não está no histórico." com "Continuar treino". Funciona também sem internet. |
| O que confundiu | Logo abaixo do cartão, o campo azul continua dizendo "Começar treino B" e "PRÓXIMO TREINO: TREINO B", o mesmo treino que está em andamento. São dois botões principais para a mesma coisa. Pelo código (`decidirRascunho`), "Começar" retoma o rascunho e nada se perde, mas a tela não diz isso. |

### Tarefa 2 — Três séries, queda de internet, recarga

Roteiro: série 1 → série 2 → `context.setOffline(true)` → série 3 → `page.reload()` sem rede → conferir.

| Medida | Sem limitar CPU | CPU 4× |
|---|---|---|
| Toques | 3 séries + 1 recarga | igual |
| Feedback das séries 2 e 3 | 17 ms e 14 ms | 66 ms e 68 ms |
| Aviso "Sem internet. O que você registrar continua salvo neste aparelho." | aparece **14 ms** após o evento `offline`; 334×40 px no topo | 66 ms |
| Rascunho no aparelho antes da recarga | `sr:draft:…` com 3 séries feitas, descanso em andamento, 4.597 bytes | igual |
| Recarga sem rede até as séries | **181 ms**, mesma URL, sessão inteira pela cópia do service worker | **750 ms** |
| Depois da recarga | Cabeçalho "1/8 exercícios · 3/25 séries · 1.485 kg"; exercício 1 "3/3 feitas"; o descanso seguiu contando (1:29); nenhum erro de página | igual |
| Hoje sem rede | Abre, com "Continuar treino B" | igual |
| Finalizar sem rede | Salva: "Treino registrado (parcial) · salvo neste aparelho" | — |
| Volta da rede | O aviso some | — |

**Falhas e confusões**
- **O aviso offline some da tela** (MEDIDO). Ele é `position: static` no topo da página (`components/pwa.tsx`, `OfflineBar`, montado em `(painel)/layout.tsx`).
  - Com o exercício 2 aberto depois de fechar o 1, a recarga rolou a página até ele, e a captura `t2-03-recarregado-offline.png` não mostra o aviso.
  - Com o exercício 1 aberto, sem rolagem, o aviso aparece 244 ms após a recarga (`t2b.json`).
  - O cabeçalho do treino, que é `sticky`, não tem nenhum sinal de que está sem rede.
- **A primeira abertura tem uma janela sem proteção** (MEDIDO).
  - 2,3 s depois de chegar no Hoje, nenhuma tela estava guardada (`/hoje` e `/sessao` falsos no cache).
  - Cortei a rede: a sessão abriu (navegação interna) e a série foi marcada. Mas **a recarga sem rede caiu em "Esta tela ainda não foi aberta neste aparelho"** (`t2b-04-frio-recarga.png`).
  - O aquecimento completo de `/sessao` levou 5 s e 7 s (CPU 4×) na rede rápida do teste. Num 3G de academia, deve passar de 20 s (ESTIMADO, sem medição).
  - Não conferi se o rascunho ficou gravado nesse caso.

### Tarefa 3 — Trocar um exercício só neste treino

| Medida | Valor |
|---|---|
| Toques | **2** com o exercício já aberto ("Trocar só neste treino" → escolher); **3** se fechado (abrir o exercício 2 → Trocar → escolher) |
| Telas | Sessão → diálogo "TROCAR SÓ NESTE TREINO" → sessão |
| Feedback | abrir exercício 17 ms; diálogo 26 ms; troca aplicada 17 ms |
| Diálogo | Texto "A ficha não muda. Para trocar de vez, edite a ficha em Treinos." Já vem filtrado no grupo do exercício (Costas), com 23 opções. Linhas de 322×56 px e filtros de 59–104×44 px. A busca **não** pega o foco, então o teclado não cobre a lista (bom). |
| A ficha mudou? | **Não**. Em `/treinos/ver`, o Treino B continua com "Remada curvada com barra" e não tem a "Remada unilateral com halter (serrote)" (`t3-ficha-antes/depois.png`). |
| O exercício novo | Herda a série e a faixa ("4 × 6–8 por lado"), carga vazia, "Última vez: primeiro registro. Primeira vez: escolha uma carga que deixe 2 reps de sobra." |
| O personal vê? | **Sim**: na mensagem do WhatsApp ("Supino reto com barra (no lugar de Supino reto com halteres): 20×10"), no `/receber` ("Troca: …") e no histórico do aluno, depois de abrir o item. |

**Falhas e confusões**
- **Bloqueada depois de uma série feita** (MEDIDO). O botão fica com `aria-disabled` e opacidade 0,5. Ao tocar, aparece: "Este exercício já tem série feita. Para fazer outro, use 'Adicionar exercício'." O caso "o aparelho foi ocupado entre a 1ª e a 2ª série" fica sem saída boa: o original fica com séries pendentes e o novo entra sem o "no lugar de" para o personal. Quão frequente é esse caso: HIPÓTESE, confiança média.
- **A sessão não mostra o rastro da troca** (MEDIDO). O bloco trocado só mostra o nome novo, sem "no lugar de…" e sem "Desfazer". Desfazer exige abrir a troca de novo e achar o original.
- **A lista não marca o atual nem os que já estão no treino** (MEDIDO). "Remada curvada com barra", que é o próprio exercício, "Puxada frontal" e "Remada baixa" (já estão no treino) aparecem como opções comuns.
- "Mudar a ficha" fica separado, como o PDF quer, mas é só texto ("edite a ficha em Treinos"), sem atalho.

### Tarefa 4 — Lançar uma refeição e corrigir a porção

**O app não tem lançamento de refeição (diário)** (MEDIDO). Procurei na Dieta por "Repetir", "Favorit", "Recentes", "Código de barras", "Foto", "Diário", "Registrar refeição", "Adicionar refeição" e "Comi": nenhum existe. O que existe é o cardápio e o "Conferir o que comi", e documentei os dois.

| Medida | Conferir o que comi | Corrigir porção no cardápio |
|---|---|---|
| Toques | **4**: aba Dieta → campo → "Analisar" → campo de quantidade | **3**: "Editar dieta" → campo "Gramas de Pão francês" → "Salvar dieta" |
| Digitação | 72 caracteres ("Almoço: 4 colheres de arroz, 1 concha de feijão, 150g de frango grelhado") + 3 dígitos | 3 dígitos |
| Rolagem | **1.900 px** até o campo (y=2.247 na página): o placar de metas e o cardápio inteiro vêm antes | — |
| Feedback | Analisar → "O que eu li" em **40–44 ms** (motor local; IA desligada). Total refeito **23 ms** após a 1ª tecla: "534 de 3.020 kcal · proteína 57 de 163 g" → "486 … 47 de 163 g" | Editar 47 ms |
| Leitura | 3 alimentos reconhecidos, com a medida caseira explicada: "4 colheres de servir ≈ 180 g (arroz branco cozido: 1 colher de servir = 45 g)", "1 concha ≈ 86 g" | — |
| Alvos | campo 324×126; Analisar 89×44; quantidade 80×44 (só em gramas) | Editar dieta 358×44; gramas 80×44; Salvar dieta 134×56 |
| Fica salvo? | **Não**: o rodapé avisa "o texto não fica salvo", e recarregar apaga a leitura. A única saída é "Usar como meu cardápio", que substitui o cardápio. | Sim |

**Confusões**
- A ação diária de quem segue dieta (registrar o que comeu) está no fim da página, abaixo do plano.
- A porção corrigida é só em gramas no campo. A medida caseira aparece como texto, não como unidade escolhível.
- No modo de edição do cardápio, a barra flutuante "Cancelar / Salvar dieta" cobre a primeira linha de alimento a 390 px (`t4-04-editar-cardapio.png`).

### Tarefa 5 — Ida e volta entre personal e aluno

| Etapa | Toques | Telas | Feedback | O que se vê |
|---|---|---|---|---|
| **Personal envia a ficha** | **3** (aluno → "Enviar para o celular de Beatriz" → "Enviar no WhatsApp") + enviar no WhatsApp | /alunos → aluno → diálogo | 99 / 34 ms | Mensagem: "Oi, Beatriz! Sua ficha e sua dieta estão no Shape Real. Abra este link…". O link `/abrir` tem **4.490 caracteres**. Depois do toque: "Envio iniciado às 12:45. Confira na conversa com Beatriz se a mensagem saiu." |
| **Aluno abre e salva** | 2 (link → "Salvar no meu celular", 350×56) | /abrir → /hoje?ficha=1 | link → tela pronta 532–551 ms (parede); salvar 201–206 ms | "BEATRIZ, SUA FICHA CHEGOU." com o nome do personal no topo; o Hoje confirma "Ficha salva neste celular." |
| **Aluno treina e finaliza** | 1 + séries + "Finalizar treino" + "Finalizar assim mesmo" (só se parcial) | sessão → diálogo → resumo | 16–57 ms | Resumo "PARTE DO TREINO NA CONTA."; sensação e anotação são opcionais |
| **Aluno devolve** | **3** no app ("Enviar para Camila", 350×56 → "Enviar no WhatsApp", 324×44 → "Concluir", 350×56) + enviar no WhatsApp | resumo → diálogo → /hoje | 35 ms | Mensagem legível com cargas por exercício e a troca. O link `/receber` tem 886–925 caracteres. Estado: "Envio iniciado às 12:47. Se a mensagem não saiu no WhatsApp, envie de novo." O histórico do aluno marca "Envio iniciado · 11/12". |
| **Personal registra (link)** | **2** (link → "Registrar no painel de Beatriz", 350×56) | /receber | 17 ms | "1 TREINO PARA REGISTRAR", a plaquinha A, "Troca: Supino reto com barra (no lugar de Supino reto com halteres)", e depois "TREINO DE BEATRIZ REGISTRADO. 1 treino novo." |
| **Personal registra (colar)** | **4** ("Colar aqui" → colar → "Abrir link" → "Registrar") | /alunos → /receber | 14 / 167–517 / 17 ms | O caminho do iPhone com o app da tela de início |
| **Personal revisa** | +2 ("Ver o histórico de Beatriz" → tocar no treino) | aluno, aba Histórico | 41 ms | Cargas por exercício e a troca. Acima das abas: "Beatriz está com a ficha e a dieta atuais. Confirmado pelo treino recebido em 11/12." A lista de alunos passa a mostrar "1 de 3 na semana · 1 parcial · hoje" e o placar "Mandaram treino na semana" vai de 2 para 3. |
| **Mesmo link de novo** | — | /receber | — | "ESTE TREINO JÁ ESTÁ NO PAINEL DE BEATRIZ" + "Treinos que já estavam registrados são atualizados, não duplicados." **Idempotente.** |

**Falhas e confusões**
- **O treino recebido não pede resposta** (MEDIDO). O cartão de atenção da lista continua "Beatriz precisa de uma mensagem. Questionário pedido há 3 dias", e nada diz "Beatriz mandou o Treino A, responda". Não há botão "Responder" em lugar nenhum da revisão. A revisão fica na 5ª de 6 abas, com o treino fechado.
- **O painel não abre em "quem precisa de você"** (MEDIDO). Acima do cartão de atenção (y≈510) vêm o título, um parágrafo explicativo, "Adicionar aluno", "Colar aqui" e o placar azul.
- **Os links são enormes** (MEDIDO: `/abrir` com 4.490 caracteres). É um limite de privacidade por desenho (os dados vão no `#d=`). HIPÓTESE, confiança baixa: na conversa, um bloco de link desse tamanho pode parecer golpe ou ser copiado pela metade.

---

## 2. Como as referências resolvem as mesmas tarefas

Nenhum concorrente foi usado nem medido nesta rodada. As páginas oficiais não abriram na rede do ambiente (seção 7). Os fatos abaixo vêm de trechos de busca (VERIFICADO trecho); o resto está marcado como ESTIMADO, de memória e não conferido.

| Tarefa | Hevy | Strong | MacroFactor | Everfit / Trainerize |
|---|---|---|---|---|
| 0–1 Iniciar e marcar | A coluna "PREVIOUS" mostra, em cada série, o desempenho anterior durante o treino ao vivo (VERIFICADO trecho, página "track exercises" do Hevy). O descanso começa sozinho ao marcar a série (VERIFICADO trecho, página "workout rest timer"). Toques do app aberto até a 1ª série: 2 a 3 (aba de treino → "Start Routine" → ✓), ESTIMADO de memória. | Valores das séries pré-preenchidos (VERIFICADO trecho, mas na página de comparação do próprio Hevy, que é concorrente). | — | O Caliber (fora da lista, mas relevante) anunciou teclado próprio e descanso automático (VERIFICADO trecho, título do anúncio). |
| 2 Sem internet | Sem documentação oficial encontrada. Um guia de terceiros o trata como "amigável offline" sem modo oficial (VERIFICADO trecho). A comparação do Hevy dá Strong e Hevy como "quase totalmente funcionais" offline (alegação de concorrente). | Idem | — | **Trainerize**: usuários relatam que o plano é visível offline, mas registrar o treino exige conexão (VERIFICADO trecho, fórum de ideias). Não é documentação oficial. |
| 3 Trocar só hoje | Opção "Replace Exercise" no menu ⋯ do exercício. O gerador de planos oferece 4 alternativas recomendadas ou a busca (VERIFICADO trecho). | Não verificado | **MacroFactor Workouts**: no meio do treino, "Swap" no menu do exercício, com "Find Other Replacements". A progressão do exercício novo passa a contar só das séries registradas nele (VERIFICADO trecho, artigos 383 e 375 da ajuda). | **Everfit**: o coach liga "Allow client to replace exercise" e **pode limitar a lista** de exercícios permitidos; o cliente segura o exercício e escolhe "Replace Exercise" (VERIFICADO trecho). **Trainerize**: post do blog anuncia "Substitute Exercise" para o cliente; data e aviso ao coach não confirmados (VERIFICADO trecho). |
| 4 Refeição e porção | — | — | Diz ser o registro de comida mais rápido entre 20 que testou (alegação própria, VERIFICADO trecho). Lembra a última porção usada; copia um alimento ou o dia inteiro; edita a quantidade do que já foi registrado; "Describe" por voz ou texto; foto (beta); leitor de rótulo (VERIFICADO trecho). Repetir uma refeição: cerca de 3 toques (tocar no item → Copiar → colar), ESTIMADO pela descrição. | — |
| 5 Treino volta ao coach | **Hevy Coach**: o coach tem acesso logo que o cliente salva o treino, sem passo extra; há feed de atividade e notificações no navegador (VERIFICADO trecho, página "trainer platform"). Um avaliador no G2 diz que não consegue comentar em particular no treino enviado (opinião). | — | — | Everfit diz ter histórico de comentários por exercício durante o treino, mas há relatos de usuários em contrário (VERIFICADO trecho, fontes conflitantes). Ambos têm conversa dentro do app (ESTIMADO, de memória). |

**Leitura** (HIPÓTESE, confiança média):
- Nas tarefas 0, 1 e 2, o Shape Real já está no nível dos apps nativos depois do aquecimento, e acima do relato sobre o Trainerize.
- As lacunas reais são duas. Uma é de **ergonomia** (alvos de 32–44 px contra os teclados próprios e as linhas largas dos nativos; ESTIMADO, de memória). A outra é de **fechamento do ciclo** (o coach do Hevy vê o treino sem toque nenhum; o nosso personal precisa de 2 toques e não tem como responder dali).
- Na dieta, a referência (MacroFactor) resolve o registro repetido com memória de porção e cópia. Nós não temos registro.

---

## 3. Matriz

| Tarefa | Shape Real (MEDIDO) | Melhor referência | Lacuna | Correção proposta (seção 5) |
|---|---|---|---|---|
| 0. Hoje → 1ª série | 2 toques, 2 telas, 34–53 ms (105–287 ms com CPU 4×); ✓ 44×48, −/+ 32×46. Aluno de link: 4 toques no 1º dia e 4 no dia 2, com "ficha chegou" falso | Hevy: coluna "PREVIOUS" por série e ✓ com descanso automático (VERIFICADO trecho); 2–3 toques (ESTIMADO) | Contagem igual ou melhor. Perde em **tamanho de alvo** e na **volta pelo link** | C1 linha da série 56 px; C4 "/abrir: sua ficha já está aqui" |
| 1. Iniciar o treino | 1 toque, treino do dia sugerido, retomada com cartão | Hevy "Start Routine" (ESTIMADO) | Botão duplicado "Começar treino B" com o B em andamento | C6 Hoje com um botão só |
| 2. 3 séries + sem rede + recarga | 0 perda; recarga 181 ms (750 ms com CPU 4×); descanso preservado; finaliza sem rede. Aviso some ao rolar; recarga antes do aquecimento falha | Apps nativos sem janela de aquecimento (ESTIMADO); Trainerize exige rede para registrar (relato de usuários) | Aviso invisível na sessão; 5–7 s sem proteção no 1º uso | C2 sinal no cabeçalho; C9 aquecimento e página de reserva |
| 3. Trocar só hoje | 2–3 toques; ficha intacta; personal vê "no lugar de". Bloqueada após 1 série; sem rastro nem desfazer | MacroFactor: swap a qualquer momento, progressão do novo à parte. Everfit: o coach limita as opções (VERIFICADO trecho) | Bloqueio no meio do exercício; sem rastro; alternativas não vêm do personal | C3 trocar as séries que faltam; C7 rastro e desfazer; C8 alternativas do personal |
| 4. Refeição + porção | Não há registro. Conferir: 4 toques, 75 caracteres, 1.900 px de rolagem, nada salvo | MacroFactor: memória de porção, copiar refeição ou dia, editar quantidade (VERIFICADO trecho) | Falta a capacidade inteira; o atalho está no fim da página | C10 "Comi" por refeição; C11 barra de salvar |
| 5. Treino volta e personal revisa | Personal: 3 toques para enviar, 2 para registrar, +2 para revisar. Aluno: 3 toques + WhatsApp. Idempotente, status honesto | Hevy Coach: acesso imediato, feed e notificação (VERIFICADO trecho) | Sem "precisa de resposta", sem "Responder", revisão na 5ª aba | C5 revisão com "Responder"; C12 painel abre em "precisa de você" |

---

## 4. Atritos ordenados por gravidade

Gravidade = impacto × frequência. **G1**: viola regra do produto ou bloqueia em tarefa diária. **G2**: atrito alto em tarefa frequente, ou risco de perder o fio. **G3**: confusão sem perda. **G4**: acabamento.

| # | Atrito | Grav. | Evidência | Frequência |
|---|---|---|---|---|
| 1 | −/+ de carga e reps com 32×46 px; ✓ 44×48; botões do descanso 52–53×44 | **G1** | MEDIDO a 390 e 360 px (`t012.json`, `extras.json`) | Toda série: cerca de 25 por treino (MEDIDO na ficha da demonstração) |
| 2 | Treino recebido não vira "precisa de resposta" e não há "Responder" | **G1 para o comprador** | MEDIDO (`t5-15-personal-lista-depois.png`) | Todo treino recebido |
| 3 | Aviso offline estático: some quando a sessão abre rolada; o cabeçalho do treino não indica nada | **G2** | MEDIDO (`t2-03-recarregado-offline.png`) | Toda academia sem sinal (HIPÓTESE: comum no subsolo) |
| 4 | Reabrir o link da ficha mostra "SUA FICHA CHEGOU" + "Atualizar minha ficha" com a mesma ficha: +1 toque e texto falso | **G2** | MEDIDO (`x-03-abrir-de-novo.png`) | Todo dia, para quem usa o link como atalho (HIPÓTESE, confiança média) |
| 5 | Troca bloqueada depois de 1 série feita | **G2** | MEDIDO (`t3-03-troca-bloqueada.png`) | Aparelho ocupado no meio do exercício (HIPÓTESE) |
| 6 | Primeira abertura: recarregar sem rede antes do aquecimento (5–7 s na rede rápida) cai em "Esta tela ainda não foi aberta neste aparelho" | **G2** (impacto alto, frequência baixa) | MEDIDO (`t2b-04-frio-recarga.png`) | 1º uso na academia com sinal fraco |
| 7 | Dieta sem registro; "Conferir" a 1.900 px; leitura some ao recarregar; sem repetir, favoritos nem recentes | **G2** (a dieta é secundária) | MEDIDO (`t4.json`) | Diário, para quem segue dieta |
| 8 | Painel abre com título, parágrafo e botões antes de "quem precisa de você" (y≈510) | **G3** | MEDIDO (`t5-01-personal-alunos.png`) | Toda abertura do painel |
| 9 | Hoje com treino em andamento: "Continuar treino" e "Começar treino B" ao mesmo tempo | **G3** | MEDIDO (`t2-04-hoje-offline-retomar.png`) | Toda retomada |
| 10 | Troca sem rastro na sessão, sem "Desfazer", lista sem marcar o atual nem os do treino | **G3** | MEDIDO (`t3-02-trocado.png`, `t3-01-dialogo-troca.png`) | Toda troca |
| 11 | Revisão do personal na 5ª de 6 abas, com o treino fechado | **G3** | MEDIDO (`t5-13d-personal-treino-detalhe.png`) | Todo treino recebido |
| 12 | Barra "Cancelar / Salvar dieta" cobre o 1º alimento na edição | **G4** | MEDIDO (`t4-04-editar-cardapio.png`) | Edição do cardápio |
| 13 | Link `/abrir` com 4.490 caracteres na conversa | **G4** (risco) | MEDIDO o tamanho; o efeito é HIPÓTESE | Todo envio de ficha |
| 14 | Faixa de descanso + rodapé ocupam 133 px e escondem a linha "+ Série / Trocar" do exercício aberto | **G4** | MEDIDO (`t0-03-serie1-marcada.png`) | Todo descanso |

**Pontos fortes a preservar** (MEDIDO):
- 2 toques até a 1ª série.
- Feedback abaixo de 60 ms sem limitar a CPU e abaixo de 300 ms com CPU 4×.
- Reps assumidas da última vez.
- ✓ com carimbo e vibração de 30 ms.
- Rascunho que sobrevive à recarga, inclusive o descanso.
- Finalizar sem rede.
- Ficha intacta na troca, e a troca visível para o personal.
- `/receber` idempotente.
- Status que nunca promete entrega.
- Mensagem do WhatsApp legível sem abrir o link.

---

## 5. Correções propostas

Esforço: **P** até 1 dia, **M** 2–4 dias, **G** mais de uma semana. Toda correção mantém:
- `prefers-reduced-motion` (sem deslocamento nem escala; troca seca);
- números que animam a partir do valor anterior, nunca de zero;
- contraste AA, com os tokens do `globals.css`.

### C1 — Linha da série com 56 px (P0, M)

**Onde:** `src/app/(painel)/sessao/page.tsx`: `ExerciseBlock` (variável `cols`), `NumberCell` (os botões `w-8 … sm:w-10`) e a caixa `role="checkbox"`.

- **Grade abaixo de 640 px:** `grid-cols-[1.25rem_minmax(0,1fr)_minmax(0,0.8fr)_3.5rem]`, gap 8 px, linha `h-14` (56 px).
  - Conta a 360 px: o miolo do cartão tem cerca de 312 px; 312 − (20 + 56 + 3×8) = 212, o que dá **carga ≈ 118 px e reps ≈ 94 px**.
  - A 390 px: carga ≈ 134 px e reps ≈ 108 px (ESTIMADO pelo miolo de 342 px).
- **Campos:** sem −/+ dentro da célula no celular (o `@max-[7rem]:hidden` vira regra fixa abaixo de `sm`).
  - Valor em Big Shoulders Display 900, 1.5rem (24 px), `tnum`.
  - Meta como placeholder em `--color-suggest` (#676e78), borda `--color-field`, foco com borda iron de 2 px.
  - `inputMode="decimal"` e 16 px de fonte continuam (MEDIDO hoje: assim o iPhone não amplia a tela).
- **✓ da série:** 56×56, raio `--radius-aba` (8 px), borda 2 px `--color-field`.
  - Feita: fundo `--color-done`, ✓ branco de 24 px.
  - Mantém `animate-stamp` (260 ms, `cubic-bezier(0.16,1,0.3,1)`) e `navigator.vibrate(30)`; no iPhone a vibração não existe e o carimbo é o sinal.
- **Régua de ajuste:** ao focar carga ou reps, uma barra fixa aparece acima do teclado.
  - Posição pelo `visualViewport` (`bottom = innerHeight − visualViewport.height − visualViewport.offsetTop`). Fundo borracha, altura 72 px, botões de 56×56 no mínimo com gap 8 px.
  - Carga com barra: "−5", "−2,5", "+2,5", "+5". Halter: "−2", "−1", "+1", "+2". Máquina: "−10", "−5", "+5", "+10". Reps: "−1", "+1". Mais **"OK"** à direita.
  - Archivo 700, 17 px, texto branco sobre borracha (bem acima de 4,5:1).
  - Entrada `translateY(100%) → 0` em 160 ms, `cubic-bezier(0.16,1,0.3,1)`; saída em 120 ms `ease-in`.
- **Estados:**
  - Valor acima de 999: o aviso que já existe (`aboveMax`).
  - Sem rede: nada muda.
  - Série feita: o campo fica com peso 900 em iron (já é assim).
- **Custo honesto:** mudar a carga passa de 2 toques ("+", "✓") para 3 (campo, "+2,5", "✓"). Fazer como planejado continua com 1 toque. Troco 1 toque no caso menos comum por alvos que respeitam a regra. HIPÓTESE, confiança média: os −/+ de 32 px erram mais com a mão suada do que o toque a mais custa.
- **Como medir:** rodar `out/roteiros/t012.js` de novo. Critério: todo alvo da sessão com ≥ 56×56 px, T0 = 2 toques e feedback do ✓ ≤ 120 ms com CPU 4×.

### C2 — Sinal de sem internet no cabeçalho do treino (P0, P)

**Onde:** `src/app/(painel)/sessao/page.tsx` (o `<header … sticky top-0>`), `src/components/pwa.tsx` (exportar o `useOnline`) e `src/app/(painel)/layout.tsx`.

- Sem rede, a 2ª linha do cabeçalho troca "1/8 exercícios · 3/25 séries" por um ícone `WifiOff` de 14 px + **"Sem internet · tudo salvo neste celular"** (12 px, peso 600, chalk sobre borracha).
- `role="status"`, `aria-live="polite"`.
- Volta da rede: **"De volta à internet"** por 2.000 ms, depois a linha de progresso volta.
- Transição de opacidade de 150 ms `ease-out`; com movimento reduzido, troca seca.
- Fora do treino, a `OfflineBar` passa a `sticky top-0 z-30`. No modo foco ela não aparece, porque o cabeçalho já avisa e não queremos dois avisos.
- **Como medir:** `t2b.js`, critério "aviso dentro da tela em 100% das amostras depois da recarga, com qualquer exercício aberto".

### C3 — Trocar as séries que faltam (P1, M)

**Onde:** `sessao/page.tsx` (`swappable`, `onSwapBlocked`, `openSwap`), `src/lib/workout-draft.ts` (a troca vira uma divisão do registro) e `src/lib/domain/transfer.ts` (texto da mensagem).

- Com série feita, o botão continua ativo e passa a se chamar **"Trocar as séries que faltam"**.
- O diálogo se chama "TROCAR AS SÉRIES QUE FALTAM", com o texto: **"A série feita fica em Puxada frontal. As 2 que faltam passam para o exercício que você escolher. A ficha não muda."**
- Resultado:
  - O bloco original fecha com "1 de 3 · trocado no meio".
  - O novo entra logo abaixo com "no lugar de Puxada frontal aberta" e 2 séries.
  - A progressão do novo conta só as séries dele, como no MacroFactor (VERIFICADO trecho).
- Mensagem ao personal: "• Puxada frontal aberta: 55×9 (parou na 1ª série)" e "• Puxada com triângulo (no lugar): 50×10 · 50×10".
- Com todas as séries feitas, o botão some.
- **Risco:** a divisão mexe na conta de séries planejadas e no volume. Precisa de teste em `session-checks` e no relatório.

### C4 — `/abrir`: "sua ficha já está aqui" (P0, P)

**Onde:** `src/app/abrir/page.tsx`, com a assinatura de `src/lib/domain/program-signature.ts`.

- **Mesma ficha e mesma dieta, mesmo personal:**
  - Título **"BEATRIZ, SUA FICHA JÁ ESTÁ AQUI."**, apoio **"Nada mudou desde 11/12."**
  - Botão principal de 56 px: **"Começar treino B"** (o próximo da rotação), que leva direto a `/sessao?p=…&d=B`.
  - Link secundário de 44 px: "Ver a ficha".
- **Ficha diferente:** o fluxo atual, com a linha **"O que mudou: Treino B ganhou 1 exercício."** (diferença por dia, pela assinatura).
- **Sem rede:** `/abrir` já está no CORE do service worker e continua abrindo.
- **Efeito:** dia 2 pelo link passa de 4 para **3 toques** (link → Começar → ✓), sem texto falso.

### C5 — Revisão do personal com "Responder" (P0, M)

**Onde:** `src/app/receber/page.tsx` (tela de sucesso), `src/components/aluno/aluno-pagina.tsx` (o recebido abre aberto no Histórico), `src/lib/domain/attention.ts` (motivo novo) e `src/lib/domain/format.ts` (`waLink`).

- **A tela de sucesso vira a revisão:**
  - Título "TREINO A DE BEATRIZ"; linha "sex., 11/12 · 3 de 21 séries (parcial)".
  - Cada exercício numa linha: "Agachamento no Smith · 22,5×10 · 22,5×10", com "última vez 20×10" em `--color-steel`, calculado por função testada.
  - Depois: a troca, a dor marcada, a sensação e a anotação.
- **Botão principal** de 56 px, verde do WhatsApp (`--color-plate-green`, texto branco): **"Responder Beatriz"**.
  - Abre o `wa.me` com um rascunho editável, montado só com fatos do pacote: *"Oi, Beatriz! Recebi seu Treino A de hoje (3 de 21 séries). Vi que você trocou o supino com halteres pelo supino com barra."*
  - Nenhum número fora do pacote e nenhuma recomendação gerada.
- **Secundário** (44 px): "Ver o histórico de Beatriz".
- **Na lista de alunos**, o cartão de atenção ganha a linha **"Beatriz mandou o Treino A · hoje"** com o botão "Responder". Ela fica até o personal tocar "Responder" ou "Já respondi" (marca local). Recebidos sem resposta vêm primeiro.
- **Estados:**
  - Pacote inválido: a tela "Este link não abriu", que já existe.
  - Sem rede: a revisão funciona (é local) e "Responder" abre o WhatsApp, que cuida do envio.
- **Medição:** evento `coach_reply_opened` sem nome, texto nem id.

### C6 — Hoje com um botão só durante o treino (P1, P)

**Onde:** `src/app/(painel)/hoje/page.tsx`.

- **Mesmo treino em andamento:**
  - O campo na cor do treino troca o botão por **"Continuar treino B"** (56 px), com a linha "3 de 25 séries · começou às 14:10".
  - Saem o cartão "TREINO EM ANDAMENTO" e o "PRÓXIMO TREINO: TREINO B".
  - O seletor A/B/C fica desativado, com a dica "Termine ou descarte o B para trocar".
- **Outro treino em andamento:** cartão "Treino A em andamento (ontem, 9 séries)" com "Continuar" e "Salvar o que fiz e começar o B".

### C7 — Rastro da troca e "Desfazer" (P1, P)

**Onde:** `sessao/page.tsx` (`ExerciseBlock`, subtítulo) e `src/components/exercise-picker.tsx`.

- Subtítulo do bloco trocado: **"no lugar de Remada curvada com barra · Desfazer"**. "Desfazer" é um botão-link com 44 px de altura e volta o exercício original com as séries vazias.
- **Na lista:**
  - O exercício atual com o selo "atual", desativado.
  - Os que já estão no treino com "no treino" em `--color-steel`.

### C8 — Alternativas definidas pelo personal (P2, M)

**Onde:** `src/components/program/program-editor.tsx`, os tipos da ficha, `transfer.ts` e `exercise-picker.tsx`.

- Na ficha, um campo por exercício: **"Se o aparelho estiver ocupado"**, com até 3 alternativas.
- Elas aparecem no topo do diálogo de troca, numa seção **"Do seu personal"**.
- Inspiração: o Everfit deixa o coach limitar as opções (VERIFICADO trecho). Aqui seria sugestão, sem bloquear a busca. Isso põe o personal dentro do treino, a direção C do estudo anterior, sem trocar cor.

### C9 — Primeira abertura protegida (P1, M)

**Onde:** `src/lib/aquecimento.ts`, `src/components/pwa.tsx` e `public/sw.js` (página de reserva).

- **Hoje no 1º uso:**
  - Durante o aquecimento, uma linha discreta: **"Preparando para funcionar sem internet…"** (13 px, steel).
  - Quando `/hoje` e `/sessao` estão guardados: **"Pronto para treinar sem internet"**, com um ✓ de 14 px, por 3 s.
  - Depois, nunca mais.
- **Página de reserva do SW:** se houver `sr:draft:*` no `localStorage`, ela mostra **"Seu treino está guardado neste celular (3 séries feitas). Ele abre assim que a internet voltar."** e o botão "Tentar de novo" (recarrega), de 56 px.

### C10 — Dieta: "Comi" por refeição (P2, G; é capacidade nova)

**Onde:** `src/components/views/diet-view.tsx` e `diet-read.tsx`, com um registro do dia em `src/lib/data/local.ts`.

- **Cada refeição do cardápio** ganha uma linha de 56 px com o botão **"Comi"** (contorno, ✓). Tocado, vira **"Comi às 12:40"** em `--color-done-surface`.
- **"Ajustar"** abre as porções em **medida caseira**, com passos de ½: [− 56×56] "2 conchas" [+ 56×56], e os gramas em steel embaixo ("≈ 172 g").
- **Topo da Dieta:** o placar ganha "Hoje: 2 de 5 refeições · 1.210 de 3.020 kcal". Os números animam do valor anterior em 400 ms, `cubic-bezier(0.16,1,0.3,1)`.
- **Atalhos:**
  - **"Repetir ontem"**, se ontem tiver registro.
  - **"Registrar fora do cardápio"**, que abre o campo de texto atual. Ele sai do fim da página e vai para o topo.
- **Estados:**
  - Vazio: "Nada registrado hoje. Toque em Comi quando terminar uma refeição."
  - Erro: "Não deu para salvar neste celular. Tente de novo."
  - Sem rede: funciona, porque é local.
- **Privacidade:** nada vai ao analytics além de `meal_logged` com faixa de contagem. É dado de saúde e fica no aparelho.
- **Escopo:** precisa de decisão do dono. É a primeira vez que a dieta passa de plano para registro.

### C11 — Barra de salvar do cardápio (P2, P)

**Onde:** `diet-view.tsx`.
- A lista em edição ganha `padding-bottom` igual à altura da barra (72 px) + 16 px.
- A barra só aparece com alteração não salva.

### C12 — Painel abre em "precisa de você" (P1, P)

**Onde:** `src/app/(painel)/alunos/page.tsx`.
- O cartão de atenção (recebidos sem resposta primeiro, depois questionário e sem notícias) sobe para logo abaixo do título, acima do placar.
- O parágrafo "Quem mandou treino…" aparece só nas 3 primeiras visitas, como no item 12 do estudo anterior.
- "Colar aqui" vai para o rodapé da lista.

### C13 — Descanso maior, sem tapar (P2, P–M)

**Onde:** a faixa de descanso em `sessao/page.tsx`.
- Altura 96 px. Numeral em Big Shoulders 900, 3rem, `tnum`. "−15s", "+15s" e "Pular" com 56×56.
- Linha **"Próxima: série 2 · 55 kg × 9"**.
- Mantém o `warn-fill` de fim do descanso, que já existe.
- O conteúdo da sessão ganha `padding-bottom` igual à faixa + rodapé, para a linha "+ Série / Trocar" nunca ficar coberta.

---

## 6. Onde discordo do PDF do dono e do estudo anterior

1. **PDF: "provar que dá para iniciar em dois toques"** como prioridade. Já é verdade (MEDIDO: 2 toques, 2 telas, ≤ 287 ms com CPU 4×). Os problemas estão em outro lugar: o **tamanho dos alvos** (32–44 px) e a **volta do aluno pelo link** (4 toques e "ficha chegou" falso).
2. **PDF: "Anterior | Meta | Feito na mesma linha".** A 360 px não cabem três colunas de leitura, mais carga, reps e ✓, com alvos de 44+ px. O app já resolve melhor com a linha "Última vez (04/12): 55 kg × 9, 9, 9" acima e a meta como placeholder em cada campo. Mantenho esse desenho. No máximo acrescento o anterior por série, em 11 px embaixo do campo, só quando ele difere da meta.
3. **PDF: "salvar mesmo se a internet cair"** como se faltasse. Já funciona depois do aquecimento (MEDIDO: 0 perda, recarga em 181–750 ms, descanso preservado, finalizar sem rede). As lacunas são o **aviso que some** e a **janela da 1ª abertura**.
4. **PDF: "porções em g, oz e medidas caseiras".** Onça não serve num produto só em pt-BR. Proponho gramas + medida caseira com passos de ½ (a leitura do app já fala "colheres de servir" e "conchas").
5. **PDF: "painel do personal abrindo em quem precisa de resposta hoje"** como coisa nova. Ela já existe em parte (o cartão "Beatriz precisa de uma mensagem"). O que falta é estreito: o **treino recebido entrar nessa lista** e um **"Responder"**. Não é um painel novo.
6. **PDF: o repositório seria só o blog estático.** Errado: o app Next.js está em `/home/user/shape-real/app`, e foi ele que medi.
7. **Estudo anterior, item 4, "descanso em tela cheia".** Discordo do formato. Na medição, marquei a série seguinte com o descanso correndo; uma tela cheia por cima do ✓ custaria 1 toque a mais por série, ≈ 22 por treino de 25 séries (ESTIMADO). Proponho a faixa maior (C13), não a tela inteira. Uma tela cheia que se abre sozinha só depois de alguns segundos sem toque pode ser testada depois (HIPÓTESE).
8. **Estudo anterior, 2.2, "série marcada: o quadrado vira ✓ preto"** como se não houvesse resposta. Corrijo: há carimbo (`animate-stamp`, 260 ms), vibração de 30 ms (MEDIDO: `navigator.vibrate(30)`) e a faixa de descanso em ≤ 105 ms com CPU 4×. O que falta é **escala**: a caixa tem 44 px.

---

## 7. O que não deu para ver ou conferir

- **Concorrentes não foram usados nem medidos.** A leitura direta de hevyapp.com, macrofactor.com, help.macrofactorapp.com e help.everfit.io foi recusada pela rede do ambiente; esses hosts precisam ser liberados para conferir. Só tive trechos de busca. Para o Strong, não achei documentação oficial. Toques de concorrentes são ESTIMADO, de memória.
- **Aparelho real:** não houve. A CPU 4× é aproximação. A rede é de datacenter, sem 3G simulado, então o aquecimento real deve ser mais lento.
- **iPhone/Safari:** não testado (a separação entre o app da tela de início e o Safari, a ausência de vibração).
- **WhatsApp real:** não testado (prévia, link de 4.490 caracteres na conversa, cópia parcial). A aba foi simulada.
- **Conta na nuvem (Supabase):** não testada.
- **Leitor de tela:** não testado; só conferi `aria-*` e papéis.
- **Rascunho na falha da 1ª abertura:** não conferi se ficou gravado no caso sem aquecimento.
- **Dieta:** a IA estava desligada; medi só o motor local.
- **Escopo das medidas:** todas na demonstração. Fichas reais maiores podem mudar rolagens e tempos.

---

## 8. Arquivos

- Roteiros: `<rascunho>/out/roteiros/` (`lib.js` com o toque medido; `t012.js` com `CPU=4` opcional; `t2b.js`, `t3.js`, `t4.js`, `t5.js`, `extras.js`). Rodar sempre com `NODE_OPTIONS="--require …/live-mb/guarda.js" BLOCK_INGEST=1`.
- Dados: `<rascunho>/out/tarefas/*.json`.
- Capturas: `<rascunho>/out/tarefas/*.png`, e a folha-resumo `<rascunho>/out/tarefas/folha-tarefas.png`.

**Fontes dos trechos citados** (sem leitura direta da página):
- Hevy, track exercises: https://www.hevyapp.com/features/track-exercises/
- Hevy, rest timer: https://www.hevyapp.com/features/workout-rest-timer/
- Hevy, gerador de planos: https://www.hevyapp.com/features/workout-plan-generator/
- Hevy, plataforma do treinador: https://www.hevyapp.com/features/trainer-platform/
- Hevy vs Strong (página do Hevy): https://www.hevyapp.com/compare/strong/
- Hevy Coach no G2: https://www.g2.com/products/hevy-coach
- MacroFactor, novo registro de comida: https://macrofactor.com/new-food-logger/
- MacroFactor, editar quantidade: https://help.macrofactorapp.com/en/articles/98-edit-quantities-of-foods-you-ve-already-logged-and-view-nutritional-values-for-foods-on-your-timeline
- MacroFactor, copiar e colar: https://help.macrofactorapp.com/en/articles/95-copy-and-paste
- MacroFactor, Describe: https://help.macrofactorapp.com/en/articles/216-log-foods-with-describe
- MacroFactor Workouts, troca no meio do treino: https://help.macrofactorapp.com/en/articles/383-what-should-i-do-if-i-realize-mid-workout-that-i-cannot-perform-an-exercise e https://help.macrofactorapp.com/en/articles/375-what-should-i-do-if-i-cannot-perform-an-exercise-or-do-not-have-the-required-equipment
- Everfit, trocar exercício: https://help.everfit.io/en/articles/8755701-replace-exercise-setting
- Trainerize, fórum sobre offline: https://ideas.abcfitness.com/forums/167887-coach-trainer-abc-trainerize/suggestions/6623779-offline-option-for-the-app
- Trainerize, substituir exercício: https://ideas.abcfitness.com/forums/167887-coach-trainer-abc-trainerize/suggestions/35564908-improve-the-substitute-exercise-function
- Caliber, anúncio: https://feedback.caliberstrong.com/announcements/caliber-540-custom-keyboard-automatic-rest-timer-default-exercise-settings-sundaymonday-start-date-g
- Guia de terceiros sobre apps offline: https://brace-ai.pages.dev/best/best-offline-workout-tracker-apps/
