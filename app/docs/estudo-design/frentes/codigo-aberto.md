# Apps de treino de código aberto: o que levar para o Shape Real

Estudo de 11/12/2026, feito só lendo código. Nada foi instalado, executado ou compilado. O código baixado foi tratado como dado não confiável, e os AGENTS.md e CLAUDE.md dos repositórios não foram seguidos.

Cada afirmação relevante tem uma marca:

- **MEDIDO:** vi no código ou numa captura, ou calculei hoje.
- **ESTIMADO:** conta feita a partir de algo medido.
- **HIPÓTESE:** precisa ser validada.
- **De memória:** não conferi hoje.

---

## 0. Resumo

Abri quatro apps de treino de código aberto e comparei cada um com a Sessão do Shape Real (`src/app/(painel)/sessao/page.tsx`, com 2.192 linhas) e com o armazenamento (`src/lib/workout-draft.ts`, `src/lib/data/local.ts` e `src/lib/domain/rest.ts`).

| App | Linguagem | O que é |
|---|---|---|
| Workout.cool | MIT | Next.js; foi citado no PDF |
| LiftLog | AGPL | React Native |
| Liftosaur | AGPL | PWA em TypeScript |
| GymCoach | MIT | Next.js com Dexie; feito em boa parte por IA, segundo o README |

**O Shape Real já é mais robusto offline que todos os apps web que li.** Ele grava o rascunho a cada toque, retoma o treino depois de recarregar e calcula o descanso por carimbo de hora. A sessão recebe um id desde o início, então salvar duas vezes não duplica nada. O Workout.cool, que o PDF cita como referência, não abre sem internet e descarta em silêncio os treinos acima de 10 (MEDIDO).

**O risco real de perda não é o Wi-Fi.** É o celular do personal, que guarda os treinos de todos os alunos numa única chave do localStorage (MEDIDO), sem pedir armazenamento persistente (MEDIDO). Um treino que o aluno esquece de finalizar também nunca vira histórico.

Quatro faltas pesam no uso diário:

- **Barra W com conta errada:** a barra montada desenha as anilhas como se toda barra pesasse 20 kg. Nos exercícios com barra W, o número sai errado (MEDIDO).
- **Séries de aproximação:** a própria ficha gerada pede essas séries, mas a Sessão não as mostra (MEDIDO).
- **Descanso pequeno:** é uma faixa no rodapé, sem a próxima série e sem as anilhas.
- **Propagação de carga:** editar uma carga sobrescreve as séries seguintes, inclusive um drop que a pessoa já tinha ajustado (MEDIDO).

A ideia de pôr Anterior, Meta e Feito em três colunas na mesma linha, que vem do PDF, não cabe a 360 px sem tirar os botões −/+ (ESTIMADO, ver 4.1). O Shape Real já entrega isso em duas camadas.

---

## 1. Método e limites

- **Clonagem:** usei `git clone --depth 1`, só de github.com, para `estudo2/repos/`.
- **Leitura:**
  - Li os arquivos que tratam da linha da série, do descanso, da troca, do aquecimento, das anilhas, da persistência e da sincronização, do compartilhamento e do service worker.
  - Do GymCoach, li o `lib/sync.ts` (673 linhas) pela estrutura e pelos comentários, não linha a linha.
- **Licenças:** conferi o arquivo LICENSE de cada repositório.
- **Estrelas e outros apps:** vieram da API de busca do GitHub (`search/repositories`), hoje. A consulta repositório por repositório (`gh api repos/...`) foi recusada nesta sessão (HTTP 403).
- **Shape Real:** só leitura. Usei as capturas de hoje do estudo visual (`estudo-visual/shots/cel-36-sessao.png` e `cel-40-serie-marcada-descanso.png`, a 390 px) para medir a linha da série e o rodapé.
- **O que não fiz:**
  - Não abri os apps de terceiros no navegador. Todo juízo de interface sobre eles vem das classes e dos componentes no código.
  - Não rodei Playwright nesta frente, porque as capturas existentes bastaram.

---

## 2. Licenças

| App | Repositório | Licença | O que se pode fazer | Commit lido | Data do commit | Estrelas (busca de 11/12/2026) | Tecnologia |
|---|---|---|---|---|---|---|---|
| Workout.cool | Snouzy/workout-cool | **MIT** (Copyright 2023 Mathias Bradiceanu) | Inspirar e adaptar trechos, mantendo o aviso de copyright | 960055d | 10/12/2026 | 8.750 | Next.js, Prisma, Zustand |
| LiftLog | LiamMorrow/LiftLog | **AGPL-3.0** | **Só ideias.** Nenhum trecho copiado nem "traduzido" linha a linha | 2689afe | 01/12/2026 | 623 | React Native/Expo, Redux, SQLite. O README diz que não há mais versão web |
| Liftosaur | astashov/liftosaur | **AGPL-3.0** | **Só ideias** | 2c83cf4 | 09/12/2026 | 806 | PWA em TypeScript, com apps nativos finos por cima |
| GymCoach | gymcoach-app/gymcoach | **MIT** (Copyright 2026 GymCoach contributors) | Inspirar e adaptar, mantendo o aviso | b88d460 | 10/12/2026 | 208 | Next.js, next-pwa, Dexie |

Outros que apareceram na busca e não clonei:

- wger: AGPL, Python, 7.390 estrelas;
- Flex: MIT, Dart, 461;
- MyFit: AGPL, TypeScript, 142;
- GymMane: GPL-3.0, Dart.

Um "openGym" com 26.297 estrelas e AGPL apareceu na busca. O número é suspeito para um projeto desconhecido, e não o verifiquei.

**Regra prática para os commits:**

- **Ideia de LiftLog ou Liftosaur:** escrever no commit "ideia vista no LiftLog (AGPL), implementação própria" e não abrir o arquivo deles ao escrever.
- **Trecho adaptado de Workout.cool ou GymCoach:** levar no topo do arquivo um comentário com a origem e o aviso MIT, por exemplo:

```ts
// Adaptado de gymcoach-app/gymcoach (lib/rest-timer.ts), licença MIT,
// Copyright (c) 2026 GymCoach contributors. Ver THIRD_PARTY_NOTICES.
```

---

## 3. Quadro comparativo

| Tema | Workout.cool (MIT) | LiftLog (AGPL) | Liftosaur (AGPL) | GymCoach (MIT) | Shape Real hoje |
|---|---|---|---|---|---|
| Linha da série | Cartão por série com `<select>` de tipo e campos de 40 px. **Não mostra anterior nem meta** | Um ladrilho por série com "reps/meta" grande e a contagem anterior. Tocar marca a meta; tocar de novo tira 1 rep | Tabela cuja 4ª coluna é configurável: Target, Previous Set, Plates ou e1RM | Anterior por exercício, vindo de `getLastPerformances`, sem as séries de aquecimento | Linha "Última vez (04/12): 55 kg × 9, 9, 9" acima. A meta aparece clara dentro da célula (contraste 5,15:1) e o ✓ assume a meta. Células de 48 px |
| Descanso | **Não tem.** Só um cronômetro manual com botões de 36 px | `startedAt`/`pausedAt` com janela mínimo/máximo (descansando, pronto, passou) e descanso maior depois de série falhada | `timerSince` + `timer`, com tempos diferentes para aquecimento, trabalho e superset, e notificação | `endsAt` + `pausedRemainingMs`, ±15 s, e flash de tela cheia no fim (1.500 ms) | `until/total/from` por carimbo, ±15 s e Pular. Bipe só se o fim for percebido em até 5 s; descanso vencido há mais de 10 min é descartado. **Sem pausa.** Faixa no rodapé com relógio de 40 px |
| Troca só hoje | Embaralhar só no montador, antes do treino | Diff no fim: "atualizar o plano" ou "salvar como novo" | Alcance "este" ou "todos", com variações definidas na ficha | Trava no servidor contra exercício duplicado | "Trocar só neste treino", com `trocadoDe` para o personal ver. Só antes da 1ª série feita |
| Aquecimento | Não tem | Não tem | Esquema por % da carga, com limiar e arredondamento pelo equipamento; recalcula se a carga muda | Rampa de 40/60/80% arredondada para baixo em 2,5 kg; só exibida, não registrada | **Não tem.** A ficha gerada pede "2 séries de aproximação (cerca de 50% e 75% da carga)" |
| Anilhas | Não tem | Não tem | Mini barra SVG com anilhas coloridas | Calculadora em diálogo; escolhe a barra que chega mais perto da carga | `BarbellView` no fim do bloco, **sempre com barra de 20 kg** |
| Guardar e retomar | localStorage com no máximo 10 sessões. `id = Date.now()`. Cronômetro zera ao recarregar. Upsert no servidor | SQLite com uma sessão ativa e um único escritor. Treino velho é finalizado sozinho e salvo | IndexedDB em fatias, com merge de 3 vias por versão | Fila `pendingSets` no Dexie com dono da tarefa e prazo (TTL), chave do cliente e 409 em conflito | Rascunho a cada mudança, com a regra das 6 h e tela de conflito. Id da sessão desde o início, mais upsert. Deduplicação no /receber |
| Offline | **Não abre sem rede**: o service worker só repassa ao `fetch` | Nativo | PWA | next-pwa | O service worker guarda `/sessao` e as rotas principais |
| Compartilhar | html-to-image, 600×750, degradê azul para esmeralda e emoji | Não vi | Cartão escuro com números e troféus | Canvas 1080×1350 (4:5), separado em "dados puros" e "desenho" | **Não tem** |

Todas as células acima são MEDIDO, lidas no código em 11/12/2026.

---

## 4. Tema a tema

### 4.1 A linha da série (anterior, meta, feito)

**Os outros:**

- **Liftosaur (MEDIDO):** é o único que trata "o que comparar" como escolha. A 4ª coluna da tabela de séries alterna entre Target, Previous Set, Plates e e1RM (`src/components/workoutExerciseAllSets.tsx:88-92`). Ou seja: nem ele põe anterior e meta lado a lado. Põe um ou outro.
- **LiftLog (MEDIDO):** troca os campos por um ladrilho por série.
  - O primeiro toque marca a meta máxima, cada toque seguinte tira 1 rep e o toque longo abre o editor.
  - A edição de carga pergunta o alcance: "Esta série / Séries restantes / Todas".
  - A próxima série pulsa (seno de 1.200 ms), e o pulso para com o movimento reduzido.
- **Workout.cool (MEDIDO):** não mostra referência nenhuma. A pessoa digita no escuro.
- **GymCoach (MEDIDO):** busca a última vez por exercício e por bloco, sem contar as séries de aquecimento (`lib/last-performance.ts`).

**Shape Real (MEDIDO, código e captura a 390 px):**

- **Anterior:** fica numa linha acima, "Última vez (04/12): 55 kg × 9, 9, 9", e a sugestão vem logo abaixo, "Manter 55 kg: faltaram 9 reps para fechar 3×12".
- **Meta:** é o valor claro dentro da célula, na cor `--color-suggest` #676e78 sobre o branco (5,15:1, passa no AA).
- **Feito:** é o valor em negrito.
- **Marcar sem digitar:** o ✓ assume as reps da última vez, ou o mínimo da faixa. Na prática é o "toque marca a meta" do LiftLog.
- **Medidas da grade:** `grid-cols-[1rem_minmax(0,1fr)_minmax(0,1fr)_2.75rem]`. Na captura, a 390 px, a coluna # tem 16 px, cada célula 131 px, o Feito 44 px e os vãos 6 px, num total de 340 px.

**Conta a 360 px (ESTIMADO, a partir da captura):**

- A grade fica com cerca de 310 px, e cada célula com (310 − 16 − 44 − 18) / 2 = 116 px.
- Os −/+ somem pela container query `@max-[7rem]`, ou seja, abaixo de 112 px.
- Uma coluna "Anterior" de 40 px derrubaria cada célula para cerca de 93 px, e os −/+ sumiriam em todo celular de 360 px.

**Defeito de interface (MEDIDO):** os −/+ têm `w-8`, ou seja, 32×48 px no celular (`NumberCell`, `sessao/page.tsx:1686`). Isso fica abaixo da regra de 44 px do projeto. O AA do WCAG 2.2 pede 24 px, então passa no WCAG, mas não na regra da casa.

**Veredito:** o Shape Real já resolve "anterior, meta e feito" em duas camadas, o que é melhor que a terceira coluna do PDF. Faltam duas coisas:

1. a propagação de carga respeitar o que a pessoa já ajustou (R6);
2. HIPÓTESE para testar no piloto: tirar os −/+ da célula de reps e dar 44 px aos −/+ da carga (R13).

### 4.2 O timer de descanso

**Boas ideias de fora:**

- **Janela mínimo/máximo (LiftLog, ideia AGPL):** depois do mínimo, a fase vira "pronto"; depois do máximo, vira "passou". Isso respeita a prescrição "60–90 s" do personal melhor que um número só.
- **Descanso maior depois de série falhada (LiftLog, ideia):** o Shape Real não tem estado de "falhou", então isso só vale se esse estado vier a existir.
- **Pausar e retomar (GymCoach, MIT, `lib/rest-timer.ts`, 42 linhas):** funções puras com `now` explícito. `pausedRemainingMs` congela o tempo que falta, e retomar reconstrói o `endsAt`.
- **Flash no fim (GymCoach, MIT, `components/session/rest-end-flash.tsx`):** sobreposição de tela cheia que não captura cliques, para academia barulhenta. Dura 1.500 ms; com movimento reduzido, a cor fica parada em vez de piscar.
- **Tempos separados para aquecimento, trabalho e superset (Liftosaur, ideia).**

**Shape Real (MEDIDO):**

- **O que já faz melhor que os outros:**
  - o bipe só toca se o fim foi percebido em até 5 s, ou seja, não apita ao voltar ao app 3 minutos depois;
  - o descanso vencido há mais de 10 min é descartado;
  - o contador "+0:42" mostra quanto passou do fim;
  - o wake lock é retomado ao voltar ao app.
- **O que falta:**
  - Tamanho: o relógio de 40 px fica numa faixa branca de cerca de 60 px acima do botão "Finalizar treino". Na captura `cel-40`, ocupa de y=705 a y=760 a 390 px.
  - A próxima série com carga e anilhas.
  - Pausa.
  - Janela mínimo/máximo.

### 4.3 Trocar só hoje e mudar a ficha

- **LiftLog (ideia):** é o mais claro na separação. No fim, mostra o diff contra o plano e pergunta "atualizar o treino no plano" ou "salvar como novo treino" (`session-diff-save.tsx`).
- **Liftosaur (ideia):** tem o alcance "este" ou "todos" na troca (`models/programExerciseSwap.ts`), variações que o autor da ficha define ("Agachamento | Agachamento frontal") e, quando a carga feita difere da prescrita, oferece atualizar a ficha (`models/weightDeviation.ts`).
- **Shape Real (MEDIDO):**
  - Já separa bem as duas coisas: "Trocar só neste treino" com a dica "A ficha do seu personal não muda.".
  - `swapInDraft` mantém o uid e grava `trocadoDe`, então o personal vê "X (no lugar de Y)".
  - A troca abre o seletor completo já filtrado pelo grupo muscular.
  - **O que falta:**
    - sugestões prontas no topo do seletor (o aparelho está ocupado e a pessoa precisa de uma alternativa em 3 s);
    - alternativas que o personal deixa definidas (R12).

### 4.4 Aquecimento (séries de aproximação)

- **Liftosaur (ideia, `models/warmupScheme.ts`):**
  - Cada linha tem reps, % da 1ª carga de trabalho e **um limiar**: só aquece se a carga passar dele.
  - Os valores são arredondados pelo equipamento.
  - Recalcula se a carga de trabalho muda e nenhuma série de aquecimento foi feita.
- **GymCoach (MIT, `lib/warmup.ts`, 134 linhas):**
  - Barra vazia × 8 quando a barra pesa menos que 40% da carga, depois 40% × 5, 60% × 3 e 80% × 2.
  - **Arredonda para baixo** em 2,5 kg, para nunca passar do alvo; não desce abaixo da barra; tira degraus repetidos.
  - "É só exibição: nunca cria nem altera uma série."
  - Interface: abre num diálogo por um botão de 28 px (`h-7`), que fica abaixo de 44 px (MEDIDO).
- **Shape Real (MEDIDO):** não existe. `src/lib/aquecimento.ts` é o aquecimento do cache do service worker, não séries de treino. Há uma **incoerência**: a nota do gerador (`lib/domain/generator.ts:838`) manda fazer "2 séries de aproximação (cerca de 50% e 75% da carga) antes das séries válidas", e a Sessão não mostra onde nem quanto.

### 4.5 Calculadora de anilhas

- **GymCoach (MIT, `lib/plates.ts`):**
  - É gulosa por lado e devolve o `remainder` ("nunca fazer a pessoa achar que uma carga impossível é possível").
  - `computeBestPlateLoad` **escolhe entre várias barras** a que chega mais perto da carga.
- **Liftosaur (MEDIDO, `components/platesBar.tsx`):** mini barra SVG com anilhas nas cores. **A barra com anilhas coloridas não é exclusiva do Shape Real.**
- **Shape Real (MEDIDO):** `platesFor(totalKg, barKg = 20)` é correto e já devolve "faltam X kg". Mas:
  1. **Número errado:** `sessao/page.tsx:1372` faz `const barbell = ex?.implement === "barra"` e chama `<BarbellView totalKg={currentLoad} />` sem `barKg`. Três exercícios da biblioteca são de barra W com `implement: "barra"`:
     - `rosca_scott` ("Rosca Scott com barra W");
     - `rosca_direta_barra_w`;
     - `triceps_testa`.

     Nesses três, o desenho desconta 20 kg de uma barra que costuma pesar menos. HIPÓTESE: entre 7 e 10 kg, e varia por academia.
  2. **Posição:** a barra aparece no fim do bloco, depois de "+ Série", da troca e da dica, ou seja, abaixo da dobra. A hora de montar a barra é o descanso.
  3. **Convenção, HIPÓTESE forte:** muita gente no Brasil anota só as anilhas ("coloquei 30") e não a carga total com a barra. Se o personal ou o aluno anota assim, o desenho fica errado. Validar com os personais do piloto antes de dar mais destaque à barra.

### 4.6 Guardar e retomar o treino em andamento (idempotência)

**Lições dos outros:**

- **Workout.cool (MEDIDO, ensina o que não fazer):**
  - `workout-session.local.ts:4,16`: `MAX_SESSIONS = 10` e `saveAll` grava `sessions.slice(-10)`. O 11º treino não sincronizado apaga o mais antigo em silêncio.
  - A gravação não trata o estouro de cota.
  - `id: Date.now().toString()`: o id é gerado no cliente, mas não é um UUID.
  - Ao recarregar, `elapsedTime: 0`: o relógio do treino zera.
  - No servidor, o upsert pelo id com checagem de dono é correto e idempotente.
  - `public/sw.js:41`: só `event.respondWith(fetch(event.request))`, então o app não abre sem rede, apesar do comentário "network first with cache fallback".
- **LiftLog (ideias):**
  - Há uma só sessão ativa, gravada por um único escritor e em transação. Ele lê no momento de gravar para que uma gravação lenta atrasada não sobrescreva uma edição mais nova.
  - **Finalização automática** (`app/src/models/session-models/session.ts:37-38`): depois de 3 h, ou 20 min depois da última série quando tudo está feito, o treino é salvo com o horário da última série. Nunca é descartado.
- **Liftosaur (ideias):** IndexedDB em fatias (histórico, fichas, estatísticas), com uma linha de base `lastSynced` e um contador de versão para o merge de 3 vias. A migração foi gradual: formato antigo, depois os dois juntos, depois só as fatias.
- **GymCoach (MIT):**
  - `lib/indexeddb.ts`: uma fila de saída por série com `localId = crypto.randomUUID()`, nos estados pending, syncing, synced e failed.
  - `claimedAt` com prazo de 15 min, para que outra aba retome o envio de uma aba que morreu.
  - O envio acontece ao abrir o app e no evento `online`, sem novas tentativas agressivas (`lib/sync.ts:7-24`).
  - No servidor, `clientKey` com comparação do conteúdo: mesma chave e mesmo conteúdo é replay; mesma chave e conteúdo diferente devolve 409 (`lib/set-idempotency.ts`).

**Shape Real (MEDIDO):**

- **O que faz bem:**
  - `buildDraft` cria `session.id = uid()` no início e `saveSession` faz upsert pelo id: finalizar duas vezes não duplica.
  - O /receber compara com `sameSession` ("já está no painel").
  - `saveDraft` não lança erro e mostra um aviso quando não cabe.
  - `decidirRascunho` retoma, pergunta ou começa de novo; nada some sem a pessoa escolher.
  - A restauração usa uma cópia em memória (`comFotoDoArmazenamento`) e volta tudo atrás se a gravação falhar no meio.
- **Riscos:**
  1. **Celular do personal:**
     - Todos os treinos de todos os alunos vão para uma chave só, `sr:v1:sessions` (`link-client.ts:225` chama `localRepo.saveSession` para cada treino recebido).
     - Cada gravação lê, interpreta e regrava o array inteiro (`local.ts:58 upsert`).
     - ESTIMADO: uma sessão de 8 exercícios × 3–4 séries ocupa de 3 a 5 KB em JSON. Um personal com 20 alunos × 3 treinos por semana recebe de 180 a 300 KB por semana. **O limite de cerca de 5 MB do localStorage (de memória) chega em 4 a 6 meses.**
     - O aviso `TEXTO_COTA_LOCAL` existe, mas a saída que ele dá, "apague o que não usa", não serve para o personal.
  2. **Sem armazenamento persistente:** nenhuma chamada a `navigator.storage.persist()` no app (MEDIDO, por busca).
  3. **Treino esquecido:**
     - A tela "Você tem um treino em andamento" oferece "Continuar aquele treino", "Descartar e começar este" (botão vermelho, sem confirmação) e "Voltar".
     - **Não existe "Salvar aquele treino".**
     - Quem esqueceu de tocar em "Finalizar" ontem precisa retomar o treino velho e finalizá-lo antes de treinar hoje, ou perde o treino.
  4. **Duas abas:** abrir `/sessao` em duas abas do mesmo navegador faz a última gravação vencer. Não há escuta do evento `storage` na Sessão (MEDIDO; só em `components/backup-reminder.tsx`). O risco é baixo, porque o navegador interno do WhatsApp guarda os dados em outro lugar (de memória).

### 4.7 Cartões de compartilhar

- **Workout.cool (MEDIDO):**
  - Cartão de 600×750 com degradê azul para esmeralda, emoji de troféu e etiquetas de músculos, capturado com html-to-image (`toBlob`, pixelRatio 2).
  - Usa `navigator.canShare({ files })` e, se não der, baixa o arquivo.
  - Funciona, mas é genérico: poderia ser de qualquer app.
- **Liftosaur (MEDIDO):** fundo escuro com programa e dia, Tempo, Volume, Séries e Reps, e uma linha por exercício com troféu.
- **GymCoach (MEDIDO, MIT):**
  - Canvas de 1080×1350 (4:5).
  - O módulo puro (`lib/share-card.ts`) transforma os dados em textos e pode ser testado sem canvas; o desenho fica em `share-card-canvas.ts`.
  - Junta exercícios repetidos e resume o excesso numa linha "+N exercícios".
  - É a melhor arquitetura das três.
- **Shape Real (MEDIDO):** não tem. O Resumo é um bom momento, com fundo `bg-iron`, três números, recordes com carimbo e "Desde o último Treino B" animando do valor anterior, mas nada sai do app.

### 4.8 O que as interfaces fazem bem ou mal

| | Bem | Mal |
|---|---|---|
| Workout.cool | Pilha igual à do Shape Real; i18n organizado; som e vibração no fim | Campos de 40 px, lixeira de 32 px, botões do cronômetro de 36 px; confetti; textos em português de Portugal ("Parabéns pelo teu treino", "Continua!"); sem referência de carga |
| LiftLog | Toque que marca a meta, toque longo para editar; pulso que respeita o movimento reduzido; alcance da edição | Gestos escondidos, que pedem aprendizado; é nativo, não se aplica direto a uma PWA |
| Liftosaur | Coluna de comparação configurável; aquecimento com limiar; anilhas na tabela | Densidade alta, pensada para quem programa as próprias fichas |
| GymCoach | Funções puras testadas para descanso, anilhas e aquecimento; flash no fim do descanso; aviso de séries não enviadas que nunca apaga sem perguntar | Calculadoras escondidas em diálogos com botões de 28 px |
| Shape Real | Cor que não julga; descanso por carimbo; acessibilidade cuidadosa (foco, rótulos, `aria`); números que animam do anterior | −/+ de 32 px; barra no fim do bloco; descanso pequeno; o fim do treino não sai do app |

---

## 5. O que o Shape Real já faz melhor (MEDIDO)

1. **Treino que sobrevive a recarregar, fechar a aba ou ficar sem sinal.**
   - Comparação: o Workout.cool zera o cronômetro e não abre sem rede.
   - No Shape Real, o rascunho é gravado a cada mudança, o descanso é calculado pelo relógio e `/sessao` fica no cache do service worker.
2. **Idempotência sem servidor.** O id nasce em `buildDraft`, o upsert é feito pelo id e o /receber deduplica com `sameSession`, com "Registrar de novo" explícito.
3. **Nada some sem escolha.**
   - Comparação: o Workout.cool corta acima de 10 treinos.
   - No Shape Real, a regra das 6 h e a tela de conflito protegem o treino velho.
4. **Bipe honesto.** Só toca se o fim foi percebido em até 5 s, e o descanso velho é descartado depois de 10 min.
5. **Troca só hoje com rastro para o personal (`trocadoDe`).** Nenhum dos quatro apps junta "não muda a ficha" com "o personal vê o que mudou".
6. **"Senti dor" fora do analytics, com a sugestão seguinte sem carga.** Nenhum dos quatro trata dor.
7. **A sugestão de carga explica o porquê** ("faltaram 9 reps para fechar 3×12"). Os outros mostram números sem frase.

---

## 6. O que falta, em ordem de dano

| # | Falta | Dano se ficar | Prioridade |
|---|---|---|---|
| 1 | `BarbellView` com barra de 20 kg nos exercícios de barra W | Número errado na cara do aluno | P0 |
| 2 | "Salvar aquele treino" na tela de conflito | Treino esquecido não chega ao histórico nem ao personal | P0 |
| 3 | `navigator.storage.persist()` | O navegador pode apagar os dados locais sob pressão de espaço | P0 |
| 4 | Histórico fora da chave única do localStorage (celular do personal) | Cota estoura em meses no personal ativo | P1 |
| 5 | Descanso como tela da próxima série, com as anilhas | O descanso hoje não ajuda a montar a barra | P1 |
| 6 | Séries de aproximação | A ficha manda fazer e o app não mostra | P1 |
| 7 | Propagação de carga só nas séries que acompanhavam | Drop ou pirâmide sobrescritos sem aviso | P1 |
| 8 | Cartão de compartilhar | O fim do treino não sai do app; zero alcance orgânico | P1 |
| 9 | Fila de saída para a nuvem (quando as contas chegarem) | Duplicar ou perder ao sincronizar | P1, quando houver nuvem |
| 10 | Pausa e flash no descanso | Conforto | P2 |
| 11 | Sugestões de troca e alternativas do personal | Troca mais lenta | P2 |
| 12 | "O que mudou em relação à ficha" no Resumo | O personal monta o diff de cabeça | P2 |
| 13 | −/+ de 44 px | Regra de alvo da casa | P2 (testar) |
| 14 | Aviso de outra aba | Raro | P2 |

---

## 7. Recomendações concretas

Valem em todas as recomendações:

- **Medidas:** pensadas a 360–390 px.
- **Tipos:** Big Shoulders Display 900 em caixa alta para números e títulos; Archivo para o resto.
- **Movimento:** o das anilhas, 520 ms `cubic-bezier(0.16, 1, 0.3, 1)`, salvo indicação.
- **Movimento reduzido:** sempre respeitado.

### R1 (P0, esforço P). Barra W não pode descontar 20 kg

- **Onde:** `src/lib/domain/exercises.ts`, que ganha o campo opcional `barra?: "olimpica" | "w"` na definição de exercício (o tipo fica em `src/lib/domain/types.ts`). Também `src/app/(painel)/sessao/page.tsx:1372` (`const barbell = ...`) e `src/components/brand.tsx` (`BarbellView`).
- **O quê:**
  - Marcar `barra: "w"` em `rosca_scott`, `rosca_direta_barra_w`, `triceps_testa` e em qualquer outro exercício cujo nome tenha "barra W".
  - Na Sessão, `const barbell = ex?.implement === "barra" && ex.barra !== "w"`, ou seja, **esconder** o desenho na barra W até existir "peso da barra" por academia.
  - Esconder é melhor que chutar 10 kg: um número plausível e errado é pior que nenhum.
- **Teste:** em `src/lib/domain/exercises.test.ts`, todo exercício com "barra W" no nome tem `barra: "w"`. Um teste de unidade da Sessão não é necessário.
- **Risco:** baixo. O único efeito é sumir o desenho em três exercícios isolados.
- **Depois (P2):** "Barra da sua academia" em Conta, com 20, 15 e 10 kg para a olímpica e 10, 8 e 7 kg para a W, e `platesFor(total, barKg)`. A ideia de escolher entre várias barras vem do `computeBestPlateLoad` do GymCoach, que é MIT e pode ser adaptado com o aviso.

### R2 (P0, esforço M). "Salvar aquele treino" em vez de só descartar

- **Origem:** a ideia da finalização automática do LiftLog (AGPL; só a ideia). Mas **perguntando**, que é o princípio do Shape Real de que nada some sem escolha.
- **Onde:**
  - Uma função pura nova, `fecharRascunhoAntigo(draft: WorkoutDraft): Session`, em `src/lib/workout-draft.ts`. Ela reaproveita `sessaoParaSalvar` com `finishedAt = draft.tempo?.lastActivityAt ?? draft.session.startedAt`, porque `TempoAtivo.lastActivityAt` já existe.
  - A tela de conflito em `src/app/(painel)/sessao/page.tsx`, perto da linha 888.
  - O aviso do Hoje em `src/app/(painel)/hoje/page.tsx:255`.
- **Tela de conflito:** os botões ficam nesta ordem, todos com 56 px de altura e largura cheia.
  1. **"Salvar aquele e começar este"** (primário).
     - Só aparece se o treino velho tem ao menos uma série feita (`draftHasWork`).
     - Faz `repo.saveSession(fecharRascunhoAntigo(saved))`, depois `detectPRs`, `clearDraft` e `begin(fresh)`.
  2. "Continuar aquele treino" (secundário).
  3. "Descartar aquele treino" (fantasma com texto iron, **não vermelho**). Abre a confirmação: título "Descartar o Treino B de 09/12?", texto "As 7 séries feitas somem e não voltam.", botões "Descartar" e "Cancelar".
  4. "Voltar" (link, 44 px).
- **Hoje:** no cartão "… Ainda não está no histórico.", somar o botão "Salvar no histórico", com 44 px.
- **Estados:**
  - Salvando: o botão fica `loading` e o texto vira "Salvando…".
  - Erro de cota: o `Alert tone="error"` com `TEXTO_COTA_LOCAL`, o rascunho fica intacto e nada é apagado.
  - Offline: igual, porque tudo é local.
- **Cuidado com a carga da ficha:** só aplicar `programWithFinishedLoads` se não houver sessão mais nova do mesmo dia da ficha (passar `anteriores`). Senão, um treino de ontem salvo hoje faria a carga da ficha voltar atrás.
- **Teste:** em `workout-draft.test.ts`:
  - `fecharRascunhoAntigo` usa `lastActivityAt`;
  - séries não feitas não entram;
  - salvar duas vezes gera um registro só (mesmo id);
  - não regride a carga quando existe sessão mais nova.
- **Risco:** médio. Está todo na regra da carga da ficha, e o teste acima cobre esse ponto.

### R3 (P0, esforço P). Pedir armazenamento persistente

- **Onde:** um módulo novo, `src/lib/persistir.ts`, com `pedirPersistencia(): Promise<"ja" | "concedido" | "negado" | "indisponivel">`. Chamar depois do 1º `saveSession` bem-sucedido em `finish()` (`sessao/page.tsx`, perto da linha 789) e depois do 1º recebimento em `link-client.ts`.
- **O quê:** `if (navigator.storage?.persisted && !(await navigator.storage.persisted())) await navigator.storage.persist()`. Envolver em try/catch e não mostrar nada na tela.
- **Analytics:** `track("app_feature_used", { feature: "persistencia", resultado })`. O resultado é uma faixa, nunca um dado da pessoa.
- **Risco:** baixo.
  - De memória, a conferir: o Firefox mostra um pedido de permissão. Por isso a chamada é feita só depois de um treino salvo, quando o pedido faz sentido.
  - De memória: o Safari tem regras próprias de expiração para site não instalado. O lembrete de "instalar na tela inicial" e o lembrete de backup (`components/backup-reminder.tsx`) continuam necessários.

### R4 (P1, esforço G). Histórico fora da chave única do localStorage

- **Por quê:** é o risco de cota no celular do personal (4.6). O PDF sugere Dexie; ver a discordância D1.
- **Onde:** um módulo novo, `src/lib/data/idb.ts`, com um wrapper mínimo próprio de cerca de 100 linhas, no mesmo padrão que o app já usa para as fotos.
  - Banco `shape-real`, versão 1.
  - Stores: `sessions` (keyPath `id`, índice `userId`) e `meta`.
  - `src/lib/data/local.ts`: só `listSessions`, `saveSession` e `saveSessionsBulk` mudam por dentro. A interface `Repository` não muda.
- **Migração em 3 passos:** a ideia é a migração gradual do Liftosaur (só a ideia).
  1. Ao abrir, se `sr:v1:sessions` existe e o IndexedDB está vazio, copiar tudo numa transação e conferir a contagem.
  2. Por uma versão, ler do IndexedDB e manter o localStorage como cópia de segurança, sem apagar.
  3. Na versão seguinte, apagar a chave antiga. O backup em arquivo (`transfer-client`) passa a ler do IndexedDB.
- **O rascunho fica no localStorage.** A gravação síncrona a cada toque é o que protege contra o fechamento do app no meio da série. Não mexer.
- **Estados:**
  - IndexedDB indisponível (algumas abas privadas, de memória): cai para o localStorage como hoje, com o mesmo aviso de cota.
  - Migração falhou: não apaga nada e tenta de novo na próxima abertura.
- **Testes:** com um IndexedDB falso em memória (verificar se já existe no projeto antes de somar dependência; senão, escrever um falso de cerca de 60 linhas):
  - a migração conta igual;
  - uma falha no meio não apaga o localStorage;
  - `sameSession` continua deduplicando.
- **Risco:** alto, porque é migração de dados. Fazer atrás de uma condição e conferir no piloto com o celular de um personal real antes de ligar para todos.

### R5 (P1, esforço M). Descanso como tela da próxima série

- **Origens:**
  - janela mínimo/máximo do LiftLog (ideia);
  - pausar e ±15 s puros do GymCoach (MIT, adaptável);
  - flash de fim do GymCoach (MIT, ideia);
  - anilhas no lugar de trabalho, como na coluna "Plates" do Liftosaur (ideia).
- **Coordenação:** outras frentes deste estudo (`sessao-hoje.md`, `momentos.md`) podem detalhar o visual do descanso. Esta especificação é o mínimo que o código aberto justifica.
- **Onde:**
  - Um componente novo, `src/components/sessao/descanso.tsx`, que substitui a faixa atual do rodapé em `sessao/page.tsx`.
  - Em `src/lib/domain/rest.ts`: `RestTimer` ganha `min?: number` e `pausedRemainingMs?: number`, `restPhase` ganha a fase `"ready"`, e entram `pauseRest`/`resumeRest`.
  - Cor e tinta vêm de `src/lib/ui/cor-do-treino.ts` (`corDoDia`).
- **Abertura e fechamento:**
  - Abre sozinho ao marcar uma série quando há descanso.
  - Abre como painel de baixo, **não em tela cheia** (ver a discordância D5).
  - Altura `min(56dvh, 460px)`, raio de 10 px em cima, `data-surface={cor.superficie}`.
  - Fundo `cor.fundo` e texto `cor.tinta`: branco sobre vermelho (5,20:1), azul (6,81:1) e verde (4,77:1); iron #12151a sobre amarelo (10,24:1), branco da anilha (17,66:1) e cromo (8,27:1).
  - Recalculei hoje (MEDIDO). Os três valores de tinta branca e o do amarelo batem com o comentário de `cor-do-treino.ts`. Para o branco e o cromo, o arquivo diz 18,5:1 e 8,5:1, talvez por usar outro tom de iron. Todos passam no AA com folga.
  - **Não usar giz sobre o verde:** dá 4,25:1 e reprova no AA (MEDIDO).
- **Conteúdo, de cima para baixo (390 px, margem lateral de 16 px):**
  1. "DESCANSO", 13 px/600 em caixa alta com espaçamento de .08em. À direita, "Minimizar" (alvo de 44 px).
  2. O relógio em Big Shoulders 900, `text-[6rem]` (96 px), `leading-none tabular-nums`.
  3. A barra de progresso: 6 px de altura, raio de 3 px, trilho na tinta a 20%, enchimento na tinta.
  4. "Próxima: Série 2 de 3 · Puxada frontal", 17 px/600, e "55 kg × 9 · última vez 55 × 9", 15 px.
  5. Se for barra olímpica (R1): `BarbellView` num cartão Papel com raio de 10 px e 72 px de altura. Esse é o lugar certo da barra.
  6. Três botões de 56 px: "−15 s", "+15 s" e "Pular descanso".
- **Fases:**
  - Com `min` (ficha "60–90 s"): ao passar do mínimo, o texto "Pode ir quando quiser" aparece sob o relógio. Ao passar do máximo, vira o estado de fim. Cor não indica estado.
  - Fim: o título vira "Hora da série 2" e o contador "+0:12" aparece em 32 px. Continuam a vibração `[180,80,180]` e a regra dos 5 s.
  - Flash opcional, desligado de saída e ligado no menu de som como "Piscar a tela no fim do descanso": sobreposição na cor do treino por 1.500 ms, sem capturar cliques. Com movimento reduzido, a cor fica parada sem piscar.
- **Pausa (P2 dentro de R5):** um botão "Pausar" de 44 px no lugar de "Minimizar" quando o descanso estiver correndo. Enquanto pausado, o relógio fica parado com o texto "Pausado".
- **Movimento:**
  - Abrir: `translateY(100%)` até 0 em 320 ms `cubic-bezier(0.16, 1, 0.3, 1)`.
  - Com movimento reduzido: sem deslocamento, só opacidade de 0 a 1 em 120 ms.
  - ±15 s: o relógio anima do valor anterior para o novo em 240 ms com o `tween` existente (easeOutCubic), e salta direto com movimento reduzido.
  - A barra de progresso não usa `transition`: atualiza a cada tique de 500 ms.
- **Acessibilidade:**
  - O relógio leva `role="timer"` com `aria-live="off"`, para não anunciar cada segundo.
  - No fim, uma região `aria-live="polite"` anuncia "Descanso acabou. Série 2 de 3.".
  - O painel não é modal: não rouba o foco e Esc minimiza.
- **Estados:**
  - Sem próxima série: "Última série feita." e o botão "Finalizar treino" de 56 px no lugar de "Pular".
  - Rascunho que não coube: o aviso `textoRascunhoNaoCoube` continua visível acima do painel.
  - Offline: não muda nada.
- **Risco:** médio. O painel cobre a lista, e a correção mais comum durante o descanso é ajustar as reps da série recém-feita (HIPÓTESE). Mitigação: ao abrir, rolar com `scrollIntoView({ block: "end" })` para que a linha recém-marcada fique logo acima do painel, e minimizar sozinho ao tocar em qualquer campo da lista.
- **Testes:** em `rest.test.ts`: a fase `ready` com `min`, pausar e retomar mantendo o restante, e ±15 s durante a pausa.

### R6 (P1, esforço P). Propagar a carga só para as séries que a acompanhavam

- **Onde:** `src/app/(painel)/sessao/page.tsx:507` (`setField`). Extrair para `src/lib/workout-draft.ts` como `propagarCarga(sets: SetLog[], i: number, nova: number | null): SetLog[]`.
- **Hoje (MEDIDO):** `j > i && patch.loadKg !== undefined && !s.done` copia a nova carga para **todas** as séries seguintes não feitas.
  - Exemplo: séries 55/55/55; a pessoa põe 50 na 3ª (drop); depois sobe a 1ª para 57,5. Resultado hoje: 57,5/57,5/57,5, e o drop some.
- **Regra nova:** propagar só para `j > i`, `!s.done` **e** `s.loadKg === sets[i].loadKg` (a carga que a série editada tinha antes). Resultado no exemplo: 57,5/57,5/50.
- **Sem interface.** O LiftLog pergunta o alcance (ideia), mas aqui a regra dá o mesmo resultado em 95% dos casos sem diálogo (HIPÓTESE).
- **Teste:** em `workout-draft.test.ts`: o caso do drop, o caso comum (todas iguais) e uma série feita que não muda.
- **Risco:** baixo.

### R7 (P1, esforço M). Séries de aproximação (só exibição na v1)

- **Origens:** a rampa arredondada para baixo do GymCoach (MIT, adaptável com aviso) e o limiar do Liftosaur (ideia).
- **Números:** os da nota que o Shape Real já escreve na ficha, para não contradizer o gerador: 50% e 75%.
- **Onde:**
  - Um módulo novo, `src/lib/domain/aproximacao.ts`. Não chamar de "aquecimento", para não confundir com `src/lib/aquecimento.ts`, que é do service worker.
  - A função `seriesDeAproximacao(cargaKg: number, opts: { barKg?: number; passoKg?: number }): { kg: number; reps: number; pct: number }[]`.
  - O rascunho ganha o campo opcional `aproximacao?: Record<string, number>` (uid para a quantidade feita), e `parseDraft` tolera a ausência.
  - Exibição em `ExerciseBlock` (`sessao/page.tsx`).
- **Regra:**
  - Só no **1º exercício do treino** com `implement` igual a "barra", "smith" ou "maquina" e carga de trabalho ≥ 20 kg.
  - 50% × 8 e 75% × 4. As reps são HIPÓTESE a validar com os personais, porque a nota do gerador não fixa reps.
  - Arredondar **para baixo** em 2,5 kg (ou 5 kg na máquina), nunca abaixo da barra, e tirar os degraus repetidos.
  - Carga ≤ barra + 10 kg: não mostra.
- **Interface:**
  - Acima da série 1, uma linha recolhível de 44 px: "Aproximação · 2 séries" com chevron. Vem aberta no 1º exercício e recolhida se a pessoa recolher, preferência guardada por aparelho.
  - Aberta, mostra duas linhas de 44 px: "A1 · 27,5 kg × 8" e "A2 · 40 kg × 4", cada uma com uma caixa de marcar de 44 px.
  - Texto de apoio, 13 px, em steel: "Não contam no treino. Servem para preparar o movimento."
  - Marcar uma aproximação **não** dispara o descanso.
  - As aproximações não entram em séries, volume, recordes, `sameSession` nem no envio ao personal na v1.
- **Testes:** em `aproximacao.test.ts`:
  - zero, negativo e não finito;
  - carga abaixo ou igual à barra;
  - arredondamento para baixo;
  - degraus repetidos;
  - máquina com passo de 5.
- **Risco:** baixo. O único risco é o aluno contar a aproximação como série válida, e o rótulo "A1" mais o texto de apoio cuidam disso.

### R8 (P1, esforço M). Cartão de compartilhar o treino

- **Origem:** a separação "dados puros / desenho" do GymCoach (MIT, ideia de arquitetura). O desenho é próprio. **Sem nova dependência:** canvas puro, em vez do html-to-image do Workout.cool.
- **Onde:**
  - `src/lib/cartao/dados.ts`: função pura `dadosDoCartao(session, opts) => { letra, titulo, data, numeros[], recordes[] }`, testável.
  - `src/lib/cartao/desenho.ts`: canvas.
  - Botão no `Summary` (`sessao/page.tsx`).
- **Formatos:** 1080×1920 (stories do Instagram e status do WhatsApp) e 1080×1350 (4:5, feed).
- **Composição 9:16, com Campo Inteiro e Código dos Treinos:**
  - Fundo na cor do treino.
  - A letra "B" em 280 px de Big Shoulders 900 na `tinta`, e o "20" moldado gigante em `cor.molde` como textura.
  - "TREINO B — COSTAS" em 88 px e "11 DEZ 2026" em 40 px.
  - Três números de 160 px: "52 MIN", "25 SÉRIES" e "6,4 T".
  - Recordes numa faixa de borracha: "RECORDE · Remada curvada 70 kg × 8", com o troféu.
  - Marca "Shape Real" embaixo, em 40 px.
  - Margem de cerca de 250 px em cima e embaixo, livre da interface dos stories (de memória, a conferir).
- **Privacidade:** **nunca** vão para o cartão:
  - peso corporal, medidas, fotos;
  - "Senti dor", sentimento, anotação;
  - nome do aluno, nome do personal.

  As cargas aparecem com a chave "Mostrar cargas", que vem ligada.
- **Fluxo:**
  - Botão "Compartilhar" de 56 px, secundário, ao lado de "Enviar para {personal}".
  - Se `navigator.canShare({ files: [arquivo] })` der certo, chama `navigator.share({ files, title: "Treino B" })`. Se não, baixa `treino-b-2026-12-11.png`, com o texto do botão "Baixar imagem".
- **Fontes:** antes de desenhar, `await document.fonts.load('900 160px <família>')`. O `next/font` gera um nome de família próprio; ler `getComputedStyle` da variável da fonte.
- **Estados:**
  - Gerando: o botão fica `loading` com "Preparando imagem…" e `aria-busy`.
  - Erro: "Não deu para criar a imagem agora. Tente de novo."
  - Cancelamento (`AbortError`): silêncio.
  - Offline: funciona, porque tudo é local.
- **Analytics:** `track("session_feature_used", { feature: "compartilhar_cartao", formato: "9:16" | "4:5" })`, sem carga nem nome.
- **Testes:** em `dados.test.ts`: os números batem com o Resumo, nenhum campo de saúde aparece, e exercícios demais viram "+N exercícios".
- **Risco:** baixo a médio. Fontes no canvas, memória em celulares fracos (1080×1920×4 bytes ≈ 8 MB, ESTIMADO) e o Safari com `share` de arquivos (de memória, funciona no iOS 15 ou mais novo).

### R9 (P1 quando as contas na nuvem começarem; esforço G). Fila de saída com chave do cliente

- **Origem:** o padrão do GymCoach (MIT). Adaptar o padrão, não o código, porque o dele é por série e com Dexie.
- **Onde:** um módulo novo, `src/lib/data/saida.ts`, usado por `src/lib/data/supabase.ts`.
- **O quê:**
  - **A unidade é a sessão, não a série.** O Shape Real só salva ao finalizar, e o id já nasce no cliente.
  - Cada item da fila: `{ id, tentativas, ultimaFalha?, reivindicadoEm? }`.
  - O envio acontece ao abrir o app, no evento `online` e depois de cada `finish()`.
  - Dono da tarefa com prazo de 15 min, para duas abas.
  - Sem novas tentativas agressivas.
  - No Supabase: `upsert(onConflict: "id")` com RLS `user_id = auth.uid()`. Mesmo id com conteúdo diferente: vence o mais novo por `updated_at`, e o outro fica marcado para revisão.
- **Interface:**
  - Um chip de 44 px no cabeçalho: "1 treino esperando internet".
  - Ao tocar, abre o texto: "Fica guardado neste aparelho e vai sozinho quando a internet voltar."
  - O chip some quando o envio dá certo.
  - O aviso nunca apaga nada sem perguntar, como o `unsent-sets-notice.tsx` do GymCoach.
- **Risco:** médio. A sincronização é onde nascem as duplicações; o teste de "enviar duas vezes dá um registro" é obrigatório.

### R10 (P2, esforço P). Pausar o descanso

- **Onde:** `src/lib/domain/rest.ts`. Adaptar `pauseRest`, `resumeRest` e `adjustRest` do `lib/rest-timer.ts` do GymCoach (MIT, 42 linhas), com o aviso de licença no topo.
- **Risco:** baixo. Rascunhos antigos sem `pausedRemainingMs` continuam valendo.

### R11 (P2, esforço P). Aviso de outra aba

- **Onde:** um efeito em `sessao/page.tsx`: `window.addEventListener("storage", e => e.key === draftKey && ...)`.
- **Texto:** "Este treino foi mexido em outra aba." com o botão "Recarregar" de 44 px.
- **Origem:** a ideia de um único escritor do LiftLog.
- **Risco:** baixo.

### R12 (P2, esforço M). Sugestões de troca e alternativas do personal

- **Onde:**
  - `ExercisePicker` ganha a seção "Sugestões" no topo quando aberto para trocar: 3 exercícios do mesmo `pattern` e `group`, com `implement` diferente do atual. O aparelho ocupado costuma ser o implemento.
  - Exercício da ficha ganha o campo opcional `alternativas?: string[]`, editado pelo personal.
  - Com ele, a seção vira "Do seu personal".
- **Origem:** as variações definidas na ficha do Liftosaur (ideia).
- **Risco:** baixo. O campo opcional precisa ser tolerado em links antigos, como já acontece com `trocadoDe`.

### R13 (P2, testar no piloto). −/+ de 44 px na carga, sem −/+ nas reps

- **Grade proposta:** `grid-cols-[1rem_minmax(0,1fr)_4.5rem_2.75rem]`.
  - A 390 px, a carga fica com cerca de 190 px (−/+ de 44 px mais campo de 102 px) e as reps com 72 px, só com teclado numérico.
  - A 360 px, a carga fica com cerca de 160 px (ESTIMADO).
- **HIPÓTESE:**
  - ajustar as reps é raro, porque o ✓ assume a meta;
  - errar o toque nos −/+ de 32 px é frequente com a mão suada.
- **Como medir:** a contagem de `session_feature_used` por faixa, sem os valores.
- **Risco:** médio. Muda o gesto mais repetido do app; fazer A/B.

### R14 (P2, esforço M). "O que mudou em relação à ficha" no Resumo

- **Onde:** no `Summary`, acima de "Enviar para {personal}".
- **Conteúdo:** uma lista de 15 px:
  - "Remada baixa no lugar de Remada curvada" (`trocadoDe`);
  - "Supino: 62,5 kg (ficha: 60 kg)";
  - "Prancha: 2 de 3 séries".
- **Envio:** junto com o treino, que já leva os dados. O personal decide no painel.
- **Origem:** o diff no fim do LiftLog e a sugestão de atualizar a ficha do Liftosaur (ideias). Liga com o "check-in com rascunho para o personal aprovar" do PDF.
- **Risco:** baixo. É exibição de dado que já existe.

---

## 8. Discordâncias

**D1. PDF, "Dexie.js para salvar séries sem internet e voltar sem duplicar".**

- O Shape Real **já** salva sem internet e já não duplica: id na criação, upsert e `sameSession` (MEDIDO).
- O problema real é a cota do localStorage no celular do personal e, no futuro, a sincronização com a nuvem.
- Para a cota, um wrapper próprio de IndexedDB de cerca de 100 linhas basta. O app já usa IndexedDB para as fotos, e o Liftosaur também faz o seu sem Dexie.
- O Dexie soma algumas dezenas de KB ao pacote (de memória, não conferido) para um uso de 3 operações.
- Concordo com o PDF que **a série não pode se perder**. Discordo do diagnóstico de que falta "salvar offline".

**D2. PDF, "Anterior | Meta | Feito na mesma linha".**

- A 360 px, uma terceira coluna tira os −/+ de todas as células (ESTIMADO na 4.1).
- O Shape Real já entrega as três informações: anterior na linha acima, meta como valor claro com 5,15:1 dentro da célula, feito em negrito.
- Nem o Liftosaur põe anterior e meta juntos: é um ou outro na 4ª coluna (MEDIDO).

**D3. PDF, que cita o Workout.cool como referência de app de treino.** Como base de treino, ele é fraco:

- sem descanso, sem anterior;
- não abre offline (MEDIDO);
- corta acima de 10 treinos não sincronizados (MEDIDO).

Serve pela licença MIT, pela pilha igual e pelo `canShare` de arquivos, não pelo fluxo da série.

**D4. PDF, "registrar três séries sem internet" como prioridade.** Isso já passa hoje (MEDIDO no código; o estudo visual tem as capturas). A prioridade equivalente agora é "o treino chegar ao histórico e ao personal": R2, R3 e R4.

**D5. Estudo anterior (`docs/estudo-visual.md`), item 4: descanso "em tela cheia".**

- Proponho meio painel de `min(56dvh, 460px)`.
- Uma tela cheia esconde a série recém-marcada, que é a mais corrigida durante o descanso (HIPÓTESE).
- Os apps que li mantêm o descanso sobre a lista. O GymCoach usa tela cheia só no flash de 1.500 ms do fim (MEDIDO).

**D6. Estudo anterior, item 6: cartão em 9:16 e 1:1 com versão transparente.**

- Trocaria o 1:1 pelo 4:5 (1080×1350), que é o retrato do feed (de memória) e a escolha do GymCoach (MEDIDO).
- Deixaria a versão transparente para depois: custa uma segunda composição e serve a pouca gente (HIPÓTESE).

**D7. Estudo anterior, a barra como assinatura.**

- O próprio estudo diz que "a barra sozinha não é exclusiva". O Liftosaur confirma, com uma mini barra de anilhas coloridas (MEDIDO).
- Somo um ponto: antes de dar mais palco à barra, conferir a convenção de carga com os personais. Se a carga anotada for só a das anilhas, o desenho mente.

**D8. Nota do próprio Shape Real.** O gerador manda fazer séries de aproximação e a Sessão não tem onde mostrá-las (MEDIDO). Ou a Sessão ganha as aproximações (R7), ou a nota deve sair da ficha.

---

## 9. Riscos

1. **Licença.** Copiar ou "traduzir" código do LiftLog ou do Liftosaur (AGPL) obrigaria a abrir o código do Shape Real. Ideias, sim; trechos, nunca. Adaptar trechos do GymCoach ou do Workout.cool (MIT) exige manter o aviso. Sugiro um arquivo `THIRD_PARTY_NOTICES` no repositório quando o primeiro trecho entrar.
2. **Migração para IndexedDB (R4).** É o único item com risco de perda. Fazer em 3 passos, sem apagar o localStorage antes de conferir a contagem, atrás de uma condição e testado num celular de personal real.
3. **Carga da ficha ao salvar um treino velho (R2).** `programWithFinishedLoads` com um treino antigo pode fazer a carga da ficha voltar atrás. O teste é obrigatório.
4. **O painel de descanso cobre a lista (R5).** Mitigar com a rolagem e o recolhimento automático. Validar com um aluno real.
5. **GymCoach mantido por IA.** O código que li é cuidadoso e testado, mas é referência, não autoridade. Conferir cada ideia contra o caso do Shape Real.
6. **Pedido de permissão do Firefox no `persist()` (R3)** (de memória): chamar só depois de um treino salvo.
7. **Fontes no canvas e memória (R8)** em celulares de entrada.
8. **Convenção de carga com ou sem a barra** (HIPÓTESE). Se o piloto mostrar que a maioria anota sem a barra, a `BarbellView` inteira precisa de outra regra.

---

## 10. O que não foi verificado

- **Interfaces de terceiros:** não abri nenhum dos quatro apps no navegador nem no celular. Os juízos de interface vêm do código.
- **Apps fechados:** Hevy, Strong e Alpha Progression não são código aberto e não foram estudados aqui. O que o PDF diz deles não foi conferido nesta frente.
- **Apps não clonados:** wger, OpenNutriTracker, Flex, MyFit e GymMane. O "openGym" de 26.297 estrelas não foi verificado.
- **Estrelas:** vieram só da busca do GitHub em 11/12/2026, não da página de cada repositório.
- **Leituras parciais:**
  - `lib/sync.ts` do GymCoach: estrutura e comentários, não linha a linha;
  - `session-runner.tsx` (1.383 linhas): só por busca.
- **Versão web antiga do LiftLog:** não foi vista.
- **Tamanho real de uma sessão do Shape Real em bytes:** os 3–5 KB são estimados, não medidos. Vale medir com `JSON.stringify(sessao).length` no modo de demonstração antes de decidir a urgência do R4.
- **De memória, não conferido hoje:**
  - o limite de cerca de 5 MB do localStorage;
  - a expiração do Safari;
  - o pedido do Firefox no `persist()`;
  - as margens seguras dos stories;
  - o 4:5 do feed;
  - o tamanho do Dexie;
  - o `share` de arquivos no iOS.
- **Peso das barras W e das barras fixas nas academias brasileiras:** HIPÓTESE.
- **Playwright e site no ar:** nenhum roteiro foi rodado nesta frente. As capturas são as do estudo visual de hoje.

---

## Apêndice: arquivos lidos

**Shape Real (só leitura):**

- `src/app/(painel)/sessao/page.tsx`
- `src/lib/workout-draft.ts`
- `src/lib/domain/rest.ts`
- `src/lib/domain/plates.ts`
- `src/lib/domain/exercises.ts`
- `src/lib/domain/types.ts`
- `src/lib/domain/session-time.ts`
- `src/lib/domain/session-flow.ts`
- `src/lib/domain/generator.ts:836-840`
- `src/lib/domain/delivery.ts`
- `src/lib/data/local.ts`
- `src/lib/link-client.ts`
- `src/lib/transfer-client.ts`
- `src/lib/ui/cor-do-treino.ts`
- `src/components/brand.tsx`
- `src/app/(painel)/hoje/page.tsx:255`
- `public/sw.js`
- `PRODUCT.md`
- `DESIGN.md`
- `docs/estudo-visual.md`

**Workout.cool:**

- `src/shared/lib/workout-session/workout-session.local.ts`
- `src/features/workout-session/model/workout-session.store.ts`
- `.../lib/workout-session-persistence.ts`
- `.../model/use-sync-workout-sessions.ts`
- `.../ui/workout-session-set.tsx`
- `.../ui/workout-session-timer.tsx`
- `.../ui/workout-session-sets.tsx`
- `share-workout-card.tsx`
- `share-workout-button.tsx`
- `public/sw.js`
- `LICENSE`

**LiftLog:**

- `app/src/models/session-models/session.ts`
- `app/src/store/stored-sessions/effects.ts`
- `app/src/components/workout/rest-timer.tsx`
- `app/src/components/workout/weighted/potential-set-counter.tsx`
- `potential-set-display.tsx`
- `session-diff-save.tsx`
- `LICENSE`

**Liftosaur:**

- `src/models/warmupScheme.ts`
- `src/models/exercise.ts`
- `src/models/restTimer.ts`
- `src/models/progress.ts`
- `src/components/workoutExerciseAllSets.tsx`
- `src/components/platesBar.tsx`
- `src/models/weightDeviation.ts`
- `src/models/programExerciseSwap.ts`
- `src/utils/persistence.ts`
- `src/utils/indexeddb.ts`
- `workoutShareOutput.tsx`
- `LICENSE`

**GymCoach:**

- `lib/indexeddb.ts`
- `lib/set-idempotency.ts`
- `lib/workout-lock.ts`
- `lib/sync.ts` (estrutura)
- `lib/warmup.ts`
- `lib/plates.ts`
- `lib/rest-timer.ts`
- `lib/last-performance.ts`
- `lib/share-card.ts`
- `components/shared/unsent-sets-notice.tsx`
- `components/session/rest-end-flash.tsx`
- `components/session/warmup-calculator.tsx`
- `LICENSE`
